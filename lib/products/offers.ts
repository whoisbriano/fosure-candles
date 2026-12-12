import type { Money } from "@/lib/format";
import type { CartLine } from "@/lib/shopify/cart-permalink";
import type { PurchaseData } from "@/lib/shopify/purchase-data";
import type { ProductImage, ProductOfferPlan } from "./types";

export type Offer = {
  id: string;
  title: string;
  size: string;
  hint?: string;
  image: ProductImage;
  quantity: number;
  // Leer, solange es den Artikel im Shop nicht gibt.
  lines: CartLine[];
  orderable: boolean;
  total: Money;
  perCandle: Money;
  // Nur gesetzt, wenn das Angebot günstiger ist als dieselben Kerzen einzeln.
  regularTotal?: Money;
  savings?: Money;
  // Ganze Prozent, abgerundet: Die Anzeige darf den Rabatt nie größer machen,
  // als er ist (8,3 % wird "8 %").
  savingsPercent?: number;
};

const toCents = (amount: number) => Math.round(amount * 100) / 100;

// In ganzen Cent rechnen, sonst macht z. B. 0,29 × 100 = 28,999… aus 29 % 28 %.
function percentOff(regular: number, total: number): number {
  const regularCents = Math.round(regular * 100);
  const savingsCents = Math.round((regular - total) * 100);
  return Math.floor((savingsCents * 100) / regularCents);
}

// Die Auswahl in der Kaufbox. Der Einzelpreis kommt live aus Shopify, die
// Set-Preise stehen im Produkt. Ein Set kostet nie mehr als dieselben Kerzen
// einzeln: Sinkt der Einzelpreis unter den Set-Preis, gilt der Einzelpreis.
export function buildOffers(
  candle: PurchaseData,
  plans: ProductOfferPlan[]
): Offer[] {
  const { currencyCode } = candle.price;
  const money = (amount: number): Money => ({
    amount: toCents(amount),
    currencyCode,
  });

  return plans.map((plan) => {
    const base = {
      id: plan.id,
      title: plan.title,
      size: plan.size,
      hint: plan.hint,
      image: plan.image,
      quantity: plan.quantity,
    };

    if (!plan.inShop) {
      if (plan.price === undefined) {
        throw new Error(`Angebot ohne Preis: ${plan.id}`);
      }
      return {
        ...base,
        lines: [],
        orderable: false,
        total: money(plan.price),
        perCandle: money(plan.price / plan.quantity),
      };
    }

    const regular = candle.price.amount * plan.quantity;
    const total = Math.min(plan.price ?? regular, regular);
    const discounted = total < regular;
    return {
      ...base,
      lines: [{ variantId: candle.variantId, quantity: plan.quantity }],
      orderable: true,
      total: money(total),
      perCandle: money(total / plan.quantity),
      ...(discounted
        ? {
            regularTotal: money(regular),
            savings: money(regular - total),
            savingsPercent: percentOff(regular, total),
          }
        : {}),
    };
  });
}
