import type { TextId } from "@/lib/data/texts";

/* What does not change from day to day. The phrases are in lib/data/texts.ts, the address and
   the hours in lib/data/place.ts: those can also be changed in the admin. */
export const siteConfig = {
  name: "Mrs Meddy",
  tagline: "Home cooked. Made with love.",
  description:
    "Mrs Meddy brings slow-cooked, home-style Greek meals to your table: the same recipes passed down through generations, made fresh every single day.",
  url: "https://mrsmeddy.com",
  locale: "en_GB",
} as const;

export const nav = [
  { label: "nav.menu", href: "/menu" },
  { label: "nav.today", href: "/menu/today" },
  { label: "nav.trays", href: "/family-trays" },
  { label: "nav.desserts", href: "/desserts" },
  { label: "nav.oil", href: "/olive-oil" },
  { label: "nav.story", href: "/about" },
] as const satisfies NavLink[];

export const footerNav: { title: TextId; links: NavLink[] }[] = [
  {
    title: "footer.explore",
    links: nav.slice(0, 5),
  },
  {
    title: "footer.meddy",
    links: [
      { label: "nav.story", href: "/about" },
      { label: "footer.pre-order", href: "/pre-order" },
      { label: "footer.faq", href: "/faq" },
      { label: "nav.contact", href: "/contact" },
    ],
  },
];

type NavLink = { label: TextId; href: string };
