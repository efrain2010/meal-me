# MealMe — Product Idea

## Overview

**MealMe** is a personalised meal-prep companion that learns from your tastes, schedules weekly lunch prep plans, and guides you from grocery list to plate — all inside a beautiful, distraction-free interface.

---

## Problem

Busy people want to eat healthily and with variety, but planning what to cook, buying the right ingredients, and keeping track of what they have already eaten is time-consuming and repetitive. Without a system, people default to the same handful of meals or rely on expensive delivery.

---

## Solution

MealMe removes the planning burden by:

1. **Learning preferences** — You tell the app which dishes you love; it remembers your eating history automatically.
2. **Auto-generating weekly lunch prep plans** — Every week the app proposes a full lunch schedule based on your preferences, nutritional balance, and variety.
3. **Letting you approve or swap** — A single notification prompts you to confirm or adjust the plan before shopping day.
4. **Displaying everything on a calendar** — The approved plan is laid out on a clean weekly/monthly calendar so you always know what's coming.
5. **Providing step-by-step guidance** — Each meal comes with a full ingredient list (with quantities) and numbered cooking instructions.
6. **Getting smarter over time** — After a month of data the app analyses what you have eaten, scores it for nutritional health, and surfaces new suggestions aligned with your taste profile.

---

## Core Features

### 1. Preference Onboarding
- User selects or searches for favourite dishes from a curated catalogue.
- User sets dietary restrictions (vegetarian, gluten-free, dairy-free, etc.).
- User sets portion size and number of servings.

### 2. Weekly Meal Prep Suggestions (Lunch Only)
- Every Sunday a new 5-day lunch plan is generated.
- Algorithm weighs: user favourites, health score, variety (no repeated meals within 2 weeks), seasonal ingredients.
- Each suggestion card shows: meal name, prep + cook time, calorie estimate, health score, and a one-line description.

### 3. Notification & Approval Flow
- Push notification (web) sent each Sunday morning: *"Your lunch plan for next week is ready — tap to review."*
- Inside the app the user sees all 5 suggested meals side-by-side.
- User can accept, replace (pick from catalogue), or skip individual days.
- Once approved the plan is locked into the calendar.

### 4. Meal Calendar
- Month view shows a dot/chip on each day that has a planned meal.
- Week view shows full meal cards (name + health score colour).
- Tapping a day opens the meal detail.

### 5. Meal Detail — Ingredients & Instructions
- Full ingredient list with amounts and units, grouped by section (produce, pantry, proteins).
- Numbered step-by-step cooking instructions.
- Estimated total time and active prep time.
- "Already have" checkboxes on ingredients to generate a minimal shopping list.

### 6. Suggestions Engine (Monthly Analysis)
- After 30 days of history the engine runs a report:
  - Top 3 most-eaten dish categories.
  - Average weekly health score.
  - Nutritional gaps (e.g. low fibre meals this month).
- New meal suggestions are offered based on gaps + similarity to user favourites (collaborative tag matching).
- User can add new suggestions directly to preferences or meal plan.

---

## User Flow

```
Onboarding → Set Preferences
         ↓
Sunday Notification → Review Suggested Plan
         ↓
Approve / Swap Meals → Plan Locked in Calendar
         ↓
Daily: Open App → See Today's Lunch → View Ingredients & Steps
         ↓
Monthly: Suggestions Engine → New Recommendations → Update Preferences
```

---

## Technical Architecture

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| State | React Context + localStorage (MVP) |
| Notifications | Web Push API / browser Notification API |
| Data (MVP) | Static JSON / localStorage |
| Data (v2) | Supabase (Postgres + Auth + Realtime) |
| Deployment | Vercel |

---

## Data Models

### `Meal`
```ts
{
  id: string;
  name: string;
  description: string;
  category: string;        // e.g. "Mediterranean", "Asian", "Comfort"
  tags: string[];          // e.g. ["high-protein", "gluten-free"]
  prepTime: number;        // minutes
  cookTime: number;        // minutes
  servings: number;
  calories: number;
  healthScore: number;     // 1–10
  ingredients: Ingredient[];
  instructions: Step[];
}
```

### `Ingredient`
```ts
{ name: string; amount: string; unit: string; section: string; }
```

### `MealPlan`
```ts
{
  date: string;            // ISO date "YYYY-MM-DD"
  mealId: string;
  status: "suggested" | "accepted" | "rejected" | "completed";
}
```

### `UserProfile`
```ts
{
  favoriteMealIds: string[];
  dietaryRestrictions: string[];
  servings: number;
  eatingHistory: { date: string; mealId: string; }[];
}
```

---

## Success Metrics (MVP)

| Metric | Target |
|--------|--------|
| Weekly plan acceptance rate | > 70 % |
| Avg health score of accepted meals | ≥ 7 / 10 |
| Variety (unique meals in 4 weeks) | ≥ 16 different meals |
| User-rated satisfaction | ≥ 4 / 5 stars |

---

## Roadmap

### MVP (Phase 1) — Current
- [x] Product specification
- [x] App scaffolding (Next.js + pnpm + Tailwind)
- [x] Static meal catalogue (20 meals)
- [x] Preference setup page
- [x] Weekly suggestion & approval flow
- [x] Calendar view
- [x] Meal detail with ingredients & instructions
- [x] Monthly suggestions engine (client-side)

### Phase 2
- [ ] User authentication (Supabase Auth)
- [ ] Persistent data storage (Supabase DB)
- [ ] Real web push notifications (Service Worker)
- [ ] Meal image uploads / Unsplash integration
- [ ] Grocery list export (PDF / share)

### Phase 3
- [ ] AI-powered recommendation (OpenAI embeddings on meal tags)
- [ ] Mobile app (React Native / Expo)
- [ ] Barcode scanner for pantry tracking
- [ ] Social: share meal plan with household members
