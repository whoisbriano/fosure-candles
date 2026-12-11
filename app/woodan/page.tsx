import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/product/announcement-bar";
import { ProductHero } from "@/components/product/product-hero";
import { SiteHeader } from "@/components/product/site-header";
import { woodan } from "@/lib/products/woodan";
import { getPurchaseData } from "@/lib/shopify/product";

// Preis und Verfügbarkeit höchstens 5 Minuten alt.
export const revalidate = 300;

export const metadata: Metadata = {
  title: woodan.seo.title,
  description: woodan.seo.description,
  alternates: { canonical: "/woodan" },
  openGraph: {
    title: woodan.seo.title,
    description: woodan.seo.description,
    type: "website",
    images: woodan.images.slice(0, 1).map((image) => ({
      url: image.src,
      width: image.width,
      height: image.height,
      alt: image.alt,
    })),
  },
};

export default async function WoodanPage() {
  const livePurchase = await getPurchaseData(woodan.handle).catch(
    (error: unknown) => {
      console.error("[shopify] Kaufdaten nicht abrufbar:", error);
      return null;
    }
  );

  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <ProductHero
          product={woodan}
          purchase={livePurchase ?? woodan.fallbackPurchase}
        />
      </main>
    </>
  );
}
