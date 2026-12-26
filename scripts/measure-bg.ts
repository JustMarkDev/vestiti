import { mkdir } from "node:fs/promises";
import type { Product } from "../lib/types.ts";
import { cachedImage, decode, median, runPool } from "./net.ts";

const key = (url: string) => url.split("?")[0].split("/").pop()!;

const products = (await Bun.file("lib/data/products.json").json()) as Product[];
const urls = new Map<string, string>();
for (const p of products) for (const c of p.colors) urls.set(key(c.image), c.image);
await mkdir("data/raw/img", { recursive: true });

function measure(buf: Uint8Array): string | null {
  const img = decode(buf);
  if (!img) return null;
  const ring: number[][] = [];
  const at = (x: number, y: number) => {
    const i = (y * img.width + x) * 4;
    return [img.data[i], img.data[i + 1], img.data[i + 2]];
  };
  const step = Math.max(1, Math.floor(img.width / 120));
  for (let x = 0; x < img.width; x += step) for (const y of [0, 2, img.height - 3, img.height - 1]) ring.push(at(x, y));
  for (let y = 0; y < img.height; y += step) for (const x of [0, 2, img.width - 3, img.width - 1]) ring.push(at(x, y));
  const rgb = [0, 1, 2].map((c) => median(ring.map((p) => p[c])));
  if (Math.min(...rgb) < 150 || Math.max(...rgb) - Math.min(...rgb) > 40) return null;
  return "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
}

const out: Record<string, string> = {};
const jobs = [...urls];
let fetched = 0;
await runPool(jobs, 4, async ([k, url]) => {
  const { buf, downloaded } = await cachedImage(`data/raw/img/${k}`, url);
  if (downloaded) fetched++;
  const hex = buf && measure(buf);
  if (hex) out[k] = hex;
});
await Bun.write(
  "lib/data/bg.json",
  JSON.stringify(Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)))),
);
console.log(`foto: ${jobs.length}, scaricate ora: ${fetched}, fondo misurato: ${Object.keys(out).length}`);
