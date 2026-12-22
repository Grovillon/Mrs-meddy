"use client";

import { useEffect } from "react";
import { useMotionValue, type MotionValue } from "framer-motion";

/**
 * Tracks how far a tall element has scrolled through the viewport, as a 0→1
 * value: 0 when its top reaches the viewport top, 1 when its bottom reaches
 * the viewport bottom. Used for scroll-pinned storytelling sections.
 * If the pinned part is lower than the window, pass it as `pinned`: it then
 * runs from the moment that part stops moving to the moment it moves on.
 *
 * Framer Motion's own useScroll(offset: ["start start", "end end"]) produces
 * a non-monotonic value in this app (rises then falls back to 0 instead of
 * clamping at 1), so progress is tracked manually here instead.
 */
export function useScrollProgress(
  ref: React.RefObject<HTMLElement | null>,
  pinned?: React.RefObject<HTMLElement | null>,
): MotionValue<number> {
  const progress = useMotionValue(0);

  useEffect(() => {
    function update() {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const held = pinned?.current?.offsetHeight ?? window.innerHeight;
      const travel = rect.height - held;
      const raw = travel <= 0 ? 0 : ((window.innerHeight - held) / 2 - rect.top) / travel;
      progress.set(Math.min(1, Math.max(0, raw)));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref, pinned, progress]);

  return progress;
}
