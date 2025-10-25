
export interface UserPreferences {
  diet: string;
  allergies: string;
  days: number;
}

export interface Meal {
  name: string;
  description: string;
}

export interface DailyPlan {
  day: string;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
}

export interface ShoppingListItem {
  item: string;
  quantity: string;
}

export interface ShoppingListCategory {
  category: string;
  items: ShoppingListItem[];
}

export interface MealPlanResponse {
  weeklyPlan: DailyPlan[];
  shoppingList: ShoppingListCategory[];
}
