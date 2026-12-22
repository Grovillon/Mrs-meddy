import type { Category } from "@/lib/types";

/** Everywhere in this order. What they are called is with the rest of the phrases: category.<slug>. */
export const categories: Category[] = [
  { slug: "vegetarian", color: "green" },
  { slug: "vegan", color: "green" },
  { slug: "soups", color: "yellow" },
  { slug: "meat", color: "pink" },
  { slug: "family-trays", color: "blue", href: "/family-trays" },
  { slug: "desserts", color: "yellow", href: "/desserts" },
  { slug: "olive-oil", color: "pink", href: "/olive-oil" },
  { slug: "weekly-specials", color: "blue" },
];
