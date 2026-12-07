// Strumento manuale: per ogni foto di lib/data/products.json misura il colore del fondo (mediana dei pixel del bordo) e lo
// scrive in lib/data/bg.json, chiave = nome del file. L'interfaccia lo usa per portare il fondo a bianco puro, qualunque sia
// il grigio o il beige del negozio. Le foto si scaricano con calma e restano in cache (data/raw/img/, fuori da git).
import jpeg from "jpeg-js";
import { mkdir } from "node:fs/promises";
import type { Product } from "../lib/types.ts";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const key = (url: string) => url.split("?")[0].split("/").pop()!;
const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

const products = (await Bun.file("lib/data/products.json").json()) as Product[];
const urls = new Map<string, string>();
for (const p of products) for (const c of p.colors) urls.set(key(c.image), c.image);
await mkdir("data/raw/img", { recursive: true });

function measure(buf: Uint8Array): string | null {
  let img: { width: number; height: number; data: Uint8Array };
  try {
    img = jpeg.decode(buf, { useTArray: true, maxMemoryUsageInMB: 512 }) as typeof img;
  } catch {
    return null;
  }
  const ring: number[][] = [];
  const at = (x: number, y: number) => {
    const i = (y * img.width + x) * 4;
    return [img.data[i], img.data[i + 1], img.data[i + 2]];
  };
  const step = Math.max(1, Math.floor(img.width / 120));
  for (let x = 0; x < img.width; x += step) for (const y of [0, 2, img.height - 3, img.height - 1]) ring.push(at(x, y));
  for (let y = 0; y < img.height; y += step) for (const x of [0, 2, img.width - 3, img.width - 1]) ring.push(at(x, y));
  const rgb = [0, 1, 2].map((c) => median(ring.map((p) => p[c])));
  // il fondo deve essere chiaro e senza dominante forte: altrimenti non lo tocchiamo
  if (Math.min(...rgb) < 150 || Math.max(...rgb) - Math.min(...rgb) > 40) return null;
  return "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
}

const out: Record<string, string> = {};
const jobs = [...urls];
let next = 0;
let fetched = 0;
async function worker() {
  while (next < jobs.length) {
    const [k, url] = jobs[next++];
    const file = `data/raw/img/${k}`;
    let buf: Uint8Array | null = null;
    if (await Bun.file(file).exists()) buf = new Uint8Array(await Bun.file(file).arrayBuffer());
    else {
      const res = await fetch(url, { headers: { "User-Agent": UA } }).catch(() => null);
      fetched++;
      if (res?.ok) {
        buf = new Uint8Array(await res.arrayBuffer());
        await Bun.write(file, buf);
      }
      await sleep(150);
    }
    const hex = buf && measure(buf);
    if (hex) out[k] = hex;
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
await Bun.write(
  "lib/data/bg.json",
  JSON.stringify(Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)))),
);
console.log(`foto: ${jobs.length}, scaricate ora: ${fetched}, fondo misurato: ${Object.keys(out).length}`);
