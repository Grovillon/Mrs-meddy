import type { DayPlan, Weekday } from "@/lib/types";

/** What is on the table each day, by the dish's slug, until it is changed in the admin. */
export const firstWeek: Record<Weekday, DayPlan> = {
  Monday: {
    dishes: ["moussaka", "fasolada", "spinach-pie"],
    note: "The week starts the way it should, with a tray in the oven.",
  },
  Tuesday: {
    dishes: ["chicken-lemon-oregano", "gigantes", "galaktoboureko"],
  },
  Wednesday: {
    dishes: ["pastitsio", "avgolemono-soup", "spinach-pie"],
  },
  Thursday: {
    dishes: ["beef-stifado", "gemista", "galaktoboureko"],
    note: "Slow-braised beef, exactly the way it should take all day.",
  },
  Friday: {
    dishes: ["gemista", "fasolada", "spinach-pie"],
  },
  Saturday: {
    dishes: ["moussaka", "beef-stifado", "galaktoboureko"],
    note: "Our busiest table day. The whole family menu, out in full.",
  },
  Sunday: {
    dishes: ["family-chicken", "gigantes", "galaktoboureko"],
    note: "Sunday lunch. The one meal nobody misses.",
  },
};
