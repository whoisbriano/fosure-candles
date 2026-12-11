import { Star } from "lucide-react";

type RatingStarsProps = { average: number; count: number };

const formatRating = (value: number) =>
  new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);

export function RatingStars({ average, count }: RatingStarsProps) {
  const label = `Bewertet mit ${formatRating(average)} von 5 Sternen bei ${count} ${count === 1 ? "Bewertung" : "Bewertungen"}`;
  return (
    <p className="flex items-center gap-2 text-sm">
      <span className="flex gap-0.5" aria-hidden>
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={
              index < Math.round(average)
                ? "size-4 fill-foreground text-foreground"
                : "size-4 text-border"
            }
          />
        ))}
      </span>
      <span className="sr-only">{label}</span>
      <span aria-hidden>
        <span className="font-medium">{formatRating(average)}</span>
        <span className="text-muted-foreground">
          {" "}
          · {count} {count === 1 ? "Bewertung" : "Bewertungen"}
        </span>
      </span>
    </p>
  );
}
