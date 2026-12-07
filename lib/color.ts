// Piccole utilità colore per ombreggiare le sagome SVG.

/** Hex (3 o 6 cifre) → tre canali 0..255. */
export function parseHex(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const f =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const n = parseInt(f, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Tre canali 0..255 → hex minuscolo a 6 cifre, arrotondando e limitando i valori. */
export function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

/** amount > 0 schiarisce verso il bianco, amount < 0 scurisce verso il nero (range -1..1). */
export function shade(hex: string, amount: number): string {
  const [r, g, b] = parseHex(hex);
  const t = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  return rgbToHex(r + (t - r) * p, g + (t - g) * p, b + (t - b) * p);
}

/** Luminanza percepita 0..1. */
export function luma(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

export const isLight = (hex: string) => luma(hex) > 0.62;

/** Colore per cuciture e rifiniture: contrasta in modo morbido con il tessuto. */
export const stitch = (hex: string) => (isLight(hex) ? shade(hex, -0.28) : shade(hex, 0.3));
