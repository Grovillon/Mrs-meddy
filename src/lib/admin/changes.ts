import type { Content } from "@/lib/content/content";

/**
 * What is to be changed, by the names in lib/content: how it was when the change was made, so
 * that nobody else's change is written over by accident, and how it is to be. Null is "nothing
 * there": a day without a plan of its own, a dish that does not exist yet.
 */
export type Changes = Record<string, { was: object | null; now: object | null }>;

export type Problem =
  | "out" /* the password has to be given again */
  | "changed" /* somebody else, or another window, was faster */
  | "wrong" /* something in it cannot be shown on the site */
  | "key" /* Sanity does not take the site's key, or not for writing */
  | "nowhere" /* there is no Sanity, and no folder to write in either */
  | "failed"; /* it could not be kept */

/**
 * What is there afterwards, or what went wrong. If somebody else was faster it also says how the
 * things that were to be changed are now: asked a second time, the change is made over those.
 */
export type Answer =
  | { content: Content; problem?: undefined }
  | { problem: Problem; why?: string; content?: Content; present?: Record<string, object | null> };

/** Two things that say the same, whatever order they say it in. */
export const same = (a: unknown, b: unknown) => JSON.stringify(a, inOrder) === JSON.stringify(b, inOrder);
const inOrder = (_: string, value: unknown) =>
  value && typeof value === "object" && !Array.isArray(value)
    ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => (a < b ? -1 : 1)))
    : value;

/** Only what really changes. */
export const real = (changes: Changes): Changes => Object.fromEntries(Object.entries(changes).filter(([, { was, now }]) => !same(was, now)));
