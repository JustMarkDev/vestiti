import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CareGlyphs from "@/components/CareSymbols";
import Icon from "@/components/Icon";
import ItemHero from "@/components/ItemHero";
import MiniItem from "@/components/MiniItem";
import { MonthsStrip, Panel, Seasons } from "@/components/ui";
import { productsOf } from "@/lib/catalog";
import { CARE, GROUPS, ITEM_BY_SLUG, SHOPS } from "@/lib/data/index";
import { eur, MONTHS_FULL } from "@/lib/plan";
import { currentMonth, loadAll } from "@/lib/server-data";
import type { ShopKey } from "@/lib/types";

export const dynamic = "force-dynamic";

/** Sezione della guida alla qualità più vicina a ogni tipologia. */
const GUIDE_OF: Record<string, string> = {
  tshirt: "tshirt",
  canotta: "tshirt",
  henley: "tshirt",
  polo: "tshirt",
  camicia: "camicie",
  overshirt: "camicie",
  maglione: "maglieria",
  cardigan: "maglieria",
  gilet: "maglieria",
  jeans: "denim",
  "giacca-denim": "denim",
  chino: "pantaloni",
  pantaloni: "pantaloni",
  "pantaloni-eleganti": "pantaloni",
  cargo: "pantaloni",
  jogger: "pantaloni",
  piumino: "piumini",
  parka: "piumini",
  guscio: "impermeabili",
  trench: "impermeabili",
  occhiali: "occhiali",
  mocassino: "pelle",
  derby: "pelle",
  chelsea: "pelle",
  "desert-boot": "pelle",
  stivaletto: "pelle",
  "giacca-pelle": "pelle",
  cintura: "pelle",
  portafogli: "pelle",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = ITEM_BY_SLUG[slug];
  return { title: item?.name ?? "Capo non trovato", description: item?.tagline };
}

function List({ items, icon, tone }: { items: string[]; icon: "check" | "minus" | "x" | "alert"; tone: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5 text-[14px] leading-snug text-ink">
          <Icon name={icon} size={16} className={`mt-0.5 shrink-0 ${tone}`} strokeWidth={2.4} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = ITEM_BY_SLUG[slug];
  if (!item) notFound();
  const { cards } = loadAll();
  const byCard = new Map(cards.map((c) => [c.slug, c]));
  const card = byCard.get(slug)!;
  const products = productsOf(slug);
  const group = GROUPS.find((g) => g.key === item.group)!;
  const care = item.care ? CARE[item.care] : null;
  const month = currentMonth();

  // negozi in cui esiste davvero un prodotto di questa tipologia
  const retailers = new Map<ShopKey, { n: number; min: number }>();
  for (const p of products) {
    const r = retailers.get(p.retailer) ?? { n: 0, min: Infinity };
    retailers.set(p.retailer, { n: r.n + 1, min: Math.min(r.min, p.price) });
  }

  return (
    <div>
      <nav aria-label="Percorso" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link href="/catalogo" className="hover:text-ink">
          Catalogo
        </Link>
        <span aria-hidden>/</span>
        <Link href={`/catalogo?g=${group.key}`} className="hover:text-ink">
          {group.name}
        </Link>
      </nav>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] xl:gap-14">
        <div className="lg:sticky lg:top-24">
          <ItemHero card={card} />
        </div>

        <div className="space-y-6">
          <header>
            <div className="mb-4 flex flex-wrap gap-2">
              {item.tier !== "catalogo" && (
                <span className="chip chip-accent">
                  {item.tier === "core" ? "Consigliato · priorità" : "Consigliato"}
                </span>
              )}
              <Seasons seasons={item.seasons} />
              <span className="chip">Budget fino a {eur(card.budget)}</span>
            </div>
            <h1 className="h-display text-[38px] text-ink emboss md:text-[52px]">{item.name}</h1>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-body">{item.tagline}</p>
          </header>

          <Panel eyebrow="In breve" title="Vestibilità e quando comprarlo">
            <dl className="grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="label mb-1">{item.tier !== "catalogo" ? "Pezzi consigliati" : "Pezzi"}</dt>
                <dd className="text-[15px] text-ink">
                  {item.qty}
                  {item.colorPlan ? ` · ${item.colorPlan}` : ""}
                </dd>
              </div>
              <div>
                <dt className="label mb-1">Prodotti nel catalogo</dt>
                <dd className="text-[15px] text-ink">
                  {products.length} da {retailers.size} {retailers.size === 1 ? "negozio" : "negozi"}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="label mb-1">Come deve cadere</dt>
                <dd className="text-[15px] leading-relaxed text-ink">{item.fit}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="label mb-2">Quando conviene comprarlo</dt>
                <dd>
                  <MonthsStrip months={item.buyMonths} now={month} />
                  <p className="mt-3 text-[14px] leading-relaxed text-body">
                    {item.buyNote}
                    {item.buyMonths.length ? ` (${item.buyMonths.map((m) => MONTHS_FULL[m - 1]).join(", ")})` : ""}
                  </p>
                </dd>
              </div>
            </dl>
          </Panel>

          <Panel eyebrow="Materiali" title="Cosa cercare in etichetta">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="sunk p-4">
                <p className="label mb-3 text-good">Ideali</p>
                <List items={item.materials.ideali} icon="check" tone="text-good" />
              </div>
              <div className="sunk p-4">
                <p className="label mb-3 text-warn">Accettabili</p>
                <List items={item.materials.accettabili} icon="minus" tone="text-warn" />
              </div>
              <div className="sunk p-4">
                <p className="label mb-3 text-bad">Da evitare</p>
                <List items={item.materials.evita} icon="x" tone="text-bad" />
              </div>
            </div>
            <p className="mt-4 text-xs text-muted">
              Criteri generali di qualità. La composizione reale di ogni prodotto, dove il negozio la pubblica, è
              nell&apos;elenco dei prodotti.
              {GUIDE_OF[item.slug] && (
                <>
                  {" "}
                  <Link href={`/guida#${GUIDE_OF[item.slug]}`} className="font-semibold text-accent hover:underline">
                    Approfondisci nella guida
                  </Link>
                  .
                </>
              )}
            </p>
          </Panel>

          {item.specs.length > 0 && (
            <Panel eyebrow="Dati da cercare" title="Scheda tecnica">
              <dl className="divide-y divide-line">
                {item.specs.map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-3 sm:grid-cols-[170px_1fr] sm:gap-6">
                    <dt className="label pt-0.5">{k}</dt>
                    <dd className="text-[14.5px] leading-relaxed text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          )}

          {(item.construction.length > 0 || item.redFlags.length > 0) && (
            <Panel eyebrow="Online e in negozio" title="Costruzione: cosa controllare">
              <div className="grid gap-5 md:grid-cols-2">
                {item.construction.length > 0 && (
                  <div>
                    <p className="label mb-3">Segni di qualità</p>
                    <List items={item.construction} icon="check" tone="text-good" />
                  </div>
                )}
                {item.redFlags.length > 0 && (
                  <div>
                    <p className="label mb-3">Campanelli d&apos;allarme</p>
                    <List items={item.redFlags} icon="alert" tone="text-bad" />
                  </div>
                )}
              </div>
            </Panel>
          )}

          {care && (
            <Panel eyebrow="Manutenzione" title={`Lavaggio e cura · ${care.title}`}>
              <CareGlyphs s={care.symbols} />
              <p className="mt-5 text-sm text-body">
                <span className="label mr-2">Frequenza</span>
                <span className="text-ink">{care.frequency}</span>
              </p>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div>
                  <p className="label mb-3">Come fare</p>
                  <List items={[...care.steps, ...(item.careExtra ?? [])]} icon="check" tone="text-accent" />
                </div>
                <div>
                  <p className="label mb-3">Mai</p>
                  <List items={care.avoid} icon="x" tone="text-bad" />
                </div>
              </div>
              <p className="mt-5 text-xs text-muted">Se l&apos;etichetta del capo dice altro, vale l&apos;etichetta.</p>
            </Panel>
          )}

          <Panel eyebrow="Acquisto" title="Dove lo trovi">
            {retailers.size === 0 && (
              <p className="mb-4 text-[13px] leading-snug text-body">
                Non ho ancora letto nessun prodotto di questo capo, ma il capo esiste: cercalo direttamente nei negozi
                qui sotto.
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {[...retailers].map(([k, r]) => {
                const s = SHOPS[k];
                return (
                  <div key={k} className="sunk p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[17px] font-bold">{s.name}</h3>
                      <span className="chip">{s.fisico ? "Online e in negozio" : "Solo online"}</span>
                    </div>
                    <p className="mt-2 text-[13px] leading-snug text-body">
                      {r.n} {r.n === 1 ? "prodotto" : "prodotti"} a partire da{" "}
                      <strong className="text-ink">{eur(r.min)}</strong>.
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[13px] leading-snug text-body">
                      {s.facts.slice(0, 2).map((f) => (
                        <li key={f.text}>{f.text}</li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <a href={s.url} target="_blank" rel="noreferrer" className="btn btn-sm">
                        Apri il sito <Icon name="external" size={14} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>

          <Panel eyebrow="Ovunque" title="Cercalo anche da">
            <p className="mb-3 text-[13px] leading-snug text-body">
              Un capo non dipende da un negozio: qui apri la ricerca «{item.name.toLowerCase()} uomo» sul sito di
              ciascuno. Alcuni siti non si lasciano leggere dal catalogo, ma dal tuo browser si aprono normalmente.
            </p>
            <div className="flex flex-wrap gap-2">
              {Object.values(SHOPS).map((s) => (
                <a
                  key={s.key}
                  href={`${s.search}${encodeURIComponent(`${item.name.toLowerCase()} uomo`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm"
                >
                  {s.name} <Icon name="external" size={14} />
                </a>
              ))}
            </div>
          </Panel>

          {((item.pairs?.length ?? 0) > 0 || (item.alt?.length ?? 0) > 0) && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {(item.pairs?.length ?? 0) > 0 && (
                <Panel title="Si abbina a">
                  <div className="space-y-3">
                    {item
                      .pairs!.map((s) => byCard.get(s))
                      .filter(Boolean)
                      .map((c) => (
                        <MiniItem key={c!.slug} card={c!} />
                      ))}
                  </div>
                </Panel>
              )}
              {(item.alt?.length ?? 0) > 0 && (
                <Panel title="Alternative">
                  <div className="space-y-3">
                    {item
                      .alt!.map((s) => byCard.get(s))
                      .filter(Boolean)
                      .map((c) => (
                        <MiniItem key={c!.slug} card={c!} />
                      ))}
                  </div>
                </Panel>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
