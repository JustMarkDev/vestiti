import { eur, MONTHS } from "@/lib/plan";
import { SEASON_LABEL, type Season, type Tier, type UserStatus } from "@/lib/types";

export function StatusBadge({
  tier,
  status,
  qtyOwned,
  qty,
}: {
  tier: Tier;
  status: UserStatus;
  qtyOwned: number;
  qty: number;
}) {
  if (status === "owned")
    return (
      <span className="chip chip-good">
        Nel mio armadio · {qtyOwned}
        {tier !== "catalogo" ? `/${qty}` : ""}
      </span>
    );
  if (status === "wishlist") return <span className="chip chip-accent">In wishlist</span>;
  if (status === "disliked") return <span className="chip chip-bad">Scartato</span>;
  if (tier === "core") return <span className="chip chip-accent">Consigliato · priorità</span>;
  if (tier === "utile") return <span className="chip chip-accent">Consigliato</span>;
  return null;
}

export function PriceBlock({
  price,
  was,
  budget,
  range,
  big = false,
}: {
  price: number;
  was?: number;
  budget: number;
  range?: { min: number; max: number; count: number };
  big?: boolean;
}) {
  const within = price <= budget;
  return (
    <div>
      <div className="flex items-baseline gap-2">
        <p className={`font-display font-bold tracking-tight emboss ${big ? "text-4xl" : "text-2xl"}`}>{eur(price)}</p>
        {was && was > price && <p className="text-sm text-muted line-through">{eur(was)}</p>}
      </div>
      <p className="mt-0.5 text-xs text-muted">
        <span className={within ? "text-good" : "text-warn"}>
          {within ? `entro ${eur(budget)}` : `sopra il budget di ${eur(budget)}`}
        </span>
        {range && range.count > 1 && (
          <>
            {" "}
            · {range.count} prodotti da {eur(range.min)} a {eur(range.max)}
          </>
        )}
      </p>
    </div>
  );
}

export function Seasons({ seasons }: { seasons: Season[] }) {
  return (
    <span className="chip">
      {seasons.length === 4 ? "Tutto l'anno" : seasons.map((s) => SEASON_LABEL[s]).join(" · ")}
    </span>
  );
}

export function MonthsStrip({ months, now }: { months: number[]; now?: number }) {
  return (
    <div className="flex flex-wrap gap-1" aria-label="Mesi in cui conviene comprare">
      {MONTHS.map((m, i) => {
        const on = months.includes(i + 1);
        const cur = now === i + 1;
        return (
          <span
            key={m}
            className={`grid h-7 w-9 place-items-center rounded-lg text-[11px] font-semibold uppercase ${on ? "text-accent" : "text-muted/70"} ${on ? "sunk" : ""} ${cur ? "ring-2 ring-accent/50" : ""}`}
            style={on ? { borderRadius: 8 } : undefined}
          >
            {m}
          </span>
        );
      })}
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="label mb-1.5">{eyebrow}</p>}
        <h2 className="h-display text-[28px] text-ink emboss md:text-[34px]">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function RecommendedMeter({
  pieces,
  ownedPieces,
  label,
  className,
}: {
  pieces: number;
  ownedPieces: number;
  label: string;
  className?: string;
}) {
  const pct = pieces ? Math.round((ownedPieces / pieces) * 100) : 0;
  return (
    <div
      className={`meter${className ? ` ${className}` : ""}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <i style={{ width: `${Math.max(pct, 2)}%` }} />
    </div>
  );
}

export function Panel({ eyebrow, title, children }: { eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <section className="raised min-w-0 scroll-mt-24 p-6 md:p-7">
      {eyebrow && <p className="label mb-1.5">{eyebrow}</p>}
      <h2 className="font-display text-[22px] font-bold tracking-[-0.025em] text-ink emboss">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
