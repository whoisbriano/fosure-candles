import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { buildOffers } from "@/lib/products/offers";
import type { ProductOfferPlan } from "@/lib/products/types";
import { PurchasePanel } from "./purchase-panel";

const image = { src: "/offer.jpg", alt: "", width: 256, height: 256 };
const plans: ProductOfferPlan[] = [
  {
    id: "mini",
    title: "Mini-Kerze",
    size: "65 g",
    hint: "Zum Kennenlernen",
    image,
    quantity: 1,
    price: 15,
    inShop: false,
  },
  {
    id: "single",
    title: "1 Kerze",
    size: "220 g",
    hint: "Ca. 50 Stunden Brenndauer",
    image,
    quantity: 1,
    inShop: true,
  },
  {
    id: "double",
    title: "2 Kerzen",
    size: "je 220 g",
    image,
    quantity: 2,
    price: 55,
    inShop: true,
  },
  {
    id: "triple",
    title: "3 Kerzen",
    size: "je 220 g",
    image,
    quantity: 3,
    price: 75,
    inShop: true,
  },
];

const offers = buildOffers(
  {
    variantId: "gid://shopify/ProductVariant/40623940567207",
    availableForSale: true,
    price: { amount: 30, currencyCode: "EUR" },
  },
  plans
);

const renderPanel = (availableForSale = true) =>
  render(
    <PurchasePanel
      offers={offers}
      initialOfferId="single"
      availableForSale={availableForSale}
    />
  );

const checkoutLink = () =>
  screen.getByRole("link", { name: /jetzt bestellen/i });
const row = (name: RegExp) => {
  const label = screen.getByRole("radio", { name }).closest("label");
  if (!label) throw new Error("Angebotszeile fehlt");
  return within(label);
};

describe("PurchasePanel", () => {
  it("lists the four offers and starts with the preselected one", () => {
    renderPanel();
    expect(screen.getAllByRole("radio")).toHaveLength(4);
    expect(screen.getByRole("radio", { name: /1 kerze/i })).toBeChecked();
    expect(checkoutLink()).toHaveAttribute(
      "href",
      "https://fosurecandles.com/cart/40623940567207:1"
    );
    expect(checkoutLink()).toHaveTextContent(/30,00\s€ inkl\. MwSt\./);
    // Der Betrag steht fett in einem eigenen Element, deshalb den ganzen
    // Absatz lesen.
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === "P" &&
          /^noch 20,00\s€ bis zum kostenlosen versand/i.test(
            element.textContent ?? ""
          )
      )
    ).toBeInTheDocument();
  });

  it("shows discount, former price and price per candle on the sets", () => {
    renderPanel();
    const double = row(/2 kerzen/i);
    expect(double.getByText(/^5\s€ rabatt \(8\s%\)$/i)).toBeInTheDocument();
    expect(double.getByText(/60,00\s€/)).toBeInTheDocument();
    expect(double.getByText(/27,50\s€ pro kerze/i)).toBeInTheDocument();
    expect(double.getByText(/gratis-versand/i)).toBeInTheDocument();

    const triple = row(/3 kerzen/i);
    expect(triple.getByText(/^15\s€ rabatt \(16\s%\)$/i)).toBeInTheDocument();
    expect(triple.getByText(/90,00\s€/)).toBeInTheDocument();
    expect(triple.getByText(/25,00\s€ pro kerze/i)).toBeInTheDocument();

    const single = row(/1 kerze/i);
    expect(single.queryByText(/rabatt/i)).toBeNull();
    expect(single.queryByText(/gratis-versand/i)).toBeNull();
  });

  it("fills the free-shipping bar up to the threshold of 50 €", async () => {
    const user = userEvent.setup();
    renderPanel();
    const bar = screen.getByTestId("free-shipping-bar");
    expect(bar).toHaveStyle({ width: "60%" });
    await user.click(screen.getByRole("radio", { name: /2 kerzen/i }));
    expect(bar).toHaveStyle({ width: "100%" });
  });

  it("switches to two candles with the set price and free shipping", async () => {
    const user = userEvent.setup();
    renderPanel();
    await user.click(screen.getByRole("radio", { name: /2 kerzen/i }));
    expect(checkoutLink()).toHaveAttribute(
      "href",
      "https://fosurecandles.com/cart/40623940567207:2"
    );
    expect(checkoutLink()).toHaveTextContent(/55,00\s€/);
    expect(
      screen.getByText(/kostenloser versand innerhalb deutschlands/i)
    ).toBeInTheDocument();
  });

  it("puts three candles into the cart for the largest set", async () => {
    const user = userEvent.setup();
    renderPanel();
    await user.click(screen.getByRole("radio", { name: /3 kerzen/i }));
    expect(checkoutLink()).toHaveAttribute(
      "href",
      "https://fosurecandles.com/cart/40623940567207:3"
    );
    expect(checkoutLink()).toHaveTextContent(/75,00\s€/);
  });

  it("offers no checkout for an offer that is not in the shop yet", async () => {
    const user = userEvent.setup();
    renderPanel();
    await user.click(screen.getByRole("radio", { name: /mini-kerze/i }));
    expect(screen.queryByRole("link", { name: /jetzt bestellen/i })).toBeNull();
    expect(
      screen.getByRole("button", { name: /bald bestellbar/i })
    ).toBeDisabled();
  });

  it("shows a disabled sold-out state without checkout link", () => {
    renderPanel(false);
    expect(screen.queryByRole("link", { name: /jetzt bestellen/i })).toBeNull();
    expect(screen.getByRole("button", { name: "Ausverkauft" })).toBeDisabled();
  });

  it("tells in the list that the mini candle cannot be ordered yet", () => {
    renderPanel();
    expect(
      row(/mini-kerze/i).getByText(/bald erhältlich/i)
    ).toBeInTheDocument();
    expect(row(/1 kerze/i).queryByText(/bald erhältlich/i)).toBeNull();
  });

  it("shows the delivery time only for offers that can be ordered", async () => {
    const user = userEvent.setup();
    renderPanel();
    expect(screen.getByText(/auf lager/i)).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: /mini-kerze/i }));
    expect(screen.queryByText(/auf lager/i)).toBeNull();
  });
});
