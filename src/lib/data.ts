import { Meal, MealPlan, UserProfile } from "./types";

export const meals: Meal[] = [
  {
    id: "m1",
    name: "Lemon Herb Quinoa Bowl",
    description: "Fluffy quinoa tossed with roasted chickpeas, cucumber, cherry tomatoes, and a bright lemon-herb dressing.",
    category: "Mediterranean",
    tags: ["vegetarian", "high-protein", "gluten-free", "meal-prep"],
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    calories: 420,
    healthScore: 9,
    emoji: "🥙",
    ingredients: [
      { name: "Quinoa", amount: "1", unit: "cup", section: "pantry" },
      { name: "Chickpeas (canned)", amount: "400", unit: "g", section: "pantry" },
      { name: "Cherry tomatoes", amount: "200", unit: "g", section: "produce" },
      { name: "Cucumber", amount: "1", unit: "large", section: "produce" },
      { name: "Fresh parsley", amount: "1/4", unit: "cup", section: "produce" },
      { name: "Lemon", amount: "2", unit: "whole", section: "produce" },
      { name: "Olive oil", amount: "3", unit: "tbsp", section: "pantry" },
      { name: "Garlic", amount: "2", unit: "cloves", section: "produce" },
      { name: "Salt & pepper", amount: "to taste", unit: "", section: "pantry" },
    ],
    instructions: [
      { order: 1, description: "Rinse quinoa under cold water. Cook in 2 cups of salted water for 15 minutes until fluffy. Fluff with a fork and let cool." },
      { order: 2, description: "Drain and rinse chickpeas. Toss with olive oil, salt, and pepper. Roast at 200 °C (400 °F) for 20 minutes until crispy." },
      { order: 3, description: "Halve cherry tomatoes and dice cucumber into 1 cm pieces." },
      { order: 4, description: "Whisk together lemon juice, olive oil, minced garlic, salt, and pepper to make the dressing." },
      { order: 5, description: "Combine quinoa, chickpeas, tomatoes, cucumber, and parsley. Drizzle dressing and toss. Serve at room temperature." },
    ],
  },
  {
    id: "m2",
    name: "Thai Peanut Noodle Bowl",
    description: "Rice noodles with shredded chicken, crunchy veggies, and a creamy peanut-lime sauce.",
    category: "Asian",
    tags: ["high-protein", "dairy-free"],
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    calories: 550,
    healthScore: 7,
    emoji: "🍜",
    ingredients: [
      { name: "Rice noodles", amount: "200", unit: "g", section: "pantry" },
      { name: "Chicken breast", amount: "300", unit: "g", section: "proteins" },
      { name: "Carrot", amount: "2", unit: "medium", section: "produce" },
      { name: "Red cabbage", amount: "1/4", unit: "head", section: "produce" },
      { name: "Spring onions", amount: "4", unit: "stalks", section: "produce" },
      { name: "Peanut butter", amount: "3", unit: "tbsp", section: "pantry" },
      { name: "Soy sauce", amount: "2", unit: "tbsp", section: "pantry" },
      { name: "Lime juice", amount: "2", unit: "tbsp", section: "produce" },
      { name: "Sesame oil", amount: "1", unit: "tbsp", section: "pantry" },
      { name: "Honey", amount: "1", unit: "tbsp", section: "pantry" },
    ],
    instructions: [
      { order: 1, description: "Cook chicken breast in salted simmering water for 12 minutes. Remove, cool slightly, then shred with two forks." },
      { order: 2, description: "Cook rice noodles according to package instructions. Drain and rinse with cold water." },
      { order: 3, description: "Julienne carrot, thinly slice red cabbage, and chop spring onions." },
      { order: 4, description: "Whisk peanut butter, soy sauce, lime juice, sesame oil, and honey with 2 tbsp warm water until smooth." },
      { order: 5, description: "Toss noodles with vegetables and shredded chicken. Drizzle peanut sauce and toss well. Garnish with extra spring onions." },
    ],
  },
  {
    id: "m3",
    name: "Mediterranean Stuffed Peppers",
    description: "Colourful bell peppers filled with spiced lamb, rice, pine nuts, and fresh herbs.",
    category: "Mediterranean",
    tags: ["high-protein", "gluten-free"],
    prepTime: 25,
    cookTime: 40,
    servings: 2,
    calories: 480,
    healthScore: 8,
    emoji: "🫑",
    ingredients: [
      { name: "Bell peppers", amount: "4", unit: "large", section: "produce" },
      { name: "Ground lamb (or beef)", amount: "300", unit: "g", section: "proteins" },
      { name: "Long-grain rice", amount: "3/4", unit: "cup", section: "pantry" },
      { name: "Pine nuts", amount: "3", unit: "tbsp", section: "pantry" },
      { name: "Onion", amount: "1", unit: "medium", section: "produce" },
      { name: "Canned crushed tomatoes", amount: "200", unit: "g", section: "pantry" },
      { name: "Cinnamon", amount: "1/2", unit: "tsp", section: "pantry" },
      { name: "Cumin", amount: "1", unit: "tsp", section: "pantry" },
      { name: "Fresh mint", amount: "2", unit: "tbsp", section: "produce" },
      { name: "Feta cheese", amount: "50", unit: "g", section: "dairy" },
    ],
    instructions: [
      { order: 1, description: "Preheat oven to 190 °C (375 °F). Cut tops off peppers and remove seeds." },
      { order: 2, description: "Par-cook rice for 10 minutes (it will finish cooking inside the pepper). Drain." },
      { order: 3, description: "Sauté onion until soft. Add lamb, cinnamon, and cumin; cook until browned. Mix in tomatoes, rice, and pine nuts." },
      { order: 4, description: "Fill peppers with the meat mixture. Replace tops and place in a baking dish with 1 cm water." },
      { order: 5, description: "Bake covered for 35 minutes, then uncovered for 5 minutes. Top with crumbled feta and fresh mint to serve." },
    ],
  },
  {
    id: "m4",
    name: "Smoky Black Bean Tacos",
    description: "Crispy corn tortillas loaded with smoky black beans, avocado salsa, pickled onion, and chipotle crema.",
    category: "Mexican",
    tags: ["vegetarian", "high-fibre"],
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    calories: 510,
    healthScore: 8,
    emoji: "🌮",
    ingredients: [
      { name: "Corn tortillas", amount: "8", unit: "small", section: "pantry" },
      { name: "Black beans (canned)", amount: "400", unit: "g", section: "pantry" },
      { name: "Avocado", amount: "2", unit: "ripe", section: "produce" },
      { name: "Red onion", amount: "1/2", unit: "medium", section: "produce" },
      { name: "Lime", amount: "2", unit: "whole", section: "produce" },
      { name: "Chipotle in adobo", amount: "1", unit: "tbsp", section: "pantry" },
      { name: "Sour cream", amount: "4", unit: "tbsp", section: "dairy" },
      { name: "Coriander", amount: "1/4", unit: "cup", section: "produce" },
      { name: "Smoked paprika", amount: "1", unit: "tsp", section: "pantry" },
    ],
    instructions: [
      { order: 1, description: "Thinly slice red onion. Toss with lime juice and a pinch of salt. Let pickle for 15 minutes." },
      { order: 2, description: "Drain beans and warm in a pan with smoked paprika, cumin, and a splash of water until heated through." },
      { order: 3, description: "Mash avocado with lime juice, coriander, and salt to make a chunky salsa." },
      { order: 4, description: "Mix chipotle in adobo with sour cream. Add lime juice to taste." },
      { order: 5, description: "Warm tortillas in a dry pan. Layer beans, avocado salsa, pickled onion, and chipotle crema. Serve immediately." },
    ],
  },
  {
    id: "m5",
    name: "Japanese Teriyaki Salmon Bowl",
    description: "Pan-seared salmon glazed in homemade teriyaki, served over steamed rice with edamame and pickled ginger.",
    category: "Asian",
    tags: ["high-protein", "omega-3", "gluten-free"],
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    calories: 580,
    healthScore: 9,
    emoji: "🐟",
    ingredients: [
      { name: "Salmon fillets", amount: "2", unit: "x 150g", section: "proteins" },
      { name: "Sushi rice", amount: "1", unit: "cup", section: "pantry" },
      { name: "Edamame (shelled)", amount: "100", unit: "g", section: "produce" },
      { name: "Soy sauce", amount: "3", unit: "tbsp", section: "pantry" },
      { name: "Mirin", amount: "2", unit: "tbsp", section: "pantry" },
      { name: "Brown sugar", amount: "1", unit: "tbsp", section: "pantry" },
      { name: "Sesame seeds", amount: "1", unit: "tbsp", section: "pantry" },
      { name: "Pickled ginger", amount: "20", unit: "g", section: "other" },
      { name: "Spring onions", amount: "3", unit: "stalks", section: "produce" },
    ],
    instructions: [
      { order: 1, description: "Cook sushi rice according to package. Keep warm." },
      { order: 2, description: "Mix soy sauce, mirin, and sugar in a small pan. Simmer 5 minutes until slightly thickened. Set aside as teriyaki glaze." },
      { order: 3, description: "Season salmon with salt. Heat oil in a non-stick pan over medium-high heat. Sear salmon skin-side up for 3 minutes, flip, brush with glaze, and cook 3 more minutes." },
      { order: 4, description: "Steam or microwave edamame with a pinch of salt." },
      { order: 5, description: "Serve rice topped with salmon, edamame, pickled ginger, sliced spring onions, and sesame seeds." },
    ],
  },
  {
    id: "m6",
    name: "Turkish Red Lentil Soup",
    description: "Silky spiced red lentil soup with a swirl of chilli butter and crispy flatbread croutons.",
    category: "Middle Eastern",
    tags: ["vegetarian", "vegan", "high-fibre", "gluten-free"],
    prepTime: 10,
    cookTime: 30,
    servings: 3,
    calories: 320,
    healthScore: 9,
    emoji: "🫕",
    ingredients: [
      { name: "Red lentils", amount: "1.5", unit: "cups", section: "pantry" },
      { name: "Onion", amount: "1", unit: "large", section: "produce" },
      { name: "Carrot", amount: "1", unit: "large", section: "produce" },
      { name: "Garlic", amount: "3", unit: "cloves", section: "produce" },
      { name: "Cumin", amount: "2", unit: "tsp", section: "pantry" },
      { name: "Turmeric", amount: "1/2", unit: "tsp", section: "pantry" },
      { name: "Vegetable stock", amount: "1.2", unit: "L", section: "pantry" },
      { name: "Butter", amount: "2", unit: "tbsp", section: "dairy" },
      { name: "Chilli flakes", amount: "1", unit: "tsp", section: "pantry" },
      { name: "Lemon", amount: "1", unit: "whole", section: "produce" },
    ],
    instructions: [
      { order: 1, description: "Sauté onion, carrot, and garlic in oil until soft, about 8 minutes." },
      { order: 2, description: "Add cumin and turmeric, stir 1 minute until fragrant." },
      { order: 3, description: "Add rinsed lentils and stock. Bring to a boil, then simmer 20 minutes until lentils are very soft." },
      { order: 4, description: "Blend soup until smooth. Season with salt, lemon juice, and more cumin if needed." },
      { order: 5, description: "Melt butter in a small pan, add chilli flakes, let sizzle 30 seconds. Swirl over soup and serve." },
    ],
  },
  {
    id: "m7",
    name: "Caprese Chicken Pasta",
    description: "Rigatoni with pan-seared chicken, bursting cherry tomatoes, fresh mozzarella, and fragrant basil.",
    category: "Italian",
    tags: ["high-protein"],
    prepTime: 15,
    cookTime: 25,
    servings: 2,
    calories: 620,
    healthScore: 7,
    emoji: "🍝",
    ingredients: [
      { name: "Rigatoni", amount: "200", unit: "g", section: "pantry" },
      { name: "Chicken breast", amount: "250", unit: "g", section: "proteins" },
      { name: "Cherry tomatoes", amount: "300", unit: "g", section: "produce" },
      { name: "Fresh mozzarella", amount: "125", unit: "g", section: "dairy" },
      { name: "Fresh basil", amount: "1/2", unit: "cup", section: "produce" },
      { name: "Garlic", amount: "3", unit: "cloves", section: "produce" },
      { name: "Olive oil", amount: "4", unit: "tbsp", section: "pantry" },
      { name: "Balsamic glaze", amount: "2", unit: "tbsp", section: "pantry" },
    ],
    instructions: [
      { order: 1, description: "Cook rigatoni in generously salted boiling water to al dente. Reserve 1/2 cup pasta water before draining." },
      { order: 2, description: "Season chicken with salt and pepper. Sear in olive oil 5 minutes per side until cooked through. Rest and slice." },
      { order: 3, description: "In the same pan, add garlic and tomatoes. Cook until tomatoes burst and form a sauce, about 8 minutes." },
      { order: 4, description: "Toss pasta with tomato sauce, adding pasta water to loosen. Season well." },
      { order: 5, description: "Serve topped with sliced chicken, torn mozzarella, fresh basil, and a drizzle of balsamic glaze." },
    ],
  },
  {
    id: "m8",
    name: "Moroccan Chickpea Stew",
    description: "Fragrant stew of chickpeas, sweet potato, and tomatoes with warming ras el hanout, topped with herbed yoghurt.",
    category: "African",
    tags: ["vegetarian", "vegan", "high-fibre", "gluten-free"],
    prepTime: 15,
    cookTime: 35,
    servings: 3,
    calories: 390,
    healthScore: 10,
    emoji: "🥘",
    ingredients: [
      { name: "Chickpeas (canned)", amount: "800", unit: "g", section: "pantry" },
      { name: "Sweet potato", amount: "400", unit: "g", section: "produce" },
      { name: "Canned tomatoes", amount: "400", unit: "g", section: "pantry" },
      { name: "Onion", amount: "1", unit: "large", section: "produce" },
      { name: "Ras el hanout", amount: "2", unit: "tsp", section: "pantry" },
      { name: "Cinnamon stick", amount: "1", unit: "whole", section: "pantry" },
      { name: "Vegetable stock", amount: "300", unit: "ml", section: "pantry" },
      { name: "Greek yoghurt", amount: "100", unit: "g", section: "dairy" },
      { name: "Fresh coriander", amount: "1/4", unit: "cup", section: "produce" },
      { name: "Harissa paste", amount: "1", unit: "tbsp", section: "pantry" },
    ],
    instructions: [
      { order: 1, description: "Peel and cube sweet potato into 2 cm pieces." },
      { order: 2, description: "Sauté onion until golden. Add ras el hanout and cinnamon stick; stir 1 minute." },
      { order: 3, description: "Add sweet potato, chickpeas, tomatoes, and stock. Bring to a boil then simmer 25 minutes until sweet potato is tender." },
      { order: 4, description: "Stir in harissa. Taste and season with salt." },
      { order: 5, description: "Serve topped with a dollop of yoghurt mixed with chopped coriander." },
    ],
  },
  {
    id: "m9",
    name: "Greek Chicken Souvlaki Bowl",
    description: "Marinated chicken skewers over tzatziki-dressed greens with warm pita, olives, and roasted red peppers.",
    category: "Mediterranean",
    tags: ["high-protein", "gluten-free"],
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    calories: 490,
    healthScore: 8,
    emoji: "🥗",
    ingredients: [
      { name: "Chicken thighs (boneless)", amount: "400", unit: "g", section: "proteins" },
      { name: "Greek yoghurt", amount: "150", unit: "g", section: "dairy" },
      { name: "Cucumber", amount: "1/2", unit: "large", section: "produce" },
      { name: "Garlic", amount: "3", unit: "cloves", section: "produce" },
      { name: "Lemon", amount: "2", unit: "whole", section: "produce" },
      { name: "Dried oregano", amount: "2", unit: "tsp", section: "pantry" },
      { name: "Kalamata olives", amount: "60", unit: "g", section: "pantry" },
      { name: "Roasted red peppers", amount: "80", unit: "g", section: "other" },
      { name: "Mixed greens", amount: "100", unit: "g", section: "produce" },
      { name: "Pita bread", amount: "2", unit: "whole", section: "pantry" },
    ],
    instructions: [
      { order: 1, description: "Marinate chicken in lemon juice, oregano, half the garlic, salt, and pepper for at least 15 minutes." },
      { order: 2, description: "Grate cucumber, squeeze out liquid. Mix with yoghurt, remaining garlic, dill, and lemon juice to make tzatziki." },
      { order: 3, description: "Thread chicken onto skewers. Grill or pan-fry 6–8 minutes, turning until cooked through and charred at edges." },
      { order: 4, description: "Warm pita in a dry pan or oven for 2 minutes." },
      { order: 5, description: "Assemble bowls with greens, olives, peppers, chicken, and a generous spoonful of tzatziki alongside pita." },
    ],
  },
  {
    id: "m10",
    name: "Miso Glazed Tofu Bento",
    description: "Crispy miso-marinated tofu with steamed broccoli, brown rice, and a sesame-ginger dressing.",
    category: "Japanese",
    tags: ["vegetarian", "vegan", "high-protein", "dairy-free"],
    prepTime: 20,
    cookTime: 25,
    servings: 2,
    calories: 440,
    healthScore: 10,
    emoji: "🍱",
    ingredients: [
      { name: "Firm tofu", amount: "400", unit: "g", section: "proteins" },
      { name: "White miso paste", amount: "2", unit: "tbsp", section: "pantry" },
      { name: "Brown rice", amount: "1", unit: "cup", section: "pantry" },
      { name: "Broccoli", amount: "300", unit: "g", section: "produce" },
      { name: "Soy sauce", amount: "1", unit: "tbsp", section: "pantry" },
      { name: "Rice vinegar", amount: "1", unit: "tbsp", section: "pantry" },
      { name: "Fresh ginger", amount: "1", unit: "tbsp", section: "produce" },
      { name: "Sesame oil", amount: "2", unit: "tsp", section: "pantry" },
      { name: "Sesame seeds", amount: "2", unit: "tsp", section: "pantry" },
    ],
    instructions: [
      { order: 1, description: "Press tofu 15 minutes to remove excess liquid. Cut into 2 cm slabs." },
      { order: 2, description: "Cook brown rice according to package. Keep warm." },
      { order: 3, description: "Mix miso with 1 tbsp soy sauce and a tsp sesame oil. Brush over tofu slabs." },
      { order: 4, description: "Bake tofu at 200 °C (400 °F) for 25 minutes until golden and firm." },
      { order: 5, description: "Steam broccoli 4 minutes. Whisk remaining soy sauce, rice vinegar, ginger, and sesame oil for dressing. Serve everything in a bowl drizzled with dressing and sesame seeds." },
    ],
  },
  {
    id: "m11",
    name: "Spanish Chorizo Orzo",
    description: "One-pan orzo simmered in smoky tomato broth with crispy chorizo, roasted peppers, and wilted spinach.",
    category: "Spanish",
    tags: ["high-protein", "one-pan"],
    prepTime: 10,
    cookTime: 25,
    servings: 2,
    calories: 560,
    healthScore: 6,
    emoji: "🫙",
    ingredients: [
      { name: "Orzo pasta", amount: "200", unit: "g", section: "pantry" },
      { name: "Cooking chorizo", amount: "150", unit: "g", section: "proteins" },
      { name: "Baby spinach", amount: "100", unit: "g", section: "produce" },
      { name: "Canned chopped tomatoes", amount: "400", unit: "g", section: "pantry" },
      { name: "Chicken stock", amount: "500", unit: "ml", section: "pantry" },
      { name: "Roasted red peppers", amount: "100", unit: "g", section: "other" },
      { name: "Smoked paprika", amount: "1", unit: "tsp", section: "pantry" },
      { name: "Parmesan", amount: "30", unit: "g", section: "dairy" },
    ],
    instructions: [
      { order: 1, description: "Slice chorizo and fry in a large pan until crispy. Remove and set aside. Keep fat in pan." },
      { order: 2, description: "Add smoked paprika and orzo; stir in the chorizo fat 1 minute." },
      { order: 3, description: "Pour in tomatoes and stock. Stir well. Simmer uncovered 15 minutes, stirring often, until orzo is tender and sauce has thickened." },
      { order: 4, description: "Stir in roasted peppers and spinach until wilted. Return chorizo to the pan." },
      { order: 5, description: "Serve topped with grated parmesan and a crack of black pepper." },
    ],
  },
  {
    id: "m12",
    name: "Pesto Chicken & White Bean Salad",
    description: "Tender chicken slices over creamy white beans with basil pesto, sun-dried tomatoes, and rocket.",
    category: "Italian",
    tags: ["high-protein", "gluten-free", "meal-prep"],
    prepTime: 15,
    cookTime: 15,
    servings: 2,
    calories: 460,
    healthScore: 8,
    emoji: "🫘",
    ingredients: [
      { name: "Chicken breast", amount: "300", unit: "g", section: "proteins" },
      { name: "White cannellini beans (canned)", amount: "400", unit: "g", section: "pantry" },
      { name: "Rocket", amount: "60", unit: "g", section: "produce" },
      { name: "Basil pesto", amount: "3", unit: "tbsp", section: "pantry" },
      { name: "Sun-dried tomatoes", amount: "50", unit: "g", section: "pantry" },
      { name: "Lemon", amount: "1", unit: "whole", section: "produce" },
      { name: "Parmesan", amount: "20", unit: "g", section: "dairy" },
      { name: "Pine nuts", amount: "2", unit: "tbsp", section: "pantry" },
    ],
    instructions: [
      { order: 1, description: "Season chicken breasts and pan-fry in olive oil 5–6 minutes per side until golden and cooked through. Rest 5 minutes then slice." },
      { order: 2, description: "Drain and rinse white beans. Warm in a pan with a pinch of salt and lemon juice for 3 minutes." },
      { order: 3, description: "Toast pine nuts in a dry pan until golden, about 2 minutes." },
      { order: 4, description: "Toss beans and rocket with pesto. Add sun-dried tomatoes." },
      { order: 5, description: "Top with sliced chicken, shaved parmesan, toasted pine nuts, and a squeeze of lemon." },
    ],
  },
];

// Helper to get today's date and generate a 5-day plan
function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d;
}

function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function generateWeeklyPlan(weekOffset = 0): MealPlan[] {
  const today = new Date();
  const monday = getMonday(today);
  monday.setDate(monday.getDate() + weekOffset * 7);

  // Use a stable subset of meals for the demo plan
  const planMeals = ["m1", "m5", "m10", "m8", "m12"];
  const statuses: MealPlan["status"][] = [
    "completed",
    "completed",
    "completed",
    "accepted",
    "suggested",
  ];

  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return {
      date: formatDate(d),
      mealId: planMeals[i],
      status: statuses[i],
    };
  });
}

export const weeklyPlan: MealPlan[] = generateWeeklyPlan();

export const nextWeekPlan: MealPlan[] = generateWeeklyPlan(1);

export const defaultUserProfile: UserProfile = {
  favoriteMealIds: ["m1", "m5", "m8", "m10", "m4"],
  dietaryRestrictions: [],
  servings: 2,
  eatingHistory: [
    { date: "2026-02-10", mealId: "m1" },
    { date: "2026-02-11", mealId: "m5" },
    { date: "2026-02-12", mealId: "m8" },
    { date: "2026-02-13", mealId: "m10" },
    { date: "2026-02-14", mealId: "m4" },
    { date: "2026-02-17", mealId: "m2" },
    { date: "2026-02-18", mealId: "m9" },
    { date: "2026-02-19", mealId: "m1" },
    { date: "2026-02-20", mealId: "m7" },
    { date: "2026-02-21", mealId: "m6" },
    { date: "2026-02-24", mealId: "m3" },
    { date: "2026-02-25", mealId: "m5" },
    { date: "2026-02-26", mealId: "m11" },
    { date: "2026-02-27", mealId: "m12" },
    { date: "2026-02-28", mealId: "m8" },
    { date: "2026-03-03", mealId: "m10" },
    { date: "2026-03-04", mealId: "m1" },
    { date: "2026-03-05", mealId: "m4" },
  ],
};

export function getMealById(id: string): Meal | undefined {
  return meals.find((m) => m.id === id);
}

export function getMealsByIds(ids: string[]): Meal[] {
  return ids.map((id) => getMealById(id)).filter(Boolean) as Meal[];
}

// Returns meals suggested based on past history: highest health score
// that the user hasn't recently eaten, weighted by favourite tags
export function getSuggestedMeals(
  profile: UserProfile,
  count = 4
): Meal[] {
  const recentIds = profile.eatingHistory.slice(-10).map((h) => h.mealId);
  const favoriteMeals = getMealsByIds(profile.favoriteMealIds);
  const favTags = favoriteMeals.flatMap((m) => m.tags);

  return meals
    .filter((m) => !recentIds.includes(m.id))
    .map((m) => {
      const tagMatches = m.tags.filter((t) => favTags.includes(t)).length;
      const score = m.healthScore + tagMatches * 0.5;
      return { meal: m, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((s) => s.meal);
}

export type { MealPlan, UserProfile } from "./types";
