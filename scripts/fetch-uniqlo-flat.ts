import jpeg from "jpeg-js";
import { mkdir } from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Sub = { image?: string; model?: unknown[] };
type U = { productId: string; name: string; images: { main: Record<string, { model?: unknown[] }>; sub?: Sub[] } };
const uni = (await Bun.file("data/raw/uniqlo.json").json()) as U[];
await mkdir("data/raw/sub", { recursive: true });

const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

function analyse(buf: Uint8Array): string | null {
  let img: { width: number; height: number; data: Uint8Array };
  try {
    img = jpeg.decode(buf, { useTArray: true, maxMemoryUsageInMB: 512 }) as typeof img;
  } catch {
    return null;
  }
  const S = 4;
  const w = Math.floor(img.width / S);
  const h = Math.floor(img.height / S);
  const px = (x: number, y: number) => {
    const i = (y * S * img.width + x * S) * 4;
    return [img.data[i], img.data[i + 1], img.data[i + 2]];
  };
  const ring: number[][] = [];
  for (let x = 0; x < w; x++) for (const y of [0, 1, h - 2, h - 1]) ring.push(px(x, y));
  for (let y = 0; y < h; y++) for (const x of [0, 1, w - 2, w - 1]) ring.push(px(x, y));
  const bg = [0, 1, 2].map((c) => median(ring.map((p) => p[c])));
  if (Math.min(...bg) < 200) return null;
  const clean = ring.filter((p) => dist(p, bg) < 22).length / ring.length;
  if (clean < 0.985) return null;
  const mask = new Uint8Array(w * h);
  let fg = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (dist(px(x, y), bg) > 34) {
        mask[y * w + x] = 1;
        fg++;
      }
    }
  const share = fg / (w * h);
  if (share < 0.08 || share > 0.55) return null;
  const seen = new Uint8Array(w * h);
  let biggest = 0;
  const stack: number[] = [];
  for (let s = 0; s < w * h; s++) {
    if (!mask[s] || seen[s]) continue;
    let size = 0;
    stack.push(s);
    seen[s] = 1;
    while (stack.length) {
      const c = stack.pop()!;
      size++;
      const x = c % w;
      const y = (c / w) | 0;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const n = ny * w + nx;
        if (mask[n] && !seen[n]) {
          seen[n] = 1;
          stack.push(n);
        }
      }
    }
    biggest = Math.max(biggest, size);
  }
  if (biggest < fg * 0.9) return null;
  const cols: number[][] = [[], [], []];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!mask[y * w + x]) continue;
      const p = px(x, y);
      if (dist(p, bg) < 50) continue;
      for (let c = 0; c < 3; c++) cols[c].push(p[c]);
    }
  if (cols[0].length < 40) return null;
  const rgb = [0, 1, 2].map((c) => median(cols[c]));
  let near = 0;
  for (let i = 0; i < cols[0].length; i++) if (dist([cols[0][i], cols[1][i], cols[2][i]], rgb) < 48) near++;
  if (near / cols[0].length < 0.9) return null;
  return "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
}

const jobs: { id: string; url: string }[] = [];
for (const p of uni)
  for (const s of (p.images.sub ?? []).filter((x) => x.image && !(x.model && x.model.length)).slice(0, 12))
    jobs.push({ id: p.productId, url: s.image! });

const out: Record<string, { image: string; hex: string }[]> = {};
let tried = 0;
let kept = 0;
let next = 0;
async function worker() {
  while (next < jobs.length) {
    const { id, url } = jobs[next++];
    const file = `data/raw/sub/${id}-${url.split("/").pop()}`;
    let buf: Uint8Array | null = null;
    if (await Bun.file(file).exists()) buf = new Uint8Array(await Bun.file(file).arrayBuffer());
    else {
      const res = await fetch(url, { headers: { "User-Agent": UA } }).catch(() => null);
      tried++;
      if (res?.ok) {
        buf = new Uint8Array(await res.arrayBuffer());
        await Bun.write(file, buf);
      }
      await sleep(150);
    }
    const hex = buf ? analyse(buf) : null;
    if (!hex) continue;
    (out[id] ??= []).push({ image: url, hex });
    kept++;
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
await Bun.write("data/raw/uniqlo-flat.json", JSON.stringify(out));
console.log(
  `immagini scaricate ora: ${tried} (su ${jobs.length}); foto del solo capo riconosciute: ${kept} su ${Object.keys(out).length} prodotti`,
);
