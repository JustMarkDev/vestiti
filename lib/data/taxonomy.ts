import type { GroupKey } from "../types.ts";

// Sottocategorie per navigare il catalogo, ricavate dalle mappe delle categorie uomo di Uniqlo e Zara.
export const SUBCATEGORIES: Record<GroupKey, { key: string; name: string; items: string[] }[]> = {
  top: [
    { key: "tshirt", name: "T-shirt e canotte", items: ["tshirt", "canotta", "henley"] },
    { key: "polo", name: "Polo", items: ["polo"] },
    { key: "camicie", name: "Camicie", items: ["camicia", "overshirt"] },
  ],
  maglieria: [
    { key: "maglioni", name: "Maglioni e gilet", items: ["maglione", "cardigan", "gilet"] },
    { key: "felpe", name: "Felpe e pile", items: ["felpa", "pile"] },
  ],
  bottom: [
    { key: "jeans", name: "Jeans", items: ["jeans"] },
    { key: "pantaloni", name: "Pantaloni", items: ["pantaloni", "chino", "cargo", "jogger", "pantaloni-eleganti"] },
    { key: "corti", name: "Pantaloncini e mare", items: ["bermuda", "costume"] },
  ],
  capispalla: [
    { key: "piumini", name: "Piumini e imbottiti", items: ["piumino", "parka"] },
    { key: "giubbotti", name: "Giubbotti", items: ["giubbotto", "bomber", "guscio", "giacca-denim", "giacca-pelle"] },
    { key: "cappotti", name: "Cappotti e trench", items: ["cappotto", "trench"] },
    { key: "giacche", name: "Giacche", items: ["blazer"] },
  ],
  scarpe: [
    { key: "sneaker", name: "Sneaker e running", items: ["sneaker", "running"] },
    { key: "classiche", name: "Classiche", items: ["mocassino", "derby", "sabot"] },
    {
      key: "stivaletti",
      name: "Stivaletti e outdoor",
      items: ["chelsea", "desert-boot", "stivaletto", "scarpe-outdoor"],
    },
    { key: "estive", name: "Estive", items: ["sandalo", "espadrillas", "ciabatte"] },
  ],
  accessori: [
    { key: "borse", name: "Borse e zaini", items: ["zaino", "borsa", "marsupio", "borsa-viaggio"] },
    {
      key: "piccola",
      name: "Cinture e piccola pelletteria",
      items: ["cintura", "portafogli", "portacarte", "cravatta"],
    },
    {
      key: "freddo",
      name: "Sciarpe, cappelli, guanti",
      items: ["sciarpa", "scaldacollo", "foulard", "berretto", "cappellino", "cappello", "guanti"],
    },
    { key: "altro", name: "Occhiali e altro", items: ["occhiali", "ombrello", "gioielli"] },
  ],
  intimo: [
    { key: "intimo", name: "Intimo e calze", items: ["mutande", "calze"] },
    { key: "termico", name: "Termico", items: ["termico"] },
    { key: "casa", name: "Casa", items: ["pigiama"] },
  ],
};

export const subOf = (slug: string): string | undefined => {
  for (const subs of Object.values(SUBCATEGORIES)) for (const s of subs) if (s.items.includes(slug)) return s.key;
};
