/*
 * Smoke test Ardia per /consigliati.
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
    text.toLowerCase().includes(expected.toLowerCase()),
    `${label}: atteso "${expected}", trovato "${text.replace(/\s+/g, " ").slice(0, 400)}"`,
  );
}

await page.goto(`${BASE}/consigliati`);
await page.wait({ text: "Da dove cominciare" });

const h1 = await page.text("h1");
assertText(h1, "Da dove cominciare", "consigliati h1");

const body = await page.text("body");
for (const text of ["Consigliati per te", "Consigliati già presi", "Per completarli", "Già speso"]) {
  assertText(body, text, "consigliati riepilogo");
}
for (const text of ["Da prendere", "Presi", "Tutti", "Scartati dai consigliati:"]) {
  assertText(body, text, "consigliati controlli");
}

const active = await page.count('a[href="/consigliati"][aria-current="page"]');
check(active >= 1, `consigliati: la voce di navigazione non è attiva (aria-current=${active})`);

const progress = await page.visible('[role="progressbar"]');
check(progress === true, `consigliati: barra di avanzamento non visibile (visible=${progress})`);

const now = Number(await page.attr('[role="progressbar"]', "aria-valuenow"));
check(Number.isFinite(now) && now >= 0 && now <= 100, `consigliati: aria-valuenow inatteso "${now}"`);

const rows = await page.count("main ul li");
const complete = body.includes("Completa:");
check(rows > 0 || complete, "consigliati: nessuna riga visibile");

log(`consigliati ok: avanzamento ${now}%, ${rows} righe`);
return { page: "consigliati", h1: h1.trim(), progress: now, rows, complete };
