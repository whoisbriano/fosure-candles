import Image from "next/image";
import type { ProductContent } from "@/lib/products/types";
import { cn } from "@/lib/utils";
import { ScentProfile } from "./scent-profile";

// Triptychon (Brians Wahl, 12.12.2026): Kopfzeile über die volle Breite mit
// dem Duftprofil rechts, darunter die drei Bilder lückenlos als ein Panorama
// von hell nach dunkel. Eine Linie mit Punkten verbindet die drei Akte und
// läuft nach der Basisnote aus, weil die im Raum bleibt. Am Handy stehen die
// Noten untereinander, Bild links, ohne Linie.
export function ScentPyramid({ scent }: { scent: ProductContent["scent"] }) {
  const last = scent.tiers.length - 1;
  return (
    <section id="duft" aria-labelledby="scent-title" className="scroll-mt-8">
      <div className="container mx-auto max-w-7xl py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-widest text-scent uppercase">
              Die Duftpyramide
            </p>
            <h2
              id="scent-title"
              className="mt-4 font-heading text-5xl leading-tight lg:text-6xl"
            >
              {scent.headline}
            </h2>
            <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
              {scent.intro}
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ScentProfile intensity={scent.intensity} traits={scent.traits} />
          </div>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-x-0.5 lg:mt-16">
          {scent.tiers.map((tier, index) => (
            <li key={tier.id} className="flex gap-6 sm:block">
              {/* 2 px Spalt und nur außen runde Ecken: Das Auge liest die
                  drei Bilder als eine Szene. */}
              <div
                className={cn(
                  "relative aspect-4/5 w-28 shrink-0 self-start overflow-hidden rounded-sm bg-secondary sm:aspect-square sm:w-auto sm:rounded-none",
                  index === 0 && "sm:rounded-l-sm",
                  index === last && "sm:rounded-r-sm"
                )}
              >
                <Image
                  src={tier.image.src}
                  alt={tier.image.alt}
                  fill
                  sizes="(min-width: 1280px) 425px, (min-width: 640px) 33vw, 112px"
                  className="object-cover"
                />
              </div>
              {/* Jede Spalte zeichnet ihr Stück Linie und reicht 2 px in den
                  Spalt, so wirkt die Linie durchgehend. */}
              <div aria-hidden className="relative mt-8 hidden sm:block">
                <span
                  className={cn(
                    "absolute top-1 left-0 h-px",
                    index === last
                      ? "right-0 bg-linear-to-r from-scent/40 to-transparent"
                      : "-right-0.5 bg-scent/40"
                  )}
                />
                <span className="relative block size-2 rounded-full bg-scent ring-4 ring-background" />
              </div>
              <div className="sm:mt-5 sm:pr-10">
                <p className="text-xs font-medium tracking-widest text-scent uppercase">
                  0{index + 1} · {tier.label}
                </p>
                <h3 className="mt-2 font-heading text-3xl leading-tight">
                  {tier.title}
                </h3>
                <p className="font-heading text-lg text-muted-foreground italic">
                  {tier.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tier.description}
                </p>
                {/* Feine Marken, leicht in der Duftfarbe getönt (Brian,
                    12.12.2026). Braun statt Rot: Rot gehört in der Kaufbox
                    den Vorteilen. */}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {tier.notes.map((note) => (
                    <li
                      key={note}
                      className="rounded-full bg-scent/10 px-3 py-1 text-xs"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
