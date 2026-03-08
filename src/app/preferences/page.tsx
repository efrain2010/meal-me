"use client";

import { useState } from "react";
import { DEFAULT_PREFERENCES } from "@/lib/data";
import type { DietaryRestriction } from "@/lib/types";

const CUISINE_OPTIONS = [
  "mediterranean",
  "japanese",
  "mexican",
  "italian",
  "thai",
  "indian",
  "chinese",
  "greek",
  "american",
  "french",
];

const DIETARY_OPTIONS: {
  value: DietaryRestriction;
  label: string;
  emoji: string;
}[] = [
  { value: "vegetarian", label: "Vegetarian", emoji: "🥦" },
  { value: "vegan", label: "Vegan", emoji: "🌱" },
  { value: "gluten-free", label: "Gluten-Free", emoji: "🌾" },
  { value: "dairy-free", label: "Dairy-Free", emoji: "🥛" },
  { value: "low-carb", label: "Low-Carb", emoji: "🥩" },
  { value: "high-protein", label: "High-Protein", emoji: "💪" },
  { value: "nut-free", label: "Nut-Free", emoji: "🥜" },
];

export default function PreferencesPage() {
  const [prefs, setPrefs] = useState(DEFAULT_PREFERENCES);
  const [newDish, setNewDish] = useState("");
  const [saved, setSaved] = useState(false);

  const addDish = () => {
    const trimmed = newDish.trim();
    if (!trimmed || prefs.favouriteDishes.includes(trimmed)) return;
    setPrefs((p) => ({
      ...p,
      favouriteDishes: [...p.favouriteDishes, trimmed],
    }));
    setNewDish("");
  };

  const removeDish = (dish: string) =>
    setPrefs((p) => ({
      ...p,
      favouriteDishes: p.favouriteDishes.filter((d) => d !== dish),
    }));

  const toggleCuisine = (c: string) =>
    setPrefs((p) => ({
      ...p,
      favouriteCuisines: p.favouriteCuisines.includes(c)
        ? p.favouriteCuisines.filter((x) => x !== c)
        : [...p.favouriteCuisines, c],
    }));

  const toggleDiet = (d: DietaryRestriction) =>
    setPrefs((p) => ({
      ...p,
      dietaryRestrictions: p.dietaryRestrictions.includes(d)
        ? p.dietaryRestrictions.filter((x) => x !== d)
        : [...p.dietaryRestrictions, d],
    }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div
      className="page-container"
      style={{
        padding: "clamp(1.5rem, 4vw, 3rem) clamp(1rem, 4vw, 2.5rem)",
        maxWidth: 720,
      }}
    >
      {/* Header */}
      <div className="animate-fade-up-1" style={{ marginBottom: 40 }}>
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
          Personalise
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", margin: "0 0 10px" }}>
          Your Preferences
        </h1>
        <p style={{ color: "var(--warm-grey)", maxWidth: 460, margin: 0 }}>
          Tell MealMe what you love eating. The more context you give, the
          smarter your suggestions become.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {/* Favourite Dishes */}
        <Section
          title="🍽 Favourite Dishes"
          subtitle="Add dishes you love — these directly shape your suggestions."
          index={2}
        >
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <input
              value={newDish}
              onChange={(e) => setNewDish(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addDish()}
              placeholder="e.g. grilled salmon, butter chicken…"
              style={inputStyle}
            />
            <button onClick={addDish} style={btnStyle}>
              Add
            </button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {prefs.favouriteDishes.map((dish) => (
              <span key={dish} style={pillStyle}>
                {dish}
                <button
                  onClick={() => removeDish(dish)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "0 0 0 4px",
                    color: "var(--warm-grey)",
                    fontSize: 13,
                  }}
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        </Section>

        {/* Favourite Cuisines */}
        <Section
          title="🌍 Favourite Cuisines"
          subtitle="Select all the cuisines you enjoy."
          index={3}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {CUISINE_OPTIONS.map((c) => {
              const active = prefs.favouriteCuisines.includes(c);
              return (
                <button
                  key={c}
                  onClick={() => toggleCuisine(c)}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.82rem",
                    fontWeight: active ? 600 : 400,
                    padding: "7px 16px",
                    borderRadius: 20,
                    border: "1px solid var(--border)",
                    background: active ? "var(--forest)" : "var(--surface)",
                    color: active ? "#fff" : "var(--charcoal)",
                    cursor: "pointer",
                    textTransform: "capitalize",
                    transition: "all 0.18s ease",
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </Section>

        {/* Dietary Restrictions */}
        <Section
          title="🥗 Dietary Preferences"
          subtitle="Select any restrictions or nutritional goals."
          index={4}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 10,
            }}
          >
            {DIETARY_OPTIONS.map(({ value, label, emoji }) => {
              const active = prefs.dietaryRestrictions.includes(value);
              return (
                <button
                  key={value}
                  onClick={() => toggleDiet(value)}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    padding: "10px 14px",
                    borderRadius: 12,
                    border: active
                      ? "1.5px solid var(--forest)"
                      : "1px solid var(--border)",
                    background: active ? "var(--forest-lt)" : "var(--surface)",
                    color: active ? "var(--forest)" : "var(--charcoal)",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.18s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span>{emoji}</span> {label}
                  {active && (
                    <span style={{ marginLeft: "auto", fontSize: 12 }}>✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </Section>

        {/* Calorie target */}
        <Section
          title="🔢 Daily Calorie Target (Lunch)"
          subtitle="Your target calories per lunch."
          index={5}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <input
              type="range"
              min={300}
              max={900}
              step={50}
              value={prefs.targetCalories ?? 500}
              onChange={(e) =>
                setPrefs((p) => ({
                  ...p,
                  targetCalories: Number(e.target.value),
                }))
              }
              style={{ flex: 1, accentColor: "var(--forest)" }}
            />
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.4rem",
                fontWeight: 600,
                color: "var(--charcoal)",
                minWidth: 72,
                textAlign: "right",
              }}
            >
              {prefs.targetCalories}{" "}
              <span
                style={{
                  fontSize: "0.7rem",
                  fontFamily: "var(--font-body)",
                  color: "var(--warm-grey)",
                  fontWeight: 400,
                }}
              >
                kcal
              </span>
            </span>
          </div>
        </Section>

        {/* Save */}
        <div className="animate-fade-up-5" style={{ paddingBottom: 16 }}>
          <button
            onClick={handleSave}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.9rem",
              fontWeight: 600,
              background: saved ? "var(--forest-mid)" : "var(--forest)",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              padding: "12px 32px",
              cursor: "pointer",
              transition: "background 0.2s ease",
              minWidth: 160,
            }}
          >
            {saved ? "✓ Preferences Saved!" : "Save Preferences"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  subtitle,
  children,
  index,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  index: number;
}) {
  return (
    <section
      className={`animate-fade-up-${Math.min(index, 5)}`}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        padding: "20px 24px",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.05rem",
          margin: "0 0 4px",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "0.82rem",
          color: "var(--warm-grey)",
          marginBottom: 16,
          marginTop: 0,
        }}
      >
        {subtitle}
      </p>
      {children}
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: "0.875rem",
  padding: "8px 14px",
  borderRadius: 10,
  border: "1px solid var(--border)",
  background: "var(--cream)",
  color: "var(--charcoal)",
  flex: 1,
  outline: "none",
};

const btnStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: "0.875rem",
  fontWeight: 600,
  padding: "8px 20px",
  borderRadius: 10,
  border: "none",
  background: "var(--forest)",
  color: "#fff",
  cursor: "pointer",
};

const pillStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  background: "var(--forest-lt)",
  color: "var(--forest)",
  borderRadius: 20,
  padding: "4px 12px",
  fontSize: "0.82rem",
  fontWeight: 500,
};
