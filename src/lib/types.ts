// ─── Meal & Ingredients ───────────────────────────────────────────────────────

export type MealCategory =
  | 'protein-bowl'
  | 'grain-bowl'
  | 'salad'
  | 'pasta'
  | 'soup'
  | 'wrap'
  | 'stir-fry'
  | 'vegetarian'
  | 'seafood';

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
  aisle?: string;
}

export interface NutritionInfo {
  calories: number;
  protein: number; // grams
  carbs: number;   // grams
  fat: number;     // grams
  fiber: number;   // grams
}

export interface Meal {
  id: string;
  name: string;
  description: string;
  category: MealCategory;
  tags: string[]; // e.g. ['high-protein', 'mexican', 'chicken']
  image: string;  // URL or local path
  prepTime: number;  // minutes
  cookTime: number;  // minutes
  servings: number;
  ingredients: Ingredient[];
  instructions: string[];
  nutrition: NutritionInfo;
  rating?: number; // 1–5, user-assigned
}

// ─── Meal Plan & Calendar ─────────────────────────────────────────────────────

export interface DayPlan {
  date: string;      // ISO date string, e.g. '2026-03-09'
  lunchMealId: string | null;
  accepted: boolean;
  skipped: boolean;
}

export interface WeekPlan {
  weekStart: string; // ISO date string for Monday
  days: DayPlan[];
  notificationSent: boolean;
  confirmedAt?: string;
}

// ─── User Preferences ─────────────────────────────────────────────────────────

export type DietaryRestriction =
  | 'vegetarian'
  | 'vegan'
  | 'gluten-free'
  | 'dairy-free'
  | 'low-carb'
  | 'high-protein'
  | 'nut-free';

export interface UserPreferences {
  favouriteDishes: string[];          // e.g. ['grilled chicken', 'buddha bowl']
  favouriteCuisines: string[];        // e.g. ['mexican', 'mediterranean']
  dietaryRestrictions: DietaryRestriction[];
  dislikedIngredients: string[];
  targetCalories?: number;
  servings: number;
}

// ─── Eating History ───────────────────────────────────────────────────────────

export interface EatingRecord {
  date: string;       // ISO date string
  mealId: string;
  rating?: number;    // 1–5 after eating
  notes?: string;
}

// ─── Suggestion Engine ────────────────────────────────────────────────────────

export interface ScoredMeal {
  meal: Meal;
  score: number;
  reasons: string[]; // human-readable explanation
}

export interface SuggestionContext {
  preferences: UserPreferences;
  history: EatingRecord[];        // last 30 days
  currentWeekPlan?: DayPlan[];    // meals already in this week
}
