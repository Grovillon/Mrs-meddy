import { details } from "@/lib/data/dish-details";
import { familyTrays } from "@/lib/data/family-trays";
import { meals } from "@/lib/data/meals";
import { oliveOil } from "@/lib/data/olive-oil";
import type { Dish } from "@/lib/types";

/** Every dish the site started with. What is changed in the admin is laid over them: see lib/content. */
export const firstDishes: Dish[] = [
  ...meals.map(({ slug, name, greekName, description, price, categories, color }) => ({ slug, name, greekName, description, price, categories, color })),
  ...familyTrays.map(({ serves, ...tray }) => ({ ...tray, categories: ["family-trays" as const], portion: serves })),
  { ...oliveOil, categories: ["olive-oil" as const] },
].map((dish) => ({ ...dish, ...details[dish.slug] }));
