import type { Place } from "@/lib/types";

/** Where the kitchen is and when it is open, until it is changed in the admin. */
export const firstPlace: Place = {
  phone: "+44 20 1234 5678",
  email: "hello@mrsmeddy.com",
  street: "14 Kitchen Lane",
  city: "London",
  postcode: "N1 6AA",
  hours: [
    { day: "Monday", open: "11:00", close: "20:00" },
    { day: "Tuesday", open: "11:00", close: "20:00" },
    { day: "Wednesday", open: "11:00", close: "20:00" },
    { day: "Thursday", open: "11:00", close: "20:00" },
    { day: "Friday", open: "11:00", close: "21:00" },
    { day: "Saturday", open: "10:00", close: "21:00" },
    { day: "Sunday", open: "10:00", close: "17:00" },
  ],
  instagram: "https://instagram.com/mrsmeddy",
  facebook: "https://facebook.com/mrsmeddy",
  tiktok: "https://tiktok.com/@mrsmeddy",
};
