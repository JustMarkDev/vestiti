// Strumento manuale (non gira con l'app): legge dalle API pubbliche di Zara Italia i prodotti UOMO delle categorie
// elencate, con poche richieste distanziate. Non aggira blocchi. Risultato in data/raw/zara.json (fuori da git).
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const CATEGORIES: Record<string, number> = {
  jeans: 2432130,
  pantaloni: 2432095,
  tshirt: 2432040,
  longsleeve: 2730966,
  camicie: 2431993,
  polo: 2432056,
  maglieria: 2432264,
  felpe: 2732450,
  giacche: 2537410,
  piumini: 2616618,
  cappotti: 2606107,
  blazer: 2436309,
  completi: 2432191,
  estate: 2436947,
  scarpe: 2436372,
  sneakers: 2436318,
  borse: 2436397,
  intimo: 2606121,
  accessori: 2436430,
  giaccheCamicia: 2432279,
  pelle: 2436828,
};
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const out: Record<string, unknown>[] = [];
const seen = new Set<number>();
for (const [name, id] of Object.entries(CATEGORIES)) {
  const res = await fetch(`https://www.zara.com/it/it/category/${id}/products?ajax=true`, {
    headers: { "User-Agent": UA },
  });
  if (!res.ok) {
    console.log(name, "HTTP", res.status);
    await sleep(1500);
    continue;
  }
  const data = (await res.json()) as {
    productGroups: { elements: { commercialComponents: Record<string, unknown>[] }[] }[];
  };
  let n = 0;
  for (const g of data.productGroups)
    for (const e of g.elements)
      for (const c of e.commercialComponents ?? []) {
        const p = c as { id: number; name?: string; sectionName?: string };
        if (!p.name || p.sectionName !== "MAN" || seen.has(p.id)) continue;
        seen.add(p.id);
        out.push({ ...c, _category: name });
        n++;
      }
  console.log(name, n);
  await sleep(1500);
}
await Bun.write("data/raw/zara.json", JSON.stringify(out));
console.log("totale", out.length);

export {};
