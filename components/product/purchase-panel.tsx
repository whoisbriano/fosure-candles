"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { formatPrice, formatPriceShort } from "@/lib/format";
import type { Offer } from "@/lib/products/offers";
import { getFreeShippingProgress } from "@/lib/shipping";
import { cn } from "@/lib/utils";
import { buildCartPermalink } from "@/lib/shopify/cart-permalink";
import { DeliveryEstimate } from "./delivery-estimate";

// Rabatt und Gratis-Versand sehen gleich aus: beides ist ein Vorteil des Sets.
const BENEFIT_TAG =
  "rounded-sm bg-benefit px-2 py-0.5 text-xs font-semibold text-benefit-foreground";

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
        {/* Nur für Screenreader: Die Karten erklären sich selbst, die Zeile
            gehört der Lieferzeit über dem Button. */}
        <legend className="sr-only">Wähle dein Set</legend>
        {/* Container-Abfrage (@lg) statt Bildschirmbreite: Am Tablet ist die
            Kaufbox-Spalte schmaler als auf einem quer gehaltenen Handy. */}
        <div className="@container space-y-4">
          {offers.map((offer) => {
            const freeShipping =
              offer.orderable &&
              getFreeShippingProgress(offer.total.amount).reached;
            return (
              <label
                key={offer.id}
                className="flex cursor-pointer items-center gap-2 rounded-md border border-border px-3 py-3 transition-colors hover:border-input has-checked:border-foreground has-checked:bg-card has-checked:ring-1 has-checked:ring-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring @xs:gap-3 @xs:pr-4"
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
                {/* In schmalen Spalten drei Zeilen (Titel, Größe, Vorteile über
                    die volle Breite), in breiten zwei: So bricht nirgends Text
                    mitten im Wort. */}
                <span className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 @lg:items-center">
                  <span className="flex flex-col @lg:flex-row @lg:items-baseline @lg:gap-x-2">
                    <span className="font-medium">{offer.title}</span>
                    <span className="text-sm text-muted-foreground">
                      {offer.size}
                    </span>
                  </span>
                  <span className="text-right @lg:row-span-2">
                    <span className="flex items-baseline justify-end gap-2">
                      {offer.regularTotal ? (
                        <span className="text-sm text-muted-foreground tabular-nums">
                          <span className="sr-only">statt </span>
                          <s>{formatPrice(offer.regularTotal)}</s>
                        </span>
                      ) : null}
                      <span className="leading-6 font-semibold tabular-nums @lg:text-lg">
                        {formatPrice(offer.total)}
                      </span>
                    </span>
                    {offer.quantity > 1 ? (
                      <span className="block text-sm text-muted-foreground tabular-nums">
                        {formatPrice(offer.perCandle)} pro Kerze
                      </span>
                    ) : null}
                  </span>
                  <span className="col-span-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm @lg:col-span-1">
                    {offer.savings ? (
                      <span className={BENEFIT_TAG}>
                        {formatPriceShort(offer.savings)} Rabatt
                        {/* Unter 1 % lieber gar keine Prozentangabe als "0 %". */}
                        {offer.savingsPercent
                          ? ` (${offer.savingsPercent}\u00a0%)`
                          : null}
                      </span>
                    ) : null}
                    {freeShipping ? (
                      <span className={BENEFIT_TAG}>Gratis-Versand</span>
                    ) : null}
                    {offer.orderable ? null : (
                      <span className="rounded-sm px-2 py-0.5 text-xs font-medium ring-1 ring-input ring-inset">
                        Bald erhältlich
                      </span>
                    )}
                    {!offer.savings && !freeShipping && offer.hint ? (
                      <span
                        className={cn(
                          "text-muted-foreground",
                          // Neben der Marke ist in schmalen Spalten kein Platz.
                          !offer.orderable && "hidden @lg:inline"
                        )}
                      >
                        {offer.hint}
                      </span>
                    ) : null}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Lieferzeit direkt über dem Button, wo die Entscheidung fällt. Beim
          nicht bestellbaren Angebot bleibt die Zeile leer statt zu
          verschwinden, sonst springt der Button. */}
      <div className="mt-6 text-center">
        {selected.orderable ? (
          <DeliveryEstimate />
        ) : (
          <div aria-hidden className="h-5" />
        )}
      </div>

      {selected.orderable ? (
        <Button
          asChild
          variant="cta"
          size="lg"
          className="mt-4 h-12 w-full text-base font-semibold"
        >
          <a href={buildCartPermalink(selected.lines)}>
            {/* Ein gemeinsamer Span hält den MwSt.-Hinweis auf der Grundlinie
                des Preises (der Button zentriert seine Kinder sonst einzeln).
                Volle Deckkraft: Die kleine Schrift hat auf der Signalfarbe
                ohnehin wenig Kontrast (siehe --cta in globals.css),
                halbtransparent wäre sie kaum noch lesbar. */}
            <span>
              Jetzt bestellen · {formatPrice(selected.total)}{" "}
              <span className="text-xs font-normal">inkl. MwSt.</span>
            </span>
          </a>
        </Button>
      ) : (
        <Button size="lg" className="mt-4 h-12 w-full text-base" disabled>
          {selected.title}: bald bestellbar
        </Button>
      )}
      {/* Fortschritt bis zum Gratis-Versand. Der Balken ist nur Grafik, die
          Aussage steht im Text darüber. Beim nicht bestellbaren Angebot bleibt
          der Platz reserviert, damit darunter nichts springt. */}
      <div className={cn("mt-6", !selected.orderable && "invisible")}>
        <p className="text-center text-sm">
          {shipping.reached ? (
            "Kostenloser Versand innerhalb Deutschlands"
          ) : (
            <>
              Noch{" "}
              <span className="font-semibold whitespace-nowrap">
                {formatPrice({
                  ...selected.total,
                  amount: shipping.remaining,
                })}
              </span>{" "}
              bis zum kostenlosen Versand (DE)
            </>
          )}
        </p>
        <div
          aria-hidden
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"
        >
          <div
            data-testid="free-shipping-bar"
            className="h-full rounded-full bg-foreground transition-[width] duration-300 ease-out motion-reduce:transition-none"
            style={{ width: `${Math.round(shipping.progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
