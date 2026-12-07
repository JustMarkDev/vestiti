"use server";

import { revalidatePath } from "next/cache";
import { ITEM_BY_SLUG } from "./data/index.ts";
import { defaultState, qtyPatch, statusPatch } from "./plan.ts";
import { getStates, savePatch, type Patch } from "./store.ts";
import { COLOR_FAMILIES, type Attrs, type UserState, type UserStatus } from "./types.ts";

const STATUSES: UserStatus[] = ["none", "wishlist", "owned", "disliked"];

function current(slug: string): UserState | null {
  const item = ITEM_BY_SLUG[slug];
  if (!item) return null;
  return getStates()[slug] ?? defaultState(item);
}

function apply(slug: string, patch: (s: UserState) => Patch) {
  const s = current(slug);
  if (!s) return;
  savePatch(slug, s, patch(s));
  revalidatePath("/", "layout");
}

export async function setStatus(slug: string, status: UserStatus, reason?: string | null) {
  if (!STATUSES.includes(status)) return;
  apply(slug, (s) => statusPatch(s, status, reason));
}

export async function setQty(slug: string, qty: number) {
  if (!Number.isFinite(qty)) return;
  apply(slug, (s) => qtyPatch(s, qty));
}

export async function setColor(slug: string, color: string | null) {
  if (!ITEM_BY_SLUG[slug] || (color !== null && !COLOR_FAMILIES[color])) return;
  apply(slug, () => ({ color }));
}

export async function setPaid(slug: string, paid: number | null) {
  if (paid !== null && (!Number.isFinite(paid) || paid < 0 || paid > 100000)) return;
  apply(slug, () => ({ paid }));
}

export async function setNote(slug: string, note: string) {
  const clean = note.trim().slice(0, 1000);
  apply(slug, () => ({ note: clean || null }));
}

export async function setVariant(slug: string, variant: Attrs | null) {
  const item = ITEM_BY_SLUG[slug];
  if (!item) return;
  // si salvano solo gli assi che la tipologia ha davvero
  const clean: Attrs = {};
  for (const a of item.axes) if (variant?.[a]) clean[a] = String(variant[a]).slice(0, 40);
  apply(slug, () => ({ variant: Object.keys(clean).length ? clean : null }));
}

export async function setBudget(slug: string, budget: number | null) {
  if (budget !== null && (!Number.isFinite(budget) || budget < 1 || budget > 5000)) return;
  apply(slug, () => ({ budget }));
}
