// Shopify-Warenkorb-Permalink: legt den Warenkorb an und springt direkt in den
// Checkout des Shops, ganz ohne API-Aufruf. https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks
const SHOP_ORIGIN = "https://fosurecandles.com";
const VARIANT_GID_PREFIX = "gid://shopify/ProductVariant/";

export const MAX_QUANTITY = 10;

export function buildCartPermalink(
  variantGid: string,
  quantity: number
): string {
  const variantId = variantGid.startsWith(VARIANT_GID_PREFIX)
    ? variantGid.slice(VARIANT_GID_PREFIX.length)
    : "";
  if (!/^\d+$/.test(variantId)) {
    throw new Error(`Keine gültige Varianten-ID: ${variantGid}`);
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    throw new Error(`Ungültige Menge: ${quantity}`);
  }
  return `${SHOP_ORIGIN}/cart/${variantId}:${quantity}`;
}
