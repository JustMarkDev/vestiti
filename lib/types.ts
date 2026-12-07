// Tipi del catalogo. Il contenuto (capi, guida, negozi) è dato statico nel codice;
// le scelte dell'utente (mi piace, ce l'ho, colore…) stanno nel database (lib/store.ts).

export type Season = "primavera" | "estate" | "autunno" | "inverno";
export const SEASONS: Season[] = ["primavera", "estate", "autunno", "inverno"];
export const SEASON_LABEL: Record<Season, string> = {
  primavera: "Primavera",
  estate: "Estate",
  autunno: "Autunno",
  inverno: "Inverno",
};

export type GroupKey = "top" | "maglieria" | "bottom" | "capispalla" | "scarpe" | "accessori" | "intimo";

/**
 * Il catalogo contiene tutto ciò che esiste per uomo e unisex. Il «tier» decide solo cosa ti consiglio per un armadio completo:
 * core = prioritario, utile = completa; catalogo = nessun consiglio (c'è, ma non è tra i consigliati).
 */
export type Tier = "core" | "utile" | "catalogo";
export const TIER_LABEL: Record<Tier, string> = { core: "Consigliato", utile: "Consigliato", catalogo: "Catalogo" };

export type Swatch = { name: string; hex: string };

export type ShopKey = "uniqlo" | "zara" | "decathlon" | "zalando" | "aboutyou" | "cos" | "hm" | "amazon";

export type CareKey =
  | "jersey-cotone"
  | "camicia-cotone"
  | "lino"
  | "flanella"
  | "denim"
  | "cotone-twill"
  | "maglia-cotone"
  | "merino"
  | "cashmere"
  | "felpa"
  | "piumino"
  | "guscio"
  | "trench"
  | "lana-sartoriale"
  | "pelle-liscia"
  | "suede"
  | "sneaker-pelle"
  | "running"
  | "sandali"
  | "calze"
  | "pelle-accessori"
  | "zaino"
  | "occhiali"
  | "metalli"
  | "ombrello"
  | "costume"
  | "guanti-pelle";

/** Un capo del catalogo: una tipologia (es. «Jeans»), con scheda editoriale. I prodotti veri stanno in products.json. */
export type Item = {
  slug: string;
  name: string;
  group: GroupKey;
  /** sottocategoria mostrata nel catalogo (es. «Jeans», «Maglieria») */
  tier: Tier;
  /** quanti ne servono per un armadio completo (vale solo per i consigliati) */
  qty: number;
  /** dimensioni su cui cambia il capo dentro questa stessa card (vestibilità, maniche, collo, lunghezza) */
  axes: Axis[];
  tagline: string;
  /** colori suggeriti, usati solo se la tipologia non ha ancora prodotti con foto */
  colors: Swatch[];
  /** suggerimento di mix colori se ne servono più di uno */
  colorPlan?: string;
  /** variante consigliata di partenza (non limita il catalogo) */
  preferred?: Attrs;
  seasons: Season[];
  /** mesi (1-12) in cui conviene comprarlo */
  buyMonths: number[];
  buyNote: string;
  fit: string;
  materials: { ideali: string[]; accettabili: string[]; evita: string[] };
  /** voci tecniche: [etichetta, valore] */
  specs: [string, string][];
  construction: string[];
  redFlags: string[];
  care?: CareKey;
  careExtra?: string[];
  pairs?: string[];
  alt?: string[];
};

// ---------- prodotti reali ----------

/** Vestibilità. «regular» anche quando il negozio non la dichiara: standard e regular sono la stessa cosa. */
export type FitKey =
  | "slim"
  | "regular"
  | "straight"
  | "tapered"
  | "relaxed"
  | "loose"
  | "wide"
  | "baggy"
  | "oversize"
  | "boxy"
  | "cropped"
  | "skinny"
  | "flare";

export type Axis = "fit" | "sleeve" | "neck" | "length";
export type Attrs = Partial<Record<Axis, string>>;
export const AXIS_LABEL: Record<Axis, string> = {
  fit: "Vestibilità",
  sleeve: "Maniche",
  neck: "Collo",
  length: "Lunghezza",
};

/** Nomi delle scelte per ogni asse; una chiave sconosciuta si mostra com'è. */
export const VALUE_LABEL: Record<Axis, Record<string, string>> = {
  fit: {
    slim: "Slim",
    regular: "Regular",
    straight: "Dritto",
    tapered: "Affusolato",
    relaxed: "Relaxed",
    loose: "Comodo",
    wide: "Gamba larga",
    baggy: "Baggy",
    oversize: "Oversize",
    boxy: "Boxy",
    cropped: "Corto",
    skinny: "Skinny",
    flare: "Flare",
  },
  sleeve: { corta: "Maniche corte", lunga: "Maniche lunghe", senza: "Senza maniche" },
  neck: {
    girocollo: "Girocollo",
    v: "Scollo a V",
    "collo-alto": "Collo alto",
    "mezza-zip": "Mezza zip",
    colletto: "Con colletto",
    bottoni: "Con bottoni",
    cappuccio: "Con cappuccio",
    zip: "Zip intera",
    "cappuccio-zip": "Cappuccio e zip",
    barchetta: "A barchetta",
  },
  length: {
    corto: "Corto",
    standard: "Standard",
    lungo: "Lungo",
    fantasmino: "Fantasmini",
    corte: "Calze corte",
    medie: "Calze medie",
    lunghe: "Calze lunghe",
    slip: "Slip",
    boxer: "Boxer",
    costume: "Boxer lungo",
  },
};
export const valueLabel = (axis: Axis, v: string) => VALUE_LABEL[axis][v] ?? v.charAt(0).toUpperCase() + v.slice(1);

/** Famiglie di colore: i colori dei negozi (centinaia di nomi) si raggruppano qui. */
export const COLOR_FAMILIES: Record<string, { label: string; hex: string }> = {
  bianco: { label: "Bianco", hex: "#f3f1ea" },
  nero: { label: "Nero", hex: "#1b1b1e" },
  grigio: { label: "Grigio", hex: "#9a9da3" },
  blu: { label: "Blu", hex: "#27406e" },
  azzurro: { label: "Azzurro", hex: "#9cbbdc" },
  beige: { label: "Beige", hex: "#cdb995" },
  marrone: { label: "Marrone", hex: "#6a4631" },
  verde: { label: "Verde", hex: "#4f6143" },
  rosso: { label: "Rosso", hex: "#9c2f32" },
  rosa: { label: "Rosa", hex: "#e3a6ad" },
  giallo: { label: "Giallo", hex: "#e3c04a" },
  arancio: { label: "Arancio", hex: "#d9803b" },
  viola: { label: "Viola", hex: "#7a5c8e" },
  multi: { label: "Più colori", hex: "#b9b1a5" },
};
export const COLOR_ORDER = Object.keys(COLOR_FAMILIES);

export const MATERIAL_LABEL: Record<string, string> = {
  cotone: "Cotone",
  lino: "Lino",
  lana: "Lana",
  merino: "Merino",
  cashmere: "Cashmere",
  denim: "Denim",
  pelle: "Pelle",
  camoscio: "Camoscio",
  piuma: "Piuma",
  sintetico: "Sintetico/tecnico",
  viscosa: "Viscosa e lyocell",
  seta: "Seta",
  velluto: "Velluto a coste",
  pile: "Pile",
  maglia: "Maglia",
};
export const PATTERN_LABEL: Record<string, string> = {
  "tinta-unita": "Tinta unita",
  righe: "Righe",
  quadri: "Quadri",
  stampa: "Stampa o grafica",
  texture: "Texture",
};

export type ProductColor = {
  /** nome del colore come lo scrive il negozio */
  name: string;
  family: string;
  /** miniatura del campione, quando c'è */
  chip?: string;
  /** foto del solo capo (senza persone) */
  image: string;
};

/** Un prodotto letto dal sito di un negozio (uomo o unisex). */
export type Product = {
  id: string;
  retailer: ShopKey;
  name: string;
  url: string;
  /** prezzo in euro alla data di lettura */
  price: number;
  /** prezzo pieno se il prodotto era scontato */
  was?: number;
  item: string;
  /** valori sugli assi della tipologia */
  attrs: Attrs;
  /** materiali dedotti da composizione o nome */
  materials: string[];
  pattern: string;
  gender: "uomo" | "unisex";
  colors: ProductColor[];
  /** composizione dalla scheda del negozio, se letta */
  composition?: string;
  washing?: string;
  origin?: string;
  /** true se è un capo semplice (senza righe, stampe, contrasti): rappresenta meglio la tipologia */
  basic?: boolean;
  /** data di lettura (AAAA-MM-GG) */
  fetched: string;
};

// ---------- stato dell'utente ----------

/** none = nessuno · wishlist = lo voglio · owned = ce l'ho · disliked = non mi piace */
export type UserStatus = "none" | "wishlist" | "owned" | "disliked";

export type UserState = {
  slug: string;
  status: UserStatus;
  qtyOwned: number;
  /** famiglia di colore scelta */
  color: string | null;
  /** variante scelta sugli assi (JSON), null = quella consigliata */
  variant: Attrs | null;
  /** budget massimo scelto per questo capo (null = quello predefinito) */
  budget: number | null;
  paid: number | null;
  note: string | null;
  reason: string | null;
};

export const DISLIKE_REASONS = ["Colore", "Fit", "Materiale", "Prezzo", "Stile", "Non mi serve"] as const;

export type Group = { key: GroupKey; name: string; blurb: string };
