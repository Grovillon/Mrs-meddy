import { shown } from "@/lib/content/site";
import type { DayPlan, Dish, Weekday } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { same, type Changes } from "./changes";
import { dayName } from "./greek";

const isPhoto = (dish: Dish) => Boolean(shown(dish).photo);

/** "Moussaka: τιμή £13.00": what is different about the dishes and their days, in a few words. */
export function whatIsNew(changes: Changes, nameOf: (slug: string) => string) {
  const list = Object.entries(changes).map(([id, change]) => {
    const name = id.slice(id.indexOf(".") + 1);
    if (id.startsWith("day.")) {
      const { was, now } = change as { was: DayPlan; now: DayPlan };
      const came = now.dishes.filter((slug) => !was.dishes.includes(slug)).map(nameOf);
      const gone = was.dishes.filter((slug) => !now.dishes.includes(slug)).map(nameOf);
      return `Κάθε ${dayName(name as Weekday)}: ${[came.length && `μπαίνει ${came.join(", ")}`, gone.length && `βγαίνει ${gone.join(", ")}`].filter(Boolean).join(", ") || "άλλη σειρά"}`;
    }
    const { was, now } = change as { was: Dish | null; now: Dish | null };
    if (!now) return `${was?.name}: σβήστηκε`;
    if (!was) return `Νέο: ${now.name}${now.hidden ? " (κρυφό)" : ""}`;
    if (now.hidden && !was.hidden) return `Βγήκε: ${now.name}`;
    if (was.hidden && !now.hidden) return `Ξαναμπήκε: ${now.name}`;
    const what = [
      was.name !== now.name && "όνομα",
      was.price !== now.price && `τιμή ${now.price ? formatPrice(now.price) : ""}`.trim(),
      was.description !== now.description && "δυο λόγια",
      isPhoto(was) !== isPhoto(now) ? (isPhoto(now) ? "με φωτογραφία" : "με ζωγραφιά") : !same(was.photo, now.photo) && "φωτογραφία",
      was.color !== now.color && "φόντο",
      !same(was.categories, now.categories) && "πού φαίνεται",
    ].filter(Boolean);
    return `${now.name}: ${what.join(", ") || "λεπτομέρειες"}`;
  });
  return list.join(" · ");
}

const GREEK = /[\u0370-\u03ff\u1f00-\u1fff]/;

/** What a dish still needs before visitors can see it. Empty when it has everything. */
export function whatIsMissing({ name, price, description, categories }: Partial<Dish>, days: Weekday[] = []) {
  return [
    !name?.trim() ? "το όνομα" : GREEK.test(name) && "το όνομα με αγγλικά γράμματα",
    !(price && price > 0 && price < 1000) && "η τιμή",
    !description?.trim() ? "δυο λόγια" : GREEK.test(description) && "τα δυο λόγια στα αγγλικά",
    !categories?.length && !days.length && "πού θα φαίνεται",
  ].filter((one): one is string => Boolean(one));
}

/** "orange-pie": how a new dish is called in addresses. Never the name of one that exists. */
export function slugFor(name: string, taken: string[]) {
  const plain = name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "dish";
  let slug = plain;
  for (let n = 2; slug === "new" || taken.includes(slug); n++) slug = `${plain}-${n}`;
  return slug;
}

/** "6,5" is 6.5. Nothing, if it is not a price. */
export const priceFrom = (text: string) => {
  const price = Number(text.replace(/[£\s]/g, "").replace(",", "."));
  return text.trim() && Number.isFinite(price) && price > 0 ? Math.round(price * 100) / 100 : undefined;
};

/** "Δευτέρα, Τετάρτη και Παρασκευή" */
export const listed = (names: string[]) => names.join(", ").replace(/, ([^,]*)$/, " και $1");
