import type {
  Meal,
  UserPreferences,
  EatingRecord,
  WeekPlan,
  ScoredMeal,
  SuggestionContext,
} from "./types";

// ─── Sample Meal Catalogue ────────────────────────────────────────────────────

export const MEALS: Meal[] = [
  {
    id: "meal-001",
    name: "Teriyaki Chicken Rice Bowl",
    description:
      "Juicy grilled chicken glazed in sweet teriyaki sauce over fluffy jasmine rice with steamed broccoli and sesame seeds.",
    category: "protein-bowl",
    tags: ["high-protein", "japanese", "chicken", "rice"],
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600",
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    ingredients: [
      { name: "Chicken breast", amount: "400", unit: "g", aisle: "meat" },
      { name: "Jasmine rice", amount: "200", unit: "g", aisle: "grains" },
      { name: "Broccoli", amount: "200", unit: "g", aisle: "produce" },
      { name: "Soy sauce", amount: "3", unit: "tbsp", aisle: "condiments" },
      { name: "Honey", amount: "2", unit: "tbsp", aisle: "condiments" },
      { name: "Sesame oil", amount: "1", unit: "tbsp", aisle: "condiments" },
      { name: "Garlic", amount: "2", unit: "cloves", aisle: "produce" },
      { name: "Sesame seeds", amount: "1", unit: "tbsp", aisle: "pantry" },
    ],
    instructions: [
      "Cook rice according to package directions.",
      "Mix soy sauce, honey, sesame oil, and minced garlic to make teriyaki sauce.",
      "Season chicken breasts and grill on medium-high for 6–7 minutes per side.",
      "Brush chicken generously with teriyaki sauce in the last 2 minutes.",
      "Steam broccoli for 4–5 minutes until tender-crisp.",
      "Slice chicken, serve over rice with broccoli. Drizzle remaining sauce and top with sesame seeds.",
    ],
    nutrition: { calories: 520, protein: 42, carbs: 58, fat: 10, fiber: 4 },
  },
  {
    id: "meal-002",
    name: "Mediterranean Quinoa Salad",
    description:
      "Protein-packed quinoa with cucumber, cherry tomatoes, Kalamata olives, feta and a bright lemon-herb dressing.",
    category: "grain-bowl",
    tags: ["vegetarian", "mediterranean", "quinoa", "healthy", "high-protein"],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      { name: "Quinoa", amount: "180", unit: "g", aisle: "grains" },
      { name: "Cucumber", amount: "1", unit: "medium", aisle: "produce" },
      { name: "Cherry tomatoes", amount: "200", unit: "g", aisle: "produce" },
      { name: "Kalamata olives", amount: "80", unit: "g", aisle: "condiments" },
      { name: "Feta cheese", amount: "100", unit: "g", aisle: "dairy" },
      { name: "Red onion", amount: "0.5", unit: "medium", aisle: "produce" },
      { name: "Lemon", amount: "1", unit: "whole", aisle: "produce" },
      { name: "Olive oil", amount: "3", unit: "tbsp", aisle: "condiments" },
      { name: "Fresh parsley", amount: "20", unit: "g", aisle: "produce" },
    ],
    instructions: [
      "Rinse quinoa and cook in 360ml water for 15 minutes until fluffy. Let cool.",
      "Halve cherry tomatoes, dice cucumber, and thinly slice red onion.",
      "Whisk together lemon juice, olive oil, salt, and pepper.",
      "Combine cooled quinoa with vegetables and olives.",
      "Pour dressing over and toss gently.",
      "Top with crumbled feta and fresh parsley. Refrigerate until serving.",
    ],
    nutrition: { calories: 430, protein: 18, carbs: 44, fat: 22, fiber: 6 },
  },
  {
    id: "meal-003",
    name: "Black Bean & Sweet Potato Tacos",
    description:
      "Smoky roasted sweet potato and spiced black beans in warm corn tortillas with avocado crema and pickled red onions.",
    category: "wrap",
    tags: ["vegan", "mexican", "high-fiber", "sweet-potato", "vegetarian"],
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    prepTime: 15,
    cookTime: 25,
    servings: 2,
    ingredients: [
      { name: "Sweet potato", amount: "400", unit: "g", aisle: "produce" },
      {
        name: "Black beans (canned)",
        amount: "400",
        unit: "g",
        aisle: "pantry",
      },
      { name: "Corn tortillas", amount: "8", unit: "small", aisle: "bakery" },
      { name: "Avocado", amount: "1", unit: "large", aisle: "produce" },
      { name: "Lime", amount: "1", unit: "whole", aisle: "produce" },
      { name: "Red onion", amount: "0.5", unit: "medium", aisle: "produce" },
      {
        name: "Apple cider vinegar",
        amount: "2",
        unit: "tbsp",
        aisle: "condiments",
      },
      { name: "Smoked paprika", amount: "1", unit: "tsp", aisle: "pantry" },
      { name: "Cumin", amount: "1", unit: "tsp", aisle: "pantry" },
    ],
    instructions: [
      "Preheat oven to 200°C. Dice sweet potato, toss with smoked paprika, cumin, and olive oil.",
      "Roast sweet potato for 25 minutes until caramelised.",
      "Quick-pickle red onion: combine with vinegar, pinch of sugar and salt. Rest 15 minutes.",
      "Drain and warm black beans in a pan with cumin, salt, and a splash of water.",
      "Mash avocado with lime juice and salt for the crema.",
      "Warm tortillas in a dry pan. Assemble with beans, sweet potato, avocado crema, and pickled onions.",
    ],
    nutrition: { calories: 480, protein: 16, carbs: 72, fat: 14, fiber: 18 },
  },
  {
    id: "meal-004",
    name: "Salmon & Avocado Power Bowl",
    description:
      "Pan-seared salmon fillet over brown rice with avocado, edamame, shredded carrots, and a miso-ginger dressing.",
    category: "protein-bowl",
    tags: ["seafood", "high-protein", "omega-3", "japanese", "healthy"],
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      { name: "Salmon fillets", amount: "300", unit: "g", aisle: "seafood" },
      { name: "Brown rice", amount: "180", unit: "g", aisle: "grains" },
      { name: "Avocado", amount: "1", unit: "large", aisle: "produce" },
      { name: "Edamame (shelled)", amount: "120", unit: "g", aisle: "frozen" },
      { name: "Carrot", amount: "2", unit: "medium", aisle: "produce" },
      {
        name: "White miso paste",
        amount: "1",
        unit: "tbsp",
        aisle: "condiments",
      },
      { name: "Fresh ginger", amount: "1", unit: "tsp", aisle: "produce" },
      { name: "Rice vinegar", amount: "1", unit: "tbsp", aisle: "condiments" },
      { name: "Sesame oil", amount: "1", unit: "tbsp", aisle: "condiments" },
    ],
    instructions: [
      "Cook brown rice per package instructions.",
      "Whisk miso, grated ginger, rice vinegar, sesame oil, and 2 tbsp water for the dressing.",
      "Season salmon with salt and pepper. Pan-sear skin-side down in a hot oiled pan for 4 minutes, flip and cook 3 more.",
      "Cook edamame per package directions.",
      "Julienne or shred carrots.",
      "Build bowls: rice base, flaked salmon, avocado slices, edamame, and carrots. Drizzle with miso dressing.",
    ],
    nutrition: { calories: 560, protein: 38, carbs: 50, fat: 22, fiber: 8 },
  },
  {
    id: "meal-005",
    name: "Pasta Primavera",
    description:
      "Light and vibrant penne with seasonal vegetables, cherry tomatoes, fresh basil, and a garlic olive oil sauce.",
    category: "pasta",
    tags: ["vegetarian", "italian", "pasta", "light"],
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    ingredients: [
      { name: "Penne pasta", amount: "200", unit: "g", aisle: "pasta" },
      { name: "Zucchini", amount: "1", unit: "medium", aisle: "produce" },
      { name: "Bell pepper", amount: "1", unit: "large", aisle: "produce" },
      { name: "Cherry tomatoes", amount: "200", unit: "g", aisle: "produce" },
      { name: "Asparagus", amount: "100", unit: "g", aisle: "produce" },
      { name: "Garlic", amount: "3", unit: "cloves", aisle: "produce" },
      { name: "Olive oil", amount: "3", unit: "tbsp", aisle: "condiments" },
      { name: "Parmesan cheese", amount: "40", unit: "g", aisle: "dairy" },
      { name: "Fresh basil", amount: "15", unit: "g", aisle: "produce" },
    ],
    instructions: [
      "Cook penne in salted boiling water until al dente. Reserve 120ml pasta water.",
      "Slice zucchini and bell pepper. Cut asparagus into 3cm pieces.",
      "Sauté garlic in olive oil over medium for 1 minute.",
      "Add bell pepper and asparagus; cook 4 minutes. Add zucchini and cherry tomatoes; cook 3 more.",
      "Add drained pasta to the pan with a splash of pasta water and toss.",
      "Finish with torn basil, grated parmesan, salt and pepper.",
    ],
    nutrition: { calories: 490, protein: 16, carbs: 68, fat: 16, fiber: 7 },
  },
  {
    id: "meal-006",
    name: "Thai Green Curry with Tofu",
    description:
      "Creamy coconut milk curry with silken tofu, baby spinach, snap peas, and fragrant Thai green curry paste.",
    category: "vegetarian",
    tags: ["vegan", "thai", "tofu", "spicy", "high-fiber"],
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600",
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    ingredients: [
      { name: "Firm tofu", amount: "350", unit: "g", aisle: "dairy-alt" },
      {
        name: "Coconut milk (can)",
        amount: "400",
        unit: "ml",
        aisle: "pantry",
      },
      {
        name: "Thai green curry paste",
        amount: "2",
        unit: "tbsp",
        aisle: "condiments",
      },
      { name: "Baby spinach", amount: "80", unit: "g", aisle: "produce" },
      { name: "Snap peas", amount: "150", unit: "g", aisle: "produce" },
      { name: "Jasmine rice", amount: "180", unit: "g", aisle: "grains" },
      { name: "Lime", amount: "1", unit: "whole", aisle: "produce" },
      { name: "Fresh coriander", amount: "15", unit: "g", aisle: "produce" },
      {
        name: "Fish sauce or soy sauce",
        amount: "1",
        unit: "tbsp",
        aisle: "condiments",
      },
    ],
    instructions: [
      "Press tofu dry and cube. Pan-fry in oil until golden on all sides; set aside.",
      "Cook jasmine rice.",
      "In a wok, fry curry paste in 1 tbsp oil for 1 minute until fragrant.",
      "Pour in coconut milk and stir to combine. Simmer 5 minutes.",
      "Add snap peas and cook 3 minutes. Add tofu and spinach; stir until wilted.",
      "Season with fish sauce/soy sauce and lime juice. Serve over rice with fresh coriander.",
    ],
    nutrition: { calories: 510, protein: 22, carbs: 54, fat: 24, fiber: 6 },
  },
  {
    id: "meal-007",
    name: "Grilled Chicken & Kale Caesar Salad",
    description:
      "A hearty twist on the classic — marinated grilled chicken on a bed of massaged kale with whole-grain croutons and Caesar dressing.",
    category: "salad",
    tags: ["high-protein", "low-carb", "chicken", "classic"],
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600",
    prepTime: 15,
    cookTime: 15,
    servings: 2,
    ingredients: [
      { name: "Chicken breast", amount: "350", unit: "g", aisle: "meat" },
      { name: "Kale", amount: "200", unit: "g", aisle: "produce" },
      { name: "Parmesan", amount: "40", unit: "g", aisle: "dairy" },
      {
        name: "Whole grain bread",
        amount: "2",
        unit: "slices",
        aisle: "bakery",
      },
      {
        name: "Caesar dressing",
        amount: "60",
        unit: "ml",
        aisle: "condiments",
      },
      { name: "Garlic", amount: "2", unit: "cloves", aisle: "produce" },
      { name: "Lemon", amount: "0.5", unit: "whole", aisle: "produce" },
      { name: "Olive oil", amount: "2", unit: "tbsp", aisle: "condiments" },
    ],
    instructions: [
      "Marinate chicken in olive oil, garlic, lemon juice, salt and pepper for 10 minutes.",
      "Cube bread and toast in oven at 180°C for 8 minutes for croutons.",
      "Grill chicken on medium-high 6 minutes per side. Rest, then slice.",
      "Massage kale with a drizzle of olive oil and a pinch of salt for 1 minute to soften.",
      "Toss kale with Caesar dressing, croutons and half the parmesan.",
      "Top with sliced chicken and remaining parmesan.",
    ],
    nutrition: { calories: 490, protein: 48, carbs: 22, fat: 22, fiber: 5 },
  },
  {
    id: "meal-008",
    name: "Lentil & Vegetable Soup",
    description:
      "Hearty red lentil soup with roasted carrots, celery, cumin and a swirl of lemon yogurt to finish.",
    category: "soup",
    tags: ["vegan", "high-fiber", "comfort", "lentil", "low-calorie"],
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600",
    prepTime: 10,
    cookTime: 30,
    servings: 3,
    ingredients: [
      { name: "Red lentils", amount: "250", unit: "g", aisle: "pantry" },
      { name: "Carrots", amount: "3", unit: "medium", aisle: "produce" },
      { name: "Celery stalks", amount: "3", unit: "stalks", aisle: "produce" },
      { name: "Onion", amount: "1", unit: "large", aisle: "produce" },
      { name: "Garlic", amount: "3", unit: "cloves", aisle: "produce" },
      { name: "Vegetable stock", amount: "1.2", unit: "L", aisle: "pantry" },
      { name: "Cumin", amount: "2", unit: "tsp", aisle: "pantry" },
      { name: "Smoked paprika", amount: "1", unit: "tsp", aisle: "pantry" },
      { name: "Lemon", amount: "1", unit: "whole", aisle: "produce" },
    ],
    instructions: [
      "Dice onion, carrots, and celery. Mince garlic.",
      "Sauté onion in olive oil over medium heat until soft, about 5 minutes.",
      "Add garlic, cumin, and paprika; stir 1 minute.",
      "Add carrots, celery, lentils, and stock. Bring to a boil.",
      "Reduce heat and simmer 25 minutes until lentils are completely soft.",
      "Blend half the soup for a creamy-chunky texture. Season with lemon juice, salt and pepper.",
    ],
    nutrition: { calories: 320, protein: 18, carbs: 50, fat: 5, fiber: 14 },
  },
];

// ─── Sample User Preferences ──────────────────────────────────────────────────

export const DEFAULT_PREFERENCES: UserPreferences = {
  favouriteDishes: ["grilled chicken", "buddha bowl", "pasta", "salmon"],
  favouriteCuisines: ["mediterranean", "japanese", "mexican"],
  dietaryRestrictions: [],
  dislikedIngredients: [],
  targetCalories: 500,
  servings: 2,
};

// ─── Sample Eating History (past 30 days) ─────────────────────────────────────

export const EATING_HISTORY: EatingRecord[] = [
  { date: "2026-02-10", mealId: "meal-001", rating: 5 },
  { date: "2026-02-11", mealId: "meal-004", rating: 4 },
  { date: "2026-02-12", mealId: "meal-007", rating: 5 },
  { date: "2026-02-13", mealId: "meal-002", rating: 3 },
  { date: "2026-02-14", mealId: "meal-005", rating: 4 },
  { date: "2026-02-17", mealId: "meal-003", rating: 4 },
  { date: "2026-02-18", mealId: "meal-001", rating: 5 },
  { date: "2026-02-19", mealId: "meal-006", rating: 3 },
  { date: "2026-02-20", mealId: "meal-007", rating: 4 },
  { date: "2026-02-21", mealId: "meal-008", rating: 4 },
  { date: "2026-02-24", mealId: "meal-004", rating: 5 },
  { date: "2026-02-25", mealId: "meal-002", rating: 4 },
  { date: "2026-02-26", mealId: "meal-005", rating: 3 },
  { date: "2026-02-27", mealId: "meal-001", rating: 5 },
  { date: "2026-02-28", mealId: "meal-003", rating: 4 },
  { date: "2026-03-03", mealId: "meal-007", rating: 5 },
  { date: "2026-03-04", mealId: "meal-004", rating: 4 },
  { date: "2026-03-05", mealId: "meal-006", rating: 3 },
  { date: "2026-03-06", mealId: "meal-008", rating: 4 },
  { date: "2026-03-07", mealId: "meal-002", rating: 4 },
];

// ─── Sample Week Plan ─────────────────────────────────────────────────────────

export const CURRENT_WEEK_PLAN: WeekPlan = {
  weekStart: "2026-03-09",
  days: [
    {
      date: "2026-03-09",
      lunchMealId: "meal-001",
      accepted: false,
      skipped: false,
    },
    {
      date: "2026-03-10",
      lunchMealId: "meal-004",
      accepted: false,
      skipped: false,
    },
    {
      date: "2026-03-11",
      lunchMealId: "meal-007",
      accepted: false,
      skipped: false,
    },
    {
      date: "2026-03-12",
      lunchMealId: "meal-002",
      accepted: false,
      skipped: false,
    },
    {
      date: "2026-03-13",
      lunchMealId: "meal-003",
      accepted: false,
      skipped: false,
    },
  ],
  notificationSent: true,
};

// ─── Suggestion Algorithm ─────────────────────────────────────────────────────

function getPreferenceScore(meal: Meal, prefs: UserPreferences): number {
  let score = 0;
  const favTerms = [
    ...prefs.favouriteDishes.map((d) => d.toLowerCase()),
    ...prefs.favouriteCuisines.map((c) => c.toLowerCase()),
  ];
  for (const tag of meal.tags) {
    if (favTerms.some((t) => tag.includes(t) || t.includes(tag))) score += 0.2;
  }
  return Math.min(score, 1);
}

function getNutritionScore(meal: Meal, targetCalories = 500): number {
  const calDiff = Math.abs(meal.nutrition.calories - targetCalories);
  const calScore = Math.max(0, 1 - calDiff / 300);
  const proteinScore = Math.min(meal.nutrition.protein / 40, 1);
  return calScore * 0.5 + proteinScore * 0.5;
}

function getRecencyPenalty(meal: Meal, history: EatingRecord[]): number {
  const now = new Date("2026-03-08");
  const recentRecords = history.filter((r) => {
    const d = new Date(r.date);
    const diffDays = (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
    return r.mealId === meal.id && diffDays <= 14;
  });
  return Math.min(recentRecords.length * 0.3, 0.9);
}

function getUserRatingBonus(meal: Meal, history: EatingRecord[]): number {
  const records = history.filter(
    (r) => r.mealId === meal.id && r.rating !== undefined,
  );
  if (records.length === 0) return 0.1; // bonus for untried meals
  const avg =
    records.reduce((sum, r) => sum + (r.rating ?? 3), 0) / records.length;
  return (avg - 1) / 4; // normalise 1–5 to 0–1
}

export function scoreMeals(ctx: SuggestionContext): ScoredMeal[] {
  return MEALS.map((meal) => {
    const pref = getPreferenceScore(meal, ctx.preferences);
    const nutrition = getNutritionScore(meal, ctx.preferences.targetCalories);
    const recency = getRecencyPenalty(meal, ctx.history);
    const rating = getUserRatingBonus(meal, ctx.history);

    const score =
      (pref * 0.35 + nutrition * 0.3 + rating * 0.25) * (1 - recency * 0.7);

    const reasons: string[] = [];
    if (pref > 0.3) reasons.push("Matches your favourite cuisines");
    if (nutrition > 0.6) reasons.push("Great nutritional balance");
    if (rating > 0.6) reasons.push("You rated this highly before");
    if (recency < 0.1)
      reasons.push("Fresh pick — you haven't had this in a while");

    return { meal, score, reasons };
  }).sort((a, b) => b.score - a.score);
}

export function getMealById(id: string): Meal | undefined {
  return MEALS.find((m) => m.id === id);
}

export function getTopSuggestions(
  ctx: SuggestionContext,
  count = 5,
): ScoredMeal[] {
  return scoreMeals(ctx).slice(0, count);
}
