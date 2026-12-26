import type { CareKey, Item } from "../../types.ts";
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
type FromPatch = Partial<Item> &
  Pick<Item, "slug" | "name" | "tagline" | "buyNote" | "fit" | "specs" | "construction" | "redFlags"> & {
    care: CareKey;
  };
const from = (slug: string, patch: FromPatch): Item => ({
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
  from("tshirt", {
    slug: "canotta",
    name: "Canotta",
    tagline: "Per il caldo, la palestra o come strato sotto una camicia aperta.",
    axes: ["fit"],
    seasons: ["primavera", "estate"],
    buyMonths: [5, 6, 7],
    buyNote: "Maggio-giugno: prendile prima che arrivi il caldo; a luglio sono in saldo.",
    fit: "Scollo ampio e spalle larghe: non deve stringere sotto le ascelle.",
    specs: [["Grammatura (GSM)", "120–180"]],
    construction: [
      "Giromanica e scollo rinforzati con doppia cucitura.",
      "Cucitura laterale che tiene la forma (il tubolare si torce).",
      "Orlo doppio con coverstitch.",
    ],
    redFlags: [
      "Trasparenza controluce sul bianco",
      "Giromanica che si allarga dopo un lavaggio",
      "Orlo ondulato = tessuto troppo sottile",
      "Lucido plasticoso nelle foto",
    ],
    care: "jersey-cotone",
  }),
  from("camicia", {
    slug: "overshirt",
    name: "Giacca-camicia (overshirt)",
    tagline: "Strato di mezza stagione: più pesante di una camicia, più leggera di una giacca.",
    axes: ["fit"],
    seasons: MID,
    buyMonths: [9, 10, 3],
    buyNote: "Settembre-ottobre e marzo: è il capo da mezza stagione.",
    fit: "Regular o leggermente oversize per portarla sopra una T-shirt o una maglia; spalla scesa, lunghezza ai fianchi.",
    materials: {
      ideali: ["Cotone twill o canvas 220–300 GSM", "Lana/cotone", "Denim 8–10 oz", "Flanella di cotone garzata"],
      accettabili: ["Cotone/poliestere 70/30"],
      evita: ["Poliestere sottile", "Imbottiture sintetiche economiche"],
    },
    specs: [["Grammatura (GSM)", "220–300"]],
    construction: [
      "Cuciture a doppio ago su spalle e fianchi.",
      "Tasche applicate con rinforzi alle cuciture.",
      "Bottoni o zip robusti, non solo decorativi.",
    ],
    redFlags: [
      "Tessuto leggero che non tiene la forma",
      "Spalle strette se la porti sopra una felpa",
      "Cuciture che tirano sulla chiusura",
    ],
    care: "cotone-twill",
  }),

  from("cardigan", {
    slug: "gilet",
    name: "Gilet",
    tagline: "Maglia o stoffa senza maniche: si porta sopra una camicia.",
    axes: ["fit"],
    buyNote: "Autunno o saldi di gennaio.",
    fit: "Aderente al busto, lunghezza fino alla cintura.",
    specs: [
      ["Gauge", "12–14"],
      ["Bottoni", "Cuciti con gambo, asole rinforzate"],
    ],
    construction: ["Asole ricamate, non tagliate in sagoma", "Filo di rinforzo dietro i bottoni"],
    redFlags: ["Bordo davanti che si arriccia"],
    care: "merino",
  }),
  from("felpa", {
    slug: "pile",
    name: "Pile",
    tagline: "Caldo e leggero per il freddo asciutto: escursioni, bici, casa.",
    materials: {
      ideali: ["Poliestere riciclato (GRS) 200–300 g/m²", "Pile bifacciale con zip YKK"],
      accettabili: ["Pile sottile 100–150 g/m² come strato intermedio"],
      evita: ["Pile che fa pallini al primo lavaggio", "Tessuto statico e rumoroso"],
    },
    buyNote: "Ottobre; il rientro di agosto-settembre ha le promozioni migliori.",
    fit: "Regular o leggermente ampio sul busto, spalla morbida; lunghezza fino al fianco.",
    care: "pile",
    specs: [["Grammatura", "100–150 leggero · 200–300 medio · oltre 300 pesante"]],
    construction: ["Zip YKK con garage", "Orli rifiniti, senza pelucchi", "Tasche con zip"],
    redFlags: ["Pilling dopo un lavaggio", "Statico e rumoroso nelle recensioni"],
    seasons: COLD,
  }),

  from("pantaloni", {
    slug: "pantaloni-eleganti",
    name: "Pantaloni eleganti (da abito)",
    tagline: "Per l'ufficio e le occasioni: piega netta, caduta pulita.",
    buyNote: "Saldi di gennaio e luglio.",
    fit: "Vita alta o media, gamba dritta o leggermente conica; lunghezza che sfiora la scarpa.",
    materials: {
      ideali: ["Lana pettinata 70–100%", "Lana/poliestere 55/45", "Cotone/lana"],
      accettabili: ["Poliestere/viscosa/elastan di qualità"],
      evita: ["Poliestere lucido e statico", "Tessuto sotto 200 g/m²"],
    },
    specs: [
      ["Grammatura (GSM)", "200–300"],
      ["Pince", "Cucite e non incollate"],
    ],
    construction: [
      "Fodera a metà gamba (sul davanti)",
      "Fascia interna con antiscivolo",
      "Bottone profondo più gancio",
    ],
    redFlags: ["Pieghe già stirate nelle foto", "Fianchi troppo stretti per la pince"],
    care: "lana-sartoriale",
  }),
  from("chino", {
    slug: "cargo",
    name: "Pantaloni cargo",
    tagline: "Tasche laterali applicate: stile utility, pratici e resistenti.",
    buyNote: "Settembre e gennaio, come i chino.",
    fit: "Regular o relaxed; tasche laterali capienti, gamba che non stringe al polpaccio.",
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
    redFlags: ["Tessuto lucido", "Cuciture storte dal cavallo", "Tasche solo decorative"],
    care: "cotone-twill",
  }),

  from("guscio", {
    slug: "parka",
    name: "Parka",
    tagline: "Giubbotto lungo con cappuccio e imbottitura: nebbia e pioggia fredda.",
    seasons: COLD,
    buyNote: "Settembre-ottobre: quando serve davvero e c'è ancora la taglia.",
    fit: "Regular, sopra un maglione sottile; lunghezza alla coscia o al ginocchio.",
    materials: {
      ideali: ["Esterno in cotone/nylon o poliestere con membrana", "Imbottitura sintetica o piuma"],
      accettabili: ["Esterno idrorepellente (DWR) senza membrana"],
      evita: ["Esterno lucido e plasticoso", "Fodera in poliestere sottile"],
    },
    specs: [
      ["Colonna d'acqua", "≥5000 mm se dichiarato impermeabile"],
      ["Cappuccio", "Regolabile, con pelo rimovibile"],
    ],
    construction: [
      "Cappuccio regolabile con visiera",
      "Cerniera con patta antipioggia",
      "Cuciture nastrate o sigillate",
    ],
    redFlags: ["Nessun dato in mm", "Cuciture non sigillate", "Imbottitura che si ammassa"],
    care: "guscio",
  }),
  from("giubbotto", {
    slug: "bomber",
    name: "Bomber",
    tagline: "Giubbotto corto con polsi e fondo elastico: classico e versatile.",
    buyNote: "Primavera o settembre.",
    fit: "Regular, lunghezza alla vita, polsi e fondo elasticizzati.",
    materials: {
      ideali: ["Nylon o poliammide con fodera in cotone", "Pelle di agnello", "Lana/nylon"],
      accettabili: ["Poliestere tecnico"],
      evita: ["Poliestere lucido e statico", "Cerniera sottile"],
    },
    specs: [
      ["Fodera", "Cotone o sintetico traspirante"],
      ["Cerniera", "YKK"],
    ],
    construction: ["Polsini e fondo elasticizzati", "Tasche a filetto o con zip", "Cuciture dritte sulle spalle"],
    redFlags: ["Rumoroso e plasticoso", "Elastici molli già in foto"],
    care: "guscio",
  }),

  from("blazer", {
    slug: "giacca-pelle",
    name: "Giacca in pelle",
    tagline: "Biker, bomber o giacca dritta: il capo che invecchia meglio quando è vero.",
    seasons: MID,
    buyMonths: [1, 2, 10],
    buyNote: "Gennaio, febbraio e ottobre: saldi invernali o inizio stagione.",
    fit: "Aderente sulle spalle, lunghezza alla vita o poco sotto; deve chiudersi senza tirare.",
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

  from("chelsea", {
    slug: "stivaletto",
    name: "Stivaletto",
    tagline: "Caviglia coperta: pelle, suede o stile hiking per autunno e inverno.",
    buyNote: "Gennaio o ottobre.",
    fit: "Caviglia coperta, tallone fermo; scegli la forma che sta sotto il pantalone.",
    specs: [
      ["Tomaia", "Pelle pieno fiore o suede"],
      ["Suola", "Gomma con battistrada"],
    ],
    construction: ["Cuciture regolari sulla tomaia", "Suola ben incollata o cucita", "Lacci o zip robusti"],
    redFlags: ["Pelle plastificata", "Suola liscia", "Cuciture che scuciscono"],
    care: "pelle-liscia",
  }),
  from("chelsea", {
    slug: "scarpe-outdoor",
    name: "Scarponcini e scarpe da trekking",
    tagline: "Per camminare fuori città: suola scolpita, tomaia robusta.",
    buyNote: "Saldi o inizio stagione.",
    fit: "Un mezzo numero in più se porti calze spesse; tallone fermo in discesa.",
    materials: {
      ideali: ["Pelle pieno fiore o camoscio idrorepellente", "Suola Vibram o equivalente", "Membrana impermeabile"],
      accettabili: ["Tessuto tecnico rinforzato"],
      evita: ["Suola liscia", "Cuciture non rinforzate"],
    },
    specs: [["Suola", "Con tasselli, gomma antiscivolo"]],
    construction: [
      "Cuciture rinforzate e membrana ben sigillata.",
      "Suola scolpita cucita o incollata con cura.",
      "Protezione in gomma sulla punta.",
    ],
    redFlags: ["Membrana che si delamina", "Cuciture aperte sulle pieghe", "Suola che si stacca"],
    care: "suede",
  }),
  from("sandalo", {
    slug: "espadrillas",
    name: "Espadrillas",
    tagline: "Suola in corda e tela: la scarpa leggera dell'estate.",
    materials: {
      ideali: ["Tela di cotone o lino", "Suola in corda di juta con gomma sotto"],
      accettabili: ["Tela con suola in gomma"],
      evita: ["Suola di sola corda senza gomma (si consuma con la pioggia)"],
    },
    seasons: WARM,
    buyNote: "Maggio o saldi estivi.",
    fit: "Tela morbida che cede un po'; prendi la tua taglia abituale.",
    specs: [
      ["Suola", "Corda di juta con gomma sotto"],
      ["Tomaia", "Tela di cotone o lino"],
    ],
    construction: ["Cuciture e corda ben fissate alla suola", "Fodera interna che non sfrega"],
    redFlags: ["Suola di sola corda senza gomma", "Corda che si sfila dopo poche uscite"],
    care: "sandali",
  }),

  from("mocassino", {
    slug: "sabot",
    name: "Sabot e mules",
    tagline: "Scarpa aperta dietro, si infila senza mani: casa, estate, città.",
    seasons: ["primavera", "estate"],
    buyMonths: [4, 5, 6],
    buyNote: "Aprile-giugno: inizio stagione.",
    fit: "Scarpa aperta dietro: il piede non deve uscire né scivolare.",
    materials: {
      ideali: ["Pelle pieno fiore o camoscio con fodera in pelle", "Suola in gomma o cuoio con battistrada"],
      accettabili: ["Pelle spalmata"],
      evita: ["Fodera sintetica sul piede nudo", "Suola liscia"],
    },
    specs: [
      ["Tomaia", "Pelle pieno fiore o camoscio"],
      ["Suola", "Gomma o cuoio con battistrada"],
    ],
    construction: ["Bordi della suola puliti", "Cuciture regolari sulla tomaia", "Suola ben fissata"],
    redFlags: ["Pelle plastificata lucida", "Suola liscia", "Fodera sintetica sul piede nudo"],
    care: "pelle-liscia",
  }),

  from("borsa", {
    slug: "marsupio",
    name: "Marsupio",
    tagline: "Piccola borsa da portare a tracolla o in vita: telefono e chiavi, mani libere.",
    buyNote: "Saldi di gennaio o novembre.",
    fit: "Tracolla regolabile, volume compatto per telefono, chiavi e portafoglio.",
    specs: [
      ["Tessuto", "Nylon o tela cerata"],
      ["Zip", "YKK o metallo robusto"],
    ],
    construction: ["Cerniere e fibbie in metallo", "Cuciture rinforzate sugli attacchi della tracolla"],
    redFlags: ["Cuciture che cedono dove si attacca la tracolla", "Zip sottile"],
    care: "zaino",
  }),
  from("berretto", {
    slug: "cappellino",
    name: "Cappellino con visiera",
    tagline: "Baseball cap: sole e giornate casual.",
    seasons: WARM,
    buyMonths: [4, 5, 6],
    buyNote: "Aprile-giugno: inizio stagione.",
    fit: "Vestibilità regolare con chiusura posteriore regolabile; la visiera non deve premere.",
    materials: {
      ideali: ["100% cotone twill", "Nylon tecnico per lo sport"],
      accettabili: ["Misto cotone/poliestere"],
      evita: ["Visiera di cartone che si piega", "Banda interna ruvida"],
    },
    specs: [
      ["Tessuto", "Cotone twill 100%"],
      ["Chiusura", "Strap o fibbia regolabile"],
    ],
    construction: ["Visiera rinforzata che non si piega", "Cuciture piatte sulla calotta", "Banda interna assorbente"],
    redFlags: ["Visiera di cartone che si deforma", "Banda interna ruvida", "Cuciture storte in cima"],
    care: "cappellino",
  }),
  from("berretto", {
    slug: "cappello",
    name: "Cappello (basco, falda larga)",
    tagline: "Basco, cappello a falda o da pioggia: per ripararsi con stile.",
    buyNote: "Ottobre-novembre.",
    fit: "Calotta morbida o a falda: deve stare senza stringere e non volare via.",
    materials: {
      ideali: ["Lana feltrata o 100% lana", "Cotone cerato o tessuto idrorepellente per la pioggia"],
      accettabili: ["Paglia per l'estate"],
      evita: ["Feltro sintetico che si deforma"],
    },
    specs: [
      ["Materiale", "Lana feltro, cotone cerato o paglia"],
      ["Interno", "Fascia di comodo"],
    ],
    construction: ["Cuciture interne pulite", "Fascia interna morbida"],
    redFlags: ["Feltro sottile che si deforma", "Paglia che si sfilaccia"],
    care: "cappello",
  }),
  from("sciarpa", {
    slug: "cravatta",
    name: "Cravatta",
    tagline: "Se la usi: in seta o lana, con tessitura vera e interno pulito.",
    seasons: ALL,
    buyMonths: [1, 11],
    buyNote: "Gennaio e novembre: saldi e stagione.",
    fit: "Larghezza 6–8 cm la classica, 5 cm la slim; lunghezza 145–150 cm.",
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
    buyNote: "Ottobre-novembre.",
    fit: "Quadrato 50–70 cm o rettangolo leggero: si annoda al collo o si porta in testa.",
    materials: {
      ideali: ["100% seta", "Cotone o lino leggero"],
      accettabili: ["Viscosa"],
      evita: ["Poliestere lucido che scivola"],
    },
    specs: [["Misura", "50–70 cm di lato la bandana; 90–100 cm il foulard"]],
    construction: ["Bordi rifiniti a mano o a macchina", "Stampa ben allineata su tutti i lati"],
    redFlags: ["Bordi che si sfilano", "Seta lucida e sottile che scivola"],
    care: "seta",
  }),
  from("sciarpa", {
    slug: "scaldacollo",
    name: "Scaldacollo e passamontagna",
    tagline: "Un anello di tessuto che ripara collo e viso dal freddo.",
    buyNote: "Ottobre-novembre.",
    fit: "Circonferenza che passa dalla testa senza stringere, aderente al collo.",
    materials: {
      ideali: ["Pile morbido o merino", "Lana/poliammide"],
      accettabili: ["Acrilico con fodera in pile"],
      evita: ["Acrilico ruvido sul viso"],
    },
    specs: [["Misura", "Un anello morbido, 25–30 cm di altezza"]],
    construction: ["Cuciture piatte o maglia senza cuciture", "Bordo elastico che non segna"],
    redFlags: ["Elastico che stringe", "Acrilico ruvido sul viso"],
    care: "merino",
  }),
  from("zaino", {
    slug: "borsa-viaggio",
    name: "Borsa da viaggio e valigia",
    tagline: "Borsone, weekender o valigia: per partire con tutto.",
    buyNote: "Agosto-settembre o saldi.",
    fit: "Capienza 40–50 L per un weekend; con trolley o spallacci se la porti a mano.",
    materials: {
      ideali: ["Nylon balistico o poliestere 600D+ con zip YKK", "Policarbonato per i trolley"],
      accettabili: ["Tela cerata"],
      evita: ["Ruote in plastica sottile", "Cerniere senza marchio"],
    },
    specs: [
      ["Capacità", "40–50 L"],
      ["Tessuto", "Nylon balistico o poliestere 600D+"],
      ["Zip", "YKK"],
    ],
    construction: [
      "Doppie cuciture e bar-tack ai punti di tensione",
      "Spallacci o maniglia rinforzati",
      "Cerniere robuste",
    ],
    redFlags: ["Cuciture lasche sugli attacchi", "Zip sottile", "Ruote in plastica sottile"],
    care: "zaino",
  }),
  from("portafogli", {
    slug: "portacarte",
    name: "Portacarte e portachiavi",
    tagline: "Piccola pelletteria: il minimo che ti serve in tasca.",
    buyNote: "Black Friday o prima di Natale.",
    fit: "4–6 carte, tasca per il badge o il biglietto.",
    specs: [
      ["Cuciture", "6–7 punti per centimetro"],
      ["Bordi", "Bruniti e vetrosi"],
    ],
    construction: ["Pieno fiore che si increspa e torna liscio quando lo pieghi", "Cuciture tese e regolari"],
    redFlags: ["Odore di plastica", "Bordi grezzi"],
    care: "pelle-accessori",
  }),
];
