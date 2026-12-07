"use client";

import { useMemo, useState } from "react";
import type { CardData } from "@/lib/cards";
import { COLOR_ORDER, VALUE_LABEL, type Attrs, type Axis, type Product } from "@/lib/types";
import { applyTags, axisValues, colorFamilies, resolve, type Tags } from "@/lib/variants";

type Sel = { attrs: Attrs; family: string | null; must?: Axis; productId?: string };

/** Variante, colore e prodotto scelti per una card: parte da quanto salvato (o consigliato) e si aggiorna subito. */
export function useSelection(
  card: CardData,
  state: { variant: Attrs | null; color: string | null },
  save: (variant: Attrs | null, color: string | null) => void,
  tags?: Tags,
) {
  const [sel, setSel] = useState<Sel>(() => ({
    attrs: { ...card.preferred, ...state.variant },
    family: state.color,
  }));

  const pool: Product[] = useMemo(() => {
    const filtered = applyTags(card.products, tags);
    return filtered.length ? filtered : card.products;
  }, [card.products, tags]);

  const r = useMemo(() => {
    // un prodotto scelto a mano dalla lista vale finché non cambi variante o colore
    const forced = sel.productId ? pool.find((p) => p.id === sel.productId) : undefined;
    if (forced) {
      const color = forced.colors.find((c) => c.family === sel.family) ?? forced.colors[0];
      const attrs: Attrs = {};
      for (const a of card.axes) if (forced.attrs[a] !== undefined) attrs[a] = forced.attrs[a];
      return { product: forced, attrs, color, family: color.family };
    }
    return resolve(pool, card.axes, sel.attrs, sel.family, card.budget, sel.must);
  }, [pool, card.axes, sel, card.budget]);

  const options = (axis: Axis) => axisValues(pool, axis, Object.keys(VALUE_LABEL[axis]));
  const families = r
    ? colorFamilies(pool, card.axes, r.attrs).sort((a, b) => COLOR_ORDER.indexOf(a) - COLOR_ORDER.indexOf(b))
    : [];

  const commit = (next: Sel) => {
    const nr = resolve(pool, card.axes, next.attrs, next.family, card.budget, next.must);
    if (!nr) return;
    setSel({ attrs: nr.attrs, family: nr.family });
    save(nr.attrs, nr.family);
  };

  return {
    resolved: r,
    options,
    families,
    pool,
    setAxis: (axis: Axis, value: string) =>
      commit({ attrs: { ...(r?.attrs ?? sel.attrs), [axis]: value }, family: r?.family ?? sel.family, must: axis }),
    setFamily: (family: string) => commit({ attrs: r?.attrs ?? sel.attrs, family }),
    /** passa a un prodotto preciso della lista */
    pick: (p: Product) => {
      const attrs: Attrs = {};
      for (const a of card.axes) if (p.attrs[a] !== undefined) attrs[a] = p.attrs[a];
      const fam = p.colors.find((c) => c.family === (r?.family ?? sel.family))?.family ?? p.colors[0].family;
      setSel({ attrs, family: fam, productId: p.id });
      save(attrs, fam);
    },
  };
}
