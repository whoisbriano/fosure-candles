import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { Review, ReviewSource } from "@/lib/reviews/types";
import { cn } from "@/lib/utils";
import { PILL } from "./note-pills";
import { formatRating, Stars } from "./rating-stars";

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));

// Bewertungen ganz klassisch (Brians Wahl, 12.12.2026): die Gesamtnote mittig
// unter der Überschrift, darunter ein Raster aus Karten.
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
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>

        {/* Ohne erklärenden Satz zu Quelle und Prüfung der Bewertungen: von
            Brian am 12.12.2026 bewusst entfernt. */}
        <p className="mt-10 text-center text-sm">
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium underline underline-offset-4"
          >
            Alle {source.count} Bewertungen bei {source.name} lesen
            <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only"> (öffnet in neuem Tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}

// Aufbau wie im Bewertungsportal (Brians Wahl aus vier Alternativen,
// 12.12.2026): oben Monogramm, Name, Sterne und Datum, darunter der Text,
// unten "Verifiziert" als Marke. Rahmen und Ecken wie bei den Angebotszeilen
// der Kaufbox.
function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex flex-1 flex-col rounded-md border border-border p-6">
      <figcaption className="flex items-center gap-3">
        {/* Der Anfangsbuchstabe steht für das Foto, das es nicht gibt. */}
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-scent/10 font-heading text-lg text-scent"
        >
          {review.author.charAt(0)}
        </span>
        <div>
          <p className="font-medium">{review.author}</p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Stars value={review.stars} />
            <span className="sr-only">{review.stars} von 5 Sternen</span>
            <time dateTime={review.date}>{formatDate(review.date)}</time>
          </p>
        </div>
      </figcaption>
      <blockquote className="mt-5 leading-relaxed whitespace-pre-line">
        „{review.text}“
      </blockquote>
      {review.about && (
        <p className="mt-2 text-sm text-muted-foreground">
          über {review.about}
        </p>
      )}
      {/* mt-auto hält die Marke am unteren Rand, damit sie in jeder Reihe
          auf einer Linie steht. */}
      {review.verified && (
        <p className="mt-auto pt-5">
          <span className={cn(PILL, "inline-flex items-center gap-1")}>
            <BadgeCheck aria-hidden className="size-4 text-scent" />
            Verifiziert
          </span>
        </p>
      )}
    </figure>
  );
}
