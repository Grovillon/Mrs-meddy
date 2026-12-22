"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { hasArt } from "@/components/dishes/dish-art";
import type { Changes } from "@/lib/admin/changes";
import { listed, whatIsMissing } from "@/lib/admin/dish-words";
import { dayName, dayNumber } from "@/lib/admin/greek";
import { withPhotos } from "@/lib/admin/photos";
import { useDishEdits } from "@/lib/admin/use-dish-edits";
import { weekdayOf } from "@/lib/days";
import type { Dish, Weekday } from "@/lib/types";
import { useDesk } from "./desk";
import { Days, Price, Where, Words } from "./dish-fields";
import { DishPic } from "./dish-pic";
import { Seg } from "./seg";

/** What changes most often about a dish, and the way off the site. */
export function DishPanel({ slug }: { slug: string }) {
  const { dish: live } = useDesk();
  const { dishOf, daysOf, change, toggleDay } = useDishEdits();
  const router = useRouter();
  const dish = dishOf(slug)!;
  const whole = `/admin/dishes/${slug}`;
  const set = (patch: Partial<Dish>) => change(slug, patch);

  return (
    <div className="panel">
      <div className="panel-top">
        <span className="dishes-pic" style={{ background: `var(--color-pastel-${dish.color})` }}><DishPic dish={dish} /></span>
        <div>
          <h2 className="desk-en">{dish.name}</h2>
          <small>{dish.greekName}</small>
          {hasArt(slug) && (
            <Seg
              label="Τι δείχνει το site"
              value={dish.photo && !dish.drawn ? "photo" : "drawing"}
              options={[{ value: "drawing", label: "ζωγραφιά" }, { value: "photo", label: "φωτογραφία" }]}
              onChange={(show) => (dish.photo ? set({ drawn: show === "drawing" || undefined }) : router.push(whole))}
            />
          )}
        </div>
      </div>

      <div className="panel-pair">
        <Price value={dish.price} onChange={(price) => set({ price })} />
        <Words label="Δυο λόγια" long value={dish.description} onChange={(description) => set({ description })} />
      </div>
      <Where label="Στο μενού" value={dish.categories} onChange={(categories) => set({ categories })} />
      <Days label="Στα φαγητά ημέρας" value={daysOf(slug)} onToggle={(day) => toggleDay(slug, day)} />
      <Link className="desk-link panel-more" href={whole}>Όνομα, φωτογραφία και τα υπόλοιπα</Link>

      {live(slug)?.hidden ? <Hidden dish={dish} /> : <LeaveSite dish={dish} />}
    </div>
  );
}

/** Off the site, from everywhere at once. Asked twice, and never for good. */
function LeaveSite({ dish }: { dish: Dish }) {
  const { content, today, category, busy } = useDesk();
  const now = useChangeNow(dish);
  const [sure, setSure] = useState(false);
  if (!sure) return <button type="button" className="panel-leave desk-link" onClick={() => setSure(true)}>Βγάλ’ το από το site</button>;

  const { slug } = dish;
  const days = Object.entries(content.week).filter(([, plan]) => plan.dishes.includes(slug));
  const dates = Object.entries(content.dates).filter(([date, plan]) => date >= today && plan.dishes.includes(slug)).map(([date]) => `${dayName(weekdayOf(date))} ${dayNumber(date)}`);
  const left = new Set(days.map(([, plan]) => plan.dishes.filter((one) => one !== slug && !content.dishes.find((other) => other.slug === one)?.hidden).length));
  const [alone] = left;
  const from = [
    dish.categories.length && `από ${dish.categories[0] === "olive-oil" ? "το" : "τα"} ${listed(dish.categories.map(category))}`,
    days.length + dates.length && `από ${listed([...days.map(([day]) => dayName(day as Weekday)), ...dates])}`,
  ].filter(Boolean).join(" και ");
  return (
    <div className="panel-ask">
      <b className="desk-h">Να βγει από παντού;</b>
      <p>
        {from && `Φεύγει ${from}`}
        {days.length > 0 && left.size === 1 && !dates.length && `, που ${days.length > 1 ? "μένουν" : "μένει"} με ${["κανένα φαγητό", "ένα φαγητό", "δύο φαγητά", "τρία φαγητά"][alone] ?? `${alone} φαγητά`}`}
        {from && ". "}
        {["moussaka", "beef-stifado", "gemista"].includes(slug) && "Στην κουζίνα της αρχικής μένει ζωγραφισμένο. "}
        Δεν σβήνεται: το βρίσκεις στα «Κρυμμένα» και το ξαναβάζεις όποτε θέλεις.
      </p>
      <div>
        <button type="button" className="desk-btn" disabled={busy} onClick={() => now({ hidden: true })}>{busy ? "Μια στιγμή…" : "Ναι, βγάλ’ το από το site"}</button>
        <button type="button" className="desk-btn desk-btn--bare" disabled={busy} onClick={() => setSure(false)}>Άσ’ το</button>
      </div>
    </div>
  );
}

function Hidden({ dish }: { dish: Dish }) {
  const { busy } = useDesk();
  const { daysOf } = useDishEdits();
  const now = useChangeNow(dish);
  const [sure, setSure] = useState(false);
  const missing = whatIsMissing(dish, daysOf(dish.slug));
  return (
    <div className="panel-ask panel-ask--back">
      <b className="desk-h">{sure ? "Να σβηστεί για πάντα;" : "Δεν φαίνεται στο site"}</b>
      <p>{sure ? "Χάνονται και η φωτογραφία του και όσα έγραψες." : missing.length ? `Για να φανεί, λείπει ${missing.join(", ")}.` : "Οι πελάτες δεν το βλέπουν πουθενά. Όλα του τα στοιχεία είναι εδώ."}</p>
      <div>
        {sure ? (
          <>
            <button type="button" className="desk-btn" disabled={busy} onClick={() => now(null)}>{busy ? "Μια στιγμή…" : "Ναι, σβήσ’ το"}</button>
            <button type="button" className="desk-btn desk-btn--bare" disabled={busy} onClick={() => setSure(false)}>Άσ’ το</button>
          </>
        ) : (
          <>
            <button type="button" className="desk-btn" disabled={busy || missing.length > 0} onClick={() => now({ hidden: undefined })}>{busy ? "Μια στιγμή…" : missing.length ? "Βάλ’ το στο site" : "Ξαναβάλ’ το στο site"}</button>
            {dish.added && <button type="button" className="desk-btn desk-btn--bare" disabled={busy} onClick={() => setSure(true)}>Σβήσ’ το</button>}
          </>
        )}
      </div>
    </div>
  );
}

/** For what does not wait in the bar: it was asked about already. Whatever else had been changed about the dish goes with it. */
function useChangeNow(dish: Dish) {
  const desk = useDesk();
  const { forget } = useDishEdits();
  return async (patch: Partial<Dish> | null) => {
    const { slug, name } = dish;
    const change: Changes = { [`dish.${slug}`]: { was: desk.dish(slug) ?? null, now: patch && { ...dish, ...patch } } };
    if (!patch) {
      /* Gone for good: off every day it was on, so that another dish with its name does not turn up there. */
      const { week, dates } = desk.content;
      const plans = [...Object.entries(week).map(([day, plan]) => [`day.${day}`, plan] as const), ...Object.entries(dates).map(([date, plan]) => [`date.${date}`, plan] as const)];
      for (const [id, plan] of plans) if (plan.dishes.includes(slug)) change[id] = { was: plan, now: { ...plan, dishes: plan.dishes.filter((one) => one !== slug) } };
    }
    const label = !patch ? `Σβήστηκε: ${name}` : `${patch.hidden ? "Βγήκε" : "Ξαναμπήκε"}: ${name}`;
    const ready = await withPhotos(change).catch(() => change);
    if (await desk.publish(ready, label)) {
      forget(slug);
      window.history.pushState(null, "", "/admin/dishes");
    }
  };
}
