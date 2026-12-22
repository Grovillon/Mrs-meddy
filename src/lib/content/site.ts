import { daysFrom, weekdayOf } from "@/lib/days";
import type { CategorySlug, DayPlan, Dish, ShownDish, Weekday } from "@/lib/types";

/* The site's side of the content. Kept apart from content.ts, so that what the site
   started with does not travel to the browser together with what it shows now. */

export interface Table {
  week: Record<Weekday, DayPlan>;
  dates: Record<string, DayPlan>;
}
/** What the pages, and the parts of them that run in the browser, are given. */
export interface SiteContent extends Table {
  dishes: ShownDish[];
}

const ADMIN_ONLY = ["photo", "drawn", "hidden", "added"];
export function shown(dish: Dish): ShownDish {
  const kept = Object.entries(dish).filter(([key, value]) => value !== undefined && !ADMIN_ONLY.includes(key));
  return { ...(Object.fromEntries(kept) as Omit<ShownDish, "photo">), ...(dish.photo && !dish.drawn && { photo: dish.photo.src }) };
}

/** Without what is hidden, and without the dates that have gone by. */
export function siteContent({ dishes, week, dates }: Table & { dishes: Dish[] }, today: string): SiteContent {
  const from = daysFrom(today, -7);
  const seen = dishes.filter((dish) => !dish.hidden);
  /* Not even their short names, which the days still remember. */
  const onlySeen = <T extends string>(plans: Record<T, DayPlan>) =>
    Object.fromEntries(Object.entries<DayPlan>(plans).map(([when, plan]) => [when, { ...plan, dishes: plan.dishes.filter((slug) => seen.some((dish) => dish.slug === slug)) }])) as Record<T, DayPlan>;
  return {
    dishes: seen.map(shown),
    week: onlySeen(week),
    dates: onlySeen(Object.fromEntries(Object.entries(dates).filter(([date]) => date >= from))),
  };
}

type Placed = { categories: CategorySlug[] };
export const under = (category: CategorySlug) => (dish: Placed) => dish.categories.includes(category);
export const isTray = under("family-trays");
export const isOil = under("olive-oil");

/** On the menu page: everything that is under one of that page's own headings. The trays and the oil have pages of their own. */
export const onMenu = (dish: Placed) => dish.categories.some((category) => category !== "family-trays" && category !== "olive-oil");

/** What is on the table on that date: that day's own plan if it has one, otherwise the usual one for the weekday. */
export const planOn = ({ week, dates }: Table, date: string) => dates[date] ?? week[weekdayOf(date)];

/** The same, with everything there is to know about each dish. */
export function tableOn(content: SiteContent, date: string) {
  const { dishes, note } = planOn(content, date);
  return { day: weekdayOf(date), note, dishes: dishes.flatMap((slug) => content.dishes.find((dish) => dish.slug === slug) ?? []) };
}
