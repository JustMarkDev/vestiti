export type Season = "primavera" | "estate" | "autunno" | "inverno";
export const SEASONS: Season[] = ["primavera", "estate", "autunno", "inverno"];
export const SEASON_LABEL: Record<Season, string> = {
  primavera: "Primavera",
  estate: "Estate",
  autunno: "Autunno",
  inverno: "Inverno",
};

export type GroupKey = "top" | "maglieria" | "bottom" | "capispalla" | "scarpe" | "accessori" | "intimo";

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

export type Item = {
  slug: string;
  name: string;
  group: GroupKey;
  tier: Tier;
  qty: number;
  axes: Axis[];
  tagline: string;
  colors: Swatch[];
  colorPlan?: string;
  preferred?: Attrs;
  seasons: Season[];
  buyMonths: number[];
  buyNote: string;
  fit: string;
  materials: { ideali: string[]; accettabili: string[]; evita: string[] };
  specs: [string, string][];
  construction: string[];
  redFlags: string[];
  care?: CareKey;
  careExtra?: string[];
  pairs?: string[];
  alt?: string[];
};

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
  name: string;
  family: string;
  chip?: string;
  image: string;
};

export type Product = {
  id: string;
  retailer: ShopKey;
  name: string;
  url: string;
  price: number;
  was?: number;
  item: string;
  attrs: Attrs;
  materials: string[];
  pattern: string;
  gender: "uomo" | "unisex";
  colors: ProductColor[];
  composition?: string;
  washing?: string;
  origin?: string;
  basic?: boolean;
  fetched: string;
};

export type UserStatus = "none" | "wishlist" | "owned" | "disliked";

export type UserState = {
  slug: string;
  status: UserStatus;
  qtyOwned: number;
  color: string | null;
  variant: Attrs | null;
  budget: number | null;
  paid: number | null;
  note: string | null;
  reason: string | null;
};

export const DISLIKE_REASONS = ["Colore", "Fit", "Materiale", "Prezzo", "Stile", "Non mi serve"] as const;

export type Group = { key: GroupKey; name: string; blurb: string };
