import { cn } from "@/lib/utils";

// Die feine Marke der Seite, leicht in der Duftfarbe getönt (Brian,
// 12.12.2026). Braun statt Rot: Rot gehört in der Kaufbox den Vorteilen.
// Auch "Verifiziert" an den Bewertungen trägt sie.
export const PILL = "rounded-full bg-scent/10 px-3 py-1 text-xs";

// Duftnoten als Reihe solcher Marken.
export function NotePills({
  notes,
  className,
}: {
  notes: string[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {notes.map((note) => (
        <li key={note} className={PILL}>
          {note}
        </li>
      ))}
    </ul>
  );
}
