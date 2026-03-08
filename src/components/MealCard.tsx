"use client";

import Link from "next/link";
import type { Meal } from "@/lib/types";

interface MealCardProps {
  meal: Meal;
  score?: number;
  reasons?: string[];
  compact?: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  "protein-bowl": "Protein Bowl",
  "grain-bowl": "Grain Bowl",
  salad: "Salad",
  pasta: "Pasta",
  soup: "Soup",
  wrap: "Wrap",
  "stir-fry": "Stir-fry",
  vegetarian: "Vegetarian",
  seafood: "Seafood",
};

export default function MealCard({
  meal,
  score,
  reasons,
  compact = false,
}: MealCardProps) {
  const totalTime = meal.prepTime + meal.cookTime;

  return (
    <Link
      href={`/meal/${meal.id}`}
      style={{ textDecoration: "none", display: "block" }}
    >
      <article
        className="card"
        style={{
          overflow: "hidden",
          cursor: "pointer",
        }}
      >
        {/* Image */}
        {!compact && (
          <div
            style={{
              width: "100%",
              height: 180,
              overflow: "hidden",
              position: "relative",
              background: "var(--cream-dark)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={meal.image}
              alt={meal.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.35s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1.04)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1)";
              }}
            />
          </div>
        )}

        {/* Content */}
        <div style={{ padding: compact ? "12px 16px" : "16px 20px 18px" }}>
          {/* Category pill */}
          <span
            className={`cat-${meal.category}`}
            style={{
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "3px 10px",
              borderRadius: 20,
              display: "inline-block",
              marginBottom: 8,
            }}
          >
            {CATEGORY_LABELS[meal.category] ?? meal.category}
          </span>

          {/* Name */}
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: compact ? "1rem" : "1.1rem",
              margin: "0 0 4px",
              color: "var(--charcoal)",
            }}
          >
            {meal.name}
          </h3>

          {/* Description */}
          {!compact && (
            <p
              style={{
                fontSize: "0.82rem",
                color: "var(--warm-grey)",
                margin: "0 0 12px",
                lineHeight: 1.55,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {meal.description}
            </p>
          )}

          {/* Meta row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: "0.78rem",
              color: "var(--warm-grey)",
            }}
          >
            <span>⏱ {totalTime} min</span>
            <span>🔥 {meal.nutrition.calories} kcal</span>
            <span>💪 {meal.nutrition.protein}g protein</span>
          </div>

          {/* AI Reasons */}
          {reasons && reasons.length > 0 && (
            <div
              style={{
                marginTop: 10,
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
              }}
            >
              {reasons.map((r) => (
                <span
                  key={r}
                  style={{
                    fontSize: "0.7rem",
                    background: "var(--forest-lt)",
                    color: "var(--forest)",
                    borderRadius: 20,
                    padding: "2px 9px",
                    fontWeight: 500,
                  }}
                >
                  ✓ {r}
                </span>
              ))}
            </div>
          )}

          {/* Score badge */}
          {score !== undefined && (
            <div
              style={{
                marginTop: 10,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  height: 5,
                  flex: 1,
                  background: "var(--cream-dark)",
                  borderRadius: 4,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${Math.round(score * 100)}%`,
                    background: "var(--forest)",
                    borderRadius: 4,
                    transition: "width 0.6s ease",
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  color: "var(--forest)",
                  whiteSpace: "nowrap",
                }}
              >
                {Math.round(score * 100)}% match
              </span>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
