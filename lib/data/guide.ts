// Guida alla qualità, una sezione per famiglia di capo. Ogni punto ha la fonte da cui viene; dove le fonti discordano lo dice.
// Le soglie numeriche sono quasi sempre convenzioni commerciali, non norme: la guida lo segnala.

export type Source = { label: string; url: string };
export type Point = { title: string; text: string; source?: Source };
export type Section = { id: string; title: string; lead: string; points: Point[]; watch?: string };

const src = (label: string, url: string): Source => ({ label, url });

export const GUIDE: Section[] = [
  {
    id: "etichette",
    title: "Leggere le etichette",
    lead: "Online il prezzo e le foto dicono poco: l'etichetta e la scheda tecnica dicono di più. Tre cose da saper leggere.",
    points: [
      {
        title: "Tessili: la composizione",
        text: "Il Regolamento (UE) 1007/2011 impone di indicare le fibre in ordine decrescente di peso. Non impone taglia, istruzioni di lavaggio o paese di produzione. La Commissione europea prevedeva una revisione con proposta nel secondo trimestre 2026, con attenzione alle informazioni ambientali: non so se sia già uscita.",
        source: src(
          "Commissione europea, revisione del Reg. 1007/2011",
          "https://single-market-economy.ec.europa.eu/sectors/textiles-ecosystem/review-regulation-eu-10072011_en",
        ),
      },
      {
        title: "Scarpe: le tre parti dell'etichetta",
        text: "L'etichetta descrive tre componenti: tomaia, rivestimento interno con soletta, suola esterna. Si indica solo il materiale che copre almeno l'80% della superficie (o del volume della suola); se nessuno arriva all'80% si indicano i due principali. Si usano pittogrammi europei o parole in italiano.",
        source: src(
          "Your Europe, etichette delle calzature",
          "https://europa.eu/youreurope/business/product-requirements/labels-markings/footwear-label/index_it.htm",
        ),
      },
      {
        title: "Simboli di lavaggio",
        text: "Cinque famiglie: bacinella (lavaggio, il numero è la temperatura massima), triangolo (candeggio), quadrato (asciugatura), ferro (stiro), cerchio (lavasecco). Le linee sotto un simbolo chiedono un trattamento più delicato; se è barrato non si fa. Per la maggior parte dei tessuti l'etichetta indica 30–40 °C.",
        source: src(
          "Bosch, simboli di lavaggio",
          "https://www.bosch-home.com/it/scopri-bosch/bosch-stories/simboli-lavaggio-e-asciugatura",
        ),
      },
    ],
    watch: "Nomi senza percentuali («cashmere touch», «wool-like», «silk-like») non sono fibre: sono marketing.",
  },
  {
    id: "tshirt",
    title: "T-shirt e maglie di cotone",
    lead: "Qui contano il filato, il peso e la costruzione, non il nome.",
    points: [
      {
        title: "Peso (GSM)",
        text: "Le guide usano fasce simili: leggero circa 120–150 g/m², medio 150–180, pesante da 180 in su. Non è uno standard e più pesante non vuol dire migliore: una maglia leggera ben fatta può sembrare più pregiata di una pesante fatta male.",
        source: src(
          "Apliiq, guida ai pesi delle T-shirt",
          "https://content.apliiq.com/the-brand-owners-guide-to-t-shirt-weights/",
        ),
      },
      {
        title: "Filato",
        text: "Il cotone pettinato (combed) toglie le fibre corte e resiste meglio al pilling; il filato ring-spun è torto più stretto, quindi più morbido e resistente. L'open-end costa meno e ha una mano più ruvida. Per le dichiarazioni «Pima» o «egiziano» cerca una certificazione di terza parte, soprattutto se il prezzo è molto basso.",
        source: src("The Fashionisto, guida alla T-shirt", "https://www.thefashionisto.com/?p=1521790"),
      },
      {
        title: "Cotone a fibra extra-lunga",
        text: "Supima e Giza 45 sono varietà a fibra lunga: oltre ~35 mm sono considerate extra-lunghe (soglia doganale USA per Pima/Supima: 34,925 mm). «Pettinato» invece è una lavorazione, non una varietà.",
        source: src("Tariffa USA, cotone Pima/Supima", "https://tariffs.wove.com/us/tariff/5201.00.55.00"),
      },
      {
        title: "Come controllare",
        text: "Guarda il capo bianco controluce (la trasparenza tradisce un tessuto troppo sottile), la doppia cucitura al collo e all'orlo, e se il restringimento è dichiarato (pre-lavato).",
      },
    ],
  },
  {
    id: "camicie",
    title: "Camicie",
    lead: "Le fonti concordano su poche cose: cuciture pulite, colletto con struttura, bottoni cuciti bene.",
    points: [
      {
        title: "Cuciture",
        text: "Il segno più citato è la cucitura a un ago sui fianchi (cucitura inglese). Sul numero di punti le fonti non concordano: da circa 18 a 23 per pollice, cioè sui 7–9 per centimetro. Conta più la regolarità (linee che ondeggiano o punti irregolari indicano un lavoro scadente) che il numero. Una fonte scettica ricorda che più punti non cambiano molto la durata.",
        source: src(
          "Permanent Style, cosa fa una buona camicia",
          "https://www.permanentstyle.com/2022/05/what-makes-a-quality-shirt",
        ),
      },
      {
        title: "Colletto",
        text: "Un colletto da camicia elegante ha un'interfodera più strutturata; senza interfodera è più casual. Le stecche rimovibili aiutano le punte a stare piatte.",
        source: src(
          "Mr Porter, cosa cercare in una camicia",
          "https://www.mrporter.com/en-us/journal/fashion/what-to-look-for-in-a-shirt-738156",
        ),
      },
      {
        title: "Bottoni",
        text: "La madreperla vera è fredda sulla pelle e pesante rispetto alla plastica; i bottoni cuciti con un gambo di filo stanno meglio. Le asole ben fatte sono fitte (nei capi migliori circa 120 punti sul perimetro).",
        source: src(
          "Gentleman's Gazette, camicia da 30 € contro 300 €",
          "https://www.gentlemansgazette.com/30-vs-300-dress-shirt-quality/",
        ),
      },
    ],
    watch:
      "Lino, popeline, Oxford, denim e flanella sono tessuti diversi della stessa camicia: nel catalogo li trovi come filtro «Materiale».",
  },
  {
    id: "maglieria",
    title: "Maglieria in lana, merino e cashmere",
    lead: "Il prurito dipende dal diametro della fibra, non dal fatto che sia lana.",
    points: [
      {
        title: "Diametro della fibra (micron)",
        text: "Woolmark riporta che il prurito è legato al diametro e alla scarsa flessibilità delle fibre grosse (ricerche CSIRO e Monash), non al tipo di lana. In pratica: fino a circa 19–20 µm è poco pungente per la maggior parte delle persone; sopra i 22 µm tende a pungere. Le soglie variano tra i venditori.",
        source: src("Woolmark, merino morbido", "https://www.woolmark.com/fibre/soft-merino-wool/"),
      },
      {
        title: "Maglia contro tessuto",
        text: "A parità di diametro, un tessuto a maglia ha un fattore di comfort molto più alto di uno tessuto (documento tecnico ZQ Merino).",
        source: src("ZQ Merino, softness", "https://cdn.shopify.com/s/files/1/1337/4231/files/ZQ_SOFTNESS_Dec_18.pdf"),
      },
      {
        title: "Cashmere",
        text: "Il limite riconosciuto dal settore (CCMI) è fibra con diametro medio non superiore a 19 µm. I valori «14–16 µm» e «34 mm» che si leggono sono parametri commerciali, non standard.",
        source: src("CCMI, definizione di cashmere", "https://cashmere.org/definition-cashmere-wool.php"),
      },
    ],
    watch: "Controlla sempre la percentuale in etichetta: «misto cashmere» può voler dire poche unità percentuali.",
  },
  {
    id: "denim",
    title: "Jeans e denim",
    lead: "Il peso conta, ma i confini tra leggero e pesante non sono fissi.",
    points: [
      {
        title: "Peso in once",
        text: "Si misura in once per iarda quadrata del tessuto, non dei jeans. Le fasce cambiano da fonte a fonte: per Heddels il medio va da 12 a 16 oz e il pesante sopra 16; altre guide chiamano leggero 10–13 oz e medio 14–18. Più pesante significa più resistente e caldo, ma anche più rigido all'inizio. 1 oz/yd² = 33,9 g/m².",
        source: src(
          "Denim Hunters, peso del denim",
          "https://denimhunters.com/denim-wiki/denim-explained/denim-weight/",
        ),
      },
      {
        title: "Selvedge (cimosa)",
        text: "Indica il bordo del tessuto e il telaio con cui è fatto, non il peso né, da sola, la qualità.",
        source: src(
          "Heddels, i pesi del denim crudo",
          "https://heddels-newsletter.beehiiv.com/p/june-9-the-complete-guide-to-understanding-raw-denim-weights",
        ),
      },
    ],
  },
  {
    id: "pantaloni",
    title: "Pantaloni di lana e chino",
    lead: "Per i pantaloni sartoriali guarda il peso, prima del numero «Super».",
    points: [
      {
        title: "«Super 100», «Super 120»",
        text: "Il numero misura la finezza della fibra, non il peso del tessuto: un Super 100 può essere leggero o pesante a seconda di come è tessuto. A decidere la stagione è il peso in g/m².",
        source: src(
          "Capitol Hill Clothiers, i pesi dei tessuti",
          "https://www.capitolhillclothiers.com/style-guides/suit-fabric-weights-explained",
        ),
      },
      {
        title: "Peso e stagione (indicativo)",
        text: "Estate circa 200–280 g/m² (tropical sui 220–240), tutto l'anno circa 240–340, inverno oltre 340. Per tenere la piega tutto il giorno una guida consiglia almeno 280 g/m². Le fonti sono sarti e venditori: le fasce variano.",
        source: src(
          "Edit Suits, guida ai pesi",
          "https://www.editsuits.com/blogs/news/guide-to-suit-fabric-weights-super-100s-150s",
        ),
      },
    ],
  },
  {
    id: "piumini",
    title: "Piumini",
    lead: "Due numeri insieme: fill power e rapporto piumino/piuma. E il peso dell'imbottitura.",
    points: [
      {
        title: "Fill power",
        text: "Misura quanto spazio occupa un'oncia di piumino: più è alto, più isola per grammo. Per la città le guide indicano 600–700; da 800 in su serve soprattutto in montagna. I valori non sono confrontabili fra marchi, perché cambiano metodo di prova e etichetta (in Europa si cita EN 12130).",
        source: src("Wikipedia, fill power", "https://en.wikipedia.org/wiki/Fill_power"),
      },
      {
        title: "Rapporto piumino/piuma",
        text: "Il primo numero è la quota di piumino: 90/10 è considerato eccellente, 80/20 buono. Un 600 con 80/20 scalda più di un 600 con 70/30. Conta anche il peso totale dell'imbottitura, che molti marchi non pubblicano.",
        source: src("IDFL, etichettatura in Europa", "https://idfl.com/locations/europe/"),
      },
    ],
  },
  {
    id: "impermeabili",
    title: "Impermeabili e giacche tecniche",
    lead: "La colonna d'acqua dice quanto resiste; la traspirabilità, quanto sudi.",
    points: [
      {
        title: "Colonna d'acqua (mm)",
        text: "È l'altezza della colonna d'acqua che il tessuto regge prima di cedere. Secondo una norma britannica serve almeno 1.500 mm per chiamarlo impermeabile; 5.000–10.000 mm vanno bene per pioggia leggera o media, 20.000 mm sono il livello alto. Più sale, meno il tessuto traspira.",
        source: src(
          "Cycling News, tessuti impermeabili",
          "https://www.cyclingnews.com/features/waterproof-fabrics-explained",
        ),
      },
      {
        title: "Traspirabilità (RET)",
        text: "Più è basso, più traspira: da 0 a 6 ottima, da 7 a 13 buona. I valori non sono confrontabili fra marchi, e contano molto le cuciture nastrate.",
        source: src(
          "Kathmandu, impermeabilità e traspirabilità",
          "https://www.kathmandu.co.uk/blogs/article/waterproof-and-breathability-ratings-explained",
        ),
      },
      {
        title: "Trattamento idrorepellente (DWR) e PFAS",
        text: "Dal 1° gennaio 2026 in Francia i PFAS sono vietati nei tessili (con esenzioni). I trattamenti senza PFAS funzionano ma durano meno e vanno rinnovati più spesso.",
        source: src(
          "OEKO-TEX, divieto PFAS in Francia",
          "https://oeko-tex.com/en/news/infocenter/france-bans-pfas-in-textiles-per-2026",
        ),
      },
    ],
  },
  {
    id: "pelle",
    title: "Pelle e scarpe",
    lead: "«Vera pelle» da sola non dice niente. Conta il grado e come è costruita la scarpa.",
    points: [
      {
        title: "I gradi della pelle",
        text: "Pieno fiore: conserva la superficie naturale, è il grado più alto. Top grain: categoria ampia, dal pieno fiore leggermente smerigliato alla pelle corretta. Pelle corretta: superficie levigata e ristampata con una grana artificiale. «Genuine leather» o «vera pelle»: il grado più basso, di solito ricavato dagli scarti. Sono guide di venditori di pelletteria: i termini non sono normati in modo uniforme.",
        source: src(
          "Saddleback Leather, pieno fiore, top grain, genuine",
          "https://saddlebackleather.com/blog/full-grain-vs-top-grain-vs-genuine-leather-what-youre-actually-buying/",
        ),
      },
      {
        title: "Costruzione della scarpa",
        text: "Goodyear: una striscia di cuoio (guardolo) cuce tomaia e suola, è la più facile da risuolare. Blake: un'unica cucitura attraversa soletta e suola; si può risuolare ma serve una macchina apposta. Incollata (cemented): suola incollata, in genere non conviene ripararla. Le fonti sono calzolai con una preferenza: i numeri di risuolature variano molto.",
        source: src(
          "Primer, Goodyear, Blake, incollata",
          "https://www.primermagazine.com/2014/spend/understanding-shoe-construction-goodyear-welt-blake-stich-cementing",
        ),
      },
    ],
  },
  {
    id: "occhiali",
    title: "Occhiali da sole",
    lead: "Il colore scuro delle lenti non è una protezione: lo è il filtro.",
    points: [
      {
        title: "Cosa deve esserci",
        text: "Marcatura CE, categoria del filtro, produttore o distributore e riferimento alla norma ISO 12312-1:2022. La protezione UV dipende dal materiale delle lenti, non dal colore; UV400 indica che le lenti bloccano gli ultravioletti fino a 400 nm.",
        source: src(
          "Ufficio federale della sanità pubblica svizzero, scheda occhiali da sole",
          "https://www.bag.admin.ch/dam/bag/it/dokumente/str/nis/uv/faktenblatt-sonnenbrillen.pdf.download.pdf/Scheda%20informativa%20occhiali%20da%20sole.pdf",
        ),
      },
      {
        title: "Categoria",
        text: "Per il sole di tutti i giorni vanno bene le categorie 2 o 3; la 4 è solo per l'alta quota e non si usa per guidare. Le categorie 1–3 non sono adatte alla guida al crepuscolo o di notte.",
        source: src(
          "Ufficio federale della sanità pubblica svizzero",
          "https://www.bag.admin.ch/dam/bag/it/dokumente/str/nis/uv/faktenblatt-sonnenbrillen.pdf.download.pdf/Scheda%20informativa%20occhiali%20da%20sole.pdf",
        ),
      },
    ],
  },
  {
    id: "controllo",
    title: "Il controllo prima di pagare",
    lead: "Cinque domande, nello stesso ordine ogni volta.",
    points: [
      {
        title: "1. Composizione",
        text: "È scritta con le percentuali? La fibra che ti interessa è la maggior parte del tessuto?",
      },
      {
        title: "2. Dati misurabili",
        text: "Peso in g/m² o once, micron, fill power, colonna d'acqua: c'è un numero, o solo un aggettivo?",
      },
      {
        title: "3. Foto e dettagli",
        text: "Si vedono cuciture, bordi, interno ed etichetta? Nel catalogo le foto mostrano il solo capo.",
      },
      {
        title: "4. Prezzo plausibile",
        text: "Confrontalo con il budget del capo e con gli altri prodotti della stessa variante: un prezzo molto più basso di tutti gli altri ha un motivo.",
      },
      {
        title: "5. Reso",
        text: "Controlla tempi e costi del reso prima di ordinare: li trovi nella pagina «Dove e quando».",
      },
    ],
  },
];
