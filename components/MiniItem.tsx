import Link from "next/link";
import Photo from "./Photo";
import type { CardData } from "@/lib/cards";
import { eur } from "@/lib/plan";
import { representative } from "@/lib/variants";

export default function MiniItem({ card }: { card: CardData }) {
  const p = representative(card.products, card.budget);
  return (
    <Link
      href={`/capo/${card.slug}`}
      className="raised-sm group flex items-center gap-3 p-2.5 transition-transform hover:-translate-y-0.5"
    >
      <div className="stage h-[72px] w-[56px] shrink-0" style={{ borderRadius: 12 }}>
        <Photo src={p?.colors[0]?.image} alt="" className="h-full w-full object-contain" />
      </div>
      <div className="min-w-0">
        <p className="truncate font-display text-[15px] font-bold leading-tight text-ink group-hover:text-accent">
          {card.name}
        </p>
        {p && <p className="mt-0.5 text-xs text-muted">da {eur(Math.min(...card.products.map((x) => x.price)))}</p>}
      </div>
    </Link>
  );
}
