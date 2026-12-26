import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import type { Attrs, UserState, UserStatus } from "./types.ts";
import type { StatePatch } from "./plan.ts";

const DATA_DIR = path.join(process.cwd(), "data");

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
  const db = new DatabaseSync(process.env.ARMADIO_DB ?? path.join(DATA_DIR, "armadio.db"));
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec(CREATE);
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

export function savePatch(slug: string, base: UserState, patch: StatePatch): UserState {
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
