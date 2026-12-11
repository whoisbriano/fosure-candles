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
  // Das vergünstigte Set mit dem niedrigsten Preis pro Kerze. Wird berechnet
  // statt gepflegt, damit die Aussage auch nach einer Preisänderung stimmt.
  bestValue: boolean;
};

const toCents = (amount: number) => Math.round(amount * 100) / 100;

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

  const offers = plans.map((plan): Omit<Offer, "bestValue"> => {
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
        ? { regularTotal: money(regular), savings: money(regular - total) }
        : {}),
    };
  });

  const cheapestPerCandle = Math.min(
    ...offers
      .filter((offer) => offer.savings)
      .map((offer) => offer.perCandle.amount)
  );
  const best = offers.find(
    (offer) => offer.savings && offer.perCandle.amount === cheapestPerCandle
  );
  return offers.map((offer) => ({ ...offer, bestValue: offer === best }));
}
