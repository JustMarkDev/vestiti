"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Icon from "./Icon";
import Photo from "./Photo";
import Swatches from "./Swatches";
import { PriceBlock } from "./ui";
import { useItemState } from "./useItemState";
import { useSelection } from "./useSelection";
import type { CardData } from "@/lib/cards";
import { SHOPS } from "@/lib/data/shops";
import { eur, formatDate, MAX_BUDGET, MAX_PAID } from "@/lib/plan";
import { AXIS_LABEL, DISLIKE_REASONS, MATERIAL_LABEL, PATTERN_LABEL, valueLabel, type Axis } from "@/lib/types";
import { sameVariantProducts } from "@/lib/variants";

export default function ItemHero({ card }: { card: CardData }) {
  const it = useItemState(card.state);
  const { state } = it;
  const budget = state.budget ?? card.budget;
  const [material, setMaterial] = useState<string | null>(null);
  const [pattern, setPattern] = useState<string | null>(null);
  const [budgetError, setBudgetError] = useState<string | null>(null);
  const [paidError, setPaidError] = useState<string | null>(null);
  const tags = useMemo(() => ({ material, pattern }), [material, pattern]);
  const sel = useSelection({ ...card, budget }, state, it.choose, tags);
  const r = sel.resolved;

  const disliked = state.status === "disliked";
  const owned = state.status === "owned";
  const wish = state.status === "wishlist";

  const combo = (m: string | null, pat: string | null) =>
    card.products.some((p) => (!m || p.materials.includes(m)) && (!pat || p.pattern === pat));
  const materials = useMemo(
    () =>
      [...new Set(card.products.filter((p) => !pattern || p.pattern === pattern).flatMap((p) => p.materials))].sort(),
    [card.products, pattern],
  );
  const patterns = useMemo(
    () => [...new Set(card.products.filter((p) => !material || p.materials.includes(material)).map((p) => p.pattern))],
    [card.products, material],
  );

  const list = useMemo(() => {
    if (!r) return [];
    return sameVariantProducts(sel.pool, card.axes, r.attrs).sort((a, b) => a.price - b.price);
  }, [sel.pool, card.axes, r]);

  if (!r) return null;
  const prices = list.map((p) => p.price);

  return (
    <div className="space-y-6">
      <div className="raised p-4">
        <div className={`stage aspect-[3/4] ${disliked ? "grayscale" : ""}`}>
          <Photo
            src={r.color.image}
            alt={`${r.product.name} · ${r.color.name}`}
            eager
            className="h-full w-full object-contain p-4"
          />
        </div>

        <div className="mt-5 space-y-5 px-1">
          {card.axes.length > 0 && (
            <div className="space-y-4">
              {card.axes.map((axis: Axis) => {
                const opts = sel.options(axis);
                if (opts.length < 2) return null;
                return (
                  <div key={axis}>
                    <p className="label mb-2">{AXIS_LABEL[axis]}</p>
                    <div className="opts" role="radiogroup" aria-label={AXIS_LABEL[axis]}>
                      {opts.map((v) => (
                        <button
                          key={v}
                          type="button"
                          role="radio"
                          className="opt"
                          aria-checked={r.attrs[axis] === v}
                          onClick={() => sel.setAxis(axis, v)}
                        >
                          {valueLabel(axis, v)}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div>
            <p className="label mb-2">
              Colore · <span className="text-ink">{r.color.name}</span>
            </p>
            <Swatches families={sel.families} value={r.family} onChange={sel.setFamily} />
          </div>

          <PriceBlock
            price={r.product.price}
            was={r.product.was}
            budget={budget}
            range={{ min: Math.min(...prices), max: Math.max(...prices), count: prices.length }}
            big
          />
          <p className="text-xs text-muted">
            Foto e prezzo dal sito di {SHOPS[r.product.retailer].name}, letti il {formatDate(r.product.fetched)}. Il
            prezzo può cambiare.
          </p>
        </div>
      </div>

      <div className="raised p-4">
        {(materials.length > 1 || patterns.length > 1) && (
          <div className="mb-5 grid gap-4 sm:grid-cols-2">
            {materials.length > 1 && (
              <label className="block">
                <span className="label mb-2 block">Materiale</span>
                <select
                  className="field"
                  value={material ?? ""}
                  onChange={(e) => {
                    const next = e.target.value || null;
                    setMaterial(next);
                    if (pattern && !combo(next, pattern)) setPattern(null);
                  }}
                >
                  <option value="">Tutti</option>
                  {materials.map((m) => (
                    <option key={m} value={m}>
                      {MATERIAL_LABEL[m] ?? m}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {patterns.length > 1 && (
              <label className="block">
                <span className="label mb-2 block">Fantasia</span>
                <select
                  className="field"
                  value={pattern ?? ""}
                  onChange={(e) => {
                    const next = e.target.value || null;
                    setPattern(next);
                    if (material && !combo(material, next)) setMaterial(null);
                  }}
                >
                  <option value="">Tutte</option>
                  {patterns.map((m) => (
                    <option key={m} value={m}>
                      {PATTERN_LABEL[m] ?? m}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}

        <p className="label mb-3">
          {list.length} {list.length === 1 ? "prodotto" : "prodotti"} con questa variante
        </p>
        <ul className="space-y-2.5">
          {list.map((p) => {
            const on = p.id === r.product.id;
            return (
              <li key={p.id}>
                <div className={`flex items-center gap-3 rounded-2xl p-2.5 ${on ? "sunk" : "raised-sm"}`}>
                  <button
                    type="button"
                    onClick={() => sel.pick(p)}
                    aria-pressed={on}
                    aria-label={`Mostra ${p.name}`}
                    className="stage block h-[64px] w-[48px] shrink-0"
                    style={{ borderRadius: 10 }}
                  >
                    <Photo
                      src={(p.colors.find((c) => c.family === r.family) ?? p.colors[0]).image}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold text-ink">{p.name}</p>
                    <p className="text-xs text-muted">
                      {SHOPS[p.retailer].name} · {p.colors.length} {p.colors.length === 1 ? "colore" : "colori"}
                      {p.gender === "unisex" ? " · unisex" : ""}
                    </p>
                    {p.materials.length > 0 && (
                      <p className="mt-1 flex flex-wrap gap-1">
                        {p.materials.slice(0, 3).map((m) => (
                          <span key={m} className="chip !px-2 !py-0.5 !text-[11px]">
                            {MATERIAL_LABEL[m] ?? m}
                          </span>
                        ))}
                      </p>
                    )}
                    {p.composition && (
                      <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-body">{p.composition}</p>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-display text-lg font-bold">{eur(p.price)}</p>
                    {p.was && p.was > p.price && <p className="text-xs text-muted line-through">{eur(p.was)}</p>}
                    {p.price > budget && <p className="text-[11px] text-warn">sopra budget</p>}
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-icon btn-sm shrink-0"
                    aria-label={`Apri ${p.name} sul sito del negozio`}
                    title="Apri sul sito"
                  >
                    <Icon name="external" size={15} />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <label className="block">
            <span className="label mb-2 block">Il tuo budget massimo per questo capo (€)</span>
            <input
              key={budget}
              className="field"
              inputMode="decimal"
              defaultValue={state.budget ?? ""}
              placeholder={String(card.defaultBudget)}
              onBlur={(e) => {
                const raw = e.target.value.trim().replace(",", ".");
                if (raw === "") {
                  setBudgetError(null);
                  it.budget(null);
                  return;
                }
                const n = Number(raw);
                if (!Number.isFinite(n) || n < 1 || n > MAX_BUDGET) {
                  e.target.value = state.budget === null ? "" : String(state.budget);
                  setBudgetError(`Inserisci un importo tra 1 e ${eur(MAX_BUDGET)}.`);
                  return;
                }
                setBudgetError(null);
                it.budget(n);
              }}
            />
            {budgetError && <p className="mt-1 text-xs text-bad">{budgetError}</p>}
          </label>
          {state.budget !== null && (
            <button type="button" className="btn btn-sm" onClick={() => it.budget(null)}>
              <Icon name="undo" size={14} /> Torna a {eur(card.defaultBudget)}
            </button>
          )}
        </div>
        <p className="mt-2 text-xs text-muted">
          Il budget decide quale prodotto è proposto per primo e come si calcola la spesa.
        </p>
      </div>

      <div className="raised p-4">
        <p className="label mb-3">La tua scelta</p>
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            aria-pressed={wish}
            disabled={owned}
            onClick={() => it.status(wish ? "none" : "wishlist")}
            className="btn flex-col gap-1 py-3 text-[12px]"
            style={{ minHeight: 66 }}
          >
            <Icon name="heart" size={20} />
            Wishlist
          </button>
          <button
            type="button"
            aria-pressed={owned}
            onClick={() => it.status(owned ? "none" : "owned")}
            className="btn flex-col gap-1 py-3 text-[12px]"
            style={{ minHeight: 66 }}
          >
            <Icon name="check" size={20} />
            Ce l&apos;ho
          </button>
          <button
            type="button"
            aria-pressed={disliked}
            onClick={() => it.status(disliked ? "none" : "disliked")}
            className="btn flex-col gap-1 py-3 text-[12px]"
            style={{ minHeight: 66 }}
          >
            <Icon name={disliked ? "undo" : "x"} size={20} />
            {disliked ? "Ripristina" : "Non mi piace"}
          </button>
        </div>
        {card.tier !== "catalogo" && !owned && !disliked && (
          <p className="mt-3 text-xs text-muted">
            È tra i capi che ti consiglio per un armadio completo ({card.qty} {card.qty === 1 ? "pezzo" : "pezzi"}). Non
            è in wishlist finché non lo aggiungi tu.
          </p>
        )}

        {owned && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="label mb-2">Quanti ne hai{card.tier !== "catalogo" ? ` (consigliati ${card.qty})` : ""}</p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="btn btn-icon btn-sm"
                  aria-label="Uno in meno"
                  onClick={() => it.qty(state.qtyOwned - 1)}
                >
                  <Icon name="minus" size={16} />
                </button>
                <span className="sunk grid h-10 min-w-[64px] place-items-center px-3 font-mono text-lg font-semibold">
                  {state.qtyOwned}
                </span>
                <button
                  type="button"
                  className="btn btn-icon btn-sm"
                  aria-label="Uno in più"
                  onClick={() => it.qty(state.qtyOwned + 1)}
                >
                  <Icon name="plus" size={16} />
                </button>
              </div>
            </div>
            <label className="block">
              <span className="label mb-2 block">Totale speso (€)</span>
              <input
                className="field"
                inputMode="decimal"
                placeholder={String(Math.round(r.product.price * Math.max(1, state.qtyOwned)))}
                defaultValue={state.paid ?? ""}
                onBlur={(e) => {
                  const raw = e.target.value.trim().replace(",", ".");
                  if (raw === "") {
                    setPaidError(null);
                    it.paid(null);
                    return;
                  }
                  const n = Number(raw);
                  if (!Number.isFinite(n) || n < 0 || n > MAX_PAID) {
                    e.target.value = state.paid === null ? "" : String(state.paid);
                    setPaidError(`Inserisci un importo tra 0 e ${eur(MAX_PAID)}.`);
                    return;
                  }
                  setPaidError(null);
                  it.paid(n);
                }}
              />
              {paidError && <p className="mt-1 text-xs text-bad">{paidError}</p>}
            </label>
          </div>
        )}

        {disliked && (
          <div className="mt-5 space-y-3">
            <div>
              <p className="label mb-2">Perché non ti piace?</p>
              <div className="flex flex-wrap gap-2">
                {DISLIKE_REASONS.map((x) => (
                  <button
                    key={x}
                    type="button"
                    aria-pressed={state.reason === x}
                    onClick={() => it.status("disliked", x)}
                    className="btn btn-sm"
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
            {card.alt.length > 0 && (
              <div>
                <p className="label mb-2">Alternative</p>
                <div className="flex flex-wrap gap-2">
                  {card.alt.map((a) => (
                    <Link key={a.slug} href={`/capo/${a.slug}`} className="btn btn-sm">
                      {a.name}
                      <Icon name="arrow" size={14} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <label className="mt-5 block">
          <span className="label mb-2 block">Appunti</span>
          <textarea
            className="field"
            placeholder="Taglia provata, negozio, dubbi…"
            defaultValue={state.note ?? ""}
            onBlur={(e) => {
              if ((e.target.value.trim() || null) !== state.note) it.note(e.target.value);
            }}
          />
        </label>
        {it.pending && (
          <p className="mt-2 text-xs text-muted" aria-live="polite">
            Salvo…
          </p>
        )}
      </div>
    </div>
  );
}
