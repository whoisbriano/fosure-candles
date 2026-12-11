import { ArrowDown } from "lucide-react";

// Die prägenden Duftnoten als eine Zeile in der Kaufbox, springt zur
// Duftpyramide. Bewusst ohne Bilder: In dieser Größe wären sie nicht lesbar,
// die großen Fotos stehen in der Pyramide.
export function ScentNotes({ notes }: { notes: string[] }) {
  return (
    <a
      href="#duft"
      aria-label={`Duftnoten: ${notes.join(", ")}. Zur Duftpyramide`}
      className="group flex items-center gap-4 border-y border-border py-3 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-hidden"
    >
      <span className="flex flex-1 flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline">
        <span className="text-sm text-muted-foreground">Duftnoten</span>
        {/* Am Handy auf 16rem begrenzt: So brechen vier Noten sauber in
            zwei Zweierzeilen um statt in drei plus eine. */}
        <span className="flex max-w-64 flex-wrap items-center gap-x-3 font-heading text-xl leading-tight sm:max-w-none">
          {notes.map((note, index) => (
            <span
              key={note}
              className="flex items-center gap-3 whitespace-nowrap"
            >
              {note}
              {index < notes.length - 1 ? (
                <span aria-hidden className="size-1 rotate-45 bg-scent" />
              ) : null}
            </span>
          ))}
        </span>
      </span>
      <ArrowDown
        className="size-4 shrink-0 text-scent transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
        aria-hidden
      />
    </a>
  );
}
