// Shopify-Warenkorb-Permalink: legt den Warenkorb an und springt direkt in den
// Checkout des Shops, ganz ohne API-Aufruf. https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks
const SHOP_ORIGIN = "https://fosurecandles.com";
const VARIANT_GID_PREFIX = "gid://shopify/ProductVariant/";

export const MAX_QUANTITY = 10;

export type CartLine = { variantId: string; quantity: number };

function toPermalinkSegment({ variantId, quantity }: CartLine): string {
  const id = variantId.startsWith(VARIANT_GID_PREFIX)
    ? variantId.slice(VARIANT_GID_PREFIX.length)
    : "";
  if (!/^\d+$/.test(id)) {
    throw new Error(`Keine gültige Varianten-ID: ${variantId}`);
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    throw new Error(`Ungültige Menge: ${quantity}`);
  }
  return `${id}:${quantity}`;
}

export function buildCartPermalink(lines: CartLine[]): string {
  if (lines.length === 0) {
    throw new Error("Warenkorb ohne Positionen");
  }
  return `${SHOP_ORIGIN}/cart/${lines.map(toPermalinkSegment).join(",")}`;
}
