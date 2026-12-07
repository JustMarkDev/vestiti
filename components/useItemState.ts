"use client";

import { useOptimistic, useTransition } from "react";
import { setBudget, setColor, setNote, setPaid, setQty, setStatus, setVariant } from "@/lib/actions";
import { qtyPatch, statusPatch, type StatePatch } from "@/lib/plan";
import type { Attrs, UserState, UserStatus } from "@/lib/types";

/** Stato di un capo con aggiornamento immediato; il salvataggio sul database avviene in background. */
export function useItemState(initial: UserState) {
  const [state, apply] = useOptimistic(initial, (s: UserState, patch: StatePatch) => ({ ...s, ...patch }));
  const [pending, start] = useTransition();
  const slug = initial.slug;
  const run = (patch: StatePatch, action: () => Promise<void>) =>
    start(async () => {
      apply(patch);
      await action();
    });

  return {
    state,
    pending,
    status: (st: UserStatus, reason?: string | null) =>
      run(statusPatch(state, st, reason), () => setStatus(slug, st, reason)),
    qty: (q: number) => run(qtyPatch(state, q), () => setQty(slug, q)),
    /** salva variante e colore insieme, in una sola transizione */
    choose: (variant: Attrs | null, color: string | null) =>
      start(async () => {
        apply({ variant, color });
        await setVariant(slug, variant);
        await setColor(slug, color);
      }),
    budget: (b: number | null) => run({ budget: b }, () => setBudget(slug, b)),
    paid: (v: number | null) => run({ paid: v }, () => setPaid(slug, v)),
    note: (n: string) => run({ note: n.trim() || null }, () => setNote(slug, n)),
  };
}
