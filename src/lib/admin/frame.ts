import type { TextId } from "@/lib/data/texts";

/*
 * On "Κείμενα" the site itself is open inside the admin, in a frame. This is what the two say
 * to each other: the site which phrase was pressed and where it is, the admin what it says now.
 */

/** Where something is in the site's own window. */
export interface Box { left: number; top: number; width: number; height: number }
/** What kind of phrase it is, in Greek. */
export type What = "Επικεφαλίδα" | "Κείμενο" | "Κουμπί" | "Ετικέτα" | "Μέσα στο κουτάκι" | "Φράση";

export type FromSite =
  | { say: "ready" }
  | {
      say: "phrase";
      id: TextId;
      what: What;
      /** It is somewhere else on the page too. */
      also: boolean;
      /** It is in what stands around every page. */
      everywhere: boolean;
      /** The page it leads to, if it is a link to one. */
      to?: string;
      box: Box;
    }
  /** Things that are changed somewhere else. */
  | { say: "dish"; slug: string; box: Box }
  | { say: "place"; box: Box }
  /** What was pressed last has moved: the page was scrolled, or a phrase got longer. */
  | { say: "moved"; box: Box }
  /** Something was pressed that cannot be changed. */
  | { say: "nothing" };

export type ToSite =
  /** Everything as it is to be shown, and which of it has not gone up yet. */
  | { say: "texts"; texts: Record<TextId, string>; waiting: string[] }
  /** Nothing is being changed any more. */
  | { say: "done" };

/** The pages that can be opened in it, by their address on the site, and what they are called there. */
export const PAGES: { path: string; name: TextId | "Αρχική" }[] = [
  { path: "", name: "Αρχική" },
  { path: "menu", name: "nav.menu" },
  { path: "menu/today", name: "nav.today" },
  { path: "family-trays", name: "nav.trays" },
  { path: "desserts", name: "nav.desserts" },
  { path: "olive-oil", name: "nav.oil" },
  { path: "about", name: "nav.story" },
  { path: "faq", name: "footer.faq" },
  { path: "contact", name: "nav.contact" },
  { path: "pre-order", name: "footer.pre-order" },
];
