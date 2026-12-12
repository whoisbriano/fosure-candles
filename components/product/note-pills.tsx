import { cn } from "@/lib/utils";

// Duftnoten als feine Marken, leicht in der Duftfarbe getönt (Brian,
// 12.12.2026). Braun statt Rot: Rot gehört in der Kaufbox den Vorteilen.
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
        <li key={note} className="rounded-full bg-scent/10 px-3 py-1 text-xs">
          {note}
        </li>
      ))}
    </ul>
  );
}
