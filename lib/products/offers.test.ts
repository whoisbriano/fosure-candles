import { describe, expect, it } from "vitest";
import { buildOffers } from "./offers";

const candle = {
  variantId: "gid://shopify/ProductVariant/1",
  availableForSale: true,
  price: { amount: 30, currencyCode: "EUR" },
};
const addOn = {
  title: "Kerze + Autoduft",
  detail: "inkl. 2 Autodüfte",
  purchase: {
    variantId: "gid://shopify/ProductVariant/2",
    availableForSale: true,
    price: { amount: 15, currencyCode: "EUR" },
  },
};

describe("buildOffers", () => {
  it("offers one candle, two candles and the set with the add-on", () => {
    const offers = buildOffers(candle, addOn);
    expect(offers.map((offer) => [offer.id, offer.total.amount])).toEqual([
      ["single", 30],
      ["double", 60],
      ["set", 45],
    ]);
    expect(offers[1]?.lines).toEqual([
      { variantId: "gid://shopify/ProductVariant/1", quantity: 2 },
    ]);
    expect(offers[2]?.lines).toEqual([
      { variantId: "gid://shopify/ProductVariant/1", quantity: 1 },
      { variantId: "gid://shopify/ProductVariant/2", quantity: 1 },
    ]);
    expect(offers[2]?.title).toBe("Kerze + Autoduft");
  });

  it("follows the live price", () => {
    const offers = buildOffers(
      { ...candle, price: { amount: 32.5, currencyCode: "EUR" } },
      addOn
    );
    expect(offers.map((offer) => offer.total.amount)).toEqual([32.5, 65, 47.5]);
  });

  it("drops the set when the add-on is missing or sold out", () => {
    expect(buildOffers(candle, null).map((offer) => offer.id)).toEqual([
      "single",
      "double",
    ]);
    expect(
      buildOffers(candle, {
        ...addOn,
        purchase: { ...addOn.purchase, availableForSale: false },
      }).map((offer) => offer.id)
    ).toEqual(["single", "double"]);
  });
});
