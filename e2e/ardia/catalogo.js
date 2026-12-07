/*
 * Smoke test Ardia per /catalogo.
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

await page.goto(`${BASE}/catalogo`);
await page.wait({ text: "Tutto quello che c'è" });

const h1 = await page.text("h1");
assertText(h1, "Tutto quello che c'è", "catalogo h1");

const body = await page.text("body");
assertText(body.toUpperCase(), "CATALOGO · UOMO E UNISEX", "catalogo etichetta");
assertText(body, "Tutto il catalogo", "catalogo filtro stato");
assertText(body, "Consigliati", "catalogo filtro consigliati");
assertText(body, "Il mio armadio", "catalogo filtro armadio");
assertText(body, "Scartati", "catalogo filtro scartati");
assertText(body, "Per categoria", "catalogo ordinamento");

const search = await page.visible('[aria-label="Cerca nel catalogo"]');
check(search === true, `catalogo: campo di ricerca non visibile (visible=${search})`);

const tabs = await page.count('[role="tab"]');
check(tabs >= 2, `catalogo: attese le tab delle categorie, trovate ${tabs}`);

const statusButtons = await page.count('[aria-label="Stato"] button');
check(statusButtons === 5, `catalogo: attesi 5 filtri di stato, trovati ${statusButtons}`);

const count = await page.text('[aria-live="polite"]');
check(/\d+\s+cap[oi]/i.test(count), `catalogo: conteggio capi assente o inatteso "${count}"`);

log(`catalogo ok: ${tabs} categorie, ${statusButtons} stati, conteggio "${count.trim()}"`);
return { page: "catalogo", h1: h1.trim(), tabs, statusButtons, count: count.trim() };
