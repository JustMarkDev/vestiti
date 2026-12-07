/*
 * Smoke test Ardia per /armadio.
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

await page.goto(`${BASE}/armadio`);
await page.wait({ text: "Quello che hai" });

const h1 = await page.text("h1");
assertText(h1, "Quello che hai", "armadio h1");

const body = await page.text("body");
assertText(body, "Il mio armadio", "armadio etichetta");
assertText(body, "I capi che hai già", "armadio descrizione");
check(/pezzo|pezzi/.test(body), `armadio: manca il conteggio dei pezzi: ${body.slice(0, 400)}`);
check(/spesi/.test(body), `armadio: manca il totale speso: ${body.slice(0, 400)}`);

const active = await page.count('a[href="/armadio"][aria-current="page"]');
check(active >= 1, `armadio: la voce di navigazione non è attiva (aria-current=${active})`);

const empty = body.includes("Non hai ancora segnato niente");
const cards = await page.count('main a[href^="/capo/"]');
check(empty || cards > 0, `armadio: né lo stato vuoto né una card sono visibili (card=${cards})`);

log(`armadio ok: ${empty ? "stato vuoto" : `${cards} card`}`);
return { page: "armadio", h1: h1.trim(), empty, cards };
