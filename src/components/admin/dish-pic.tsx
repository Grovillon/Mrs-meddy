import { DishPicture } from "@/components/dishes/dish-art";
import { shown } from "@/lib/content/site";
import type { Dish } from "@/lib/types";

/** A dish's picture as the site has it, open. */
export function DishPic({ dish, className }: { dish: Dish; className?: string }) {
  const { slug, photo, color } = shown(dish);
  return <DishPicture slug={slug} photo={photo} color={color} open className={className} />;
}
