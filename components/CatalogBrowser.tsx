"use client";

import { useMemo, useState } from "react";
import ItemCard from "./ItemCard";
import Icon from "./Icon";
import type { CardData } from "@/lib/cards";
import { SUBCATEGORIES } from "@/lib/data/taxonomy";
import { MATERIAL_LABEL, SEASON_LABEL, SEASONS, type Group, type GroupKey } from "@/lib/types";

type StatusFilter = "tutto" | "consigliati" | "wishlist" | "armadio" | "scartati";
type Sort = "ordine" | "prezzo-su" | "prezzo-giu" | "nome";

const priority = (t: CardData["tier"]) => (t === "core" ? 0 : t === "utile" ? 1 : 2);
const fromPrice = (k: CardData) => Math.min(...k.products.map((p) => p.price));

export default function CatalogBrowser({
  cards,
  groups,
  seasons,
  initialGroup,
}: {
  cards: CardData[];
  groups: Group[];
  /** stagioni per slug (non servono alla card, solo al filtro) */
  seasons: Record<string, string[]>;
  initialGroup?: GroupKey | "all";
}) {
  const [group, setGroup] = useState<GroupKey | "all">(initialGroup ?? "all");
  const [sub, setSub] = useState<string>("all");
  const [status, setStatus] = useState<StatusFilter>("tutto");
  const [season, setSeason] = useState<string>("all");
  const [material, setMaterial] = useState<string>("all");
  const [sort, setSort] = useState<Sort>("ordine");
  const [q, setQ] = useState("");
  // capi su cui hai appena agito: restano visibili anche se non rientrano più nel filtro, finché non lo cambi
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const touch = (slug: string) => setTouched((t) => new Set(t).add(slug));
  const clear = () => setTouched(new Set());

  const order = useMemo(() => new Map(cards.map((c, i) => [c.slug, i])), [cards]);
  const groupOrder = (k: GroupKey) => groups.findIndex((g) => g.key === k);
  const subItems =
    group !== "all" && sub !== "all" ? new Set(SUBCATEGORIES[group].find((s) => s.key === sub)?.items ?? []) : null;
  const allMaterials = useMemo(
    () => [...new Set(cards.flatMap((c) => c.products.flatMap((p) => p.materials)))].sort(),
    [cards],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: 0 };
    for (const k of cards) {
      if (k.state.status === "disliked") continue;
      c.all++;
      c[k.group] = (c[k.group] ?? 0) + 1;
    }
    return c;
  }, [cards]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = cards.filter((k) => {
      if (group !== "all" && k.group !== group) return false;
      if (subItems && !subItems.has(k.slug)) return false;
      if (season !== "all" && !seasons[k.slug]?.includes(season)) return false;
      if (material !== "all" && !k.products.some((p) => p.materials.includes(material))) return false;
      if (needle && !`${k.name} ${k.tagline}`.toLowerCase().includes(needle)) return false;
      if (touched.has(k.slug)) return true;
      const s = k.state.status;
      switch (status) {
        case "tutto":
          return s !== "disliked";
        case "consigliati":
          return k.tier !== "catalogo" && s !== "disliked" && k.state.qtyOwned < k.qty;
        case "wishlist":
          return s === "wishlist";
        case "armadio":
          return s === "owned";
        case "scartati":
          return s === "disliked";
      }
    });
    const by: Record<Sort, (a: CardData, b: CardData) => number> = {
      // per categoria; dentro la categoria i consigliati prima (base, poi completa), poi il resto
      ordine: (a, b) =>
        groupOrder(a.group) - groupOrder(b.group) ||
        priority(a.tier) - priority(b.tier) ||
        order.get(a.slug)! - order.get(b.slug)!,
      "prezzo-su": (a, b) => fromPrice(a) - fromPrice(b),
      "prezzo-giu": (a, b) => fromPrice(b) - fromPrice(a),
      nome: (a, b) => a.name.localeCompare(b.name, "it"),
    };
    return out.sort(by[sort]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, groups, order, group, sub, status, season, material, sort, q, touched]);

  const statusOpts: [StatusFilter, string][] = [
    ["tutto", "Tutto il catalogo"],
    ["consigliati", "Consigliati"],
    ["wishlist", "Wishlist"],
    ["armadio", "Il mio armadio"],
    ["scartati", "Scartati"],
  ];

  return (
    <div>
      <div className="mb-6 space-y-4">
        <div className="relative max-w-xl">
          <Icon
            name="search"
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            className="field pl-11"
            type="search"
            placeholder="Cerca un capo: jeans, trench, mocassino, cargo…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              clear();
            }}
            aria-label="Cerca nel catalogo"
          />
        </div>

        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-3 pt-1" role="tablist" aria-label="Categorie">
          {[{ key: "all" as const, name: "Tutto" }, ...groups].map((g) => (
            <button
              key={g.key}
              role="tab"
              aria-selected={group === g.key}
              aria-pressed={group === g.key}
              onClick={() => {
                setGroup(g.key);
                setSub("all");
                clear();
              }}
              className="btn btn-sm shrink-0"
            >
              {g.name}
              <span className="font-mono text-[11px] text-muted">{counts[g.key] ?? 0}</span>
            </button>
          ))}
        </div>

        {group !== "all" && (
          <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label="Sottocategorie">
            {[{ key: "all", name: "Tutte" }, ...SUBCATEGORIES[group]].map((s) => (
              <button
                key={s.key}
                aria-pressed={sub === s.key}
                onClick={() => {
                  setSub(s.key);
                  clear();
                }}
                className={`chip shrink-0 cursor-pointer ${sub === s.key ? "chip-accent !text-accent ring-1 ring-accent/40" : "hover:text-ink"}`}
              >
                {s.name}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <div className="seg" role="group" aria-label="Stato">
            {statusOpts.map(([k, l]) => (
              <button
                key={k}
                aria-pressed={status === k}
                onClick={() => {
                  setStatus(k);
                  clear();
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="seg" role="group" aria-label="Stagione">
            <button
              aria-pressed={season === "all"}
              onClick={() => {
                setSeason("all");
                clear();
              }}
            >
              Ogni stagione
            </button>
            {SEASONS.map((s) => (
              <button
                key={s}
                aria-pressed={season === s}
                onClick={() => {
                  setSeason(s);
                  clear();
                }}
              >
                {SEASON_LABEL[s]}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-body">
            <span className="label">Materiale</span>
            <select
              className="field !min-h-[38px] !w-auto !pr-8"
              value={material}
              onChange={(e) => {
                setMaterial(e.target.value);
                clear();
              }}
            >
              <option value="all">Tutti</option>
              {allMaterials.map((m) => (
                <option key={m} value={m}>
                  {MATERIAL_LABEL[m] ?? m}
                </option>
              ))}
            </select>
          </label>
          <label className="ml-auto flex items-center gap-2 text-sm text-body">
            <span className="label">Ordina</span>
            <select
              className="field !min-h-[38px] !w-auto !pr-8"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              <option value="ordine">Per categoria</option>
              <option value="prezzo-su">Prezzo crescente</option>
              <option value="prezzo-giu">Prezzo decrescente</option>
              <option value="nome">Nome</option>
            </select>
          </label>
        </div>
      </div>

      <p className="label mb-4" aria-live="polite">
        {list.length} {list.length === 1 ? "capo" : "capi"}
      </p>

      {list.length === 0 ? (
        <div className="sunk p-10 text-center text-body">
          <p className="font-display text-xl font-bold text-ink">Niente da mostrare</p>
          <p className="mt-1 text-sm">
            Cambia i filtri{status === "scartati" ? " (non hai ancora scartato nulla)" : ""}.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((k, i) => (
            <ItemCard key={k.slug} card={k} index={i} onTouch={touch} />
          ))}
        </div>
      )}
    </div>
  );
}
