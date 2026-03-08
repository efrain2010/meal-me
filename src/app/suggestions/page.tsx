import MealCard from "@/components/MealCard";
import { meals, defaultUserProfile, getMealById, getSuggestedMeals } from "@/lib/data";

export const metadata = { title: "Suggestions — MealMe" };

function getCategoryBreakdown(history: { date: string; mealId: string }[]) {
  const counts: Record<string, number> = {};
  for (const h of history) {
    const meal = getMealById(h.mealId);
    if (meal) counts[meal.category] = (counts[meal.category] ?? 0) + 1;
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
}

function getAvgHealthByCategory(history: { date: string; mealId: string }[]) {
  const totals: Record<string, { sum: number; count: number }> = {};
  for (const h of history) {
    const meal = getMealById(h.mealId);
    if (meal) {
      if (!totals[meal.category]) totals[meal.category] = { sum: 0, count: 0 };
      totals[meal.category].sum += meal.healthScore;
      totals[meal.category].count++;
    }
  }
  return Object.entries(totals).map(([cat, v]) => ({
    category: cat,
    avg: (v.sum / v.count).toFixed(1),
  }));
}

export default function SuggestionsPage() {
  const history = defaultUserProfile.eatingHistory;
  const categoryBreakdown = getCategoryBreakdown(history);
  const healthByCategory = getAvgHealthByCategory(history);
  const suggested = getSuggestedMeals(defaultUserProfile, 8);

  // Overall health score
  const overallAvg =
    history.length > 0
      ? (
          history
            .map((h) => getMealById(h.mealId)?.healthScore ?? 0)
            .reduce((a, b) => a + b, 0) / history.length
        ).toFixed(1)
      : "—";

  const totalMeals = meals.length;

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10 animate-fade-up">
          <h1
            className="font-display text-4xl font-bold"
            style={{ color: "var(--green)" }}
          >
            Smart Suggestions
          </h1>
          <p className="mt-2 text-base" style={{ color: "var(--stone)" }}>
            Based on your past month of meals, here&apos;s what we think you&apos;d enjoy
            next.
          </p>
        </div>

        {/* Monthly insights */}
        <section className="mb-12 animate-fade-up delay-1">
          <h2
            className="font-display text-2xl font-semibold mb-5"
            style={{ color: "var(--charcoal)" }}
          >
            📊 Monthly Insights
          </h2>

          <div className="grid sm:grid-cols-3 gap-5 mb-6">
            <InsightCard
              icon="🍽"
              title="Lunches tracked"
              value={history.length}
              subtitle="this month"
            />
            <InsightCard
              icon="💚"
              title="Avg health score"
              value={overallAvg}
              subtitle="out of 10"
            />
            <InsightCard
              icon="🌍"
              title="Cuisines explored"
              value={categoryBreakdown.length}
              subtitle="different categories"
            />
          </div>

          {/* Category breakdown */}
          <div
            className="rounded-2xl p-6"
            style={{ background: "#fff", border: "1px solid var(--stone-light)" }}
          >
            <h3
              className="font-semibold text-base mb-4"
              style={{ color: "var(--charcoal)" }}
            >
              Top Cuisine Categories
            </h3>
            <div className="space-y-3">
              {categoryBreakdown.map(([cat, count]) => {
                const pct = Math.round((count / history.length) * 100);
                return (
                  <div key={cat}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="font-medium" style={{ color: "var(--charcoal)" }}>
                        {cat}
                      </span>
                      <span style={{ color: "var(--stone)" }}>
                        {count} meal{count !== 1 ? "s" : ""} ({pct}%)
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{ background: "var(--cream-dark)" }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, background: "var(--green)" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Health scores by category */}
          {healthByCategory.length > 0 && (
            <div
              className="mt-4 rounded-2xl p-6"
              style={{ background: "#fff", border: "1px solid var(--stone-light)" }}
            >
              <h3
                className="font-semibold text-base mb-4"
                style={{ color: "var(--charcoal)" }}
              >
                Health Score by Category
              </h3>
              <div className="flex flex-wrap gap-3">
                {healthByCategory.map(({ category, avg }) => (
                  <div
                    key={category}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
                    style={{ background: "var(--cream-dark)", color: "var(--charcoal)" }}
                  >
                    <span className="font-medium">{category}</span>
                    <span
                      className="font-bold"
                      style={{ color: Number(avg) >= 8 ? "var(--green)" : "var(--terracotta)" }}
                    >
                      {avg}/10
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Suggested meals */}
        <section className="animate-fade-up delay-2">
          <div className="mb-5">
            <h2
              className="font-display text-2xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              ✨ Recommended for You
            </h2>
            <p className="text-sm mt-1" style={{ color: "var(--stone)" }}>
              Meals you haven&apos;t tried recently, matched to your favourite flavours and
              optimised for nutritional balance
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {suggested.map((meal, i) => (
              <div key={meal.id} className={`animate-fade-up delay-${(i % 5) + 1}`}>
                <MealCard meal={meal} size="sm" />
              </div>
            ))}
          </div>
        </section>

        {/* Explore all meals */}
        <section className="mt-12 animate-fade-up delay-3">
          <div className="mb-5">
            <h2
              className="font-display text-2xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              🍴 All {totalMeals} Meals
            </h2>
            <p className="text-sm mt-1" style={{ color: "var(--stone)" }}>
              Explore the full catalogue and add your favourites in Preferences
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {meals.map((meal, i) => (
              <div key={meal.id} className={`animate-fade-up delay-${(i % 5) + 1}`}>
                <MealCard meal={meal} size="sm" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function InsightCard({
  icon,
  title,
  value,
  subtitle,
}: {
  icon: string;
  title: string;
  value: string | number;
  subtitle: string;
}) {
  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "#fff", border: "1px solid var(--stone-light)" }}
    >
      <div className="text-3xl mb-3">{icon}</div>
      <div
        className="text-3xl font-display font-bold"
        style={{ color: "var(--green)" }}
      >
        {value}
      </div>
      <div className="text-sm font-medium mt-1" style={{ color: "var(--charcoal)" }}>
        {title}
      </div>
      <div className="text-xs mt-0.5" style={{ color: "var(--stone)" }}>
        {subtitle}
      </div>
    </div>
  );
}
