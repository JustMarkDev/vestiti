import type { CareKey } from "../types.ts";

export type CareSymbols = {
  wash: "mano" | 30 | 40 | 60 | "no";
  bleach: "no" | "ossigeno";
  dry: "stendi" | "piano" | "bassa" | "no";
  iron: "no" | 1 | 2 | 3;
  dryclean: "si" | "no" | "delicato";
};

export type CareProfile = {
  title: string;
  symbols: CareSymbols;
  steps: string[];
  avoid: string[];
  frequency: string;
};

const p = (title: string, symbols: CareSymbols, frequency: string, steps: string[], avoid: string[]): CareProfile => ({
  title,
  symbols,
  frequency,
  steps,
  avoid,
});

// Regola generale: l'etichetta del capo vince sempre su queste indicazioni.
export const CARE: Record<CareKey, CareProfile> = {
  "jersey-cotone": p(
    "Cotone jersey (T-shirt, henley, pigiama)",
    { wash: 40, bleach: "no", dry: "bassa", iron: 2, dryclean: "no" },
    "Dopo ogni uso (a contatto con la pelle)",
    [
      "30–40 °C, sul rovescio, colori separati (i bianchi con i bianchi).",
      "Detersivo normale, poco: i residui irrigidiscono il collo.",
      "Il cotone si ritira del 3–5% in lunghezza al primo lavaggio: asciuga all'aria o in asciugatrice a bassa temperatura e non misurare la taglia prima.",
      "Stira sul rovescio a temperatura media, se serve.",
    ],
    [
      "Candeggina sui colorati",
      "Asciugatrice ad alta temperatura (accorcia e fa torcere le cuciture)",
      "Appenderle per le spalle da bagnate (segni sulle spalle)",
    ],
  ),
  "camicia-cotone": p(
    "Camicia di cotone (Oxford, popeline)",
    { wash: 40, bleach: "no", dry: "stendi", iron: 3, dryclean: "no" },
    "Ogni 1–2 usi",
    [
      "40 °C ciclo delicato, bottoni chiusi, colletto steccato prima di lavare.",
      "Centrifuga bassa e subito fuori dalla lavatrice.",
      "Stendi su gruccia ancora umida, spalle in asse: si stira molto più facilmente.",
      "Stira umida a temperatura alta (cotone) con vapore, prima il colletto e i polsini.",
    ],
    [
      "Asciugatrice (fa stropicciare e ritira)",
      "Lasciarla ammucchiata nel cesto bagnata",
      "Ammorbidente: ammorbidisce ma rovina la mano del tessuto",
    ],
  ),
  lino: p(
    "Lino (camicie, pantaloni)",
    { wash: 40, bleach: "no", dry: "stendi", iron: 3, dryclean: "no" },
    "Ogni 2–3 usi",
    [
      "30–40 °C ciclo delicato, da solo o con tessuti simili.",
      "Il lino migliora con i lavaggi: diventa più morbido, non si rovina.",
      "Stendi senza strizzare; stira da umido a temperatura alta, oppure accetta la stropicciatura (è parte del carattere).",
    ],
    ["Asciugatrice (indurisce e crea pieghe fisse)", "Candeggina clorata", "Stirare a secco su colori scuri (lucido)"],
  ),
  flanella: p(
    "Flanella di cotone (overshirt, camicie pesanti)",
    { wash: 40, bleach: "no", dry: "piano", iron: 2, dryclean: "no" },
    "Ogni 3–4 usi",
    [
      "30–40 °C ciclo delicato, sul rovescio per ridurre il pilling.",
      "Prima lavata da sola: i quadri scuri possono stingere.",
      "Asciuga in piano o appesa; stira a temperatura media senza schiacciare la garzatura.",
    ],
    ["Centrifuga alta (feltra la garzatura)", "Asciugatrice calda", "Ammorbidente (toglie calore e traspirazione)"],
  ),
  denim: p(
    "Denim (jeans, giacca, camicia)",
    { wash: 30, bleach: "no", dry: "stendi", iron: 3, dryclean: "no" },
    "Poco: ogni 8–10 usi o quando serve",
    [
      "Rovescio, 30 °C, detersivo per scuri o delicato, ciclo breve.",
      "Le prime 2–3 volte lavali da soli: i denim scuri e neri stingono.",
      "Stendi all'aria, lontano dal sole diretto (sbiadisce).",
      "Meno lavi, più il colore dura: tra un lavaggio e l'altro areali e spazzola le macchie asciutte.",
    ],
    ["Asciugatrice (ritira e fa perdere la forma)", "Candeggina e ammorbidente", "Lavare con capi chiari"],
  ),
  "cotone-twill": p(
    "Cotone twill (chino, bermuda)",
    { wash: 40, bleach: "no", dry: "stendi", iron: 3, dryclean: "no" },
    "Ogni 3–4 usi",
    [
      "40 °C ciclo normale, sul rovescio.",
      "Stendi appesi per la cintura o con la piega allineata: stirare dopo è minimo.",
      "Stira a temperatura alta con vapore, piega al centro della gamba.",
      "Chiedi l'orlo gratuito in negozio dove previsto: dopo il primo lavaggio sistema la lunghezza.",
    ],
    ["Asciugatrice calda (ritiro in lunghezza)", "Tasche piene in lavatrice (segni)"],
  ),
  "maglia-cotone": p(
    "Maglia di cotone",
    { wash: 30, bleach: "no", dry: "piano", iron: 1, dryclean: "no" },
    "Ogni 2–3 usi",
    [
      "30 °C ciclo delicato, sul rovescio, in retina.",
      "Asciuga in piano sopra un asciugamano: appesa si allunga.",
      "Stiro a temperatura bassa e con panno, o solo vapore a distanza.",
    ],
    ["Appenderla bagnata", "Asciugatrice (si infeltrisce e si accorcia)"],
  ),
  merino: p(
    "Lana merino (maglioni, calze, sciarpe, berretto)",
    { wash: 30, bleach: "no", dry: "piano", iron: 1, dryclean: "no" },
    "Ogni 4–6 usi: la lana non trattiene gli odori",
    [
      "Ciclo lana o a mano, 30 °C, sul rovescio e in retina; detersivo specifico per lana.",
      "Centrifuga al minimo, poi asciuga in piano su un asciugamano, rimodellando.",
      "Prima di riporre: areare mezza giornata. Piega, non appendere (si deforma).",
      "Il pilling nelle prime 3–4 uscite è normale: toglilo con un pettine per maglieria o un rasoio per tessuti, senza premere.",
    ],
    [
      "Ammorbidente (impasta le scaglie e toglie elasticità)",
      "Asciugatrice",
      "Acqua calda e sbalzi di temperatura (infeltrisce)",
      "Appenderlo bagnato",
    ],
  ),
  cashmere: p(
    "Cashmere",
    { wash: "mano", bleach: "no", dry: "piano", iron: 1, dryclean: "delicato" },
    "Raramente: ogni 5–8 usi, lascia riposare 24 ore tra un uso e l'altro",
    [
      "A mano in acqua fredda o tiepida (max 30 °C) con shampoo o detersivo per lana.",
      "Non strizzare: premi tra due asciugamani, poi asciuga in piano all'ombra.",
      "Il pilling iniziale è normale (fibre corte): rimuovilo con un pettine in cashmere, senza strappare.",
      "Conserva piegato con cedro o lavanda; protezione dalle tarme.",
    ],
    ["Ammorbidente", "Strizzare o torcere", "Asciugatrice, termosifone, sole diretto"],
  ),
  felpa: p(
    "Felpa e hoodie",
    { wash: 40, bleach: "no", dry: "bassa", iron: 1, dryclean: "no" },
    "Ogni 3–5 usi",
    [
      "30–40 °C sul rovescio, cerniere chiuse, cordini fuori dalla lavatrice o legati.",
      "Il loopback (interno a spugna) resiste meglio al pilling della garzatura.",
      "Asciugatrice a bassa temperatura se necessario; non stirare le stampe.",
    ],
    [
      "Ammorbidente (riduce l'assorbenza e fa pilling)",
      "Lavare con jeans o velcro (pelucchi)",
      "Centrifuga forte con cappuccio girato",
    ],
  ),
  piumino: p(
    "Piumino (piuma vera)",
    { wash: 30, bleach: "no", dry: "bassa", iron: "no", dryclean: "no" },
    "Una volta l'anno, a fine stagione, o quando è sporco",
    [
      "Controlla l'etichetta. In genere 30 °C ciclo delicato con detersivo specifico per piumini (o neutro), due risciacqui.",
      "Asciuga in asciugatrice a bassa temperatura con 2–3 palline da tennis, anche per ore: deve asciugare in profondità o la piuma prende muffa e odore.",
      "Scuoti e rimodella ogni 30 minuti per rompere i grumi.",
      "Se è solo sporco in superficie, pulisci con spugna e sapone neutro.",
    ],
    [
      "Ammorbidente (impasta la piuma)",
      "Lavasecco: i solventi tolgono i grassi naturali della piuma",
      "Riporlo non perfettamente asciutto",
      "Tenerlo compresso a lungo in estate",
    ],
  ),
  guscio: p(
    "Guscio impermeabile (membrana + DWR)",
    { wash: 30, bleach: "no", dry: "bassa", iron: "no", dryclean: "no" },
    "Quando è sporco (lo sporco riduce la traspirabilità)",
    [
      "30–40 °C con detersivo per capi tecnici, cerniere chiuse, un risciacquo in più.",
      "Dopo il lavaggio, asciugatrice a bassa temperatura per circa 20 minuti: il calore riattiva l'idrorepellenza (DWR). Se l'etichetta lo vieta, usa un ferro tiepido con un panno in mezzo.",
      "Quando l'acqua non perla più, passa uno spray o un prodotto da lavaggio per rinnovare il DWR (dopo 1–2 stagioni d'uso intenso).",
      "Dal 2026 molti capi hanno un DWR senza PFAS: funziona, ma dura meno e va rinnovato più spesso.",
    ],
    ["Ammorbidente e candeggina (bloccano la membrana)", "Asciugatrice ad alta temperatura", "Lavasecco"],
  ),
  trench: p(
    "Trench e giacche in gabardine",
    { wash: 30, bleach: "no", dry: "stendi", iron: 2, dryclean: "si" },
    "1–2 volte a stagione o quando serve",
    [
      "Segui l'etichetta: molti trench economici in cotone/poliestere si lavano a 30 °C delicato, altri solo a secco.",
      "Spazzola dopo l'uso, appendi su gruccia larga e lascia asciugare naturalmente se bagnato.",
      "Stira con panno protettivo; il vapore ravviva i risvolti.",
      "Ripassa lo spray idrorepellente a inizio stagione.",
    ],
    ["Asciugatrice", "Gruccia stretta (segni sulle spalle)", "Stiro diretto su cuciture e bottoni"],
  ),
  "lana-sartoriale": p(
    "Lana sartoriale (cappotto, blazer, pantaloni di lana)",
    { wash: "no", bleach: "no", dry: "stendi", iron: 2, dryclean: "si" },
    "Lavasecco 1–2 volte a stagione al massimo; il resto è manutenzione",
    [
      "Spazzola a setole naturali dopo l'uso: toglie polvere che a lungo andare consuma la fibra.",
      "Appendi su gruccia larga (cappotti/giacche) o a pinza (pantaloni), lascia riposare 24 ore tra un uso e l'altro.",
      "Vapore per le pieghe; stiro con panno umido e senza schiacciare.",
      "A fine stagione: lavasecco, poi conserva in un portabiti traspirante (non plastica) con cedro.",
    ],
    [
      "Lavatrice (salvo etichetta esplicita)",
      "Plastica per la conservazione",
      "Lavasecco troppo frequente (affatica la tela interna)",
    ],
  ),
  "pelle-liscia": p(
    "Scarpe in pelle liscia (mocassini, derby, chelsea)",
    { wash: "no", bleach: "no", dry: "piano", iron: "no", dryclean: "no" },
    "Spazzola ad ogni uso, crema ogni ~2 mesi",
    [
      "Appena le togli: tendiscarpe in legno (assorbe l'umidità e tiene la forma).",
      "Ruota almeno due paia: ogni paio deve riposare 24–48 ore.",
      "Spazzola a setole naturali, poi crema neutra ogni ~2 mesi; lucido solo per rifinire.",
      "Se si bagnano: carta assorbente dentro, asciugatura a temperatura ambiente, poi crema.",
      "Porta dal calzolaio per suola e tacco prima che il danno arrivi al sottopiede.",
    ],
    [
      "Termosifone e phon (screpola la pelle)",
      "Scarpe bagnate in sacchetto chiuso",
      "Lucido a cera su pelle mai nutrita",
    ],
  ),
  suede: p(
    "Scarpe in suede/camoscio",
    { wash: "no", bleach: "no", dry: "piano", iron: "no", dryclean: "no" },
    "Spazzola dopo ogni uso, spray protettivo a inizio stagione",
    [
      "Spazzola con setole di gomma o crêpe, sempre nel verso del pelo.",
      "Spray impermeabilizzante specifico per suede prima della prima uscita e ogni stagione.",
      "Macchia asciutta: gomma per suede; macchia di acqua: bagna uniformemente e lascia asciugare, poi spazzola.",
      "Tendiscarpe in legno, riposo di 48 ore.",
    ],
    ["Pioggia, neve e sale in strada", "Creme e lucidi (macchiano e induriscono)", "Strofinare forte"],
  ),
  "sneaker-pelle": p(
    "Sneaker in pelle",
    { wash: "no", bleach: "no", dry: "piano", iron: "no", dryclean: "no" },
    "Pulizia leggera ogni settimana",
    [
      "Panno umido con sapone neutro sulla tomaia; spazzolino per suola e cuciture.",
      "Lacci a parte in lavatrice dentro una retina.",
      "Carta dentro nei giorni umidi, asciugatura a temperatura ambiente.",
      "Crema neutra sulla pelle ogni 2–3 mesi.",
    ],
    ["Lavatrice (colle e struttura)", "Candeggina sulle suole (ingiallisce)", "Sole diretto o termosifone"],
  ),
  running: p(
    "Scarpe da running",
    { wash: "no", bleach: "no", dry: "piano", iron: "no", dryclean: "no" },
    "Dopo ogni uscita sporca",
    [
      "Spazzola il fango asciutto, poi spugna e acqua tiepida con poco sapone.",
      "Asciuga all'aria e a temperatura ambiente, con carta dentro.",
      "Alterna due paia: la schiuma EVA ha bisogno di ore per riprendere forma.",
      "Sostituiscile quando la schiuma è schiacciata (indicativamente 500–800 km per EVA).",
    ],
    ["Lavatrice e asciugatrice (sciolgono le colle)", "Termosifone", "Lasciarle chiuse nello zaino bagnate"],
  ),
  sandali: p(
    "Sandali, ciabatte e scarpe estive",
    { wash: 30, bleach: "no", dry: "piano", iron: "no", dryclean: "no" },
    "Quando servono",
    [
      "Pelle: panno umido e crema neutra a fine stagione. Gomma/EVA: acqua e sapone.",
      "Riponi lontano da fonti di calore; i sandali in pelle vanno tenuti con carta dentro.",
    ],
    ["Sole diretto per ore in auto", "Sapone aggressivo sulla pelle"],
  ),
  calze: p(
    "Calze e intimo",
    { wash: 40, bleach: "no", dry: "bassa", iron: "no", dryclean: "no" },
    "Dopo ogni uso",
    [
      "40 °C in retina (calze) per non perderle e per evitare fili tirati; merino a 30 °C.",
      "Sul rovescio, senza ammorbidente: ammorbidisce ma rovina l'elastan.",
      "Asciuga all'aria o in asciugatrice a bassa temperatura (l'elastan non ama il calore).",
    ],
    ["Ammorbidente", "Alte temperature in asciugatrice", "Candeggina"],
  ),
  "pelle-accessori": p(
    "Accessori in pelle (cinture, portafogli, borse, guanti)",
    { wash: "no", bleach: "no", dry: "piano", iron: "no", dryclean: "no" },
    "Crema due volte l'anno",
    [
      "Panno morbido asciutto per la polvere; crema neutra per pelle due volte l'anno.",
      "Se si bagnano: asciuga con un panno, lascia riposare a temperatura ambiente, poi crema.",
      "La pelle pieno fiore si ammorbidisce e prende patina: è normale e desiderabile.",
    ],
    [
      "Sole diretto e fonti di calore",
      "Sovraccaricare il portafogli (deforma e allenta le cuciture)",
      "Prodotti per mobili o oli da cucina",
    ],
  ),
  zaino: p(
    "Zaino e borse in nylon",
    { wash: "mano", bleach: "no", dry: "stendi", iron: "no", dryclean: "no" },
    "Quando serve",
    [
      "Svuota, scuoti, passa un panno umido; sporco ostinato: spugna con sapone neutro in acqua tiepida.",
      "Lascia asciugare aperto all'ombra.",
      "Zip che si inceppano: spazzolino e un po' di cera o grafite.",
    ],
    ["Lavatrice (rivestimenti e schienale)", "Asciugatrice e sole forte"],
  ),
  occhiali: p(
    "Occhiali da sole",
    { wash: "mano", bleach: "no", dry: "stendi", iron: "no", dryclean: "no" },
    "Pulizia a ogni uso",
    [
      "Acqua tiepida e sapone neutro, asciuga con panno in microfibra.",
      "Custodia rigida quando non li usi; mai appoggiati con le lenti sul piano.",
    ],
    [
      "Carta, maglietta o carta da cucina (graffiano)",
      "Lasciarli nell'auto al sole",
      "Detergenti con alcol sui trattamenti delle lenti",
    ],
  ),
  metalli: p(
    "Gioielli e orologio",
    { wash: "mano", bleach: "no", dry: "stendi", iron: "no", dryclean: "no" },
    "Pulizia mensile",
    [
      "Acciaio 316L: acqua e sapone neutro, asciuga. Argento 925: panno apposito contro l'ossidazione.",
      "Placcato: toglilo per doccia, sport e profumi; lo strato si consuma prima.",
      "Orologio: controlla la resistenza all'acqua (30 m = solo schizzi); la corona avvitata aiuta.",
    ],
    ["Cloro e acqua di mare sul placcato", "Profumi e creme a contatto"],
  ),
  ombrello: p(
    "Ombrello",
    { wash: "mano", bleach: "no", dry: "stendi", iron: "no", dryclean: "no" },
    "Dopo ogni uso bagnato",
    [
      "Aprilo a metà per asciugare lontano dal calore; riponi solo quando è asciutto.",
      "Sciacqua ogni tanto con acqua dolce e panno: il sale e lo smog rovinano la tela.",
    ],
    ["Chiuderlo e riporlo bagnato (ruggine, odori)", "Aprirlo al vento forte (rompe le stecche)"],
  ),
  costume: p(
    "Costume e bermuda da mare",
    { wash: 30, bleach: "no", dry: "stendi", iron: "no", dryclean: "no" },
    "Sciacqua dopo ogni bagno",
    [
      "Sciacqua subito in acqua dolce: cloro e sale consumano l'elastan.",
      "30 °C ciclo delicato o a mano, senza ammorbidente; asciuga all'ombra.",
    ],
    ["Asciugatrice", "Sole diretto prolungato da bagnato", "Ammorbidente"],
  ),
  "guanti-pelle": p(
    "Guanti",
    { wash: "no", bleach: "no", dry: "piano", iron: "no", dryclean: "delicato" },
    "Una volta a stagione",
    [
      "Pelle: crema neutra e panno morbido; se bagnati lasciali asciugare a temperatura ambiente, mai su termosifone.",
      "Lana/pile: segui il profilo lana (30 °C delicato, asciuga in piano).",
    ],
    ["Termosifone e phon", "Strizzare i guanti di pelle"],
  ),
};
