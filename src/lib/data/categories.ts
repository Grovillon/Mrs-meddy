import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "vegetarian",
    name: "Vegetarian",
    description: "Garden vegetables, slow-baked in olive oil",
    color: "green",
  },
  {
    slug: "vegan",
    name: "Vegan",
    description: "Plant-based, still full of grandmother's love",
    color: "green",
  },
  {
    slug: "soups",
    name: "Soups",
    description: "Simmered low and slow, all day long",
    color: "yellow",
  },
  {
    slug: "meat",
    name: "Meat",
    description: "Braised, roasted, never rushed",
    color: "pink",
  },
  {
    slug: "family-trays",
    name: "Family Trays",
    description: "One tray, the whole table fed",
    color: "blue",
    href: "/family-trays",
  },
  {
    slug: "desserts",
    name: "Desserts",
    description: "Sweet endings, made the old way",
    color: "yellow",
  },
  {
    slug: "olive-oil",
    name: "Olive Oil",
    description: "The oil we cook with, by the bottle",
    color: "pink",
    href: "/olive-oil",
  },
  {
    slug: "weekly-specials",
    name: "Weekly Specials",
    description: "What's simmering on the stove this week",
    color: "blue",
  },
];
