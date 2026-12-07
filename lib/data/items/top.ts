import type { Item } from "../../types.ts";
import { C } from "../palette.ts";
import { ALL, COLD, MID, WARM, item } from "./_h.ts";

export const TOP: Item[] = [
  item({
    slug: "tshirt",
    axes: ["fit", "sleeve", "neck"],
    preferred: {"fit": "slim", "sleeve": "corta", "neck": "girocollo"},
    name: "T-shirt",
    group: "top", tier: "core", qty: 4,
    tagline: "Il pezzo che userai di più: da sola, sotto camicia o sotto un maglione.",
    colors: [C.bianco, C.nero, C.navy, C.oliva, C.melange, C.ecru],
    colorPlan: "2 bianche, 1 nera, 1 navy o oliva",
    seasons: ALL, buyMonths: [1, 7, 9],
    buyNote: "Fai scorta nei saldi di gennaio e luglio; a settembre ricompri le bianche che si sono ingiallite.",
    fit: "Dal selettore: slim aderisce, regular cade dritta, relaxed, boxy e oversize sono più ampie. Controlla che la spalla cada sulla spalla, la manica arrivi a metà bicipite e la lunghezza copra la cintura.",
    materials: {
      ideali: ["100% cotone pettinato ring-spun", "Cotone Supima/Pima (fibra più lunga, meno pilling)"],
      accettabili: ["95–98% cotone + 2–5% elastan (tiene la forma attillata, ma con gli anni cede)", "Misto cotone/Modal Lenzing (più drappeggio, meno corpo)"],
      evita: ["«Premium cotton» senza altri dati (di solito cardato open-end)", "Poliestere oltre il 30% (odori, effetto plastica)", "100% viscosa (si allunga)"],
    },
    specs: [
      ["Grammatura (GSM)", "155–185 quotidiana · 180–220 premium · 220–260 pesante"],
      ["Filato", "Ne 30/1–40/1 pettinato ring-spun"],
      ["Restringimento", "3–5% in lunghezza al primo lavaggio"]],
    construction: [
      "Cucitura laterale (side-seamed): tiene la forma. Il tubolare tende a torcere.",
      "Collo a coste con doppia riga di cucitura, non una sola.",
      "Fettuccia parasudore sulla spalla (taping) e coverstitch doppia parallela a orlo e maniche.",
      "Ingrandisci le foto al 200% e confronta destra e sinistra."],
    redFlags: ["Trasparenza controluce su bianco", "Orlo ondulato = tessuto troppo sottile", "Recensioni con «collo sformato» dopo un lavaggio", "Lucido plasticoso nelle foto"],
    care: "jersey-cotone",
    pairs: ["chino", "jeans", "pantaloni", "camicia"],
    alt: ["henley"],
  }),
  
  item({
    slug: "henley",
    axes: ["fit", "sleeve"],
    name: "Serafino (Henley)",
    group: "top", tier: "catalogo", qty: 1,
    tagline: "Alternativa alla T-shirt con più carattere, senza il colletto della polo.",
    colors: [C.ecru, C.navy, C.oliva, C.melange],
    seasons: [...MID, "inverno"], buyMonths: [1, 9],
    buyNote: "Compralo se ti piace il look: non è un pezzo base.",
    fit: "Vestibilità regular-slim, due o tre bottoni aperti; deve restare piatto sul petto.",
    materials: {
      ideali: ["100% cotone pettinato, jersey o waffle", "Cotone fiammato per un look più morbido"],
      accettabili: ["Cotone con 2% elastan"],
      evita: ["Poliestere superiore al 20%", "Bottoni di plastica sottili che si staccano"],
    },
    specs: [["Grammatura (GSM)", "180–240 (il waffle è più pesante)"], ["Placca", "Rinforzata con tela, bottoni cuciti con gambo"]],
    construction: ["Placca ben rifinita, senza rughe", "Bottoni cuciti a incrocio con gambo", "Cucitura laterale"],
    redFlags: ["Placca che ondeggia", "Collo che si apre già nelle foto del prodotto"],
    care: "jersey-cotone",
    pairs: ["chino", "jeans"], alt: ["tshirt"],
  }),
  item({
    slug: "camicia",
    axes: ["fit", "sleeve"],
    preferred: {"fit": "regular", "sleeve": "lunga"},
    name: "Camicia",
    group: "top", tier: "core", qty: 2,
    tagline: "La camicia tutto-fare: ufficio, serate, sopra una T-shirt aperta.",
    colors: [C.bianco, C.azzurro, C.ecru],
    colorPlan: "1 bianca + 1 azzurra",
    seasons: ["primavera", "autunno", "inverno"], buyMonths: [10, 1, 7],
    buyNote: "Ottobre per la scelta, gennaio e luglio per la seconda.",
    fit: "Dal selettore: slim è aderente, regular lascia spazio, oversize è molto ampia. Spalla sulla spalla; la lunghezza deve coprire il cavallo se la porti fuori.",
    materials: {
      ideali: ["100% cotone Oxford (trama a cestino, doppio filo)", "Cotone Giza o Supima in misto"],
      accettabili: ["Cotone + 1–3% elastan per il comfort", "Cotone/lino (≥55% lino) per l'estate"],
      evita: ["Cotone + poliestere sopra il 20% (non traspira)", "Finitura «non-iron» (resina: meno traspirante)", "Poliestere lucido nelle foto"],
    },
    specs: [
      ["Grammatura (GSM)", "115–140 per popeline e Oxford"],
      ["Punti per cm", "7–9 (meno = cucitura più grossolana)"],
      ["Filato", "Ne 60/2 e oltre = camicia di lusso (non a questo prezzo)"]],
    construction: [
      "Cucitura interna liscia (cucitura inglese) dà un tocco da sartoria; l'overlock è più comune nei capi economici.",
      "Bottoni: madreperla (freddi, iridescenza diversa uno dall'altro) o plastica cucita con gambo.",
      "Asole dense, con travetti ai lati; carré sdoppiato; righe che proseguono su tasca e spalla."],
    redFlags: ["Righe disallineate fra manica e corpo", "Colletto che si arriccia nelle foto dei clienti", "Fili tirati sulle asole"],
    care: "camicia-cotone",
    pairs: ["chino", "jeans", "maglione", "blazer"],
    alt: [],
  }),
  
  
  
  
  item({
    slug: "polo",
    axes: ["fit", "sleeve"],
    name: "Polo",
    group: "top", tier: "utile", qty: 1,
    tagline: "Il classico con colletto: in piqué di cotone o in maglia, a maniche corte o lunghe.",
    colors: [C.navy, C.bianco, C.nero],
    seasons: WARM, buyMonths: [5, 6],
    buyNote: "—",
    fit: "—",
    materials: { ideali: ["100% cotone piqué 200–220 GSM"], accettabili: ["Cotone/elastan"], evita: ["Poliestere piqué"] },
    specs: [["Grammatura (GSM)", "200–220"]],
    construction: ["Colletto con tela interna", "Placca con asola rifinita"],
    redFlags: ["Colletto che si arriccia"],
    care: "jersey-cotone",
    pairs: [], alt: ["henley", "tshirt"],
  })];
