"use client";

import { COLOR_FAMILIES } from "@/lib/types";

/** Campioni di colore: uno per famiglia, tra quelle disponibili per la variante scelta. */
export default function Swatches({
  families,
  value,
  onChange,
  max,
  label = "Colore",
}: {
  families: string[];
  value: string;
  onChange: (family: string) => void;
  max?: number;
  label?: string;
}) {
  const shown = max ? families.slice(0, max) : families;
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap items-center gap-2.5">
      {shown.map((f) => {
        const fam = COLOR_FAMILIES[f] ?? COLOR_FAMILIES.multi;
        return (
          <button
            key={f}
            type="button"
            role="radio"
            aria-checked={f === value}
            aria-label={fam.label}
            title={fam.label}
            className="swatch"
            style={{ backgroundColor: fam.hex }}
            onClick={() => onChange(f)}
          />
        );
      })}
      {max && families.length > max && <span className="text-xs text-muted">+{families.length - max}</span>}
    </div>
  );
}
