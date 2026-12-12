import { Flame, HandHeart, Leaf, RotateCcw } from "lucide-react";
import type { Offer } from "@/lib/products/offers";
import type { ProductContent } from "@/lib/products/types";
import { cn } from "@/lib/utils";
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
  { icon: HandHeart, text: "Handgegossen in Deutschland" },
] as const;

// Eine Reihe aus vier gleichen Feldern, sobald der Platz reicht
// (Container-Abfrage statt Bildschirmbreite: Am Tablet ist die Spalte
// schmaler als am Handy quer).
function Benefits({ className }: { className?: string }) {
  return (
    <div className={cn("@container border-t border-border", className)}>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 text-center text-sm @lg:grid-cols-4 @lg:gap-x-0 @lg:divide-x @lg:divide-border">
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
  );
}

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
      {/* Luft hat Vorrang vor der Bildschirmkante: Am Laptop (ca. 770 px
          Höhe) darf der Bestell-Button unter die Kante rutschen, damit die
          Blöcke nicht gequetscht wirken (Entscheidung vom 11.12.2026). */}
      <div className="container mx-auto grid max-w-7xl gap-x-16 gap-y-8 pt-8 pb-20 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-24 lg:gap-y-2 lg:pt-16 lg:pb-32">
        <div className="lg:col-start-2 lg:row-start-1 lg:max-w-xl">
          {/* Bewertung rechts neben dem Namen statt in eigener Zeile: Die
              gesparte Höhe geht in die Abstände zwischen den Blöcken. Am Handy
              rutscht sie unter den Namen. */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h1
              id="product-title"
              className="font-heading text-4xl leading-none lg:text-5xl"
            >
              {product.name}
            </h1>
            <RatingStars
              average={product.rating.average}
              count={product.rating.count}
            />
          </div>
        </div>

        <div className="lg:sticky lg:top-10 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:w-full lg:max-w-lg lg:self-start lg:justify-self-end">
          <ProductGallery images={product.images} />
          {/* Am Desktop ist die Kaufbox-Spalte deutlich länger als die
              Galerie. Die Vorteile füllen deshalb die Fläche unter den
              Vorschaubildern (Brians Wunsch, 12.12.2026). Am Handy stehen
              sie weiter nach den Zahlarten, sonst schieben sie sich vor die
              Kaufbox. display:none blendet die jeweils andere Reihe auch für
              Screenreader aus. */}
          <Benefits className="mt-10 hidden pt-8 lg:block" />
        </div>

        <div className="lg:col-start-2 lg:row-start-2 lg:max-w-xl">
          <p className="font-heading text-xl leading-tight">{product.claim}</p>
          <p className="mt-5 max-w-prose leading-relaxed text-muted-foreground">
            {product.story}
          </p>

          {/* Drei Gruppen mit klaren Abständen: Name mit Claim als Untertitel,
              Duft (Text, Noten) und Kauf. Innerhalb einer Gruppe 8–20 px,
              dazwischen 32–48 px. */}
          <div className="mt-8">
            <ScentNotes tiers={product.scent.tiers} />
          </div>

          <div className="mt-12">
            <PurchasePanel
              offers={offers}
              initialOfferId={product.defaultOfferId}
              availableForSale={availableForSale}
            />
          </div>

          <div className="mt-8 flex justify-center">
            <PaymentIcons />
          </div>

          <Benefits className="mt-12 pt-10 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
