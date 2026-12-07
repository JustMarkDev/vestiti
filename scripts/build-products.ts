// Strumento manuale: legge data/raw/*.json (scaricati dai negozi), classifica i prodotti con scripts/rules.ts e scrive
// lib/data/products.json, cioè i prodotti veri mostrati nel catalogo, con prezzo, colori, foto e link alla pagina del negozio.
// Le foto sono SOLO del capo (senza persone): Uniqlo con l'immagine principale senza modello, Zara con la foto «-e1».
import { budgetOf } from "../lib/data/budgets.ts";
import { ITEM_BY_SLUG } from "../lib/data/index.ts";
import type { Product, ProductColor } from "../lib/types.ts";
import { COLOR_FAMILIES } from "../lib/types.ts";
import { classify, colorFamily, hexFamily, type Raw } from "./rules.ts";

const today = new Date().toISOString().slice(0, 10);
const PER_GROUP = 4;

type UniqloItem = {
  productId: string;
  name: string;
  genderCategory: string;
  _cats: string[];
  colors: { displayCode: string; name: string }[];
  prices: { base: { value: number }; promo: { value: number } | null };
  images: { main: Record<string, { image: string; model?: unknown[] }>; chip: Record<string, string> };
};
type ZaraXmedia = { name: string; type?: string; url?: string; extraInfo?: { deliveryUrl?: string } };
type ZaraItem = {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  familyName: string;
  subfamilyName: string;
  seo: { keyword: string; seoProductId: string };
  detail?: { colors?: { name: string; xmedia?: ZaraXmedia[] }[] };
  availableColors?: { colorName: string; hexColor: string }[];
};

const titleCase = (s: string) => s.toLowerCase().replace(/(^|\s)\p{L}/gu, (m) => m.toUpperCase());
/** Tiene solo testi che descrivono davvero le fibre (con percentuali): alcune schede contengono note di spedizione. */
const fibres = (s?: string) => (s && /\d+\s*%/.test(s) && s.length < 220 ? s.replace(/\s+/g, " ").trim() : undefined);
const DECOR =
  /contrast|righe|stamp|slavat|ricam|jacquard|fantasia|bicolor|logo|pied|quadri|quadretti|motivo|textur|combinat|a coste|pois|fiori|strutt|trecce|grafic|effetto|nappe|borchie|finta|toppa|lurex|ringer|raglan|waffle|interlock|scritta|amor|slogan|paillett|cut-out|laser/i;

const all: Product[] = [];
let noPhoto = 0;

// ---- Uniqlo ----
// foto del solo capo ricavate dalle immagini «sub» senza persone (vedi fetch-uniqlo-flat.ts)
const flat = (await Bun.file("data/raw/uniqlo-flat.json")
  .json()
  .catch(() => ({}))) as Record<string, { image: string; hex: string }[]>;
const uni = (await Bun.file("data/raw/uniqlo.json").json()) as UniqloItem[];
const details = (await Bun.file("data/raw/uniqlo-details.json")
  .json()
  .catch(() => ({}))) as Record<string, { composition?: string; washing?: string; origin?: string } | null>;
for (const p of uni) {
  const d = details[p.productId];
  const composition = fibres(d?.composition);
  const raw: Raw = { retailer: "uniqlo", name: p.name, cats: p._cats.join("|"), fam: "", sub: "", composition };
  const c = classify(raw);
  if (!c) continue;
  const colors: ProductColor[] = [];
  for (const col of p.colors) {
    const img = p.images.main[col.displayCode];
    // solo il capo: l'immagine principale deve essere senza modello
    if (!img?.image || (img.model && img.model.length)) continue;
    colors.push({
      name: titleCase(col.name),
      family: colorFamily(col.name),
      chip: p.images.chip[col.displayCode],
      image: img.image,
    });
  }
  // altri colori dalle foto del solo capo: uno per famiglia, se non c'è già dalla foto principale
  for (const f of flat[p.productId] ?? []) {
    const family = hexFamily(f.hex);
    if (colors.some((c) => c.family === family)) continue;
    colors.push({ name: COLOR_FAMILIES[family]?.label ?? family, family, image: f.image });
  }
  if (!colors.length) {
    noPhoto++;
    continue;
  }
  all.push({
    id: `uniqlo:${p.productId}`,
    retailer: "uniqlo",
    name: p.name,
    url: `https://www.uniqlo.com/it/it/products/${p.productId}/00`,
    price: p.prices.promo?.value ?? p.prices.base.value,
    ...(p.prices.promo ? { was: p.prices.base.value } : {}),
    item: c.item,
    attrs: c.attrs,
    materials: c.materials,
    pattern: c.pattern,
    gender: p.genderCategory === "UNISEX" ? "unisex" : "uomo",
    colors,
    ...(composition ? { composition } : {}),
    ...(d?.washing && d.washing.length < 220 ? { washing: d.washing } : {}),
    ...(d?.origin ? { origin: String(d.origin) } : {}),
    basic: !DECOR.test(p.name),
    fetched: today,
  });
}

// ---- Zara ----
const zara = (await Bun.file("data/raw/zara.json").json()) as ZaraItem[];
for (const p of zara) {
  const raw: Raw = { retailer: "zara", name: p.name, cats: "", fam: p.familyName, sub: p.subfamilyName };
  const c = classify(raw);
  if (!c) continue;
  const hex = new Map((p.availableColors ?? []).map((x) => [x.colorName, x.hexColor]));
  const colors: ProductColor[] = [];
  for (const col of p.detail?.colors ?? []) {
    // solo il capo: la foto «-e1» (still life) di Zara; le altre mostrano una persona
    const still = (col.xmedia ?? []).find((x) => x.type === "image" && x.name.endsWith("-e1"));
    const url = still?.url ?? still?.extraInfo?.deliveryUrl;
    if (!url) continue;
    colors.push({
      name: titleCase(col.name),
      family: colorFamily(col.name, hex.get(col.name)),
      image: url.replace("&w={width}", "&w=750"),
    });
  }
  if (!colors.length) {
    noPhoto++;
    continue;
  }
  all.push({
    id: `zara:${p.id}`,
    retailer: "zara",
    name: titleCase(p.name),
    url: `https://www.zara.com/it/it/${p.seo.keyword}-p${p.seo.seoProductId}.html`,
    price: p.price / 100,
    ...(p.oldPrice ? { was: p.oldPrice / 100 } : {}),
    item: c.item,
    attrs: c.attrs,
    materials: c.materials,
    pattern: c.pattern,
    gender: "uomo",
    colors,
    basic: !DECOR.test(p.name),
    fetched: today,
  });
}

// ---- selezione: poche proposte per (tipologia, varianti, negozio): quelle semplici e nel budget prima ----
const groups = new Map<string, Product[]>();
for (const p of all) {
  if (!ITEM_BY_SLUG[p.item]) {
    console.log("tipologia sconosciuta:", p.item);
    continue;
  }
  const k = `${p.item}|${JSON.stringify(p.attrs)}|${p.retailer}`;
  groups.set(k, [...(groups.get(k) ?? []), p]);
}
const keep: Product[] = [];
for (const [, list] of groups) {
  const item = ITEM_BY_SLUG[list[0].item];
  const cap = budgetOf(item.slug, item.group);
  const seen = new Set<string>();
  const uniq = list
    .sort((a, b) => a.price - b.price)
    .filter((p) => {
      const key = p.name.toLowerCase().replace(/\s+\(.*?\)/g, "");
      return seen.has(key) ? false : (seen.add(key), true);
    });
  const plain = uniq.filter((p) => p.basic);
  const pool = plain.length >= 2 ? plain : uniq;
  const within = pool.filter((p) => p.price <= cap);
  const above = pool.filter((p) => p.price > cap);
  const pick: Product[] = [];
  const n = Math.min(within.length, PER_GROUP - (above.length ? 1 : 0));
  for (let i = 0; i < n; i++) pick.push(within[n === 1 ? 0 : Math.round((i * (within.length - 1)) / (n - 1))]);
  if (above.length) pick.push(above[0]);
  // anche un prodotto con una fantasia (righe, quadri, stampa) per i tag, se non c'è già
  const pat = uniq.find((p) => p.pattern !== "tinta-unita" && !pick.includes(p) && p.price <= cap * 1.2);
  if (pat) pick.push(pat);
  keep.push(...new Set(pick));
}

keep.sort((a, b) => a.item.localeCompare(b.item) || a.price - b.price);
await Bun.write("lib/data/products.json", JSON.stringify(keep));

// ---- resoconto ----
const byItem = new Map<string, number>();
for (const p of keep) byItem.set(p.item, (byItem.get(p.item) ?? 0) + 1);
const missing = Object.keys(ITEM_BY_SLUG).filter((s) => !byItem.has(s));
console.log(`prodotti con foto del solo capo: ${all.length} (scartati senza foto: ${noPhoto}); tenuti: ${keep.length}`);
console.log("tipologie senza prodotti:", missing.join(", ") || "nessuna");
console.log(
  "meno coperte:",
  [...byItem]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 14)
    .map(([k, v]) => `${k}=${v}`)
    .join(", "),
);
