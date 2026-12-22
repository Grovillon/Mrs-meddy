"use client";

import { MotionConfig } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Answer, Changes, Problem } from "@/lib/admin/changes";
import { logout } from "@/lib/admin/door";
import { publish, takeBack } from "@/lib/admin/publish";
import { useDraft } from "@/lib/admin/use-draft";
import type { Content } from "@/lib/content/content";
import type { TextId } from "@/lib/data/texts";
import { useToday } from "@/lib/today";
import type { CategorySlug, Dish } from "@/lib/types";

interface DeskValue {
  /** What is on the site right now, the hidden dishes too. */
  content: Content;
  today: string;
  dish: (slug: string) => Dish | undefined;
  /** Every phrase of the site, as it is now. */
  texts: Record<TextId, string>;
  /** And as it was at first. */
  firstTexts: Record<TextId, string>;
  /** What a category is called on the site. */
  category: (slug: CategorySlug) => string;
  /** Puts changes on the site. Says whether they are there. */
  publish: (changes: Changes, label: string) => Promise<boolean>;
  takeBack: () => Promise<boolean>;
  busy: boolean;
  problem: React.ReactNode;
  forgetProblem: () => void;
}

const DeskContext = createContext<DeskValue | null>(null);
export function useDesk() {
  const desk = useContext(DeskContext);
  if (!desk) throw new Error("useDesk must be used within Desk");
  return desk;
}

const says: Record<Problem, string> = {
  out: "Πέρασε καιρός και η πόρτα έκλεισε.",
  changed: "Στο μεταξύ άλλαξε από άλλη συσκευή. Πάτα το ξανά για να ανέβει το δικό σου, ή «Άκυρο» για να δεις πώς είναι τώρα.",
  wrong: "Κάτι από αυτά δεν μπορεί να φανεί στο site. Δες τα ξανά.",
  key: "Δεν ανέβηκε, γιατί το Sanity δεν δέχεται το κλειδί του site. Θέλει καινούριο, που να μπορεί και να γράφει. Ό,τι έγραψες είναι ακόμα εδώ.",
  nowhere: "Δεν ανέβηκε, γιατί το site δεν έχει πού να το φυλάξει. Λείπει η σύνδεση με το Sanity από τις ρυθμίσεις του. Ό,τι έγραψες είναι ακόμα εδώ.",
  failed: "Δεν ανέβηκε. Δες αν έχεις σύνδεση και δοκίμασε ξανά. Ό,τι έγραψες είναι ακόμα εδώ.",
};

const TABS = [
  { href: "/admin", label: "Φαγητά ημέρας", draft: ["day"] },
  { href: "/admin/dishes", label: "Όλα τα φαγητά", draft: ["dishes", "new"] },
  { href: "/admin/words", label: "Κείμενα", draft: ["words"] },
];

/** Everything on the admin's screens happens inside this: it knows the site as it is now, and it is the only one that changes it. */
export function Desk({ given, builtOn, texts: first, children }: {
  given: Content;
  builtOn: string;
  /** The phrases as they were at first. The ones that have been changed are in the content. */
  texts: Record<TextId, string>;
  children: React.ReactNode;
}) {
  const [content, setContent] = useState(given);
  const [from, setFrom] = useState(given);
  const [problem, setProblem] = useState<Extract<Answer, { problem: Problem }> | null>(null);
  const [busy, setBusy] = useState(false);
  const today = useToday(builtOn);
  const path = usePathname();

  /* The server has drawn it again, with whatever has been changed from another device. */
  if (from !== given) {
    setFrom(given);
    setContent(given);
  }
  useFreshOnReturn();

  const ask = useCallback(async (question: () => Promise<Answer>) => {
    setBusy(true);
    const answer = await question().catch((): Answer => ({ problem: "failed" })); /* it did not even get there */
    if (answer.content) setContent(answer.content);
    setProblem(answer.problem ? answer : null);
    setBusy(false);
    return !answer.problem;
  }, []);

  const texts = useMemo(() => ({ ...first, ...content.texts }), [first, content.texts]);
  const value = useMemo<DeskValue>(() => ({
    content,
    today,
    dish: (slug) => content.dishes.find((dish) => dish.slug === slug),
    texts,
    firstTexts: first,
    category: (slug) => texts[`category.${slug}`],
    publish: (changes, label) => {
      const seen = problem?.present ?? {};
      return ask(() => publish(Object.fromEntries(Object.entries(changes).map(([id, change]) => [id, id in seen ? { ...change, was: seen[id] } : change])), label));
    },
    takeBack: () => ask(takeBack),
    busy,
    forgetProblem: () => setProblem(null),
    problem: problem && (
      <>
        {says[problem.problem]}
        {problem.why && ` (${problem.why})`}
        {problem.problem === "out" && <> <Link className="desk-link" href={`/admin/login?to=${encodeURIComponent(path)}`}>Μπες ξανά</Link>, ό,τι έγραψες σε περιμένει.</>}
      </>
    ),
  }), [content, today, texts, first, ask, busy, problem, path]);

  return (
    <DeskContext value={value}>
      <MotionConfig reducedMotion="user">
        <Top />
        {children}
      </MotionConfig>
    </DeskContext>
  );
}

/** Whoever comes back to a window that was left open is shown the site as it is now, not as it was. */
function useFreshOnReturn() {
  const router = useRouter();
  const seen = useRef(0);
  useEffect(() => {
    seen.current = Date.now();
    const look = () => {
      if (document.hidden || Date.now() - seen.current < 60_000) return;
      seen.current = Date.now();
      router.refresh();
    };
    document.addEventListener("visibilitychange", look);
    return () => document.removeEventListener("visibilitychange", look);
  }, [router]);
}

function Top() {
  const path = usePathname();
  const on = [...TABS].reverse().find(({ href }) => path === href || path.startsWith(`${href}/`));
  return (
    <header className="desk-top">
      <span className="desk-brand">
        <Image src="/mascot/mrs-meddy.png" alt="" width={76} height={76} />
        <span className="desk-en">Mrs Meddy</span>
        <span className="desk-h">κουζίνα</span>
      </span>
      <nav className="desk-tabs" aria-label="Κουζίνα">
        {TABS.map((tab) => <Tab key={tab.href} {...tab} on={tab === on} />)}
      </nav>
      <div className="desk-side">
        <a href="/" target="_blank">Δες το site <ArrowUpRight size={16} aria-hidden="true" /></a>
        <Leave />
      </div>
    </header>
  );
}

function Tab({ href, label, draft, on }: (typeof TABS)[number] & { on: boolean }) {
  const [one] = useDraft(draft[0]);
  const [other] = useDraft(draft[1] ?? draft[0]);
  return (
    <Link href={href} aria-current={on ? "page" : undefined} data-waiting={one || other ? "" : undefined}>
      {label}
    </Link>
  );
}

export function Leave({ end = false }: { end?: boolean }) {
  return (
    <form action={logout} className={`desk-out${end ? " desk-out--end" : ""}`}>
      <button type="submit">Έξοδος</button>
    </form>
  );
}
