import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { ScentTier } from "@/lib/products/types";

// Kurzfassung der Duftpyramide in der Kaufbox, springt zur ausführlichen
// Sektion. Bewusst eine einzige flache Zeile, damit die Kaufbox darunter
// ohne Scrollen sichtbar bleibt.
export function ScentTeaser({ tiers }: { tiers: ScentTier[] }) {
  return (
    <a
      href="#duft"
      className="group flex items-center gap-3 border-y border-border py-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-hidden"
    >
      <span className="grid flex-1 grid-cols-3 gap-3">
        {tiers.map((tier) => (
          <span
            key={tier.id}
            className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left"
          >
            <span className="relative block h-10 w-8 shrink-0 overflow-hidden rounded-t-full bg-secondary">
              <Image
                src={tier.image.src}
                alt=""
                fill
                sizes="32px"
                className="object-cover"
              />
            </span>
            <span>
              <span className="block font-mono text-xs text-muted-foreground uppercase">
                {tier.label}
              </span>
              <span className="block text-sm leading-snug">{tier.title}</span>
            </span>
          </span>
        ))}
      </span>
      <span className="sr-only">Duft entdecken</span>
      <ArrowDown
        className="size-4 shrink-0 text-scent transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
        aria-hidden
      />
    </a>
  );
}
