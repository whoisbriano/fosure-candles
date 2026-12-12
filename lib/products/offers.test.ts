import { describe, expect, it } from "vitest";
import { buildOffers } from "./offers";
import type { ProductOfferPlan } from "./types";

const candle = {
  variantId: "gid://shopify/ProductVariant/1",
  availableForSale: true,
  price: { amount: 30, currencyCode: "EUR" },
};
const image = { src: "/offer.jpg", alt: "", width: 256, height: 256 };
const plans: ProductOfferPlan[] = [
  {
    id: "mini",
    title: "Mini-Kerze",
    size: "65 g",
    hint: "Zum Kennenlernen",
    image,
    quantity: 1,
    price: 15,
    inShop: false,
  },
  {
    id: "single",
    title: "1 Kerze",
    size: "220 g",
    hint: "Ca. 50 Stunden Brenndauer",
    image,
    quantity: 1,
    inShop: true,
  },
  {
    id: "double",
    title: "2 Kerzen",
    size: "je 220 g",
    image,
    quantity: 2,
    price: 55,
    inShop: true,
  },
  {
    id: "triple",
    title: "3 Kerzen",
    size: "je 220 g",
    image,
    quantity: 3,
    price: 75,
    inShop: true,
  },
];

const byId = (offers: ReturnType<typeof buildOffers>, id: string) => {
  const offer = offers.find((entry) => entry.id === id);
  if (!offer) throw new Error(`Angebot fehlt: ${id}`);
  return offer;
};

describe("buildOffers", () => {
  it("prices the four offers in the given order", () => {
    const offers = buildOffers(candle, plans);
    expect(offers.map((offer) => [offer.id, offer.total.amount])).toEqual([
      ["mini", 15],
      ["single", 30],
      ["double", 55],
      ["triple", 75],
    ]);
  });

  it("shows what a set saves compared to single candles", () => {
    const offers = buildOffers(candle, plans);
    expect(byId(offers, "double").regularTotal?.amount).toBe(60);
    expect(byId(offers, "double").savings?.amount).toBe(5);
    expect(byId(offers, "triple").regularTotal?.amount).toBe(90);
    expect(byId(offers, "triple").savings?.amount).toBe(15);
    expect(byId(offers, "single").savings).toBeUndefined();
    expect(byId(offers, "mini").savings).toBeUndefined();
  });

  it("states the discount as a whole percent, rounded down so it never overstates", () => {
    const offers = buildOffers(candle, plans);
    // 5 von 60 € = 8,3 %, 15 von 90 € = 16,7 %
    expect(byId(offers, "double").savingsPercent).toBe(8);
    expect(byId(offers, "triple").savingsPercent).toBe(16);
    expect(byId(offers, "single").savingsPercent).toBeUndefined();
    expect(byId(offers, "mini").savingsPercent).toBeUndefined();
  });

  it("states the price per candle", () => {
    const offers = buildOffers(candle, plans);
    expect(offers.map((offer) => offer.perCandle.amount)).toEqual([
      15, 30, 27.5, 25,
    ]);
  });

  it("puts the matching number of candles into the cart", () => {
    const offers = buildOffers(candle, plans);
    expect(byId(offers, "single").lines).toEqual([
      { variantId: "gid://shopify/ProductVariant/1", quantity: 1 },
    ]);
    expect(byId(offers, "triple").lines).toEqual([
      { variantId: "gid://shopify/ProductVariant/1", quantity: 3 },
    ]);
  });

  it("keeps an offer that is not in the shop yet visible but not orderable", () => {
    const mini = byId(buildOffers(candle, plans), "mini");
    expect(mini.orderable).toBe(false);
    expect(mini.lines).toEqual([]);
    expect(byId(buildOffers(candle, plans), "double").orderable).toBe(true);
  });

  it("follows the live price for single candles and for the comparison", () => {
    const offers = buildOffers(
      { ...candle, price: { amount: 32.5, currencyCode: "EUR" } },
      plans
    );
    expect(byId(offers, "single").total.amount).toBe(32.5);
    expect(byId(offers, "double").regularTotal?.amount).toBe(65);
    expect(byId(offers, "double").savings?.amount).toBe(10);
    // 10 von 65 € = 15,4 %
    expect(byId(offers, "double").savingsPercent).toBe(15);
  });

  it("never charges more for a set than for the same candles bought singly", () => {
    const offers = buildOffers(
      { ...candle, price: { amount: 25, currencyCode: "EUR" } },
      plans
    );
    expect(byId(offers, "double").total.amount).toBe(50);
    expect(byId(offers, "double").savings).toBeUndefined();
    expect(byId(offers, "double").regularTotal).toBeUndefined();
  });
});
