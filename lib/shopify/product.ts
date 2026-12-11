import { isStorefrontConfigured, storefrontFetch } from "./client";
import {
  toPurchaseData,
  type PurchaseData,
  type PurchaseQueryData,
} from "./purchase-data";

const PURCHASE_QUERY = /* GraphQL */ `
  query ProductPurchase($handle: String!) {
    product(handle: $handle) {
      variants(first: 1) {
        nodes {
          id
          availableForSale
          price {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

// Preis und Verfügbarkeit live aus Shopify. `null` heißt: kein Token gesetzt
// oder Produkt nicht im Headless-Kanal veröffentlicht. Die Seite nutzt dann
// die hinterlegten Fallback-Werte.
export async function getPurchaseData(
  handle: string
): Promise<PurchaseData | null> {
  if (!isStorefrontConfigured()) return null;
  const data = await storefrontFetch<PurchaseQueryData>(
    PURCHASE_QUERY,
    { handle },
    { revalidate: 300, tags: [`shopify-product:${handle}`] }
  );
  return toPurchaseData(data);
}
