"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/lib/products/types";

const SWIPE_THRESHOLD_PX = 50;

const navButton =
  "absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 shadow-sm transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = images.length;
  if (count === 0) return null;

  const go = (delta: number) =>
    setIndex((current) => (current + delta + count) % count);

  return (
    <div>
      <div
        className="relative aspect-square overflow-hidden bg-secondary"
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
            sizes="(min-width: 1024px) 58vw, 100vw"
            aria-hidden={imageIndex !== index}
            className={cn(
              "object-cover transition-opacity duration-300 ease-out motion-reduce:transition-none",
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
            <p
              aria-live="polite"
              className="absolute bottom-4 left-4 rounded-full bg-background/90 px-3 py-1 font-mono text-xs tabular-nums"
            >
              <span className="sr-only">Bild </span>
              <span>
                {index + 1} / {count}
              </span>
            </p>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <ul className="mt-3 flex gap-3">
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
                    "relative block size-16 overflow-hidden bg-secondary ring-offset-2 ring-offset-background transition-opacity focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden sm:size-20",
                    isCurrent
                      ? "ring-2 ring-foreground"
                      : "opacity-60 hover:opacity-100"
                  )}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
