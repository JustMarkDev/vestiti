export type CalendarEvent = {
  date: string; // ISO
  label: string;
  note: string;
  confidence: "confermato" | "calcolato";
};

export const EVENTS: CalendarEvent[] = [
  {
    date: "2026-11-27",
    label: "Black Friday",
    note: "Cyber Monday il 30 novembre. Molte catene anticipano le promozioni di una settimana (dal 19-20 novembre).",
    confidence: "confermato",
  },
  {
    date: "2027-01-05",
    label: "Saldi invernali in Lombardia",
    note: "Calcolato dalla regola regionale (primo giorno feriale prima dell'Epifania, che nel 2027 cade mercoledì 6 gennaio). Conferma con la delibera della Regione quando esce. Durata massima 60 giorni.",
    confidence: "calcolato",
  },
  {
    date: "2027-07-03",
    label: "Saldi estivi in Lombardia",
    note: "Calcolato dalla regola regionale (primo sabato di luglio). Nel 2026 erano iniziati il 4 luglio.",
    confidence: "calcolato",
  },
];

/** Indicazioni per mese: quando le categorie sono più convenienti (saldi, Black Friday, cambio stagione). */
export const MONTH_THEMES: Record<number, string> = {
  1: "Saldi invernali: scorta di merino, camicie, jeans, chino, cappotto di lana e blazer.",
  2: "Seconda ondata di ribassi: capi rimasti su Veepee e BestSecret; piumino di fine serie.",
  3: "Mezza stagione: giacca di jeans, sneaker bianca, scarpe da corsa (cambio modello).",
  4: "Mezza stagione: giacca di jeans, Harrington, scarpe da corsa; occhiali da sole.",
  5: "Lino, bermuda, mocassino in suede, fantasmini.",
  6: "Ultimi acquisti estivi a prezzo pieno: meglio aspettare luglio per il resto.",
  7: "Saldi estivi: scorta di T-shirt, costume, sneaker, mocassino in suede, cinture.",
  8: "Rientro: zaino (Back to School), felpe, calze.",
  9: "Guscio, overshirt, chino, trench leggero, T-shirt a manica lunga.",
  10: "Cappotto e piumino se serve la taglia, felpe, mocassino invernale, sciarpa e berretto.",
  11: "Black Friday: piumino, scarpe da corsa, sneaker, portafogli, orologio. Heattech per i primi freddi.",
  12: "Regali e fine anno: portafogli, cintura, gioielli base, orologio.",
};
