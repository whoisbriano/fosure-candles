"use client";

import { useState } from "react";
import { ShoppingBag, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import type { Offer } from "@/lib/products/offers";
import { getFreeShippingProgress } from "@/lib/shipping";
import { buildCartPermalink } from "@/lib/shopify/cart-permalink";
import { DeliveryEstimate } from "./delivery-estimate";

type PurchasePanelProps = {
  offers: Offer[];
  availableForSale: boolean;
};

export function PurchasePanel({
  offers,
  availableForSale,
}: PurchasePanelProps) {
  const [selectedId, setSelectedId] = useState(offers[0]?.id);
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
        <div className="mt-3 space-y-2">
          {offers.map((offer) => {
            const freeShipping = getFreeShippingProgress(
              offer.total.amount
            ).reached;
            return (
              <label
                key={offer.id}
                className="flex cursor-pointer items-center gap-4 rounded-md border border-input px-4 py-3 transition-colors hover:border-foreground has-checked:border-scent has-checked:bg-scent/10 has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background"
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
                  className="flex size-4 shrink-0 items-center justify-center rounded-full border border-input peer-checked:border-scent peer-checked:[&>span]:bg-scent"
                >
                  <span className="size-2 rounded-full" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{offer.title}</span>
                  <span className="block text-sm text-muted-foreground">
                    {offer.detail}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block font-semibold tabular-nums">
                    {formatPrice(offer.total)}
                  </span>
                  {freeShipping ? (
                    <span className="block font-mono text-xs tracking-wide text-scent uppercase">
                      Gratis-Versand
                    </span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <Button asChild size="lg" className="mt-4 h-14 w-full text-base">
        <a href={buildCartPermalink(selected.lines)}>
          <ShoppingBag aria-hidden />
          Jetzt bestellen · {formatPrice(selected.total)}
        </a>
      </Button>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        inkl. MwSt. · sicherer Checkout über unseren Shop
      </p>

      <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
        <DeliveryEstimate />
        <div>
          <p className="flex items-center gap-3">
            <Truck className="size-4 shrink-0 text-scent" aria-hidden />
            {shipping.reached
              ? "Dein Versand innerhalb Deutschlands ist kostenlos."
              : `Noch ${formatPrice({ ...selected.total, amount: shipping.remaining })} bis zum kostenlosen Versand (DE).`}
          </p>
          <div
            className="mt-2 ml-7 h-1 overflow-hidden rounded-full bg-secondary"
            aria-hidden
          >
            <div
              className="h-full origin-left bg-scent transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{ transform: `scaleX(${shipping.progress})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
