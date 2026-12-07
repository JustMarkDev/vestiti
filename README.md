# Vestiti

Un catalogo di abbigliamento, scarpe e accessori **uomo e unisex**, con prodotti veri dei negozi, e sopra il tuo armadio.

- **Catalogo**: tutto ciò che esiste, senza limiti di stile. Una card per ogni tipo di capo (T-shirt, camicia, maglione, jeans…); su ogni card scegli **vestibilità, maniche, collo, lunghezza e colore** e la foto, il prodotto e il prezzo cambiano. Materiale e fantasia sono **tag** da filtrare.
- **Foto**: solo del capo, senza persone, su fondo chiaro con un'ombra morbida (Uniqlo: immagine principale senza modello, oppure una foto «sub» senza persone in cui un capo solo sta intero sul fondo; Zara: foto «still life» `-e1`).
- **Il capo non dipende dal negozio**: ogni scheda ha «Cercalo anche da» con la ricerca su Uniqlo, Zara, H&M, COS, Decathlon, Zalando, About You e Amazon, anche dove non posso leggere i prodotti.
- **Consigliati**: i capi che ti suggerisco per un armadio completo, con priorità. Sono un'etichetta del capo: non sono né nel tuo armadio né in wishlist.
- **Wishlist**: parte vuota; ci metti tu i capi dal catalogo.
- **Il mio armadio**: ciò che hai già, con quantità e importi.
- **Budget per tipo di capo**: una T-shirt non deve costare più di 30 €, un cappotto può arrivare a 200 €. Ogni capo ha un budget predefinito (`lib/data/budgets.ts`) che puoi cambiare dalla scheda.

## Avvio

```bash
bun install
bun run dev      # http://localhost:3000
bun check        # formattazione + lint + type-check (Vite+)
bun run fix      # come sopra, correggendo ciò che si può
bun test lib     # integrità del catalogo e logica di armadio/wishlist/budget
bun run build && bun run start
```

Bun gestisce pacchetti e script; Next.js gira su Node 22.13+ (il salvataggio usa `node:sqlite`). `bun check` esegue `vp check` di [Vite+](https://viteplus.dev), configurato in `vite.config.ts`.

## Pagine

| Pagina           | A cosa serve                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------- |
| `/`              | Panoramica: consigliati in evidenza, wishlist, armadio, questo mese                      |
| `/catalogo`      | Tutti i capi, con categorie, sottocategorie, stagione e materiale                        |
| `/capo/[slug]`   | Foto, varianti, colori, prodotti con prezzo e link, budget, materiali, costruzione, cura |
| `/consigliati`   | I capi consigliati, con priorità, avanzamento e costo per completarli                    |
| `/wishlist`      | I capi che hai aggiunto tu                                                               |
| `/armadio`       | I capi che hai                                                                           |
| `/guida`         | Guida alla qualità per famiglia di capo, con le fonti                                    |
| `/dove-e-quando` | Calendario degli acquisti e condizioni di spedizione e reso dei negozi                   |

## Da dove vengono i dati

- **Prodotti** (`lib/data/products.json`): letti dai siti di **Uniqlo Italia** e **Zara Italia**, solo uomo e unisex, il 7 novembre 2026. Per Uniqlo anche composizione e lavaggio dalla scheda. Ogni prodotto porta la data di lettura e il link alla pagina del negozio. I prezzi cambiano di continuo.
- **Altri negozi** (H&M, COS, Decathlon, Zalando, Mango, …): i loro siti bloccano i programmi con una sfida anti-bot e non ho cercato di aggirarla, quindi non hanno prodotti nel catalogo. In «Dove e quando» ci sono solo le condizioni di spedizione e reso che ho potuto confermare, ognuna con la fonte.
- **Categorie e varianti**: ricavate dalle mappe uomo di Uniqlo e Zara (`lib/data/taxonomy.ts`, `scripts/rules.ts`).
- **Guida e schede**: criteri generali di qualità (`lib/data/guide.ts`, `lib/data/items/`). La guida cita la fonte di ogni punto; le schede dei capi sono indicazioni generali, non dati dei singoli prodotti.

### Aggiornare i prodotti

Strumenti manuali, che non girano con l'app e leggono con poche richieste distanziate, senza aggirare blocchi:

```bash
bun scripts/fetch-uniqlo.ts           # elenco uomo/unisex di Uniqlo → data/raw/uniqlo.json
bun scripts/fetch-uniqlo-details.ts   # composizione e lavaggio → data/raw/uniqlo-details.json
bun scripts/fetch-zara.ts             # prodotti uomo di Zara → data/raw/zara.json
bun scripts/fetch-uniqlo-flat.ts      # foto «sub» di Uniqlo senza persone: tiene quelle con un solo capo, ne ricava il colore → data/raw/uniqlo-flat.json
bun scripts/build-products.ts         # classifica e scrive lib/data/products.json
bun scripts/measure-bg.ts             # misura il fondo di ogni foto (lib/data/bg.json), per portarlo a bianco
```

`data/raw/` è fuori da git. Le regole che assegnano un prodotto a una card, alle varianti, ai materiali e al colore sono in `scripts/rules.ts`; `build-products.ts` stampa le tipologie senza prodotti e quelle poco coperte.

## Come è fatto

- **Stato** (`data/armadio.db`, SQLite, fuori da git): stato di ogni capo (wishlist, preso, scartato + motivo), variante, colore, budget, quantità, importo, appunti. Lo schema si aggiorna da solo conservando le righe. Con `ARMADIO_DB=percorso` si usa un database diverso (utile per i test).
- **Varianti** (`lib/variants.ts`): ogni card ha degli «assi» (vestibilità, maniche, collo, lunghezza). Cambiando un asse si sceglie il prodotto che lo rispetta e si adattano gli altri; se la combinazione non esiste si passa alla più vicina.
- **Stile**: palette e font di compraresponsabilmente.it, con superfici «in rilievo» (`app/globals.css`).

`data/vestiti.db` è il database della vecchia versione (raccolta automatica di prodotti): non è più usato e si può cancellare.
