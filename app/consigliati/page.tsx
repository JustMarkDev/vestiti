import type { Metadata } from "next";
import RecommendedView from "@/components/RecommendedView";
import { GROUPS } from "@/lib/data/index";
import { eur } from "@/lib/plan";
import { loadAll } from "@/lib/server-data";

export const metadata: Metadata = { title: "Consigliati" };
export const dynamic = "force-dynamic";

export default function RecommendedPage() {
  const { cards, summary } = loadAll();
  const r = summary.recommended;
  const pct = r.pieces ? Math.round((r.ownedPieces / r.pieces) * 100) : 0;
  return (
    <div>
      <p className="label mb-3">Consigliati per te</p>
      <h1 className="h-display mb-3 text-[40px] text-ink emboss md:text-[56px]">Da dove cominciare</h1>
      <p className="mb-8 max-w-2xl text-[16px] leading-relaxed text-body">
        I capi che ti consiglio per un armadio completo, con i più importanti in cima. Non sono né nel tuo armadio né in
        wishlist: segna quelli che hai già, scarta quelli che non fanno per te. Nel{" "}
        <a href="/catalogo" className="font-semibold text-accent hover:underline">
          catalogo
        </a>{" "}
        trovi tutto il resto.
      </p>

      <div className="raised mb-10 grid gap-6 p-6 md:grid-cols-[1.3fr_1fr_1fr] md:p-7">
        <div>
          <p className="label">Consigliati già presi</p>
          <p className="mt-1 font-display text-5xl font-bold tracking-tight emboss">
            {r.ownedPieces}
            <span className="text-muted">/{r.pieces}</span>
          </p>
          <div
            className="meter mt-4"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Avanzamento"
          >
            <i style={{ width: `${Math.max(pct, 2)}%` }} />
          </div>
        </div>
        <div>
          <p className="label">Per completarli</p>
          <p className="mt-1 font-display text-3xl font-bold tracking-tight">{eur(Math.round(r.toSpend.target))}</p>
          <p className="mt-1 text-sm text-muted">
            tra {eur(Math.round(r.toSpend.min))} e {eur(Math.round(r.toSpend.max))}
          </p>
        </div>
        <div>
          <p className="label">Già speso</p>
          <p className="mt-1 font-display text-3xl font-bold tracking-tight">{eur(Math.round(summary.spent))}</p>
          <p className="mt-1 text-sm text-muted">somma di quanto hai segnato</p>
        </div>
      </div>

      <RecommendedView cards={cards} groups={GROUPS} />
    </div>
  );
}
