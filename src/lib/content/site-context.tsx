"use client";

import { createContext, useContext, useMemo } from "react";
import type { BrowserTextId } from "@/lib/data/texts";
import type { SiteContent } from "./site";

export interface SiteValue extends SiteContent {
  texts: Record<BrowserTextId, string>;
  /** Only in the admin: how a phrase is drawn so that it can be pressed and changed. */
  drawPhrase?: (id: BrowserTextId, show?: (text: string) => React.ReactNode) => React.ReactNode;
}

export const SiteContext = createContext<SiteValue | null>(null);

/** The dishes, the week and the phrases, for the parts of the site that run in the browser. */
export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite must be used within Providers");
  return site;
}

export function useDish(slug: string | undefined) {
  const { dishes } = useSite();
  return dishes.find((dish) => dish.slug === slug);
}

/**
 * t("hero.title") goes between two tags; the second argument says how to lay it out, if it is
 * more than a run of letters. t.plain("hero.title") is for where only letters will do, and
 * t.on("form.subject.hint") goes on the element that has it in an attribute.
 */
export function useTexts() {
  const { texts, drawPhrase } = useSite();
  return useMemo(
    () =>
      Object.assign(
        (id: BrowserTextId, show?: (text: string) => React.ReactNode): React.ReactNode =>
          drawPhrase ? drawPhrase(id, show) : show ? show(texts[id]) : texts[id],
        {
          plain: (id: BrowserTextId) => texts[id],
          on: (id: BrowserTextId) => (drawPhrase ? { "data-text": id } : undefined),
          editing: Boolean(drawPhrase),
        },
      ),
    [texts, drawPhrase],
  );
}
