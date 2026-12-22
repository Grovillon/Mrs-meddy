"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { onPointerMove } from "./pointer";

/** Everything keeps still, whatever the visitor's device says: for where the site is shown so that it can be changed. */
export const stillness = { forced: false };

/**
 * Runs `step(dt)` on every frame, but only while it is worth it: the element is
 * on screen, the tab is visible, the visitor has not asked for reduced motion,
 * and something happened in the last few seconds (the cursor moved, the page
 * scrolled, or `wake()` was called). After that the picture comes to rest by
 * itself, so nothing keeps moving next to text someone is trying to read. A step
 * that returns true is in the middle of something, a nod say, and gets to finish.
 */
export function useFrames(
  ref: React.RefObject<Element | null>,
  step: (dt: number) => boolean | void,
  { awakeFor = 4500 }: { awakeFor?: number } = {},
) {
  const latest = useRef(step);
  latest.current = step;
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = 0;
    let visible = false;
    let until = 0;

    const loop = (t: number) => {
      raf = 0;
      if (!visible || document.hidden || still.matches || stillness.forced) return;
      const dt = Math.max(0, Math.min(0.05, (t - last) / 1000));
      last = t;
      const busy = latest.current(dt);
      if (busy || t < until) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      const now = performance.now();
      until = now + awakeFor;
      if (!raf && visible && !still.matches && !stillness.forced) {
        last = now;
        raf = requestAnimationFrame(loop);
      }
    };
    wake.current = start;

    const seen = new IntersectionObserver(
      (news) => {
        /* Out and in again can arrive together (a phone's keyboard opening, a resize): the last word counts. */
        visible = news[news.length - 1].isIntersecting;
        if (visible) start();
      },
      { threshold: 0.04 },
    );
    seen.observe(el);
    const stopPointer = onPointerMove(start);
    window.addEventListener("scroll", start, { passive: true });
    document.addEventListener("visibilitychange", start);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      stopPointer();
      window.removeEventListener("scroll", start);
      document.removeEventListener("visibilitychange", start);
      still.removeEventListener("change", start);
    };
  }, [ref, awakeFor]);

  return wake;
}

type Place = { left: number; top: number; width: number; height: number };
const places = new WeakMap<Element, Place & { at: number }>();
const page = { y: 0, watched: false };

/**
 * Where something is on the screen. Measured twice a second and otherwise
 * worked out from how far the page has scrolled: asking the browser on every
 * frame makes it lay the whole page out again each time.
 */
export function placeOf(el: Element): Place {
  if (!page.watched) {
    page.watched = true;
    page.y = window.scrollY;
    window.addEventListener("scroll", () => { page.y = window.scrollY; }, { passive: true });
  }
  const now = performance.now();
  let known = places.get(el);
  if (!known || now - known.at > 500) {
    const { left, top, width, height } = el.getBoundingClientRect();
    known = { left, top: top + page.y, width, height, at: now };
    places.set(el, known);
  }
  return { left: known.left, top: known.top - page.y, width: known.width, height: known.height };
}

/**
 * The rootMargin for something that moves once, when you get to it. In narrower windows
 * the Order Now bar lies over the foot of the page, and what is behind it is not in view
 * yet. Never more than 12% of the height: a very low window would have nothing left.
 */
export const aboveTheBar = () =>
  `0px 0px -${window.matchMedia("(min-width: 64rem)").matches ? 0 : Math.min(80, window.innerHeight * 0.12)}px`;

const REDUCED = "(prefers-reduced-motion: reduce)";

/** Has the visitor asked their device for less motion? For effects and event handlers. */
export const prefersStill = () =>
  typeof window !== "undefined" && (stillness.forced || window.matchMedia(REDUCED).matches);

const onChange = (tell: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", tell);
  return () => query.removeEventListener("change", tell);
};

/**
 * The same question while drawing. The server cannot know the answer, so the
 * first picture is the same for everybody and the still one follows at once:
 * otherwise React finds two different pages and throws the first one away.
 */
export const useStill = () => useSyncExternalStore(onChange, prefersStill, () => false);
