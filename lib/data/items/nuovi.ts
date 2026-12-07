// Tipologie che le mappe delle categorie uomo di Uniqlo e Zara hanno e che non erano nella prima versione. Ognuna parte dalla
// scheda di una tipologia affine (stessa famiglia di materiali e di cura) e cambia solo ciò che è diverso. Sono tutte nel
// solo catalogo: non fanno parte dei consigliati.
import type { Item } from "../../types.ts";
import { ALL, COLD, MID, WARM } from "./_h.ts";
import { ACCESSORI } from "./accessori.ts";
import { BOTTOM } from "./bottom.ts";
import { CAPISPALLA } from "./capispalla.ts";
import { INTIMO } from "./intimo.ts";
import { MAGLIERIA } from "./maglieria.ts";
import { SCARPE } from "./scarpe.ts";
import { TOP } from "./top.ts";

const POOL = [...TOP, ...MAGLIERIA, ...BOTTOM, ...CAPISPALLA, ...SCARPE, ...ACCESSORI, ...INTIMO];
const base = (slug: string): Item => {
  const b = POOL.find((i) => i.slug === slug);
  if (!b) throw new Error(`scheda di base mancante: ${slug}`);
  return b;
};
const from = (slug: string, patch: Partial<Item> & Pick<Item, "slug" | "name" | "tagline">): Item => ({
  ...base(slug),
  tier: "catalogo",
  qty: 1,
  colorPlan: undefined,
  preferred: undefined,
  pairs: [],
  alt: [slug],
  ...patch,
});

export const NUOVI: Item[] = [
  // ---------- T-shirt, camicie ----------
  from("tshirt", {
    slug: "canotta",
    name: "Canotta",
    tagline: "Per il caldo, la palestra o come strato sotto una camicia aperta.",
    axes: ["fit"],
    seasons: ["primavera", "estate"],
    buyMonths: [5, 6, 7],
    fit: "Scollo ampio e spalle larghe: non deve stringere sotto le ascelle.",
    specs: [["Grammatura (GSM)", "120–180"]],
  }),
  from("camicia", {
    slug: "overshirt",
    name: "Giacca-camicia (overshirt)",
    tagline: "Strato di mezza stagione: più pesante di una camicia, più leggera di una giacca.",
    axes: ["fit"],
    seasons: MID,
    buyMonths: [9, 10, 3],
    materials: {
      ideali: ["Cotone twill o canvas 220–300 GSM", "Lana/cotone", "Denim 8–10 oz", "Flanella di cotone garzata"],
      accettabili: ["Cotone/poliestere 70/30"],
      evita: ["Poliestere sottile", "Imbottiture sintetiche economiche"],
    },
    specs: [["Grammatura (GSM)", "220–300"]],
    care: "cotone-twill",
  }),

  // ---------- maglieria, felpe ----------
  from("cardigan", {
    slug: "gilet",
    name: "Gilet",
    tagline: "Maglia o stoffa senza maniche: si porta sopra una camicia.",
    axes: ["fit"],
    fit: "Aderente al busto, lunghezza fino alla cintura.",
  }),
  from("felpa", {
    slug: "pile",
    name: "Pile",
    tagline: "Caldo e leggero per il freddo asciutto: escursioni, bici, casa.",
    axes: ["fit", "neck"],
    materials: {
      ideali: ["Poliestere riciclato (GRS) 200–300 g/m²", "Pile bifacciale con zip YKK"],
      accettabili: ["Pile sottile 100–150 g/m² come strato intermedio"],
      evita: ["Pile che fa pallini al primo lavaggio", "Tessuto statico e rumoroso"],
    },
    care: "guscio",
    specs: [["Grammatura", "100–150 leggero · 200–300 medio · oltre 300 pesante"]],
    construction: ["Zip YKK con garage", "Orli rifiniti, senza pelucchi", "Tasche con zip"],
    redFlags: ["Pilling dopo un lavaggio", "Statico e rumoroso nelle recensioni"],
    seasons: COLD,
  }),

  // ---------- pantaloni ----------
  from("pantaloni", {
    slug: "pantaloni-eleganti",
    name: "Pantaloni eleganti (da abito)",
    tagline: "Per l'ufficio e le occasioni: piega netta, caduta pulita.",
    axes: ["fit"],
    seasons: ALL,
    fit: "Vita alta o media, gamba dritta o leggermente conica; lunghezza che sfiora la scarpa.",
    materials: {
      ideali: ["Lana pettinata 70–100%", "Lana/poliestere 55/45", "Cotone/lana"],
      accettabili: ["Poliestere/viscosa/elastan di qualità"],
      evita: ["Poliestere lucido e statico", "Tessuto sotto 200 g/m²"],
    },
    care: "lana-sartoriale",
  }),
  from("chino", {
    slug: "cargo",
    name: "Pantaloni cargo",
    tagline: "Tasche laterali applicate: stile utility, pratici e resistenti.",
    axes: ["fit"],
    materials: {
      ideali: ["Cotone ripstop o twill 250–320 g/m²", "Cotone/nylon"],
      accettabili: ["Cotone con 2% elastan"],
      evita: ["Poliestere sottile", "Tasche solo decorative"],
    },
    specs: [
      ["Grammatura (GSM)", "250–320"],
      ["Tasche", "Applicate, con patta e bottone"],
    ],
    construction: ["Tasche con rinforzi alle cuciture (bartack)", "Coulisse o orlo regolabile", "Cerniera YKK"],
  }),

  // ---------- giacche ----------
  from("guscio", {
    slug: "parka",
    name: "Parka",
    tagline: "Giubbotto lungo con cappuccio e imbottitura: nebbia e pioggia fredda.",
    axes: ["fit"],
    seasons: COLD,
    materials: {
      ideali: ["Esterno in cotone/nylon o poliestere con membrana", "Imbottitura sintetica o piuma"],
      accettabili: ["Esterno idrorepellente (DWR) senza membrana"],
      evita: ["Esterno lucido e plasticoso", "Fodera in poliestere sottile"],
    },
    specs: [
      ["Colonna d'acqua", "≥5000 mm se dichiarato impermeabile"],
      ["Cappuccio", "Regolabile, con pelo rimovibile"],
    ],
  }),
  from("giubbotto", {
    slug: "bomber",
    name: "Bomber",
    tagline: "Giubbotto corto con polsi e fondo elastico: classico e versatile.",
    axes: ["fit"],
    materials: {
      ideali: ["Nylon o poliammide con fodera in cotone", "Pelle di agnello", "Lana/nylon"],
      accettabili: ["Poliestere tecnico"],
      evita: ["Poliestere lucido e statico", "Cerniera sottile"],
    },
  }),

  from("blazer", {
    slug: "giacca-pelle",
    name: "Giacca in pelle",
    tagline: "Biker, bomber o giacca dritta: il capo che invecchia meglio quando è vero.",
    axes: ["fit"],
    seasons: MID,
    buyMonths: [1, 2, 10],
    materials: {
      ideali: ["Pelle di agnello o vitello pieno fiore, fodera in viscosa o cupro"],
      accettabili: ["Pelle scamosciata"],
      evita: ["«Effetto pelle»/PU se cerchi durata (si sfoglia dopo 1–3 anni)", "Pelle rigenerata"],
    },
    care: "pelle-accessori",
    specs: [
      ["Pelle", "Agnello (morbida) · vitello (più robusta)"],
      ["Cerniere", "YKK o RiRi"],
    ],
    construction: ["Cuciture dritte e a doppio ago", "Fodera interna ben cucita", "Colletto che sta in piedi"],
    redFlags: ["Odore forte di chimica", "Pelle che si sfoglia", "Prezzo molto basso per «vera pelle»"],
  }),

  // ---------- scarpe ----------
  from("chelsea", {
    slug: "stivaletto",
    name: "Stivaletto",
    tagline: "Caviglia coperta: pelle, suede o stile hiking per autunno e inverno.",
  }),
  from("chelsea", {
    slug: "scarpe-outdoor",
    name: "Scarponcini e scarpe da trekking",
    tagline: "Per camminare fuori città: suola scolpita, tomaia robusta.",
    materials: {
      ideali: ["Pelle pieno fiore o camoscio idrorepellente", "Suola Vibram o equivalente", "Membrana impermeabile"],
      accettabili: ["Tessuto tecnico rinforzato"],
      evita: ["Suola liscia", "Cuciture non rinforzate"],
    },
    care: "suede",
    specs: [["Suola", "Con tasselli, gomma antiscivolo"]],
  }),
  from("sandalo", {
    slug: "espadrillas",
    name: "Espadrillas",
    tagline: "Suola in corda e tela: la scarpa leggera dell'estate.",
    axes: [],
    materials: {
      ideali: ["Tela di cotone o lino", "Suola in corda di juta con gomma sotto"],
      accettabili: ["Tela con suola in gomma"],
      evita: ["Suola di sola corda senza gomma (si consuma con la pioggia)"],
    },
    seasons: WARM,
  }),

  from("mocassino", {
    slug: "sabot",
    name: "Sabot e mules",
    tagline: "Scarpa aperta dietro, si infila senza mani: casa, estate, città.",
    seasons: ["primavera", "estate"],
    buyMonths: [4, 5, 6],
    materials: {
      ideali: ["Pelle pieno fiore o camoscio con fodera in pelle", "Suola in gomma o cuoio con battistrada"],
      accettabili: ["Pelle spalmata"],
      evita: ["Fodera sintetica sul piede nudo", "Suola liscia"],
    },
  }),

  // ---------- accessori ----------
  from("borsa", {
    slug: "marsupio",
    name: "Marsupio",
    tagline: "Piccola borsa da portare a tracolla o in vita: telefono e chiavi, mani libere.",
  }),
  from("berretto", {
    slug: "cappellino",
    name: "Cappellino con visiera",
    tagline: "Baseball cap: sole e giornate casual.",
    seasons: WARM,
    buyMonths: [4, 5, 6],
    materials: {
      ideali: ["100% cotone twill", "Nylon tecnico per lo sport"],
      accettabili: ["Misto cotone/poliestere"],
      evita: ["Visiera di cartone che si piega", "Banda interna ruvida"],
    },
    care: "sandali",
  }),
  from("berretto", {
    slug: "cappello",
    name: "Cappello (basco, falda larga)",
    tagline: "Basco, cappello a falda o da pioggia: per ripararsi con stile.",
    materials: {
      ideali: ["Lana feltrata o 100% lana", "Cotone cerato o tessuto idrorepellente per la pioggia"],
      accettabili: ["Paglia per l'estate"],
      evita: ["Feltro sintetico che si deforma"],
    },
  }),
  from("sciarpa", {
    slug: "cravatta",
    name: "Cravatta",
    tagline: "Se la usi: in seta o lana, con tessitura vera e interno pulito.",
    seasons: ALL,
    buyMonths: [1, 11],
    materials: {
      ideali: ["100% seta jacquard o twill", "Lana o lana/seta", "Cravatta a maglia in cotone o seta"],
      accettabili: ["Seta/poliestere"],
      evita: ["Poliestere lucido", "Interno rigido che non fa il nodo"],
    },
    care: "lana-sartoriale",
    specs: [["Larghezza", "6–8 cm per l'elegante, 5 cm per la versione slim"]],
    construction: [
      "Tela interna morbida (non rigida)",
      "Cuciture a mano sul retro",
      "Nodo che si regge senza arricciarsi",
    ],
    redFlags: ["Retro con cuciture storte", "Seta troppo lucida e leggera"],
  }),
  from("sciarpa", {
    slug: "foulard",
    name: "Foulard e bandana",
    tagline: "Quadrato di tessuto da portare al collo, in testa o al polso.",
    seasons: MID,
    materials: {
      ideali: ["100% seta", "Cotone o lino leggero"],
      accettabili: ["Viscosa"],
      evita: ["Poliestere lucido che scivola"],
    },
  }),
  from("sciarpa", {
    slug: "scaldacollo",
    name: "Scaldacollo e passamontagna",
    tagline: "Un anello di tessuto che ripara collo e viso dal freddo.",
    seasons: COLD,
    materials: {
      ideali: ["Pile morbido o merino", "Lana/poliammide"],
      accettabili: ["Acrilico con fodera in pile"],
      evita: ["Acrilico ruvido sul viso"],
    },
  }),
  from("zaino", {
    slug: "borsa-viaggio",
    name: "Borsa da viaggio e valigia",
    tagline: "Borsone, weekender o valigia: per partire con tutto.",
    materials: {
      ideali: ["Nylon balistico o poliestere 600D+ con zip YKK", "Policarbonato per i trolley"],
      accettabili: ["Tela cerata"],
      evita: ["Ruote in plastica sottile", "Cerniere senza marchio"],
    },
  }),
  from("portafogli", {
    slug: "portacarte",
    name: "Portacarte e portachiavi",
    tagline: "Piccola pelletteria: il minimo che ti serve in tasca.",
  }),
];
