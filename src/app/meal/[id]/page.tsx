import { notFound } from "next/navigation";
import Link from "next/link";
import { meals, getMealById } from "@/lib/data";
import type { Ingredient } from "@/lib/types";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return meals.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const meal = getMealById(id);
  return { title: meal ? `${meal.name} — MealMe` : "Meal not found" };
}

const sectionLabels: Record<string, string> = {
  produce: "🥬 Produce",
  proteins: "🥩 Proteins",
  pantry: "🫙 Pantry",
  dairy: "🧀 Dairy",
  other: "📦 Other",
};

function healthClass(score: number) {
  if (score >= 9) return "health-great";
  if (score >= 7) return "health-good";
  if (score >= 5) return "health-mid";
  return "health-low";
}

export default async function MealDetailPage({ params }: Props) {
  const { id } = await params;
  const meal = getMealById(id);
  if (!meal) notFound();

  // Group ingredients by section
  const grouped: Record<string, Ingredient[]> = {};
  for (const ing of meal.ingredients) {
    if (!grouped[ing.section]) grouped[ing.section] = [];
    grouped[ing.section].push(ing);
  }
  const sectionOrder = ["produce", "proteins", "pantry", "dairy", "other"];

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm font-medium mb-8 hover:underline animate-fade-up"
          style={{ color: "var(--green)" }}
        >
          ← Back to Dashboard
        </Link>

        {/* Hero card */}
        <div
          className="rounded-3xl overflow-hidden mb-10 animate-fade-up delay-1"
          style={{ background: "var(--cream-dark)", border: "1px solid var(--stone-light)" }}
        >
          <div className="px-8 py-10">
            <div className="flex items-start justify-between gap-4">
              <span className="text-7xl">{meal.emoji}</span>
              <span
                className={`text-sm font-semibold px-3 py-1.5 rounded-full ${healthClass(meal.healthScore)}`}
              >
                ♥ Health {meal.healthScore}/10
              </span>
            </div>
            <h1
              className="font-display text-4xl font-bold mt-6 leading-tight"
              style={{ color: "var(--green)" }}
            >
              {meal.name}
            </h1>
            <p className="mt-3 text-lg leading-relaxed" style={{ color: "var(--stone)" }}>
              {meal.description}
            </p>

            {/* Meta chips */}
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
              <MetaChip icon="⏱" label={`${meal.prepTime} min prep`} />
              <MetaChip icon="🔥" label={`${meal.cookTime} min cook`} />
              <MetaChip icon="⏰" label={`${meal.prepTime + meal.cookTime} min total`} />
              <MetaChip icon="🍽" label={`${meal.servings} servings`} />
              <MetaChip icon="💪" label={`${meal.calories} kcal`} />
              <MetaChip
                icon="🌍"
                label={meal.category}
                bg="var(--green-pale)"
                color="var(--green)"
              />
            </div>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-2">
              {meal.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(255,255,255,0.7)", color: "var(--stone)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Ingredients */}
          <div className="animate-fade-up delay-2">
            <h2
              className="font-display text-2xl font-semibold mb-5"
              style={{ color: "var(--charcoal)" }}
            >
              Ingredients
            </h2>

            <div className="space-y-5">
              {sectionOrder
                .filter((s) => grouped[s])
                .map((section) => (
                  <div key={section}>
                    <h3
                      className="text-xs font-semibold uppercase tracking-widest mb-2"
                      style={{ color: "var(--stone)" }}
                    >
                      {sectionLabels[section]}
                    </h3>
                    <ul className="space-y-2">
                      {grouped[section].map((ing, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-3 rounded-xl px-4 py-2.5"
                          style={{ background: "#fff", border: "1px solid var(--stone-light)" }}
                        >
                          <span
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ background: "var(--green-light)" }}
                          />
                          <span
                            className="flex-1 text-sm font-medium"
                            style={{ color: "var(--charcoal)" }}
                          >
                            {ing.name}
                          </span>
                          <span
                            className="text-sm font-semibold"
                            style={{ color: "var(--green)" }}
                          >
                            {ing.amount} {ing.unit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="animate-fade-up delay-3">
            <h2
              className="font-display text-2xl font-semibold mb-5"
              style={{ color: "var(--charcoal)" }}
            >
              Instructions
            </h2>

            <ol className="space-y-4">
              {meal.instructions.map((step) => (
                <li key={step.order} className="flex gap-4">
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: "var(--green)", color: "#fff" }}
                  >
                    {step.order}
                  </span>
                  <p
                    className="text-sm leading-relaxed pt-1"
                    style={{ color: "var(--charcoal)" }}
                  >
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* CTA */}
        <div
          className="mt-12 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-up delay-4"
          style={{ background: "var(--green)", color: "#fff" }}
        >
          <div>
            <p className="font-display text-lg font-semibold">Love this meal?</p>
            <p className="text-sm opacity-80 mt-0.5">
              Add it to your favourites and we&apos;ll include it in future plans.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/preferences"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              style={{ background: "#fff", color: "var(--green)" }}
            >
              ♥ Add to Favourites
            </Link>
            <Link
              href="/calendar"
              className="px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
              style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
            >
              📅 Add to Plan
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetaChip({
  icon,
  label,
  bg = "var(--cream-dark)",
  color = "var(--stone)",
}: {
  icon: string;
  label: string;
  bg?: string;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
      style={{ background: bg, color }}
    >
      {icon} {label}
    </span>
  );
}
