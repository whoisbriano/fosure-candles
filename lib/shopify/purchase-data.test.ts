import { describe, expect, it } from "vitest";
import { toPurchaseData } from "./purchase-data";

describe("toPurchaseData", () => {
  it("maps the first variant to typed purchase data", () => {
    expect(
      toPurchaseData({
        product: {
          variants: {
            nodes: [
              {
                id: "gid://shopify/ProductVariant/40623940567207",
                availableForSale: true,
                price: { amount: "30.0", currencyCode: "EUR" },
              },
            ],
          },
        },
      })
    ).toEqual({
      variantId: "gid://shopify/ProductVariant/40623940567207",
      availableForSale: true,
      price: { amount: 30, currencyCode: "EUR" },
    });
  });

  it("returns null when the product is not published to the storefront", () => {
    expect(toPurchaseData({ product: null })).toBeNull();
  });

  it("returns null when the product has no variant", () => {
    expect(toPurchaseData({ product: { variants: { nodes: [] } } })).toBeNull();
  });
});
