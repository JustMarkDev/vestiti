/*
 * Smoke test Ardia per /wishlist.
 * Eseguito da e2e/ardia/run.ts dopo `ardia browse open`.
 */
/* global page, log */

const BASE = "__BASE_URL__";

function check(condition, message) {
  if (!condition) throw new Error(message);
}

function assertText(actual, expected, label) {
  const text = String(actual ?? "");
  check(
    text.includes(expected),
    `${label}: atteso "${expected}", trovato "${text.replace(/\s+/g, " ").slice(0, 400)}"`,
  );
}

await page.goto(`${BASE}/wishlist`);
await page.wait({ text: "Quello che vuoi" });

const h1 = await page.text("h1");
assertText(h1, "Quello che vuoi", "wishlist h1");

const body = await page.text("body");
assertText(body, "Wishlist", "wishlist etichetta");
assertText(body, "Parte vuota.", "wishlist descrizione");

const active = await page.count('a[href="/wishlist"][aria-current="page"]');
check(active >= 1, `wishlist: la voce di navigazione non è attiva (aria-current=${active})`);

const empty = body.includes("La wishlist è vuota");
const cards = await page.count('main a[href^="/capo/"]');
if (empty) check(cards === 0, `wishlist: stato vuoto ma ${cards} card visibili`);
else check(cards > 0, "wishlist: né lo stato vuoto né una card sono visibili");

log(`wishlist ok: ${empty ? "stato vuoto" : `${cards} card`}`);
return { page: "wishlist", h1: h1.trim(), empty, cards };
