"use client";

import Link from "next/link";
import { Reorder } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Plus, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { same, type Changes } from "@/lib/admin/changes";
import { changesFor, liveOn, wasOn, whatChanged, whenIs, type DayDraft, type DayDrafts } from "@/lib/admin/day-draft";
import { dateName, dayName, dayNumber, dayShort, loose, onlyThen, weekName } from "@/lib/admin/greek";
import { useDraft } from "@/lib/admin/use-draft";
import { categories } from "@/lib/data/categories";
import { daysFrom, weekOf, weekdayOf } from "@/lib/days";
import type { CategorySlug, DayPlan, Dish } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Bar } from "./bar";
import { useDesk } from "./desk";
import { DishPic } from "./dish-pic";
import { Seg } from "./seg";
import "./day.css";

/** What is on the table, one day at a time. */
export function DayScreen() {
  const desk = useDesk();
  const { content, today } = desk;
  const [drafts, keep] = useDraft<DayDrafts>("day");
  const [picked, setPicked] = useState<string | null>(null);
  /* Where a dish was taken away: the next one goes there, not to the end. */
  const [gap, setGap] = useState<number | null>(null);
  const [writing, setWriting] = useState(false);
  const picker = useRef<HTMLHeadingElement>(null);

  const date = picked ?? today;
  const day = dayName(weekdayOf(date));
  const past = date < today;
  const live = liveOn(content, date, today);
  const draft = drafts?.[date];
  const plan = draft?.plan ?? live;
  const onSite = (slug: string) => { const dish = desk.dish(slug); return dish && !dish.hidden ? [dish] : []; };
  const nameOf = (slug: string) => desk.dish(slug)?.name ?? slug;

  const keepDay = (next: DayDraft) => keep((all) => {
    const others = Object.fromEntries(Object.entries(all ?? {}).filter(([one]) => one !== date));
    const days = Object.keys(changesFor(date, next)).length ? { ...others, [date]: next } : others;
    return Object.keys(days).length ? days : undefined;
  });
  const change = (next: DayPlan, every = draft?.every ?? past) => keepDay({ plan: next, every, was: draft?.was ?? wasOn(content, date) });

  const toggle = (slug: string) => {
    /* A dish that is gone for good is dropped on the way. One that is only hidden keeps its place. */
    const dishes = plan.dishes.filter(desk.dish);
    const at = dishes.indexOf(slug);
    if (at >= 0) dishes.splice(at, 1);
    else dishes.splice(gap ?? dishes.length, 0, slug);
    setGap(at >= 0 ? at : null);
    change({ ...plan, dishes });
  };
  const goTo = (next: string) => {
    setPicked(next === today ? null : next);
    setGap(null);
    setWriting(false);
  };

  /* What was meant for one day only is let go when that day is over. */
  useEffect(() => {
    keep((all) => {
      const left = Object.entries(all ?? {}).filter(([on, { every }]) => every || on >= today);
      return left.length ? Object.fromEntries(left) : undefined;
    });
  }, [keep, today]);

  const waiting = Object.entries(drafts ?? {}).sort(([a], [b]) => (a < b ? -1 : 1));
  const publish = async () => {
    const changes: Changes = Object.assign({}, ...waiting.map(([on, one]) => changesFor(on, one)));
    const label = waiting.map(([on, one]) => `${whenIs(on, one)}: ${whatChanged(one, nameOf)}`).join(" · ");
    if (await desk.publish(changes, label)) {
      keep(undefined);
      setGap(null);
    }
  };

  const monday = weekOf(date)[0];
  const isOnlyThen = !past && !draft && content.dates[date];

  return (
    <div className="day">
      <div className="day-head">
        <h1 className="desk-h">{dateName(date)}</h1>
        <p className="desk-soft">
          {isOnlyThen ? (
            <>
              Έτσι είναι μόνο {onlyThen(date, today)}.{" "}
              <button type="button" className="desk-link" onClick={() => change(live, true)}>Κάν’ το για κάθε {day}</button>{" ή "}
              <button type="button" className="desk-link" onClick={() => change(content.week[weekdayOf(date)], false)}>γύρνα στα συνηθισμένα</button>
            </>
          ) : past ? (
            `Πέρασε. Ό,τι αλλάξεις εδώ θα ισχύει κάθε ${day}.`
          ) : (
            "Με αυτή τη σειρά φαίνονται στο site. Σύρε για να την αλλάξεις."
          )}
        </p>
        <div className="day-weeks">
          <button type="button" aria-label="Η προηγούμενη εβδομάδα" disabled={monday === weekOf(today)[0]} onClick={() => goTo(daysFrom(date, -7) < today && monday === daysFrom(weekOf(today)[0], 7) ? today : daysFrom(date, -7))}><ChevronLeft size={20} /></button>
          <span aria-live="polite">{weekName(date, today)}</span>
          <button type="button" aria-label="Η επόμενη εβδομάδα" onClick={() => goTo(daysFrom(date, 7))}><ChevronRight size={20} /></button>
        </div>
      </div>

      <ol className="day-strip">
        {weekOf(date).map((one) => {
          const weekday = weekdayOf(one);
          return (
            <li key={one}>
              <button type="button" aria-current={one === date ? "date" : undefined} data-past={one < today || undefined} data-waiting={drafts?.[one] ? "" : undefined} onClick={() => goTo(one)}>
                <span>
                  <abbr title={dayName(weekday)}>{dayShort(weekday)}</abbr> <b>{dayNumber(one)}</b>
                  {one === today && <em>σήμερα</em>}
                </span>
                <span className="day-strip-dishes" aria-hidden="true">
                  {(drafts?.[one]?.plan ?? liveOn(content, one, today)).dishes.flatMap(onSite).slice(0, 3).map((dish) => <DishPic key={dish.slug} dish={dish} />)}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="day-cols">
        <div className="day-left">
          <Table
            dishes={plan.dishes.flatMap(onSite)}
            gap={gap === null ? null : plan.dishes.slice(0, gap).flatMap(onSite).length}
            isNew={(slug) => !live.dishes.includes(slug)}
            onRemove={toggle}
            onMore={() => picker.current?.focus()}
            onOrder={(order) => change({ ...plan, dishes: [...order, ...plan.dishes.filter((slug) => !order.includes(slug))] })}
          />
          {!writing && !plan.note && <button type="button" className="day-write desk-link" onClick={() => setWriting(true)}>Γράψε μια κουβέντα για τη μέρα</button>}
          <label className="desk-field">
            <b>Μια κουβέντα για τη μέρα <i>στα αγγλικά, αν θέλεις</i></b>
            <textarea
              className="desk-box"
              rows={1}
              lang="en"
              maxLength={200}
              value={plan.note ?? ""}
              placeholder="π.χ. Slow-braised beef, exactly the way it should take all day."
              onChange={(e) => change({ dishes: plan.dishes, ...(e.target.value && { note: e.target.value }) })}
            />
          </label>
        </div>
        <Picker heading={picker} on={plan.dishes} onPick={toggle} />
      </div>

      <Bar
        count={waiting.length}
        what={waiting.map(([on, one]) => `${on === date ? "" : `${whenIs(on, one)}: `}${whatChanged(one, nameOf)}`).join(" · ")}
        idle="Αυτά δείχνει τώρα το site"
        scope={draft && (
          <Seg
            className="day-scope"
            label="Πότε ισχύει"
            value={draft.every ? "every" : "once"}
            options={[
              { value: "once", label: `μόνο ${onlyThen(date, today)}`, disabled: past },
              { value: "every", label: `κάθε ${day}` },
            ]}
            onChange={(value) => change(plan, value === "every")}
          />
        )}
        onCancel={() => { keep(undefined); setGap(null); }}
        onPublish={publish}
      />
    </div>
  );
}

/** The dishes on the table, in the order the site shows them. In one row they can be dragged into another order. */
function Table({ dishes, gap, isNew, onRemove, onMore, onOrder }: {
  dishes: Dish[];
  /** An empty place before the dish with that number. */
  gap: number | null;
  isNew: (slug: string) => boolean;
  onRemove: (slug: string) => void;
  onMore: () => void;
  onOrder: (slugs: string[]) => void;
}) {
  const order = dishes.map((dish) => dish.slug);
  const places = dishes.length + (gap === null ? 0 : 1);
  const hole = (
    <li key="gap" className="day-place day-place--empty">
      <button type="button" onClick={onMore}><Plus size={26} aria-hidden="true" /><span>Διάλεξε ένα</span></button>
    </li>
  );
  return (
    <Reorder.Group as="ol" axis="x" values={order} onReorder={(next) => !same(next, order) && onOrder(next)} className="day-table" data-places={Math.min(Math.max(places, 3), 5)}>
      {dishes.map((dish, i) => [
        i === gap && hole,
        <Reorder.Item key={dish.slug} value={dish.slug} drag={dishes.length > 1 && places <= 3 ? "x" : false} className="day-place">
          <button type="button" className="day-remove" aria-label={`Βγάλε: ${dish.name}`} onClick={() => onRemove(dish.slug)}><X size={16} strokeWidth={2.4} /></button>
          <span className="day-place-pic"><DishPic dish={dish} /></span>
          <span className="desk-en">{dish.name}</span>
          <small>{formatPrice(dish.price)}{isNew(dish.slug) && <em>μόλις μπήκε</em>}</small>
        </Reorder.Item>,
      ])}
      {gap !== null && gap >= dishes.length && hole}
      {gap === null && (
        <li className="day-place day-place--more">
          <button type="button" onClick={onMore}><Plus size={26} aria-hidden="true" /><span>{dishes.length ? "Βάλε κι άλλο" : "Διάλεξε κάτι"}</span></button>
        </li>
      )}
    </Reorder.Group>
  );
}

/** All the dishes there are. Pressing one puts it on the table, pressing it again takes it off. */
function Picker({ heading, on, onPick }: { heading: React.RefObject<HTMLHeadingElement | null>; on: string[]; onPick: (slug: string) => void }) {
  const { content, category } = useDesk();
  const [only, setOnly] = useState<CategorySlug | null>(null);
  const [search, setSearch] = useState<string | null>(null);
  const dishes = content.dishes.filter((dish) => !dish.hidden);
  const found = dishes.filter((dish) => (!only || dish.categories.includes(only)) && loose(`${dish.name} ${dish.greekName ?? ""}`).includes(loose(search ?? "")));

  return (
    <aside className="day-picker">
      <div className="day-ask">
        <h2 ref={heading} tabIndex={-1} className="desk-h">Διάλεξε <span>από τα φαγητά σου</span></h2>
        {search === null ? (
          <button type="button" className="day-find" aria-label="Ψάξε ένα φαγητό" onClick={() => setSearch("")}><Search size={19} /></button>
        ) : (
          <input type="search" autoFocus className="desk-box day-search" aria-label="Ψάξε ένα φαγητό" placeholder="Όνομα" value={search} onChange={(e) => setSearch(e.target.value)} onBlur={() => search === "" && setSearch(null)} />
        )}
      </div>
      <div className="day-pills">
        <button type="button" className="desk-pill" aria-pressed={!only} onClick={() => setOnly(null)}>Όλα</button>
        {categories.filter(({ slug }) => dishes.some((dish) => dish.categories.includes(slug))).map(({ slug }) => (
          <button key={slug} type="button" className="desk-pill" aria-pressed={only === slug} onClick={() => setOnly(only === slug ? null : slug)}>{category(slug)}</button>
        ))}
      </div>
      {found.length > 0 ? (
        <div className="day-tiles">
          {found.map((dish) => (
            <button key={dish.slug} type="button" className="day-tile" aria-pressed={on.includes(dish.slug)} onClick={() => onPick(dish.slug)}>
              <span className="day-tile-pic" style={{ background: `var(--color-pastel-${dish.color})` }}>
                <DishPic dish={dish} />
                {on.includes(dish.slug) && <b><Check size={14} strokeWidth={3} aria-hidden="true" /></b>}
              </span>
              <span className="desk-en">{dish.name}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="desk-soft">Δεν υπάρχει τέτοιο φαγητό. <Link className="desk-link" href="/admin/dishes/new">Πρόσθεσέ το</Link></p>
      )}
    </aside>
  );
}
