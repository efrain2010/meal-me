import Link from "next/link";
import MealCard from "@/components/MealCard";
import NotificationBanner from "@/components/NotificationBanner";
import {
  weeklyPlan,
  nextWeekPlan,
  defaultUserProfile,
  getMealById,
  getMealsByIds,
  getSuggestedMeals,
} from "@/lib/data";

export default function DashboardPage() {
  const today = new Date();
  const todayIso = today.toISOString().split("T")[0];

  const todayPlan = weeklyPlan.find((p) => p.date === todayIso);
  const todayMeal = todayPlan ? getMealById(todayPlan.mealId) : undefined;

  const upcomingPlans = weeklyPlan.filter((p) => p.date >= todayIso).slice(0, 4);
  const upcomingMeals = upcomingPlans
    .map((p) => getMealById(p.mealId))
    .filter(Boolean) as NonNullable<ReturnType<typeof getMealById>>[];

  const nextWeekMeals = nextWeekPlan
    .map((p) => getMealById(p.mealId))
    .filter(Boolean) as NonNullable<ReturnType<typeof getMealById>>[];

  const suggested = getSuggestedMeals(defaultUserProfile, 4);
  const favMeals = getMealsByIds(defaultUserProfile.favoriteMealIds.slice(0, 3));

  const completedThisMonth = defaultUserProfile.eatingHistory.length;
  const avgHealth =
    defaultUserProfile.eatingHistory.length > 0
      ? (
          defaultUserProfile.eatingHistory
            .map((h) => getMealById(h.mealId)?.healthScore ?? 0)
            .reduce((a, b) => a + b, 0) /
          defaultUserProfile.eatingHistory.length
        ).toFixed(1)
      : "—";

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="blob"
          style={{ width: 400, height: 400, background: "var(--green-light)", top: -100, right: -80 }}
        />
        <div
          className="blob"
          style={{ width: 300, height: 300, background: "var(--terracotta-light)", top: 60, left: -60 }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-12">
          <div className="animate-fade-up">
            <p className="text-sm font-medium uppercase tracking-widest" style={{ color: "var(--terracotta)" }}>
              {dayNames[today.getDay()]}, {monthNames[today.getMonth()]} {today.getDate()}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 leading-tight" style={{ color: "var(--green)" }}>
              Good {today.getHours() < 12 ? "morning" : today.getHours() < 17 ? "afternoon" : "evening"}!
            </h1>
            <p className="mt-3 text-lg" style={{ color: "var(--stone)" }}>
              Here&apos;s your personalised lunch plan.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 max-w-sm animate-fade-up delay-1">
            {[
              { label: "Lunches tracked", value: completedThisMonth, icon: "🍽" },
              { label: "Avg health score", value: avgHealth, icon: "💚" },
              { label: "Saved recipes", value: defaultUserProfile.favoriteMealIds.length, icon: "⭐" },
            ].map(({ label, value, icon }) => (
              <div
                key={label}
                className="rounded-2xl p-4 text-center"
                style={{ background: "rgba(255,255,255,0.8)", border: "1px solid var(--stone-light)" }}
              >
                <div className="text-2xl mb-1">{icon}</div>
                <div className="text-2xl font-display font-bold" style={{ color: "var(--green)" }}>{value}</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--stone)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pb-20 space-y-12">
        {/* Notification banner */}
        <div className="animate-fade-up delay-2">
          <NotificationBanner meals={nextWeekMeals} />
        </div>

        {/* Today's meal */}
        {todayMeal ? (
          <section className="animate-fade-up delay-3">
            <h2 className="font-display text-2xl font-semibold mb-5" style={{ color: "var(--charcoal)" }}>
              🌿 Today&apos;s Lunch
            </h2>
            <div className="max-w-lg">
              <MealCard meal={todayMeal} size="lg" />
            </div>
          </section>
        ) : (
          <section
            className="rounded-2xl p-8 text-center animate-fade-up delay-3"
            style={{ background: "var(--cream-dark)", border: "1px dashed var(--stone-light)" }}
          >
            <div className="text-4xl mb-3">📅</div>
            <h2 className="font-display text-xl font-semibold mb-2" style={{ color: "var(--charcoal)" }}>
              No lunch planned for today
            </h2>
            <p className="text-sm mb-4" style={{ color: "var(--stone)" }}>
              Check the calendar to see your upcoming meals or browse suggestions.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/calendar" className="px-5 py-2 rounded-xl text-sm font-medium" style={{ background: "var(--green)", color: "#fff" }}>
                Open Calendar
              </Link>
              <Link href="/suggestions" className="px-5 py-2 rounded-xl text-sm font-medium" style={{ background: "var(--cream)", color: "var(--charcoal)", border: "1px solid var(--stone-light)" }}>
                Browse Meals
              </Link>
            </div>
          </section>
        )}

        {/* This week */}
        {upcomingMeals.length > 0 && (
          <section className="animate-fade-up delay-4">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-2xl font-semibold" style={{ color: "var(--charcoal)" }}>
                📆 This Week
              </h2>
              <Link href="/calendar" className="text-sm font-medium underline underline-offset-2" style={{ color: "var(--green)" }}>
                Full calendar →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {upcomingMeals.map((meal, i) => (
                <div key={meal.id} className={`animate-fade-up delay-${i + 2}`}>
                  <MealCard meal={meal} size="sm" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Suggestions */}
        <section className="animate-fade-up delay-5">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display text-2xl font-semibold" style={{ color: "var(--charcoal)" }}>
              ✨ Suggested for You
            </h2>
            <Link href="/suggestions" className="text-sm font-medium underline underline-offset-2" style={{ color: "var(--green)" }}>
              See all →
            </Link>
          </div>
          <p className="text-sm mb-5" style={{ color: "var(--stone)" }}>Based on your taste profile and eating history</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {suggested.map((meal, i) => (
              <div key={meal.id} className={`animate-fade-up delay-${i + 2}`}>
                <MealCard meal={meal} size="sm" />
              </div>
            ))}
          </div>
        </section>

        {/* Favourites */}
        <section className="animate-fade-up delay-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-2xl font-semibold" style={{ color: "var(--charcoal)" }}>
              ⭐ Your Favourites
            </h2>
            <Link href="/preferences" className="text-sm font-medium underline underline-offset-2" style={{ color: "var(--green)" }}>
              Edit preferences →
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {favMeals.map((meal, i) => (
              <div key={meal.id} className={`animate-fade-up delay-${i + 2}`}>
                <MealCard meal={meal} size="sm" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
