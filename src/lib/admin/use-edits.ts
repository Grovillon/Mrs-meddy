"use client";

import { useCallback } from "react";
import { same, type Changes } from "./changes";
import { useDraft } from "./use-draft";

const some = (changes: Changes) => (Object.keys(changes).length ? changes : undefined);

/** The changes that wait on a screen, by the names in lib/content. What is put back as it was is not a change any more. */
export function useEdits(screen: string) {
  const [draft, keep] = useDraft<Changes>(screen);

  /* `next` is given how it is by then: a photo that took its time must not undo what was written meanwhile. */
  const put = useCallback(<T extends object>(id: string, is: T, next: (now: T) => T) =>
    keep((all) => {
      const { [id]: before = { was: is, now: is }, ...others } = all ?? {};
      const now = next(before.now as T);
      return some(same(before.was, now) ? others : { ...others, [id]: { was: before.was, now } });
    }), [keep]);

  /** Lets go of everything, or of one thing only. */
  const forget = useCallback((id?: string) => keep((all) => (id ? some(Object.fromEntries(Object.entries(all ?? {}).filter(([one]) => one !== id))) : undefined)), [keep]);

  return { changes: draft, put, forget };
}
