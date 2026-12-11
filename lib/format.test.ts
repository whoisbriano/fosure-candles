import { describe, expect, it } from "vitest";
import { formatPrice, formatPriceShort } from "./format";

describe("formatPrice", () => {
  it("formats EUR amounts in German notation", () => {
    expect(formatPrice({ amount: 30, currencyCode: "EUR" })).toBe(
      "30,00\u00a0€"
    );
  });

  it("keeps cents", () => {
    expect(formatPrice({ amount: 19.9, currencyCode: "EUR" })).toBe(
      "19,90\u00a0€"
    );
  });
});

describe("formatPriceShort", () => {
  it("drops the cents of whole amounts", () => {
    expect(formatPriceShort({ amount: 5, currencyCode: "EUR" })).toBe(
      "5\u00a0€"
    );
  });

  it("keeps the cents when there are any", () => {
    expect(formatPriceShort({ amount: 7.5, currencyCode: "EUR" })).toBe(
      "7,50\u00a0€"
    );
  });
});
