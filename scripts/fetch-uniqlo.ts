// Strumento manuale (non gira con l'app): legge dalla API pubblica di Uniqlo Italia l'elenco dei prodotti UOMO e UNISEX
// (path 37609) con la categoria di ciascuno, a poche richieste distanziate. Risultato in data/raw/uniqlo.json (fuori da git).
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const BASE = "https://www.uniqlo.com/it/api/commerce/v5/it/products";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Result = {
  items: Record<string, unknown>[];
  pagination: { total: number };
  aggregations: { tree: { classes: { id: number; name: string }[]; categories: { id: number; name: string }[] } };
};

async function get(path: string, offset: number): Promise<Result> {
  const url = `${BASE}?path=${encodeURIComponent(path)}&limit=100&offset=${offset}&httpFailure=true`;
  const res = await fetch(url, { headers: { "User-Agent": UA, "x-fr-clientid": "uq.it.web-spa" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} per ${path}`);
  return ((await res.json()) as { result: Result }).result;
}

async function all(path: string) {
  const items: Record<string, unknown>[] = [];
  let first: Result | null = null;
  for (let offset = 0; ; offset += 100) {
    const r = await get(path, offset);
    first ??= r;
    items.push(...r.items);
    if (offset + 100 >= r.pagination.total) return { items, first };
    await sleep(800);
  }
}

const men = await all("37609");
const classes = men.first!.aggregations.tree.classes;
const cats = new Map<string, string[]>();
for (const c of classes) {
  await sleep(800);
  const inClass = await all(`37609,${c.id}`);
  for (const cat of inClass.first!.aggregations.tree.categories) {
    await sleep(800);
    const inCat = await all(`37609,${c.id},${cat.id}`);
    for (const it of inCat.items) {
      const id = it.productId as string;
      cats.set(id, [...(cats.get(id) ?? []), `${c.name} > ${cat.name}`]);
    }
  }
  console.log(c.name);
}
const out = men.items.map((it) => ({ ...it, _cats: cats.get(it.productId as string) ?? [] }));
await Bun.write("data/raw/uniqlo.json", JSON.stringify(out));
console.log("prodotti uomo e unisex:", out.length);

export {};
