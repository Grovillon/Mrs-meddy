import { findDish, slugOf } from "@/lib/data/dish-details";
import { weeklyMenu } from "@/lib/data/weekly-menu";

const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Europe/London" });

/** What day it is in the kitchen, whatever the visitor's clock or the server's says. */
export const kitchenDay = () => weekday.format();

/** What is on the table that day: its line in the weekly menu, with everything we know about each dish. */
export function tableOn(day: string) {
  const { meals, note } = weeklyMenu.find((d) => d.day === day) ?? weeklyMenu[0];
  return { day, note, dishes: meals.flatMap((name) => findDish(slugOf(name) ?? "") ?? []) };
}
