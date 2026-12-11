import { Flame, Leaf, RotateCcw, ShieldCheck } from "lucide-react";
import type { Offer } from "@/lib/products/offers";
import type { ProductContent } from "@/lib/products/types";
import { PaymentIcons } from "./payment-icons";
import { ProductGallery } from "./product-gallery";
import { PurchasePanel } from "./purchase-panel";
import { RatingStars } from "./rating-stars";
import { ScentNotes } from "./scent-notes";

// Geschützte Leerzeichen (\u00a0) halten Zahl und Einheit in einer Zeile.
const BENEFITS = [
  { icon: Flame, text: "Ca.\u00a050\u00a0Stunden Brenndauer" },
  { icon: Leaf, text: "Vegan, CMR- & phthalatfrei" },
  { icon: RotateCcw, text: "14\u00a0Tage kostenlose Rücksendung" },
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
          <RatingStars
            average={product.rating.average}
            count={product.rating.count}
          />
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
            <ScentNotes notes={product.scent.keyNotes} />
          </div>

          <div className="mt-4">
            <PurchasePanel
              offers={offers}
              initialOfferId={product.defaultOfferId}
              availableForSale={availableForSale}
            />
          </div>

          <div className="mt-4 flex justify-center">
            <PaymentIcons />
          </div>

          {/* Eine Reihe aus vier gleichen Feldern, sobald die Spalte breit
              genug ist (Container-Abfrage statt Bildschirmbreite: Am Tablet
              ist die Spalte schmaler als am Handy quer). */}
          <div className="@container mt-6 border-t border-border pt-6">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-6 text-center text-sm @lg:grid-cols-4 @lg:gap-x-0 @lg:divide-x @lg:divide-border">
              {BENEFITS.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex flex-col items-center gap-2 px-2 text-balance"
                >
                  <Icon className="size-5 shrink-0 text-scent" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
