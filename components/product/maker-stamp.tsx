import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

// Runder Tintenstempel. Der Text läuft über einen SVG-Pfad im
// Kreis (Maße in viewBox-Einheiten, `textLength` verteilt ihn auf den Umfang),
// die Aussage selbst steht im aria-label.
export function MakerStamp({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Handgegossen im Herzen Deutschlands"
      className={cn(
        "relative flex size-24 -rotate-12 items-center justify-center rounded-full border border-foreground bg-background text-foreground sm:size-28 lg:size-24",
        className
      )}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0" aria-hidden>
        <defs>
          <path
            id="maker-stamp-circle"
            d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          />
        </defs>
        <text className="fill-current font-mono uppercase" fontSize="8">
          <textPath
            href="#maker-stamp-circle"
            textLength="226"
            lengthAdjust="spacing"
          >
            Handgegossen · im Herzen Deutschlands ·
          </textPath>
        </text>
      </svg>
      <Flame className="size-6" aria-hidden />
    </div>
  );
}
