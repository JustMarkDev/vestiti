import { sleep, UA } from "./net.ts";

const list = (await Bun.file("data/raw/uniqlo.json").json()) as { productId: string }[];
const file = Bun.file("data/raw/uniqlo-details.json");
const done: Record<string, unknown> = (await file.exists()) ? await file.json() : {};
for (const { productId } of list) {
  if (productId in done) continue;
  const res = await fetch(
    `https://www.uniqlo.com/it/api/commerce/v5/it/products/${productId}/price-groups/00/details`,
    {
      headers: { "User-Agent": UA, "x-fr-clientid": "uq.it.web-spa" },
    },
  );
  if (res.status === 429 || res.status === 403) {
    console.log("fermo:", res.status);
    break;
  }
  if (res.ok) {
    const r = ((await res.json()) as { result: Record<string, unknown> }).result;
    done[productId] = { composition: r.composition };
  } else if (res.status === 404) {
    done[productId] = null;
  } else {
    console.log("errore temporaneo:", productId, res.status);
  }
  if (Object.keys(done).length % 25 === 0) await Bun.write(file, JSON.stringify(done));
  await sleep(700);
}
await Bun.write(file, JSON.stringify(done));
console.log("schede lette:", Object.keys(done).length);
