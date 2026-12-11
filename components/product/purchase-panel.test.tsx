import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PurchasePanel } from "./purchase-panel";

const props = {
  variantId: "gid://shopify/ProductVariant/40623940567207",
  price: { amount: 30, currencyCode: "EUR" },
  availableForSale: true,
};

describe("PurchasePanel", () => {
  it("links one candle straight to the checkout", () => {
    render(<PurchasePanel {...props} />);
    expect(screen.getByText(/^30,00\s€$/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /jetzt kaufen/i })).toHaveAttribute(
      "href",
      "https://fosurecandles.com/cart/40623940567207:1"
    );
    expect(
      screen.getByRole("button", { name: "Menge verringern" })
    ).toBeDisabled();
    expect(
      screen.getByText(/noch 20,00\s€ bis zum kostenlosen versand/i)
    ).toBeInTheDocument();
  });

  it("updates checkout link and shipping hint when quantity grows", async () => {
    const user = userEvent.setup();
    render(<PurchasePanel {...props} />);
    await user.click(screen.getByRole("button", { name: "Menge erhöhen" }));
    expect(screen.getByRole("link", { name: /jetzt kaufen/i })).toHaveAttribute(
      "href",
      "https://fosurecandles.com/cart/40623940567207:2"
    );
    expect(
      screen.getByText(/versand innerhalb deutschlands ist kostenlos/i)
    ).toBeInTheDocument();
  });

  it("shows a disabled sold-out state without checkout link", () => {
    render(<PurchasePanel {...props} availableForSale={false} />);
    expect(screen.queryByRole("link", { name: /jetzt kaufen/i })).toBeNull();
    expect(screen.getByRole("button", { name: "Ausverkauft" })).toBeDisabled();
  });
});
