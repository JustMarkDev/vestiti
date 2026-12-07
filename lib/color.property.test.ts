import { expect, test } from "bun:test";
import fc from "fast-check";
import { isLight, luma, parseHex, rgbToHex, shade, stitch } from "./color.ts";

const channel = fc.integer({ min: 0, max: 255 });
const nibble = fc.integer({ min: 0, max: 15 });
const rgb = fc.tuple(channel, channel, channel);
const hex6 = rgb.map(([r, g, b]) => rgbToHex(r, g, b));
const hex3 = fc
  .tuple(nibble, nibble, nibble)
  .map(([r, g, b]) => `#${r.toString(16)}${g.toString(16)}${b.toString(16)}`);
const amount = fc.double({ min: -1, max: 1, noNaN: true, noDefaultInfinity: true });

test("conversione colore: rgb → hex → rgb torna ai canali di partenza", () => {
  fc.assert(
    fc.property(rgb, ([r, g, b]) => {
      const hex = rgbToHex(r, g, b);
      expect(hex).toMatch(/^#[0-9a-f]{6}$/);
      expect(parseHex(hex)).toEqual([r, g, b]);
      expect(rgbToHex(...parseHex(hex))).toBe(hex);
    }),
  );
});

test("conversione colore: l'abbreviazione a 3 cifre equivale alla forma a 6 cifre", () => {
  fc.assert(
    fc.property(hex3, (short) => {
      const [r, g, b] = parseHex(short);
      const full = rgbToHex(r, g, b);
      expect(parseHex(full)).toEqual([r, g, b]);
      expect(rgbToHex(...parseHex(full))).toBe(full);
    }),
  );
});

test("shade: 0 normalizza, 1 porta al bianco, -1 al nero", () => {
  fc.assert(
    fc.property(hex6, (hex) => {
      expect(shade(hex, 0)).toBe(hex);
      expect(shade(hex, 1)).toBe("#ffffff");
      expect(shade(hex, -1)).toBe("#000000");
    }),
  );
});

test("shade produce sempre un hex valido e non altera la tinta oltre il bianco o il nero", () => {
  fc.assert(
    fc.property(hex6, amount, (hex, a) => {
      const out = shade(hex, a);
      expect(out).toMatch(/^#[0-9a-f]{6}$/);
      const l = luma(out);
      expect(l).toBeGreaterThanOrEqual(0);
      expect(l).toBeLessThanOrEqual(1);
      // schiarire non abbassa la luminanza; scurire non la alza
      if (a > 0) expect(l).toBeGreaterThanOrEqual(luma(hex) - 1e-12);
      if (a < 0) expect(l).toBeLessThanOrEqual(luma(hex) + 1e-12);
    }),
  );
});

test("shade è monotono rispetto alla quantità", () => {
  fc.assert(
    fc.property(hex6, amount, amount, (hex, a, b) => {
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      expect(luma(shade(hex, lo))).toBeLessThanOrEqual(luma(shade(hex, hi)) + 1e-12);
    }),
  );
});

test("luma e isLight: luminanza in 0..1 e soglia coerente", () => {
  fc.assert(
    fc.property(hex6, (hex) => {
      const l = luma(hex);
      expect(l).toBeGreaterThanOrEqual(0);
      expect(l).toBeLessThanOrEqual(1);
      expect(isLight(hex)).toBe(l > 0.62);
    }),
  );
});

test("stitch contrasta sempre in modo morbido con il tessuto", () => {
  fc.assert(
    fc.property(hex6, (hex) => {
      const out = stitch(hex);
      expect(out).toMatch(/^#[0-9a-f]{6}$/);
      expect(out).toBe(isLight(hex) ? shade(hex, -0.28) : shade(hex, 0.3));
      expect(out).not.toBe(hex);
    }),
  );
});

test("bianco e nero sono i due estremi della luminanza", () => {
  expect(luma("#ffffff")).toBeCloseTo(1, 12);
  expect(luma("#000000")).toBe(0);
  expect(luma("#fff")).toBeCloseTo(1, 12);
  expect(isLight("#ffffff")).toBe(true);
  expect(isLight("#000000")).toBe(false);
});
