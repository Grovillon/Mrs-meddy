"use client";

import { useEffect, useRef } from "react";
import { INK, parts } from "@/components/meddy/art";
import { pointer, pointerIdle } from "@/components/meddy/pointer";
import { MeddyRig } from "@/components/meddy/rig";
import { aboveTheBar, placeOf, prefersStill, useFrames } from "@/components/meddy/use-frames";
import "@/components/meddy/meddy.css";

const head = { __html: parts.head };

/** The rest of her note, in her pencil. Nobody can read it yet: that is what the email is for. */
const pencil =
  "M-92 83c1.5-5.5 5-5.5 4.5-2s.5 3 2.5 2c1-6.5 4-6.5 3.5-2s.5 3.5 2 2c1.5-5 5.5-5 5-2s.5 3 3 2c3.5-6.5 6.5-13.5 3.5-13.5s-1.5 12 3.5 13.5c1.5-4.5" +
  " 5.5-4.5 4.5-1.5s.5 2.5 3 1.5c1-6 5-6 4.5-2s.5 3.5 2.5 2c1-7 4.5-7 4-2.5s.5 4 2.5 2.5c1-6 3-6 2.5-2s0 3 1.5 2M-29 83c2-5.5 5-5.5 4 1.5s-3.5 6-1.5 4.5" +
  "s3.5-5 4-6c1.5-5.5 5.5-5.5 5-2s.5 3 3 2c1.5-5.5 5.5-5.5 4.5-2s.5 3 3 2c1-6 4.5-6 4-2s.5 3.5 2.5 2c4-6 7-12 4-12s-2 10.5 4 12c1.5-6.5 5.5-6.5 5-2.5s.5" +
  " 3.5 3 2.5c1-6 4.5-6 3.5-2s.5 3 2.5 2M32 83c3-6.5 5.5-13 3-13s-1.5 12 3 13c1.5-5.5 5.5-5.5 4.5-2s.5 3 3 2c2-5.5 6-5.5 4.5 1.5s-3.5 6-1.5 4.5s3.5-5" +
  " 4.5-6c1-6.5 3.5-6.5 3-2.5s.5 3.5 2 2.5c1-6 4-6 3.5-2s.5 3 2 2c3.5-6.5 7-13 3.5-13s-2 11.5 3.5 13M-92 109c3.5-6 7-11.5 3.5-11.5s-2 10.5 3.5 11.5c1-6" +
  " 5-6 4-2s.5 3 2.5 2c1.5-6.5 5.5-6.5 4.5-2.5s.5 3.5 3 2.5c1.5-5.5 5.5-5.5 4.5-2s.5 3 3 2c1-6.5 4-6.5 3.5-2s.5 3.5 2 2c1-5.5 4.5-5.5 4-2s.5 3 2.5 2" +
  "c3.5-6.5 6.5-13 3.5-13s-2 12 3.5 13c3.5-6.5 7-13 3.5-13s-2 12 3.5 13c2-5.5 5-5.5 4 1.5s-3 6-1.5 4.5s3-5 3.5-6M-21 109c3-6 5.5-11.5 3-11.5s-1.5 10.5 3" +
  " 11.5c3.5-6 7-12 3.5-12s-2 11 3.5 12c1-5 4.5-5 4-1.5s.5 2.5 2.5 1.5c2.5-6.5 4.5-12.5 2.5-12.5s-1 11.5 2.5 12.5M14 109c1-5 5-5 4-1.5s.5 2.5 2.5 1.5c1-5" +
  " 4.5-5 4-1.5s.5 2.5 2.5 1.5c1-6 5-6 4-2s.5 3 2.5 2c3-6.5 5.5-13.5 3-13.5s-1.5 12 3 13.5c3.5-6.5 6.5-12.5 3.5-12.5s-1.5 11.5 3.5 12.5c1-4.5 4.5-4.5" +
  " 3.5-1.5s.5 2.5 2.5 1.5c1-6.5 4.5-6.5 4-2.5s.5 3.5 2.5 2.5M45 157c1.5-7 5-7 4.5-2.5s.5 4 2.5 2.5c1.5-5.5 5.5-5.5 4.5-2s.5 3 3 2c1-5 5-5 4-1.5s.5 2.5" +
  " 2.5 1.5c3.5-6 7-12 3.5-12s-2 11 3.5 12c1.5-6.5 5.5-6.5 5-2.5s.5 3.5 3 2.5M-92 202c3-6.5 5.5-12.5 3-12.5s-1.5 11.5 3 12.5c1-5.5 4.5-5.5 4-2s.5 3 2.5 2" +
  "c3.5-6 7-12 3.5-12s-2 10.5 3.5 12c2-5.5 5.5-5.5 4 1.5s-3.5 6-1.5 4.5s3.5-5 4-6c2-5.5 6-5.5 4.5 1.5s-3.5 6-1.5 4.5s3.5-5 4.5-6c1.5-4.5 5.5-4.5 5-1.5s.5" +
  " 2.5 3 1.5M-40 202c2.5-6 5-12 2.5-12s-1.5 11 2.5 12c1-6 3.5-6 3-2s.5 3 2 2c1-5 4.5-5 4-2s.5 3 2.5 2c3.5-6 6.5-12.5 3.5-12.5s-1.5 11 3.5 12.5c1-5 4.5-5" +
  " 4-1.5s.5 2.5 2.5 1.5M0 202c1.5-5.5 5-5.5 4.5-2s.5 3 2.5 2c1-6.5 4-6.5 3.5-2s.5 3.5 2 2c1.5-5 5.5-5 5-2s.5 3 3 2c3.5-6.5 6.5-13.5 3.5-13.5s-1.5 12 3.5" +
  " 13.5c1.5-4.5 5.5-4.5 4.5-1.5s.5 2.5 3 1.5c1-6 5-6 4.5-2s.5 3.5 2.5 2c1-7 4.5-7 4-2.5s.5 4 2.5 2.5c1-6 3-6 2.5-2s0 3 1.5 2M-92 228c3-6 6-12 3-12s-1.5" +
  " 11 3 12c1-5.5 4.5-5.5 4-2s.5 3 2.5 2c2-5.5 5-5.5 4 1.5s-3 6-1.5 4.5s3-5 3.5-6c1-5 5-5 4-2s.5 3 2.5 2M-57 228c2.5-6.5 5-13 2.5-13s-1.5 11.5 2.5 13" +
  "c3.5-6.5 7-13 3.5-13s-2 11.5 3.5 13c1.5-6 5.5-6 4.5-2s.5 3 3 2c3-6.5 5.5-12.5 3-12.5s-1.5 11.5 3 12.5";

/** Four fingertips over an edge, in the line and colours of her hand. */
const fingers = [[-66, 26], [-22, 40], [22, 38], [64, 20]].map(([x, y]) => `M${x} -20L${x * 0.96} ${y}`);
function Hand({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -0.27 : 0.27} .27)`} fill="none">
      <path d={fingers.join("")} stroke={INK} strokeWidth="54" />
      {fingers.map((d) => <path key={d} d={d} stroke="#fdca9f" strokeWidth="31" />)}
    </g>
  );
}

/**
 * Mrs Meddy holding the morning's note up and looking at you over the top of it.
 * With no room for the sheet she holds up the pink panel itself (newsletter.css):
 * y = 0 is the edge her chin and fingers are on, whichever of the two it is.
 */
export function MorningNote({ field, subscribed }: { field: React.RefObject<HTMLInputElement | null>; subscribed: boolean }) {
  const scene = useRef<SVGSVGElement>(null);
  const rig = useRef<MeddyRig | null>(null);
  const thanked = useRef(-1e9);

  /* She looks at your address while you write it, at you while she thanks you, otherwise at the cursor. */
  const wake = useFrames(scene, (dt) => {
    const her = rig.current;
    if (!her || !scene.current) return;
    const box = placeOf(scene.current);
    const nose = { x: box.left + box.width * 0.55, y: box.top + box.width * 0.34 };
    const writing = !subscribed && field.current && document.activeElement === field.current ? placeOf(field.current) : null;
    const thanking = performance.now() - thanked.current < 2700;
    const [x, y] = writing ? [writing.left + writing.width * 0.3, writing.top] : [pointer.x, pointer.y];
    if (writing || (!thanking && pointerIdle() < 2600)) her.look((x - nose.x) / Math.max(240, innerWidth * 0.28), (y - nose.y) / Math.max(220, innerHeight * 0.34));
    else her.rest();
    her.step(dt);
    return !her.settled;
  });

  /* When you get to her she comes up from behind the sheet and rings the moussaka. Once. */
  useEffect(() => {
    const svg = scene.current;
    if (!svg) return;
    rig.current = new MeddyRig(svg);
    if (prefersStill()) return rig.current.freeze();
    let first = true;
    const seen = new IntersectionObserver((news) => {
      if (news[news.length - 1].isIntersecting) {
        if (!first) svg.dataset.seen = "now";
        seen.disconnect();
      } else if (first) svg.dataset.seen = "soon";
      first = false;
    }, { threshold: 0.35, rootMargin: aboveTheBar() });
    seen.observe(svg);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    const input = field.current;
    const look = () => wake.current();
    input?.addEventListener("focus", look);
    input?.addEventListener("input", look);
    return () => {
      input?.removeEventListener("focus", look);
      input?.removeEventListener("input", look);
    };
  }, [field, wake]);

  useEffect(() => {
    if (!subscribed || prefersStill()) return;
    thanked.current = performance.now();
    rig.current?.thank();
    wake.current();
  }, [subscribed, wake]);

  return (
    <svg ref={scene} className="meddy note notranslate" viewBox="-150 -135 300 415" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="note-behind"><path d="M-150 -190H150V.5H-150Z" /></clipPath>
        <linearGradient id="note-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".55" stopColor="#fffdf9" />
          <stop offset="1" stopColor="#fbf5e8" />
        </linearGradient>
      </defs>
      <path className="note-sheet" d="M-114 12L128 8C131 100 134 200 137 272C64 279 -30 274 -112 278Z" fill="#b26c77" fillOpacity=".2" />
      <g clipPath="url(#note-behind)">
        <g className="note-her">
          <g transform="scale(.29) translate(-496 -514)" dangerouslySetInnerHTML={head} />
        </g>
      </g>
      <g className="note-sheet">
        <path d="M-120 0H120C121 0 122 1 122 2V198C122.5 224 125 242 120 256C94 268 46 263 0 265S-84 269 -122 265.5V2C-122 1 -121 0 -120 0Z" fill="url(#note-paper)" />
        <path d="M122 198C119 228 98 250 60 262.8C84 264 102 262.5 120 256C125 242 122.5 224 122 198Z" fill="#efe6d2" fillOpacity=".6" />
        <text className="note-title" x="-92" y="50">Good morning</text>
        <path className="note-pencil" d={pencil} />
        <path className="note-ring" pathLength={1} d="M3.8 136.5C-27.4 128 -101.5 130 -106.7 149C-110.6 167 -53.4 172 -17 168.5C22 165 41.5 155 33.7 144C25.9 133 -14.4 129 -48.2 132.5" />
        <text className="note-moussaka" x="-92" y="159">Moussaka</text>
      </g>
      <Hand x={-92} />
      <Hand x={92} flip />
    </svg>
  );
}
