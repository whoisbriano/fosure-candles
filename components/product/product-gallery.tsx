"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import type {
  ImageMeasure,
  ImageOverlay,
  ProductImage,
  ProductVideo,
} from "@/lib/products/types";
import { LabelFrame } from "./label-frame";

const SWIPE_THRESHOLD_PX = 50;

// Liegt auf hellen wie dunklen Fotos: dunkles Glas, weißes Icon, und ein
// zweifarbiger Fokus-Ring, der auf beidem sichtbar bleibt.
const glassButton =
  "absolute size-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-hidden";

// Zoom von der Unterkante aus: Oben fällt leere Fläche weg, der Tisch bleibt.
const FRAMING_CLASS = { close: "origin-bottom scale-125" } as const;

// Schrift auf Fotos: Ein leichter Verlauf hinter dem Bildtext hält den
// Kontrast, auch wenn das Motiv unten unruhig wird.
const OVERLAY_TONE = {
  light: { text: "text-black/80", scrim: "from-white/70" },
  dark: { text: "text-white", scrim: "from-black/60" },
} as const;

function MeasureLine({ measure }: { measure: ImageMeasure }) {
  const vertical = measure.axis === "y";
  const length = `${measure.to - measure.from}%`;
  const line = "absolute border-current/60";
  return (
    <div
      className={cn(line, vertical ? "border-l" : "border-t")}
      style={
        vertical
          ? { left: `${measure.at}%`, top: `${measure.from}%`, height: length }
          : { top: `${measure.at}%`, left: `${measure.from}%`, width: length }
      }
    >
      <span
        className={cn(
          line,
          vertical
            ? "top-0 -left-1.5 w-3 border-t"
            : "-top-1.5 left-0 h-3 border-l"
        )}
      />
      <span
        className={cn(
          line,
          vertical
            ? "bottom-0 -left-1.5 w-3 border-t"
            : "-top-1.5 right-0 h-3 border-l"
        )}
      />
      <span
        className={cn(
          "absolute text-sm whitespace-nowrap tabular-nums",
          vertical
            ? "top-1/2 right-3 -translate-y-1/2"
            : "bottom-3 left-1/2 -translate-x-1/2"
        )}
      >
        {measure.label}
      </span>
    </div>
  );
}

type GalleryOverlayProps = {
  image: ProductImage;
  overlay: ImageOverlay;
  active: boolean;
};

function GalleryOverlay({ image, overlay, active }: GalleryOverlayProps) {
  const tone = OVERLAY_TONE[overlay.tone];
  const ratio = `${image.width} / ${image.height}`;
  return (
    <div
      aria-hidden={!active}
      className={cn(
        "pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none",
        tone.text,
        active ? "opacity-100" : "opacity-0"
      )}
    >
      {overlay.measures ? (
        // Deckt sich mit dem Foto, auch wo object-cover es beschneidet:
        // gleiche Proportionen, mindestens fensterfüllend, mittig. Die Maße
        // stehen zusätzlich im Alt-Text, deshalb für Screenreader versteckt.
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            aspectRatio: ratio,
            width: `max(100cqw, 100cqh * ${ratio})`,
          }}
        >
          {overlay.measures.map((measure) => (
            <MeasureLine key={measure.label} measure={measure} />
          ))}
        </div>
      ) : null}
      <p
        className={cn(
          "absolute inset-x-0 bottom-0 bg-linear-to-t to-transparent px-6 pt-16 pb-6 text-center text-sm text-balance",
          tone.scrim
        )}
      >
        {/* Gruppen wie „Blüten & Gewürz" bleiben zusammen, umbrochen wird
            nur nach einem Trennpunkt, damit keine Zeile mit „·" beginnt. */}
        {overlay.caption.split(" · ").map((part, partIndex, parts) => (
          <Fragment key={part}>
            {partIndex > 0 ? " " : null}
            <span className="whitespace-nowrap">
              {part}
              {partIndex < parts.length - 1 ? " ·" : null}
            </span>
          </Fragment>
        ))}
      </p>
    </div>
  );
}

type GalleryVideoProps = {
  video: ProductVideo;
  active: boolean;
  className?: string;
};

function GalleryVideo({ video, active, className }: GalleryVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  // null = der Besucher hat nichts gewählt, dann gilt seine Systemeinstellung.
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const playing = active && (choice ? choice === "play" : !reducedMotion);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!playing) {
      element.pause();
      return;
    }
    // Browser dürfen Autoplay ablehnen (z. B. im Stromsparmodus). Dann bleibt
    // das Standbild stehen, per Tastatur lässt sich das Video trotzdem starten.
    element.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setChoice("pause");
      }
    });
  }, [playing]);

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        // Lädt erst mit play(), damit das Poster-Bild zuerst da ist (LCP).
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setHasFrame(true)}
        className={cn(
          "absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none",
          active && hasFrame ? "opacity-100" : "opacity-0",
          className
        )}
      >
        {video.webm ? <source src={video.webm} type="video/webm" /> : null}
        <source src={video.mp4} type="video/mp4" />
      </video>
      {active ? (
        <button
          type="button"
          aria-label={playing ? "Video pausieren" : "Video abspielen"}
          // Das Video läuft ohne sichtbaren Button. Wer per Tastatur dorthin
          // springt, bekommt ihn eingeblendet: Bewegung, die länger als fünf
          // Sekunden läuft, muss sich anhalten lassen (WCAG 2.2.2).
          className={cn(
            glassButton,
            "pointer-events-none right-4 bottom-4 flex opacity-0 focus-visible:pointer-events-auto focus-visible:opacity-100"
          )}
          onClick={() => setChoice(playing ? "pause" : "play")}
        >
          {playing ? (
            <Pause className="size-4" aria-hidden />
          ) : (
            <Play className="size-4" aria-hidden />
          )}
        </button>
      ) : null}
    </>
  );
}

// Bogen und Zierrahmen greifen das Fosure-Etikett auf. Nur das Hauptbild
// trägt den Bogen, die Vorschaubilder bleiben schlicht quadratisch.
export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = images.length;
  if (count === 0) return null;

  const go = (delta: number) =>
    setIndex((current) => (current + delta + count) % count);

  return (
    <div>
      {/* Seitenverhältnis und Brüche gehören zum Etikett-Rahmen, siehe
          label-frame.tsx: Das Foto füllt genau das Fenster der inneren Linie. */}
      <div className="relative aspect-60/71">
        <LabelFrame className="absolute inset-0 size-full text-foreground" />
        <div
          // container-type: Maßlinien rechnen mit der Fenstergröße (cqw/cqh).
          className="group [container-type:size] absolute inset-x-1/15 inset-y-1/17 overflow-hidden rounded-t-label-arch bg-secondary"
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
                imageIndex === index ? "opacity-100" : "opacity-0",
                image.framing && FRAMING_CLASS[image.framing]
              )}
            />
          ))}

          {images.map((image, imageIndex) =>
            image.video ? (
              <GalleryVideo
                key={image.src}
                video={image.video}
                active={imageIndex === index}
                className={image.framing && FRAMING_CLASS[image.framing]}
              />
            ) : null
          )}

          {images.map((image, imageIndex) =>
            image.overlay ? (
              <GalleryOverlay
                key={image.src}
                image={image}
                overlay={image.overlay}
                active={imageIndex === index}
              />
            ) : null
          )}

          {/* Auf dem Handy wird gewischt, die Vorschaubilder bleiben als
            Bedienung per Tippen und Tastatur. Pfeile deshalb erst ab sm. */}
          {count > 1 ? (
            <>
              {/* Pfeile erst beim Überfahren mit der Maus, per Tastatur beim
                  Fokus. Am Handy wischt man, dort gibt es sie gar nicht. */}
              <button
                type="button"
                aria-label="Vorheriges Bild"
                className={cn(
                  glassButton,
                  "top-1/2 left-4 hidden -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none sm:flex"
                )}
                onClick={() => go(-1)}
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Nächstes Bild"
                className={cn(
                  glassButton,
                  "top-1/2 right-4 hidden -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none sm:flex"
                )}
                onClick={() => go(1)}
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </>
          ) : null}
        </div>
      </div>

      {count > 1 ? (
        <div className="mt-4 flex items-end justify-between gap-4">
          {/* Ab sm teilen sich die Vorschaubilder die Zeile (höchstens 64 px
              je Bild), am Handy behalten sie 48 px und die Reihe lässt sich
              wischen. Das Polster hält den Fokusrahmen frei vom Abschneiden.
              contain-inline-size: Die Reihe zählt nicht zur Breite der
              Spalte, sonst schiebt sie am Handy die ganze Galerie breiter. */}
          <ul className="-m-1 flex min-w-0 flex-1 gap-2 overflow-x-auto p-1 contain-inline-size sm:overflow-visible">
            {images.map((image, imageIndex) => {
              const isCurrent = imageIndex === index;
              return (
                <li
                  key={image.src}
                  className="shrink-0 sm:max-w-16 sm:min-w-0 sm:flex-1"
                >
                  <button
                    type="button"
                    aria-label={`Bild ${imageIndex + 1} anzeigen`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => setIndex(imageIndex)}
                    className={cn(
                      "relative block size-12 overflow-hidden rounded-sm bg-secondary ring-offset-2 ring-offset-background transition-opacity focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden sm:aspect-square sm:h-auto sm:w-full",
                      isCurrent
                        ? "ring-1 ring-foreground"
                        : "opacity-60 hover:opacity-100"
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
            className="shrink-0 text-xs whitespace-nowrap text-muted-foreground tabular-nums"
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
