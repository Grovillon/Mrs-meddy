"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BigTray, PIECES } from "@/components/dishes/big-tray";
import { Meddy } from "@/components/meddy/meddy";
import { MeddyRig } from "@/components/meddy/rig";
import { pointer, pointerIdle } from "@/components/meddy/pointer";
import { aboveTheBar, placeOf, prefersStill, useFrames } from "@/components/meddy/use-frames";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { sentences } from "@/lib/utils";
import "./how-hungry.css";

/** What she says to each amount, from one piece to the whole tray. */
const lines = [
  "One piece. Sit down for it, at least.",
  "Two. One for now, one for the fridge.",
  "Half the tray. Now we’re talking.",
  "Four. You’ll tell people they were for sharing.",
  "You’ve left one piece. How very British.",
  "The whole tray. I’ll get the door.",
];

const PER_PIECE = 20;
const STEPS = PER_PIECE * (PIECES - 1); /* twenty to a piece, so her face slides instead of jumping */
const START = 20;
const piecesAt = (value: number) => 1 + Math.round((value / STEPS) * (PIECES - 1));

export function HowHungry() {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const face = useRef<SVGSVGElement>(null);
  const rig = useRef<MeddyRig | null>(null);
  const [taken, setTaken] = useState(piecesAt(START));
  const pull = useRef({ x: START / STEPS, lean: 0, at: -1e9 });

  const move = useCallback((value: number) => {
    if (range.current) range.current.value = String(value);
    rail.current?.style.setProperty("--h", String(value / STEPS));
    setTaken(piecesAt(value));
  }, []);

  useEffect(() => {
    if (face.current) rig.current = new MeddyRig(face.current);
    if (prefersStill()) rig.current?.freeze();
  }, []);

  /* The first time you reach it, she runs along the bar once to show what it does. */
  useEffect(() => {
    /* The bar, not the section: a thumb that is only scrolling lands on the section, and a low window never shows enough of it. */
    const el = rail.current;
    if (!el || prefersStill() || el.getBoundingClientRect().top < innerHeight) return; /* here already, after a reload: she stays put */
    let raf = 0;
    let touched = false;
    move(0); /* she waits at the near end until you get here */
    const stop = () => { touched = true; cancelAnimationFrame(raf); };
    el.addEventListener("pointerdown", stop);
    el.addEventListener("keydown", stop);
    const seen = new IntersectionObserver((news) => {
      if (!news[news.length - 1].isIntersecting) return;
      seen.disconnect();
      const from = performance.now() + 250;
      const run = (t: number) => {
        if (touched) return;
        const p = Math.max(0, Math.min(1, (t - from) / 1500));
        move((1 - Math.pow(1 - p, 3)) * START);
        if (p < 1) raf = requestAnimationFrame(run);
      };
      raf = requestAnimationFrame(run);
    }, { threshold: 0.55, rootMargin: aboveTheBar() });
    seen.observe(el);
    return () => {
      seen.disconnect();
      stop();
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("keydown", stop);
    };
  }, [move]);

  const wake = useFrames(section, (dt) => {
    const her = rig.current;
    if (!her || !face.current || !rail.current) return;
    const box = placeOf(face.current);
    const p = pull.current;
    const now = Number(range.current?.value ?? START) / STEPS;
    const speed = (now - p.x) / Math.max(dt, 0.008);
    p.x = now;
    p.lean += (Math.max(-1, Math.min(1, speed * 0.9)) - p.lean) * (1 - Math.exp(-10 * dt));
    if (Math.abs(speed) > 0.02) p.at = performance.now();
    rail.current.style.setProperty("--lean", p.lean.toFixed(3));

    if (performance.now() - p.at < 1400) her.look(-0.15, -0.95); /* up, at what she has just helped you to */
    else if (pointerIdle() < 2600) her.look((pointer.x - box.left - box.width / 2) / Math.max(240, innerWidth * 0.28), (pointer.y - box.top - box.height / 2) / Math.max(220, innerHeight * 0.34));
    else her.rest();
    her.step(dt);
  });

  useEffect(() => {
    const her = rig.current;
    if (!her || prefersStill()) return;
    her.want.blush = taken >= PIECES ? 1 : 0;
    wake.current();
    if (taken < PIECES) return;
    /* The whole tray! She opens her eyes at it before she smiles, unless you have thought better of it. */
    let whole = true;
    her.openEyes(0.9, () => whole && her.pleased(1.4));
    return () => { whole = false; };
  }, [taken, wake]);

  const line = lines[taken - 1];
  const tray = taken >= PIECES / 2;

  return (
    <section ref={section} className="hungry" aria-labelledby="hungry-title">
      <Container className="flex flex-col items-center text-center">
        <h2 id="hungry-title">How hungry are you?</h2>
        <p className="hungry-sub">One portion or the whole tray?</p>
        <BigTray taken={taken} className="hungry-tray" />
        <div ref={rail} className="hungry-rail" style={{ "--h": START / STEPS } as React.CSSProperties}>
          <span className="hungry-end">Peckish</span>
          <div className="hungry-track">
            <input
              ref={range}
              type="range"
              min={0}
              max={STEPS}
              step={1}
              defaultValue={START}
              aria-labelledby="hungry-title"
              aria-valuetext={line}
              onInput={(e) => { move(Number(e.currentTarget.value)); wake.current(); }}
              onKeyDown={(e) => {
                const by = { ArrowRight: PER_PIECE, ArrowUp: PER_PIECE, ArrowLeft: -PER_PIECE, ArrowDown: -PER_PIECE }[e.key];
                if (!by) return;
                e.preventDefault();
                move(Math.max(0, Math.min(STEPS, Math.round((Number(e.currentTarget.value) + by) / PER_PIECE) * PER_PIECE)));
              }}
            />
            <Meddy ref={face} pose="face" className="hungry-face" />
          </div>
          <span className="hungry-end">Starving</span>
        </div>
        <p className="hungry-line">
          {sentences(line).map((part) => <span key={part}>{part} </span>)}
        </p>
        <Button href={tray ? "/family-trays" : "/menu"} size="lg" className="min-w-60">
          {tray ? "See the family trays" : "See the menu"}
        </Button>
      </Container>
    </section>
  );
}
