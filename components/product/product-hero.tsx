import { Flame, Leaf, RotateCcw, ShieldCheck } from "lucide-react";
import type { Offer } from "@/lib/products/offers";
import type { ProductContent } from "@/lib/products/types";
import { PaymentIcons } from "./payment-icons";
import { ProductGallery } from "./product-gallery";
import { PurchasePanel } from "./purchase-panel";
import { RatingStars } from "./rating-stars";
import { ScentTeaser } from "./scent-teaser";

const BENEFITS = [
  { icon: Flame, text: "Ca. 50 Stunden Brenndauer" },
  { icon: Leaf, text: "Vegan, CMR- & phthalatfrei" },
  { icon: RotateCcw, text: "14 Tage kostenlose Rücksendung" },
  { icon: ShieldCheck, text: "Natürliche Wachsmischung" },
] as const;

type ProductHeroProps = {
  product: ProductContent;
  offers: Offer[];
  availableForSale: boolean;
};

export function ProductHero({
  product,
  offers,
  availableForSale,
}: ProductHeroProps) {
  return (
    <section aria-labelledby="product-title">
      {/* Das Bild ist am Desktop auf max-w-lg begrenzt: So bleiben Bild,
          Duftnoten, alle vier Angebote und der Bestell-Button auf einem
          Laptop-Bildschirm (ca. 770 px Höhe) ohne Scrollen sichtbar, ohne
          dass die Kaufbox gequetscht wirkt. */}
      <div className="container mx-auto grid max-w-7xl gap-x-16 gap-y-6 pt-4 pb-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-5 lg:pt-2 lg:pb-24">
        <div className="lg:col-start-2 lg:row-start-1 lg:max-w-xl">
          {/* Bewertung neben der Produktart statt in einer eigenen Zeile:
              spart am Desktop Höhe für die Kaufbox, am Handy bricht sie um. */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              {product.kind}
            </p>
            <RatingStars
              average={product.rating.average}
              count={product.rating.count}
            />
          </div>
          <h1
            id="product-title"
            className="mt-2 font-heading text-5xl leading-none lg:text-6xl"
          >
            {product.name}
          </h1>
        </div>

        <div className="lg:sticky lg:top-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:w-full lg:max-w-lg lg:self-start lg:justify-self-end">
          <ProductGallery images={product.images} />
        </div>

        <div className="lg:col-start-2 lg:row-start-2 lg:max-w-xl">
          <p className="font-heading text-2xl leading-tight">{product.claim}</p>
          <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">
            {product.story}
          </p>

          <div className="mt-6">
            <ScentTeaser tiers={product.scent.tiers} />
          </div>

          <div className="mt-6">
            <PurchasePanel
              offers={offers}
              initialOfferId={product.defaultOfferId}
              availableForSale={availableForSale}
            />
          </div>

          <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon className="size-4 shrink-0 text-scent" aria-hidden />
                {text}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <PaymentIcons />
          </div>
        </div>
      </div>
    </section>
  );
}
