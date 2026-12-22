"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Plus, X } from "lucide-react";
import { DishArt } from "@/components/dishes/dish-art";
import { Meddy } from "@/components/meddy/meddy";
import { MeddyRig } from "@/components/meddy/rig";
import { prefersStill, useFrames } from "@/components/meddy/use-frames";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { findDish } from "@/lib/data/dish-details";
import { cn, formatPrice, sentences } from "@/lib/utils";
import "./dish-window.css";

/** `from` is what was pressed: focus goes back to it when the window closes. */
type OpenDish = (slug: string, from?: HTMLElement | null) => void;
const DishWindowContext = createContext<OpenDish>(() => {});

/** Choose a dish anywhere on the site and its window opens over the page you are on. */
export const useDishWindow = () => useContext(DishWindowContext);

export function DishWindowProvider({ children }: { children: React.ReactNode }) {
  const [asked, setAsked] = useState<{ slug: string; from?: HTMLElement | null } | null>(null);
  const open = useCallback<OpenDish>((slug, from) => {
    if (findDish(slug)) setAsked({ slug, from });
  }, []);
  return (
    <DishWindowContext.Provider value={open}>
      {children}
      <DishWindow asked={asked} />
    </DishWindowContext.Provider>
  );
}

/** A dish's name, or a whole card, that opens the window. */
export function DishLink({ slug, whole = false, className, children }: {
  slug: string;
  /** Make the entire card around it the target. The card needs `relative`. */
  whole?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const open = useDishWindow();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(e) => open(slug, e.currentTarget)}
      className={cn("dish-link", whole && "dish-link--whole", className)}
    >
      {children}
    </button>
  );
}

function DishWindow({ asked }: { asked: { slug: string; from?: HTMLElement | null } | null }) {
  const { addItem } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const face = useRef<SVGSVGElement>(null);
  const rig = useRef<MeddyRig | null>(null);
  /** Seconds left of looking at the dish. Counted in her own time: a slow phone may draw the window late. */
  const looking = useRef(0);
  const pressedOutside = useRef(false);
  const [lifted, setLifted] = useState(false);
  const pathname = usePathname();
  const dish = asked && findDish(asked.slug);

  /* The browser's own dialog keeps the keyboard inside, closes on Escape
     (and on the back gesture on Android) and sits above everything else. */
  useEffect(() => {
    const el = dialog.current;
    if (!asked || !el || el.open) return;
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    el.showModal();
    /* On a phone the whole sheet scrolls, on a computer only the text. */
    for (const part of [scroller.current, scroller.current?.querySelector(".dish-window-text")]) part?.scrollTo({ top: 0, behavior: "instant" });
    root.style.overflow = "hidden";
    root.style.paddingRight = gap ? `${gap}px` : "";
    looking.current = 1.3;

    if (face.current && !rig.current) rig.current = new MeddyRig(face.current);
    const still = prefersStill();
    if (still) rig.current?.freeze();
    else rig.current?.openEyes(looking.current); /* to see what you picked */
    const lift = setTimeout(() => setLifted(true), still ? 0 : 380);

    const closed = () => {
      clearTimeout(lift);
      root.style.overflow = "";
      root.style.paddingRight = "";
      setLifted(false);
      asked.from?.focus({ preventScroll: true });
    };
    el.addEventListener("close", closed, { once: true });
  }, [asked]);

  /* Going to another page (with the Back button, say) puts it away. */
  useEffect(() => dialog.current?.close(), [pathname]);

  /* She looks at the dish while it opens, then at you. */
  useFrames(dialog, (dt) => {
    const her = rig.current;
    if (!her) return;
    const above = window.innerWidth < 720; /* on a phone the dish is over her, not beside her */
    looking.current -= dt;
    if (looking.current > 0) her.look(above ? 0.1 : -1, above ? -1 : -0.2);
    else her.rest();
    her.step(dt);
  });

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="dish-window"
      aria-labelledby="dish-window-name"
      onPointerDown={(e) => { pressedOutside.current = e.target === e.currentTarget; }}
      onClick={(e) => { if (pressedOutside.current && e.target === e.currentTarget) close(); }}
    >
      {dish && (
        <>
          <button type="button" className="dish-window-close" aria-label="Close" onClick={close}>
            <X size={22} aria-hidden="true" />
          </button>
          <div ref={scroller} className="dish-window-page">
            <div className="dish-window-picture" data-open={lifted} style={{ background: `var(--color-pastel-${dish.color})` }}>
              <DishArt key={dish.slug} slug={dish.slug} />
            </div>

            <div className="dish-window-text">
              {dish.greekName && (
                <p className="dish-window-greek">
                  <span lang="el">{dish.greekName}</span>
                  {dish.say && <span>{dish.say}</span>}
                </p>
              )}
              <h2 id="dish-window-name">{dish.name}</h2>
              <p className="dish-window-what">{dish.description}</p>

              <div className="dish-window-says">
                <Meddy ref={face} pose="face" />
                <p>{sentences(dish.line).map((part) => <span key={part}>{part} </span>)}</p>
              </div>

              <dl>
                {(dish.ingredients || dish.usual) && (
                  <div>
                    <dt>{dish.ingredients ? "Made with" : "Usually made with"}</dt>
                    <dd>
                      {dish.ingredients ?? dish.usual}
                      {!dish.ingredients && <em>That&rsquo;s the usual way in Greece. Our own recipe is still to be confirmed.</em>}
                    </dd>
                  </div>
                )}
                <div>
                  <dt>Allergens</dt>
                  <dd>{dish.allergens ?? "Still to be confirmed. If you have an allergy, please don’t go by this page."}</dd>
                </div>
                <div>
                  <dt>{dish.kind === "oil" ? "Size" : "Portion"}</dt>
                  <dd>{dish.portion ?? "Still to be confirmed."}</dd>
                </div>
              </dl>

              <div className="dish-window-foot">
                <span>{formatPrice(dish.price)}</span>
                <Button
                  size="lg"
                  onClick={() => {
                    close();
                    addItem({ slug: dish.slug, name: dish.name, price: dish.price, color: dish.color });
                  }}
                >
                  <Plus size={18} aria-hidden="true" />
                  Add to basket
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
