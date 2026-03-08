import MealCard from "@/components/MealCard";
import NotificationBanner from "@/components/NotificationBanner";
import {
  CURRENT_WEEK_PLAN,
  EATING_HISTORY,
  DEFAULT_PREFERENCES,
  getMealById,
  getTopSuggestions,
} from "@/lib/data";
import Link from "next/link";

export default function DashboardPage() {
  const today = new Date().toISOString().split("T")[0];
  const todayPlan = CURRENT_WEEK_PLAN.days.find((d) => d.date === today);
  const todayMeal = todayPlan?.lunchMealId
    ? getMealById(todayPlan.lunchMealId)
    : null;

  // Fallback: show first meal if today is not in the plan (for demo)
  const featuredMeal = todayMeal ?? getMealById("meal-001")!;

  const suggestions = getTopSuggestions(
    {
      preferences: DEFAULT_PREFERENCES,
      history: EATING_HISTORY,
    },
    3,
  );

  const recentHistory = EATING_HISTORY.slice(-5).reverse();

  return (
    <div
      className="page-container"
      style={{ padding: "clamp(1.5rem, 4vw, 3rem) clamp(1rem, 4vw, 2.5rem)" }}
    >
      {/* Notification banner */}
      <div className="animate-fade-up-1">
        <NotificationBanner plan={CURRENT_WEEK_PLAN} />
      </div>

      {/* Hero greeting */}
      <div className="animate-fade-up-2" style={{ marginBottom: 40 }}>
        <p
          style={{
            fontSize: "0.82rem",
            fontWeight: 500,
            color: "var(--terra)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          {new Date().toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </p>
        <h1 style={{ margin: "0 0 8px", fontFamily: "var(--font-display)" }}>
          Good {getGreeting()}, Chef! 🌿
        </h1>
        <p
          style={{
            color: "var(--warm-grey)",
            fontSize: "1rem",
            maxWidth: 480,
            margin: 0,
          }}
        >
          Here&apos;s your lunch plan for today and what&apos;s coming up this
          week.
        </p>
      </div>

      {/* Main grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,340px)",
          gap: 28,
          alignItems: "start",
        }}
        className="animate-fade-up-3"
      >
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {/* Today's lunch */}
          <section>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.3rem",
                marginBottom: 16,
              }}
            >
              Today&apos;s Lunch
            </h2>
            <div style={{ maxWidth: 480 }}>
              <MealCard meal={featuredMeal} />
            </div>
          </section>

          {/* This week's plan preview */}
          <section>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.3rem",
                  margin: 0,
                }}
              >
                This Week
              </h2>
              <Link
                href="/calendar"
                style={{
                  fontSize: "0.82rem",
                  color: "var(--forest)",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                Full calendar →
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {CURRENT_WEEK_PLAN.days.map((day) => {
                const meal = day.lunchMealId
                  ? getMealById(day.lunchMealId)
                  : null;
                const isToday = day.date === today;
                return (
                  <Link
                    key={day.date}
                    href={meal ? `/meal/${meal.id}` : "/calendar"}
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        background: isToday
                          ? "var(--forest-lt)"
                          : "var(--surface)",
                        border: isToday
                          ? "1.5px solid var(--forest)"
                          : "1px solid var(--border)",
                        borderRadius: 12,
                        padding: "10px 14px",
                        transition: "box-shadow 0.2s ease",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: isToday ? "var(--forest)" : "var(--warm-grey)",
                          width: 36,
                          flexShrink: 0,
                        }}
                      >
                        {new Date(day.date).toLocaleDateString("en-GB", {
                          weekday: "short",
                        })}
                      </span>
                      {meal ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={meal.image}
                            alt=""
                            style={{
                              width: 36,
                              height: 36,
                              borderRadius: 8,
                              objectFit: "cover",
                              flexShrink: 0,
                            }}
                          />
                          <span
                            style={{
                              fontSize: "0.875rem",
                              fontWeight: 500,
                              color: "var(--charcoal)",
                            }}
                          >
                            {meal.name}
                          </span>
                          <span
                            style={{
                              marginLeft: "auto",
                              fontSize: "0.75rem",
                              color: "var(--warm-grey)",
                            }}
                          >
                            {meal.nutrition.calories} kcal
                          </span>
                        </>
                      ) : (
                        <span
                          style={{
                            fontSize: "0.82rem",
                            color: "var(--warm-grey-lt)",
                            fontStyle: "italic",
                          }}
                        >
                          No meal planned
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Suggested for you */}
          <section
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: 20,
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  margin: 0,
                  fontSize: "1rem",
                }}
              >
                Suggested for You
              </h3>
              <Link
                href="/suggestions"
                style={{
                  fontSize: "0.78rem",
                  color: "var(--forest)",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                See all
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {suggestions.map(({ meal, score }) => (
                <MealCard key={meal.id} meal={meal} score={score} compact />
              ))}
            </div>
          </section>

          {/* Recent history */}
          <section
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: 20,
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-display)",
                margin: "0 0 14px",
                fontSize: "1rem",
              }}
            >
              Recently Eaten
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {recentHistory.map((record) => {
                const meal = getMealById(record.mealId);
                if (!meal) return null;
                return (
                  <Link
                    key={`${record.date}-${record.mealId}`}
                    href={`/meal/${meal.id}`}
                    style={{
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={meal.image}
                      alt=""
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 8,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: 500,
                          color: "var(--charcoal)",
                          margin: 0,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {meal.name}
                      </p>
                      <p
                        style={{
                          fontSize: "0.7rem",
                          color: "var(--warm-grey)",
                          margin: 0,
                        }}
                      >
                        {new Date(record.date).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                        })}
                      </p>
                    </div>
                    {record.rating !== undefined && (
                      <span style={{ fontSize: "0.8rem" }}>
                        {"⭐".repeat(record.rating)}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
}
