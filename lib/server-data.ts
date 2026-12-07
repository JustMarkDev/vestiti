import "server-only";
import { priceFor } from "./catalog.ts";
import { ITEMS } from "./data/index.ts";
import { toCard } from "./cards.ts";
import { defaultState, summarize, type PriceMap } from "./plan.ts";
import { getStates } from "./store.ts";

export function loadAll() {
  const states = getStates();
  const cards = ITEMS.map((i) => toCard(i, states[i.slug] ?? defaultState(i)));
  const prices: PriceMap = {};
  for (const i of ITEMS) prices[i.slug] = priceFor(i, states[i.slug] ?? defaultState(i));
  return { states, cards, prices, summary: summarize(ITEMS, states, prices) };
}

export const currentMonth = () => new Date().getMonth() + 1;
