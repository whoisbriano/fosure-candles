"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import {
  CARRIER,
  CARRIER_LOGO,
  DELIVERY_DAYS,
  formatDeliveryWindow,
} from "@/lib/delivery";

const subscribe = () => () => {};

// Das Logo ersetzt das Wort: Man erkennt den Versender schneller am gelben
// Feld als am Schriftzug. Screenreader lesen weiter "DHL" als Text, das Bild
// selbst ist für sie leer.
function Carrier() {
  return (
    <>
      <Image
        src={CARRIER_LOGO.src}
        alt=""
        width={CARRIER_LOGO.width}
        height={CARRIER_LOGO.height}
        className="mx-0.5 inline-block h-3.5 w-auto rounded-xs align-middle"
      />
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
