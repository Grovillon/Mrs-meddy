# Mrs Meddy

Home-cooked Greek food, made slowly. A Next.js 15 (App Router) marketing site
for the Mrs Meddy brand — pastel, warm, and built around Mrs Meddy herself as
a living mascot.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS v4** — pastel design tokens defined in `src/app/globals.css`
- **Framer Motion** — hero mascot animation, scroll reveals, micro-interactions
- **lucide-react** — icon set

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## The kitchen: /admin

The menu, the photos and every phrase of the site are changed at `/admin`, in
Greek, from a phone or a computer. Three screens: what is on the table each day,
all the dishes, and the words, which are pressed on the page itself.

1. Copy `.env.example` to `.env.local` and give `ADMIN_PASSWORD` at least 10
   characters. Without it nobody can get in.
2. On one computer that is all: what is changed is kept in the folder `.content`,
   which is not in git.
3. Online it needs a project at [sanity.io](https://www.sanity.io) (the free plan
   is enough): `SANITY_PROJECT_ID` and `SANITY_TOKEN` go into the hosting's
   settings, next to the password. Nothing has to be set up inside Sanity.

How it works:

- `src/lib/data` holds what the site started with. The store keeps only what was
  changed since, one document each, and `src/lib/content` puts the two together.
- Pages stay static. Publishing makes all of them again at once, and the days turn
  over by themselves.
- Phrases are written `t("hero.text")` in the components and live in
  `src/lib/data/texts.ts`. A new one there can be changed in the admin straight away.
- Changes wait in the browser until they are published. They go up all together or
  not at all, never over somebody else's, and the last one can be taken back.

## Project structure

```
src/
  app/                 routes (App Router), one folder per page
  components/
    home/              homepage section components
    layout/            header, footer, mobile order bar
    mascot/            the animated Mrs Meddy character
    menu/              menu filtering grid
    preorder/          pre-order form
    contact/           contact form + map placeholder
    faq/               FAQ accordion
    cart/              basket drawer
    ui/                shared primitives (Button, Card, Reveal, etc.)
    admin/             the kitchen's own screens
  lib/
    data/              what the site started with: dishes, week, phrases, place
    content/           what it shows now, and where that is kept (Sanity or a folder)
    admin/             the password, publishing, and what the screens need
    site-config.ts     brand-wide constants
    cart-context.tsx   client-side basket state
    types.ts           shared domain types
```

## Notes for future integration

The codebase is intentionally structured so the following can be wired in
without restructuring:

- **Stripe** — the basket (`lib/cart-context.tsx`) and pre-order form already
  compute totals; checkout currently ends at a confirmation state rather than
  payment.
- **Resend** — newsletter and contact forms are client-only today; both
  `onSubmit` handlers are the natural place to call a server action / API
  route that sends via Resend.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run lint` — ESLint
