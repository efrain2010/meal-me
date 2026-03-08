import Link from "next/link";
import type { Meal } from "@/lib/types";

function healthClass(score: number) {
  if (score >= 9) return "health-great";
  if (score >= 7) return "health-good";
  if (score >= 5) return "health-mid";
  return "health-low";
}

interface MealCardProps {
  meal: Meal;
  size?: "sm" | "md" | "lg";
  showActions?: boolean;
  onAccept?: () => void;
  onReplace?: () => void;
}

export default function MealCard({
  meal,
  size = "md",
  showActions = false,
  onAccept,
  onReplace,
}: MealCardProps) {
  const isLarge = size === "lg";

  return (
    <div className="card overflow-hidden">
      {/* Header band */}
      <div
        className="px-5 pt-5 pb-4"
        style={{ background: "var(--cream-dark)" }}
      >
        <div className="flex items-start justify-between gap-3">
          <span className={isLarge ? "text-5xl" : "text-4xl"}>{meal.emoji}</span>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${healthClass(meal.healthScore)}`}
          >
            ♥ {meal.healthScore}/10
          </span>
        </div>
        <h3
          className={`mt-3 font-display font-semibold leading-snug ${
            isLarge ? "text-2xl" : "text-lg"
          }`}
          style={{ color: "var(--charcoal)" }}
        >
          {meal.name}
        </h3>
        <p
          className={`mt-1 leading-relaxed ${isLarge ? "text-base" : "text-sm"}`}
          style={{ color: "var(--stone)" }}
        >
          {meal.description}
        </p>
      </div>

      {/* Meta row */}
      <div
        className="px-5 py-3 flex items-center gap-4 text-xs font-medium flex-wrap"
        style={{ color: "var(--stone)", borderTop: "1px solid var(--stone-light)" }}
      >
        <span>⏱ {meal.prepTime + meal.cookTime} min</span>
        <span>🍽 {meal.servings} servings</span>
        <span>🔥 {meal.calories} kcal</span>
        <span
          className="ml-auto px-2 py-0.5 rounded-full text-xs"
          style={{ background: "var(--green-pale)", color: "var(--green)" }}
        >
          {meal.category}
        </span>
      </div>

      {/* Tags */}
      {meal.tags.length > 0 && (
        <div className="px-5 pb-3 flex flex-wrap gap-1.5">
          {meal.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: "var(--cream-dark)",
                color: "var(--stone)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div
        className="px-5 pb-4 flex items-center gap-2"
        style={{ borderTop: "1px solid var(--stone-light)" }}
      >
        <Link
          href={`/meal/${meal.id}`}
          className="flex-1 text-center text-sm font-medium py-2 rounded-xl transition-colors"
          style={{ background: "var(--green)", color: "#fff" }}
        >
          View Recipe
        </Link>
        {showActions && onAccept && (
          <button
            onClick={onAccept}
            className="px-4 py-2 text-sm font-medium rounded-xl transition-colors"
            style={{
              background: "var(--green-pale)",
              color: "var(--green)",
            }}
          >
            ✓ Accept
          </button>
        )}
        {showActions && onReplace && (
          <button
            onClick={onReplace}
            className="px-4 py-2 text-sm font-medium rounded-xl transition-colors"
            style={{
              background: "var(--cream-dark)",
              color: "var(--stone)",
            }}
          >
            ↻ Swap
          </button>
        )}
      </div>
    </div>
  );
}
