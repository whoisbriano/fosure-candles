import type { Money } from "@/lib/format";

export type PurchaseData = {
  variantId: string;
  availableForSale: boolean;
  price: Money;
};

type ShopifyMoney = { amount: string; currencyCode: string };

export type PurchaseQueryData = {
  product: {
    variants: {
      nodes: Array<{
        id: string;
        availableForSale: boolean;
        price: ShopifyMoney;
      }>;
    };
  } | null;
};

export function toPurchaseData(data: PurchaseQueryData): PurchaseData | null {
  const variant = data.product?.variants.nodes[0];
  if (!variant) return null;
  return {
    variantId: variant.id,
    availableForSale: variant.availableForSale,
    price: {
      amount: Number(variant.price.amount),
      currencyCode: variant.price.currencyCode,
    },
  };
}
