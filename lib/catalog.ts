// Prodotti veri (letti dai siti dei negozi) e funzioni per sceglierne uno in base a variante, colore e budget.
import { budgetOf } from "./data/budgets.ts";
import PRODUCTS from "./data/products.json";
import type { Attrs, Item, Product, UserState } from "./types.ts";
import { resolve } from "./variants.ts";

const BY_ITEM: Record<string, Product[]> = Object.create(null);
for (const p of PRODUCTS as unknown as Product[]) (BY_ITEM[p.item] ??= []).push(p);

export const productsOf = (slug: string): Product[] => BY_ITEM[slug] ?? [];
export const productCount = () => (PRODUCTS as unknown as Product[]).length;

export const budgetFor = (item: Pick<Item, "slug" | "group">, state?: Pick<UserState, "budget"> | null): number =>
  state?.budget ?? budgetOf(item.slug, item.group);

/** Variante voluta: quella scelta, altrimenti quella consigliata. */
export const wantedAttrs = (item: Pick<Item, "preferred">, state?: Pick<UserState, "variant"> | null): Attrs => ({
  ...item.preferred,
  ...state?.variant,
});

export type PriceRange = { min: number; target: number; max: number; count: number };

/** Prezzo di una tipologia con la variante, il colore e il budget in uso; null se non ci sono prodotti. */
export function priceFor(
  item: Pick<Item, "slug" | "group" | "axes" | "preferred">,
  state?: UserState | null,
): PriceRange | null {
  const list = productsOf(item.slug);
  const r = resolve(list, item.axes, wantedAttrs(item, state), state?.color ?? null, budgetFor(item, state));
  if (!r) return null;
  const same = list.filter((p) => item.axes.every((a) => p.attrs[a] === r.product.attrs[a]));
  const prices = (same.length ? same : list).map((p) => p.price);
  return { min: Math.min(...prices), target: r.product.price, max: Math.max(...prices), count: prices.length };
}
