import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { Review, ReviewSource } from "@/lib/reviews/types";
import { formatRating, Stars } from "./rating-stars";

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));

// Bewertungen ganz klassisch (Brians Wahl, 12.12.2026): die Gesamtnote mittig
// unter der Überschrift, darunter Karten mit Sternen, Text und Namen. Rahmen
// und Ecken wie bei den Angebotszeilen der Kaufbox.
export function ReviewsSection({
  source,
  reviews,
}: {
  source: ReviewSource;
  reviews: Review[];
}) {
  if (reviews.length === 0) return null;
  return (
    <section
      id="bewertungen"
      aria-labelledby="reviews-title"
      className="scroll-mt-8"
    >
      <div className="container mx-auto max-w-7xl py-16 lg:py-24">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-widest text-scent uppercase">
            Bewertungen
          </p>
          <h2
            id="reviews-title"
            className="mt-4 font-heading text-5xl leading-tight text-balance lg:text-6xl"
          >
            Das sagen andere
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <Stars value={source.score} large />
            <p>
              <span className="font-medium">
                {formatRating(source.score)} von 5
              </span>
              <span className="text-muted-foreground">
                {" "}
                · {source.count} Bewertungen bei {source.name}
              </span>
            </p>
          </div>
        </header>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.author + review.date} className="flex">
              <figure className="flex flex-1 flex-col rounded-md border border-border p-6">
                <Stars value={review.stars} />
                <span className="sr-only">{review.stars} von 5 Sternen</span>
                <blockquote className="mt-4 leading-relaxed whitespace-pre-line">
                  „{review.text}“
                </blockquote>
                {review.about && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    über {review.about}
                  </p>
                )}
                {/* mt-auto hält die Namenszeile am unteren Rand, damit sie in
                    jeder Reihe auf einer Linie steht. */}
                <figcaption className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-6 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {review.author}
                  </span>
                  <span aria-hidden>·</span>
                  <time dateTime={review.date}>{formatDate(review.date)}</time>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1">
                      <BadgeCheck aria-hidden className="size-4 text-scent" />
                      Verifiziert
                    </span>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-10 max-w-prose text-center text-sm leading-relaxed">
          <p className="text-muted-foreground">
            Eine Auswahl. Alle Bewertungen stammen von {source.name}.{" "}
            {source.verification}
          </p>
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 font-medium underline underline-offset-4"
          >
            Alle {source.count} Bewertungen bei {source.name} lesen
            <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only"> (öffnet in neuem Tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
