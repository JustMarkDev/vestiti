import Link from "next/link";
import Icon from "@/components/Icon";
import ItemCard from "@/components/ItemCard";
import Photo from "@/components/Photo";
import { SectionTitle } from "@/components/ui";
import { productCount } from "@/lib/catalog";
import { EVENTS, MONTH_THEMES } from "@/lib/data/calendar";
import { GROUPS, ITEMS } from "@/lib/data/index";
import { MONTHS_FULL, eur, isWishlist, needsRecommended, priority } from "@/lib/plan";
import { currentMonth, loadAll } from "@/lib/server-data";
import { representative } from "@/lib/variants";

export const dynamic = "force-dynamic";

const HERO = ["tshirt", "pantaloni", "cappotto", "sneaker", "maglione", "camicia"];

export default function Home() {
  const { cards, summary } = loadAll();
  const byCard = new Map(cards.map((c) => [c.slug, c]));
  const month = currentMonth();
  const now = new Date();
  const rec = summary.recommended;
  const pct = rec.pieces ? Math.round((rec.ownedPieces / rec.pieces) * 100) : 0;
  const photo = (slug: string) => {
    const c = byCard.get(slug);
    return c && representative(c.products, c.budget)?.colors[0]?.image;
  };

  // consigliati ancora da prendere, i più importanti per primi; quelli del mese corrente in testa
  const recommended = cards
    .filter((c) => needsRecommended(c, c.state))
    .sort(
      (a, b) =>
        priority(a) - priority(b) ||
        Number(ITEMS.find((i) => i.slug === b.slug)!.buyMonths.includes(month)) -
          Number(ITEMS.find((i) => i.slug === a.slug)!.buyMonths.includes(month)),
    );
  const top = recommended.slice(0, 8);
  const wish = cards.filter((c) => isWishlist(c.state));
  const nextEvents = EVENTS.filter((e) => new Date(e.date) >= new Date(now.toDateString())).slice(0, 2);

  return (
    <div className="space-y-16 md:space-y-24">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="label mb-4">Catalogo uomo e unisex · prezzi e foto dai negozi</p>
          <h1 className="h-display text-[44px] text-ink emboss sm:text-[60px] lg:text-[72px]">
            Il catalogo,
            <br />
            <span className="text-accent">e i consigli</span>.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-body">
            {ITEMS.length} capi, scarpe e accessori con {productCount()} prodotti veri: foto del solo capo, prezzo e
            link al negozio. Cambi vestibilità, maniche, collo e colore e il capo cambia. Dal catalogo scegli cosa
            mettere in wishlist e cosa hai già; ti consiglio io da dove cominciare.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/catalogo" className="btn btn-primary">
              Sfoglia il catalogo <Icon name="arrow" size={16} />
            </Link>
            <Link href="/consigliati" className="btn">
              Vedi i consigliati
            </Link>
          </div>
        </div>

        <div className="raised p-5">
          <div className="grid grid-cols-3 gap-3">
            {HERO.map((slug, i) => (
              <Link
                key={slug}
                href={`/capo/${slug}`}
                className="stage rise block aspect-[3/4]"
                style={{ animationDelay: `${i * 60}ms`, borderRadius: 14 }}
                aria-label={byCard.get(slug)?.name}
              >
                <Photo
                  src={photo(slug)}
                  alt={byCard.get(slug)?.name ?? ""}
                  eager={i < 3}
                  className="h-full w-full object-contain p-1.5"
                />
              </Link>
            ))}
          </div>
          <div className="mt-5 px-1">
            <div className="flex items-end justify-between">
              <div>
                <p className="label">Consigliati già presi</p>
                <p className="font-display text-4xl font-bold tracking-tight">
                  {rec.ownedPieces}
                  <span className="text-muted">/{rec.pieces}</span>
                </p>
              </div>
              <p className="font-mono text-sm text-muted">{pct}%</p>
            </div>
            <div
              className="meter mt-3"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Avanzamento dei consigliati"
            >
              <i style={{ width: `${Math.max(pct, 2)}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Il punto">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              l: "Il mio armadio",
              v: String(summary.armadio.pieces),
              s: summary.armadio.pieces
                ? `${summary.armadio.items} capi · ${eur(Math.round(summary.spent))} spesi`
                : "Nessun capo segnato",
              href: "/armadio",
            },
            {
              l: "Wishlist",
              v: String(summary.wishlist.items),
              s: summary.wishlist.items
                ? `${eur(Math.round(summary.wishlist.toSpend.target))} stimati`
                : "Vuota: la riempi tu",
              href: "/wishlist",
            },
            {
              l: "Consigliati da prendere",
              v: String(rec.pieces - rec.ownedPieces),
              s: `${eur(Math.round(rec.toSpend.target))} per completarli`,
              href: "/consigliati",
            },
            { l: "Scartati", v: String(summary.disliked), s: "con «Non mi piace»", href: "/catalogo" },
          ].map((x) => (
            <Link key={x.l} href={x.href} className="raised p-5 transition-transform hover:-translate-y-0.5">
              <p className="label">{x.l}</p>
              <p className="mt-2 font-display text-[34px] font-bold leading-none tracking-tight emboss">{x.v}</p>
              <p className="mt-2 text-sm text-muted">{x.s}</p>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          Ogni capo ha il suo budget massimo (una T-shirt non deve superare i 30 €, un cappotto può arrivare a 200 €):
          lo cambi dalla scheda. Il conto usa il prezzo reale del prodotto mostrato.
        </p>
      </section>

      <section>
        <SectionTitle eyebrow="In evidenza" title="Consigliati per cominciare">
          <Link href="/consigliati" className="btn btn-sm">
            Tutti i consigliati <Icon name="arrow" size={14} />
          </Link>
        </SectionTitle>
        {top.length ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {top.map((c, i) => (
              <ItemCard key={c.slug} card={c} index={i} />
            ))}
          </div>
        ) : (
          <div className="sunk p-8 text-center text-body">
            Hai tutti i capi consigliati: bel lavoro. Il resto è nel catalogo.
          </div>
        )}
      </section>

      {wish.length > 0 && (
        <section>
          <SectionTitle eyebrow="La tua lista" title="Wishlist">
            <Link href="/wishlist" className="btn btn-sm">
              Apri <Icon name="arrow" size={14} />
            </Link>
          </SectionTitle>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {wish.slice(0, 4).map((c, i) => (
              <ItemCard key={c.slug} card={c} index={i} />
            ))}
          </div>
        </section>
      )}

      <section>
        <SectionTitle eyebrow={`${MONTHS_FULL[month - 1]} ${now.getFullYear()}`} title="Questo mese">
          <Link href="/dove-e-quando" className="btn btn-sm">
            Calendario completo <Icon name="arrow" size={14} />
          </Link>
        </SectionTitle>
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="sunk p-5">
            <p className="label mb-1.5">Cosa conviene comprare</p>
            <p className="text-[15px] leading-relaxed text-ink">{MONTH_THEMES[month]}</p>
          </div>
          <div className="space-y-2">
            {nextEvents.map((e) => (
              <div key={e.date} className="raised-sm flex items-center gap-4 px-4 py-3">
                <Icon name="calendar" size={20} className="text-accent" />
                <div>
                  <p className="font-semibold text-ink">{e.label}</p>
                  <p className="text-xs text-muted">
                    {new Date(e.date).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })} ·{" "}
                    {e.confidence}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="Il catalogo" title="Per categoria" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g) => {
            const list = cards.filter((c) => c.group === g.key);
            const first = list.find((c) => c.tier !== "catalogo") ?? list[0];
            const img = first && representative(first.products, first.budget)?.colors[0]?.image;
            return (
              <Link
                key={g.key}
                href={`/catalogo?g=${g.key}`}
                className="raised group flex gap-4 p-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="stage h-[116px] w-[88px] shrink-0" style={{ borderRadius: 16 }}>
                  <Photo src={img} alt="" className="h-full w-full object-contain p-1" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-[19px] font-bold leading-tight tracking-[-0.02em] group-hover:text-accent">
                    {g.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[13px] text-body">{g.blurb}</p>
                  <p className="mt-2 text-xs text-muted">{list.length} capi</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
