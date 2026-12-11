import type { PurchaseData } from "@/lib/shopify/purchase-data";

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProductFact = { label: string; value: string };

export type ScentTier = {
  id: "kopf" | "herz" | "basis";
  label: string;
  role: string;
  title: string;
  notes: string[];
  description: string;
  image: ProductImage;
};

export type ScentTrait = { label: string; level: 1 | 2 | 3 | 4 | 5 };

export type ProductAddOn = {
  handle: string;
  title: string;
  detail: string;
  // Greift, wenn Shopify nicht erreichbar oder kein Token gesetzt ist.
  fallbackPurchase: PurchaseData;
};

export type ProductContent = {
  handle: string;
  name: string;
  kind: string;
  claim: string;
  story: string;
  facts: ProductFact[];
  scent: {
    headline: string;
    intro: string;
    tiers: ScentTier[];
    intensity: string;
    traits: ScentTrait[];
  };
  rating: { average: number; count: number };
  images: ProductImage[];
  // Greift, wenn Shopify nicht erreichbar oder kein Token gesetzt ist.
  fallbackPurchase: PurchaseData;
  addOn?: ProductAddOn;
  seo: { title: string; description: string; image: ProductImage };
};
