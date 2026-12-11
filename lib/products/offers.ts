import type { Money } from "@/lib/format";
import type { CartLine } from "@/lib/shopify/cart-permalink";
import type { PurchaseData } from "@/lib/shopify/purchase-data";

export type Offer = {
  id: "single" | "double" | "set";
  title: string;
  detail: string;
  lines: CartLine[];
  total: Money;
};

export type OfferAddOn = {
  title: string;
  detail: string;
  purchase: PurchaseData;
};

// Die Auswahl in der Kaufbox. Preise werden aus den Live-Preisen berechnet,
// es gibt bewusst keinen Set-Rabatt (den müsste Shopify im Checkout kennen).
export function buildOffers(
  candle: PurchaseData,
  addOn: OfferAddOn | null
): Offer[] {
  const { currencyCode } = candle.price;
  const offers: Offer[] = [
    {
      id: "single",
      title: "1 Kerze",
      detail: "Zum Kennenlernen",
      lines: [{ variantId: candle.variantId, quantity: 1 }],
      total: { amount: candle.price.amount, currencyCode },
    },
    {
      id: "double",
      title: "2 Kerzen",
      detail: "Eine für dich, eine zum Verschenken",
      lines: [{ variantId: candle.variantId, quantity: 2 }],
      total: { amount: candle.price.amount * 2, currencyCode },
    },
  ];

  if (addOn?.purchase.availableForSale) {
    offers.push({
      id: "set",
      title: addOn.title,
      detail: addOn.detail,
      lines: [
        { variantId: candle.variantId, quantity: 1 },
        { variantId: addOn.purchase.variantId, quantity: 1 },
      ],
      total: {
        amount: candle.price.amount + addOn.purchase.price.amount,
        currencyCode,
      },
    });
  }

  return offers;
}
