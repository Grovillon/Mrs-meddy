"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { contentFrom, type Content, type Docs, type LastChange } from "@/lib/content/content";
import { SanityError } from "@/lib/content/sanity-store";
import { store } from "@/lib/content/store";
import { firstTexts, type TextId } from "@/lib/data/texts";
import { daysFrom, kitchenDate } from "@/lib/days";
import type { Weekday } from "@/lib/types";
import { same, type Answer, type Changes } from "./changes";
import { checked, Wrong } from "./check";
import { loggedIn } from "./session";

/** Somebody else was faster. */
class Changed extends Error {
  constructor(readonly present: Record<string, object | null>) {
    super("it has been changed in the meantime");
  }
}

/** What the site has under that name right now, changed or as it started. */
function present({ dishes, week, dates, texts, place }: Content, id: string): object | null {
  const name = id.slice(id.indexOf(".") + 1);
  switch (id.split(".")[0]) {
    case "dish": return dishes.find((dish) => dish.slug === name) ?? null;
    case "day": return week[name as Weekday] ?? null;
    case "date": return dates[name] ?? null;
    case "text": return { text: texts[name] ?? firstTexts[name as TextId] };
    case "place": return place;
  }
  return null;
}

/** Puts the changes on the site: all of them, or none if there is anything wrong with one. */
export async function publish(changes: Changes, label: string): Promise<Answer> {
  return write((docs) => {
    const content = contentFrom(docs);
    const ids = Object.keys(changes);
    if (ids.length === 0 || ids.length > 300) throw new Wrong("nothing to do, or far too much");
    const dishes = new Set([...content.dishes.map((dish) => dish.slug), ...ids.filter((id) => id.startsWith("dish.") && changes[id].now).map((id) => id.slice(5))]);
    const next: LastChange = { at: new Date().toISOString(), label: String(label).slice(0, 300), before: {}, after: {} };
    if (ids.some((id) => !same(present(content, id), changes[id].was))) throw new Changed(Object.fromEntries(ids.map((id) => [id, present(content, id)])));
    for (const id of ids) {
      const { now } = changes[id];
      next.before[id] = docs[id] ?? null;
      next.after[id] = checked(id, now, dishes);
    }
    /* A plan for one day only has nothing left to say two weeks later. */
    const over = Object.keys(docs).filter((id) => id.startsWith("date.") && id.slice(5) < daysFrom(kitchenDate(), -14));
    return { ...Object.fromEntries(over.map((id) => [id, null])), ...next.after, last: next };
  });
}

/** Puts everything the last change touched back as it was. Doing it twice brings the change back. */
export async function takeBack(): Promise<Answer> {
  return write((docs) => {
    const last = docs.last as LastChange | undefined;
    if (!last) throw new Changed({});
    return { ...last.before, last: { at: new Date().toISOString(), label: last.label, back: !last.back, before: last.after, after: last.before } };
  });
}

async function write(decide: (docs: Docs) => Record<string, object | null>): Promise<Answer> {
  if (!(await loggedIn())) return { problem: "out" };
  const latest = async () => contentFrom(await store.read(true));
  try {
    await store.write(decide);
    revalidateTag("content");
    revalidatePath("/", "layout");
    return { content: await latest() };
  } catch (error) {
    if (error instanceof Changed) return { problem: "changed", present: error.present, content: await latest().catch(() => undefined) };
    console.error("The admin could not change the site:", error);
    if (error instanceof Wrong) return { problem: "wrong", why: error.message };
    if (!(error instanceof SanityError)) return { problem: ["EROFS", "ENOENT", "EACCES"].includes((error as NodeJS.ErrnoException).code ?? "") ? "nowhere" : "failed" };
    return { problem: error.status === 401 || error.status === 403 ? "key" : "failed", why: `Sanity ${error.status}` };
  }
}
