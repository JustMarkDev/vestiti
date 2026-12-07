import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/ui";
import { EVENTS, MONTH_THEMES } from "@/lib/data/calendar";
import { ITEMS, SHOPS } from "@/lib/data/index";
import { productsOf } from "@/lib/catalog";
import { MONTHS_FULL, defaultState, needsRecommended, isWishlist } from "@/lib/plan";
import { currentMonth, loadAll } from "@/lib/server-data";

export const metadata: Metadata = { title: "Dove e quando" };
export const dynamic = "force-dynamic";

export default function WherePage() {
  const { states } = loadAll();
  const month = currentMonth();
  const today = new Date(new Date().toDateString());

  // per ogni mese: i consigliati da prendere e i capi in wishlist che conviene comprare in quel mese
  const byMonth = MONTHS_FULL.map((_, m) =>
    ITEMS.filter((i) => {
      const st = states[i.slug] ?? defaultState(i);
      return i.buyMonths.includes(m + 1) && (needsRecommended(i, st) || isWishlist(st));
    }),
  );

  const counts = new Map<string, number>();
  for (const i of ITEMS) for (const p of productsOf(i.slug)) counts.set(p.retailer, (counts.get(p.retailer) ?? 0) + 1);

  return (
    <div className="space-y-20">
      <div>
        <p className="label mb-3">Dove e quando</p>
        <h1 className="h-display mb-4 text-[40px] text-ink emboss md:text-[56px]">Il calendario degli acquisti</h1>
        <p className="max-w-2xl text-[17px] leading-relaxed text-body">
          Quando comprare ogni capo per pagarlo il meno possibile, e le condizioni di spedizione e reso dei negozi. Se
          vuoi provare qualcosa di persona, i siti dei negozi ti fanno scegliere quello più vicino.
        </p>
      </div>

      <section>
        <SectionTitle eyebrow="Date da segnare" title="Prossime occasioni" />
        <div className="grid gap-5 md:grid-cols-3">
          {EVENTS.map((e) => {
            const d = new Date(e.date);
            const past = d < today;
            const days = Math.round((d.getTime() - today.getTime()) / 86400000);
            return (
              <div key={e.date} className={`raised p-5 ${past ? "opacity-60" : ""}`}>
                <p className="label">
                  {d.toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}
                </p>
                <h3 className="mt-2 font-display text-[22px] font-bold leading-tight tracking-[-0.02em] emboss">
                  {e.label}
                </h3>
                <p className="mt-1 font-mono text-sm text-accent">
                  {past ? "passato" : days === 0 ? "oggi" : `tra ${days} giorni`}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-body">{e.note}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="Mese per mese" title="Cosa comprare, e quando" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {MONTHS_FULL.map((name, i) => {
            const list = byMonth[i];
            const cur = month === i + 1;
            return (
              <article key={name} className={`${cur ? "raised ring-2 ring-accent/40" : "raised-sm"} p-5`}>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] emboss">{name}</h3>
                  {cur && <span className="chip chip-accent">Adesso</span>}
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-body">{MONTH_THEMES[i + 1]}</p>
                {list.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {list.map((it) => (
                      <li key={it.slug}>
                        <Link href={`/capo/${it.slug}`} className="chip hover:text-accent">
                          {it.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-xs text-muted">Niente da comprare.</p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="Negozi" title="Spedizione e reso" />
        <p className="mb-6 max-w-2xl text-sm text-muted">
          Solo condizioni confermate, con il link a dove le ho lette («sito ufficiale» oppure «fonte indipendente»). Ciò
          che non ho potuto confermare non compare: si guarda sul sito prima di ordinare. Letto il 7 novembre 2026.
        </p>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Object.values(SHOPS).map((s) => (
            <article key={s.key} className="raised-sm flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-[19px] font-bold tracking-[-0.02em]">{s.name}</h3>
                  <p className="label mt-1">{s.fisico ? "Online e in negozio" : "Solo online"}</p>
                </div>
                {counts.get(s.key) ? (
                  <span className="chip chip-accent">{counts.get(s.key)} prodotti nel catalogo</span>
                ) : null}
              </div>
              <ul className="mt-4 space-y-3 text-[13.5px] leading-relaxed">
                {s.facts.map((f) => (
                  <li key={f.text}>
                    <p className="text-ink">{f.text}</p>
                    <a
                      href={f.source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-muted underline-offset-2 hover:text-accent hover:underline"
                    >
                      {f.source.kind === "ufficiale" ? "Sito ufficiale" : "Fonte indipendente"} · {f.source.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={s.url} target="_blank" rel="noreferrer" className="btn btn-sm mt-4 self-start">
                Apri il sito
                <Icon name="external" size={13} />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
