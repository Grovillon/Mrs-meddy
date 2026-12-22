"use client";

import { useId } from "react";

/** One of two or three: pressing one lets go of the other. */
export function Seg<T extends string>({ label, value, options, onChange, className }: {
  /** For screen readers: what is being chosen. */
  label: string;
  value: T;
  options: { value: T; label: string; disabled?: boolean }[];
  onChange: (value: T) => void;
  className?: string;
}) {
  const name = useId();
  return (
    <div role="radiogroup" aria-label={label} className={`desk-seg ${className ?? ""}`}>
      {options.map((option) => (
        <label key={option.value}>
          <input type="radio" name={name} checked={option.value === value} disabled={option.disabled} onChange={() => onChange(option.value)} />
          {option.label}
        </label>
      ))}
    </div>
  );
}
