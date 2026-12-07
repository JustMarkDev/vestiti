import type { Metadata } from "next";
import Link from "next/link";
import ItemCard from "@/components/ItemCard";
import { eur } from "@/lib/plan";
import { loadAll } from "@/lib/server-data";

export const metadata: Metadata = { title: "Wishlist" };
export const dynamic = "force-dynamic";

export default function WishlistPage() {
  const { cards, summary } = loadAll();
  const list = cards.filter((c) => c.state.status === "wishlist");
  const w = summary.wishlist;
  return (
    <div>
      <p className="label mb-3">Wishlist</p>
      <h1 className="h-display mb-3 text-[40px] text-ink emboss md:text-[56px]">Quello che vuoi</h1>
      <p className="mb-8 max-w-2xl text-[16px] leading-relaxed text-body">
        Qui ci sono solo i capi che hai aggiunto tu dal catalogo, anche quelli che non ti ho consigliato. Parte vuota.
        {list.length > 0 && (
          <>
            {" "}
            Costo stimato di tutto: <strong className="text-ink">{eur(Math.round(w.toSpend.target))}</strong>.
          </>
        )}
      </p>
      {list.length === 0 ? (
        <div className="sunk p-10 text-center text-body">
          <p className="font-display text-xl font-bold text-ink">La wishlist è vuota</p>
          <p className="mx-auto mt-1 max-w-md text-sm">Premi «Wishlist» su un capo del catalogo per aggiungerlo qui.</p>
          <Link href="/catalogo" className="btn btn-primary mt-5">
            Vai al catalogo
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
