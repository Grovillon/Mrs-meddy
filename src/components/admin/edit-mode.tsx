"use client";

import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { DishWindowContext } from "@/components/dish-window/dish-window";
import { stillness } from "@/components/meddy/use-frames";
import { Phrase } from "@/components/ui/phrase";
import { PAGES, type Box, type FromSite, type ToSite, type What } from "@/lib/admin/frame";
import { SiteContext, useSite } from "@/lib/content/site-context";
import type { TextId } from "@/lib/data/texts";
import { address, times } from "@/lib/place";
import type { Place } from "@/lib/types";
import "./edit-mode.css";

const tell = (message: FromSite) => window.parent.postMessage(message, window.location.origin);

const boxOf = (el: Element): Box => {
  const { left, top, width, height } = el.getBoundingClientRect();
  return { left, top, width, height };
};

function whatIs(el: Element): What {
  if (el.matches("input, textarea")) return "Μέσα στο κουτάκι";
  if (el.closest("h1, h2, h3, h4")) return "Επικεφαλίδα";
  if (el.closest("a, button")) return "Κουμπί";
  if (el.closest("label, dt, th")) return "Ετικέτα";
  return el.closest("p, dd, blockquote") ? "Κείμενο" : "Φράση";
}

/** These show something else when they are pressed, and that has phrases of its own. */
const SWITCHES = '[role="tab"], fieldset button';

const pageOf = (el: Element) => {
  const href = el.closest("a")?.getAttribute("href");
  return PAGES.find(({ path }) => `/${path}` === href)?.path;
};

/** The telephone, the address, the hours: they are not phrases, they have a form of their own. */
function isOfPlace(el: Element, place: Place) {
  const link = el.closest("a")?.getAttribute("href") ?? "";
  if (/^(tel|mailto):/.test(link) || (link && [place.instagram, place.facebook, place.tiktok].includes(link))) return true;
  if ([address(place), place.street, `${place.city} ${place.postcode}`].includes(el.textContent?.trim() ?? "")) return true;
  const row = el.closest("li")?.textContent ?? "";
  return place.hours.some((day) => row.startsWith(day.day) && row.length < 40 && (!day.open || row.includes(times(day)!)));
}

/**
 * Lies around a page of the site inside the admin. The page works as it always does, but a phrase
 * that is pressed is only pointed out, links lead nowhere and nothing is sent. She sits still,
 * and so does everything else: it is hard to hit a word that moves.
 */
export function EditMode({ place, children }: { place: Place; children: React.ReactNode }) {
  if (typeof window !== "undefined") stillness.forced = true; /* before anything in here asks */
  const site = useSite();
  const [now, setNow] = useState<Extract<ToSite, { say: "texts" }> | null>(null);
  const [chosen, setChosen] = useState<Element | null>(null);
  const mark = useRef<HTMLSpanElement>(null);

  const value = useMemo(
    () => ({
      ...site,
      texts: { ...site.texts, ...now?.texts },
      drawPhrase: (id: TextId, show?: (text: string) => React.ReactNode) => <Phrase id={id} show={show} />,
    }),
    [site, now],
  );

  useEffect(() => {
    const hear = ({ origin, source, data }: MessageEvent<ToSite>) => {
      if (origin !== window.location.origin || source !== window.parent) return;
      if (data.say === "texts") setNow(data);
      if (data.say === "done") setChosen(null);
    };
    window.addEventListener("message", hear);
    tell({ say: "ready" });
    return () => window.removeEventListener("message", hear);
  }, []);

  /* On a phone what is over the site goes away while a phrase is being changed: the site moves up, and what is on it must not. */
  useEffect(() => {
    const top = () => window.frameElement?.getBoundingClientRect().top ?? 0;
    let was = top();
    const hold = () => {
      const now = top();
      if (now !== was) window.scrollBy({ top: now - was, behavior: "instant" });
      was = now;
    };
    window.addEventListener("resize", hold);
    return () => window.removeEventListener("resize", hold);
  }, []);

  /* On the window and on the way down: before the page itself hears of it. */
  useEffect(() => {
    const press = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const phrase = e.target.closest<HTMLElement>("[data-text]");
      const stop = () => { e.preventDefault(); e.stopPropagation(); };
      if (phrase) {
        if (!phrase.closest(SWITCHES)) stop();
        const id = phrase.dataset.text as TextId;
        setChosen(phrase);
        tell({
          say: "phrase",
          id,
          what: whatIs(phrase),
          also: [...document.querySelectorAll(`[data-text="${id}"]`)].filter((el) => el.checkVisibility()).length > 1,
          everywhere: !phrase.closest("main"),
          to: pageOf(phrase),
          box: boxOf(phrase),
        });
      } else if (isOfPlace(e.target, place)) {
        stop();
        setChosen(e.target);
        tell({ say: "place", box: boxOf(e.target) });
      } else {
        if (e.target.closest("a")) stop();
        setChosen(null);
        tell({ say: "nothing" });
      }
    };
    const send = (e: SubmitEvent) => { e.preventDefault(); e.stopPropagation(); };
    const type = (e: KeyboardEvent) => {
      if (e.key === "Enter" && e.target instanceof HTMLElement && e.target.matches("span[data-text]")) e.target.click();
    };
    window.addEventListener("click", press, true);
    window.addEventListener("submit", send, true);
    window.addEventListener("keydown", type);
    return () => {
      window.removeEventListener("click", press, true);
      window.removeEventListener("submit", send, true);
      window.removeEventListener("keydown", type);
    };
  }, [place]);

  /* The line around what is being changed, and word of where it is, for as long as it is there. */
  useLayoutEffect(() => {
    const line = mark.current;
    if (!chosen || !line) return;
    let last = "";
    let frame = 0;
    const id = (chosen as HTMLElement).dataset.text;
    const follow = () => {
      frame = requestAnimationFrame(follow);
      /* The page may have drawn it again since. */
      const el = chosen.isConnected ? chosen : id && document.querySelector(`[data-text="${id}"]`);
      if (!el) return;
      const box = boxOf(el);
      const at = JSON.stringify(box);
      if (at === last) return;
      if (last) tell({ say: "moved", box });
      last = at;
      Object.assign(line.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px` });
    };
    follow();
    chosen.toggleAttribute("data-chosen", true);
    /* On a phone the box to write in takes half of the window: what is being changed stays in the other half. */
    const stay = () => { if (!chosen.closest("header, .fixed")) chosen.scrollIntoView({ block: "nearest", behavior: "instant" }); };
    window.addEventListener("resize", stay);
    return () => {
      cancelAnimationFrame(frame);
      chosen.toggleAttribute("data-chosen", false);
      window.removeEventListener("resize", stay);
    };
  }, [chosen]);

  const openDish = useCallback((slug: string, from?: HTMLElement | null) => {
    if (!from) return;
    const card = from.closest("article, li, tr") ?? from;
    setChosen(card);
    tell({ say: "dish", slug, box: boxOf(card) });
  }, []);

  return (
    <MotionConfig reducedMotion="always">
      <SiteContext value={value}>
        <DishWindowContext value={openDish}>
          <div className="edit-mode">{children}</div>
          {chosen && <span ref={mark} className="edit-mark" aria-hidden="true" />}
          {now && now.waiting.length > 0 && <style>{`${now.waiting.map((id) => `.edit-mode [data-text="${id}"]`).join()}{text-decoration:underline 3px var(--color-pastel-yellow-deep);text-underline-offset:.2em}`}</style>}
        </DishWindowContext>
      </SiteContext>
    </MotionConfig>
  );
}
