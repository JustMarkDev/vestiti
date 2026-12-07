"use client";

import { useId, useState } from "react";
import bgMap from "@/lib/data/bg.json";

const BG = bgMap as Record<string, string>;
const keyOf = (url: string) => url.split("?")[0].split("/").pop() ?? "";

/** Foto del prodotto, caricata dal sito del negozio. Se non si carica, mostra un riquadro neutro. */
export default function Photo({
  src,
  alt,
  eager = false,
  className,
}: {
  src?: string;
  alt: string;
  eager?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  if (!src || failed === src) {
    return <div className="grid h-full w-full place-items-center text-xs text-muted">Foto non disponibile</div>;
  }
  // fondo del negozio (grigio, beige…) misurato sui bordi della foto: ogni canale si porta a 255, così il fondo diventa bianco puro
  const bg = BG[keyOf(src)];
  const k = bg ? [1, 3, 5].map((i) => Math.min(1.6, 255 / Math.max(1, parseInt(bg.slice(i, i + 2), 16)))) : null;
  return (
    <>
      {k && (
        <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
          <filter id={`bg${uid}`} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={`${k[0]} 0 0 0 0  0 ${k[1]} 0 0 0  0 0 ${k[2]} 0 0  0 0 0 1 0`} />
          </filter>
        </svg>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element -- immagini remote dei negozi, nessuna ottimizzazione possibile */}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(src)}
        className={className}
        style={k ? { filter: `url(#bg${uid})` } : undefined}
      />
    </>
  );
}
