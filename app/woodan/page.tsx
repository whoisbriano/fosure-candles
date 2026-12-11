import type { Metadata, Viewport } from "next";
import { AnnouncementBar } from "@/components/product/announcement-bar";
import { PressStrip } from "@/components/product/press-strip";
import { ProductHero } from "@/components/product/product-hero";
import { ScentPyramid } from "@/components/product/scent-pyramid";
import { SiteHeader } from "@/components/product/site-header";
import { buildOffers } from "@/lib/products/offers";
import { woodan } from "@/lib/products/woodan";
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
export const viewport: Viewport = { themeColor: "#100c0a" };

async function getLivePurchase(handle: string): Promise<PurchaseData | null> {
  try {
    return await getPurchaseData(handle);
  } catch (error) {
    console.error("[shopify] Kaufdaten nicht abrufbar:", { handle, error });
    return null;
  }
}

export default async function WoodanPage() {
  const addOn = woodan.addOn;
  const [liveCandle, liveAddOn] = await Promise.all([
    getLivePurchase(woodan.handle),
    addOn ? getLivePurchase(addOn.handle) : null,
  ]);

  const candle = liveCandle ?? woodan.fallbackPurchase;
  const offers = buildOffers(
    candle,
    addOn
      ? {
          title: addOn.title,
          detail: addOn.detail,
          purchase: liveAddOn ?? addOn.fallbackPurchase,
        }
      : null
  );

  return (
    <div className="dark scent-woodan min-h-screen bg-background text-foreground">
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <ProductHero
          product={woodan}
          offers={offers}
          availableForSale={candle.availableForSale}
        />
        <PressStrip />
        <ScentPyramid scent={woodan.scent} />
      </main>
    </div>
  );
}
