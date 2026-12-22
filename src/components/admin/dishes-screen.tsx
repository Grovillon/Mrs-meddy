"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, Plus } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { whatIsMissing, whatIsNew } from "@/lib/admin/dish-words";
import { dayShort } from "@/lib/admin/greek";
import { withPhotos } from "@/lib/admin/photos";
import { useDishEdits } from "@/lib/admin/use-dish-edits";
import { useDraft } from "@/lib/admin/use-draft";
import { categories } from "@/lib/data/categories";
import type { CategorySlug, Dish } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Bar } from "./bar";
import { useDesk } from "./desk";
import type { NewDish } from "./dish-form";
import { DishPanel } from "./dish-panel";
import { DishPic } from "./dish-pic";
import "./dishes.css";

/** Every dish there is. One of them is open beside the list; on a phone it takes the whole screen. */
export function DishesScreen() {
  const { content, category } = useDesk();
  const edits = useDishEdits();
  const [fresh] = useDraft<NewDish>("new");
  const [only, setOnly] = useState<CategorySlug | "hidden" | null>(null);
  const asked = useSearchParams().get("dish");

  /* Where a dish belongs is taken from the site as it is, so that it does not jump out of the list while it is being changed. */
  const inList = content.dishes.filter((dish) => (only === "hidden" ? dish.hidden : !dish.hidden && (!only || dish.categories.includes(only))));
  const many = (which: (dish: Dish) => boolean | undefined) => content.dishes.filter(which).length;
  const open = content.dishes.find((dish) => dish.slug === asked) ?? inList[0];

  /* On a phone the dish takes the place of the list. It starts from its top, and the list is then found where it was left. */
  const left = useRef(0);
  const alone = Boolean(asked && open);
  useLayoutEffect(() => {
    if (window.matchMedia("(max-width: 60rem)").matches) window.scrollTo({ top: alone ? 0 : left.current, behavior: "instant" });
  }, [alone]);
  const show = (slug: string) => {
    left.current = window.scrollY;
    window.history.pushState(null, "", `/admin/dishes?dish=${slug}`);
  };

  return (
    <div className="dishes" data-open={asked && open ? "" : undefined}>
      <div className="dishes-head">
        <h1 className="desk-h">Όλα τα φαγητά</h1>
        <Link href="/admin/dishes/new" className="desk-btn">
          <Plus size={19} strokeWidth={2.4} aria-hidden="true" /> {fresh ? `Συνέχισε: ${fresh.dish.name || "νέο φαγητό"}` : "Νέο φαγητό"}
        </Link>
      </div>

      <div className="dishes-pills">
        <Only on={!only} many={many((dish) => !dish.hidden)} onPress={() => setOnly(null)}>Όλα</Only>
        {categories.map(({ slug }) => (
          <Only key={slug} on={only === slug} many={many((dish) => !dish.hidden && dish.categories.includes(slug))} onPress={() => setOnly(slug)}>{category(slug)}</Only>
        ))}
        <Only on={only === "hidden"} many={many((dish) => dish.hidden)} onPress={() => setOnly("hidden")}>Κρυμμένα</Only>
      </div>

      <div className="dishes-cols">
        <div className="dishes-list">
          <div className="dishes-row dishes-row--head" aria-hidden="true"><span /><span /><span>Τιμή</span><span>Στο μενού</span><span>Ημέρες</span></div>
          <ul>
            {inList.map(({ slug }) => <li key={slug}><Row dish={edits.dishOf(slug)!} days={edits.daysOf(slug).map(dayShort).join(", ")} on={slug === open?.slug} changed={`dish.${slug}` in edits.changes} onPress={() => show(slug)} /></li>)}
          </ul>
          {inList.length === 0 && (
            <p className="dishes-none desk-soft">
              {only === "hidden" ? "Τίποτα κρυμμένο. Ό,τι βγάλεις από το site θα το βρίσκεις εδώ, και θα το ξαναβάζεις όποτε θέλεις." : "Τίποτα εδώ ακόμα."}
            </p>
          )}
        </div>
        {open && (
          <aside className="dishes-side">
            <button type="button" className="dishes-back" onClick={() => window.history.pushState(null, "", "/admin/dishes")}><ChevronLeft size={22} aria-hidden="true" /> Όλα τα φαγητά</button>
            <DishPanel key={open.slug} slug={open.slug} />
          </aside>
        )}
      </div>

      <DishesBar />
    </div>
  );
}

/** Whatever waits, on any dish, goes up from here. The dish's own page has the same bar. */
export function DishesBar({ busy = false }: { /** Something of it is not ready to go yet. */ busy?: boolean }) {
  const desk = useDesk();
  const { changes, dishOf, daysOf, forget } = useDishEdits();
  const [failed, setFailed] = useState(false);
  const [working, setWorking] = useState(false);
  const nameOf = (slug: string) => dishOf(slug)?.name ?? slug;
  const missing = Object.entries(changes).flatMap(([id, { now }]) => {
    const dish = now as Dish | null;
    if (!id.startsWith("dish.") || !dish || dish.hidden) return [];
    const parts = whatIsMissing(dish, daysOf(dish.slug));
    return parts.length ? [`${dish.name || dish.slug}: λείπει ${parts.join(", ")}`] : [];
  });

  const publish = async () => {
    setWorking(true);
    const ready = await withPhotos(changes).catch(() => null);
    setFailed(!ready);
    if (ready && (await desk.publish(ready, whatIsNew(changes, nameOf)))) forget();
    setWorking(false);
  };

  return (
    <Bar
      count={Object.keys(changes).length}
      what={failed ? "Η φωτογραφία δεν ανέβηκε. Δες αν έχεις σύνδεση και δοκίμασε ξανά." : missing.length ? missing.join(" · ") : whatIsNew(changes, nameOf)}
      idle="Έτσι είναι τώρα στο site"
      go={working ? "Ανεβαίνει…" : undefined}
      ready={!missing.length && !busy && !working}
      onCancel={() => { forget(); setFailed(false); }}
      onPublish={publish}
    />
  );
}

function Only({ on, many, onPress, children }: { on: boolean; many: number; onPress: () => void; children: React.ReactNode }) {
  return <button type="button" className="desk-pill" aria-pressed={on} onClick={onPress}>{children} <i>{many}</i></button>;
}

function Row({ dish, days, on, changed, onPress }: { dish: Dish; days: string; on: boolean; changed: boolean; onPress: () => void }) {
  const { category } = useDesk();
  return (
    <button type="button" className="dishes-row" aria-current={on || undefined} data-waiting={changed || undefined} onClick={onPress}>
      <span className="dishes-pic" style={{ background: `var(--color-pastel-${dish.color})` }}><DishPic dish={dish} /></span>
      <span className="dishes-name"><b className="desk-en">{dish.name}</b><small>{dish.greekName ?? dish.portion}</small></span>
      <span className="dishes-price desk-en">{dish.price ? formatPrice(dish.price) : "–"}</span>
      <span className="dishes-where">{dish.categories.map((slug) => <i key={slug}>{category(slug)}</i>)}</span>
      <span className="dishes-days">{days}</span>
    </button>
  );
}
