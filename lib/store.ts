import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import type { Attrs, UserState, UserStatus } from "./types.ts";

const DATA_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "data");

const g = globalThis as unknown as { __armadio?: DatabaseSync };

const CREATE = `
  CREATE TABLE IF NOT EXISTS item_state (
    slug TEXT PRIMARY KEY,
    status TEXT NOT NULL DEFAULT 'none' CHECK (status IN ('none','wishlist','owned','disliked')),
    qty_owned INTEGER NOT NULL DEFAULT 0,
    color TEXT,
    variant TEXT,
    budget REAL,
    paid REAL,
    note TEXT,
    reason TEXT,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`;

function open(): DatabaseSync {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  // ARMADIO_DB permette ai test di usare un database a parte, senza toccare le scelte vere
  const db = new DatabaseSync(process.env.ARMADIO_DB ?? path.join(DATA_DIR, "armadio.db"));
  db.exec("PRAGMA journal_mode = WAL;");

  // migrazione dalla versione precedente (stato «liked», colonna «fit», colori per nome): si ricostruisce la tabella
  // conservando le righe; «liked» diventa «wishlist», il colore per nome si scarta perché ora è una famiglia di colore
  const old = db.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='item_state'").get() as
    | { sql: string }
    | undefined;
  if (old && (/'liked'/.test(old.sql) || !/variant/.test(old.sql))) {
    const cols = (db.prepare("PRAGMA table_info(item_state)").all() as { name: string }[]).map((c) => c.name);
    const has = (c: string) => cols.includes(c);
    db.exec("BEGIN; ALTER TABLE item_state RENAME TO item_state_old;");
    db.exec(CREATE);
    db.exec(`INSERT INTO item_state (slug, status, qty_owned, color, variant, budget, paid, note, reason, updated_at)
      SELECT slug, CASE status WHEN 'liked' THEN 'wishlist' ELSE status END, qty_owned, NULL,
        ${has("fit") ? `CASE WHEN fit IS NULL THEN NULL ELSE json_object('fit', fit) END` : "NULL"},
        ${has("budget") ? "budget" : "NULL"}, paid, note, reason, updated_at
      FROM item_state_old;
      DROP TABLE item_state_old; COMMIT;`);
  } else {
    db.exec(CREATE);
  }
  return db;
}

const db = () => (g.__armadio ??= open());

type Row = {
  slug: string;
  status: UserStatus;
  qty_owned: number;
  color: string | null;
  variant: string | null;
  budget: number | null;
  paid: number | null;
  note: string | null;
  reason: string | null;
};

const parseVariant = (v: string | null): Attrs | null => {
  if (!v) return null;
  try {
    const o = JSON.parse(v) as unknown;
    return o && typeof o === "object" ? (o as Attrs) : null;
  } catch {
    return null;
  }
};

const fromRow = (r: Row): UserState => ({
  slug: r.slug,
  status: r.status,
  qtyOwned: r.qty_owned,
  color: r.color,
  variant: parseVariant(r.variant),
  budget: r.budget,
  paid: r.paid,
  note: r.note,
  reason: r.reason,
});

export function getStates(): Record<string, UserState> {
  const rows = db()
    .prepare("SELECT slug, status, qty_owned, color, variant, budget, paid, note, reason FROM item_state")
    .all() as Row[];
  return Object.fromEntries(rows.map((r) => [r.slug, fromRow(r)]));
}

export type Patch = Partial<Omit<UserState, "slug">>;

/** Aggiorna solo i campi indicati; crea la riga se manca. `base` è lo stato attuale. */
export function savePatch(slug: string, base: UserState, patch: Patch): UserState {
  const next: UserState = { ...base, ...patch, slug };
  db()
    .prepare(
      `INSERT INTO item_state (slug, status, qty_owned, color, variant, budget, paid, note, reason, updated_at)
       VALUES (?,?,?,?,?,?,?,?,?, datetime('now'))
       ON CONFLICT(slug) DO UPDATE SET status=excluded.status, qty_owned=excluded.qty_owned, color=excluded.color,
         variant=excluded.variant, budget=excluded.budget, paid=excluded.paid, note=excluded.note, reason=excluded.reason,
         updated_at=excluded.updated_at`,
    )
    .run(
      next.slug,
      next.status,
      next.qtyOwned,
      next.color,
      next.variant ? JSON.stringify(next.variant) : null,
      next.budget,
      next.paid,
      next.note,
      next.reason,
    );
  return next;
}
