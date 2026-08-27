import { faDigits } from "@/lib/data";

export default function RatingStars({
  rating,
  reviewCount,
  size = "sm",
}: {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 ${
        size === "md" ? "text-base" : "text-sm"
      } text-ink-900/80`}
    >
      <span className="text-amber-500">★</span>
      <span className="num font-semibold">
        {new Intl.NumberFormat("fa-IR", {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        }).format(rating)}
      </span>
      {typeof reviewCount === "number" && (
        <span className="text-ink-900/50">({faDigits(reviewCount)} نظر)</span>
      )}
    </span>
  );
}
