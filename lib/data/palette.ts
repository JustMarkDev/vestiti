import type { Group, Swatch } from "../types.ts";

const s = (name: string, hex: string): Swatch => ({ name, hex });

/** Colori riusati in tutto il catalogo, così lo stesso nome ha sempre lo stesso colore. */
export const C = {
  bianco: s("Bianco", "#f1efe8"),
  ecru: s("Écru", "#e7dfcc"),
  nero: s("Nero", "#1b1b1e"),
  antracite: s("Antracite", "#3b3e44"),
  grigioChiaro: s("Grigio chiaro", "#cfd1d5"),
  melange: s("Grigio melange", "#a5a8ad"),
  navy: s("Navy", "#1f2c4d"),
  blu: s("Blu", "#34528a"),
  azzurro: s("Azzurro", "#a7c1de"),
  denimScuro: s("Denim scuro", "#27324b"),
  denimMedio: s("Denim medio", "#4d6786"),
  oliva: s("Oliva", "#5c6140"),
  bosco: s("Verde bosco", "#2f4b3b"),
  borgogna: s("Borgogna", "#6a2231"),
  sabbia: s("Sabbia", "#cdb893"),
  beige: s("Beige", "#c9b99d"),
  cammello: s("Cammello", "#b4895a"),
  tabacco: s("Tabacco", "#8b5a32"),
  marrone: s("Marrone", "#59392a"),
  moro: s("Testa di moro", "#3a2318"),
  taupe: s("Taupe", "#8c7e72"),
  quadriMarrone: s("Quadri marrone", "#7a5a3c"),
  quadriOliva: s("Quadri oliva", "#6a6b44"),
  ruggine: s("Ruggine", "#9a4c34"),
  argento: s("Acciaio", "#b9bcc2"),
  oro: s("Oro soft", "#b99a57"),
} as const;

export const GROUPS: Group[] = [
  {
    key: "top",
    name: "T-shirt, polo e camicie",
    blurb: "Dalla T-shirt di base alla camicia, a maniche corte o lunghe.",
  },
  { key: "maglieria", name: "Maglieria, felpe e pile", blurb: "Maglioni, cardigan, felpe, hoodie e pile." },
  {
    key: "bottom",
    name: "Pantaloni e jeans",
    blurb: "Jeans, chino, cargo, jogger, pantaloni eleganti, pantaloncini e costumi.",
  },
  { key: "capispalla", name: "Giacche e cappotti", blurb: "Piumini, giubbotti, bomber, cappotti, trench e blazer." },
  { key: "scarpe", name: "Scarpe", blurb: "Sneaker, mocassini, stringate, stivaletti, sandali." },
  { key: "accessori", name: "Accessori", blurb: "Cinture, borse, occhiali, sciarpe, cappelli, guanti." },
  { key: "intimo", name: "Intimo, calze e casa", blurb: "Boxer, calze, termico, pigiami." },
];
