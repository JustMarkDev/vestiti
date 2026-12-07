"use client";

import Link from "next/link";
import Icon from "./Icon";
import Photo from "./Photo";
import Swatches from "./Swatches";
import { PriceBlock, StatusBadge } from "./ui";
import { useItemState } from "./useItemState";
import { useSelection } from "./useSelection";
import type { CardData } from "@/lib/cards";
import { SHOPS } from "@/lib/data/shops";
import { AXIS_LABEL, DISLIKE_REASONS, valueLabel, type Axis } from "@/lib/types";

export default function ItemCard({
  card,
  index = 0,
  onTouch,
}: {
  card: CardData;
  index?: number;
  onTouch?: (slug: string) => void;
}) {
  const it = useItemState(card.state);
  const { state } = it;
  const sel = useSelection(card, state, it.choose);
  const r = sel.resolved;

  const disliked = state.status === "disliked";
  const owned = state.status === "owned";
  const wish = state.status === "wishlist";

  // ogni cambio di stato avvisa chi mostra la lista, che tiene il capo in vista finché non cambi filtro
  const change = (st: Parameters<typeof it.status>[0], reason?: string | null) => {
    onTouch?.(card.slug);
    it.status(st, reason);
  };

  return (
    <article
      className={`raised rise flex flex-col p-3 ${disliked ? "opacity-70" : ""}`}
      style={{ animationDelay: `${Math.min(index, 12) * 30}ms` }}
      data-status={state.status}
    >
      <Link href={`/capo/${card.slug}`} className="stage relative block aspect-[3/4]" aria-label={`Apri ${card.name}`}>
        <div className={`h-full w-full ${disliked ? "grayscale" : ""}`}>
          <Photo
            src={r?.color.image}
            alt={`${card.name}${r ? ` · ${r.color.name}` : ""}`}
            className="h-full w-full object-contain p-2"
          />
        </div>
        <span className="absolute left-2.5 top-2.5">
          <StatusBadge tier={card.tier} status={state.status} qtyOwned={state.qtyOwned} qty={card.qty} />
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-1.5 pt-3.5">
        <h3 className="font-display text-[18px] font-bold leading-[1.15] tracking-[-0.02em] text-ink">
          <Link href={`/capo/${card.slug}`} className="hover:text-accent">
            {card.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-body">{card.tagline}</p>

        {disliked ? (
          <div className="mt-3 space-y-2">
            {state.reason ? (
              <p className="text-xs text-muted">Motivo: {state.reason}</p>
            ) : (
              <div>
                <p className="label mb-1.5">Perché?</p>
                <div className="flex flex-wrap gap-1.5">
                  {DISLIKE_REASONS.map((x) => (
                    <button key={x} type="button" className="chip hover:text-ink" onClick={() => change("disliked", x)}>
                      {x}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {card.alt.length > 0 && (
              <p className="text-xs text-body">
                Prova invece:{" "}
                {card.alt.map((a, i) => (
                  <span key={a.slug}>
                    {i > 0 && ", "}
                    <Link
                      href={`/capo/${a.slug}`}
                      className="font-semibold text-accent underline-offset-2 hover:underline"
                    >
                      {a.name}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        ) : (
          r && (
            <div className="mt-3 space-y-3">
              {card.axes.length > 0 && (
                <div className="grid grid-cols-1 gap-1.5">
                  {card.axes.map((axis: Axis) => {
                    const opts = sel.options(axis);
                    if (opts.length < 2) return null;
                    return (
                      <label key={axis} className="block">
                        <span className="sr-only">{AXIS_LABEL[axis]}</span>
                        <select
                          className="field !text-[13px]"
                          value={r.attrs[axis] ?? ""}
                          aria-label={AXIS_LABEL[axis]}
                          onChange={(e) => sel.setAxis(axis, e.target.value)}
                        >
                          {opts.map((v) => (
                            <option key={v} value={v}>
                              {valueLabel(axis, v)}
                            </option>
                          ))}
                        </select>
                      </label>
                    );
                  })}
                </div>
              )}
              <PriceBlock price={r.product.price} was={r.product.was} budget={card.budget} />
              <Swatches families={sel.families} value={r.family} onChange={sel.setFamily} max={9} />
              <p className="text-xs text-muted">
                {SHOPS[r.product.retailer]?.name ?? r.product.retailer} ·{" "}
                <a
                  href={r.product.url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-2 hover:text-accent hover:underline"
                >
                  {r.product.name}
                </a>
              </p>
            </div>
          )
        )}
        {!disliked && card.tier !== "catalogo" && card.qty > 1 && (
          <p className="mt-2 text-xs text-muted">
            Consigliati: {card.qty}
            {card.colorPlan ? ` · ${card.colorPlan}` : ""}
          </p>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {disliked ? (
          <button type="button" className="btn btn-sm col-span-3" onClick={() => change("none")}>
            <Icon name="undo" size={15} /> Ripristina
          </button>
        ) : (
          <>
            <button
              type="button"
              aria-pressed={wish}
              disabled={owned}
              onClick={() => change(wish ? "none" : "wishlist")}
              className="btn flex-col gap-0.5 py-2 text-[11px]"
              style={{ minHeight: 52 }}
            >
              <Icon name="heart" size={17} />
              Wishlist
            </button>
            <button
              type="button"
              aria-pressed={owned}
              onClick={() => change(owned ? "none" : "owned")}
              className="btn btn-good flex-col gap-0.5 py-2 text-[11px]"
              style={{ minHeight: 52 }}
            >
              <Icon name="check" size={17} />
              Ce l&apos;ho
            </button>
            <button
              type="button"
              onClick={() => change("disliked")}
              className="btn btn-bad flex-col gap-0.5 py-2 text-[11px]"
              style={{ minHeight: 52 }}
            >
              <Icon name="x" size={17} />
              Non mi piace
            </button>
          </>
        )}
      </div>
    </article>
  );
}
