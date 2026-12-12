"use client";

import { useSyncExternalStore } from "react";
import { CARRIER, DELIVERY_DAYS, formatDeliveryWindow } from "@/lib/delivery";
import { DhlWordmark } from "./dhl-wordmark";

const subscribe = () => () => {};

// Der Schriftzug ersetzt das Wort und steht in Textfarbe, so liest er sich
// wie ein Wort im Satz. Screenreader lesen weiter "DHL" als Text, die Grafik
// selbst ist für sie stumm.
function Carrier() {
  return (
    <>
      <DhlWordmark className="mx-0.5 inline-block h-2.5 w-auto align-middle" />
      <span className="sr-only">{CARRIER}</span>
    </>
  );
}

// Das Lieferfenster hängt vom Datum des Besuchers ab und darf deshalb nicht
// aus dem Seiten-Cache kommen: Auf dem Server steht die Tagesspanne, im
// Browser das konkrete Datum.
export function DeliveryEstimate() {
  const deliveryWindow = useSyncExternalStore(
    subscribe,
    () => formatDeliveryWindow(new Date()),
    () => null
  );

  return (
    <p className="text-sm text-balance">
      {/* Der Punkt ist Schmuck: Die Aussage steht als Text daneben. */}
      <span
        aria-hidden
        className="mr-2 inline-block size-2 rounded-full bg-success align-middle"
      />
      <span className="font-medium">Auf Lager.</span>{" "}
      {deliveryWindow ? (
        <>
          Mit <Carrier /> voraussichtlich bei dir:{" "}
          <span className="font-semibold whitespace-nowrap">
            {deliveryWindow}
          </span>
        </>
      ) : (
        <>
          Mit <Carrier /> bei dir in{" "}
          <span className="font-semibold whitespace-nowrap">
            {DELIVERY_DAYS.min}–{DELIVERY_DAYS.max} Werktagen
          </span>
        </>
      )}
    </p>
  );
}
