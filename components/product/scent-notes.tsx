import { Citrus, Flower2, TreeDeciduous, type LucideIcon } from "lucide-react";
import type { ScentIcon, ScentTier } from "@/lib/products/types";

const ICONS: Record<ScentIcon, LucideIcon> = {
  citrus: Citrus,
  flower: Flower2,
  wood: TreeDeciduous,
};

// Kurzfassung der Duftpyramide in der Kaufbox: Kopf-, Herz- und Basisnote als
// drei weiche Kacheln, springt zur ausführlichen Pyramide. Symbole statt
// Fotos, weil Fotos in dieser Größe nicht lesbar sind.
export function ScentNotes({ tiers }: { tiers: ScentTier[] }) {
  const summary = tiers.map((tier) => `${tier.label} ${tier.title}`).join(", ");
  return (
    <div className="@container">
      <a
        href="#duft"
        aria-label={`Duftnoten: ${summary}. Zur Duftpyramide`}
        className="group grid grid-cols-3 gap-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-hidden @lg:gap-3"
      >
        {tiers.map((tier) => {
          const Icon = ICONS[tier.icon];
          return (
            <span
              key={tier.id}
              className="flex flex-col items-center gap-1.5 rounded-lg bg-muted px-2 py-4 text-center"
            >
              <Icon className="mb-1 size-5 shrink-0 text-scent" aria-hidden />
              <span className="text-xs text-muted-foreground">
                {tier.label}
              </span>
              {/* "&" hängt am Wort davor, damit alle drei Titel gleich
                  umbrechen ("Rauch &" / "Holz" statt "Rauch" / "& Holz"). */}
              <span className="font-heading text-base leading-tight text-balance underline-offset-4 group-hover:underline">
                {tier.title.replaceAll(" & ", " & ")}
              </span>
            </span>
          );
        })}
      </a>
    </div>
  );
}
