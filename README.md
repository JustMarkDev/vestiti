# Vestiti

Un catalogo di abbigliamento, scarpe e accessori **uomo e unisex** con prodotti veri dei negozi, e sopra il tuo armadio.

- **Catalogo**: una card per tipo di capo. Scegli vestibilità, maniche, collo, lunghezza e colore: foto, prodotto e prezzo cambiano.
- **Consigliati**: i capi suggeriti per un armadio completo, con priorità.
- **Wishlist e armadio**: ciò che vuoi e ciò che hai, con quantità e importi.
- **Budget**: una spesa massima per tipo di capo, che puoi cambiare.
- **Guida**: come riconoscere la qualità, e quando e dove comprare.

## Avvio

Servono Bun e Node 22.13+.

```bash
bun install
bun run dev      # http://localhost:3000
bun check
bun test lib
bun run build && bun run start
```

## Dati

I prodotti vengono da **Uniqlo Italia** e **Zara Italia**, letti il 7 novembre 2026: i prezzi possono essere cambiati. Gli altri negozi bloccano i programmi, quindi ogni capo ha solo il link per cercarlo da loro.

Per aggiornare i prodotti, esegui in ordine:

```bash
bun scripts/fetch-uniqlo.ts
bun scripts/fetch-uniqlo-details.ts
bun scripts/fetch-zara.ts
bun scripts/fetch-uniqlo-flat.ts
bun scripts/build-products.ts
bun scripts/measure-bg.ts
```

Le regole che assegnano un prodotto a una card sono in `scripts/rules.ts`.

Il tuo armadio è in `data/armadio.db`, fuori da Git. `ARMADIO_DB=percorso` usa un altro database.
