import { expect, test } from "bun:test";
import { ITEMS, ITEM_BY_SLUG } from "./data/index.ts";
import { defaultState, isRecommended, needsRecommended, qtyPatch, statusPatch, summarize } from "./plan.ts";

test("i consigliati sono un'etichetta del capo: nessuno è in armadio o in wishlist all'inizio", () => {
  const s = summarize(ITEMS, {});
  expect(s.armadio.items).toBe(0);
  expect(s.wishlist.items).toBe(0);
  expect(s.recommended.items).toBeGreaterThan(5);
});

test("un capo del solo catalogo non è consigliato", () => {
  const cargo = ITEM_BY_SLUG["cargo"];
  expect(cargo.tier).toBe("catalogo");
  expect(isRecommended(cargo)).toBe(false);
  expect(needsRecommended(cargo, defaultState(cargo))).toBe(false);
});

test("un consigliato smette di servire quando ne hai abbastanza, o se lo scarti", () => {
  const t = ITEM_BY_SLUG["tshirt"];
  expect(needsRecommended(t, defaultState(t))).toBe(true);
  expect(needsRecommended(t, { ...defaultState(t), status: "owned", qtyOwned: t.qty })).toBe(false);
  expect(needsRecommended(t, { ...defaultState(t), status: "disliked" })).toBe(false);
});

test("wishlist e armadio sono distinti", () => {
  const c = ITEM_BY_SLUG["cargo"];
  const prices = { cargo: { min: 40, target: 50, max: 60 } };
  const w = summarize(ITEMS, { cargo: { ...defaultState(c), status: "wishlist" } }, prices);
  expect(w.wishlist.items).toBe(1);
  expect(w.wishlist.toSpend.target).toBe(50);
  expect(w.armadio.items).toBe(0);
  const o = summarize(ITEMS, { cargo: { ...defaultState(c), status: "owned", qtyOwned: 1 } }, prices);
  expect(o.armadio.items).toBe(1);
  expect(o.wishlist.items).toBe(0);
});

test("i pezzi presi riducono la spesa dei consigliati", () => {
  const t = ITEM_BY_SLUG["tshirt"];
  const prices = { tshirt: { min: 10, target: 20, max: 30 } };
  const none = summarize([t], {}, prices);
  const two = summarize([t], { tshirt: { ...defaultState(t), status: "owned", qtyOwned: 2 } }, prices);
  expect(none.recommended.toSpend.target - two.recommended.toSpend.target).toBeCloseTo(40, 9);
  expect(two.recommended.ownedPieces).toBe(2);
});

test("non si conta più dell'obiettivo", () => {
  const t = ITEM_BY_SLUG["tshirt"];
  const s = summarize([t], { tshirt: { ...defaultState(t), status: "owned", qtyOwned: 9 } });
  expect(s.recommended.ownedPieces).toBe(t.qty);
});

test("cambi di stato", () => {
  const s = defaultState({ slug: "x" });
  expect(statusPatch(s, "owned")).toMatchObject({ status: "owned", qtyOwned: 1 });
  expect(statusPatch({ ...s, status: "owned", qtyOwned: 3 }, "wishlist")).toMatchObject({
    status: "wishlist",
    qtyOwned: 0,
  });
  expect(qtyPatch({ ...s, status: "owned", qtyOwned: 1 }, 0)).toMatchObject({ status: "none", qtyOwned: 0 });
});

test("aggiungere pezzi a un capo scartato lo rende posseduto e dimentica il motivo", () => {
  const s = { ...defaultState({ slug: "x" }), status: "disliked" as const, reason: "size" };
  const patch = qtyPatch(s, 1);
  expect(patch).toMatchObject({ status: "owned", qtyOwned: 1, reason: null });
  expect({ ...s, ...patch }.reason).toBeNull();
});

test("uscire dall'armadio dimentica il totale speso e la spesa conta solo i capi posseduti", () => {
  const t = ITEM_BY_SLUG["tshirt"];
  const owned = { ...defaultState(t), status: "owned" as const, qtyOwned: 1, paid: 50 };
  expect(statusPatch(owned, "none").paid).toBeNull();
  expect(statusPatch(owned, "wishlist").paid).toBeNull();
  expect(statusPatch(owned, "disliked").paid).toBeNull();
  expect(qtyPatch(owned, 0).paid).toBeNull();
  expect(summarize([t], { tshirt: owned }).spent).toBe(50);
  expect(summarize([t], { tshirt: { ...owned, status: "none", qtyOwned: 0 } }).spent).toBe(0);
});
