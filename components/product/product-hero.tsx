import { Flame, Leaf, RotateCcw, Truck } from "lucide-react";
import type { ProductContent } from "@/lib/products/types";
import type { PurchaseData } from "@/lib/shopify/purchase-data";
import { PaymentIcons } from "./payment-icons";
import { ProductGallery } from "./product-gallery";
import { PurchasePanel } from "./purchase-panel";
import { RatingStars } from "./rating-stars";

const BENEFITS = [
  { icon: Truck, text: "Lieferung in 1–3 Werktagen" },
  { icon: RotateCcw, text: "Kostenlose Rücksendung innerhalb von 14 Tagen" },
  { icon: Flame, text: "Ca. 50 Stunden Brenndauer" },
  { icon: Leaf, text: "Vegan, CMR- & phthalatfrei" },
] as const;

type ProductHeroProps = {
  product: ProductContent;
  purchase: PurchaseData;
};

export function ProductHero({ product, purchase }: ProductHeroProps) {
  return (
    <section
      aria-labelledby="product-title"
      className="container mx-auto max-w-7xl py-6 lg:py-12"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} />
        </div>

        <div className="lg:sticky lg:top-8 lg:col-span-5 lg:self-start">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {product.eyebrow}
          </p>
          <h1
            id="product-title"
            className="mt-3 font-heading text-5xl leading-tight font-semibold tracking-tight sm:text-6xl"
          >
            {product.name}
          </h1>
          <div className="mt-3">
            <RatingStars
              average={product.rating.average}
              count={product.rating.count}
            />
          </div>

          <p className="mt-6 text-xl font-medium">{product.claim}</p>
          <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <dl className="mt-6 divide-y divide-border border-y border-border">
            {product.scentNotes.map((note) => (
              <div key={note.label} className="flex gap-4 py-3 text-sm">
                <dt className="w-16 shrink-0 pt-0.5 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {note.label}
                </dt>
                <dd>{note.notes}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <PurchasePanel
              variantId={purchase.variantId}
              price={purchase.price}
              availableForSale={purchase.availableForSale}
            />
          </div>

          <ul className="mt-6 space-y-2 text-sm">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon className="size-4 shrink-0" aria-hidden />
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
