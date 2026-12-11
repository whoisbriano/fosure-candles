import { cn } from "@/lib/utils";

const MESSAGES = [
  "Kostenloser Versand ab 50 € (DE)",
  "Handgegossen in Deutschland",
  "Vegan & phthalatfrei",
] as const;

// Eine ruhige Zeile in der Serife der Überschriften. Die kleinen Rauten
// trennen die Aussagen wie in der Duftnoten-Zeile der Kaufbox.
export function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <ul className="container mx-auto flex max-w-7xl items-center justify-center gap-4 py-2 font-heading text-sm tracking-wide">
        {MESSAGES.map((message, index) => (
          <li
            key={message}
            className={cn(
              "flex items-center gap-4",
              index > 0 && "hidden md:flex"
            )}
          >
            {index > 0 ? (
              <span aria-hidden className="size-1 rotate-45 bg-current" />
            ) : null}
            {message}
          </li>
        ))}
      </ul>
    </div>
  );
}
