"use client";

import { useState } from "react";
import MealCard from "@/components/MealCard";
import { meals, defaultUserProfile } from "@/lib/data";

const DIETARY = [
  "vegetarian",
  "vegan",
  "gluten-free",
  "dairy-free",
  "high-protein",
  "low-carb",
];

export default function PreferencesPage() {
  const [favourites, setFavourites] = useState<string[]>(
    defaultUserProfile.favoriteMealIds
  );
  const [restrictions, setRestrictions] = useState<string[]>(
    defaultUserProfile.dietaryRestrictions
  );
  const [servings, setServings] = useState(defaultUserProfile.servings);
  const [saved, setSaved] = useState(false);

  function toggleFav(id: string) {
    setSaved(false);
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function toggleRestriction(r: string) {
    setSaved(false);
    setRestrictions((prev) =>
      prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]
    );
  }

  function handleSave() {
    // In a real app this would persist to a backend/localStorage
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10 animate-fade-up">
          <h1
            className="font-display text-4xl font-bold"
            style={{ color: "var(--green)" }}
          >
            My Preferences
          </h1>
          <p className="mt-2 text-base" style={{ color: "var(--stone)" }}>
            Tell MealMe what you love — we&apos;ll build your weekly plan around it.
          </p>
        </div>

        {/* Dietary restrictions */}
        <section className="mb-10 animate-fade-up delay-1">
          <h2
            className="font-display text-2xl font-semibold mb-4"
            style={{ color: "var(--charcoal)" }}
          >
            Dietary Preferences
          </h2>
          <div className="flex flex-wrap gap-3">
            {DIETARY.map((d) => {
              const active = restrictions.includes(d);
              return (
                <button
                  key={d}
                  onClick={() => toggleRestriction(d)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                  style={{
                    background: active ? "var(--green)" : "#fff",
                    color: active ? "#fff" : "var(--stone)",
                    border: `1px solid ${active ? "var(--green)" : "var(--stone-light)"}`,
                  }}
                >
                  {active ? "✓ " : ""}{d}
                </button>
              );
            })}
          </div>
        </section>

        {/* Servings */}
        <section className="mb-10 animate-fade-up delay-2">
          <h2
            className="font-display text-2xl font-semibold mb-4"
            style={{ color: "var(--charcoal)" }}
          >
            Servings per Meal
          </h2>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setServings((s) => Math.max(1, s - 1))}
              className="w-10 h-10 rounded-full text-xl font-bold flex items-center justify-center transition-colors"
              style={{ background: "var(--cream-dark)", color: "var(--charcoal)", border: "1px solid var(--stone-light)" }}
            >
              −
            </button>
            <span
              className="font-display text-3xl font-bold w-12 text-center"
              style={{ color: "var(--green)" }}
            >
              {servings}
            </span>
            <button
              onClick={() => setServings((s) => s + 1)}
              className="w-10 h-10 rounded-full text-xl font-bold flex items-center justify-center transition-colors"
              style={{ background: "var(--cream-dark)", color: "var(--charcoal)", border: "1px solid var(--stone-light)" }}
            >
              +
            </button>
            <span className="text-sm" style={{ color: "var(--stone)" }}>
              people
            </span>
          </div>
        </section>

        {/* Favourite meals */}
        <section className="animate-fade-up delay-3">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2
                className="font-display text-2xl font-semibold"
                style={{ color: "var(--charcoal)" }}
              >
                Favourite Meals
              </h2>
              <p className="text-sm mt-1" style={{ color: "var(--stone)" }}>
                {favourites.length} selected — we&apos;ll prioritise these in your
                weekly plan
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {meals.map((meal, i) => {
              const isFav = favourites.includes(meal.id);
              return (
                <div
                  key={meal.id}
                  className={`animate-fade-up delay-${(i % 5) + 1} relative`}
                >
                  {/* Fav overlay */}
                  <button
                    onClick={() => toggleFav(meal.id)}
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center text-base transition-all shadow-sm"
                    style={{
                      background: isFav ? "var(--terracotta)" : "rgba(255,255,255,0.9)",
                      color: isFav ? "#fff" : "var(--stone)",
                      border: `1px solid ${isFav ? "var(--terracotta)" : "var(--stone-light)"}`,
                    }}
                    aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
                  >
                    {isFav ? "♥" : "♡"}
                  </button>
                  <div
                    style={{
                      outline: isFav ? "2px solid var(--terracotta)" : "none",
                      borderRadius: "1.25rem",
                    }}
                  >
                    <MealCard meal={meal} size="sm" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Save button */}
        <div className="mt-10 flex items-center gap-4 animate-fade-up">
          <button
            onClick={handleSave}
            className="px-8 py-3 rounded-xl font-semibold text-base transition-all"
            style={{ background: "var(--green)", color: "#fff" }}
          >
            {saved ? "✓ Saved!" : "Save Preferences"}
          </button>
          {saved && (
            <p className="text-sm animate-fade-in" style={{ color: "var(--green)" }}>
              Your preferences have been updated.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
