import { expect, test } from "bun:test";
import fc from "fast-check";
import {
  defaultState,
  isOwned,
  isRecommended,
  isWishlist,
  needsRecommended,
  priority,
  qtyPatch,
  statusPatch,
  summarize,
  type PriceMap,
} from "./plan.ts";
import type { GroupKey, Item, Tier, UserState, UserStatus } from "./types.ts";

const statusArb = fc.constantFrom<UserStatus>("none", "wishlist", "owned", "disliked");
const tierArb = fc.constantFrom<Tier>("core", "utile", "catalogo");
const groupArb = fc.constantFrom<GroupKey>("top", "maglieria", "bottom", "capispalla", "scarpe", "accessori", "intimo");
const qtyArb = fc.integer({ min: 0, max: 99 });
const slugArb = fc.string({ minLength: 1, maxLength: 24 });
const optionalText = fc.option(fc.string({ maxLength: 30 }), { nil: null });
const paidArb = fc.option(
  fc.integer({ min: 0, max: 100_000 }).map((n) => n / 100),
  { nil: null },
);

const itemArb = fc
  .record({
    slug: slugArb,
    tier: tierArb,
    group: groupArb,
    qty: fc.integer({ min: 1, max: 12 }),
  })
  .map((p): Item => ({
    slug: p.slug,
    name: `Capo ${p.slug}`,
    group: p.group,
    tier: p.tier,
    qty: p.qty,
    axes: [],
    tagline: "tagline",
    colors: [],
    seasons: ["estate"],
    buyMonths: [1],
    buyNote: "",
    fit: "",
    materials: { ideali: ["cotone"], accettabili: [], evita: [] },
    specs: [],
    construction: [],
    redFlags: [],
  }));

const stateArb = (slug: string) =>
  fc
    .record({
      status: statusArb,
      qtyOwned: qtyArb,
      color: optionalText,
      variant: fc.constant(null),
      budget: fc.option(fc.integer({ min: 0, max: 500 }), { nil: null }),
      paid: paidArb,
      note: optionalText,
      reason: optionalText,
    })
    .map((s): UserState => ({ ...s, slug }));

const priceArb = fc
  .tuple(fc.integer({ min: 0, max: 1000 }), fc.integer({ min: 0, max: 200 }), fc.integer({ min: 0, max: 200 }))
  .map(([min, a, b]) => ({ min, target: min + a, max: min + a + b }));

/** Un catalogo piccolo con stati (a volte assenti) e prezzi (a volte assenti) per ogni capo. */
const scenarioArb = fc.uniqueArray(itemArb, { maxLength: 6, selector: (i) => i.slug }).chain((items) =>
  fc
    .tuple(
      fc.array(fc.option(stateArb(""), { nil: null }), { minLength: items.length, maxLength: items.length }),
      fc.array(fc.option(priceArb, { nil: null }), { minLength: items.length, maxLength: items.length }),
    )
    .map(([states, prices]) => {
      const statesBySlug: Record<string, UserState> = Object.create(null);
      const pricesBySlug: PriceMap = Object.create(null);
      items.forEach((item, n) => {
        const state = states[n];
        if (state) statesBySlug[item.slug] = { ...state, slug: item.slug };
        pricesBySlug[item.slug] = prices[n];
      });
      return { items, states: statesBySlug, prices: pricesBySlug };
    }),
);

test("defaultState è uno stato vuoto e valido", () => {
  fc.assert(
    fc.property(slugArb, (slug) => {
      const s = defaultState({ slug });
      expect(s).toEqual({
        slug,
        status: "none",
        qtyOwned: 0,
        color: null,
        variant: null,
        budget: null,
        paid: null,
        note: null,
        reason: null,
      });
      expect(isOwned(s)).toBe(false);
      expect(isWishlist(s)).toBe(false);
    }),
  );
});

test("isRecommended, priority e needsRecommended seguono il tier e le quantità", () => {
  fc.assert(
    fc.property(itemArb, statusArb, qtyArb, (item, status, qtyOwned) => {
      const s: UserState = { ...defaultState(item), status, qtyOwned };
      expect(isRecommended(item)).toBe(item.tier !== "catalogo");
      expect(priority(item)).toBe(item.tier === "core" ? 0 : item.tier === "utile" ? 1 : 2);
      expect(needsRecommended(item, s)).toBe(item.tier !== "catalogo" && status !== "disliked" && qtyOwned < item.qty);
      if (item.tier === "catalogo") expect(needsRecommended(item, s)).toBe(false);
      if (status === "disliked") expect(needsRecommended(item, s)).toBe(false);
    }),
  );
});

test("statusPatch mantiene stati coerenti con pezzi e motivo", () => {
  fc.assert(
    fc.property(itemArb, statusArb, qtyArb, statusArb, optionalText, (item, current, qtyOwned, next, reason) => {
      const s: UserState = { ...defaultState(item), status: current, qtyOwned, reason: reason ?? null };
      const patch = statusPatch(s, next, reason);
      expect(Object.keys(patch).sort()).toEqual(["qtyOwned", "reason", "status"]);
      expect(patch.status).toBe(next);

      const q = patch.qtyOwned!;
      expect(Number.isInteger(q)).toBe(true);
      expect(q).toBeGreaterThanOrEqual(0);
      if (next === "owned") expect(q).toBeGreaterThanOrEqual(1);
      else if (next === "disliked") expect(q).toBe(qtyOwned);
      else expect(q).toBe(0);

      if (next === "disliked") expect(patch.reason).toBe(reason ?? s.reason ?? null);
      else expect(patch.reason).toBeNull();

      const after = { ...s, ...patch, slug: item.slug };
      expect(isOwned(after)).toBe(next === "owned");
      expect(isWishlist(after)).toBe(next === "wishlist");
    }),
  );
});

test("qtyPatch limita la quantità a 0..99 e sceglie lo stato giusto", () => {
  fc.assert(
    fc.property(
      itemArb,
      statusArb,
      qtyArb,
      fc.double({ min: -1e6, max: 1e6, noNaN: true, noDefaultInfinity: true }),
      (item, status, qtyOwned, requested) => {
        const s: UserState = { ...defaultState(item), status, qtyOwned };
        const patch = qtyPatch(s, requested);
        const expected = Math.max(0, Math.min(99, Math.trunc(requested)));
        expect(patch.qtyOwned).toBe(expected);
        if (expected > 0) expect(patch.status).toBe("owned");
        else if (status === "owned") expect(patch.status).toBe("none");
        else expect(patch.status).toBe(status);
        expect(Number.isInteger(patch.qtyOwned)).toBe(true);
      },
    ),
  );
});

test("summarize conta armadio, wishlist, consigliati e spesa senza derive", () => {
  fc.assert(
    fc.property(scenarioArb, ({ items, states, prices }) => {
      const summary = summarize(items, states, prices);

      const owned = items.filter((i) => {
        const s = states[i.slug] ?? defaultState(i);
        return isOwned(s);
      });
      const wishlist = items.filter((i) => isWishlist(states[i.slug] ?? defaultState(i)));
      const recommended = items.filter(
        (i) => isRecommended(i) && (states[i.slug] ?? defaultState(i)).status !== "disliked",
      );

      expect(summary.armadio.items).toBe(owned.length);
      expect(summary.armadio.pieces).toBe(owned.reduce((n, i) => n + (states[i.slug]?.qtyOwned ?? 0), 0));
      expect(summary.wishlist.items).toBe(wishlist.length);
      expect(summary.recommended.items).toBe(recommended.length);
      expect(summary.recommended.pieces).toBe(recommended.reduce((n, i) => n + i.qty, 0));
      expect(summary.recommended.ownedPieces).toBe(
        recommended.reduce((n, i) => n + Math.min((states[i.slug] ?? defaultState(i)).qtyOwned, i.qty), 0),
      );
      expect(summary.recommended.ownedPieces).toBeLessThanOrEqual(summary.recommended.pieces);
      expect(summary.disliked).toBe(
        items.filter((i) => (states[i.slug] ?? defaultState(i)).status === "disliked").length,
      );
      expect(summary.spent).toBeCloseTo(
        items.reduce((n, i) => n + ((states[i.slug] ?? defaultState(i)).paid ?? 0), 0),
        9,
      );

      for (const key of ["min", "target", "max"] as const) {
        expect(Number.isFinite(summary.wishlist.toSpend[key])).toBe(true);
        expect(Number.isFinite(summary.recommended.toSpend[key])).toBe(true);
      }
      expect(summary.wishlist.toSpend.min).toBeLessThanOrEqual(summary.wishlist.toSpend.target);
      expect(summary.wishlist.toSpend.target).toBeLessThanOrEqual(summary.wishlist.toSpend.max);
      expect(summary.recommended.toSpend.min).toBeLessThanOrEqual(summary.recommended.toSpend.target);
      expect(summary.recommended.toSpend.target).toBeLessThanOrEqual(summary.recommended.toSpend.max);

      const sum = (list: Item[], n: (i: Item) => number) => list.reduce((total, i) => total + n(i), 0);
      const money = (list: Item[], k: "min" | "target" | "max") =>
        sum(list, (i) => {
          const p = prices[i.slug];
          return p ? p[k] : 0;
        });
      expect(summary.wishlist.toSpend.target).toBeCloseTo(money(wishlist, "target"), 9);
      expect(summary.recommended.toSpend.target).toBeCloseTo(
        sum(recommended, (i) => {
          const p = prices[i.slug];
          const missing = Math.max(0, i.qty - (states[i.slug] ?? defaultState(i)).qtyOwned);
          return p ? p.target * missing : 0;
        }),
        9,
      );
      for (const k of ["min", "target", "max"] as const) {
        expect(summary.recommended.toSpend[k]).toBeGreaterThanOrEqual(0);
        expect(summary.wishlist.toSpend[k]).toBeGreaterThanOrEqual(0);
      }
    }),
  );
});
