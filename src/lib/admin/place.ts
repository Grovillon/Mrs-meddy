import type { Place } from "@/lib/types";

/** What each part of it has to look like, if it is there at all. */
export const LOOKS = {
  phone: /^[+\d][\d\s()-]+$/,
  email: /^\S+@\S+\.\S+$/,
  street: /./,
  city: /./,
  postcode: /./,
  instagram: /^https:\/\/\S+$/,
  facebook: /^https:\/\/\S+$/,
  tiktok: /^https:\/\/\S+$/,
} satisfies Partial<Record<keyof Place, RegExp>>;
export type PlaceLine = keyof typeof LOOKS;

export const looksRight = (place: Place, line: PlaceLine) => !place[line] || LOOKS[line].test(place[line]);
/** A day has the two times, or none at all. */
export const isHalf = ({ open, close }: Place["hours"][number]) => Boolean(open) !== Boolean(close);

const AT = { instagram: "https://instagram.com/", facebook: "https://facebook.com/", tiktok: "https://tiktok.com/@" };
/** "@mrsmeddy" and "instagram.com/mrsmeddy" are as good as the whole address. */
export function wholeLink(line: keyof typeof AT, typed: string) {
  const text = typed.trim();
  if (!text || /^https:\/\//.test(text)) return text;
  return /^@?[\w.]+$/.test(text) && !/\.com$/.test(text) ? AT[line] + text.replace(/^@/, "") : `https://${text.replace(/^(http:)?\/*/, "")}`;
}
