export type CategorySlug =
  | "vegetarian"
  | "vegan"
  | "soups"
  | "meat"
  | "family-trays"
  | "desserts"
  | "olive-oil"
  | "weekly-specials";

export interface Category {
  slug: CategorySlug;
  color: "blue" | "pink" | "green" | "yellow";
  /** It has a page of its own. */
  href?: string;
}

export interface Meal {
  slug: string;
  name: string;
  greekName?: string;
  description: string;
  price: number;
  categories: CategorySlug[];
  spotlight?: boolean;
  color: "blue" | "pink" | "green" | "yellow";
}

export interface FamilyTray {
  slug: string;
  name: string;
  description: string;
  serves: string;
  price: number;
  color: "blue" | "pink" | "green" | "yellow";
}

export type Tint = "blue" | "pink" | "green" | "yellow";

/** A dish, wherever it stands on the site: on the menu, among the trays or on the oil's own page. */
export interface Dish {
  slug: string;
  name: string;
  greekName?: string;
  description: string;
  price: number;
  color: Tint;
  /** Where it can be found. A dish may also be on the day's table and nowhere else. */
  categories: CategorySlug[];
  photo?: DishPhoto;
  /** There is a photo, but the drawing is shown. */
  drawn?: boolean;
  /** Off the site, everywhere. Nothing about it is lost. */
  hidden?: boolean;
  /** When it was added in the admin. The dishes the site started with do not have one. */
  added?: string;

  /** What she says about it. */
  line?: string;
  /** How to say the Greek name. */
  say?: string;
  /** How it is normally made in Greek homes. NOT her recipe, and the dish window says so. */
  usual?: string;
  /** Confirmed facts only. */
  ingredients?: string;
  allergens?: string;
  portion?: string;
}

/** A dish as the site shows it: the photo is only the picture, and the admin's own notes are gone. */
export type ShownDish = Omit<Dish, "photo" | "drawn" | "hidden" | "added"> & { photo?: string };

/** A photo, cut round for the plate. */
export interface DishPhoto {
  src: string;
  /** The whole of it, and how it was cut, so that it can be cut again. */
  whole: string;
  cut: PhotoCut;
}
/** The middle of the plate as a part of the photo (0 to 1), and how close: 1 is as far away as it goes. */
export interface PhotoCut {
  x: number;
  y: number;
  zoom: number;
}

export type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

/** What is on the table on one day: the dishes in the order they are shown. */
export interface DayPlan {
  dishes: string[];
  note?: string;
}

/** Where the kitchen is and when it is open. Whatever is left empty is not shown. */
export interface Place {
  phone: string;
  email: string;
  street: string;
  city: string;
  postcode: string;
  /** No times: closed that day. */
  hours: { day: Weekday; open?: string; close?: string }[];
  instagram: string;
  facebook: string;
  tiktok: string;
}

