"use client";

import { useSyncExternalStore } from "react";
import { CARRIER, DELIVERY_DAYS, formatDeliveryWindow } from "@/lib/delivery";

const subscribe = () => () => {};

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
          Mit <span className="font-medium">{CARRIER}</span> voraussichtlich bei
          dir:{" "}
          <span className="font-semibold whitespace-nowrap">
            {deliveryWindow}
          </span>
        </>
      ) : (
        <>
          Mit <span className="font-medium">{CARRIER}</span> bei dir in{" "}
          <span className="font-semibold whitespace-nowrap">
            {DELIVERY_DAYS.min}–{DELIVERY_DAYS.max} Werktagen
          </span>
        </>
      )}
    </p>
  );
}
