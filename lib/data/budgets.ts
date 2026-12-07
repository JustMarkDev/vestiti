import type { GroupKey } from "../types.ts";

// Budget massimo ragionevole per un capo di qualità, in euro. Non è un tetto unico: una T-shirt oltre 30 € non ha
// senso, un cappotto o una giacca possono arrivare a 200 €, ma nessuno dovrebbe costare centinaia di euro in più.
// Si può cambiare capo per capo dalla scheda.
export const BUDGET: Record<string, number> = {
  // T-shirt, polo, camicie
  tshirt: 30,
  canotta: 20,
  henley: 40,
  polo: 50,
  camicia: 60,
  overshirt: 100,
  // maglieria, felpe
  maglione: 80,
  cardigan: 80,
  gilet: 80,
  felpa: 60,
  pile: 60,
  // pantaloni
  jeans: 80,
  chino: 70,
  cargo: 70,
  jogger: 50,
  pantaloni: 80,
  "pantaloni-eleganti": 100,
  bermuda: 50,
  costume: 40,
  // giacche e cappotti
  piumino: 150,
  guscio: 120,
  parka: 150,
  bomber: 100,
  giubbotto: 100,
  "giacca-denim": 90,
  "giacca-pelle": 200,
  trench: 150,
  cappotto: 200,
  blazer: 150,
  // scarpe
  sneaker: 100,
  running: 130,
  mocassino: 130,
  derby: 140,
  chelsea: 150,
  "desert-boot": 130,
  stivaletto: 150,
  "scarpe-outdoor": 150,
  sandalo: 70,
  espadrillas: 50,
  ciabatte: 25,
  // accessori
  cintura: 40,
  portafogli: 50,
  portacarte: 30,
  zaino: 70,
  borsa: 100,
  "borsa-viaggio": 150,
  occhiali: 60,
  sciarpa: 50,
  foulard: 40,
  marsupio: 50,
  sabot: 80,
  scaldacollo: 30,
  berretto: 30,
  cappellino: 30,
  cappello: 50,
  guanti: 50,
  ombrello: 30,
  cravatta: 40,
  gioielli: 40,
  // intimo, calze, casa
  mutande: 15,
  calze: 10,
  termico: 30,
  pigiama: 60,
};

const GROUP_DEFAULT: Record<GroupKey, number> = {
  top: 50,
  maglieria: 80,
  bottom: 80,
  capispalla: 200,
  scarpe: 130,
  accessori: 50,
  intimo: 30,
};

export const budgetOf = (slug: string, group: GroupKey): number => BUDGET[slug] ?? GROUP_DEFAULT[group];
