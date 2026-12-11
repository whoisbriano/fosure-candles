import { describe, expect, it } from "vitest";
import { buildCartPermalink, MAX_QUANTITY } from "./cart-permalink";

const CANDLE = "gid://shopify/ProductVariant/40623940567207";
const CAR_SCENT = "gid://shopify/ProductVariant/41989953290407";

describe("buildCartPermalink", () => {
  it("links straight to the checkout with variant and quantity", () => {
    expect(buildCartPermalink([{ variantId: CANDLE, quantity: 2 }])).toBe(
      "https://fosurecandles.com/cart/40623940567207:2"
    );
  });

  it("combines several products into one cart", () => {
    expect(
      buildCartPermalink([
        { variantId: CANDLE, quantity: 1 },
        { variantId: CAR_SCENT, quantity: 1 },
      ])
    ).toBe("https://fosurecandles.com/cart/40623940567207:1,41989953290407:1");
  });

  it("rejects an empty cart", () => {
    expect(() => buildCartPermalink([])).toThrow();
  });

  it("rejects ids that are not product variants", () => {
    expect(() =>
      buildCartPermalink([
        { variantId: "gid://shopify/Product/6897333174439", quantity: 1 },
      ])
    ).toThrow();
  });

  it.each([0, -1, 1.5, MAX_QUANTITY + 1])(
    "rejects invalid quantity %s",
    (quantity) => {
      expect(() =>
        buildCartPermalink([{ variantId: CANDLE, quantity }])
      ).toThrow();
    }
  );
});
