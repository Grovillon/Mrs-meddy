"use client";

import { useEffect, useRef, useState } from "react";
import { parts } from "@/components/meddy/art";
import { MeddyRig } from "@/components/meddy/rig";
import { pointer, pointerIdle } from "@/components/meddy/pointer";
import { placeOf, prefersStill, useFrames } from "@/components/meddy/use-frames";
import { Container } from "@/components/ui/container";
import "@/components/meddy/meddy.css";
import "./neighbour.css";

const her = { __html: parts.torso + parts.bib + parts.sleeveR + parts.wave + parts.head };
const herArm = { __html: parts.armL + parts.handL };

export function Neighbour() {
  const panel = useRef<HTMLDivElement>(null);
  const scene = useRef<SVGSVGElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const rig = useRef<MeddyRig | null>(null);
  const hand = useRef<Element | null>(null);
  const hello = useRef({ left: 0, t: 0, thanks: false });
  const [state, setState] = useState<"empty" | "wrong" | "done">("empty");

  const greet = (seconds = 1.7, thanks = false) => {
    if (prefersStill()) return;
    Object.assign(hello.current, { left: seconds, thanks });
    if (thanks) rig.current?.thank();
    else rig.current?.pleased(seconds);
    wake.current();
  };

  useEffect(() => {
    const svg = scene.current;
    if (!svg) return;
    rig.current = new MeddyRig(svg);
    hand.current = svg.querySelector(".m-wave");
    if (prefersStill()) rig.current.freeze();
  }, []);

  const wake = useFrames(panel, (dt) => {
    const me = rig.current;
    if (!me || !scene.current) return;
    const box = placeOf(scene.current);
    const h = hello.current;
    h.t += dt;
    h.left = Math.max(0, h.left - dt);
    hand.current?.setAttribute("transform", `rotate(${(Math.sin(h.t * 9) * 15 * Math.min(1, h.left * 1.6)).toFixed(2)} 742 562)`);

    const typing = field.current && document.activeElement === field.current ? placeOf(field.current) : null;
    const [x, y] = typing ? [typing.left + typing.width * 0.3, typing.top] : [pointer.x, pointer.y];
    const thanking = h.thanks && h.left > 0; /* she looks at you, not at the cursor */
    if (typing || (!thanking && pointerIdle() < 2600)) me.look((x - box.left - box.width * 0.42) / Math.max(240, innerWidth * 0.28), (y - box.top - box.height * 0.42) / Math.max(220, innerHeight * 0.34));
    else me.rest();
    me.step(dt);
    return !me.settled;
  });

  /* She waves once when you get to her window. */
  useEffect(() => {
    const el = scene.current;
    if (!el) return;
    const seen = new IntersectionObserver((news) => {
      if (!news[news.length - 1].isIntersecting) return;
      greet();
      seen.disconnect();
    }, { threshold: 0.6 });
    seen.observe(el);
    return () => seen.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Not connected to a mailing list yet: nothing is sent or stored. method="dialog": see newsletter.tsx. */
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S{2,}$/.test(field.current?.value.trim() ?? "")) {
      setState("wrong");
      field.current?.focus();
      return;
    }
    setState("done");
    greet(2.4, true);
  };

  return (
    <section className="neighbour" aria-labelledby="neighbour-title">
      <Container>
        <div ref={panel} className="neighbour-panel">
          <svg
            ref={scene}
            className="meddy neighbour-window"
            viewBox="0 0 812 772"
            aria-hidden="true"
            focusable="false"
            onPointerEnter={(e) => e.pointerType === "mouse" && greet()}
            onClick={() => greet()}
          >
            <defs>
              <clipPath id="nb-room"><rect x="92" y="60" width="616" height="640" rx="10" /></clipPath>
            </defs>
            <path d="M46 40C46 24 56 14 72 14H728C744 14 754 24 754 40V712H46Z" fill="#fffdf9" />
            <g clipPath="url(#nb-room)">
              <path d="M92 60H708V700H92Z" fill="#fbf0d3" />
              <path d="M92 520H708V700H92Z" fill="#f6e4b8" />
              <g transform="translate(-22 78) scale(.755)" dangerouslySetInnerHTML={her} />
              <g className="neighbour-curtains">
                <path d="M80 44H236C236 226 196 372 116 452C146 520 158 612 156 700H80Z" fill="#dbe9ee" />
                <path d="M126 44C132 200 126 340 104 446L92 446V44ZM204 44C202 210 172 350 112 448C146 360 162 200 160 44ZM104 470C124 540 128 620 126 700H100Z" fill="#8fb4c2" fillOpacity="0.32" />
                <path d="M84 440H120C126 440 128 444 128 450V462C128 468 126 472 120 472H84Z" fill="#dd9aa3" />
                <path d="M720 44H564C564 226 604 372 684 452C654 520 642 612 644 700H720Z" fill="#dbe9ee" />
                <path d="M674 44C668 200 674 340 696 446L708 446V44ZM596 44C598 210 628 350 688 448C654 360 638 200 640 44ZM696 470C676 540 672 620 674 700H700Z" fill="#8fb4c2" fillOpacity="0.32" />
                <path d="M716 440H680C674 440 672 444 672 450V462C672 468 674 472 680 472H716Z" fill="#dd9aa3" />
              </g>
            </g>
            <path d="M92 60H708V700H92Z" fill="none" stroke="#efe6d2" strokeWidth="9" />
            <path d="M14 700H786C792 700 796 704 796 710V742C796 748 792 752 786 752H14C8 752 4 748 4 742V710C4 704 8 700 14 700Z" fill="#fffdf9" />
            <path d="M4 732H796V742C796 748 792 752 786 752H14C8 752 4 748 4 742Z" fill="#efe6d2" />
            <path d="M30 752H770V764H30Z" fill="#dd9aa3" fillOpacity="0.3" />
            <g transform="translate(-22 66) scale(.755)" dangerouslySetInnerHTML={herArm} />
            {/* basil, as on every Greek windowsill */}
            <g transform="translate(34 540) scale(.92)">
              <path d="M12 92C-26 88 -34 44 -4 32C-10 -4 38 -24 58 -2C82 -26 126 -2 116 34C146 48 134 90 98 92Z" fill="#94ac7c" />
              <path d="M58 -2C82 -26 126 -2 116 34C146 48 134 90 98 92H60C96 74 104 22 58 -2Z" fill="#677f50" fillOpacity="0.4" />
              <path d="M14 40C22 48 32 48 40 40M58 22C66 30 76 30 84 22M66 60C74 68 84 68 92 60M30 72C36 78 44 78 50 72" fill="none" stroke="#e2ead8" strokeWidth="6" />
              <path d="M6 98H106L94 182H18Z" fill="#dd9aa3" />
              <path d="M78 98H106L94 182H70Z" fill="#b26c77" fillOpacity="0.45" />
              <path d="M-4 86H116V108H-4Z" fill="#e9b4bb" />
            </g>
            {/* still unpacking the pots */}
            <g transform="translate(596 586)">
              <path d="M46 6L20 -92" stroke="#b9bdc1" strokeWidth="11" strokeLinecap="round" />
              <path d="M36 -118C24 -136 -4 -134 -12 -114C-18 -96 14 -84 36 -118Z" fill="#a9b0b5" />
              <path d="M34 22C34 -22 66 -42 104 -42C142 -42 174 -22 174 22Z" fill="#a9c8d4" />
              <path d="M132 -38C158 -30 174 -10 174 22H128C142 2 144 -20 132 -38Z" fill="#7198a8" fillOpacity="0.55" />
              <path d="M58 -8C66 -20 78 -26 90 -28" fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="7" />
              <path d="M95 -42L97 -54H111L113 -42Z" fill="#5d8696" />
              <ellipse cx="104" cy="-58" rx="18" ry="8" fill="#e9f2f5" />
              <path d="M0 12H188V116H0Z" fill="#dcb98a" />
              <path d="M130 12H188V116H130Z" fill="#c79f6c" fillOpacity="0.55" />
              <path d="M0 12L-28 46H66L96 12Z" fill="#ead0a8" />
              <path d="M188 12L212 44H124L96 12Z" fill="#d6b182" />
              <path d="M22 84H62M22 98H48" stroke="#a87440" strokeOpacity="0.55" strokeWidth="5" />
            </g>
          </svg>

          <div className="neighbour-says">
            <h2 id="neighbour-title">Who&rsquo;s the new neighbour?</h2>
            <p className="neighbour-hello">
              That&rsquo;ll be me. I&rsquo;m still unpacking the pots. Leave me your email and I&rsquo;ll knock
              when the kitchen opens.
            </p>
            {state === "done" ? (
              <p className="neighbour-done" role="status">Lovely. I&rsquo;ll knock for you.</p>
            ) : (
              <form method="dialog" onSubmit={submit} noValidate>
                <label htmlFor="neighbour-email">Your email</label>
                <div>
                  <input
                    ref={field}
                    id="neighbour-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={state === "wrong"}
                    aria-describedby="neighbour-note"
                    onChange={() => state === "wrong" && setState("empty")}
                    onFocus={() => wake.current()}
                    onInput={() => wake.current()}
                  />
                  <button type="submit">Knock for me</button>
                </div>
                <p id="neighbour-note" role={state === "wrong" ? "alert" : undefined} data-wrong={state === "wrong"}>
                  {state === "wrong"
                    ? "I can’t find you with that one. It should look like you@example.com."
                    : "One email, the day we open. That’s all."}
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
