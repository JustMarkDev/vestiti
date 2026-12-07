import type { GroupKey, Item } from "../types.ts";
import { TOP } from "./items/top.ts";
import { MAGLIERIA } from "./items/maglieria.ts";
import { BOTTOM } from "./items/bottom.ts";
import { CAPISPALLA } from "./items/capispalla.ts";
import { SCARPE } from "./items/scarpe.ts";
import { ACCESSORI } from "./items/accessori.ts";
import { INTIMO } from "./items/intimo.ts";
import { NUOVI } from "./items/nuovi.ts";

export { GROUPS, C } from "./palette.ts";
export { CARE } from "./care.ts";
export { SHOPS } from "./shops.ts";

export const ITEMS: Item[] = [
  ...TOP,
  ...MAGLIERIA,
  ...BOTTOM,
  ...CAPISPALLA,
  ...SCARPE,
  ...ACCESSORI,
  ...INTIMO,
  ...NUOVI,
];

export const ITEM_BY_SLUG: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.slug, i]));

export const itemsOfGroup = (g: GroupKey) => ITEMS.filter((i) => i.group === g);
