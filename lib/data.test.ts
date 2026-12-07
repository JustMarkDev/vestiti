import { expect, test } from "bun:test";
import { CARE, GROUPS, ITEMS, ITEM_BY_SLUG } from "./data/index.ts";

const ok = (cond: unknown, message: string) => {
  if (!cond) throw new Error(message);
};

test("slug unici", () => {
  expect(new Set(ITEMS.map((i) => i.slug)).size).toBe(ITEMS.length);
});

test("riferimenti validi (abbinamenti, alternative, negozi, cura, gruppo)", () => {
  const groups = new Set(GROUPS.map((g) => g.key));
  for (const i of ITEMS) {
    for (const s of [...(i.pairs ?? []), ...(i.alt ?? [])]) ok(ITEM_BY_SLUG[s], `${i.slug} → ${s} non esiste`);
    if (i.care) ok(CARE[i.care], `${i.slug}: cura ${i.care} sconosciuta`);
    ok(groups.has(i.group), `${i.slug}: gruppo ${i.group}`);
  }
});

test("dati minimi per ogni capo", () => {
  for (const i of ITEMS) {
    ok(i.seasons.length > 0, `${i.slug}: nessuna stagione`);
    ok(
      i.buyMonths.every((m) => m >= 1 && m <= 12),
      `${i.slug}: mesi non validi`,
    );
    ok(i.qty >= 1, `${i.slug}: qty`);
    ok(i.materials.ideali.length > 0, `${i.slug}: materiali ideali`);
  }
});

test("ogni gruppo ha almeno un capo", () => {
  for (const g of GROUPS)
    ok(
      ITEMS.some((i) => i.group === g.key),
      g.key,
    );
});

test("ogni tipologia ha almeno un prodotto vero con foto e link, solo uomo o unisex", async () => {
  const { productsOf } = await import("./catalog.ts");
  for (const i of ITEMS) {
    const list = productsOf(i.slug);
    ok(list.length > 0, `${i.slug}: nessun prodotto`);
    for (const p of list) {
      ok(p.price > 0 && p.price < 1000, `${p.id}: prezzo ${p.price}`);
      ok(p.url.startsWith("https://"), `${p.id}: url`);
      ok(p.colors.length > 0 && p.colors.every((c) => c.image.startsWith("https://")), `${p.id}: foto`);
      ok(p.gender === "uomo" || p.gender === "unisex", `${p.id}: genere ${p.gender}`);
    }
  }
});

test("budget: coerente col tipo di capo", async () => {
  const { budgetOf } = await import("./data/budgets.ts");
  const b = (s: string) => budgetOf(s, ITEM_BY_SLUG[s].group);
  expect(b("tshirt")).toBeLessThanOrEqual(30);
  expect(b("cappotto")).toBeGreaterThan(100);
  expect(b("cappotto")).toBeLessThanOrEqual(250);
  for (const i of ITEMS) expect(budgetOf(i.slug, i.group)).toBeLessThanOrEqual(250);
});

test("varianti: gli assi dichiarati dalla tipologia esistono sui prodotti, e le tipologie con più varianti sono una sola card", async () => {
  const { productsOf } = await import("./catalog.ts");
  const { axisValues } = await import("./variants.ts");
  for (const i of ITEMS) {
    for (const axis of i.axes) {
      const vals = axisValues(productsOf(i.slug), axis);
      ok(vals.length >= 1, `${i.slug}: nessun valore per ${axis}`);
    }
  }
  // maniche corte e lunghe, e i vari colli, sono varianti della stessa T-shirt
  const t = productsOf("tshirt");
  expect(axisValues(t, "sleeve").length).toBeGreaterThan(1);
  expect(ITEM_BY_SLUG["tshirt"].axes).toEqual(["fit", "sleeve", "neck"]);
  ok(!ITEM_BY_SLUG["tshirt-ml"], "la T-shirt a manica lunga non è una card separata");
});

test("risoluzione della variante: l'asse appena cambiato vince, gli altri si adattano", async () => {
  const { productsOf } = await import("./catalog.ts");
  const { resolve } = await import("./variants.ts");
  const item = ITEM_BY_SLUG["tshirt"];
  const list = productsOf("tshirt");
  const r = resolve(list, item.axes, { fit: "slim", sleeve: "lunga", neck: "girocollo" }, null, 30, "sleeve");
  expect(r?.product.attrs.sleeve).toBe("lunga");
  // un colore che esiste solo in un altro prodotto cambia prodotto ma non rompe la scelta
  const any = list[0].colors[0].family;
  expect(resolve(list, item.axes, {}, any, 30)?.family).toBe(any);
});

test("nessuna foto con persone: Uniqlo solo immagini senza modello (principali o «sub» filtrate), Zara solo -e1", async () => {
  const { productsOf } = await import("./catalog.ts");
  for (const i of ITEMS) {
    for (const p of productsOf(i.slug)) {
      for (const c of p.colors) {
        if (p.retailer === "zara") ok(/-e1\//.test(c.image), `${p.id}: ${c.image}`);
        else ok(/imagesgoods\/\d+\/(item|sub)\//.test(c.image), `${p.id}: ${c.image}`);
      }
    }
  }
});

test("i colori mostrati sono solo quelli della variante scelta e sceglierne uno non cambia la variante", async () => {
  const { productsOf } = await import("./catalog.ts");
  const { resolve, colorFamilies } = await import("./variants.ts");
  for (const slug of ["tshirt", "camicia", "jeans", "maglione"]) {
    const item = ITEM_BY_SLUG[slug];
    const list = productsOf(slug);
    const combos = new Set(list.map((p) => JSON.stringify(Object.fromEntries(item.axes.map((a) => [a, p.attrs[a]])))));
    for (const c of combos) {
      const attrs = JSON.parse(c);
      const fams = colorFamilies(list, item.axes, attrs);
      ok(fams.length >= 1, `${slug} ${c}: nessun colore`);
      for (const f of fams) {
        const r = resolve(list, item.axes, attrs, f, 1000);
        expect(r?.attrs).toEqual(attrs);
        expect(r?.family).toBe(f);
      }
    }
  }
  // la variante consigliata della T-shirt ha più di un colore
  const t = ITEM_BY_SLUG["tshirt"];
  ok(colorFamilies(productsOf("tshirt"), t.axes, t.preferred!).length >= 2, "T-shirt consigliata: più colori");
});
