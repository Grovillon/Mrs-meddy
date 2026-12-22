import "server-only";
import { createHmac, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

/*
 * One password opens the admin. It is in the settings (.env.example), never in the code, and
 * without a good one nobody gets in at all. Whoever knows it is given a cookie that says until
 * when it is good, sealed with a key made from the password: change the password, and everyone
 * who was in is out.
 */
const COOKIE = "mrs-meddy-kitchen";
const GOOD_FOR = 60 * 24 * 60 * 60; /* sixty days, in seconds */
const LEAST_LETTERS = 10;

/** The same password typed on another keyboard is still the same password. */
const plain = (password: string) => password.normalize("NFKC").trim();
const password = () => plain(process.env.ADMIN_PASSWORD ?? "");
export const hasPassword = () => password().length >= LEAST_LETTERS;

/* Slow on purpose: guessing one after the other takes too long to be worth it. */
const slowly = promisify<string, string, number, Buffer>(scrypt);
const keyFrom = (text: string) => slowly(text, "mrs-meddy-kitchen", 32);
let made: { from: string; key: Promise<Buffer> } | undefined;
const key = () => {
  const from = password();
  if (made?.from !== from) made = { from, key: keyFrom(from) };
  return made.key;
};

const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);
const seal = async (until: string) => createHmac("sha256", await key()).update(until).digest();

/** Is it the cook? Asked by every page, action and address of the admin, each for itself. */
export const loggedIn = cache(async () => {
  if (!hasPassword()) return false;
  const [until, sealed] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return Number(until) > Date.now() && same(Buffer.from(sealed ?? "", "base64url"), await seal(until));
});

/** For pages: whoever is not in is sent to the door, and comes back to `path` afterwards. */
export async function mustBeIn(path: string) {
  if (!(await loggedIn())) redirect(`/admin/login?to=${encodeURIComponent(path)}`);
}

/* Ten wrong ones from the same place, and that place waits a quarter of an hour. */
const TRIES = 10;
const WAIT = 15 * 60 * 1000;
const wrong = new Map<string, { times: number; until: number }>();

export type Knock = "in" | "wrong" | "wait" | "closed";

/** Somebody typed a password. If it is the one, they are in from here on. */
export async function knock(given: string): Promise<Knock> {
  if (!hasPassword()) return "closed";
  const head = await headers();
  const from = (head.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const before = wrong.get(from);
  const times = before && before.until > Date.now() ? before.times : 0;
  if (times >= TRIES) return "wait";

  if (!same(await keyFrom(plain(given)), await key())) {
    if (wrong.size > 5000) wrong.clear();
    wrong.set(from, { times: times + 1, until: Date.now() + WAIT });
    return "wrong";
  }
  wrong.delete(from);
  const until = String(Date.now() + GOOD_FOR * 1000);
  (await cookies()).set(COOKIE, `${until}.${(await seal(until)).toString("base64url")}`, {
    path: "/admin",
    maxAge: GOOD_FOR,
    httpOnly: true,
    sameSite: "lax",
    secure: head.get("x-forwarded-proto")?.startsWith("https") ?? false,
  });
  return "in";
}

export async function leave() {
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
}
