"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useDishWindow } from "@/components/dish-window/dish-window";
import { DishArt } from "@/components/dishes/dish-art";
import { Meddy } from "@/components/meddy/meddy";
import { MeddyRig } from "@/components/meddy/rig";
import { onPointerMove, pointer, pointerIdle } from "@/components/meddy/pointer";
import { placeOf, prefersStill, useFrames } from "@/components/meddy/use-frames";
import { Button } from "@/components/ui/button";
import "./hero.css";

/** What is on the worktop, left to right, and what she tells you about it. */
const dishes = [
  {
    slug: "beef-stifado",
    place: "stifado",
    name: "Stifado",
    line: "Beef stewed in red wine, with nearly as many little onions as meat.",
  },
  {
    slug: "gemista",
    place: "gemista",
    name: "Gemista",
    line: "Tomatoes and peppers full of herby rice. No meat, and nobody ever asks where it went.",
  },
  {
    slug: "moussaka",
    place: "moussaka",
    name: "Moussaka",
    line: "Aubergine, minced lamb and a good thick béchamel. Everybody wants the corner.",
  },
] as const;

type Slug = (typeof dishes)[number]["slug"];
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function Hero() {
  const openDish = useDishWindow();
  const scene = useRef<HTMLElement>(null);
  const cook = useRef<SVGSVGElement>(null);
  const rig = useRef<MeddyRig | null>(null);
  const plates = useRef(new Map<Slug, HTMLButtonElement>());
  const [open, setOpen] = useState<Slug | null>(null);
  const [peek, setPeek] = useState(false);
  const openRef = useRef<Slug | null>(null);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const telling = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((slug: Slug | null) => {
    clearTimeout(closing.current);
    if (openRef.current === slug) return;
    openRef.current = slug;
    setOpen(slug);
    if (slug && !prefersStill()) rig.current?.openEyes(); /* to see which one it is */
  }, []);
  const hideSoon = useCallback(() => {
    clearTimeout(closing.current);
    closing.current = setTimeout(() => show(null), 380);
  }, [show]);

  /* With a mouse the lid is already up when you click. A finger gets to see it lift first. */
  const touch = useRef(false);
  const choose = (slug: Slug, from: HTMLElement, wait: boolean) => {
    show(slug);
    clearTimeout(telling.current);
    if (!wait || prefersStill()) return openDish(slug, from);
    const at = scrollY;
    telling.current = setTimeout(() => Math.abs(scrollY - at) < 40 && openDish(slug, from), 950);
  };

  useEffect(() => {
    if (cook.current) rig.current = new MeddyRig(cook.current);
    if (prefersStill()) {
      rig.current?.freeze();
      return;
    }
    /* What moves by itself, once: she opens her eyes and sees you, then the pot simmers and she looks round at it. */
    const seesYou = setTimeout(() => rig.current?.openEyes(2.2), 500);
    const lift = setTimeout(() => !openRef.current && setPeek(true), 1500);
    const drop = setTimeout(() => setPeek(false), 2900);
    return () => [seesYou, lift, drop, closing.current, telling.current].forEach(clearTimeout);
  }, []);

  /* She looks at whatever is open; otherwise at the cursor; otherwise back to her bowl. */
  const wake = useFrames(scene, (dt) => {
    const her = rig.current;
    if (!her || !cook.current) return;
    const box = placeOf(cook.current);
    const unit = box.width / 650;
    const nose = { x: box.left + 310 * unit, y: box.top + 310 * unit };
    const bowl = { x: box.left + 385 * unit, y: box.top + 598 * unit };
    const looksAt = openRef.current ?? (peek ? "beef-stifado" : null);
    const plate = looksAt && plates.current.get(looksAt);
    const dish = plate && placeOf(plate);
    const watching = pointerIdle() < 2600;

    if (dish) her.look((dish.left + dish.width / 2 - nose.x) / (420 * unit), (dish.top + dish.height * 0.45 - nose.y) / (520 * unit));
    else if (watching) her.look((pointer.x - nose.x) / Math.max(260, innerWidth * 0.3), (pointer.y - nose.y) / Math.max(230, innerHeight * 0.36));
    else her.rest();

    if (watching) her.stir(clamp((pointer.x - bowl.x) / (innerWidth * 0.3), -1, 1), clamp((pointer.y - bowl.y) / (innerHeight * 0.3), -1, 1));
    else her.stir(0, 0);
    her.step(dt);
    return !her.settled;
  });

  useEffect(() => onPointerMove(() => pointer.speed > 3 && rig.current?.hurry(pointer.speed / 46)), []);
  useEffect(() => { wake.current(); }, [open, peek, wake]);

  const said = dishes.find((d) => d.slug === open);

  return (
    <section ref={scene} className="kitchen" aria-labelledby="hero-title">
      <div className="kitchen-table" aria-hidden="true" />

      <div className="kitchen-says">
        <div className="kitchen-lines">
          <div data-on={!said}>
            <h1 id="hero-title">You look hungry.</h1>
            <p>
              I&rsquo;m Meddy. I cook the food Greek families eat at home: a few dishes a day, in big pots and
              deep trays. Go on, lift a lid.
            </p>
          </div>
          {dishes.map((dish) => (
            <div key={dish.slug} data-on={open === dish.slug} aria-hidden="true">
              <p className="kitchen-name">{dish.name}.</p>
              <p>{dish.line}</p>
            </div>
          ))}
        </div>
        <Button href="/menu/today" size="lg">
          See today&rsquo;s menu
        </Button>
      </div>

      <div className="kitchen-stage">
        <Meddy ref={cook} pose="stirring" id="hero-cook" className="kitchen-cook" />
        {dishes.map((dish) => (
          <button
            key={dish.slug}
            ref={(el) => {
              if (el) plates.current.set(dish.slug, el);
              else plates.current.delete(dish.slug);
            }}
            type="button"
            className={`kitchen-dish kitchen-dish--${dish.place}`}
            data-open={open === dish.slug}
            data-peek={peek && !open && dish.slug === "beef-stifado"}
            aria-haspopup="dialog"
            aria-label={`${dish.name}. ${dish.line}`}
            onPointerDown={(e) => { touch.current = e.pointerType !== "mouse"; }}
            onPointerEnter={(e) => e.pointerType === "mouse" && show(dish.slug)}
            onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && show(dish.slug)}
            onBlur={() => show(null)}
            onClick={(e) => choose(dish.slug, e.currentTarget, e.detail > 0 && touch.current)}
          >
            <DishArt slug={dish.slug} />
          </button>
        ))}
      </div>
    </section>
  );
}
