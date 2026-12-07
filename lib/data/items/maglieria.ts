import type { Item } from "../../types.ts";
import { C } from "../palette.ts";
import { COLD, MID, item } from "./_h.ts";

export const MAGLIERIA: Item[] = [
  item({
    slug: "maglione",
    axes: ["fit", "neck"],
    preferred: { neck: "girocollo" },
    name: "Maglione",
    group: "maglieria",
    tier: "core",
    qty: 2,
    tagline: "Il maglione principale: caldo, sottile, si porta sopra la T-shirt e sotto il cappotto.",
    colors: [C.nero, C.navy, C.borgogna, C.antracite, C.melange, C.bosco],
    colorPlan: "1 nero + 1 navy o borgogna",
    seasons: COLD,
    buyMonths: [1, 7, 10],
    buyNote: "Gennaio e luglio per il saldo: finiscono prima le taglie M, quindi non aspettare fino a febbraio.",
    fit: "Regular, non aderente: la maglia sottile non deve fare pieghe sulla pancia né tirare sulle spalle.",
    materials: {
      ideali: ["100% lana merino extra-fine, 17,5–19,5 micron (con RWS o ZQ)"],
      accettabili: [
        "Merino 50–85% + poliammide (base-layer, più durevole)",
        "Lana/cotone per chi ha la pelle sensibile",
      ],
      evita: [
        "Acrilico oltre il 50% in maglieria (pilling, statico)",
        "«Wool blend» senza percentuali",
        "«Cashmere touch», «wool-like»: sono sintetici",
      ],
    },
    specs: [
      ["Diametro fibra", "17,5–19,5 µm superfine · 19,6–22,5 fine · oltre 22 media"],
      ["Prurito", "Sotto ~20 µm in genere non si avverte, ma conta anche la quota di fibre grosse (>30 µm)"],
      ["Gauge", "18 extrafine · 12–14 fine · 7 medio · 3–5 grosso"],
    ],
    construction: [
      "Fully-fashioned (sagomata a macchina con linking piatto) > cut & sew (tagliata dal tessuto): tiene meglio la forma.",
      "Coste elastiche che tornano indietro quando le tiri.",
      "Gauge fitto e filato 2-ply: più durevole del monofilo.",
    ],
    redFlags: [
      "Pilling pesante dopo il primo uso nelle recensioni (un po' è normale nelle prime 3–4 uscite)",
      "Lucido sintetico",
      "«Merino» in titolo e «lana» al 20% in etichetta",
    ],
    care: "merino",
    pairs: ["camicia", "chino", "cappotto", "pantaloni"],
    alt: ["cardigan"],
  }),

  item({
    slug: "cardigan",
    axes: ["fit", "neck"],
    name: "Cardigan",
    group: "maglieria",
    qty: 1,
    tagline: "Strato leggero sopra la T-shirt o la camicia, più formale di una felpa.",
    colors: [C.navy, C.antracite, C.melange, C.borgogna],
    seasons: MID,
    buyMonths: [1, 10],
    buyNote: "Autunno o saldi.",
    fit: "Regular; i bottoni non devono tirare in vita.",
    materials: {
      ideali: ["100% merino extra-fine con bottoni in corozo o osso"],
      accettabili: ["Merino/cotone", "Lana vergine con poliammide"],
      evita: ["Acrilico", "Bottoni plastica sottili"],
    },
    specs: [
      ["Gauge", "12–14"],
      ["Bottoni", "Cuciti con gambo, asole rinforzate"],
    ],
    construction: ["Asole ricamate, non tagliate in sagoma", "Filo di rinforzo dietro i bottoni"],
    redFlags: ["Bordo davanti che si arriccia"],
    care: "merino",
    pairs: ["camicia", "chino"],
    alt: ["maglione", "camicia"],
  }),

  item({
    slug: "felpa",
    axes: ["fit", "neck"],
    name: "Felpa",
    group: "maglieria",
    tier: "core",
    qty: 1,
    tagline: "Per il weekend e le sere fredde: il capo casual più comodo.",
    colors: [C.melange, C.navy, C.nero, C.oliva],
    colorPlan: "Grigio melange",
    seasons: [...MID, "inverno"],
    buyMonths: [10, 8],
    buyNote: "Ottobre; il rientro (agosto-settembre) ha le promozioni migliori.",
    fit: "Regular o leggermente ampio sul busto, spalla morbida; lunghezza fino al fianco.",
    materials: {
      ideali: ["80–100% cotone loopback (french terry) 300–400 GSM"],
      accettabili: ["Cotone/poliestere 80/20 (tiene la forma, più durevole)"],
      evita: ["Felpa garzata sottile sotto 250 GSM", "Più di 40% poliestere"],
    },
    specs: [
      ["Grammatura (GSM)", "220–320 loopback primavera · 300–360 garzata inverno · 400–500 loopback pesante"],
      ["Interno", "Loopback (spugna) = traspirante, tiene la forma · garzata = più calda subito, pilling prima"],
    ],
    construction: [
      "Coste spesse al collo e ai polsi",
      "Cuciture flatlock",
      "Gusset sotto l'ascella e V-insert al collo (segni di cura)",
    ],
    redFlags: ["Coste molli già in foto", "Interno che perde pelucchi", "Bordo che si arriccia"],
    care: "felpa",
    pairs: ["jeans", "chino", "sneaker"],
    alt: ["maglione"],
  }),
];
