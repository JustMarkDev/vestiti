import type { Metadata } from "next";
import CatalogBrowser, { type StatusFilter } from "@/components/CatalogBrowser";
import { GROUPS, ITEMS } from "@/lib/data/index";
import { loadAll } from "@/lib/server-data";
import type { GroupKey } from "@/lib/types";

export const metadata: Metadata = { title: "Catalogo" };
export const dynamic = "force-dynamic";

const STATUSES: StatusFilter[] = ["tutto", "consigliati", "wishlist", "armadio", "scartati"];

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ g?: string; status?: string }>;
}) {
  const { g, status } = await searchParams;
  const { cards } = loadAll();
  const initial = GROUPS.some((x) => x.key === g) ? (g as GroupKey) : "all";
  const initialStatus = STATUSES.includes(status as StatusFilter) ? (status as StatusFilter) : "tutto";
  const seasons = Object.fromEntries(ITEMS.map((i) => [i.slug, i.seasons]));
  return (
    <div>
      <p className="label mb-3">Catalogo · uomo e unisex</p>
      <h1 className="h-display mb-3 text-[40px] text-ink emboss md:text-[56px]">Tutto quello che c&apos;è</h1>
      <p className="mb-8 max-w-2xl text-[16px] leading-relaxed text-body">
        {cards.length} capi, ognuno con i prodotti veri che ho potuto leggere (foto del solo capo, prezzo, colori, link)
        e la ricerca nei negozi. Su ogni card scegli vestibilità, maniche, collo e colore, e il capo cambia. Con
        «Wishlist» lo salvi per dopo, con «Ce l&apos;ho» lo metti nel tuo armadio, con «Non mi piace» lo scarti.
      </p>
      <CatalogBrowser
        key={`${initial}:${initialStatus}`}
        cards={cards}
        groups={GROUPS}
        seasons={seasons}
        initialGroup={initial}
        initialStatus={initialStatus}
      />
    </div>
  );
}
