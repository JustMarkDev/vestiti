import type { Attrs, Axis, Product, ProductColor } from "./types.ts";

const AXIS_ORDER: Axis[] = ["fit", "sleeve", "neck", "length"];

export function axisValues(products: Product[], axis: Axis, order: string[] = []): string[] {
  const have = new Set(products.map((p) => p.attrs[axis]).filter((v): v is string => !!v));
  const known = order.filter((v) => have.has(v));
  return [...known, ...[...have].filter((v) => !known.includes(v)).sort()];
}

export function representative(products: Product[], budget: number): Product | undefined {
  if (!products.length) return undefined;
  const sorted = [...products].sort((a, b) => a.price - b.price);
  const within = sorted.filter((p) => p.price <= budget);
  const plain = within.filter((p) => p.basic);
  const pool = plain.length ? plain : within;
  return pool.length ? pool[Math.floor(pool.length / 2)] : sorted[0];
}

const matches = (p: Product, want: Attrs, axes: Axis[]) =>
  axes.reduce((n, a) => n + (want[a] === undefined || p.attrs[a] === want[a] ? 1 : 0), 0);

export type Tags = { material?: string | null; pattern?: string | null };

export const applyTags = (products: Product[], tags?: Tags) =>
  products.filter(
    (p) => (!tags?.material || p.materials.includes(tags.material)) && (!tags?.pattern || p.pattern === tags.pattern),
  );

export type Resolved = { product: Product; attrs: Attrs; color: ProductColor; family: string };

export function resolve(
  products: Product[],
  axes: Axis[],
  want: Attrs,
  family: string | null,
  budget: number,
  must?: Axis,
): Resolved | null {
  if (!products.length) return null;
  let pool = products;
  if (must && want[must] !== undefined) {
    const forced = products.filter((p) => p.attrs[must] === want[must]);
    if (forced.length) pool = forced;
  }
  const order = AXIS_ORDER.filter((a) => axes.includes(a));
  const best = Math.max(...pool.map((p) => matches(p, want, order)));
  let cand = pool.filter((p) => matches(p, want, order) === best);
  if (
    must &&
    must !== "fit" &&
    axes.includes("fit") &&
    new Set(cand.flatMap((p) => p.colors.map((c) => c.family))).size < 2
  ) {
    const hard = order.filter((a) => a !== "fit");
    const same = pool.filter((p) => matches(p, want, hard) === hard.length);
    const byFit = new Map<string, Product[]>();
    for (const p of same) byFit.set(p.attrs.fit ?? "", [...(byFit.get(p.attrs.fit ?? "") ?? []), p]);
    const families = (l: Product[]) => new Set(l.flatMap((p) => p.colors.map((c) => c.family))).size;
    const richest = [...byFit.values()].sort(
      (a, b) => families(b) - families(a) || Number(b[0].attrs.fit === want.fit) - Number(a[0].attrs.fit === want.fit),
    )[0];
    if (richest && families(richest) >= 2) cand = richest;
  }
  if (family) {
    const withColor = cand.filter((p) => p.colors.some((c) => c.family === family));
    if (withColor.length) cand = withColor;
  }
  const product = representative(cand, budget) ?? cand[0];
  const color = (family && product.colors.find((c) => c.family === family)) || product.colors[0];
  const attrs: Attrs = {};
  for (const a of axes) if (product.attrs[a] !== undefined) attrs[a] = product.attrs[a];
  return { product, attrs, color, family: color.family };
}

export function colorFamilies(products: Product[], axes: Axis[], attrs: Attrs): string[] {
  const same = products.filter((p) => matches(p, attrs, axes) === axes.length);
  const set = new Set<string>();
  for (const p of same.length ? same : products) for (const c of p.colors) set.add(c.family);
  return [...set];
}

export function availableValues(products: Product[], axis: Axis, order: string[]): string[] {
  return axisValues(products, axis, order);
}
