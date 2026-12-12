import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { PAYMENT_METHODS, PaymentIcons } from "./payment-icons";

describe("PaymentIcons", () => {
  it("lists all nine payment methods of the shop, Klarna included", () => {
    render(<PaymentIcons />);
    const list = screen.getByRole("list", { name: "Zahlungsarten" });
    const names = within(list)
      .getAllByRole("img")
      .map((icon) => icon.getAttribute("alt"));
    expect(names).toEqual([
      "PayPal",
      "Klarna",
      "Apple Pay",
      "Google Pay",
      "Visa",
      "Mastercard",
      "Maestro",
      "American Express",
      "Satispay",
    ]);
  });

  it("has an icon file for every payment method", () => {
    for (const method of PAYMENT_METHODS) {
      const file = join(
        process.cwd(),
        "public/images/payments",
        `${method.file}.svg`
      );
      expect(existsSync(file), file).toBe(true);
    }
  });
});
