import { notFound } from "next/navigation";
import { getMealById, MEALS } from "@/lib/data";
import Link from "next/link";

export async function generateStaticParams() {
  return MEALS.map((m) => ({ id: m.id }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MealDetailPage({ params }: Props) {
  const { id } = await params;
  const meal = getMealById(id);
  if (!meal) notFound();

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

  return (
    <div
      className="page-container"
      style={{
        padding: "clamp(1.5rem, 4vw, 3rem) clamp(1rem, 4vw, 2.5rem)",
        maxWidth: 800,
      }}
    >
      {/* Back */}
      <Link
        href="/"
        className="animate-fade-in"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: "0.82rem",
          color: "var(--warm-grey)",
          textDecoration: "none",
          marginBottom: 24,
          fontWeight: 500,
        }}
      >
        ← Back
      </Link>

      {/* Hero image */}
      <div
        className="animate-fade-up-1"
        style={{
          borderRadius: 20,
          overflow: "hidden",
          marginBottom: 28,
          height: 320,
          background: "var(--cream-dark)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={meal.image}
          alt={meal.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Title block */}
      <div className="animate-fade-up-2" style={{ marginBottom: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 10,
            flexWrap: "wrap",
          }}
        >
          <span
            className={`cat-${meal.category}`}
            style={{
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "3px 10px",
              borderRadius: 20,
            }}
          >
            {CATEGORY_LABELS[meal.category]}
          </span>
          <span style={{ fontSize: "0.78rem", color: "var(--warm-grey)" }}>
            ⏱ {meal.prepTime + meal.cookTime} min total
          </span>
          <span style={{ fontSize: "0.78rem", color: "var(--warm-grey)" }}>
            👤 {meal.servings} servings
          </span>
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", margin: "0 0 10px" }}>
          {meal.name}
        </h1>
        <p
          style={{
            color: "var(--warm-grey)",
            fontSize: "0.95rem",
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          {meal.description}
        </p>
      </div>

      {/* Nutrition bar */}
      <div
        className="animate-fade-up-3"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 12,
          marginBottom: 32,
          padding: "16px 20px",
          background: "var(--surface)",
          borderRadius: 16,
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        {(
          [
            {
              label: "Calories",
              value: `${meal.nutrition.calories}`,
              unit: "kcal",
            },
            { label: "Protein", value: `${meal.nutrition.protein}`, unit: "g" },
            { label: "Carbs", value: `${meal.nutrition.carbs}`, unit: "g" },
            { label: "Fat", value: `${meal.nutrition.fat}`, unit: "g" },
            { label: "Fibre", value: `${meal.nutrition.fiber}`, unit: "g" },
          ] as const
        ).map(({ label, value, unit }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.4rem",
                fontWeight: 700,
                margin: 0,
                color: "var(--charcoal)",
              }}
            >
              {value}
              <span
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 400,
                  color: "var(--warm-grey)",
                  marginLeft: 2,
                }}
              >
                {unit}
              </span>
            </p>
            <p
              style={{
                fontSize: "0.72rem",
                color: "var(--warm-grey)",
                margin: 0,
                fontWeight: 500,
              }}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Two column: ingredients + instructions */}
      <div
        className="animate-fade-up-4"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.5fr",
          gap: 24,
          alignItems: "start",
        }}
      >
        {/* Ingredients */}
        <div
          style={{
            background: "var(--surface)",
            borderRadius: 16,
            border: "1px solid var(--border)",
            padding: "20px 22px",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.15rem",
              margin: "0 0 16px",
            }}
          >
            Ingredients
          </h2>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {meal.ingredients.map((ing) => (
              <li
                key={ing.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "7px 0",
                  borderBottom: "1px solid var(--cream-dark)",
                  fontSize: "0.875rem",
                }}
              >
                <span style={{ color: "var(--charcoal)", fontWeight: 500 }}>
                  {ing.name}
                </span>
                <span
                  style={{
                    color: "var(--warm-grey)",
                    flexShrink: 0,
                    marginLeft: 12,
                  }}
                >
                  {ing.amount} {ing.unit}
                </span>
              </li>
            ))}
          </ul>
          <button
            style={{
              marginTop: 18,
              width: "100%",
              fontFamily: "var(--font-body)",
              fontSize: "0.82rem",
              fontWeight: 600,
              padding: "9px 0",
              borderRadius: 10,
              border: "1.5px solid var(--forest)",
              background: "transparent",
              color: "var(--forest)",
              cursor: "pointer",
              transition: "all 0.18s",
            }}
          >
            🛒 Add all to shopping list
          </button>
        </div>

        {/* Instructions */}
        <div
          style={{
            background: "var(--surface)",
            borderRadius: 16,
            border: "1px solid var(--border)",
            padding: "20px 22px",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.15rem",
              margin: "0 0 16px",
            }}
          >
            Instructions
          </h2>
          <ol
            style={{
              margin: 0,
              padding: 0,
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {meal.instructions.map((step, i) => (
              <li
                key={i}
                style={{ display: "flex", gap: 14, alignItems: "flex-start" }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: 28,
                    height: 28,
                    background: "var(--forest)",
                    color: "#fff",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {i + 1}
                </span>
                <p
                  style={{
                    fontSize: "0.875rem",
                    lineHeight: 1.6,
                    margin: 0,
                    color: "var(--charcoal)",
                    paddingTop: 4,
                  }}
                >
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Tags */}
      <div
        className="animate-fade-up-5"
        style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 6 }}
      >
        {meal.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: "0.72rem",
              fontWeight: 500,
              background: "var(--cream-dark)",
              color: "var(--warm-grey)",
              borderRadius: 20,
              padding: "3px 10px",
              textTransform: "capitalize",
            }}
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
