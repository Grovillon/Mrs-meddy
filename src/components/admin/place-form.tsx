"use client";

import { X } from "lucide-react";
import { dayName } from "@/lib/admin/greek";
import { isHalf, looksRight, wholeLink, type PlaceLine } from "@/lib/admin/place";
import { useWordEdits } from "@/lib/admin/use-word-edits";
import type { Place } from "@/lib/types";

const LINES: { line: PlaceLine; label: string; type?: string; most?: number }[] = [
  { line: "phone", label: "Τηλέφωνο", type: "tel" },
  { line: "email", label: "Email", type: "email" },
  { line: "street", label: "Οδός και αριθμός" },
  { line: "city", label: "Πόλη" },
  { line: "postcode", label: "Ταχυδρομικός κώδικας" },
];
const LINKS = [
  { line: "instagram", label: "Instagram" },
  { line: "facebook", label: "Facebook" },
  { line: "tiktok", label: "TikTok" },
] as const;

/** Where the kitchen is, when it is open and how to reach it. */
export function PlaceForm() {
  const { place, changePlace } = useWordEdits();
  const [monday] = place.hours;
  const changeDay = (i: number, times: { open?: string; close?: string }) =>
    changePlace({
      hours: place.hours.map((one, k) => {
        if (k !== i) return one;
        const { open, close } = { ...one, ...times };
        return { day: one.day, ...(open && { open }), ...(close && { close }) };
      }),
    });

  const box = (line: PlaceLine, label: string, type = "text", tidy?: (typed: string) => string) => (
    <label key={line} className={`desk-field words-${line}`}>
      <b>{label}</b>
      <input
        type={type}
        lang="en"
        className="desk-box"
        autoComplete="off"
        maxLength={160}
        value={place[line]}
        aria-invalid={!looksRight(place, line)}
        onChange={(e) => changePlace({ [line]: e.target.value } as Partial<Place>)}
        onBlur={tidy && (() => changePlace({ [line]: tidy(place[line]) } as Partial<Place>))}
      />
    </label>
  );

  return (
    <section className="words-form" aria-labelledby="place-title">
      <h2 id="place-title" className="desk-h">Ώρες, διεύθυνση, τηλέφωνο</h2>
      <p className="desk-soft">Φαίνονται στο κάτω μέρος κάθε σελίδας και στο Contact. Ό,τι αφήσεις κενό δεν φαίνεται.</p>

      <div className="words-panel words-place">
        <div>
          <h3 className="desk-label">Ώρες</h3>
          <ul className="words-hours">
            {place.hours.map((one, i) => (
              <li key={one.day}>
                <span>{dayName(one.day)}</span>
                <input type="time" className="desk-box" aria-label={`${dayName(one.day)}, ανοίγει`} aria-invalid={isHalf(one) && !one.open} value={one.open ?? ""} onChange={(e) => changeDay(i, { open: e.target.value })} />
                <span aria-hidden="true">–</span>
                <input type="time" className="desk-box" aria-label={`${dayName(one.day)}, κλείνει`} aria-invalid={isHalf(one) && !one.close} value={one.close ?? ""} onChange={(e) => changeDay(i, { close: e.target.value })} />
                {one.open || one.close ? (
                  <button type="button" aria-label={`${dayName(one.day)}: κλειστά`} title="Κλειστά" onClick={() => changeDay(i, { open: "", close: "" })}><X size={16} strokeWidth={2.2} /></button>
                ) : (
                  <em>κλειστά</em>
                )}
              </li>
            ))}
          </ul>
          <button type="button" className="desk-link" disabled={isHalf(monday)} onClick={() => changePlace({ hours: place.hours.map(({ day }) => ({ ...monday, day })) })}>Βάλε παντού τις ώρες της Δευτέρας</button>
          <p className="desk-hint">Αν δεν έχει ώρες καμία μέρα, δεν φαίνονται καθόλου.</p>
        </div>
        <div className="words-lines">
          {LINES.map(({ line, label, type }) => box(line, label, type))}
          {LINKS.map(({ line, label }) => box(line, label, "text", (typed) => wholeLink(line, typed)))}
        </div>
      </div>
    </section>
  );
}
