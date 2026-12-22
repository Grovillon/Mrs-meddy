"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, ChevronLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TrayCard } from "@/components/menu/tray-card";
import { ProductCard } from "@/components/ui/product-card";
import type { Changes } from "@/lib/admin/changes";
import { slugFor, whatIsMissing } from "@/lib/admin/dish-words";
import { theDay } from "@/lib/admin/greek";
import { withPhotos } from "@/lib/admin/photos";
import { useDishEdits } from "@/lib/admin/use-dish-edits";
import { useDraft } from "@/lib/admin/use-draft";
import { shown } from "@/lib/content/site";
import type { Dish, ShownDish, Weekday } from "@/lib/types";
import { AsOnSite } from "./as-on-site";
import { useDesk } from "./desk";
import { Days, Price, Where, Words } from "./dish-fields";
import { DishPic } from "./dish-pic";
import { DishesBar } from "./dishes-screen";
import { PhotoPart, type Waiting } from "./photo-part";
import "./dish-form.css";

/** A dish that is being added. It waits in this browser until it goes up, or is thrown away. */
export interface NewDish {
  dish: Partial<Dish> & Pick<Dish, "color" | "categories">;
  days: Weekday[];
}
/** What it goes by until it has a name: no dish may be called this (lib/admin/check.ts). */
const UNNAMED = "new";
const EMPTY: NewDish = { dish: { color: "yellow", categories: [] }, days: [] };

/** Adding a dish: all of it at once on a computer, in three steps on a phone. */
export function NewDishForm() {
  const desk = useDesk();
  const router = useRouter();
  const [draft, keep] = useDraft<NewDish>("new");
  const { dish, days } = draft ?? EMPTY;
  const step = Math.min(3, Math.max(1, Number(useSearchParams().get("step")) || 1));
  const camera = useRef<HTMLInputElement>(null);
  const [waiting, setWaiting] = useState<Waiting>(false);
  const [working, setWorking] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sure, setSure] = useState(false);

  const set = (patch: Partial<Dish>) => keep((now = EMPTY) => ({ ...now, dish: { ...now.dish, ...patch } }));
  const go = (next: number) => {
    window.history.pushState(null, "", next > 1 ? `/admin/dishes/new?step=${next}` : "/admin/dishes/new");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  /* It is on the site: what was written here goes when the page does, and not while it can still be seen. */
  const done = useRef(false);
  useEffect(() => () => { if (done.current) keep(undefined); }, [keep]);

  const missing = whatIsMissing(dish, days);
  const publish = async (hidden: boolean) => {
    setWorking(true);
    setFailed(false);
    const slug = slugFor(dish.name!, desk.content.dishes.map((one) => one.slug));
    const one: Dish = { ...dish, slug, name: dish.name!, description: dish.description ?? "", price: dish.price ?? 0, added: new Date().toISOString(), ...(hidden && { hidden }) };
    const changes: Changes = { [`dish.${slug}`]: { was: null, now: one } };
    for (const day of days) {
      const plan = desk.content.week[day];
      changes[`day.${day}`] = { was: plan, now: { ...plan, dishes: [...plan.dishes, slug] } };
    }
    const ready = await withPhotos(changes).catch(() => null);
    if (!ready) setFailed(true);
    else if (await desk.publish(ready, `Νέο: ${one.name.trim()}${hidden ? " (κρυφό)" : ""}`)) {
      done.current = true;
      router.push(`/admin/dishes?dish=${slug}`);
      return; /* it stays busy until the page has gone */
    }
    setWorking(false);
  };

  const busy = working || desk.busy;
  const trouble = failed ? "Η φωτογραφία δεν ανέβηκε. Δες αν έχεις σύνδεση και δοκίμασε ξανά." : desk.problem;
  return (
    <div className="form" data-step={step}>
      <div className="form-main">
        <div className="form-head">
          <Link href="/admin/dishes" className="form-back" aria-label="Πίσω" onClick={(e) => { if (step > 1) { e.preventDefault(); window.history.back(); } }}><ChevronLeft size={24} /></Link>
          <h1 className="desk-h">Νέο φαγητό</h1>
          <span className="form-step desk-soft">{step} από 3</span>
        </div>
        <PhotoPart dish={{ ...dish, slug: UNNAMED }} input={camera} onChange={set} onWaiting={setWaiting} />
        <Fields
          fresh
          dish={dish}
          days={days}
          onChange={set}
          onToggle={(day) => keep((now = EMPTY) => ({ ...now, days: now.days.includes(day) ? now.days.filter((one) => one !== day) : [...now.days, day] }))}
        />
        {draft && (
          <p className="form-drop desk-soft">
            {sure ? (
              <>Να χαθούν όσα έβαλες; <button type="button" className="desk-link" onClick={() => { keep(undefined); setSure(false); if (step > 1) go(1); }}>Ναι</button> <button type="button" className="desk-link" onClick={() => setSure(false)}>Όχι</button></>
            ) : (
              <button type="button" className="desk-link" onClick={() => setSure(true)}>Πέταξέ το και ξεκίνα από την αρχή</button>
            )}
          </p>
        )}
      </div>
      <Show dish={dish} days={days} />

      <footer className="desk-bar form-bar" data-step={step} role="status">
        <span className="desk-dot desk-dot--waiting" />
        <p className="desk-bar-what" data-quiet={!trouble && !missing.length ? "" : undefined}>
          {trouble ? <b className="desk-wrong">{trouble}</b> : <b>Δεν φαίνεται ακόμα στο site</b>}
          <span className="desk-soft">{waiting === "lost" ? "Η φωτογραφία δεν φυλάχτηκε" : waiting ? "Η φωτογραφία φυλάγεται ακόμα…" : draft && missing.length ? `Λείπει ακόμα: ${missing.join(", ")}` : "Μπορείς να το συνεχίσεις αργότερα"}</span>
        </p>
        {(dish.photo || waiting) && <button type="button" className="desk-btn desk-btn--line form-again" onClick={() => camera.current?.click()}>Άλλη φωτογραφία</button>}
        <button type="button" className="desk-btn form-next" onClick={() => go(step + 1)}>{step === 1 && !dish.photo && !waiting ? "Συνέχεια χωρίς φωτογραφία" : "Συνέχεια"}</button>
        <button type="button" className="desk-btn desk-btn--line form-hide" disabled={busy || !!waiting || !dish.name?.trim()} onClick={() => publish(true)}>Κράτα το κρυφό</button>
        <button type="button" className="desk-btn form-go" disabled={busy || !!waiting || missing.length > 0} onClick={() => publish(false)}>{busy ? "Ανεβαίνει…" : "Ανέβασέ το στο site"}</button>
      </footer>
    </div>
  );
}

/** Everything about a dish that is there already. What is changed waits together with the changes on the list. */
export function DishForm({ slug }: { slug: string }) {
  const { dishOf, daysOf, change, toggleDay } = useDishEdits();
  const camera = useRef<HTMLInputElement>(null);
  const [waiting, setWaiting] = useState<Waiting>(false);
  const dish = dishOf(slug);
  const days = daysOf(slug);
  if (!dish) {
    return (
      <div className="form-none">
        <h1 className="desk-h">Αυτό το φαγητό δεν υπάρχει πια</h1>
        <Link className="desk-link" href="/admin/dishes">Δες όλα τα φαγητά</Link>
      </div>
    );
  }
  const set = (patch: Partial<Dish>) => change(slug, patch);
  return (
    <div className="form">
      <div className="form-main">
        <div className="form-head form-head--back">
          <Link href={`/admin/dishes?dish=${slug}`} className="form-back" aria-label="Πίσω"><ChevronLeft size={24} /></Link>
          <h1 className="desk-en">{dish.name || "Χωρίς όνομα"}</h1>
          {dish.hidden && <span className="form-step desk-soft">κρυμμένο</span>}
        </div>
        <PhotoPart dish={dish} input={camera} onChange={set} onWaiting={setWaiting} />
        <Fields dish={dish} days={days} onChange={set} onToggle={(day) => toggleDay(slug, day)} />
      </div>
      <Show dish={dish} days={days} />
      <DishesBar busy={!!waiting} />
    </div>
  );
}

function Fields({ fresh = false, dish, days, onChange, onToggle }: {
  /** It is being added: the questions are asked, not only named. */
  fresh?: boolean;
  dish: Partial<Dish>;
  days: Weekday[];
  onChange: (patch: Partial<Dish>) => void;
  onToggle: (day: Weekday) => void;
}) {
  const { texts } = useDesk();
  const or = (text: string) => text || undefined;
  return (
    <div className="form-fields">
      <div className="form-row">
        <Words label="Όνομα" more="στα αγγλικά" className="desk-en" most={60} value={dish.name} onChange={(name) => onChange({ name })} placeholder={fresh ? "π.χ. Orange Pie" : undefined} />
        <Words label="Και στα ελληνικά" english={false} most={60} value={dish.greekName} onChange={(text) => onChange({ greekName: or(text) })} placeholder={fresh ? "Πορτοκαλόπιτα" : undefined} />
        <Price value={dish.price} onChange={(price) => onChange({ price })} />
      </div>
      <Words label="Δυο λόγια" more="στα αγγλικά" long value={dish.description} onChange={(description) => onChange({ description })} placeholder={fresh ? "Τι είναι και πώς γίνεται, σε μία πρόταση" : undefined} />
      <Where label={fresh ? "Πού θα φαίνεται" : "Στο μενού"} value={dish.categories ?? []} onChange={(categories) => onChange({ categories })} />
      <Days label={fresh ? "Και στα φαγητά ημέρας;" : "Στα φαγητά ημέρας"} more={fresh ? "αν θέλεις" : undefined} value={days} onToggle={onToggle} />

      <details className="form-more">
        <summary><b>Περισσότερα</b> <span className="desk-soft">τι λέει η Meddy, υλικά, αλλεργιογόνα, μερίδα</span><ChevronDown size={18} aria-hidden="true" /></summary>
        <div>
          <Words label="Τι λέει η Meddy γι’ αυτό" more="στα αγγλικά" long value={dish.line} onChange={(text) => onChange({ line: or(text) })} hint="Αν το αφήσεις κενό, δεν εμφανίζεται δίπλα του." />
          <Words label="Πώς διαβάζεται το ελληνικό όνομα" more="με αγγλικά γράμματα" most={80} value={dish.say} onChange={(text) => onChange({ say: or(text) })} />
          <Words label="Υλικά" more="στα αγγλικά" long most={500} value={dish.ingredients} onChange={(text) => onChange({ ingredients: or(text) })} hint="Μόνο ό,τι βάζεις στ’ αλήθεια στη δική σου συνταγή." />
          {(dish.usual || !fresh) && !dish.ingredients && (
            <Words label="Πώς γίνεται συνήθως" more="στα αγγλικά" long most={500} value={dish.usual} onChange={(text) => onChange({ usual: or(text) })} hint="Φαίνεται μέχρι να γράψεις τα δικά σου υλικά, και το λέει καθαρά." />
          )}
          <Words label="Αλλεργιογόνα" more="στα αγγλικά" long value={dish.allergens} onChange={(text) => onChange({ allergens: or(text) })} hint={`Όσο είναι κενό, το site γράφει: ${texts["window.allergens.none"]}`} />
          <Words label="Μερίδα" more="στα αγγλικά" most={80} value={dish.portion} onChange={(text) => onChange({ portion: or(text) })} hint={`Όσο είναι κενό, το site γράφει: ${texts["window.portion.none"]}`} />
        </div>
      </details>
    </div>
  );
}

/** The dish on the site's own cards, next to one that is there already. */
function Show({ dish, days }: { dish: NewDish["dish"]; days: Weekday[] }) {
  const { content, texts, category } = useDesk();
  const [where] = dish.categories;
  const one = shown({ ...dish, slug: dish.slug ?? UNNAMED, name: dish.name || "Its name", description: dish.description || "A few words about it.", price: dish.price || 0 });
  /* By its name too: a new one is among them a moment before this page is left. */
  const others = content.dishes.filter((other) => !other.hidden && other.slug !== dish.slug && other.name !== dish.name);
  const near = others.find((other) => !where || other.categories.includes(where));
  const card = (it: ShownDish) =>
    where === "family-trays" ? <TrayCard tray={it} order={texts["trays.order"]} rest={texts["trays.order.rest"]} /> : <ProductCard product={{ ...it, tag: it.greekName }} />;
  const both = <>{near && <div key="near">{card(shown(near))}</div>}<div key="one">{card(one)}</div></>;
  const [day] = days;
  const table = day && content.week[day].dishes.flatMap((slug) => others.find((other) => other.slug === slug) ?? []);

  return (
    <aside className="form-show">
      <h2 className="desk-h">Έτσι θα φαίνεται {where ? `${where === "olive-oil" ? "στο" : "στα"} ${category(where)}` : day ? "στα φαγητά ημέρας" : "στο site"}</h2>
      <AsOnSite className={where === "family-trays" ? "form-cards form-cards--trays" : "form-cards"}>{both}</AsOnSite>
      <div className="form-phone">
        <h2 className="desk-h">Και στο κινητό</h2>
        <AsOnSite className="form-cards form-cards--phone">{both}</AsOnSite>
      </div>
      {table && (
        <div className="form-day">
          <h2 className="desk-h">Και {theDay(day)} στο τραπέζι</h2>
          <div className="form-table" aria-hidden="true">
            {table.map((other) => <DishPic key={other.slug} dish={other} />)}
            <DishPic dish={{ ...one, photo: dish.photo, drawn: dish.drawn }} />
          </div>
        </div>
      )}
    </aside>
  );
}
