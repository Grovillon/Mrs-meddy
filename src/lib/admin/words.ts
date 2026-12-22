import type { TextId } from "@/lib/data/texts";
import type { Changes } from "./changes";
import { PAGES } from "./frame";

/** Phrases that can be left empty: what they stand in is then left out of the page. Buttons, labels and titles need theirs. */
export const mayBeEmpty = (id: string) => /\.(eyebrow|text|text\.\d|note|line)$|^said\.\d\.(name|who)$|^(why|said|faq)\.\d$|^(faq\.\d\.answer|story\.start\.\d|hungry\.\d|today\.ahead\.text)$/.test(id) && !id.startsWith("google.");

/** How long a phrase can get before the page has to make room for it: a little more than what was there to begin with. */
export const comfortable = (first: string) => Math.ceil((first.length * 1.1) / 10) * 10;

/** A phrase is one run of letters: the page itself decides where the lines break. */
export const oneLine = (text: string) => text.replace(/\s*\n\s*/g, " ").trim();

const short = (text: string, most: number) => (text.length <= most ? text : `${text.slice(0, most).replace(/[\s,.:;]+\S*$/, "")}…`);

/** What the bar says about the changes that wait, and what the last change is called afterwards. */
export function whatIsSaid({ place, ...texts }: Changes) {
  const all = Object.values(texts) as { was: { text: string }; now: { text: string } }[];
  const parts: string[] = [];
  if (all.length === 1) {
    const [{ was, now }] = all;
    parts.push(now.text ? `Νέα φράση: «${short(now.text, 60)}»` : `Έφυγε το «${short(was.text, 60)}»`);
  } else if (all.length) {
    const two = all.slice(0, 2).map(({ was, now }) => (now.text ? `«${short(now.text, 32)}»` : `έφυγε το «${short(was.text, 32)}»`)).join(", ");
    parts.push(two[0].toUpperCase() + two.slice(1) + (all.length === 2 ? "" : all.length === 3 ? " και άλλη μία φράση" : ` και άλλες ${all.length - 2} φράσεις`));
  }
  if (place) parts.push("Ώρες, διεύθυνση, τηλέφωνο");
  return parts.join(" · ");
}

type Later = { title: string; hint?: string; texts: [TextId, string][] };

/**
 * The phrases that a page does not show by itself: they come up after something has been pressed
 * or sent, or when there is nothing else to show. With each one, when that is.
 */
export const LATER: Later[] = [
  {
    title: "Το παράθυρο ενός φαγητού",
    hint: "Ανοίγει όταν κάποιος πατήσει ένα φαγητό.",
    texts: [
      ["window.made", "Πάνω από τα υλικά"],
      ["window.usual", "Πάνω από τα υλικά, όσο η συνταγή δεν είναι σίγουρη"],
      ["window.usual.note", "Κάτω από αυτά"],
      ["window.allergens", "Πάνω από τα αλλεργιογόνα"],
      ["window.allergens.none", "Όσο δεν τα έχεις γράψει"],
      ["window.portion", "Πάνω από τη μερίδα"],
      ["window.portion.none", "Όσο δεν την έχεις γράψει"],
      ["window.size", "Στο λάδι, αντί για μερίδα"],
    ],
  },
  {
    title: "Το καλάθι, όταν έχει κάτι μέσα",
    texts: [
      ["basket.remove", "Για να βγει κάτι"],
      ["basket.total", "Δίπλα στο σύνολο"],
      ["basket.next", "Το κουμπί"],
      ["basket.note", "Κάτω από το κουμπί"],
    ],
  },
  {
    title: "Αφού σταλεί μια φόρμα",
    texts: [
      ["news.done", "Πρωινό σημείωμα: το κουμπί"],
      ["news.thanks", "Πρωινό σημείωμα: από κάτω"],
      ["neighbour.wrong", "Ο νέος γείτονας: το email έχει λάθος"],
      ["neighbour.done", "Ο νέος γείτονας: η απάντησή της"],
      ["form.sent", "Contact: επικεφαλίδα"],
      ["form.sent.text", "Contact: από κάτω"],
      ["order.sending", "Pre-order: το κουμπί, όσο φεύγει"],
      ["order.received", "Pre-order: πάνω από την επικεφαλίδα"],
      ["order.thanks", "Pre-order: επικεφαλίδα"],
      ["order.collection.done", "Pre-order: αν θα το πάρουν οι ίδιοι"],
      ["order.delivery.done", "Pre-order: αν θα τους το πας"],
    ],
  },
  {
    title: "Όταν κάτι είναι άδειο",
    texts: [
      ["today.empty", "Καμία κατσαρόλα σήμερα"],
      ["week.empty", "Μια μέρα της εβδομάδας χωρίς φαγητό"],
      ["menu.empty", "Μια κατηγορία χωρίς φαγητό"],
      ["footer.closed", "Μια μέρα που είναι κλειστά"],
    ],
  },
  {
    title: "Σελίδα που δεν υπάρχει",
    hint: "Αν κάποιος γράψει λάθος διεύθυνση.",
    texts: [
      ["lost.title", "Επικεφαλίδα"],
      ["lost.text", "Κείμενο"],
      ["lost.button", "Κουμπί"],
    ],
  },
];

/** The two phrases Google shows for a page. */
export const googleOf = (path: string) => {
  const id = `google.${path === "" ? "home" : path === "menu/today" ? "today" : path}`;
  return [id, `${id}.text`] as TextId[];
};

/** Everything in the list above, and what Google shows. */
export const laterTexts = () => [...LATER.flatMap(({ texts }) => texts.map(([id]) => id)), ...PAGES.flatMap(({ path }) => googleOf(path))];
