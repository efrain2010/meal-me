# MealMe — Product Specification

> _Your personal meal prep companion that learns what you love and keeps lunch effortless._

---

## 1. Vision

MealMe is a smart meal-prep suggestion app that studies your food preferences and eating history to curate personalised weekly lunch meal plans. It removes the daily "what should I eat?" friction by proactively recommending healthy, enjoyable meal preps, notifying you to confirm them, and organising everything into a visual calendar with full ingredient lists and cooking instructions.

---

## 2. Problem Statement

- People who meal-prep spend significant mental energy deciding **what** to prepare each week.
- Suggestions from generic recipe apps ignore personal taste history and nutritional balance over time.
- There is no unified flow from _suggestion → approval → calendar → shopping list_.

---

## 3. Target User

| Attribute      | Description                                                                    |
| -------------- | ------------------------------------------------------------------------------ |
| **Who**        | Health-conscious individuals aged 22–45 who already meal-prep or want to start |
| **Motivation** | Save time, eat healthier, reduce food decision fatigue                         |
| **Context**    | Busy weekdays; prefer preparing lunches on Sundays or Mondays                  |

---

## 4. Core Features

### 4.1 Preference Onboarding

- User inputs favourite dishes (e.g., "grilled chicken", "buddha bowl", "pasta primavera")
- User sets dietary restrictions / goals (vegetarian, low-carb, high-protein, etc.)
- User rates meals after eating them (thumbs up / down, or 1–5 stars)

### 4.2 Periodic Lunch Notifications

- Every **Sunday evening** (configurable), the app sends a push notification
- Notification presents the **recommended meal prep plan** for the upcoming week (Mon–Fri lunches)
- User can **Accept**, **Skip a day**, or **Swap a meal** inline before confirming

### 4.3 Meal Plan Calendar

- Weekly and monthly calendar views
- Each day shows the assigned lunch meal card
- Colour-coded by meal category (protein-heavy, vegetarian, grain bowl, etc.)
- Tap a day to see full meal detail

### 4.4 Meal Detail Page

- **Hero image** of the meal
- **Ingredients list** with quantities (auto-scaled to servings)
- **Step-by-step cooking instructions**
- **Nutritional summary** (calories, protein, carbs, fat)
- Estimated prep time & cook time
- "Add all to shopping list" action

### 4.5 Smart Suggestions Engine

- Analyses the **past 30 days** of accepted meals
- Identifies favourite cuisines, proteins, and cooking styles
- Avoids repeating the same meal more than once every 2 weeks
- Balances nutritional variety across the week
- Scores meals by: _user preference score_ × _nutritional balance score_ × _recency penalty_

### 4.6 Shopping List (Future)

- Aggregates ingredients from the week's plan
- Groups by supermarket aisle category
- Marks items already in pantry (user-tracked)

---

## 5. User Flows

### Flow A — Weekly Approval

```
Sunday 6pm notification
  → Open app → see 5-day lunch plan
  → Review each meal card
  → Swap day 3 (not feeling pasta)
  → Confirm plan → saved to calendar
```

### Flow B — Browsing Suggestions

```
Open app → Suggestions tab
  → See ranked list of AI-suggested meals
  → Based on: favourite cuisines + nutritional gaps + variety
  → Tap meal → full detail
  → "Add to next empty slot" action
```

### Flow C — Preferences Update

```
Preferences tab
  → Add new favourite dish
  → Toggle dietary restriction
  → Rate past meals
  → Suggestions update immediately
```

---

## 6. Technical Architecture

### Stack

| Layer                   | Technology                            |
| ----------------------- | ------------------------------------- |
| Framework               | Next.js 16 (App Router)               |
| Language                | TypeScript                            |
| Styling                 | Tailwind CSS v4                       |
| Package Manager         | pnpm                                  |
| State (MVP)             | React Context + localStorage          |
| Notifications (MVP)     | Browser Web Notifications API         |
| AI Suggestions (Future) | OpenAI API / custom scoring algorithm |
| Database (Future)       | PostgreSQL + Prisma                   |
| Auth (Future)           | NextAuth.js                           |

### Directory Structure

```
src/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── calendar/page.tsx     # Calendar view
│   ├── meal/[id]/page.tsx    # Meal detail
│   ├── preferences/page.tsx  # User preferences
│   ├── suggestions/page.tsx  # Smart suggestions
│   └── globals.css
├── components/
│   ├── Navigation.tsx
│   ├── MealCard.tsx
│   ├── NotificationBanner.tsx
│   └── CalendarGrid.tsx
└── lib/
    ├── types.ts              # Shared TypeScript types
    └── data.ts               # Sample data & suggestion logic
```

---

## 7. Suggestion Algorithm (MVP)

```
score(meal) =
  preferenceWeight(meal)       // 0–1, based on favourite tags match
  × nutritionScore(meal)       // 0–1, based on macro balance
  × (1 - recencyPenalty(meal)) // penalty if eaten in past 14 days
  × varietyBonus(meal, week)   // bonus if cuisine not yet in current week plan
```

Meals are ranked by `score` descending. Top 5 unique meals fill Mon–Fri slots.

---

## 8. MVP Scope (Phase 1)

| Feature                       | In MVP?               |
| ----------------------------- | --------------------- |
| Preference onboarding         | ✅                    |
| Weekly notification (browser) | ✅                    |
| Meal plan calendar            | ✅                    |
| Meal detail page              | ✅                    |
| Smart suggestions (scoring)   | ✅ (static algorithm) |
| Shopping list                 | ❌ Phase 2            |
| User auth / cloud sync        | ❌ Phase 2            |
| OpenAI integration            | ❌ Phase 2            |
| Mobile app                    | ❌ Phase 3            |

---

## 9. Design Direction

- **Aesthetic**: Warm editorial — earthy greens, terracotta accents, cream backgrounds
- **Typography**: Fraunces (display) + DM Sans (body)
- **Feel**: Like a premium food magazine brought to life digitally
- **Motion**: Gentle fade-ins, card hover lifts, smooth calendar transitions

---

## 10. Success Metrics

| Metric                      | Target (3 months post-launch) |
| --------------------------- | ----------------------------- |
| Weekly plan acceptance rate | > 70%                         |
| Days skipped per week       | < 1.5 average                 |
| Return visits per week      | ≥ 3 per user                  |
| Meal rating completion      | > 60% of eaten meals rated    |
