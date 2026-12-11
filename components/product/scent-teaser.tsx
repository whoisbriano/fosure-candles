import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { ScentTier } from "@/lib/products/types";

// Kurzfassung der Duftpyramide in der Kaufbox, springt zur ausführlichen
// Sektion.
export function ScentTeaser({ tiers }: { tiers: ScentTier[] }) {
  return (
    <a
      href="#duft"
      className="group block border-y border-border py-6 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-hidden"
    >
      <span className="flex items-center justify-between gap-4 font-mono text-xs tracking-widest uppercase">
        <span className="text-muted-foreground">Duftnoten</span>
        <span className="flex items-center gap-1 text-scent">
          Duft entdecken
          <ArrowDown
            className="size-3 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
            aria-hidden
          />
        </span>
      </span>
      <span className="mt-4 grid grid-cols-3 gap-3">
        {tiers.map((tier) => (
          <span
            key={tier.id}
            className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:text-left"
          >
            <span className="relative block h-16 w-12 shrink-0 overflow-hidden rounded-t-full bg-secondary">
              <Image
                src={tier.image.src}
                alt=""
                fill
                sizes="48px"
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
    </a>
  );
}
