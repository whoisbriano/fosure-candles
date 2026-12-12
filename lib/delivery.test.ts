import { describe, expect, it } from "vitest";
import { formatDeliveryWindow } from "./delivery";

const ONE_TO_THREE = { min: 1, max: 3 };

describe("formatDeliveryWindow", () => {
  it("counts working days and skips the weekend", () => {
    // Freitag, 11.12.2026 → Montag bis Mittwoch
    expect(formatDeliveryWindow(new Date(2026, 11, 11), ONE_TO_THREE)).toBe(
      "Mo., 14. – Mi., 16. Dez."
    );
  });

  it("starts counting on Monday for weekend orders", () => {
    // Samstag, 12.12.2026
    expect(formatDeliveryWindow(new Date(2026, 11, 12), ONE_TO_THREE)).toBe(
      "Mo., 14. – Mi., 16. Dez."
    );
  });

  it("names both months across a month change", () => {
    // Mittwoch, 30.12.2026 → Donnerstag bis Montag
    expect(formatDeliveryWindow(new Date(2026, 11, 30), ONE_TO_THREE)).toBe(
      "Do., 31. Dez. – Mo., 4. Jan."
    );
  });
});
