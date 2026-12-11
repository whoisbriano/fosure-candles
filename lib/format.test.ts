import { describe, expect, it } from "vitest";
import { formatPrice } from "./format";

describe("formatPrice", () => {
  it("formats EUR amounts in German notation", () => {
    expect(formatPrice({ amount: 30, currencyCode: "EUR" })).toBe("30,00 €");
  });

  it("keeps cents", () => {
    expect(formatPrice({ amount: 19.9, currencyCode: "EUR" })).toBe("19,90 €");
  });
});
