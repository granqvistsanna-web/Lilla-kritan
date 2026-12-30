# Avsnitt 119 – Bussen till Sydpolen

En resa i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)): nallen åker buss bland blå is och tittar ut genom fönstret. Tre stopp med ett djur var, ett sista stopp med tre pingviner, tre saker i fikapausen, ingen sång.

Sanna valde resan 2026-12-25. Stopptabellen är Claudes förslag i [planen för nästa resor](../../format/kritans-resa-plan.md), och berättelsen och raderna är också Claudes förslag, godkända av Sanna 2026-12-25.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-25 (*"Godkänn manuset"*). Förslagen under **Öppet** gäller tills Sanna säger annat | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager och djur | ⏳ djurens förlagor gjorda 2026-12-25 ([`djur-prov-ogon.jpg`](djur-prov-ogon.jpg)), ✅ Sanna valde A, A, A och B (*"A, A, A och B"*). Dockorna godkända, putsade och riggade ([`rorelseprov/alla-fyra.mp4`](rorelseprov/alla-fyra.mp4)), ✅ djuren och rörelserna godkända 2026-12-25 (*"Godkänn djuren"*). Bakgrund B vald (*"B"*). Lagren gjorda ([`lager-prov.jpg`](lager-prov.jpg)), ✅ godkända av Sanna 2026-12-25 (*"Godkänn landskapet"*). Introt ([`film/del-intro.mp4`](film/del-intro.mp4)) och fikapausens tre teckningar ([`fika-prov.jpg`](fika-prov.jpg)) ✅ godkända av Sanna 2026-12-25 (*"Godkänn båda"*). Fyra dockor (albatrossen, sjöelefanten, späckhuggaren och pingvinen som docka) | [`bildlista.md`](bildlista.md) |
| 3 · Flow-klippet | behövs inte, nallens klipp finns | [`bildlista.md`](bildlista.md) |
| 4 · Röst | ✅ inspelningen godkänd av Sanna 2026-12-25 (*"Ja, spela in"*), 1 966 tecken, en tagning per del. Inspelad, 63 filer i `assets/ljud/roster/bussen-till-sydpolen/`. 63 repliker, fem tagningar | `rost-*.txt` |
| 5 · Ljud | ✅ djurlätena valda av Sanna 2026-12-25 (*"A, A och A"*): `albatross-klapper-1`, `sjoelefant-moo-1` och `pingvin-trut-1`, i ljudbanken med källor. Ljudspåret görs med scenerna | [`ljud/lyssna.mp4`](ljud/lyssna.mp4), `ljud/djurljud.py`, listan under **Ljud** |
| 6 · Stillbilder, sedan förhandsvisning | ⏳ förhandsvisningen (4:59) ligger på kort 119 sedan 2026-12-30 och väntar på Sanna. Späckhuggaren är ny och albatrossens vingar mörkare | `film/avsnitt-119-forhandsvisning.mp4`, `rendera-sydpolen.sh` och `satt-ihop-sydpolen.sh` i `produktion/kritans-resa/nalle-flow/` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Sydpolen (avsnitt 119) |
| **YouTube-titel (förslag)** | *Bussen till Sydpolen \| Albatross, sjöelefant, späckhuggare och pingviner \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | pingvinen stor, nallen i bussfönstret, slät blekrosa bakgrund, "Resa till" med *Sydpolen* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på isen) och bussen (fönsterbilden, även fikapausen) |
| **Djuren (4 stopp)** | albatrossen, sjöelefanten, späckhuggaren, pingvinerna |
| **Fikapausens saker (3)** | istappen (hur det känns), isgrottan (hur det ser ut, för på isen växer inget), vågen (var djuren är) |
| **Stora ögonblicket** | stilla vatten, bubblor, och så hoppar pingvinerna upp på isen, en efter en. Den minsta kommer sist |
| **Kärna** | Man ser först en vinge, sedan en nos och en fena. Till sist syns bara bubblor |
| **Barnet övar på** | fyra nya djur, tre nya ord (istapp, isgrotta, våg), att vänta och att gissa på en liten del |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan isens melodi A som i vinterresorna (`isen-badd-a-lang.m4a`, −15,9 dB, Sanna 2026-12-29) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 4:50 med prenumerera-kortet (se **Längden**) |

**Var:** kusten i Antarktis en ljus sommardag. Klarblå is, mörkblått hav och blekt rosa himmel. Ljust och stilla, ingen snöstorm.

**Det som skiljer den från 106 Bussen till Nordpolen:**

| 106 | 119 |
|---|---|
| vit och turkos, blå himmel | blå is, mörkblått hav, rosa himmel |
| sälen glider på magen | pingvinerna landar på fötterna, ingen glider |
| valen sprutar vatten | späckhuggaren tittar upp, ingen stråle |
| det snöar, snöflingan, isberget, isflaket | ingen snö i luften, istappen, isgrottan, vågen |
| isbjörnen kommer fram till rutan, nos mot nos | ingen kommer fram till rutan. Överraskningen är att det kommer en till |

Inga djur från Arktis: ingen isbjörn, vit räv eller valross.

## Avsteg från `format/regler.md`

Samma som i 104, 106, 108, 110 och 111: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Inom seriens recept finns fyra avsteg till:

- **Stopp 4 frågar *"Vem bubblar i vattnet?"*** i stället för *"Vem är det där?"*, för inget djur syns än.
- **Stopp 4 har tre pingviner.** De är samma docka i tre storlekar. Malin räknar dem inte.
- **Stopp 3 och 4 har ingen faktarad** (en liten sann sak bara vid stopp 1 och 2, regel 2).
- **Vågen hör ihop med albatrossen**, inte med späckhuggaren som i planen. Annars kommer *"Här simmar späckhuggaren"* strax före pingvinerna som skuttar upp ur vattnet, och då ser det ut som om de flyr.

## Raderna

**Nallen härmar inte (Sanna 2026-12-30: *"No copying"*).** 09 *Nallen breder ut armarna!* och 16 *Nallen brummar tillbaka!* är strukna med sina närbilder, och kameran stannar hos djuret. Raderna är inspelade men används inte. 22 *Nallen sträcker på sig!* är kvar: nallen gör det för att se bättre.

⚓ = samma i varje avsnitt. Numren följer filmens ordning. Nallens ljud är valda ur [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) med kartans dB, och aldrig samma fil två gånger i rad.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen söderut över havet, **isgrottan** poppar på ta-da:t med brickan *Sydpolen*. Kritövergången (snurran) i isrosa. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: blå is, rosa himmel, en remsa mörkblått hav långt bort. Bussen rullar in och stannar, tut | – | bussen, `leksakstut-2` |
| landskapet syns helt | 01 *Titta! Bussen har kommit till Sydpolen.* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vem bor på Sydpolen?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

Ingen pingvin syns eller nämns före stopp 4, inte heller långt bort.

### Stopp 1, albatrossen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **en lång vingspets sticker upp bakom ett isblock**. Bussen bromsar. Från blockets kant hänger några istappar, som Malin inte nämner | – | |
| klipp: detalj på vingspetsen, som vickar och fälls ner | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: albatrossen kliver fram, syns hel och står still med vingarna infällda | – | `fjader-prassel` (lågt) |
| albatrossen poppar | 06 *En albatross!* | `pop`, albatrossen (nytt, mjukt) |
| klipp: närbild på vingen, som ligger hopvikt längs ryggen och lyfter en aning. Klipp tillbaka till helbild | 07 *Den har längst vingar av alla fåglar!* | |
| **albatrossen fäller ut vingarna**, lugnt, uppåt och bakåt, tills de är mycket längre än kroppen. Den håller dem stilla i 1 s | 0,6 s in: 08 *Oj! Albatrossen fäller ut vingarna.* | `fjader-prassel`, `swoosh-1` (mycket lågt) |
| klipp: helbild. Albatrossen har fällt in vingarna och nickar | 10 *Hej då, albatrossen!* | `nalle-hejda-1` (−6,3) |
| tut, landskapet glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Vingarna fälls uppåt och bakåt, bort från nallen och bussen. De går inte genom isblocket: albatrossen har klivit fram framför det.

### Stopp 2, sjöelefanten, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **en stor, mjuk nos sticker fram över en snökant**. Bussen bromsar | – | |
| klipp: detalj på nosen, som vädrar och vickar | 12 *Hm … en stor nos! Vem är det där?* | `nos-2` (lågt) |
| gisspaus 3 s: snön rasar mjukt åt sidan, sjöelefanten hasar fram på magen ett litet stycke, syns hel och ligger still | – | `sno-duns` (lågt) |
| sjöelefanten poppar | 13 *En sjöelefant!* | `pop` |
| klipp: närbild på huvudet. **Nosen dinglar** från sida till sida, två gånger. Klipp tillbaka till helbild | 14 *Det är en jättestor säl. Och nosen dinglar!* | |
| **sjöelefanten lyfter huvudet och brölar**, mjukt och djupt, ca 1,2 s | när bröllet har klingat ut: 15 *Sjöelefanten brölar!* | sjöelefanten (nytt, mjukt) |
| klipp: helbild. Sjöelefanten nickar | 17 *Hej då, sjöelefanten!* | `nalle-hejda-2` (−5,2) |
| tut, landskapet glider | 18 *Bussen rullar igen!* | `leksakstut-2` |

- Sjöelefanten är sömnig och snäll. Munnen öppnas som ett litet runt O i kod, utan tänder, och bröllet låter som ett långt, lågt *mööö*.
- Den hasar högst en halv kroppslängd och glider inte, så att den inte liknar sälen i 106.
- **En isgrotta glider förbi** mellan stopp 2 och 3 utan att Malin säger vad det är.

### Stopp 3, späckhuggaren, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: mörkblått hav med låga, runda vågor. **En svart fena med rund topp guppar stilla i vattnet.** Bussen bromsar | – | `vagor-1` (mycket lågt) |
| klipp: detalj på fenan, som vickar till | 19 *Titta, en svart fena! Vem är det där?* | |
| gisspaus 3 s: fenan sjunker lugnt. Huvudet kommer upp en liten bit, med den vita fläcken och ett leende, och ligger still | – | `plask-1` (litet) |
| späckhuggaren poppar | 20 *En späckhuggare!* | `pop` |
| **späckhuggaren sticker upp huvudet rakt ur vattnet**, högt, och står så och tittar | 0,6 s in: 21 *Späckhuggaren tittar upp ur vattnet.* | `porl` (lågt), `droppar-1` |
| klipp: närbild på nallen, som sträcker på halsen för att se bättre | 22 *Nallen sträcker på sig!* | `nalle-ooo-3` (−11,7) |
| klipp: helbild. Nallen och späckhuggaren tittar på varandra. Båda ler. Paus 1 s | 23 *Nu ser de varandra!* | `nalle-glad-2` (−15,0) |
| samma bild: späckhuggaren nickar och sjunker lugnt ner i vattnet | 24 *Hej då, späckhuggaren!* | `blubb-3`, `nalle-hejda-3` (−8,4) |
| tut, havet glider bort | 25 *Då åker vi lite till!* | `leksakstut-2` |

- Fenan cirklar inte och närmar sig inte, den guppar på stället. Ingen tand syns.
- Späckhuggaren säger inget, det räcker med vattnet.
- Den är kvar långt ifrån isen. Inget annat djur syns i eller vid vattnet i det här stoppet.
- Havet glider bort före fikapausen, så att stopp 4 har ett eget vatten.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 26 *Nu tar bussen en paus.* | bussen tystnar |
| | 27 *Vill du fika och lära dig mer om Sydpolen, nallen?* | |
| nallen blir glad | 28 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur den gula muggen**, klunken först | 0,6 s in: 29 *Mm! Nallen dricker varm mjölk.* | `slurp-5`, `nalle-mums-1` (−12,7) |
| muggen är borta. **Korallröd rullgardin**, kritan ritar istappen | 30 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 31 *Hm … vad blir det?* | |
| istappen fylls i, hängande från en liten snökant | 32 *En istapp!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| en droppe växer på spetsen och faller. Nallen huttrar till | 33 *Istappen är kall och blank.* | `droppar-1` (en droppe), `nalle-brr-1` (−7,9) |
| mjukt färgbyte: **mossgrön rullgardin**, kritan ritar isgrottan, gisspaus 3 s | 34 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-1` (−11,2) |
| isgrottan fylls i | 35 *En isgrotta!* | `pling`, `pop`, `nalle-wow-2` (−8,6) |
| ljuset inne i grottan blir klarare blått, och nallen lutar sig fram och tittar in | 36 *Isen är blå inuti.* | `glimt` |
| mjukt färgbyte: **hallonrosa rullgardin**, kritan ritar vågen, gisspaus 3 s | 37 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-2` (−16,3) |
| vågen fylls i | 38 *En våg!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| en liten albatross med utfällda vingar seglar in över vågen och följer den, upp och ner | 39 *Här flyger albatrossen.* | `vagor-1` (lågt) |
| | 40 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 41 *Nu åker vi!* | `leksakstut-2` |

- **Istappen ritas med snökanten den hänger från.** En ensam spets kan vara en morot. Kanten och två små istappar bredvid gör den lätt att känna igen.
- **Isgrottan** är en rund kulle med en stor, rundad öppning. Öppningen är klarblå, aldrig svart.
- **Albatrossen flyger bara här**, på teckningen. Landskapet utanför fönstret har inga fåglar i luften (Sannas regel).
- Pingvinerna varken syns eller nämns i pausen.

### Stopp 4, pingvinerna, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en liten lugn vik med låg, blå iskant. **Vattnet är alldeles stilla och tomt.** Bussen bromsar och står still. Paus 1,5 s | – | bussen tystnar, melodin sänks |
| **några bubblor stiger upp**, på samma ställe. Nallen lutar sig fram | 0,6 s in: 42 *Hm … vem bubblar i vattnet?* | `blubb-3`, `nalle-undrar-1` (−18,3) |
| klipp: detalj på bubblorna, sedan tillbaka till helbild. Gisspaus 3 s: bubblorna blir fler, sedan blir det tyst | – | `blubb-4` |
| **plupp! En pingvin skuttar upp ur vattnet**, över iskanten, och landar på båda fötterna. Den vaggar till och står still. Nallen rycker till | – | `plupp-1`, `landa-mjuk-1`, `nalle-oj-5` (−7,6) |
| pingvinen poppar | 43 *En pingvin!* | `pop`, pingvinen (nytt) |
| pingvinen tittar ner i vattnet. **Plupp! En till** landar bakom den | när den står still: 44 *Och en till!* | `plupp-2`, `landa-mjuk-2` |
| båda pingvinerna och nallen tittar på vattnet. **Det är stilla igen. Paus 2 s** | 45 *Kommer det någon mer?* | tyst |
| en enda liten bubbla. En liten näbb tittar upp, och **plupp, där kom den minsta**. Den landar, vaggar extra länge och står sedan rak | när den står still: 46 *Där kom den minsta!* | `blubb-4` (ljusare), `plupp-3` (ljusare), `landa-mjuk-3` |
| klipp: närbild på nallen, som fnissar | 47 *Nu fnissar nallen!* | `nalle-fniss-5` (−2,2) |
| klipp: helbild. Alla tre nickar, den minsta sist | 48 *Hej då, pingvinerna!* | `nalle-hejda-1` (−6,3) |
| tut, landskapet glider | 49 *Snart är vi framme!* | `leksakstut-2` |

- **De skuttar för att det är roligt.** Vattnet är tomt, ingen jagar dem, och de landar lugnt med ett leende. Späckhuggaren finns inte i viken.
- Banan går i en båge **över** iskanten, aldrig genom den. Fötterna landar på isen, inte i den.
- De landar från vänster till höger, till höger om nallen, så att alla tre syns hela. Alla är vända åt vänster och vänds aldrig.
- **Den minsta** är en liten vuxenfärgad pingvin, inte en grå dununge: ungar med dun kan inte simma.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

| Bild | Malin | Ljud |
|---|---|---|
| bussen åker | 50 *Oj, vad mycket vi har sett!* | |
| albatrossen vid isblocket | 51 *Albatrossen.* | albatrossen, kort |
| sjöelefanten i snön | 52 *Sjöelefanten.* | sjöelefanten, kort |
| späckhuggaren i havet, huvudet uppe | 53 *Späckhuggaren.* | `porl`, kort |
| de tre pingvinerna på en hög iskant, långt från vattnet | 54 *Pingvinerna.* | pingvinen, kort |
| istapparna under ett isblock | 55 *Istappen.* | `glimt` |
| isgrottan långt bort, dit bussen är på väg | 56 *Isgrottan.* | `glimt` |
| en låg våg som rullar in mot isen | 57 *Och vågen.* | `vagor-1`, kort |

Späckhuggaren har lämnat bilden innan pingvinerna kommer in.

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| samma tagning: bussen stannar vid **den blå isgrottan**, samma form som i introt och på teckningen | 58 *Nu är bussen framme, vid den blå isgrottan!* | `pschhh` |
| bussen tutar tillbaka | 59 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 60 *Åh, vilken fin resa!* | `nalle-nojd-1` (−14,0) |
| | 61 *Då säger vi hej då.* | |
| klipp: helbild. Alla har samlats och svarar | 62 *Hej då, Sydpolen!* | djurljuden, lågt |
| klipp: närbild på nallen, som vinkar | 63 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

**Gruppbilden:** pingvinerna står på isen närmast bussen, med den minsta i mitten. Albatrossen och sjöelefanten är mellan dem och vattnet. Späckhuggaren är längst bort, i en egen vik, med huvudet uppe och ett leende. Den tittar mot nallen, inte mot pingvinerna.

## Längden

Räknad 2026-12-25 ur raderna: 19 repliker finns ordagrant inspelade i 104, 106, 107 eller 108 och är mätta. De andra 44 är skattade ur samma röst (medelfel 0,2 s på de 272 inspelade). Pauserna är 106:s, mätta som delens längd minus replikerna. Stopp 4 har fått 4 s extra för vattnet som är stilla två gånger.

| Del | Längd | Filmtid |
|---|---|---|
| Introt och vägen in | 24 s | 0:00–0:24 |
| Stopp 1, albatrossen | 34 s | 0:24–0:58 |
| Stopp 2, sjöelefanten | 34 s | 0:58–1:32 |
| Stopp 3, späckhuggaren | 32 s | 1:32–2:04 |
| Fikapausen | 76 s | 2:04–3:20 |
| Stopp 4, pingvinerna | 38 s | 3:20–3:58 |
| Återblicken och hej då | 45 s | 3:58–4:43 |
| Prenumerera-kortet | 7 s | 4:43–4:50 |

Osäkrast är stopp 4, för inget tidigare stopp har tre hopp. Ska filmen kortas, ta 23 (*Nu ser de varandra!*, ca 4 s). Pauserna i stopp 4 ska vara kvar.

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. Hela blocket i en tagning, dela vid pauserna. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-sydpolen/`.

Lyssna särskilt på *albatross* (betoningen först, **al**batross), *sjöelefant* (betoningen sist, sjöele**fant**), *brölar* (inte *bölar*), *istapp* (inte *i stapp*) och *isgrotta*. *Och en till!* ska låta förvånat, inte som en räkning.

## Ljud

- **Finns:** `plupp-1` till `-3`, `blubb-3` och `-4` (CC0), `landa-mjuk`, `fjader-prassel`, `sno-duns`, `nos-2`, `vagor-1`, `plask-1`, `porl`, `droppar-1`, `slurp-5`, `glimt` och alla nalleljud. Nallens röst A byts in av `bygg-gard.py`. Använd inte `blubb-1` och `-2`, de kräver ljudkredit.
- **Nya (3), valda av Sanna:** `albatross-klapper-1` (sju lugna klapp med näbben), `sjoelefant-moo-1` (ett långt, runt *mööö*) och `pingvin-trut-1` (ett litet trut).
- **Prova för sjöelefanten:** `isbjorn-brum-1` eller `nalle-brum-2` sänkt, så som isbjörnens brum gjordes i 106. Den får inte låta som nallen, som svarar strax efter.
- **Inga platsljud:** ingen vind. Vågorna hörs bara när havet är i bild.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling (*"Vill du fika …"* sägs till nallen), ingen räkning. ✅
- En närbild på nallen bara vid stopp 3 och 4 (22, 47). Nallen härmar inte (Sanna 30/12). ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 18, 25, 49. ✅
- Två små sanna saker: albatrossen har störst vingspann av alla fåglar (vandringsalbatrossen, upp till ca 3,5 m), och sjöelefanten är den största sälen. I fikapausen: is som är tjock är blå inuti, och albatrosser seglar lågt över vågorna. ✅
- Alla fyra djuren lever i och vid havet runt Antarktis. Inget av dem är med i 106. Späckhuggaren finns också i norr, de andra tre hör till södra halvklotet här. ✅
- Varje djur nämns högst fyra gånger i stoppen och återblicken. Albatrossen får en femte i fikapausen med flit, som sälen i 106. ✅
- Inget avslöjas före gissningen: istapparna och isgrottan syns utan namn, vågorna i stopp 3 nämns inte, och pingvinerna syns inte alls före stopp 4. ✅
- Inget läskigt och ingen jakt: späckhuggaren och pingvinerna är aldrig i samma vatten, och på gruppbilden är de längst ifrån varandra. ✅
- **Kolla i täta bilder:** albatrossens vingar mot isblocket och rutans kant, sjöelefanten mot snökanten, späckhuggaren mot vattenytan, pingvinernas båge över iskanten och fötterna på isen, nosen och vingspetsarna på gruppbilden.

## Öppet

Manuset godkändes utan svar på frågorna här. Förslagen gäller därför: *Sydpolen*, isgrottan som ikon, pingvinen som ny docka, ingen extra rad om pingvinerna och en egen karta med vit iskant.

1. **Sydpolen eller Antarktis?** Djuren bor vid Antarktis kust, inte på själva polen. Förslag: *Sydpolen*, för 106 heter Nordpolen och det är ordet barn känner till. *Antarktis* ändrar 01, 03, 27 och 62.
2. **Isgrottan som ikon** i stället för planens istapp. En istapp hänger och ser konstig ut stående på klotet. Isgrottan står, och bussen kan stanna vid den på slutet som vid isberget i 106. Okej?
3. **Pingvinen som ny docka** (förslag) i samma färger och form som den i Kritans ABC. Bilden vi har är i ett stycke och har en tjockare vit kant, så den kan inte titta ner i vattnet, nicka eller vifta med vingen. Skälen står i [`bildlista.md`](bildlista.md).
4. **En sak till om pingvinerna?** *"Pingviner kan inte flyga. De simmar!"* (efter 46, ca 5 s) är sant och knyter ihop dem med albatrossen. Den är inte med, för den bromsar det stora ögonblicket.
5. **Punkten på introts planet.** Förslag: `karta: [0.55, 0.88]`, 2,04 rad (117°) från `HEMMA`, rakt söderut över Afrika och havet. Djungeln, den längsta hittills, är 1,79 rad, så bussen kör ca 14 % fortare. Kartan har inget land vid Sydpolen, så isgrottan hamnar mitt i havet. Förslag: måla en vit iskant längst ner i en egen kopia av kartan för den här resan.
6. **Shorten:** stopp 4, pingvinerna (förslag).
