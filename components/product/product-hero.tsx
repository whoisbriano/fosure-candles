import { Flame, Leaf, RotateCcw, ShieldCheck } from "lucide-react";
import type { Offer } from "@/lib/products/offers";
import type { ProductContent } from "@/lib/products/types";
import { MakerStamp } from "./maker-stamp";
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
      <div className="container mx-auto grid max-w-7xl gap-x-16 gap-y-8 pt-4 pb-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:pb-24">
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:pt-12">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {product.kind}
          </p>
          {/* Wie auf dem Etikett: „Fragrance:“ und darunter der Name. */}
          <p className="mt-6 font-heading text-2xl text-scent italic">
            Fragrance:
          </p>
          <h1
            id="product-title"
            className="font-heading text-8xl leading-none lg:text-9xl"
          >
            {product.name}
          </h1>
          <div className="mt-4">
            <RatingStars
              average={product.rating.average}
              count={product.rating.count}
            />
          </div>
        </div>

        <div className="relative lg:sticky lg:top-8 lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start">
          <MakerStamp className="absolute top-0 right-0 z-10" />
          <ProductGallery images={product.images} />
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2">
          <p className="font-heading text-3xl leading-tight italic sm:text-4xl">
            {product.claim}
          </p>
          <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
            {product.story}
          </p>

          <div className="mt-8">
            <ScentTeaser tiers={product.scent.tiers} />
          </div>

          <div className="mt-8">
            <PurchasePanel
              offers={offers}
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
