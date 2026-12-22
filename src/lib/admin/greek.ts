import { WEEKDAYS, daysFrom, weekOf, weekdayOf } from "@/lib/days";
import type { Weekday } from "@/lib/types";

/* The admin speaks Greek: how it says the days. */

const DAYS = ["Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο", "Κυριακή"];
const MONTHS = ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"];

export const dayName = (day: Weekday) => DAYS[WEEKDAYS.indexOf(day)];
export const dayShort = (day: Weekday) => dayName(day).slice(0, 3);
export const dayNumber = (date: string) => Number(date.slice(8));
const month = (date: string) => MONTHS[Number(date.slice(5, 7)) - 1];

/** "Τρίτη 22 Δεκεμβρίου" */
export const dateName = (date: string) => `${dayName(weekdayOf(date))} ${dayNumber(date)} ${month(date)}`;

/** "την Πέμπτη", "τη Δευτέρα", "το Σάββατο" */
export const theDay = (day: Weekday) => `${day === "Saturday" ? "το" : day === "Monday" ? "τη" : "την"} ${dayName(day)}`;

/** "σήμερα", "αυτή την Πέμπτη", "αυτό το Σάββατο" */
export function onlyThen(date: string, today: string) {
  const day = weekdayOf(date);
  return date === today ? "σήμερα" : `${day === "Saturday" ? "αυτό" : "αυτή"} ${theDay(day)}`;
}

/** "Αυτή η εβδομάδα", "Η επόμενη εβδομάδα", "4 – 10 Ιανουαρίου" */
export function weekName(date: string, today: string) {
  const [from, , , , , , to] = weekOf(date);
  const thisWeek = weekOf(today)[0];
  if (from === thisWeek) return "Αυτή η εβδομάδα";
  if (from === daysFrom(thisWeek, 7)) return "Η επόμενη εβδομάδα";
  return `${dayNumber(from)}${month(from) === month(to) ? "" : ` ${month(from)}`} – ${dayNumber(to)} ${month(to)}`;
}

/** "Μία αλλαγή δεν έχει ανέβει ακόμα" */
export const notYet = (count: number) => (count === 1 ? "Μία αλλαγή δεν έχει ανέβει ακόμα" : `${count} αλλαγές δεν έχουν ανέβει ακόμα`);

/** Letters without their accents, so that whoever types "γιγαντες" finds the Γίγαντες. */
export const loose = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/ς/g, "σ");
