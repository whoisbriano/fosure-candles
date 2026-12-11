"use client";

import { useSyncExternalStore } from "react";
import { PackageCheck } from "lucide-react";
import { DELIVERY_DAYS, formatDeliveryWindow } from "@/lib/delivery";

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
    <p className="flex items-center gap-3">
      <PackageCheck className="size-4 shrink-0 text-scent" aria-hidden />
      <span>
        <span className="font-medium">Auf Lager.</span>{" "}
        {deliveryWindow
          ? `Voraussichtlich bei dir: ${deliveryWindow}`
          : `Bei dir in ${DELIVERY_DAYS.min}–${DELIVERY_DAYS.max} Werktagen`}
      </span>
    </p>
  );
}
