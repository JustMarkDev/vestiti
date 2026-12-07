import { budgetFor, productsOf } from "./catalog.ts";
import { budgetOf } from "./data/budgets.ts";
import { ITEM_BY_SLUG } from "./data/index.ts";
import type { Attrs, Axis, GroupKey, Item, Product, Tier, UserState } from "./types.ts";

/** Tutto ciò che serve a disegnare una card e a cambiare variante, colore e prodotto senza ricaricare la pagina. */
export type CardData = {
  slug: string;
  name: string;
  group: GroupKey;
  tier: Tier;
  qty: number;
  tagline: string;
  colorPlan?: string;
  axes: Axis[];
  preferred?: Attrs;
  /** budget massimo in uso (scelto da te o predefinito) */
  budget: number;
  /** budget predefinito per questa tipologia */
  defaultBudget: number;
  products: Product[];
  alt: { slug: string; name: string }[];
  state: UserState;
};

export function toCard(i: Item, state: UserState): CardData {
  return {
    slug: i.slug,
    name: i.name,
    group: i.group,
    tier: i.tier,
    qty: i.qty,
    tagline: i.tagline,
    colorPlan: i.colorPlan,
    axes: i.axes,
    preferred: i.preferred,
    budget: budgetFor(i, state),
    defaultBudget: budgetOf(i.slug, i.group),
    products: productsOf(i.slug),
    alt: (i.alt ?? [])
      .map((s) => ITEM_BY_SLUG[s])
      .filter(Boolean)
      .map((a) => ({ slug: a.slug, name: a.name })),
    state,
  };
}
