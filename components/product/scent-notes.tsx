import { Citrus, Flower2, TreeDeciduous, type LucideIcon } from "lucide-react";
import type { ScentIcon, ScentTier } from "@/lib/products/types";

const ICONS: Record<ScentIcon, LucideIcon> = {
  citrus: Citrus,
  flower: Flower2,
  wood: TreeDeciduous,
};

// Kurzfassung der Duftpyramide in der Kaufbox: Kopf-, Herz- und Basisnote
// nebeneinander, springt zur ausführlichen Pyramide. Symbole statt Fotos, weil
// Fotos in dieser Größe nicht lesbar sind.
export function ScentNotes({ tiers }: { tiers: ScentTier[] }) {
  const summary = tiers.map((tier) => `${tier.label} ${tier.title}`).join(", ");
  return (
    // Container-Abfrage: Nebeneinander mit Symbol links erst, wenn die Spalte
    // breit genug ist (Desktop). Am Tablet und Handy steht das Symbol oben.
    <div className="@container">
      <a
        href="#duft"
        aria-label={`Duftnoten: ${summary}. Zur Duftpyramide`}
        className="group grid grid-cols-3 divide-x divide-border focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-hidden"
      >
        {tiers.map((tier) => {
          const Icon = ICONS[tier.icon];
          return (
            <span
              key={tier.id}
              className="flex flex-col items-center gap-2 px-2 text-center first:pl-0 last:pr-0 @lg:flex-row @lg:gap-3 @lg:px-4 @lg:text-left"
            >
              <Icon className="size-5 shrink-0 text-scent" aria-hidden />
              <span>
                <span className="block text-xs text-muted-foreground">
                  {tier.label}
                </span>
                <span className="block font-heading text-base leading-tight text-balance underline-offset-4 group-hover:underline @lg:whitespace-nowrap">
                  {tier.title}
                </span>
              </span>
            </span>
          );
        })}
      </a>
    </div>
  );
}
