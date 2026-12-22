import { planOn } from "@/lib/content/site";
import type { Content } from "@/lib/content/content";
import { weekdayOf } from "@/lib/days";
import type { DayPlan } from "@/lib/types";
import { real, same, type Changes } from "./changes";
import { dayName, dayNumber } from "./greek";

/** A day's table that has been changed and has not gone up yet. */
export interface DayDraft {
  plan: DayPlan;
  /** For that weekday from now on, not only for that date. */
  every: boolean;
  /** The day's own plan, if it had one, and the weekday's usual one, when it was first touched. */
  was: { date: DayPlan | null; week: DayPlan };
}
export type DayDrafts = Record<string, DayDraft>;

export const wasOn = (content: Content, date: string) => ({ date: content.dates[date] ?? null, week: content.week[weekdayOf(date)] });

/** What the site has for that date. A day that has gone by stands for its weekday: nothing else about it can still change. */
export const liveOn = (content: Content, date: string, today: string) => (date < today ? content.week[weekdayOf(date)] : planOn(content, date));

/**
 * A plan for one date is kept only while it differs from the weekday's usual one. One for every
 * week takes the place of the usual one, and that date has no need of its own any more.
 */
export const changesFor = (date: string, { plan, every, was }: DayDraft): Changes =>
  real(
    every
      ? { [`day.${weekdayOf(date)}`]: { was: was.week, now: plan }, [`date.${date}`]: { was: was.date, now: null } }
      : { [`date.${date}`]: { was: was.date, now: same(plan, was.week) ? null : plan } },
  );

/** "Fasolada αντί για Gigantes": what is different, in as few words as it takes. */
export function whatChanged({ plan, every, was }: DayDraft, nameOf: (slug: string) => string) {
  if (was.date && same(plan, was.week)) return "Πάλι τα συνηθισμένα";
  const before = every ? was.week : (was.date ?? was.week);
  const came = plan.dishes.filter((slug) => !before.dishes.includes(slug)).map(nameOf);
  const gone = before.dishes.filter((slug) => !plan.dishes.includes(slug)).map(nameOf);
  const parts: string[] = [];
  if (came.length && came.length === gone.length) parts.push(came.map((name, i) => `${name} αντί για ${gone[i]}`).join(", "));
  else {
    if (came.length) parts.push(`${came.length > 1 ? "Μπήκαν" : "Μπήκε"}: ${came.join(", ")}`);
    if (gone.length) parts.push(`${gone.length > 1 ? "Βγήκαν" : "Βγήκε"}: ${gone.join(", ")}`);
  }
  if (!parts.length && !same(plan.dishes, before.dishes)) parts.push("Άλλη σειρά");
  if ((plan.note ?? "") !== (before.note ?? "")) parts.push(plan.note ? "Άλλη κουβέντα" : "Χωρίς κουβέντα");
  return parts.join(" · ") || "Ίδια, για κάθε εβδομάδα";
}

/** "Τρίτη 22" or "Κάθε Τρίτη" */
export const whenIs = (date: string, { every }: Pick<DayDraft, "every">) =>
  every ? `Κάθε ${dayName(weekdayOf(date))}` : `${dayName(weekdayOf(date))} ${dayNumber(date)}`;
