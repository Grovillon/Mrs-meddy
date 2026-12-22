import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(price);
}

/** Two names are too long for a narrow card or column: tell them where they may break. */
export const breakable = (name: string) =>
  name.replace("Galaktoboureko", "Galakto\u00ADboureko").replace("Avgolemono", "Avgo\u00ADlemono");

/** "One. Two?" becomes ["One.", "Two?"], so that a line can break between sentences. */
export function sentences(text: string) {
  return (text.match(/[^.?!]+[.?!]*/g) ?? [text]).map((part) => part.trim());
}
