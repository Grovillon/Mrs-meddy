import "server-only";
import { categories } from "@/lib/data/categories";
import { firstDishes } from "@/lib/data/dishes";
import { firstTexts } from "@/lib/data/texts";
import { WEEKDAYS, isDate } from "@/lib/days";
import type { DayPlan, Dish, DishPhoto, Place } from "@/lib/types";
import { LOOKS, type PlaceLine } from "./place";
import { mayBeEmpty } from "./words";

/** Something that would leave a hole in the site. */
export class Wrong extends Error {}

type Given = Record<string, unknown>;
function must(ok: unknown, what: string): asserts ok {
  if (!ok) throw new Wrong(what);
}

/** A piece of text, or nothing at all: an empty one is not kept. */
function words(given: Given, key: string, most: number) {
  const value = given[key] ?? "";
  must(typeof value === "string" && value.length <= most, `${key} is not a text of at most ${most} letters`);
  return value.trim() || undefined;
}
const without = <T extends object>(doc: T) => Object.fromEntries(Object.entries(doc).filter(([, value]) => value !== undefined && value !== false)) as T;

/** Photos come from where savePhoto puts them, and from nowhere else. */
const isOurs = (src: unknown) => typeof src === "string" && /^(\/photos\/[0-9a-f]{40}\.jpg|https:\/\/cdn\.sanity\.io\/images\/[\w./-]+)$/.test(src);

function photoFrom(given: unknown): DishPhoto | undefined {
  if (!given) return undefined;
  const { src, whole, cut } = given as DishPhoto;
  must(isOurs(src) && isOurs(whole), "the photo is not one of ours");
  const between = (n: unknown, least: number, most: number) => typeof n === "number" && n >= least && n <= most;
  must(cut && between(cut.x, 0, 1) && between(cut.y, 0, 1) && between(cut.zoom, 1, 8), "the photo is cut in a way that cannot be");
  return { src, whole, cut: { x: cut.x, y: cut.y, zoom: cut.zoom } };
}

function dishFrom(slug: string, given: Given): Dish {
  must(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) && slug.length <= 80 && slug !== "new" && given.slug === slug, "a dish needs a name for its address");
  /* One that nobody sees yet may still be waiting for its price and its few words. */
  const hidden = given.hidden === true;
  const name = words(given, "name", 60);
  const description = words(given, "description", 300) ?? "";
  must(name && (description || hidden), "a dish needs a name and a few words");
  const { price = 0, color } = given;
  must(typeof price === "number" && price >= 0 && price < 1000 && (price || hidden), "a dish needs a price");
  must(color === "blue" || color === "pink" || color === "green" || color === "yellow", "a dish needs a colour");
  must(Array.isArray(given.categories), "a dish needs its categories");
  const added = given.added;
  must(added === undefined || (typeof added === "string" && !Number.isNaN(Date.parse(added))), "when was it added?");
  return without({
    slug,
    name,
    greekName: words(given, "greekName", 60),
    description,
    price: Math.round(price * 100) / 100,
    color,
    categories: categories.map((category) => category.slug).filter((category) => (given.categories as unknown[]).includes(category)),
    photo: photoFrom(given.photo),
    drawn: given.drawn === true,
    hidden,
    added,
    line: words(given, "line", 300),
    say: words(given, "say", 80),
    usual: words(given, "usual", 500),
    ingredients: words(given, "ingredients", 500),
    allergens: words(given, "allergens", 300),
    portion: words(given, "portion", 80),
  });
}

function planFrom(given: Given, dishes: Set<string>): DayPlan {
  must(Array.isArray(given.dishes) && given.dishes.length <= 20, "a day needs its dishes");
  /* One that was thrown away in the meantime is left out. */
  return without({ dishes: [...new Set(given.dishes as string[])].filter((slug) => dishes.has(slug)), note: words(given, "note", 200) });
}

function placeFrom(given: Given): Place {
  const line = (key: PlaceLine) => {
    const value = words(given, key, 160) ?? "";
    must(!value || LOOKS[key].test(value), `${key} does not look right`);
    return value;
  };
  const hours = given.hours;
  must(Array.isArray(hours) && hours.length === 7, "the hours are for seven days");
  return {
    phone: line("phone"),
    email: line("email"),
    street: line("street"),
    city: line("city"),
    postcode: line("postcode"),
    hours: WEEKDAYS.map((day, i) => {
      const { open, close } = hours[i] as Place["hours"][number];
      if (!open && !close) return { day };
      const isTime = (time: unknown) => typeof time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
      must(isTime(open) && isTime(close), `${day} opens or closes at no time`);
      return { day, open, close };
    }),
    instagram: line("instagram"),
    facebook: line("facebook"),
    tiktok: line("tiktok"),
  };
}

/**
 * What came from the admin, looked through before it is kept: only what belongs there, in the
 * shape the site expects. `dishes` are the slugs of all there will be. Throws Wrong.
 */
export function checked(id: string, now: object | null, dishes: Set<string>): object | null {
  const [kind, ...rest] = id.split(".");
  const name = rest.join(".");
  const given = now as Given;
  switch (kind) {
    case "dish":
      if (now) return dishFrom(name, given);
      must(!firstDishes.some((dish) => dish.slug === name), "the first dishes can be hidden, not thrown away");
      return null;
    case "day":
      must(now && (WEEKDAYS as readonly string[]).includes(name), "there is no such day");
      return planFrom(given, dishes);
    case "date":
      must(isDate(name), "there is no such date");
      return now && planFrom(given, dishes);
    case "text": {
      must(name in firstTexts, "there is no such phrase");
      if (!now) return null;
      const text = words(given, "text", 1500) ?? "";
      must(text || mayBeEmpty(name), `${name} cannot be empty`);
      return { text };
    }
    case "place":
      must(now && !name, "a place needs to be somewhere");
      return placeFrom(given);
  }
  throw new Wrong(`what is ${id}?`);
}
