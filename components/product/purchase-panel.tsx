"use client";

import { useState } from "react";
import { Minus, Plus, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, type Money } from "@/lib/format";
import { getFreeShippingProgress } from "@/lib/shipping";
import { buildCartPermalink, MAX_QUANTITY } from "@/lib/shopify/cart-permalink";

type PurchasePanelProps = {
  variantId: string;
  price: Money;
  availableForSale: boolean;
};

const stepperButton =
  "flex h-full w-11 items-center justify-center transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-40";

export function PurchasePanel({
  variantId,
  price,
  availableForSale,
}: PurchasePanelProps) {
  const [quantity, setQuantity] = useState(1);
  const total: Money = { ...price, amount: price.amount * quantity };
  const shipping = getFreeShippingProgress(total.amount);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-3xl font-semibold tabular-nums">
          {formatPrice(price)}
        </p>
        <p className="text-xs text-muted-foreground">
          inkl. MwSt., zzgl. Versand
        </p>
      </div>

      <div className="mt-4 flex gap-3">
        {availableForSale ? (
          <>
            <div
              role="group"
              aria-label="Menge"
              className="flex h-12 shrink-0 items-center overflow-hidden rounded-md border border-input"
            >
              <button
                type="button"
                aria-label="Menge verringern"
                className={stepperButton}
                disabled={quantity <= 1}
                onClick={() => setQuantity((value) => value - 1)}
              >
                <Minus className="size-4" aria-hidden />
              </button>
              <output
                aria-live="polite"
                className="w-8 text-center font-medium tabular-nums"
              >
                {quantity}
              </output>
              <button
                type="button"
                aria-label="Menge erhöhen"
                className={stepperButton}
                disabled={quantity >= MAX_QUANTITY}
                onClick={() => setQuantity((value) => value + 1)}
              >
                <Plus className="size-4" aria-hidden />
              </button>
            </div>
            <Button asChild size="lg" className="h-12 flex-1 text-base">
              <a href={buildCartPermalink(variantId, quantity)}>
                Jetzt kaufen
                {quantity > 1 ? ` · ${formatPrice(total)}` : null}
              </a>
            </Button>
          </>
        ) : (
          <Button size="lg" className="h-12 flex-1 text-base" disabled>
            Ausverkauft
          </Button>
        )}
      </div>

      {availableForSale ? (
        <div className="mt-4">
          <p className="flex items-center gap-2 text-sm">
            <Truck className="size-4 shrink-0" aria-hidden />
            {shipping.reached
              ? "Dein Versand innerhalb Deutschlands ist kostenlos."
              : `Noch ${formatPrice({ ...price, amount: shipping.remaining })} bis zum kostenlosen Versand in Deutschland.`}
          </p>
          <div
            className="mt-2 h-1 overflow-hidden rounded-full bg-secondary"
            aria-hidden
          >
            <div
              className="h-full origin-left bg-foreground transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{ transform: `scaleX(${shipping.progress})` }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
