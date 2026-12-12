import type { Metadata, Viewport } from "next";
import { PressStrip } from "@/components/product/press-strip";
import { ProductHero } from "@/components/product/product-hero";
import { ReviewsSection } from "@/components/product/reviews-section";
import { ScentProfile } from "@/components/product/scent-profile";
import { ScentPyramid } from "@/components/product/scent-pyramid";
import { SiteFooter } from "@/components/product/site-footer";
import { SiteHeader } from "@/components/product/site-header";
import { buildOffers } from "@/lib/products/offers";
import { woodan } from "@/lib/products/woodan";
import { fosureReviewSource, fosureReviews } from "@/lib/reviews/fosure";
import { getPurchaseData } from "@/lib/shopify/product";
import type { PurchaseData } from "@/lib/shopify/purchase-data";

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
    images: [
      {
        url: woodan.seo.image.src,
        width: woodan.seo.image.width,
        height: woodan.seo.image.height,
        alt: woodan.seo.image.alt,
      },
    ],
  },
};

// Browser-Leiste in der Hintergrundfarbe der Woodan-Duftwelt
// (--background in .scent-woodan, app/globals.css).
export const viewport: Viewport = { themeColor: "#fdfdfc" };

async function getLivePurchase(handle: string): Promise<PurchaseData | null> {
  try {
    return await getPurchaseData(handle);
  } catch (error) {
    console.error("[shopify] Kaufdaten nicht abrufbar:", { handle, error });
    return null;
  }
}

export default async function WoodanPage() {
  const candle =
    (await getLivePurchase(woodan.handle)) ?? woodan.fallbackPurchase;
  const offers = buildOffers(candle, woodan.offers);

  return (
    <div className="scent-woodan min-h-screen bg-background text-foreground">
      <SiteHeader />
      {/* Zwischen allen Sektionen eine feine Linie über die volle Breite
          (Brian, 12.12.2026). Neue Sektionen bekommen sie automatisch. */}
      <main className="divide-y divide-border">
        <ProductHero
          product={woodan}
          offers={offers}
          availableForSale={candle.availableForSale}
        />
        <PressStrip />
        <ScentPyramid scent={woodan.scent} />
        <ScentProfile scent={woodan.scent} />
        <ReviewsSection source={fosureReviewSource} reviews={fosureReviews} />
      </main>
      <SiteFooter />
    </div>
  );
}
