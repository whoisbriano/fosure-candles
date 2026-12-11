import type { PurchaseData } from "@/lib/shopify/purchase-data";

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ScentNote = { label: string; notes: string };

export type ProductContent = {
  handle: string;
  name: string;
  eyebrow: string;
  claim: string;
  description: string;
  scentNotes: ScentNote[];
  rating: { average: number; count: number };
  images: ProductImage[];
  // Greift, wenn Shopify nicht erreichbar oder kein Token gesetzt ist.
  fallbackPurchase: PurchaseData;
  seo: { title: string; description: string };
};
