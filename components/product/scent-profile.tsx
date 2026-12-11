import { cn } from "@/lib/utils";
import type { ScentTrait } from "@/lib/products/types";

const LEVELS = [1, 2, 3, 4, 5] as const;

type ScentProfileProps = { intensity: string; traits: ScentTrait[] };

export function ScentProfile({ intensity, traits }: ScentProfileProps) {
  return (
    <div className="rounded-md border border-border bg-card p-6">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Duftprofil
        </h3>
        <p className="text-sm">
          Intensität:{" "}
          <span className="font-medium text-scent">{intensity}</span>
        </p>
      </div>
      <dl className="mt-6 space-y-3">
        {traits.map((trait) => (
          <div key={trait.label} className="flex items-center gap-4">
            <dt className="w-16 shrink-0 text-sm">{trait.label}</dt>
            <dd className="flex flex-1 gap-1">
              <span className="sr-only">{trait.level} von 5</span>
              {LEVELS.map((level) => (
                <span
                  key={level}
                  aria-hidden
                  className={cn(
                    "h-1.5 flex-1 rounded-full",
                    level <= trait.level ? "bg-scent" : "bg-secondary"
                  )}
                />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
