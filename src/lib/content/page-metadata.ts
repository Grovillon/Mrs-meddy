import "server-only";
import type { Metadata } from "next";
import type { TextId } from "@/lib/data/texts";
import { getTexts } from "./texts";

type Page = Extract<TextId, `google.${string}.text`> extends `google.${infer P}.text` ? P : never;

/** What Google and the browser's tab show for a page: its two phrases, google.<page> and google.<page>.text. */
export const metadataFor = (page: Page) => async (): Promise<Metadata> => {
  const t = await getTexts();
  return { title: t.plain(`google.${page}`), description: t.plain(`google.${page}.text`) };
};
