import { describe, expect, it } from "vitest";
import { FREE_SHIPPING_THRESHOLD, getFreeShippingProgress } from "./shipping";

describe("getFreeShippingProgress", () => {
  it("uses the shop's 50 € threshold", () => {
    expect(FREE_SHIPPING_THRESHOLD).toBe(50);
  });

  it("reports the remaining amount below the threshold", () => {
    expect(getFreeShippingProgress(30)).toEqual({
      reached: false,
      remaining: 20,
      progress: 0.6,
    });
  });

  it("is reached exactly at the threshold", () => {
    expect(getFreeShippingProgress(50)).toEqual({
      reached: true,
      remaining: 0,
      progress: 1,
    });
  });

  it("caps progress above the threshold", () => {
    expect(getFreeShippingProgress(90)).toEqual({
      reached: true,
      remaining: 0,
      progress: 1,
    });
  });

  it("avoids floating point noise in the remaining amount", () => {
    expect(getFreeShippingProgress(30.1).remaining).toBe(19.9);
  });
});
