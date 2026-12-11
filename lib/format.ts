export type Money = { amount: number; currencyCode: string };

export function formatPrice(money: Money): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: money.currencyCode,
  }).format(money.amount);
}
