import { familyTrays } from "@/lib/data/family-trays";
import { meals } from "@/lib/data/meals";
import { oliveOil } from "@/lib/data/olive-oil";

/**
 * What the dish window adds to a card.
 *
 * `usual` is how the dish is normally made in Greek homes. It is NOT Mrs Meddy's
 * recipe, and the window says so. Once her recipes are signed off, fill in
 * `ingredients`, `allergens` and `portion`: the window then shows those instead
 * and stops saying that they are still to be confirmed.
 */
export interface DishDetails {
  /** What she says about it. */
  line: string;
  /** How to say the name. */
  say?: string;
  usual?: string;
  /** Confirmed facts only. */
  ingredients?: string;
  allergens?: string;
  portion?: string;
}

const usual = {
  moussaka: "Aubergine, minced lamb, onion, tomato, warm spices, hard cheese, and a béchamel of milk, butter, flour and eggs.",
  pastitsio: "Tube pasta, minced beef, onion, tomato, cinnamon, hard cheese, and a béchamel of milk, butter, flour and eggs.",
  gemista: "Tomatoes, peppers, rice, onion, mint, parsley and olive oil, with potatoes round the edge.",
  chicken: "Chicken, potatoes, lemon, oregano, garlic and olive oil.",
};

const details: Record<string, DishDetails> = {
  moussaka: { say: "moo-sah-KAHS", line: "Let it rest before you cut it. I know. Let it rest.", usual: usual.moussaka },
  pastitsio: { say: "pah-STEET-see-oh", line: "You’d call it pasta bake. I’ll let that go.", usual: usual.pastitsio },
  gemista: { say: "yeh-mee-STAH", line: "Better warm than hot. And yes, you eat the lid.", usual: usual.gemista },
  gigantes: {
    say: "YEE-gahn-des",
    line: "It means giants. You’ll see why.",
    usual: "Giant white beans, tomato, onion, garlic, dill, olive oil, and often celery.",
  },
  "chicken-lemon-oregano": { say: "koh-TOH-poo-loh leh-moh-NAH-toh", line: "The potatoes get all the lemon. Don’t leave them.", usual: usual.chicken },
  "beef-stifado": {
    say: "stee-FAH-tho",
    line: "Better the next day, if you can leave it alone.",
    usual: "Beef, small whole onions, red wine, tomato, bay, cinnamon and olive oil.",
  },
  "spinach-pie": {
    say: "spah-nah-KOH-pee-tah",
    line: "Eat it warm, eat it cold, eat it standing at the fridge.",
    usual: "Filo, spinach, feta, eggs, spring onion, dill and olive oil.",
  },
  galaktoboureko: {
    say: "gah-lahk-toh-BOO-reh-koh",
    line: "Hard to say. Easy to finish.",
    usual: "Filo, milk, semolina, eggs, butter, and a syrup made with sugar or honey.",
  },
  "avgolemono-soup": {
    say: "ahv-goh-LEH-moh-noh",
    line: "Good for a cold. Good for a Monday, too.",
    usual: "Chicken, stock, rice, eggs and lemon.",
  },
  fasolada: {
    say: "fah-soh-LAH-tha",
    line: "Have bread with it. You’ll want to wipe the bowl.",
    usual: "White beans, carrots, celery, onion, tomato and olive oil.",
  },

  "family-moussaka": { line: "Four corners. Sort it out between you.", usual: usual.moussaka },
  "family-pastitsio": { line: "Cut it into squares. Cut yours first.", usual: usual.pastitsio },
  "family-gemista": { line: "Red or green? Let them argue. There’s enough.", usual: usual.gemista },
  "family-chicken": { line: "Put it in the middle of the table and stand back.", usual: usual.chicken },

  "extra-virgin-olive-oil": { line: "Use more than you think. Then a bit more." },
};

export interface Dish extends DishDetails {
  slug: string;
  name: string;
  greekName?: string;
  description: string;
  price: number;
  color: "blue" | "pink" | "green" | "yellow";
  kind: "meal" | "tray" | "oil";
}

const all: Dish[] = [
  ...meals.map((m) => ({ ...m, kind: "meal" as const })),
  ...familyTrays.map((t) => ({ ...t, kind: "tray" as const, portion: t.serves })),
  { ...oliveOil, kind: "oil" as const },
].map((item) => ({ ...item, ...details[item.slug] }));

const bySlug = new Map(all.map((dish) => [dish.slug, dish]));
const byName = new Map(all.map((dish) => [dish.name, dish.slug]));

export const findDish = (slug: string) => bySlug.get(slug);
/** The weekly menu lists dishes by name. */
export const slugOf = (name: string) => byName.get(name);
