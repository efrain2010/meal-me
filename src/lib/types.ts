export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
  section: "produce" | "proteins" | "pantry" | "dairy" | "other";
}

export interface Step {
  order: number;
  description: string;
}

export interface Meal {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  prepTime: number; // minutes
  cookTime: number; // minutes
  servings: number;
  calories: number;
  healthScore: number; // 1-10
  emoji: string;
  ingredients: Ingredient[];
  instructions: Step[];
}

export type PlanStatus = "suggested" | "accepted" | "rejected" | "completed";

export interface MealPlan {
  date: string; // "YYYY-MM-DD"
  mealId: string;
  status: PlanStatus;
}

export interface UserProfile {
  favoriteMealIds: string[];
  dietaryRestrictions: string[];
  servings: number;
  eatingHistory: { date: string; mealId: string }[];
}
