import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { buildOffers } from "@/lib/products/offers";
import { PurchasePanel } from "./purchase-panel";

const offers = buildOffers(
  {
    variantId: "gid://shopify/ProductVariant/40623940567207",
    availableForSale: true,
    price: { amount: 30, currencyCode: "EUR" },
  },
  {
    title: "Kerze + Autoduft",
    detail: "inkl. 2 Autodüfte",
    purchase: {
      variantId: "gid://shopify/ProductVariant/41989953290407",
      availableForSale: true,
      price: { amount: 15, currencyCode: "EUR" },
    },
  }
);

const checkoutLink = () =>
  screen.getByRole("link", { name: /jetzt bestellen/i });

describe("PurchasePanel", () => {
  it("starts with one candle and links straight to the checkout", () => {
    render(<PurchasePanel offers={offers} availableForSale />);
    expect(screen.getByRole("radio", { name: /1 kerze/i })).toBeChecked();
    expect(checkoutLink()).toHaveAttribute(
      "href",
      "https://fosurecandles.com/cart/40623940567207:1"
    );
    expect(checkoutLink()).toHaveTextContent(/30,00\s€/);
    expect(
      screen.getByText(/noch 20,00\s€ bis zum kostenlosen versand/i)
    ).toBeInTheDocument();
  });

  it("switches to two candles with free shipping", async () => {
    const user = userEvent.setup();
    render(<PurchasePanel offers={offers} availableForSale />);
    await user.click(screen.getByRole("radio", { name: /2 kerzen/i }));
    expect(checkoutLink()).toHaveAttribute(
      "href",
      "https://fosurecandles.com/cart/40623940567207:2"
    );
    expect(checkoutLink()).toHaveTextContent(/60,00\s€/);
    expect(
      screen.getByText(/versand innerhalb deutschlands ist kostenlos/i)
    ).toBeInTheDocument();
  });

  it("puts candle and car scent into one cart for the set", async () => {
    const user = userEvent.setup();
    render(<PurchasePanel offers={offers} availableForSale />);
    await user.click(screen.getByRole("radio", { name: /kerze \+ autoduft/i }));
    expect(checkoutLink()).toHaveAttribute(
      "href",
      "https://fosurecandles.com/cart/40623940567207:1,41989953290407:1"
    );
  });

  it("shows a disabled sold-out state without checkout link", () => {
    render(<PurchasePanel offers={offers} availableForSale={false} />);
    expect(screen.queryByRole("link", { name: /jetzt bestellen/i })).toBeNull();
    expect(screen.getByRole("button", { name: "Ausverkauft" })).toBeDisabled();
  });
});
