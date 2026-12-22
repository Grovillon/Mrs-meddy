"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { dayName, dayShort } from "@/lib/admin/greek";
import { priceFrom } from "@/lib/admin/dish-words";
import { categories } from "@/lib/data/categories";
import { WEEKDAYS } from "@/lib/days";
import type { CategorySlug, Weekday } from "@/lib/types";
import { useDesk } from "./desk";

/** What can be written about a dish. The panel beside the list and the whole form are made of the same ones. */

export function Words({ label, more, hint, value, onChange, long = false, english = true, most = 300, placeholder, className }: {
  label: string;
  /** Said more quietly, after the label. */
  more?: string;
  /** And underneath. */
  hint?: string;
  value: string | undefined;
  onChange: (value: string) => void;
  long?: boolean;
  english?: boolean;
  most?: number;
  placeholder?: string;
  className?: string;
}) {
  const box = {
    className: `desk-box ${className ?? ""}`,
    lang: english ? "en" : "el",
    maxLength: most,
    placeholder,
    value: value ?? "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
  };
  return (
    <label className="desk-field">
      <b>{label} {more && <i>{more}</i>}</b>
      {long ? <textarea rows={2} {...box} /> : <input type="text" autoComplete="off" {...box} />}
      {hint && <span className="desk-hint">{hint}</span>}
    </label>
  );
}

export function Price({ value = 0, onChange }: { value: number | undefined; onChange: (price: number | undefined) => void }) {
  const write = (price: number) => (price ? price.toFixed(2) : "");
  /* What is being typed is kept as it is: "6," is not quite a price yet. */
  const [text, setText] = useState(write(value));
  const typed = priceFrom(text);
  if ((typed ?? 0) !== value) setText(write(value)); /* it was changed from elsewhere, or taken back */
  const wrong = Boolean(text.trim()) && !typed;
  return (
    <label className="desk-field">
      <b>Τιμή</b>
      <span className="price">
        <span aria-hidden="true">£</span>
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          className="desk-box"
          aria-label="Τιμή σε λίρες"
          aria-invalid={wrong}
          value={text}
          onChange={(e) => { setText(e.target.value); onChange(priceFrom(e.target.value)); }}
          onBlur={() => typed && setText(write(typed))}
        />
      </span>
    </label>
  );
}

export function Where({ label, value, onChange }: { label: string; value: CategorySlug[]; onChange: (value: CategorySlug[]) => void }) {
  const { category } = useDesk();
  return (
    <fieldset className="desk-field">
      <legend className="desk-label">{label}</legend>
      <div className="desk-ticks">
        {categories.map(({ slug }) => (
          <label key={slug} className="desk-tick">
            <input
              type="checkbox"
              checked={value.includes(slug)}
              onChange={(e) => onChange(categories.map((one) => one.slug).filter((one) => (one === slug ? e.target.checked : value.includes(one))))}
            />
            <Check size={14} strokeWidth={2.6} aria-hidden="true" />
            {category(slug)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Days({ label, more, value, onToggle }: { label: string; more?: string; value: Weekday[]; onToggle: (day: Weekday) => void }) {
  return (
    <fieldset className="desk-field">
      <legend className="desk-label">{label} {more && <i>{more}</i>}</legend>
      <div className="desk-week">
        {WEEKDAYS.map((day) => (
          <label key={day} className="desk-tick" title={`Κάθε ${dayName(day)}`}>
            <input type="checkbox" aria-label={`Κάθε ${dayName(day)}`} checked={value.includes(day)} onChange={() => onToggle(day)} />
            {dayShort(day)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
