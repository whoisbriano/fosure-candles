"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, formatPriceShort } from "@/lib/format";
import type { Offer } from "@/lib/products/offers";
import { getFreeShippingProgress } from "@/lib/shipping";
import { buildCartPermalink } from "@/lib/shopify/cart-permalink";
import { DeliveryEstimate } from "./delivery-estimate";

type PurchasePanelProps = {
  offers: Offer[];
  // Vorausgewähltes Angebot; ohne Angabe das erste.
  initialOfferId?: string;
  availableForSale: boolean;
};

export function PurchasePanel({
  offers,
  initialOfferId,
  availableForSale,
}: PurchasePanelProps) {
  const [selectedId, setSelectedId] = useState(initialOfferId ?? offers[0]?.id);
  const selected = offers.find((offer) => offer.id === selectedId) ?? offers[0];
  if (!selected) return null;

  if (!availableForSale) {
    return (
      <Button size="lg" className="h-14 w-full text-base" disabled>
        Ausverkauft
      </Button>
    );
  }

  const shipping = getFreeShippingProgress(selected.total.amount);

  return (
    <div>
      <fieldset>
        <legend className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Wähle dein Set
        </legend>
        <div className="mt-2 space-y-2">
          {offers.map((offer) => {
            const tags = [
              offer.savings ? `Spare ${formatPriceShort(offer.savings)}` : null,
              getFreeShippingProgress(offer.total.amount).reached
                ? "Gratis-Versand"
                : null,
            ].filter((tag) => tag !== null);
            return (
              <label
                key={offer.id}
                className="flex cursor-pointer items-center gap-3 rounded-md border border-border py-2 pr-4 pl-3 transition-colors hover:border-input has-checked:border-foreground has-checked:bg-card has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background"
              >
                <input
                  type="radio"
                  name="offer"
                  value={offer.id}
                  checked={offer.id === selected.id}
                  onChange={() => setSelectedId(offer.id)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden
                  className="flex size-4 shrink-0 items-center justify-center rounded-full border border-input peer-checked:border-foreground peer-checked:[&>span]:bg-foreground"
                >
                  <span className="size-2 rounded-full" />
                </span>
                <Image
                  src={offer.image.src}
                  alt={offer.image.alt}
                  width={offer.image.width}
                  height={offer.image.height}
                  sizes="44px"
                  className="size-11 shrink-0 rounded-sm bg-secondary object-cover"
                />
                {/* Am Handy drei Zeilen (Titel, Größe, Vorteile über die volle
                    Breite), ab sm zwei: So bricht nirgends Text mitten im Wort. */}
                <span className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 sm:items-center">
                  <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-x-2">
                    <span className="font-medium">{offer.title}</span>
                    <span className="text-sm text-muted-foreground">
                      {offer.size}
                    </span>
                  </span>
                  <span className="text-right sm:row-span-2">
                    <span className="flex items-baseline justify-end gap-2">
                      {offer.regularTotal ? (
                        <span className="text-sm text-muted-foreground tabular-nums">
                          <span className="sr-only">statt </span>
                          <s>{formatPrice(offer.regularTotal)}</s>
                        </span>
                      ) : null}
                      <span className="font-semibold tabular-nums">
                        {formatPrice(offer.total)}
                      </span>
                    </span>
                    {offer.quantity > 1 ? (
                      <span className="block text-sm text-muted-foreground tabular-nums">
                        {formatPrice(offer.perCandle)} pro Kerze
                      </span>
                    ) : null}
                  </span>
                  {tags.length > 0 ? (
                    <span className="col-span-2 flex flex-wrap gap-x-3 font-mono text-xs tracking-wide text-scent uppercase sm:col-span-1">
                      {tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </span>
                  ) : offer.hint ? (
                    <span className="col-span-2 text-sm text-muted-foreground sm:col-span-1">
                      {offer.hint}
                    </span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {selected.orderable ? (
        <Button asChild size="lg" className="mt-3 h-12 w-full text-base">
          <a href={buildCartPermalink(selected.lines)}>
            <ShoppingBag aria-hidden />
            Jetzt bestellen · {formatPrice(selected.total)}
          </a>
        </Button>
      ) : (
        <Button size="lg" className="mt-3 h-12 w-full text-base" disabled>
          {selected.title}: bald bestellbar
        </Button>
      )}
      <p className="mt-2 text-center text-xs text-muted-foreground">
        inkl. MwSt. · sicherer Checkout über unseren Shop
      </p>

      {selected.orderable ? (
        <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
          <DeliveryEstimate />
          <p className="flex items-center gap-3">
            <Truck className="size-4 shrink-0 text-scent" aria-hidden />
            {shipping.reached
              ? "Dein Versand innerhalb Deutschlands ist kostenlos."
              : `Noch ${formatPrice({ ...selected.total, amount: shipping.remaining })} bis zum kostenlosen Versand (DE).`}
          </p>
        </div>
      ) : null}
    </div>
  );
}
