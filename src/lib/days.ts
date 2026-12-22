import type { Weekday } from "@/lib/types";

/* Dates are written 2026-12-22 everywhere: they can be compared, sorted and used as names. */

export const WEEKDAYS: readonly Weekday[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const london = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" });

/** What date it is in the kitchen, whatever the visitor's clock or the server's says. */
export const kitchenDate = () => london.format().split("/").reverse().join("-");

export const daysFrom = (date: string, days: number) => new Date(Date.parse(date) + days * 864e5).toISOString().slice(0, 10);

/** A date there is: not the 31st of February. */
export const isDate = (text: string) => /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text)) && daysFrom(text, 0) === text;

const place = (date: string) => (new Date(date).getUTCDay() + 6) % 7; /* Monday is 0 */
export const weekdayOf = (date: string) => WEEKDAYS[place(date)];

/** The seven dates, Monday to Sunday, of the week that date is in. */
export const weekOf = (date: string) => WEEKDAYS.map((_, i) => daysFrom(date, i - place(date)));
