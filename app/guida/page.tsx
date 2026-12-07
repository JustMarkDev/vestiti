import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { GUIDE } from "@/lib/data/guide";

export const metadata: Metadata = { title: "Guida alla qualità" };

export default function GuidePage() {
  return (
    <div>
      <p className="label mb-3">Guida</p>
      <h1 className="h-display mb-4 text-[40px] text-ink emboss md:text-[56px]">Riconoscere un capo di qualità</h1>
      <p className="mb-10 max-w-2xl text-[17px] leading-relaxed text-body">
        Una sezione per famiglia di capo, con poche cose da guardare. Ogni punto rimanda alla fonte da cui viene; dove
        le fonti non concordano, lo dico. Le soglie numeriche sono quasi sempre convenzioni commerciali, non norme.
      </p>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="Indice della guida" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ul className="raised-sm flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-visible">
            {GUIDE.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="block rounded-xl px-3 py-2 text-[13.5px] font-semibold text-body hover:bg-white/60 hover:text-ink"
                >
                  <span className="whitespace-nowrap lg:whitespace-normal">{s.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-14">
          {GUIDE.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="h-display text-[28px] text-ink emboss md:text-[34px]">{s.title}</h2>
              <p className="mb-6 mt-3 max-w-2xl text-[16px] leading-relaxed text-body">{s.lead}</p>
              <div className="grid gap-5 md:grid-cols-2">
                {s.points.map((p) => (
                  <div key={p.title} className="raised-sm p-5">
                    <h3 className="font-display text-[17px] font-bold tracking-[-0.02em] text-ink">{p.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-body">{p.text}</p>
                    {p.source && (
                      <a
                        href={p.source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted underline-offset-2 hover:text-accent hover:underline"
                      >
                        <Icon name="external" size={12} />
                        {p.source.label}
                      </a>
                    )}
                  </div>
                ))}
              </div>
              {s.watch && (
                <div className="sunk mt-5 flex gap-3 p-4">
                  <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-warn" />
                  <p className="text-[14px] leading-relaxed text-ink">{s.watch}</p>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
