import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type RatingStarsProps = { average: number; count: number };

export const formatRating = (value: number) =>
  new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);

// Fünf Sterne als reines Bild. Die Note steht beim Aufrufer zusätzlich als
// Text: Gelb hat auf hellem Grund wenig Kontrast.
export function Stars({
  value,
  large = false,
  className,
}: {
  value: number;
  large?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("flex gap-0.5", className)} aria-hidden>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={cn(
            large ? "size-5" : "size-4",
            index < Math.round(value)
              ? "fill-rating text-rating"
              : "text-border"
          )}
        />
      ))}
    </span>
  );
}

export function RatingStars({ average, count }: RatingStarsProps) {
  const reviews = `${count} ${count === 1 ? "Bewertung" : "Bewertungen"}`;
  return (
    <p className="flex items-center gap-2 text-sm">
      <Stars value={average} />
      <span className="sr-only">
        Bewertet mit {formatRating(average)} von 5 Sternen bei {reviews}
      </span>
      <span aria-hidden>
        <span className="font-medium">{formatRating(average)}</span>
        <span className="text-muted-foreground"> · {reviews}</span>
      </span>
    </p>
  );
}
