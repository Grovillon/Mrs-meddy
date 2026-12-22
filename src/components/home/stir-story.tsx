"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Meddy } from "@/components/meddy/meddy";
import { MeddyRig } from "@/components/meddy/rig";
import { useFrames, useStill } from "@/components/meddy/use-frames";
import { Container } from "@/components/ui/container";
import { useScrollProgress } from "@/lib/use-scroll-progress";

const LINE_1 = "Round and round the whisk goes.";
const LINE_2 = "The same way it always has.";
const LINE_3 = "No shortcuts. No rushing. Just time.";

/** How many times the whisk goes round the bowl from the top of the section to the bottom. */
const TURNS = 8;

/** Your scrolling turns the whisk: her hand and sleeve go with it, and so does the batter. */
function Stirring({ progress }: { progress?: MotionValue<number> }) {
  const badge = useRef<HTMLDivElement>(null);
  const cook = useRef<SVGSVGElement>(null);
  const rig = useRef<MeddyRig | null>(null);
  const turned = useRef(-1e9);

  useEffect(() => {
    if (!cook.current) return;
    const her = new MeddyRig(cook.current);
    her.reach = 80;
    her.want.tx = her.now.tx = -58;
    her.want.ty = her.now.ty = 8;
    her.drivenPhase = her.phase;
    her.draw();
    rig.current = her;
  }, []);

  useFrames(badge, (dt) => {
    const her = rig.current;
    if (!her || !progress) return;
    const to = Math.PI / 2 + progress.get() * TURNS * Math.PI * 2;
    if (Math.abs(to - her.phase) > 0.05) turned.current = performance.now();
    her.drivenPhase = to;
    /* She keeps an eye on the whisk while it goes round, and smiles when it stops. */
    if (performance.now() - turned.current < 450) her.look(Math.cos(her.phase) * 0.4 - 0.1, 0.7);
    else her.rest();
    her.step(dt);
  }, { awakeFor: 1600 });

  return (
    <div
      ref={badge}
      role="img"
      aria-label="Mrs Meddy stirring a big bowl"
      className="relative w-[min(88vw,60svh,36rem)] overflow-hidden rounded-full bg-pastel-yellow soft-shadow-lg"
    >
      <div className="absolute inset-x-0 bottom-0 h-[10%] bg-cream" />
      <Meddy ref={cook} pose="mixing" id="stir-cook" className="relative" />
    </div>
  );
}

export function StirStory() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStill();

  const stage = useRef<HTMLDivElement>(null);
  const scrollYProgress = useScrollProgress(ref, stage);

  const line1Opacity = useTransform(scrollYProgress, [0, 0.06, 0.24, 0.3], [0, 1, 1, 0]);
  const line2Opacity = useTransform(scrollYProgress, [0.32, 0.38, 0.56, 0.62], [0, 1, 1, 0]);
  const line3Opacity = useTransform(scrollYProgress, [0.64, 0.7], [0, 1]);

  if (still) {
    return (
      <section className="bg-pastel-blue/30 py-24">
        <Container className="flex flex-col items-center gap-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-pastel-blue-deep">
            Same recipe, every time
          </span>
          <Stirring />
          <div className="flex max-w-lg flex-col gap-2">
            <p className="font-display text-2xl text-ink sm:text-3xl">{LINE_1}</p>
            <p className="font-display text-2xl text-ink sm:text-3xl">{LINE_2}</p>
            <p className="font-display text-2xl text-ink sm:text-3xl">{LINE_3}</p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className="relative h-[calc(min(100svh,52rem)+min(160vh,90rem))] bg-pastel-blue/30"
      aria-label="Mrs Meddy stirring the same way, every day"
    >
      {/* In a tall window she stays in the middle, without a screenful of nothing around her. */}
      <div
        ref={stage}
        className="sticky top-[max(0px,calc((100svh-52rem)/2))] flex h-[min(100svh,52rem)] flex-col items-center justify-center overflow-hidden pt-20"
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-1/4 -m-20 h-112 w-112 bg-radial-[closest-side] from-pastel-pink/60 to-transparent" />
          <div className="absolute right-1/4 bottom-1/4 -m-20 h-112 w-112 bg-radial-[closest-side] from-pastel-yellow/35 to-transparent" />
        </div>

        <Container className="flex flex-col items-center gap-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-pastel-blue-deep">
            Same recipe, every time
          </span>

          <Stirring progress={scrollYProgress} />

          <div className="relative h-16 w-full max-w-lg">
            <motion.p
              style={{ opacity: line1Opacity }}
              className="absolute inset-x-0 text-balance font-display text-2xl text-ink sm:text-3xl"
            >
              {LINE_1}
            </motion.p>
            <motion.p
              style={{ opacity: line2Opacity }}
              className="absolute inset-x-0 text-balance font-display text-2xl text-ink sm:text-3xl"
            >
              {LINE_2}
            </motion.p>
            <motion.p
              style={{ opacity: line3Opacity }}
              className="absolute inset-x-0 text-balance font-display text-2xl text-ink sm:text-3xl"
            >
              {LINE_3}
            </motion.p>
          </div>
        </Container>
      </div>
    </section>
  );
}
