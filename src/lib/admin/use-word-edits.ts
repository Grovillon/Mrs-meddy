"use client";

import { useMemo } from "react";
import { useDesk } from "@/components/admin/desk";
import type { TextId } from "@/lib/data/texts";
import type { Place } from "@/lib/types";
import { useEdits } from "./use-edits";
import { mayBeEmpty } from "./words";

/** The changes that wait on "Κείμενα": phrases, and where the kitchen is and when it is open. */
export function useWordEdits() {
  const { texts: live, content } = useDesk();
  const { changes, put, forget } = useEdits("words");

  const waiting = useMemo(() => Object.keys(changes ?? {}).flatMap((id) => (id.startsWith("text.") ? [id.slice(5) as TextId] : [])), [changes]);
  /** Every phrase as it will be once everything here has gone up. */
  const texts = useMemo(
    () => ({ ...live, ...Object.fromEntries(waiting.map((id) => [id, (changes![`text.${id}`].now as { text: string }).text])) }),
    [live, waiting, changes],
  );

  return {
    changes: changes ?? {},
    texts,
    waiting,
    /** Phrases that were left empty, and leave a hole in the page. */
    holes: waiting.filter((id) => !texts[id].trim() && !mayBeEmpty(id)),
    write: (id: TextId, text: string) => put(`text.${id}`, { text: live[id] }, () => ({ text })),
    place: (changes?.place?.now as Place | undefined) ?? content.place,
    changePlace: (patch: Partial<Place>) => put("place", content.place, (place) => ({ ...place, ...patch })),
    forget,
  };
}
