import type { CareSymbols } from "@/lib/data/care";

// Simboli di lavaggio in stile etichetta (ISO 3758), con testo accanto: il disegno da solo non basta.

function Tile({ label, children, title }: { label: string; children: React.ReactNode; title: string }) {
  return (
    <figure className="flex flex-col items-center gap-1.5" title={title}>
      <div className="sunk grid h-[58px] w-[58px] place-items-center text-ink" style={{ borderRadius: 14 }}>
        <svg
          viewBox="0 0 40 40"
          width="38"
          height="38"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          role="img"
          aria-label={title}
        >
          {children}
        </svg>
      </div>
      <figcaption className="max-w-[78px] text-center text-[11px] leading-tight text-body">{label}</figcaption>
    </figure>
  );
}

const Cross = () => <path d="M6 6l28 28M34 6L6 34" stroke="#b23a2e" strokeWidth="2" />;

export default function CareGlyphs({ s }: { s: CareSymbols }) {
  const washLabel =
    s.wash === "mano" ? "Lavaggio a mano" : s.wash === "no" ? "Non lavare in acqua" : `Lavaggio max ${s.wash} °C`;
  const iron = s.iron === "no" ? "Non stirare" : `Ferro ${s.iron === 1 ? "basso" : s.iron === 2 ? "medio" : "caldo"}`;
  const dry =
    s.dry === "bassa"
      ? "Asciugatrice a bassa temperatura"
      : s.dry === "no"
        ? "No asciugatrice"
        : s.dry === "piano"
          ? "Asciuga in piano"
          : "Stendi ad asciugare";
  const dc =
    s.dryclean === "si" ? "Lavasecco ammesso" : s.dryclean === "delicato" ? "Lavasecco delicato" : "No lavasecco";
  return (
    <div className="flex flex-wrap gap-4">
      <Tile label={washLabel} title={washLabel}>
        <path d="M4 12h32l-3 20a3 3 0 0 1-3 2.5H10a3 3 0 0 1-3-2.5z" />
        {typeof s.wash === "number" && (
          <text x="20" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor" stroke="none">
            {s.wash}
          </text>
        )}
        {s.wash === "mano" && <path d="M14 26c0-4 2-6 4-6s3 1 3 3c2-1 4 0 4 2s-2 5-6 5-5-2-5-4z" strokeWidth="1.6" />}
        {s.wash === "no" && <Cross />}
      </Tile>
      <Tile
        label={s.bleach === "no" ? "No candeggina" : "Solo a base di ossigeno"}
        title={s.bleach === "no" ? "Non candeggiare" : "Candeggio non clorato"}
      >
        <path d="M20 6L35 33H5z" />
        {s.bleach === "no" && <Cross />}
      </Tile>
      <Tile label={dry} title={dry}>
        <rect x="6" y="6" width="28" height="28" rx="2" />
        {s.dry === "bassa" && (
          <>
            <circle cx="20" cy="20" r="9" />
            <circle cx="20" cy="20" r="1.6" fill="currentColor" />
          </>
        )}
        {s.dry === "no" && (
          <>
            <circle cx="20" cy="20" r="9" />
            <Cross />
          </>
        )}
        {s.dry === "piano" && <path d="M11 20h18" />}
        {s.dry === "stendi" && <path d="M20 6v28" />}
      </Tile>
      <Tile label={iron} title={iron}>
        <path d="M5 28h30l-3-12c-1-3-3-4-6-4H12c-3 0-6 3-6 7z" />
        {typeof s.iron === "number" &&
          Array.from({ length: s.iron }, (_, i) => (
            <circle key={i} cx={14 + i * 6} cy="22" r="1.4" fill="currentColor" stroke="none" />
          ))}
        {s.iron === "no" && <Cross />}
      </Tile>
      <Tile label={dc} title={dc}>
        <circle cx="20" cy="20" r="14" />
        {s.dryclean !== "no" && (
          <text x="20" y="25" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor" stroke="none">
            P
          </text>
        )}
        {s.dryclean === "delicato" && <path d="M10 36h20" />}
        {s.dryclean === "no" && <Cross />}
      </Tile>
    </div>
  );
}
