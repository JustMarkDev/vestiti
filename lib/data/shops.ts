import type { ShopKey } from "../types.ts";

/** Una condizione di acquisto confermata, con dove l'ho letta. «ufficiale» = pagina del negozio, «indipendente» = giornale o guida. */
export type Fact = { text: string; source: { label: string; url: string; kind: "ufficiale" | "indipendente" } };

export type Shop = {
  key: ShopKey;
  /** indirizzo di ricerca del sito: si aggiunge la ricerca (es. «trench uomo») */
  search: string;
  name: string;
  url: string;
  /** ha anche negozi fisici (online resta il canale principale) */
  fisico: boolean;
  facts: Fact[];
};

// Solo condizioni confermate (lette sulla pagina ufficiale o riportate da almeno una fonte indipendente). Dove un dato non
// è stato confermato non c'è: si controlla sul sito del negozio prima di ordinare. Letto il 7 novembre 2026.
export const SHOPS: Record<ShopKey, Shop> = {
  uniqlo: {
    key: "uniqlo",
    search: "https://www.uniqlo.com/it/it/search?q=",
    name: "Uniqlo",
    url: "https://www.uniqlo.com/it/it/",
    fisico: true,
    facts: [
      {
        text: "Spedizione 5,95 €, gratuita oltre 70 € o ritirando in negozio.",
        source: {
          label: "Focus Offerte, agosto 2026",
          url: "https://www.focus.it/focus-offerte/codice-sconto-uniqlo-come-risparmiare-sui-tuoi-capi-ad-agosto-2026",
          kind: "indipendente",
        },
      },
      {
        text: "Un ordine online si può cambiare in negozio entro 30 giorni, ma il rimborso non si fa in negozio: si cambia soltanto.",
        source: {
          label: "FAQ ufficiale Uniqlo Italia",
          url: "https://faq-it.uniqlo.com/articles/en_US/FAQ/Can-I-return-my-online-order-in-store-IT",
          kind: "ufficiale",
        },
      },
      {
        text: "Per il reso per posta viene trattenuta una commissione di 2,95 € dal rimborso.",
        source: {
          label: "FAQ ufficiale Uniqlo Italia",
          url: "https://faq-it.uniqlo.com/articles/en_US/FAQ/What-is-your-online-returns-policy-IT",
          kind: "ufficiale",
        },
      },
    ],
  },
  zara: {
    key: "zara",
    search: "https://www.zara.com/it/it/search?searchTerm=",
    name: "Zara",
    url: "https://www.zara.com/it/it/",
    fisico: true,
    facts: [
      {
        text: "Il reso si fa gratuitamente in qualsiasi negozio Zara che abbia lo stesso reparto in cui hai comprato.",
        source: {
          label: "Zara Italia, come restituire",
          url: "https://www.zara.com/it/en/help-center/HowToReturn",
          kind: "ufficiale",
        },
      },
      {
        text: "Tempo per il reso: 30 giorni dalla spedizione dell'ordine.",
        source: { label: "Money.it", url: "https://www.money.it/Come-fare-reso-Zara", kind: "indipendente" },
      },
    ],
  },
  decathlon: {
    key: "decathlon",
    search: "https://www.decathlon.it/search?Ntt=",
    name: "Decathlon",
    url: "https://www.decathlon.it/",
    fisico: true,
    facts: [
      {
        text: "Reso entro 365 giorni se l'acquisto è registrato sul tuo account (online, oppure in negozio con la carta in cassa); altrimenti 30 giorni. Per i prodotti dei partner marketplace il termine è più breve.",
        source: {
          label: "Decathlon, resi e rimborsi",
          url: "https://www.decathlon.it/lp/i/resi-e-rimborsi",
          kind: "ufficiale",
        },
      },
      {
        text: "Reso gratuito in qualsiasi negozio Decathlon Italia o nei punti Poste/InPost.",
        source: {
          label: "Decathlon, resi e rimborsi",
          url: "https://www.decathlon.it/lp/i/resi-e-rimborsi",
          kind: "ufficiale",
        },
      },
      {
        text: "Consegna standard gratuita oltre 60 € sui prodotti Decathlon; ritiro in negozio gratuito.",
        source: {
          label: "Decathlon, resi e rimborsi",
          url: "https://www.decathlon.it/lp/i/resi-e-rimborsi",
          kind: "ufficiale",
        },
      },
    ],
  },
  zalando: {
    key: "zalando",
    search: "https://www.zalando.it/catalogo/?q=",
    name: "Zalando",
    url: "https://www.zalando.it/",
    fisico: false,
    facts: [
      {
        text: "Reso in 30 giorni; consegna standard e resi gratuiti oltre 29,90 €.",
        source: { label: "Zalando, FAQ", url: "https://www.zalando.it/faq/", kind: "ufficiale" },
      },
      {
        text: "Il periodo di reso in Italia è stato ridotto da 100 a 30 giorni.",
        source: {
          label: "Cross-Border Magazine",
          url: "https://cross-border-magazine.com/zalando-loyalty-program-changes-2025/",
          kind: "indipendente",
        },
      },
    ],
  },
  aboutyou: {
    key: "aboutyou",
    search: "https://www.aboutyou.it/suche?term=",
    name: "About You",
    url: "https://www.aboutyou.it/",
    fisico: false,
    facts: [
      {
        text: "Reso gratuito entro 30 giorni.",
        source: { label: "About You, aiuto", url: "https://www.aboutyou.it/c/aiuto", kind: "ufficiale" },
      },
      {
        text: "Consegna gratuita da 29,90 €; sotto questa cifra costa 4,90 €.",
        source: { label: "About You, aiuto", url: "https://www.aboutyou.it/c/aiuto", kind: "ufficiale" },
      },
    ],
  },
  cos: {
    key: "cos",
    search: "https://www.cos.com/it-it/search?q=",
    name: "COS",
    url: "https://www.cos.com/it-it/",
    fisico: true,
    facts: [
      {
        text: "30 giorni per il reso (14 per gli articoli in saldo); dal rimborso si trattengono 3 € di gestione.",
        source: {
          label: "COS Italia, resi",
          url: "https://www.cos.com/it-it/customer-service/returns",
          kind: "ufficiale",
        },
      },
    ],
  },
  hm: {
    key: "hm",
    search: "https://www2.hm.com/it_it/search-results.html?q=",
    name: "H&M",
    url: "https://www2.hm.com/it_it/",
    fisico: true,
    facts: [
      {
        text: "30 giorni dalla consegna per il reso (14 per saldi e vendita privata).",
        source: {
          label: "Topnegozi",
          url: "https://www.topnegozi.it/blog/reso-hm-online-come-fare.html",
          kind: "indipendente",
        },
      },
      {
        text: "Il reso in negozio è gratuito.",
        source: {
          label: "Topnegozi",
          url: "https://www.topnegozi.it/blog/reso-hm-online-come-fare.html",
          kind: "indipendente",
        },
      },
    ],
  },
  amazon: {
    key: "amazon",
    search: "https://www.amazon.it/s?k=",
    name: "Amazon",
    url: "https://www.amazon.it/",
    fisico: false,
    facts: [
      {
        text: "Per la moda (abbigliamento, scarpe, borse) il reso resta di 30 giorni, con il cartellino ancora attaccato; la gratuità si legge accanto al prezzo («Resi gratuiti»).",
        source: {
          label: "Money.it",
          url: "https://www.money.it/Reso-Amazon-come-fare-e-ricevere-rimborso",
          kind: "indipendente",
        },
      },
    ],
  },
};
