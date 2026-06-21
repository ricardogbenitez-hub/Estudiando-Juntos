import { Star } from "lucide-react";

type Size = "sm" | "md";

interface StarRatingProps {
  rating: number;
  size?: Size;
}

const sizePx: Record<Size, number> = {
  sm: 14,
  md: 18,
};

export default function StarRating({ rating, size = "md" }: StarRatingProps) {
  const filledCount = Math.floor(rating);
  const iconSize = sizePx[size];

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => {
          const isFilled = index < filledCount;
          return (
            <Star
              key={index}
              size={iconSize}
              className={isFilled ? "text-[var(--color-udem-yellow)]" : "text-gray-200"}
              fill={isFilled ? "currentColor" : "none"}
            />
          );
        })}
      </div>
      <span className="text-sm text-[var(--color-muted)]">{rating.toFixed(1)}</span>
    </div>
  );
}
