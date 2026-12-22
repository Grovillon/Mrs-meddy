import "server-only";
import { cache } from "react";
import { Phrase } from "@/components/ui/phrase";
import { browserTexts, firstTexts, type BrowserTextId, type TextId } from "@/lib/data/texts";
import { getContent } from "./read";

/* One for each page that is drawn. */
const page = cache(() => ({ toEdit: false }));

/** From here on this page's phrases are drawn so that the admin can press one and change it. */
export const drawToEdit = () => { page().toEdit = true; };

/**
 * The site's phrases, for the parts that are drawn on the server: t("why.title") goes between
 * two tags, t.plain("why.title") where only letters will do. In the browser: useTexts().
 */
export async function getTexts() {
  const { texts } = await getContent();
  const { toEdit } = page();
  const plain = (id: TextId) => texts[id] ?? firstTexts[id];
  return Object.assign((id: TextId): React.ReactNode => (toEdit ? <Phrase id={id} /> : plain(id)), {
    plain,
    /** Has it anything to say? What is left without its main phrase is left out, except where it is being written. */
    has: (id: TextId) => toEdit || Boolean(plain(id)),
  });
}

const now = <Id extends TextId>(first: Record<Id, string>, texts: Record<string, string>) =>
  Object.fromEntries(Object.entries<string>(first).map(([id, text]) => [id, texts[id] ?? text])) as Record<Id, string>;

/** What the parts that run in the browser are handed. */
export const textsForBrowser = async (): Promise<Record<BrowserTextId, string>> => now(browserTexts, (await getContent()).texts);
/** Every one of them, for the admin. */
export const allTexts = async (): Promise<Record<TextId, string>> => now(firstTexts, (await getContent()).texts);
