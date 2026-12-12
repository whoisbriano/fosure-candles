// Gilt laut Shop für Lieferungen innerhalb Deutschlands (Metafeld
// custom.versand_r_cksendungen). Ändert sich die Schwelle im Shop, hier mitziehen.
export const FREE_SHIPPING_THRESHOLD = 50;

export type FreeShippingProgress = {
  reached: boolean;
  remaining: number;
  progress: number;
};

export function getFreeShippingProgress(
  subtotal: number
): FreeShippingProgress {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  return {
    reached: remaining === 0,
    remaining: Math.round(remaining * 100) / 100,
    progress: Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD),
  };
}
