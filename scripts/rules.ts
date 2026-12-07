// Regole che assegnano ogni prodotto di un negozio a una tipologia del catalogo (una card) e ne ricavano le varianti
// (vestibilità, maniche, collo, lunghezza), i materiali e la fantasia. Si leggono dal nome e dalla famiglia che il negozio
// stesso dichiara, più la composizione della scheda dove c'è: niente stime.
import type { Attrs, FitKey } from "../lib/types.ts";

export type Raw = {
  retailer: "uniqlo" | "zara";
  name: string;
  /** Uniqlo: categorie «Classe > Categoria» */
  cats: string;
  /** Zara: famiglia e sottofamiglia */
  fam: string;
  sub: string;
  /** composizione dalla scheda, se letta */
  composition?: string;
};

/** Esclusi: collaborazioni, licenze, stampe d'autore e oggetti che non sono abbigliamento. */
export const EXCLUDE =
  /©|™|®\s*x|zara vans|fruit of the loom|aaron levine|benito antonio|santa eulalia|ridar|baisi|0fr\.|martin parr|senna|fifa|jeep|stampa ut|peace for all|kaws|pokémon|naruto|one piece|peanuts|ukiyo|warhol|basquiat|haring|regalo|custodia|sacchetto|cordino|bottiglia|shaker|portavivande|porta abiti|spille|fascia elastica|scaldabraccia|^set |profum|manico/i;

// ---------------------------------------------------------------- vestibilità
const FIT_RULES: [FitKey, RegExp][] = [
  ["baggy", /baggy|palloncino|balloon|barrel/],
  ["wide", /gamba larga|wide/],
  ["oversize", /oversize/],
  ["boxy", /boxy/],
  ["relaxed", /relax/],
  ["loose", /loose|ampi|ampio|comod|comfort|fluid/],
  ["tapered", /tapered|affusolat|conic|carrot/],
  ["slim", /slim/],
  ["skinny", /skinny/],
  ["flare", /flare|campana/],
  ["straight", /straight|dritto/],
  ["regular", /regular|taglio regolare/],
  ["cropped", /cropped|taglio corto|alla caviglia|ankle/],
];
export function fitOf(name: string): FitKey {
  const n = name.toLowerCase();
  for (const [k, re] of FIT_RULES) if (re.test(n)) return k;
  return "regular";
}

// ------------------------------------------------------------------- assi
function sleeveOf(n: string, p: Raw, item: string): string {
  if (/senza maniche|smanicat|canotta|sleeveless/.test(n)) return "senza";
  if (/maniche lunghe|manica lunga|l\/s|long sleeve|\bml\b/.test(n) || /Summer Shirt LS|L\/S/.test(p.sub))
    return "lunga";
  if (
    /maniche corte|manica corta|short sleeve|taglio corto maniche/.test(n) ||
    /Summer Shirt$|^F\. Summer|^B\. Summer/.test(p.sub)
  )
    return "corta";
  if (n.startsWith("maglietta")) return "corta";
  if (/^maglia\b|^pullover/.test(n)) return "lunga";
  return item === "tshirt" || item === "polo" ? "corta" : "lunga";
}

function neckOf(n: string): string {
  if (/mezza zip|quarter|cerniera corta|collo con zip|collo zip/.test(n)) return "mezza-zip";
  if (/cappuccio|hood/.test(n) && /zip|cerniera/.test(n)) return "cappuccio-zip";
  if (/cappuccio|hood/.test(n)) return "cappuccio";
  if (/scollo a v|v neck|v-neck/.test(n)) return "v";
  if (/collo alto|dolcevita|lupetto|turtle|mock/.test(n)) return "collo-alto";
  if (/barchetta|boat/.test(n)) return "barchetta";
  if (/\bzip\b|cerniera/.test(n)) return "zip";
  if (/colletto|\bpolo\b/.test(n)) return "colletto";
  if (/bottoni|serafino/.test(n)) return "bottoni";
  return "girocollo";
}

function lengthOf(n: string, item: string): string {
  if (item === "calze") {
    if (/fantasmin|invisibil/.test(n)) return "fantasmino";
    if (/corte|corti|sneaker|sportiv|caviglia|ankle/.test(n)) return "corte";
    if (/lunghe|lunghi|alte/.test(n)) return "lunghe";
    return "medie";
  }
  if (item === "mutande") return /slip|brief/.test(n) ? "slip" : "boxer";
  if (item === "costume") return /slip/.test(n) ? "slip" : /lungo|bermuda/.test(n) ? "costume" : "standard";
  if (/taglio lungo|\blungo\b|\blong\b|midi/.test(n)) return "lungo";
  if (/taglio corto|\bcorto\b|cropped|short/.test(n)) return "corto";
  return "standard";
}

export const AXES_OF: Record<string, ("fit" | "sleeve" | "neck" | "length")[]> = {
  tshirt: ["fit", "sleeve", "neck"],
  canotta: ["fit"],
  henley: ["fit", "sleeve"],
  polo: ["fit", "sleeve"],
  camicia: ["fit", "sleeve"],
  overshirt: ["fit"],
  maglione: ["fit", "neck"],
  cardigan: ["fit", "neck"],
  gilet: ["fit"],
  felpa: ["fit", "neck"],
  pile: ["fit", "neck"],
  jeans: ["fit"],
  chino: ["fit"],
  cargo: ["fit"],
  jogger: ["fit"],
  "pantaloni-eleganti": ["fit"],
  pantaloni: ["fit"],
  bermuda: ["fit"],
  costume: ["length"],
  piumino: ["fit", "sleeve", "length"],
  guscio: ["fit"],
  parka: ["fit"],
  bomber: ["fit"],
  giubbotto: ["fit"],
  "giacca-denim": ["fit"],
  "giacca-pelle": ["fit"],
  trench: ["fit", "length"],
  cappotto: ["fit", "length"],
  blazer: ["fit"],
  mutande: ["length"],
  calze: ["length"],
};

// ------------------------------------------------------------ materiali, fantasie
export function materialsOf(name: string, composition?: string): string[] {
  const out = new Set<string>();
  const n = name.toLowerCase();
  const c = (composition ?? "").toLowerCase();
  // dalla composizione: ogni fibra con almeno il 30%, oppure la prima elencata
  const parts = [...c.matchAll(/(\d+)\s*%\s*([a-zàèéìòù\-/ ]+?)(?=[,;:\d]|$)/g)].map((m) => ({
    pct: Number(m[1]),
    fibre: m[2].trim(),
  }));
  const fibre = (f: string): string | null =>
    /cotone/.test(f)
      ? "cotone"
      : /lino|canapa/.test(f)
        ? "lino"
        : /merino/.test(f)
          ? "merino"
          : /cashmere|cachemire/.test(f)
            ? "cashmere"
            : /lana/.test(f)
              ? "lana"
              : /seta/.test(f)
                ? "seta"
                : /viscosa|lyocell|modal|tencel|rayon|cupro/.test(f)
                  ? "viscosa"
                  : /pelle|cuoio/.test(f)
                    ? "pelle"
                    : /piuma|piumino/.test(f)
                      ? "piuma"
                      : /poliest|poliammid|nylon|acrilic|elastan|polipropilen/.test(f)
                        ? "sintetico"
                        : null;
  parts.forEach((p, i) => {
    const m = fibre(p.fibre);
    if (m && (p.pct >= 30 || i === 0)) out.add(m);
  });
  // dal nome (anche per Zara, che non pubblica la composizione nell'elenco)
  if (/cashmere/.test(n)) out.add("cashmere");
  if (/merino/.test(n)) out.add("merino");
  if (/\blana\b|misto lana|lana\b/.test(n) && !out.has("merino")) out.add("lana");
  if (/\blino\b|- lino|lino -/.test(n)) out.add("lino");
  if (/cotone|cotton/.test(n)) out.add("cotone");
  if (/seta/.test(n)) out.add("seta");
  if (/viscosa|lyocell|tencel|modal/.test(n)) out.add("viscosa");
  if (/denim|jeans/.test(n)) out.add("denim");
  if (/camoscio|scamosciat|suede/.test(n)) out.add("camoscio");
  else if (/\bpelle\b|in pelle/.test(n) && !/finta pelle|effetto pelle/.test(n)) out.add("pelle");
  if (/piumino|piuma/.test(n)) out.add("piuma");
  if (/velluto|costine|a coste di velluto/.test(n)) out.add("velluto");
  if (/\bpile\b|felpato|felpati/.test(n)) out.add("pile");
  if (/tecnic|nylon|airsense|dry-ex|airism|heattech|water repellent|impermeab/.test(n)) out.add("sintetico");
  if (/in maglia|maglia/.test(n) && /^(polo|pullover|maglia)/.test(n)) out.add("maglia");
  return [...out];
}

export function patternOf(name: string): string {
  const n = name.toLowerCase();
  if (/righe|rigat|gessat|spina di pesce/.test(n)) return "righe";
  if (/quadri|quadretti|pied-de-poule|principe di galles|tartan/.test(n)) return "quadri";
  if (/stamp|grafic|scritta|logo|ricam|slavat|fiori|paisley|pois|motivo/.test(n)) return "stampa";
  if (/jacquard|texture|struttur|trecce|waffle|nido d'ape|costa perlata|traforat/.test(n)) return "texture";
  return "tinta-unita";
}

// ---------------------------------------------------------------- classificazione
type Test = (n: string, p: Raw) => boolean;
type Rule = [item: string, test: Test, preset?: Attrs & { materials?: string[] }];

const U: Rule[] = [
  ["ombrello", (n) => n.startsWith("ombrello")],
  ["occhiali", (n) => n.startsWith("occhiali")],
  ["cintura", (n) => n.startsWith("cintura")],
  ["zaino", (n) => n.startsWith("zaino")],
  ["borsa", (n) => /^(mini )?borsa/.test(n)],
  ["guanti", (n) => n.startsWith("guanti")],
  ["sciarpa", (n) => n.startsWith("sciarpa")],
  ["cappellino", (n) => n.startsWith("cappellino")],
  ["berretto", (n) => /^(berretto|cappello)/.test(n)],
  ["sneaker", (n) => /^sneakers?$/.test(n)],
  ["derby", (n) => n.startsWith("scarpe stringate")],
  ["mutande", (n, p) => /^(airism )?boxers?/.test(n) || /Boxer/.test(p.cats)],
  ["termico", (n) => /heattech/.test(n) && /^(maglia|t-shirt|calzamaglia|leggings)/.test(n)],
  ["calze", (n) => n.startsWith("calze")],
  ["maglietta-intima", (n) => /^(maglia|t-shirt) airism|^canotta airism/.test(n)],
  ["canotta", (n) => n.startsWith("canotta")],
  ["tshirt", (n) => n.startsWith("t-shirt") && !/termica|heattech|airism|stampa|ut /.test(n)],
  ["henley", (n) => /^maglia .*colletto con bottoni/.test(n)],
  ["polo", (n, p) => n.startsWith("polo") && /Polo|Sportivo|T-shirt/.test(p.cats)],
  ["camicia", (n) => n.startsWith("camicia")],
  ["cardigan", (n) => n.startsWith("cardigan")],
  ["maglione", (n) => n.startsWith("maglione")],
  ["pile", (n) => /pile/.test(n) && /^(giubbotto|pile|maglia)/.test(n)],
  ["felpa", (n) => n.startsWith("felpa") && !/stampa/.test(n)],
  ["jeans", (n) => n.startsWith("jeans")],
  ["jogger", (n) => /^pantaloni (tuta|felpati)|tuta pile/.test(n)],
  ["bermuda", (n) => n.startsWith("pantaloncini")],
  ["cargo", (n) => /cargo/.test(n)],
  ["chino", (n) => /^pantaloni (chino|taglio dritto con tasche)/.test(n)],
  ["pantaloni-eleganti", (n, p) => n.startsWith("pantaloni") && /Eleganti/.test(p.cats)],
  ["pantaloni", (n) => n.startsWith("pantaloni")],
  ["trench", (n) => n.startsWith("trench")],
  ["cappotto", (n) => /^(cappotto|giacca misto lana)/.test(n)],
  ["blazer", (n) => /blazer/.test(n)],
  ["piumino", (n) => /^piumino|^gilet|puffertech/.test(n) && !/parka|custodia/.test(n)],
  ["parka", (n) => n.startsWith("parka")],
  ["guscio", (n) => /a vento|antivento|blocktech/.test(n)],
  ["bomber", (n) => /bomber/.test(n)],
  ["giacca-denim", (n) => /^giacca.*jeans/.test(n)],
  ["giubbotto", (n) => /^(giacca|giubbotto)/.test(n) && !/pile/.test(n)],
];

const Z: Rule[] = [
  ["cravatta", (_, p) => p.fam === "TIE"],
  ["gioielli", (_, p) => p.fam === "IMIT JEWELLER"],
  ["occhiali", (_, p) => p.fam === "GLASSES"],
  ["cintura", (_, p) => p.fam === "BELT"],
  ["portafogli", (n, p) => p.fam === "WALLETS" && !/portacarte|portatessere/.test(n)],
  ["portacarte", (n) => /portacarte|portatessere|portachiavi/.test(n)],
  ["guanti", (_, p) => p.fam === "GLOVES"],
  ["foulard", (n) => /bandana|foulard/.test(n)],
  ["scaldacollo", (n) => /scaldacollo|passamontagna|balaclava/.test(n)],
  ["sciarpa", (_, p) => p.fam === "SCARF" || p.fam === "SHAWL/FOULARD"],
  ["zaino", (_, p) => /BACKPAC/.test(p.sub) || /^zaino/i.test(p.name)],
  ["borsa-viaggio", (n, p) => p.fam === "HAND BAG-RUCKSACK" && /viaggio|valigia|valigetta|borsone|sportiva/.test(n)],
  ["marsupio", (n) => /marsupio|bum bag|fanny/.test(n)],
  ["borsa", (_, p) => p.fam === "HAND BAG-RUCKSACK" && /TRACOLLA|MESSENG|SPALLA|BOWLING|SHOPPER/i.test(p.name + p.sub)],
  ["cappellino", (n, p) => p.fam === "HAT" && /cappellino|visiera/.test(n)],
  ["cappello", (n, p) => p.fam === "HAT" && /basco|falda|pioggia|rafia|cappello/.test(n) && !/berretto/.test(n)],
  ["berretto", (n, p) => p.fam === "HAT" && /berretto|paraorecchie|cuffia/.test(n)],
  ["calze", (_, p) => p.fam === "SOCKS"],
  ["mutande", (_, p) => p.fam === "PANTY/UNDERPANT"],
  ["pigiama", (_, p) => p.fam === "NIGHTIE/PYJAMAS"],
  // scarpe
  ["running", (n, p) => p.fam === "RUNNING SHOES" && /running|corsa|road|trail|emten/.test(n)],
  ["sneaker", (_, p) => p.fam === "SPORT SHOES" || p.fam === "RUNNING SHOES"],
  ["espadrillas", (n, p) => p.fam === "SANDAL" && /espadrill/.test(n)],
  ["ciabatte", (n, p) => p.fam === "SANDAL" && /ciabatt/.test(n)],
  ["sandalo", (n, p) => p.fam === "SANDAL" && !/mocassin/.test(n)],
  ["sabot", (n) => /sabot|mules?\b|ciabatta chiusa/.test(n)],
  ["mocassino", (n, p) => p.fam === "MOCCASINS" || (p.fam === "SHOES" && /mocassin/.test(n))],
  ["chelsea", (n, p) => p.fam === "ANKLE BOOT" && /chelsea/.test(n)],
  ["scarpe-outdoor", (n) => /hiking|trekking|trek\b|aprox/.test(n)],
  ["desert-boot", (n, p) => p.fam === "ANKLE BOOT" && /stringat|lacci/.test(n)],
  ["stivaletto", (_, p) => p.fam === "ANKLE BOOT"],
  ["derby", (n, p) => p.fam === "SHOES" && /elegant|vestire|pelle/.test(n) && !/sabot/.test(n)],
  ["sneaker", (n, p) => p.fam === "SHOES" && /voluminos|bordino|casual|track/.test(n)],
  // top
  [
    "polo",
    (n, p) =>
      p.fam === "POLO SHIRT" ||
      (p.fam === "SHIRT" && n.startsWith("polo")) ||
      (p.fam === "SWEATER" && n.startsWith("polo")),
  ],
  ["henley", (n, p) => p.fam === "SWEATER" && /serafino/.test(n)],
  ["canotta", (n, p) => (p.fam === "T-SHIRT" || p.fam === "SWEATER") && n.startsWith("canotta")],
  ["tshirt", (_, p) => p.fam === "T-SHIRT"],
  ["overshirt", (_, p) => p.fam === "OVERSHIRT"],
  ["camicia", (_, p) => p.fam === "SHIRT"],
  // maglieria
  ["cardigan", (n, p) => p.fam === "CARDIGAN" || (p.fam === "SWEATER" && n.startsWith("cardigan"))],
  ["maglione", (n, p) => p.fam === "SWEATER" && /^(pullover|maglia|jersey)/.test(n)],
  ["felpa", (_, p) => p.fam === "SWEATSHIRT"],
  // pantaloni
  ["jeans", (n, p) => p.fam === "TROUSERS" && (/Denim/.test(p.sub) || n.startsWith("jeans"))],
  ["jogger", (n, p) => p.fam === "TROUSERS" && (/Tracksuit/.test(p.sub) || /jogger|tuta/.test(n))],
  ["cargo", (n, p) => p.fam === "TROUSERS" && /cargo/.test(n)],
  ["chino", (n, p) => p.fam === "TROUSERS" && /chino/.test(n)],
  [
    "pantaloni-eleganti",
    (n, p) => p.fam === "TROUSERS" && (/Tailoring/.test(p.sub) || /completo|abito|elegant|sartorial/.test(n)),
  ],
  ["pantaloni", (_, p) => p.fam === "TROUSERS"],
  ["bermuda", (_, p) => p.fam === "BERMUDA"],
  ["costume", (_, p) => p.fam === "SWIMSUIT"],
  // capispalla
  ["trench", (n, p) => p.fam === "TRENCH RAINCOAT" || n.startsWith("trench")],
  ["cappotto", (n, p) => (p.fam === "COAT" || p.fam === "3/4 COAT") && /cappotto|finanziera|giacca/.test(n)],
  ["blazer", (_, p) => p.fam === "BLAZER"],
  [
    "gilet",
    (n, p) =>
      p.fam === "KNITTED WAISTCOAT" || (p.fam === "WAISTCOAT" && /da abito|misto lana|lavato|incrociato/.test(n)),
  ],
  [
    "piumino",
    (n, p) =>
      p.fam === "WAISTCOAT" || p.fam === "SLEEVELESS PAD. JACKET" || (p.fam === "WIND-JACKET" && /piumino/.test(n)),
  ],
  [
    "guscio",
    (n, p) =>
      p.fam === "ANORAK" ||
      (p.fam === "WIND-JACKET" &&
        /tecnico|water repellent|antivento|impermeab|incerato/.test(n) &&
        !/imbottit/.test(n)),
  ],
  ["giacca-denim", (n, p) => p.fam === "WIND-JACKET" && /jeans|denim/.test(n)],
  ["giacca-pelle", (n, p) => (p.fam === "WIND-JACKET" || p.sub === "PELLE") && /pelle|camoscio|biker/.test(n)],
  ["bomber", (n, p) => p.fam === "WIND-JACKET" && /bomber/.test(n)],
  ["parka", (n, p) => p.fam === "WIND-JACKET" && /parka|imbottit/.test(n)],
  ["giubbotto", (_, p) => p.fam === "WIND-JACKET"],
];

export type Classified = { item: string; attrs: Attrs; materials: string[]; pattern: string };

export function classify(p: Raw): Classified | null {
  if (EXCLUDE.test(p.name)) return null;
  const n = p.name.toLowerCase();
  const rules = p.retailer === "uniqlo" ? U : Z;
  for (const [item, test] of rules) {
    if (!test(n, p)) continue;
    const attrs: Attrs = {};
    for (const axis of AXES_OF[item] ?? []) {
      if (axis === "fit") attrs.fit = fitOf(p.name);
      if (axis === "sleeve")
        attrs.sleeve =
          item === "piumino" && /^gilet|gilet|smanicat|waistcoat/i.test(p.name + p.fam)
            ? "senza"
            : sleeveOf(n, p, item);
      if (axis === "neck") attrs.neck = neckOf(n);
      if (axis === "length") attrs.length = lengthOf(n, item);
    }
    return { item, attrs, materials: materialsOf(p.name, p.composition), pattern: patternOf(p.name) };
  }
  return null;
}

// ------------------------------------------------------------------ colori
const COLOR_RULES: [string, RegExp][] = [
  ["multi", /multicolor|più colori|fantasia|tie dye|stampa|righe|quadri/],
  ["azzurro", /azzurro|celeste|blu chiaro|blu polvere|denim chiaro|blu cielo|ghiaccio blu|polvere/],
  ["bianco", /bianco|off white|offwhite|écru|ecru|crema|panna|avorio|ghiaccio|gesso|latte|naturale|neve/],
  ["nero", /^nero|\bnero\b|black|carbone nero/],
  ["grigio", /grigio|antracite|carbone|piombo|fumo|grafite|argento|acciaio|cenere|perla|asfalto|melange/],
  ["marrone", /marrone|cioccolato|moro|cognac|tabacco|castagna|caffè|noce|cuoio|terra|mogano|bruno/],
  [
    "beige",
    /beige|sabbia|cammello|tortora|pietra|avena|nude|stone|taupe|kaki chiaro|cuoio chiaro|champagne|biscotto|ecrù/,
  ],
  ["verde", /verde|oliva|kaki|khaki|bosco|salvia|menta|militare|smeraldo|pino|muschio|bottiglia/],
  ["blu", /\bblu\b|navy|indaco|denim|marino|cobalto|oltremare|petrolio|inchiostro|notte/],
  ["rosso", /rosso|bordeaux|borgogna|bordò|vino|mattone|ruggine|corallo|ciliegia|amarena|granata|cotto/],
  ["rosa", /rosa|cipria|salmone|fucsia|magenta|pesca/],
  ["giallo", /giallo|senape|limone|burro|ocra|zafferano|oro/],
  ["arancio", /arancio|arancione|terracotta|zucca|mandarino|rame/],
  ["viola", /viola|lilla|lavanda|prugna|melanzana|malva|lillà/],
];

/** Famiglia di colore dal nome (e, se il nome non basta, dall'esadecimale). */
export function colorFamily(name: string, hex?: string): string {
  const n = name.toLowerCase();
  for (const [fam, re] of COLOR_RULES) if (re.test(n)) return fam;
  if (hex && /^#[0-9a-f]{6}$/i.test(hex)) {
    const r = parseInt(hex.slice(1, 3), 16) / 255,
      g = parseInt(hex.slice(3, 5), 16) / 255,
      b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b),
      min = Math.min(r, g, b),
      l = (max + min) / 2,
      d = max - min;
    if (d < 0.08) return l < 0.18 ? "nero" : l > 0.85 ? "bianco" : "grigio";
    const h =
      max === r ? ((g - b) / d + (g < b ? 6 : 0)) * 60 : max === g ? ((b - r) / d + 2) * 60 : ((r - g) / d + 4) * 60;
    if (h < 15 || h >= 340) return "rosso";
    if (h < 40) return l < 0.4 ? "marrone" : "arancio";
    if (h < 65) return "giallo";
    if (h < 170) return "verde";
    if (h < 250) return l > 0.6 ? "azzurro" : "blu";
    if (h < 300) return "viola";
    return "rosa";
  }
  return "multi";
}

/** Famiglia di colore dai pixel di una foto (#rrggbb): distingue anche beige e rosa, che il solo tono confonde. */
export function hexFamily(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16) / 255,
    g = parseInt(hex.slice(3, 5), 16) / 255,
    b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b),
    l = (max + min) / 2,
    d = max - min,
    sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  const h =
    d === 0
      ? 0
      : max === r
        ? ((g - b) / d + (g < b ? 6 : 0)) * 60
        : max === g
          ? ((b - r) / d + 2) * 60
          : ((r - g) / d + 4) * 60;
  if (b - Math.max(r, g) >= 0.03 && l < 0.4 && sat > 0.08) return "blu"; // blu notte: nelle foto sembra quasi nero o grigio
  if (d < 0.05 || sat < 0.1) return l < 0.2 ? "nero" : l > 0.82 ? "bianco" : "grigio";
  if (h >= 45 && h < 110 && sat < 0.45) return l > 0.62 ? "beige" : "verde"; // kaki e oliva
  if (h >= 20 && h < 55 && sat < 0.5 && l > 0.5) return "beige";
  if ((h < 15 || h >= 300) && l > 0.55 && sat < 0.6) return "rosa";
  return colorFamily("", hex);
}
