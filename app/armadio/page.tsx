import type { Metadata } from "next";
import Link from "next/link";
import ItemCard from "@/components/ItemCard";
import { eur } from "@/lib/plan";
import { loadAll } from "@/lib/server-data";

export const metadata: Metadata = { title: "Il mio armadio" };
export const dynamic = "force-dynamic";

export default function WardrobePage() {
  const { cards, summary } = loadAll();
  const list = cards.filter((c) => c.state.status === "owned");
  return (
    <div>
      <p className="label mb-3">Il mio armadio</p>
      <h1 className="h-display mb-3 text-[40px] text-ink emboss md:text-[56px]">Quello che hai</h1>
      <p className="mb-8 max-w-2xl text-[16px] leading-relaxed text-body">
        I capi che hai già, dal catalogo o dai consigliati. {summary.armadio.pieces}{" "}
        {summary.armadio.pieces === 1 ? "pezzo" : "pezzi"}, {eur(Math.round(summary.spent))} spesi tra quelli che hai
        segnato.
      </p>
      {list.length === 0 ? (
        <div className="sunk p-10 text-center text-body">
          <p className="font-display text-xl font-bold text-ink">Non hai ancora segnato niente</p>
          <p className="mx-auto mt-1 max-w-md text-sm">
            Premi «Ce l&apos;ho» su un capo, nel catalogo o tra i consigliati, e comparirà qui.
          </p>
          <Link href="/consigliati" className="btn btn-primary mt-5">
            Vedi i consigliati
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((c, i) => (
            <ItemCard key={c.slug} card={c} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
