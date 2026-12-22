"use client";

import { useSite } from "@/lib/content/site-context";
import type { BrowserTextId, TextId } from "@/lib/data/texts";

/** A phrase as the admin sees it: it can be pressed, and it changes while it is being written. */
export function Phrase({ id, show }: { id: TextId; show?: (text: string) => React.ReactNode }) {
  const text = useSite().texts[id as BrowserTextId]; /* in the admin all of them are there */
  return <span data-text={id} role="button" tabIndex={0}>{text && show ? show(text) : text}</span>;
}
