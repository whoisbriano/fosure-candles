import { describe, expect, it } from "vitest";
import { buildCartPermalink, MAX_QUANTITY } from "./cart-permalink";

const VARIANT = "gid://shopify/ProductVariant/40623940567207";

describe("buildCartPermalink", () => {
  it("links straight to the checkout with variant and quantity", () => {
    expect(buildCartPermalink(VARIANT, 2)).toBe(
      "https://fosurecandles.com/cart/40623940567207:2"
    );
  });

  it("rejects ids that are not product variants", () => {
    expect(() =>
      buildCartPermalink("gid://shopify/Product/6897333174439", 1)
    ).toThrow();
  });

  it.each([0, -1, 1.5, MAX_QUANTITY + 1])(
    "rejects invalid quantity %s",
    (quantity) => {
      expect(() => buildCartPermalink(VARIANT, quantity)).toThrow();
    }
  );
});
