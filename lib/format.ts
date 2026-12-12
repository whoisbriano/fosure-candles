export type Money = { amount: number; currencyCode: string };

export function formatPrice(money: Money): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: money.currencyCode,
  }).format(money.amount);
}

// Für Zusätze wie „Spare 5 €": glatte Beträge ohne Nachkommastellen.
export function formatPriceShort(money: Money): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: money.currencyCode,
    minimumFractionDigits: Number.isInteger(money.amount) ? 0 : 2,
  }).format(money.amount);
}
