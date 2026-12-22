"use client";

import { useEffect, useRef, useState } from "react";
import { useDishWindow } from "@/components/dish-window/dish-window";
import { OilBottle } from "@/components/dishes/oil-bottle";
import { INK, parts } from "@/components/meddy/art";
import { pointer, pointerIdle } from "@/components/meddy/pointer";
import { aboveTheBar, placeOf, prefersStill, useFrames } from "@/components/meddy/use-frames";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { isOil } from "@/lib/content/site";
import { useSite, useTexts } from "@/lib/content/site-context";
import "@/components/meddy/meddy.css";
import "./olive-oil.css";

/* The same sleeve and hand as in the hero, turned round the bottle. */
const hand = { __html: parts.handL };

export function OliveOil() {
  const t = useTexts();
  const oil = useSite().dishes.find(isOil);
  const openDish = useDishWindow();
  const section = useRef<HTMLElement>(null);
  const arm = useRef<HTMLDivElement>(null);
  const lean = useRef(0);
  const [here, setHere] = useState(false);

  useEffect(() => {
    const el = arm.current; /* not the section: in a low window too little of it is ever in view */
    if (!el) return;
    if (prefersStill()) return setHere(true);
    const seen = new IntersectionObserver((news) => {
      if (!news[news.length - 1].isIntersecting) return;
      setHere(true);
      seen.disconnect();
    }, { threshold: 0.4, rootMargin: aboveTheBar() });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  /* She holds it out to you: the bottle dips towards the cursor. */
  useFrames(section, (dt) => {
    if (!arm.current) return;
    const box = placeOf(arm.current);
    const to = pointerIdle() < 2600 ? Math.max(-1, Math.min(1, (pointer.y - box.top - box.height / 2) / (innerHeight * 0.45))) : 0;
    lean.current += (to - lean.current) * (1 - Math.exp(-5 * dt));
    arm.current.style.setProperty("--lean", lean.current.toFixed(3));
  });

  return (
    <section ref={section} className="oil" data-here={here} aria-labelledby="oil-title">
      <Container>
        <div className="oil-says">
          <h2 id="oil-title"><span>{t("oil.title.1")}</span> <span>{t("oil.title.2")}</span></h2>
          <p>
            <span>{t("oil.text.1")}</span>{" "}
            <span>{t("oil.text.2")}</span>
          </p>
          <Button href="/olive-oil" size="lg">{t("oil.button")}</Button>
        </div>
      </Container>

      <div ref={arm} className="oil-arm">
        <button type="button" disabled={!oil} aria-haspopup="dialog" aria-label={oil?.name} onClick={(e) => oil && openDish(oil.slug, e.currentTarget)}>
          <svg className="meddy" viewBox="0 0 760 470" aria-hidden="true" focusable="false">
            <path d="M250 214C400 196 560 170 790 128L790 356C600 378 430 372 262 344C246 304 240 258 250 214Z" fill="#fb7aa1" stroke={INK} strokeWidth="14" />
            <path d="M560 196C590 206 606 222 616 244M600 330C616 318 626 304 630 288" fill="none" stroke={INK} strokeWidth="9" />
            <g transform="translate(40 14) rotate(-5 90 220)"><OilBottle id="lend" /></g>
            <g transform="translate(792 -726) scale(-1.24 1.24)" dangerouslySetInnerHTML={hand} />
          </svg>
        </button>
      </div>
    </section>
  );
}
