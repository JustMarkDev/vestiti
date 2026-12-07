"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Icon from "./Icon";
import Photo from "./Photo";
import { useItemState } from "./useItemState";
import type { CardData } from "@/lib/cards";
import { eur } from "@/lib/plan";
import type { Group } from "@/lib/types";
import { resolve } from "@/lib/variants";

function Row({ card, onTouch }: { card: CardData; onTouch: (slug: string) => void }) {
  const it = useItemState(card.state);
  const { state } = it;
  const have = Math.min(state.qtyOwned, card.qty);
  const done = have >= card.qty;
  const r = resolve(card.products, card.axes, { ...card.preferred, ...state.variant }, state.color, card.budget);
  const disliked = state.status === "disliked";

  if (disliked) {
    return (
      <li className="sunk flex items-center gap-3 p-2.5 pr-3 sm:gap-4">
        <div className="stage h-[48px] w-[38px] shrink-0 opacity-60" style={{ borderRadius: 10 }}>
          <Photo src={r?.color.image} alt="" className="h-full w-full object-contain grayscale" />
        </div>
        <p className="min-w-0 flex-1 truncate text-sm text-body">
          <span className="font-semibold line-through">{card.name}</span> · scartato
          {state.reason ? ` (${state.reason})` : ""}
        </p>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => {
            onTouch(card.slug);
            it.status("none");
          }}
        >
          <Icon name="undo" size={14} />
          Ripristina
        </button>
      </li>
    );
  }

  return (
    <li className={`raised-sm flex items-center gap-3 p-2.5 pr-3 sm:gap-4 ${done ? "opacity-80" : ""}`}>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={done ? `${card.name}: tutti presi, togli` : `${card.name}: segna come preso`}
        className="check shrink-0"
        onClick={() => {
          onTouch(card.slug);
          it.qty(done ? 0 : card.qty);
        }}
      >
        <Icon name="check" size={18} strokeWidth={3} />
      </button>
      <Link
        href={`/capo/${card.slug}`}
        className="stage block h-[72px] w-[54px] shrink-0"
        style={{ borderRadius: 12 }}
        aria-hidden
        tabIndex={-1}
      >
        <Photo src={r?.color.image} alt="" className="h-full w-full object-contain" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link
          href={`/capo/${card.slug}`}
          className={`block truncate font-display text-[16px] font-bold leading-tight hover:text-accent ${done ? "text-muted line-through decoration-1" : "text-ink"}`}
        >
          {card.name}
        </Link>
        <p className="mt-0.5 truncate text-xs text-muted">
          {card.tier === "core" ? "Priorità · " : ""}
          {card.colorPlan ?? r?.color.name} · {r ? eur(r.product.price) : "—"}
          {card.qty > 1 ? " a pezzo" : ""}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          className="btn btn-icon btn-sm"
          aria-label="Uno in meno"
          onClick={() => {
            onTouch(card.slug);
            it.qty(state.qtyOwned - 1);
          }}
          disabled={state.qtyOwned <= 0}
        >
          <Icon name="minus" size={14} />
        </button>
        <span
          className="sunk grid h-[34px] min-w-[52px] place-items-center px-2 font-mono text-[13px] font-semibold"
          style={{ borderRadius: 10 }}
        >
          {have}/{card.qty}
        </span>
        <button
          type="button"
          className="btn btn-icon btn-sm"
          aria-label="Uno in più"
          onClick={() => {
            onTouch(card.slug);
            it.qty(state.qtyOwned + 1);
          }}
          disabled={state.qtyOwned >= card.qty}
        >
          <Icon name="plus" size={14} />
        </button>
        <button
          type="button"
          className="btn btn-icon btn-sm btn-bad hidden sm:inline-flex"
          aria-label={`Non mi serve: ${card.name}`}
          title="Non mi serve"
          onClick={() => {
            onTouch(card.slug);
            it.status("disliked", "Non mi serve");
          }}
        >
          <Icon name="x" size={14} />
        </button>
      </div>
    </li>
  );
}

type View = "mancano" | "presi" | "tutti";

export default function RecommendedView({ cards, groups }: { cards: CardData[]; groups: Group[] }) {
  const [view, setView] = useState<View>("mancano");
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const touch = (slug: string) => setTouched((t) => new Set(t).add(slug));

  const sections = useMemo(
    () =>
      groups.map((g) => {
        const rec = cards
          .filter((c) => c.group === g.key && c.tier !== "catalogo")
          .sort((a, b) => (a.tier === "core" ? 0 : 1) - (b.tier === "core" ? 0 : 1));
        const live = rec.filter((c) => c.state.status !== "disliked");
        const need = live.filter((c) => c.state.qtyOwned < c.qty || touched.has(c.slug));
        const done = live.filter((c) => c.state.qtyOwned >= c.qty || touched.has(c.slug));
        const kept = rec.filter((c) => touched.has(c.slug) && c.state.status === "disliked");
        const pieces = live.reduce((a, c) => a + c.qty, 0);
        const have = live.reduce((a, c) => a + Math.min(c.state.qtyOwned, c.qty), 0);
        return { g, live, need, done, kept, pieces, have };
      }),
    [cards, groups, touched],
  );
  const dislikedCount = cards.filter((c) => c.tier !== "catalogo" && c.state.status === "disliked").length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="seg" role="group" aria-label="Mostra">
          {(
            [
              ["mancano", "Da prendere"],
              ["presi", "Presi"],
              ["tutti", "Tutti"],
            ] as [View, string][]
          ).map(([k, l]) => (
            <button
              key={k}
              aria-pressed={view === k}
              onClick={() => {
                setView(k);
                setTouched(new Set());
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <Link href="/catalogo" className="btn btn-sm">
          Scartati dai consigliati: {dislikedCount}
          <Icon name="arrow" size={14} />
        </Link>
      </div>

      <div className="space-y-10">
        {sections.map(({ g, live, need, done, kept, pieces, have }) => {
          const base = view === "mancano" ? need : view === "presi" ? done : live;
          const rows = [...base, ...kept.filter((k) => !base.includes(k))];
          if (live.length === 0 && kept.length === 0) return null;
          if (rows.length === 0) {
            if (view === "mancano") {
              return (
                <section key={g.key}>
                  <h2 className="font-display text-xl font-bold">{g.name}</h2>
                  <p className="sunk mt-3 px-4 py-3 text-sm text-good">
                    Completa: hai tutti i capi consigliati in questa categoria.
                  </p>
                </section>
              );
            }
            return null;
          }
          return (
            <section key={g.key} aria-labelledby={`h-${g.key}`}>
              <div className="mb-3 flex items-end justify-between gap-4">
                <div>
                  <h2 id={`h-${g.key}`} className="font-display text-[22px] font-bold tracking-[-0.025em] emboss">
                    {g.name}
                  </h2>
                  <p className="text-sm text-muted">{g.blurb}</p>
                </div>
                <div className="flex w-40 items-center gap-3">
                  <div className="meter flex-1" style={{ height: 10 }}>
                    <i style={{ width: `${pieces ? Math.max(4, (have / pieces) * 100) : 4}%` }} />
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {have}/{pieces}
                  </span>
                </div>
              </div>
              <ul className="space-y-3">
                {rows.map((c) => (
                  <Row key={c.slug} card={c} onTouch={touch} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
