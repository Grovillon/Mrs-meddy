import { firstDishes } from "@/lib/data/dishes";
import { firstPlace } from "@/lib/data/place";
import { firstWeek } from "@/lib/data/weekly-menu";
import type { DayPlan, Dish, Place, Weekday } from "@/lib/types";

/**
 * What the admin has changed, by name. Everything that is not in here is as the site
 * started: the dishes, the week and the place in lib/data, the phrases in lib/data/texts.
 *
 *   dish.moussaka      the whole dish, not only what is different
 *   day.Tuesday        what is on the table every Tuesday
 *   date.2026-12-22    and on that one day only
 *   text.hero.title    a phrase
 *   place              hours, address, telephone
 *   last               the last change, so that it can be taken back
 */
export type Docs = Record<string, object>;

export interface LastChange {
  /** When, as an ISO time. */
  at: string;
  /** What it was, in a few words of Greek. */
  label: string;
  /** It put things back as they were before the change it is called after. */
  back?: boolean;
  /** How everything it touched was before, and how it was left: null is "as the site started". */
  before: Record<string, object | null>;
  after: Record<string, object | null>;
}

export interface Content {
  /** All of them, the hidden ones too, in the order the site shows them. */
  dishes: Dish[];
  week: Record<Weekday, DayPlan>;
  dates: Record<string, DayPlan>;
  texts: Record<string, string>;
  place: Place;
  last?: LastChange;
}

const part = <T>(docs: Docs, kind: string) =>
  Object.fromEntries(Object.entries(docs).flatMap(([id, doc]) => (id.startsWith(`${kind}.`) ? [[id.slice(kind.length + 1), doc as T]] : []))) as Record<string, T>;

export function contentFrom(docs: Docs): Content {
  const changed = part<Dish>(docs, "dish");
  const known = new Set(firstDishes.map((dish) => dish.slug));
  const added = Object.values(changed).filter((dish) => !known.has(dish.slug));
  const texts = part<{ text: string }>(docs, "text");
  return {
    dishes: [
      ...firstDishes.map((dish) => changed[dish.slug] ?? dish),
      ...added.sort((a, b) => (a.added ?? "").localeCompare(b.added ?? "")),
    ],
    week: { ...firstWeek, ...part<DayPlan>(docs, "day") },
    dates: part<DayPlan>(docs, "date"),
    texts: Object.fromEntries(Object.entries(texts).map(([id, { text }]) => [id, text])),
    place: (docs.place as Place) ?? firstPlace,
    last: docs.last as LastChange | undefined,
  };
}
