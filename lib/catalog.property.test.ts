import { expect, mock, test } from "bun:test";
import fc from "fast-check";
import { defaultState } from "./plan.ts";
import type { Attrs, Axis, Item, Product, ProductColor, UserState } from "./types.ts";

const item = (
  slug: string,
  group: Item["group"],
  tier: Item["tier"],
  qty: number,
  axes: Axis[],
  preferred?: Attrs,
): Item => ({
  slug,
  name: slug,
  group,
  tier,
  qty,
  axes,
  tagline: `${slug} tagline`,
  colors: [],
  preferred,
  seasons: ["estate"],
  buyMonths: [1],
  buyNote: "",
  fit: "",
  materials: { ideali: ["cotone"], accettabili: [], evita: [] },
  specs: [],
  construction: [],
  redFlags: [],
});

const color = (name: string): ProductColor => ({
  name,
  family: name,
  image: `https://example.com/${name}.jpg`,
});

const product = (id: string, slug: string, price: number, attrs: Attrs, colors: string[], basic = false): Product => ({
  id,
  retailer: "uniqlo",
  name: id,
  url: `https://example.com/${id}`,
  price,
  item: slug,
  attrs,
  materials: ["cotone"],
  pattern: "tinta-unita",
  gender: "unisex",
  colors: colors.map(color),
  basic,
  fetched: "2026-01-01",
});

const TEE = item("tee", "top", "core", 3, ["fit", "sleeve", "neck"], {
  fit: "regular",
  sleeve: "corta",
  neck: "girocollo",
});
const JEANS = item("jeans", "bottom", "utile", 2, ["fit", "length"], { fit: "straight", length: "lungo" });
const CARGO = item("cargo", "bottom", "catalogo", 1, []);
const ITEMS = [TEE, JEANS, CARGO];

// Prezzi tutti diversi: il prezzo identifica il prodotto scelto.
const PRODUCTS = [
  product("tee-slim", "tee", 15, { fit: "slim", sleeve: "corta", neck: "girocollo" }, ["nero"]),
  product("tee-regular", "tee", 20, { fit: "regular", sleeve: "corta", neck: "girocollo" }, ["bianco", "nero"], true),
  product("tee-long", "tee", 25, { fit: "regular", sleeve: "lunga", neck: "v" }, ["blu"]),
  product("tee-relaxed", "tee", 40, { fit: "relaxed", sleeve: "corta", neck: "girocollo" }, ["beige"]),
  product("jeans-slim", "jeans", 45, { fit: "slim", length: "lungo" }, ["nero"]),
  product("jeans-straight", "jeans", 50, { fit: "straight", length: "lungo" }, ["blu"], true),
  product("jeans-relaxed", "jeans", 65, { fit: "relaxed", length: "corto" }, ["beige"]),
  product("cargo-one", "cargo", 30, {}, ["nero"]),
];

const DEFAULT_BUDGETS: Record<string, number> = { tee: 30, jeans: 70, cargo: 60 };

// La property test usa un catalogo sintetico: verifica il filtro di catalog.ts senza dipendere dai dati reali.
await Promise.all([
  mock.module("./data/budgets.ts", () => ({
    budgetOf: (slug: string) => DEFAULT_BUDGETS[slug] ?? 100,
  })),
  mock.module("./data/products.json", () => ({ default: PRODUCTS })),
]);

const { budgetFor, priceFor, productCount, productsOf, wantedAttrs } = await import("./catalog.ts");

const itemBySlug = new Map(ITEMS.map((i) => [i.slug, i]));
const productByPrice = new Map(PRODUCTS.map((p) => [p.price, p]));
const axisArb = fc.constantFrom<Axis>("fit", "sleeve", "neck", "length");
const valueArb = fc.constantFrom(
  "slim",
  "regular",
  "relaxed",
  "straight",
  "corta",
  "lunga",
  "girocollo",
  "v",
  "lungo",
  "corto",
);
const attrsArb = fc.dictionary(axisArb, valueArb, { maxKeys: 4 });
const optionalAttrs = fc.option(attrsArb, { nil: null });

const stateArb = fc
  .record({
    status: fc.constantFrom<UserState["status"]>("none", "wishlist", "owned", "disliked"),
    qtyOwned: fc.integer({ min: 0, max: 20 }),
    variant: optionalAttrs,
    color: fc.option(fc.constantFrom("nero", "bianco", "blu", "beige", "viola"), { nil: null }),
    budget: fc.option(fc.integer({ min: 0, max: 500 }), { nil: null }),
    paid: fc.option(
      fc.integer({ min: 0, max: 50_000 }).map((n) => n / 100),
      { nil: null },
    ),
  })
  .map((s): UserState => ({ ...defaultState(TEE), ...s, note: null, reason: null }));

test("productsOf raggruppa i prodotti per capo e productCount conta tutto", () => {
  expect(productCount()).toBe(PRODUCTS.length);
  fc.assert(
    fc.property(fc.constantFrom(...ITEMS), (i) => {
      const list = productsOf(i.slug);
      expect(list.length).toBeGreaterThan(0);
      expect(list).toEqual(PRODUCTS.filter((p) => p.item === i.slug));
      for (const p of list) expect(p.item).toBe(i.slug);
    }),
  );
});

test("productsOf e priceFor non inventano prodotti per slug sconosciuti", () => {
  fc.assert(
    fc.property(
      fc.string({ minLength: 1, maxLength: 20 }).filter((s) => !itemBySlug.has(s)),
      (slug) => {
        expect(productsOf(slug)).toEqual([]);
        expect(priceFor({ ...TEE, slug }, null)).toBeNull();
      },
    ),
  );
});

test("budgetFor preferisce il budget scelto e ricade su quello predefinito", () => {
  fc.assert(
    fc.property(fc.constantFrom(...ITEMS), fc.option(fc.integer({ min: 0, max: 1000 }), { nil: null }), (i, budget) => {
      expect(budgetFor(i)).toBe(DEFAULT_BUDGETS[i.slug]);
      expect(budgetFor(i, null)).toBe(DEFAULT_BUDGETS[i.slug]);
      expect(budgetFor(i, { budget: null })).toBe(DEFAULT_BUDGETS[i.slug]);
      if (budget !== null) expect(budgetFor(i, { budget })).toBe(budget);
    }),
  );
});

test("wantedAttrs unisce le preferenze alla variante scelta, senza mutare gli input", () => {
  fc.assert(
    fc.property(attrsArb, optionalAttrs, (preferred, variant) => {
      const preferredBefore = { ...preferred };
      const variantBefore = variant ? { ...variant } : null;
      const out = wantedAttrs({ preferred }, { variant });
      expect(out).toEqual(variant ? { ...preferred, ...variant } : preferred);
      expect(preferred).toEqual(preferredBefore);
      if (variant && variantBefore) expect(variant).toEqual(variantBefore);
      for (const a of Object.keys(variant ?? {}) as Axis[]) expect(out[a]).toBe(variant![a]);
      for (const a of Object.keys(preferred) as Axis[]) {
        if (!variant || variant[a] === undefined) expect(out[a]).toBe(preferred[a]);
      }
    }),
  );
});

test("priceFor restituisce un intervallo coerente e limitato ai prodotti della variante scelta", () => {
  fc.assert(
    fc.property(fc.constantFrom(...ITEMS), stateArb, (i, state) => {
      const result = priceFor(i, { ...state, slug: i.slug });
      if (!result) throw new Error(`${i.slug}: nessun prezzo`);
      const list = productsOf(i.slug);
      expect(result.count).toBeGreaterThanOrEqual(1);
      expect(result.count).toBeLessThanOrEqual(list.length);
      expect(result.min).toBeLessThanOrEqual(result.target);
      expect(result.target).toBeLessThanOrEqual(result.max);

      const target = productByPrice.get(result.target);
      expect(target).toBeDefined();
      const same = list.filter((p) => i.axes.every((a) => p.attrs[a] === target!.attrs[a]));
      expect(same.length).toBeGreaterThan(0);
      expect(result.count).toBe(same.length);
      expect(result.min).toBe(Math.min(...same.map((p) => p.price)));
      expect(result.max).toBe(Math.max(...same.map((p) => p.price)));
    }),
  );
});

test("priceFor: la variante scelta non cambia sugli assi del capo", () => {
  fc.assert(
    fc.property(fc.constantFrom(...PRODUCTS), (p) => {
      const i = itemBySlug.get(p.item)!;
      const attrs = Object.fromEntries(i.axes.map((a) => [a, p.attrs[a]])) as Attrs;
      const result = priceFor(i, { ...defaultState(i), variant: attrs });
      if (!result) throw new Error(`${i.slug}: nessun prezzo`);
      const target = productByPrice.get(result.target)!;
      for (const a of i.axes) expect(target.attrs[a]).toBe(p.attrs[a]);
    }),
  );
});

test("priceFor: il colore scelto sceglie un prodotto che lo ha davvero", () => {
  fc.assert(
    fc.property(fc.constantFrom(...PRODUCTS), (p) => {
      const i = itemBySlug.get(p.item)!;
      const attrs = Object.fromEntries(i.axes.map((a) => [a, p.attrs[a]])) as Attrs;
      for (const c of p.colors) {
        const result = priceFor(i, { ...defaultState(i), variant: attrs, color: c.family });
        if (!result) throw new Error(`${i.slug}: nessun prezzo per ${c.family}`);
        const target = productByPrice.get(result.target)!;
        expect(target.colors.some((x) => x.family === c.family)).toBe(true);
      }
    }),
  );
});

test("priceFor: il budget sceglie un prodotto entro il budget quando esiste", () => {
  fc.assert(
    fc.property(fc.constantFrom(...PRODUCTS), fc.integer({ min: 0, max: 100 }), (p, budget) => {
      const i = itemBySlug.get(p.item)!;
      const attrs = Object.fromEntries(i.axes.map((a) => [a, p.attrs[a]])) as Attrs;
      const same = productsOf(i.slug).filter((x) => i.axes.every((a) => x.attrs[a] === p.attrs[a]));
      const result = priceFor(i, { ...defaultState(i), variant: attrs, budget });
      if (!result) throw new Error(`${i.slug}: nessun prezzo`);
      const within = same.filter((x) => x.price <= budget);
      if (within.length) expect(result.target).toBeLessThanOrEqual(budget);
      else expect(result.target).toBe(Math.min(...same.map((x) => x.price)));
    }),
  );
});
