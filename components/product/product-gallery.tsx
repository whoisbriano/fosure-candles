"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/lib/products/types";

const SWIPE_THRESHOLD_PX = 50;

const navButton =
  "absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden";

type ProductGalleryProps = {
  images: ProductImage[];
  // Liegt über dem Bild, z. B. Fakten-Kacheln am unteren Rand.
  overlay?: ReactNode;
};

// Der Bogen greift die Form des Fosure-Etiketts auf, inklusive der feinen
// zweiten Rahmenlinie.
export function ProductGallery({ images, overlay }: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = images.length;
  if (count === 0) return null;

  const go = (delta: number) =>
    setIndex((current) => (current + delta + count) % count);

  return (
    <div>
      <div className="rounded-t-full border border-scent/40 p-2 sm:p-3">
        <div
          className="relative aspect-4/5 overflow-hidden rounded-t-full bg-secondary"
          role="group"
          aria-roledescription="Bildergalerie"
          aria-label="Produktbilder"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const start = touchStartX.current;
            const end = event.changedTouches[0]?.clientX;
            touchStartX.current = null;
            if (start === null || end === undefined || count < 2) return;
            const delta = end - start;
            if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) go(delta < 0 ? 1 : -1);
          }}
        >
          {images.map((image, imageIndex) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              priority={imageIndex === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              aria-hidden={imageIndex !== index}
              className={cn(
                "object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none",
                imageIndex === index ? "opacity-100" : "opacity-0"
              )}
            />
          ))}

          {count > 1 ? (
            <>
              <button
                type="button"
                aria-label="Vorheriges Bild"
                className={cn(navButton, "left-4")}
                onClick={() => go(-1)}
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Nächstes Bild"
                className={cn(navButton, "right-4")}
                onClick={() => go(1)}
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </>
          ) : null}

          {overlay ? (
            <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
              {overlay}
            </div>
          ) : null}
        </div>
      </div>

      {count > 1 ? (
        <div className="mt-4 flex items-end justify-between gap-4">
          <ul className="flex gap-2 sm:gap-3">
            {images.map((image, imageIndex) => {
              const isCurrent = imageIndex === index;
              return (
                <li key={image.src}>
                  <button
                    type="button"
                    aria-label={`Bild ${imageIndex + 1} anzeigen`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => setIndex(imageIndex)}
                    className={cn(
                      "relative block h-16 w-12 overflow-hidden rounded-t-full bg-secondary ring-offset-2 ring-offset-background transition-opacity focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden sm:h-20 sm:w-16",
                      isCurrent
                        ? "ring-1 ring-scent"
                        : "opacity-50 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
          <p
            aria-live="polite"
            className="font-mono text-xs text-muted-foreground tabular-nums"
          >
            <span className="sr-only">Bild </span>
            <span>
              {index + 1} / {count}
            </span>
          </p>
        </div>
      ) : null}
    </div>
  );
}
