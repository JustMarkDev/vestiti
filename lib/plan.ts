// Logica pura (senza database) di armadio, wishlist, consigliati e budget: testabile da sola.
import type { Item, UserState, UserStatus } from "./types.ts";

export type PriceMap = Record<string, { min: number; target: number; max: number } | null>;

export const defaultState = (i: Pick<Item, "slug">): UserState => ({
  slug: i.slug,
  status: "none",
  qtyOwned: 0,
  color: null,
  variant: null,
  budget: null,
  paid: null,
  note: null,
  reason: null,
});

/**
 * Tre cose distinte:
 * - il mio armadio: ciò che ho (status «owned»);
 * - la wishlist: ciò che ho scelto io (status «wishlist»), parte vuota;
 * - i consigliati: un'etichetta del capo (tier base o completa) che dice cosa ti suggerisco per un armadio completo.
 */
export const isRecommended = (i: Pick<Item, "tier">) => i.tier !== "catalogo";
export const isOwned = (s: UserState) => s.status === "owned" && s.qtyOwned > 0;
export const isWishlist = (s: UserState) => s.status === "wishlist";

/** Consigliato e ancora da prendere: non scartato e non ne hai già abbastanza. */
export const needsRecommended = (i: Pick<Item, "tier" | "qty">, s: UserState) =>
  isRecommended(i) && s.status !== "disliked" && s.qtyOwned < i.qty;

/** Priorità di ordinamento: i consigliati prima (base prima di completa), poi il resto. */
export const priority = (i: Pick<Item, "tier">) => (i.tier === "core" ? 0 : i.tier === "utile" ? 1 : 2);

export type Money = { min: number; target: number; max: number };
const zero = (): Money => ({ min: 0, target: 0, max: 0 });
const add = (m: Money, p: Money | null, n: number) => {
  if (!p) return;
  m.min += p.min * n;
  m.target += p.target * n;
  m.max += p.max * n;
};

export type Summary = {
  armadio: { items: number; pieces: number };
  wishlist: { items: number; toSpend: Money };
  recommended: { items: number; pieces: number; ownedPieces: number; toSpend: Money };
  spent: number;
  disliked: number;
};

export function summarize(items: Item[], states: Record<string, UserState>, prices: PriceMap = {}): Summary {
  const out: Summary = {
    armadio: { items: 0, pieces: 0 },
    wishlist: { items: 0, toSpend: zero() },
    recommended: { items: 0, pieces: 0, ownedPieces: 0, toSpend: zero() },
    spent: 0,
    disliked: 0,
  };
  for (const i of items) {
    const s = Object.hasOwn(states, i.slug) ? states[i.slug] : defaultState(i);
    const price = Object.hasOwn(prices, i.slug) ? (prices[i.slug] ?? null) : null;
    if (s.status === "disliked") out.disliked++;
    if (s.paid) out.spent += s.paid;
    if (isOwned(s)) {
      out.armadio.items++;
      out.armadio.pieces += s.qtyOwned;
    }
    if (isWishlist(s)) {
      out.wishlist.items++;
      add(out.wishlist.toSpend, price, 1);
    }
    if (isRecommended(i) && s.status !== "disliked") {
      out.recommended.items++;
      out.recommended.pieces += i.qty;
      out.recommended.ownedPieces += Math.min(s.qtyOwned, i.qty);
      add(out.recommended.toSpend, price, Math.max(0, i.qty - s.qtyOwned));
    }
  }
  return out;
}

export const eur = (n: number) =>
  new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: n % 1 === 0 ? 0 : 2,
  }).format(n);

export const MONTHS = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"] as const;
export const MONTHS_FULL = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre",
] as const;

// ---- cambi di stato: puri, usati sia dalle azioni server sia dall'aggiornamento immediato della UI ----

export type StatePatch = Partial<Omit<UserState, "slug">>;

export function statusPatch(s: UserState, status: UserStatus, reason?: string | null): StatePatch {
  return {
    status,
    // «Ce l'ho» implica almeno un pezzo; negli altri stati i pezzi si azzerano (tranne scartato)
    qtyOwned: status === "owned" ? Math.max(1, s.qtyOwned) : status === "disliked" ? s.qtyOwned : 0,
    reason: status === "disliked" ? (reason ?? s.reason ?? null) : null,
  };
}

export function qtyPatch(s: UserState, qty: number): StatePatch {
  const q = Math.max(0, Math.min(99, Math.trunc(qty)));
  const status = q > 0 ? "owned" : s.status === "owned" ? "none" : s.status;
  return {
    qtyOwned: q,
    status,
    reason: status === "disliked" ? s.reason : null,
  };
}
