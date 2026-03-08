import MealCard from "@/components/MealCard";
import {
  getTopSuggestions,
  EATING_HISTORY,
  DEFAULT_PREFERENCES,
  scoreMeals,
} from "@/lib/data";

export const metadata = { title: "Suggestions — MealMe" };

export default function SuggestionsPage() {
  const ctx = { preferences: DEFAULT_PREFERENCES, history: EATING_HISTORY };
  const topSuggestions = getTopSuggestions(ctx, 5);
  const allScored = scoreMeals(ctx);

  // Insights derived from history
  const totalMeals = EATING_HISTORY.length;
  const avgRating = (
    EATING_HISTORY.reduce((s, r) => s + (r.rating ?? 3), 0) / totalMeals
  ).toFixed(1);
  const mostFrequent = (() => {
    const freq: Record<string, number> = {};
    EATING_HISTORY.forEach((r) => {
      freq[r.mealId] = (freq[r.mealId] ?? 0) + 1;
    });
    return Object.entries(freq).sort((a, b) => b[1] - a[1])[0]?.[0];
  })();
  const topMealName =
    allScored.find((s) => s.meal.id === mostFrequent)?.meal.name ?? "—";

  return (
    <div
      className="page-container"
      style={{ padding: "clamp(1.5rem, 4vw, 3rem) clamp(1rem, 4vw, 2.5rem)" }}
    >
      {/* Header */}
      <div className="animate-fade-up-1" style={{ marginBottom: 36 }}>
        <p
          style={{
            fontSize: "0.78rem",
            fontWeight: 600,
            color: "var(--terra)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          Smart Suggestions
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", margin: "0 0 10px" }}>
          Meals You&apos;ll Love
        </h1>
        <p style={{ color: "var(--warm-grey)", maxWidth: 500, margin: 0 }}>
          Based on your eating history, favourite cuisines, and nutritional
          balance — ranked by how well each meal fits your profile.
        </p>
      </div>

      {/* Insights strip */}
      <div
        className="animate-fade-up-2"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
          marginBottom: 36,
        }}
      >
        {[
          {
            label: "Meals tracked (30d)",
            value: totalMeals,
            unit: "meals",
            emoji: "📅",
          },
          {
            label: "Average meal rating",
            value: avgRating,
            unit: "/ 5",
            emoji: "⭐",
          },
          {
            label: "Most loved meal",
            value: topMealName,
            unit: "",
            emoji: "❤️",
            small: true,
          },
        ].map(({ label, value, unit, emoji, small }) => (
          <div
            key={label}
            style={{
              background: "var(--surface)",
              borderRadius: 14,
              border: "1px solid var(--border)",
              padding: "16px 18px",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <p style={{ fontSize: "1.5rem", margin: "0 0 6px" }}>{emoji}</p>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: small ? "1rem" : "1.8rem",
                fontWeight: 700,
                margin: "0 0 4px",
                color: "var(--charcoal)",
                lineHeight: 1.2,
              }}
            >
              {value}
              {unit && (
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 400,
                    color: "var(--warm-grey)",
                    marginLeft: 4,
                  }}
                >
                  {unit}
                </span>
              )}
            </p>
            <p
              style={{
                fontSize: "0.75rem",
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

      {/* Algorithm explanation */}
      <div
        className="animate-fade-up-3"
        style={{
          background: "var(--terra-lt)",
          borderRadius: 14,
          border: "1px solid #f0c4b0",
          padding: "14px 18px",
          marginBottom: 32,
          display: "flex",
          alignItems: "flex-start",
          gap: 12,
        }}
      >
        <span style={{ fontSize: "1.2rem" }}>🧠</span>
        <div>
          <p
            style={{
              fontWeight: 600,
              fontSize: "0.875rem",
              margin: "0 0 4px",
              color: "var(--charcoal)",
            }}
          >
            How suggestions work
          </p>
          <p
            style={{
              fontSize: "0.8rem",
              color: "var(--warm-grey)",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            Each meal is scored by: <strong>preference match</strong> (do the
            tags align with your favourites?) +{" "}
            <strong>nutritional balance</strong> (macros vs your calorie target)
            + <strong>your past ratings</strong> — minus a{" "}
            <strong>recency penalty</strong> for meals eaten in the last 14
            days.
          </p>
        </div>
      </div>

      {/* Top picks */}
      <div className="animate-fade-up-4">
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.3rem",
            marginBottom: 20,
          }}
        >
          Top Picks for You
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 20,
            marginBottom: 40,
          }}
        >
          {topSuggestions.map(({ meal, score, reasons }) => (
            <MealCard
              key={meal.id}
              meal={meal}
              score={score}
              reasons={reasons}
            />
          ))}
        </div>
      </div>

      {/* Full ranked list */}
      <div className="animate-fade-up-5">
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.3rem",
            marginBottom: 16,
          }}
        >
          All Meals Ranked
        </h2>
        <div
          style={{
            background: "var(--surface)",
            borderRadius: 16,
            border: "1px solid var(--border)",
            overflow: "hidden",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          {allScored.map(({ meal, score }, i) => (
            <a
              key={meal.id}
              href={`/meal/${meal.id}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 18px",
                borderBottom:
                  i < allScored.length - 1
                    ? "1px solid var(--cream-dark)"
                    : "none",
                textDecoration: "none",
                transition: "background 0.15s",
              }}
              className="ranked-row"
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: i < 3 ? "var(--terra)" : "var(--warm-grey-lt)",
                  width: 28,
                  flexShrink: 0,
                  textAlign: "center",
                }}
              >
                {i + 1}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={meal.image}
                alt=""
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--charcoal)",
                    margin: 0,
                  }}
                >
                  {meal.name}
                </p>
                <p
                  style={{
                    fontSize: "0.73rem",
                    color: "var(--warm-grey)",
                    margin: 0,
                  }}
                >
                  {meal.nutrition.calories} kcal ·{" "}
                  {meal.prepTime + meal.cookTime} min
                </p>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <p
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    color: "var(--forest)",
                    margin: 0,
                  }}
                >
                  {Math.round(score * 100)}%
                </p>
                <p
                  style={{
                    fontSize: "0.68rem",
                    color: "var(--warm-grey)",
                    margin: 0,
                  }}
                >
                  match
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
