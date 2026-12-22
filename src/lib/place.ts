import type { Place } from "@/lib/types";

/** "14 Kitchen Lane, London N1 6AA", with whatever of it is known. */
export const address = ({ street, city, postcode }: Place) => [street, [city, postcode].filter(Boolean).join(" ")].filter(Boolean).join(", ");

/** "11:00 – 20:00", or nothing on a day the kitchen is closed. */
export const times = ({ open, close }: Place["hours"][number]) => (open && close ? `${open} – ${close}` : undefined);
