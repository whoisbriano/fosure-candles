import type { ScentTrait } from "@/lib/products/types";

// Ein Wort je Stufe trägt den Wert, die Linie zeigt ihn nur. So muss niemand
// Balkenstücke zählen, und die Aussage hängt nicht an der Farbe.
const LEVEL_WORDS = ["zart", "dezent", "spürbar", "deutlich", "prägend"];

type ScentProfileProps = { intensity: string; traits: ScentTrait[] };

export function ScentProfile({ intensity, traits }: ScentProfileProps) {
  return (
    <div className="border-t border-border pt-6">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Duftprofil
        </h3>
        <p className="text-sm">
          Intensität:{" "}
          <span className="font-medium text-scent">{intensity}</span>
        </p>
      </div>
      <dl className="mt-6 space-y-4">
        {traits.map((trait) => {
          const word = LEVEL_WORDS[trait.level - 1] ?? "";
          return (
            <div key={trait.label} className="flex items-center gap-4">
              <dt className="w-16 shrink-0 text-sm">{trait.label}</dt>
              <dd className="flex flex-1 items-center gap-4">
                {/* Haarlinie als Skala, darauf die Füllung bis zur Stufe und
                    ein Punkt als Markierung. Die Spur ist ein heller Ton der
                    Duftfarbe statt Grau, damit die Zeile als Ganzes lesbar
                    bleibt. Der Rand rechts hält den Punkt bei Stufe 5 in der
                    Zeile. */}
                <span aria-hidden className="relative mr-1 h-2 flex-1">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-scent/20" />
                  <span
                    className="absolute top-1/2 left-0 h-0.5 -translate-y-1/2 rounded-full bg-scent"
                    style={{ width: `${trait.level * 20}%` }}
                  />
                  <span
                    className="absolute top-1/2 size-2 -translate-1/2 rounded-full bg-scent ring-2 ring-background"
                    style={{ left: `${trait.level * 20}%` }}
                  />
                </span>
                <span className="w-16 shrink-0 text-right text-sm text-muted-foreground">
                  <span aria-hidden>{word}</span>
                  <span className="sr-only">
                    {word}, {trait.level} von 5
                  </span>
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
