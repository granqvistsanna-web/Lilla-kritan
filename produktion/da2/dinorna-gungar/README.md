# Dinoland 4: Dinorna gungar

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)), byggd 24/12 efter [bygge-3-6.md](../bygge-3-6.md). Manuset ligger i [manus.md](manus.md). Filmen är **`dinorna-gungar-snabb.mp4`** (960 × 540, 30 bilder/s): 3:19 + prenumerera-kortet.

| Fil | Vad |
|---|---|
| `film.js` | hela filmen: gungan, stenarna, tidslinjen, rörelserna, kamerorna, kritan och ljuden |
| `index.html` | laddar avsnitt 2:s frusna scen (`../dinon-sitter-fast/bas.html`) med `film.js`. Inget i avsnitt 1 eller 2 är ändrat |
| `rost.txt`, `rost/`, `rost-langd.json` | Malins 33 repliker (en tagning, `rost/tagning-1.mp3`) och deras längder. Hela tidslinjen räknas ur längderna |
| `bilder/` | bilderna ur ElevenLabs (`original/`), `jobb.json` (prompterna) och `frilagg.py` (friläggningen). `jobb-plats.json` (Flow-prompterna), `utan_stock.py`, `platsen.py` och `stengrupp-v/h.webp` är platsen (omgång 3). `busk1–3.png` och `stenbacke-v/h.webp` används inte längre |
| `rendera-snabb.sh` | hela förhandsvisningen med röst, effekter och kort |
| `strip.mjs` | täta bildremsor direkt ur scenen till `st/`: `node strip.mjs namn "a:b:steg" [kolumner] [bredd]` |
| `rorelsekoll.mjs`, `stillakoll.py` | rörelsekollen. Den som står på stocken mäts i stockens rum, så gunget räknas inte som glid |
| `prov/` | gunget i två takter, 8 s var, 30 bilder/s |
| `gung-prov.js`, `prov.html`, `stills/prov/` | stillbildsproven av gungan |

## Rattar (i `film.js`)

- `MAXV` = 7,4° är lutningen när en ände ligger i gräset. `VTAL` är lutningen efter sten 1, 2 och 3 (5°, 2,5°, 0°).
- `GF`, `GA`: gungets takt och utslag (0,5 Hz, 8,1°). `GA` är större än `MAXV`, så att änden når gräset i varje vändning. `konU` och `KON` ger ögonblicken då den gör det. `&takt=1` visar 1 Hz och 4°.
- `lut(t, v, typ, T)` lägger in en tippning: `duns` (faller och studsar lite), `sten` (fjädrar), `mjuk`, `klipp`.
- `VZ`, `VH4`: stenarnas platser och höjd. `VFORM`: varje stens egen form, vridning och ton. `BACKAR`: de två målade stengrupperna bakom gungan, `tuva(x, z, höjd, …)`: krittuvorna.
- `&rost` lägger på Malin, `&text` visar replikerna som text.

- `PLUMS`: när rosa dinon sätter sig (sätts i scen 9). `RP4`: hennes sittpose. `SITT_D`: hur mycket huvudet flyttar sig då, så att närbilderna följer med.

## Kommandon

```bash
LK_FPS=30 bash produktion/da2/dinorna-gungar/rendera-snabb.sh
```

## Val gjorda åt Sanna

- **Takten: 0,5 Hz**, och sedan omgång 2 hela vägen ner i gräset (±7,4°). I 1 Hz ryms bara ±4°, och då syns det knappt att de gungar i helbilden. Den lugna takten liknar en riktig gungbräda.
- **Ny närbild som inte står i manuset:** trollsländan på rosa dinons nos, och de tittar varandra i ögonen, innan gungan tippar. I helbilden var hon för liten för att skämtet skulle synas. Hon får också en egen bild på stockens mitt när alla tre gungar.
- **Stenarna** är 0,4 m höga och ligger 1,66, 1,14 och 0,62 m från mitten, så att de får plats bredvid lilla dinon.
- **Den gula blomman** är större än i proven och har en egen låg bild när rosa dinon lyfter.
- De svagt inspelade replikerna lyfts i mixen (sist i `film.js`). Tagningen är orörd.

## Putsomgången 24/12 (efter samordnarens granskning)

1. **"Stor och tung", "liten och lätt" (1:13–1:18):** de två bilderna på bara kroppar är borta. Nu är det halvnära med ansiktet i bild. På "tung" studsar rosa dinon till och stocken dunsar i gräset, sedan guppar lilla dinon med och vickar på tårna.
2. **Gapet före "Trollsländan gjorde det igen!":** mindre mun och mildare ögon, halvnära i stället för närbild. Samma sak vid blomman (1:34) och första gången hon åker upp (2:24).
3. **Ljudet** är sänkt 1,5 dB och taket går vid −1,7 dBFS, även på kortet.
4. **Akt 3:** varje landning syns nära. Lilla och rosa dinon har egna halvnära bilder när trollsländan letar plats. Trollsländan är 1,4 gånger större i helbilderna än i närbilderna.
5. **Stockbiten i kanten (0:55)** är borta ur närbilden på lilla dinon. I bilden före syns en hel stockände, så att man ser vart hon är på väg.
6. **Hoppen** (0:13–0:15, 0:57–0:59) är genomgångna med 0,08–0,1 s mellan bilderna: hukning före, inget ben genom stocken, fötterna still efter. Klippet ligger lite tidigare, för rosa dinons huvud hann ut ur bild. Dammet över lilla dinons ben är borttaget.
7. **Rosa dinon sitter.** Posen är lånad ur avsnitt 6 (`sittR`). Hon plumsar ner på rumpan vid 1:01, precis före "Nu sitter det en på varje sida", och sitter sedan filmen ut. I gunget lutar hon sig framåt i stället för att böja benen. Sanna har inte sett posen här än.

## Omgång 2 (24/12, charm och rörelse)

1. **Fliken, trollsländan och skuggan:** konturstrecken i magvecket ritas inte längre när lilla dinon sitter, så magen är slät. Trollsländan är 1,8 gånger större i helbilderna (förut 1,4), och sitter 20 cm till vänster om mitten så att vingen går fri från stenen. Stockens skugga är mörk vid änden som ligger nära gräset och ljus vid den som är uppe, och byter sida när stocken tippar.
2. **Gungturen:** änden når gräset i varje vändning, studsar lite, dammar och dunsar tyst, och stenarna skakar till. Båda lutar sig bakåt på väg upp och framåt på väg ner, och svansarna släpar efter. Lilla dinons tår vickar mest på väg upp. Rosa dinon blundar och har öppen glad mun på väg upp. Samma rörelser finns när alla tre gungar (2:53). Fötterna står still.
3. **Viktstenarna** har tre egna former, vridningar och toner, med grövre kritstreck och tjockare, mörkare kontur. De är gjorda i kod ur samma bild, utan nya krediter, och kritan ritar varje stens egen form.
4. **Hej då-bilden:** gungan gungar sakta vidare. Rosa dinon, lilla dinon och trollsländan vänder sig mot barnet och hälsar en i taget när de nämns, och de andra tittar på den.
5. **Förhandsvisningen** är i 30 bilder/s (`LK_FPS=30`). `UT=<fil>` skriver till en annan fil, så att den gamla filmen ligger kvar tills den nya är kontrollerad.

## Omgång 3, bilden och platsen (24/12)

Efter Sannas ord om avsnitt 3 (*"make it look more intentianl composition"*) och reglerna i [format/dinoland.md](../../../format/dinoland.md), *Så byggs en bild*. Platsen på kartan är **Stenbacken**. Före och efter: `st/fore-efter.jpg`. Bredvid Dinoland 1: `st/bredvid-dinoland-1.jpg`. Alla kameror före: `st/fore1.jpg` och `st/fore2.jpg`, efter: `st/efter1.jpg` och `st/efter2.jpg`.

**Stilen är Dinoland 1:s** (Sanna 24/12: skogen i vattenfärg i avsnitt 3 *"looks bad"*). Rosa–persiko himmel, en låg rad mörkgröna kullar, slät äng och få saker i kraftig, mättad krita. Platsen är två målade grupper, inget mer, gjorda i Google Flow (Nano Banana 2.1) med Dinoland 1:s stenar och palm som referens. Prompterna ligger i `bilder/jobb-plats.json`, originalen i `bilder/original/`, och `bilder/platsen.py` frilägger dem utan dimma. I vänstra bilden låg först en stock som krockade med gungans ände och rosa dinons svans. `bilder/utan_stock.py` stryker den och lägger Dinoland 1:s låga sten där:

```bash
uv run --with opencv-python-headless --with numpy python produktion/da2/dinorna-gungar/bilder/platsen.py
```

Platsen uppifrån (x inåt i bilden, z åt höger, från gungans mitt):

| Lager | Vad | Var |
|---|---|---|
| Fond | himlen, kullarna och ängen (basen), stenblocken till vänster och den runda stenen till höger. Mitten är tom | x 5,6, z −9,6 till −4,4 och 5,2 till 9,6 |
| Scen | stocken, den runda stenen, trappsteget, viktstenarna, blomman, frukterna | x −1,2 till 0,5, z −3,5 till 3,5 |
| Förgrund | krittuvor vid gruppernas fot, runt stenarna, blomman, frukten och stockens ände, och några närmast kameran | x 5,4 till −2,5 |

Vad som var fel och vad som ändrades (scen.bild i `window.TIDER.scener`):

| Bilder | Fel | Nu |
|---|---|---|
| Alla helbilder (2.1, 7.3, 7.5, 9.2, 11.2, 12.2, 13.2, 14.1, 14.3, 14.5, 15.1–2, 15.4, 17.1, 17.3, 18.1, 18.4, 18.6, 19.1, 19.3, 20.2, 20.4, 21.1) | stockens ändar i bildkanten, svansen avklippt, fem lösa buskar, nästan lika utsnitt efter varandra (hack) | samma helbild överallt, 4,85 m hög, med luft runt stocken. Stenarna ramar in, mitten är öppen |
| 1.1, 1.3, 4.2 (inspringet och hoppen) | tom äng, lösa buskar | stenarna i kanterna, utsnitten orörda |
| 1.2, 4.1 (hon tittar på gungan) | ensam palm i kanten, busken bakom halsen | stenblocken bakom ryggen, tom himmel framför henne och över gungan |
| 1.4 (bakom ryggen) | tom äng | den runda stenen till höger om stocken, huvudet mot himlen |
| 2.2, 5.1, 7.2, 8.1, 8.4, 14.4, 15.5, 17.2, 18.3, 20.5 (rosa dinon nära) | avklippt palmkrona uppe till vänster, busken bakom halsen | palmen är borta (den hör till Stora ängen), stenblocken bakom ryggen, luft i blickens riktning |
| 3.1 (frukten på stocken) | grön frukt mot grön buske | frukten syns mot ängen |
| 6.1 (lilla dinon kommer) | busken bakom kroppen | hon kommer in förbi den runda stenen, ny gång |
| 6.2 (lilla dinon stannar) | trångt, fötterna avklippta | hela hon syns, utan stockbit i kanten |
| 7.1 (trappsteget), 9.1, 11.1, 13.1 (kritan ritar), 10.1 (låg bild), 12.1, 14.2, 15.3, 17.4, 18.2, 20.3 | lösa buskar | ny fond, utsnitten orörda. Bakom teckningen är himlen tom |
| 7.4 (pluffet) | busk på var sida om kroppen | ny fond, utsnittet orört |
| 8.3 (ledsen) och 16.1 (trollsländan på huvudet) | huvudet och trollsländan i överkanten | lite vidare, luft över huvudet |
| 18.5, 19.2 (trollsländan på stocken) | busken bakom stenarna | lugn äng bakom |
| 20.1 (hon hovrar vid nosen) | blomman avklippt i nederkanten | vidare och lägre, hela blomman syns |
| 20.6 ("igen!") | helbild precis före hej då-bilden, nästan samma utsnitt | halvbild på lilla dinon med trollsländan på huvudet |

Rörelsen: lilla dinon går in med avsnitt 3:s nya gång (`gaFot`). Hon springer aldrig här, så `spr` används inte. Båda har lite tydligare andning i huvudet när de sitter. Vid 2:16 glider blicken från kritan till trollsländan, för där är det inte längre ett klipp. Tider, repliker, ljud och händelser är orörda.

**Krediter:** 0. Flow kostar inget för bilder, och ElevenLabs används inte till dem längre.

**Kontrollerat:**
- **Hela filmen** (30 bilder/s, 206,1 s, lika lång som förra): `qa-film.sh` har inget fryst, inget tyst och ingen avklippt röst. Ljudet −14,4 LUFS, topp −1,5 dBFS, som förra. Den flaggar 185–186 s som "boil" (två klipp tätt och gunget) och svart vid 198,5 s (toningen till prenumerera-kortet). Båda fanns i förra versionen.
- **Glid (`rorelsekoll.mjs`, `glidkoll.py`):** bara 0:03.47 och 0:04.07 för rosa dinon, när hon är utanför bild. Inget för lilla dinon.
- **Huvudryck (`huvudkoll.py`):** små vridningar i hoppen (högst 4° för rosa dinon), och för lilla dinon vid 0:55, 0:57 och 0:59. Vid 0:59 flyttas hon upp på stocken utanför bild. Samma rader som före omgången.
- **Stillhet (`stillakoll.py`):** tom för båda.
- **Ljudplanen:** 279 ljud, repliker och längd lika som före omgången.
- **Bilden:** alla 61 kameror i stillbild, och täta bilder (6/s) runt lilla dinons entré och hopp till trappsteget.

## Omgång 4: dalen (24/12)

Sedan 24/12 står gungan vid **klippans kant** i den långa dalen (`../platser/README-dalen.md`), vid 43,5 m. Sanna valde platsen bland tre: Stenbacken, mitt framför grottan och klippans kant. Dammen och vassen ligger bakom rosa dinon, klippan bakom lilla, och himlen är öppen där kritan ritar.

Dalen är standard. `&utandal` i adressen visar den gamla platsen, för jämförelse.

**Utbytt:** avsnittets två stengrupper, de lösa tuvorna, himlen och horisonten är dalens. De små tuvorna vid stenarna under gungan står kvar men har dalens gräsbilder.
**Orört:** gungan, trappstegsstenen, viktstenarna, blomman, dinorna, kritan, alla tider, repliker och ljud. Ingen kamera är flyttad, utom starten i introt.

### Val (i `film.js`, blocket `if (window.DALEN)`)

- **Vassen** är flyttad 7,5 m åt vänster, så att den slutar bakom rosa dinons rygg och inte sticker upp vid ansiktet. Dammen ligger kvar.
- **Gömt:** slänterna och Stenbacken (de syns bara bakifrån i 1.4, på kant, som spetsiga toppar) och de rosa blommorna vid trappstegsstenen.
- **En ormbunke på klippans avsats** är suddad ur bilden när scenen laddas, eftersom den såg ut att sväva. Den delade bilden är orörd.
- **Introt börjar 5° högre upp** i himlen (`PMAX` 31° i stället för 26°). Annars stack klippan upp bakom titeln, och ett moln gled framför den.
- **Stocken** är lite mörkare och rödare än förut, eftersom solens sken inte längre läggs över den.

#### Rättat natten till 25/12 (inte sett av Sanna än)

Felen syntes först i 1920 × 1080 och i täta bilder. Ingen kamera är flyttad, och de delade bilderna i `platser/` är orörda: ändringarna görs när scenen laddas.

- **Vassen** flyttades från 6 till 7,5 m. Vid 6 m stack enstaka strån upp ur huvudet och bakom nosen (1.2, 4.1, 5.1, 7.2, 8.4, 14.4, 15.5, 17.2). Inte sett av Sanna än.
- **Palmerna vid horisonten** är flyttade 8 m åt höger (`bandZ` 56), så att de står fritt mellan rosa dinon och klippan och inte vid nosen. Inte sett av Sanna än.
- **Vasstuvan vid dammens högra strand** är gömd. Den stod precis vid rosa dinons nos i vidbilderna. Inte sett av Sanna än.
- **Två stenar i dammens bild** är borttagna. Platt på marken såg de ut som utsmetade skivor (1.2). Stranden bakom den ena är lagad. Inte sett av Sanna än.
- **Sanden i grottans mynning** har en jämn, mjuk nederkant. Förut slutade den i gröna fläckar (6.1, 6.2, 7.4, 8.2). Inte sett av Sanna än.
- **Bäcken** är gömd. När vassen flyttades syntes den som blåa streck i ängen (10.1, 12.1). Inte sett av Sanna än.

Den förra filmen är sparad som `dinorna-gungar-dalen-forra.mp4` tills den nya är sedd.

#### Oberoende granskning 25/12 (inte sett av Sanna än)

En ny granskare (Opus, utan min genomgång) hittade 25 saker i filmen från 00:25. Repliker, tider, ljud och handling är orörda, och ingen kamera är flyttad. Tiderna är filmens.

| Nr | Tid | Fynd | Rättat? | Varför / hur |
|---|---|---|---|---|
| 1 | 3:01–3:06 | Rosa dinons ögon är platta streck i 4 s | **Rättat** | Hon kniper glatt i stället (mjuk båge och ett litet leende), tills trollsländan har satt sig hos lilla dinon |
| 2 | 2:36–2:38 | Näsborrarna ritas ovanpå trollsländan | **Rättat** | Ansiktet får ett hål i trollsländans form när hon sitter framför det |
| 3 | 2:38–2:39 | Trollsländan täcker halva ansiktet i helbilden | **Rättat** | Hon är 1,25 gånger så stor i stället för 1,8 när hon sitter på nosen, och har samma hål. Hon är fortfarande lite större än i närbilden, annars syns hon inte |
| 4 | 1:25–1:29, 1:38, 1:49 | Lilla dinons bortre öga är en repa över nosen | **Rättat** | Ögat göms när det bara är ett smalt streck, i just de klippen |
| 5 | 1:44–1:46 | Munnen ligger på hakans kant | **Rättat** | Hon håller huvudet högre |
| 6 | 0:41–0:45 | Gröna fruktsmulor mellan näsborrarna och munnen | **Rättat** | De kommer från mungipan och faller nedåt |
| 7 | 1:10–1:11 | Sucken syns långt från munnen | **Rättat** | Ett litet moln precis framför munnen, som glider bort och tonas ut |
| 8 | 1:18 | Klipp mellan två nästan lika bilder av lilla dinon | Inte rättat | Kräver en ny kamera, och de är låsta. Förslag: gå klart närmare i det andra klippet |
| 9 | 1:30, 1:42, 1:54 | Räkningen sker i helbild | Inte rättat | Det är Malin som räknar, och helbilden visar att gungan svarar |
| 10 | 0:57 | Plankan ligger bakom lilla dinons huvud | Inte rättat | Plankans läge är handlingen, och kameran är låst |
| 11 | 0:16–0:19, 1:02–1:06 | Nästan stillastående | **Rättat** | Rosa dinon vickar på huvudet och svansen, lilla dinon nickar till. Tiderna är desamma |
| 12 | 1:52 | Tredje stenen hänger kvar i 1 s | Inte rättat | Pausen är menad (de två första faller direkt), och tiderna är låsta |
| 13 | flera | Vassens kant och horisonten bakom rosa dinons huvud i närbild | Inte rättat | Vassen flyttades redan i natt. Flyttas den mer försvinner den ur helbilderna. Granskaren var osäker |
| 14 | 2:24 | "åkte högst upp" sägs i närbild | Inte rättat | Hoppet upp syns i klippet före. Kräver ny tid eller kamera |
| 15 | 0:45, 2:24 | Rosa dinons bortre öga är halvt genomskinligt | **Rättat** | Som nr 4 |
| 16 | 0:34 | Frukten ligger redan på plankan efter klippet | **Rättat 26/12**, se sist | Handling |
| 17 | 2:00 | Gungan börjar av sig själv | **Delvis** | Rosa dinon hukar tydligare precis innan, så att det syns att hon trycker till. Starten är densamma |
| 18 | 0:26 | Plankan tippar 0,7 s efter landningen | Inte rättat | Tid. Den stilla stunden är skämtet |
| 19 | 1:33, 2:23 | Repliken kommer ca 1 s efter rörelsen | Inte rättat | Tid och repliker är låsta |
| 20 | 1:32–1:37 | Himlen är rosare i den låga kameran | Inte rättat | Kameran ser högre upp i samma himmel |
| 21 | 0:15 | Dammens kant möter rosa dinons mun | Inte rättat | 0,3 s. Dammen syns i 20 klipp, och en flytt ändrar alla |
| 22 | 1:25 | Kritan skärs av bildkanten | Inte rättat | Så kommer den in i alla filmer |
| 23 | 2:20 | Trollsländan vänder nästan på stället | Inte rättat | Så flyger en trollslända. Den gemensamma flygkoden är inte min |
| 24 | 2:23, 3:03, 3:05 | Tre klipp under 0,8 s | Inte rättat | Tid |
| 25 | – | Moln i introt men inte sedan | Inte rättat | Introt är låst |

**Räknat:** 9 rättade, 1 delvis, 15 kvar.

**Så är det gjort:** bara klippen med ändringar är omrenderade och insatta. Resten av filmen är kopierad utan omkodning. Basens ansikten (`dinon-sitter-fast/bas.html`) är frusna, så ögonen ändras i `index.html` när sidan laddas. Scenens `smal(t)` i `film.js` säger var det bortre ögat får gömmas.

**Kontrollerat efteråt:** samma längd (206,13 s, 6 184 bildrutor) och exakt samma ljud (samma MD5). Alla bildrutor utanför de insatta klippen är identiska med den förra filmen. De ändrade ställena är sedda i 6 bilder per sekund (`st/gk-a.jpg` till `gk-l.jpg`).

`qa-film.sh`: −14,4 LUFS, topp −1,5 dBFS, inget fryst eller tyst. Den flaggar den svarta bilden kring prenumerera-kortet (ska vara där) och `boil film` 185–186 s, samma ställe som i omgång 2: stocken tippar fort precis före ett klipp.

**Kvar att veta om ljudet:** filmen använder `tindra-1` och `tindra-2`, som `assets/ljud/effekter/README.md` kallar platshållare (använd `tindra-3` eller `-4`). De är inte bytta, eftersom ljudet var låst.

#### Miniatyren (utkast, inte sett av Sanna än)

`thumbnail/miniatyr-dinoland.png` och utan text `thumbnail/miniatyr-utan-text.png`. Bilden är gjord i Google Flow (0 krediter) med två bilder ur filmen som förlaga. Alla varianter ligger i `thumbnail/flow/`, vald är `scene-03-v1`, förminskad till 89 % så att hela svansen syns bredvid panelen. Taggarna är gula, som lilla dinon (avsnitt 1 har mörkrosa).

```bash
node thumbnail/rendera.mjs
```

Den delade mallen `verktyg/miniatyr-dinoland.html` är inte ändrad. Raden för avsnitt 4 står i `rendera.mjs` och kan flyttas dit när bilden är godkänd.

### Kommandon

```bash
LK_KODA=1 LK_FPS=30 UT=produktion/da2/dinorna-gungar/dinorna-gungar-dalen.mp4 bash produktion/da2/dinorna-gungar/rendera-snabb.sh
```

Från repots rot. `dinorna-gungar-snabb.mp4` är filmen med den gamla platsen.

### Kontroller

- **Med `&utandal`:** sex jämförda bilder är exakt lika filmen före omgången. Nattens ändringar ligger bara i dalens block, så de jämfördes inte igen. Rättningarna efter granskningen (tabellen ovan) gäller även `&utandal`.
- **`dinorna-gungar-dalen.mp4`:** samma längd (3:26) och exakt samma ljud som `dinorna-gungar-snabb.mp4`. `qa-film.sh` flaggar bara den svarta bilden före prenumerera-kortet och kortets slut, som ska vara där.
- **Bilden:** alla 61 kameror bredvid den gamla platsen (`st/dal-fore-efter-1.jpg` till `-3.jpg`). Introt, slutet och alla klipp i täta bilder, 6 per sekund, genom hela filmen (före den sista ändringen, bäcken): inget går genom klippan, plankan eller marken.
- **Klippen** ligger på samma bildrutor som i den förra filmen, och figurernas rörelser är desamma.
- **Vinden och vattnet:** 150 bildrutor i följd (14,5–19,5 s) mätta i vassen och dammen. Rörelsen är jämn, utan hopp.
- **Full storlek:** 13 stillbilder i 1920 × 1080 före rättningarna och tre efter (1.2, 1.3 och 6.1). Klippan är skarp, och stället där ormbunken är suddad syns inte.

**Inte kontrollerat:** hela filmen är inte renderad eller sedd i 1920 × 1080, bara stillbilder. Ingen har sett den uppspelad med ljud efter rättningarna.

## Sannas sex punkter 25/12

| Tid | Sanna | Ändrat |
|---|---|---|
| Hela | "polish light and filter" | Varmt ljus uppifrån vänster och en svag sval skugga i kanten i stället för den bruna vinjetten. Tunt dis mellan klippan och gungan, gräsgröna skuggor och lite mer färg. `&ljus4=0` visar det gamla ljuset |
| 0:35 | "make fruit red and look more like frut" | Röda bär med stjälk och blad (`bilder/frukt.png`, Flow, 0 krediter, `jobb-frukt.json` + `frukt.py`). Juicen är också röd |
| 1:44, 2:11 | "raise mouth a bit" | Munnen flyttad mot nosen på båda dinorna, i hela filmen (`lyft()`: rosa 0,24, lilla 0,42) |
| 2:36 | "sit on head instead of nose" | Trollsländan sitter på rosa dinons huvud (`RKRONA`, `PLATS.rosa`), i egen närbild |
| 3:02 | "polish animations and look for improvements" | Trollsländan smyger närmare i två ryck, rosa dinon hukar sig och kniper med ögonen (> i stället för en båge), tittar efter den när den byter till lilla dinon. Den långa stilla väntan är borta och skrattet är lugnare |

Det bortre ögat på rosa dinon syns nu helt eller inte alls när `smal` är på (förut en grå fläck vid 2:41 och 3:06).

**Kontroll 25/12:** `dinorna-gungar-dalen.mp4` (06:39) är filmen med de sex punkterna, `-forra.mp4` är den Sanna kommenterade. Samma längd (206,1 s) och −14,4 LUFS. Ljudet är oförändrat utom vingarna 181–182,5 s, som följer den nya flygvägen. `qa-film.sh` flaggar bara svart runt prenumerera-kortet. Inga glidande fötter i bild, ingen står still i 3 s. Inte sedd i 1920 × 1080.

## Druvor och vind 25/12 (kväll)

| Tid | Sanna | Ändrat |
|---|---|---|
| 0:30, hela | "create new red fruit graphics, maybe more like a grape klase" | Frukten är en liggande klase röda vindruvor med vinblad (`bilder/frukt.png`, Flow med avsnitt 1:s klase som förlaga, 0 krediter). Två klasar i gräset, den andra spegelvänd och lite närmare kameran, så att båda syns bakifrån (0:22). Bären som byttes ut ligger i `bilder/original/frukt-bar.jpg` |
| 1:33, hela | "subtle rustle of bg elements such as wave in wind" | Dalens vind är 2,2 gånger starkare (`DALEN.vind(2.2)`, prova med `&vind4=`). Vassens toppar rör sig 7–8 bildpunkter i 960 × 540 (förut knappt 4), ormbunkarna 8–11, palmerna vid horisonten 3. Tuvorna vid stenarna stod still förut och vajar nu också. Klippan och rötterna står still |
| 1:56 (gamla kortet) | "bushes, they look just placed" | Inga lösa buskar finns kvar sedan flytten till dalen. Fyra ensamma grästuvor mitt på ängen är borttagna. Gräset växer i stället vid blommans fot och intill druvorna |

Röst, ljud, tider, kameror och rörelser är orörda. Miniatyren visar ingen frukt och är inte ändrad.

**Kontrollerat:** `dinorna-gungar-dalen.mp4` har samma längd (206,13 s, 6 184 bildrutor) och exakt samma ljud (samma MD5) som filmen före, `dinorna-gungar-dalen-fore-druvor.mp4`. `qa-film.sh` flaggar bara svart runt prenumerera-kortet. Kastet och 1:33 är sedda i täta bilder ur den färdiga filmen, och vinden är mätt i 15 bilder/s: högst en halv bildpunkt per steg, inga ryck. Inte sedd i 1920 × 1080.

`../platser/dal.js` har fått `vind(k)` och `vaja()`. Med styrka 1, som alla andra avsnitt har, är sex provbilder i `dal.html?vind` identiska med den gamla koden.

## Lilla dinons gränser (mätta 24/12)

| Led | Går bra | Här slutar det |
|---|---|---|
| `neck_01`, framåt och bakåt | ±20° | vid ±40° trycks huvudet mot rygg och bröst |
| `neck1`, framåt och bakåt | ±40° | |
| `neck1`, åt sidan | ±60° | |
| `chest` | ±10° | vid ±20° lyfter eller glider framfötterna (`framStill()` håller dem kvar när hon lutar sig) |
| `hips` | ±10° | vid ±20° tippar hela kroppen |
| benens nedre led | ±60° | |

## Krediter (ElevenLabs)

| Körning | Krediter |
|---|---|
| Malin, en tagning, 1 510 tecken | ca 1 510 |
| Sex bilder à ca 250 (rund sten 2 ggr, viktsten, blomma, bark, trä) | ca 1 500 |
| **Summa** | **ca 3 000 av 6 000** |

Räknat ur tecken och bilder. Nyckeln får inte läsa saldot.

## Kontroller 24/12 (omgång 2, 30 bilder/s)

- **`qa-film.sh`:** två rader. Den svarta bilden mellan kritringen och prenumerera-kortet (och kortets sista bilder) ska vara där. `boil film` flaggar 185–186 s, men det är stocken som tippar fort precis före ett klipp. Dinorna har ingen line boil, medianen är 0,0 px/s.
- **Glid:** inget med fötterna i bild. Två rader vid 0:03–0:04 gäller språnget innan rosa dinon syns.
- **Huvudryck:** satserna och landningarna i hoppen (0:14, 0:25, 0:39, 0:55, 0:57), lilla dinon utanför bild (0:59) och 3 cm runt klippet vid 2:59.
- **Stillhet (`stillakoll.py`):** sex pass på 3 s där huvudet rör sig under 2° (0:15 och 1:03 för rosa dinon, 1:01, 1:04, 1:26 och 1:54 för lilla). Då andas de, och svansen och ansiktet rör sig.
- **Repliker:** alla 33 hörs när whisper lyssnar på den färdiga mixen, även med gungets nya ljud.
- **Täta bildremsor:** gungturen, vändningarna i gräset, hej då-bilden och trollsländans platser är genomgångna med 0,1–0,33 s mellan bilderna.

**Inte kontrollerat:** ingen har lyssnat på mixen, bara mätt den (−14,4 LUFS som avsnitt 2, topp −1,5 dBFS). Filmen är inte sedd i 1920 × 1080, och rörelsen är granskad i bildremsor, inte uppspelad.

## Att putsa härnäst

1. Lyssna på mixen, särskilt om de tysta dunsarna i gungturen (2:00–2:16) känns lagom.
2. Se filmen i 1920 × 1080 före slutrenderingen, särskilt viktstenarnas kontur i närbild.

## Räkneanimationen borta (25/12 kväll)

Sanna 25/12: *"Ta bort den"* om siffran 3 vid 1:56, som i Dinoland 2, 3 och 5.

- **Siffrorna 1, 2 och 3** (klistermärkena uppe till vänster vid 1:30, 1:41 och 1:53) är borta: raden med `klistermarke(…)` i overlayen är struken.
- **Den gula kanten runt stenarna** som tändes på varje räkneord och lyste till 2:00 är släckt (`l = 0` i stenarnas uppdatering; `lysV(i, t)` tänder den igen). Det var samma räkneanimation, och Dinoland 2 fick sin gula kant borttagen samtidigt som siffran.
- **Kvar:** stenen växer till lite på sitt räkneord (10 %), och Malin räknar som förut.

**Så är det gjort:** bara 1:30–2:00,5 är renderat om (`--fran 90 --till 120.5`, 915 rutor) och insatt i filmen från 18:19. **Kontrollerat:** samma längd (206,13 s, 6 184 rutor) och exakt samma ljud (samma MD5). Bildark vid varje sten och vid skarven 2:00,5: inga siffror, inga gula kanter, ingen skillnad över skarven. Inte sedd i rörelse.

## Putsning 26/12: bild och rörelse, och förslag att välja bland

Sanna 26/12: *"fundera över hur denna video animation design och story kan förbättras"*. Genomgången gav en lista. Det som inte rör berättelsen, replikerna eller längden är gjort i en ny förhandsvisning. Resten står som förslag längst ner och väntar på Sannas val. Filmen före ligger kvar som `dinorna-gungar-dalen-fore-puts.mp4`.

### Gjort (allt i `film.js`, inget i `platser/`)

| Vad | Varför | Så är det gjort | Av med |
|---|---|---|---|
| **Klippan blekare** | Lilla dinon och de grå stenarna försvann mot klippan (fonden ska ligga bakom i valör, regel 5) | Klippans två bilder får en varm ljus ton över sig, 30 %. 45 % provades och blev urtvättat | `&klipp4=0` |
| **Stocken är en stock** | Den såg ut som en sågad planka | Kluven stam: plan ovansida som förut, rundad bark under med två bulor och en kvist, ändarna lätt avsmalnande med ljust ändträ. Ovansidan och vridpunkten är desamma, så allt som står på den står som förut | `&stock4=0` |
| **Tyngd i gunget** | Gungturen var stel: dinorna satt som fastlimmade | Den som är nere trycks ihop när änden tar i gräset (rosa 7 %, lilla 6 %) och sträcker sig när hon skjuter ifrån. Lilla dinon lättar 5 cm från stocken när den tvärstannar där uppe och landar mjukt med armarna ut. Huvudet kommer 0,07 s efter kroppen, svansarna släpar hälften mer. Rosa dinon lutar inte längre hela kroppen i gunget, för då lyfte framtassarna 3 cm till. Gungets takt och höjd är orörda (lugn rörelse, inte studsig) | `&tyngd4=0` |
| **Sned bild i gungturen** (2:09–2:11) | Nästan halva filmen är samma helbild från sidan | Mitten av gungturen ses snett från rosa dinons håll, samma sida om stocken, båda i bild. Ett rakt klipp in och ett ut på samma tider som förut | `&sned4=0` |
| **Halvnära på glada rosa dinon** (0:16–0:19) | 0:14–0:21 var 7,6 s helbild där nästan inget rörde sig | Under "Rosa dinon är tung." syns hon halvnära, sedan helbilden igen när hon försöker gunga | `&utsnitt4=0` |
| **Frukten landar stort** (0:41) | Fångsten hände litet i helbild | Kastet i helbild, klipp vid bågens topp till halvnära: klasen faller in uppifrån, går framför nosen och krymper in i munnen (förut föll den bredvid och bakom kinden, det syntes inte i helbild) | `&utsnitt4=0` |
| **Rosa dinon sitter på stocken** (0:59 och framåt) | Framtassarna hängde ca 15 cm över stocken i hela filmen (mätt i scenen), och det syntes i de nära bilderna | Sittposen lutar 0,32 i stället för 0,5, så att framtassarna når ner. Posen är avskriven ur avsnitt 6, som inte är ändrat | `&sitt4=0.5` |
| **Luringen läses** (3:01–3:02) | Trollsländan hängde högt över rosa dinon, så det syntes inte vem hon tänkte landa på | Hon sjunker för varje ryck och hänger till sist strax över hjässan innan hon pilar iväg. Hon nuddar inte | `&lur4=0` |

Inga tider är flyttade: samma repliker, samma effekter, samma längd.

**Så är den renderad:** `LK_KODA=1 python3 produktion/da2/hel.py dinorna-gungar --ut <ny fil> --snabb --intro` (175 s). Bilden utan intro och kort ligger i `dinorna-gungar-dalen-bild.mp4`; en ändrad bit läggs in i den med `--i`.

**Kontrollerat i den färdiga filmen:** 206,13 s och 6 184 rutor som förut, −14,5 LUFS, topp −1,5 dBFS. `qa-film.sh` flaggar bara svart runt prenumerera-kortet. Ljudet skiljer sig från förra bara med komprimeringsbrus (ca 40 dB under), utom kortet som är 1,5 dB starkare (den gemensamma nivån +10 dB i `hel.py`). Druvorna är sedda ruta för ruta, och 0:15–0:19, 0:39–0:43, 0:58–1:01, 2:00–2:17 och 3:00–3:04 i 6–8 bilder per sekund. Framtassarna är mätta i scenen.

**Inte kontrollerat:** filmen är inte uppspelad i realtid, ingen har lyssnat, och den är inte sedd i 1920 × 1080. Framtassarna är ca 4 cm över stocken på de ställen som mättes med lutningen 0,34; vald lutning är 0,32.

### Förslag som väntar på Sanna (berättelse, repliker, klipp)

1. **Lilla dinon hoppas.** Efter varje sten gör hon en liten förväntansfull gungrörelse och tittar på rosa dinon. Nu väntar båda bara på kritan i akt 2.
2. **Rosa dinon ropar på hjälp.** När lilla dinon blir ledsen kunde rosa dinon ropa, så att kritan kommer för att en kompis bad om det. Kräver en ny replik av Malin eller ett nytt läte.
3. **Kortare väntan vid 0:14–0:21.** Med det nya utsnittet är den mindre stilla, men biten kan kortas 1–2 s om repliken flyttas.
4. **Druvklasen i förgrunden** ligger kvar hela filmen. Rosa dinon kunde äta den i slutet, eller så tas den bort efter fruktscenen.
5. **Gungturen är belöningen men är 19 s mot trollsländans 52 s.** Musiken lyfter inte heller där. Förslag: några sekunder till gunga och en ljusare musikslinga (ingen ny musik, något ur Dinolands tema).
6. **"Rosa dinon lyfter en liten bit"** → "åker upp en liten bit", bara om repliken ändå spelas in om.
7. **Flytta gungbrädan 2–3 m från klippan**, om den blekare klippan inte räcker. Det rör den delade dalen och går genom sessionen för enhetlig design.

## Sannas punkt 26/12 (renderat 27/12: `dinorna-gungar-omg8.mp4`)

**0:34, "more seamless transition between scenes".** Förut klippte filmen från rosa dinon på stocken till rosa dinon i gräset, vänd åt andra hållet, med en frukt som redan låg på plats. Nu händer allt i bild:

1. Efter "båda sidorna" kommer helbilden. Hon hoppar längs stocken och ner i gräset vid högra änden, och vänder sig i luften. Klippet till den närmare bilden ligger 60 % in i hoppet, med samma bana före och efter. Stocken svänger tillbaka mjukt när hon lämnat den.
2. Den ena druvklasen ligger i gräset vid högra änden från filmens början. Hon böjer sig, tar den i munnen, tar ett litet skutt fram och lägger den på stocken medan Malin säger *"Kanske kan en frukt sitta på andra sidan?"*

[Före och efter](st/sanna-26-dec-7-mjukt-klipp.jpg). Koden: `AV4`, `ner4`, `ZN`, `paAnden`, `iMun` och `FX.tag` i `film.js`.

**Mätt i klippet vid 0:36:** läge 14 cm och vridning 11 grader mellan 0,02 s före och efter. Det är hoppets egen fart, inte ett hopp i klippet. Vändningen är lugnad: högst 290 grader/s mot förut 420, för hon vrider sig lite redan på stocken, är längre i luften (0,72 s) och rätar upp sig i skuttet fram. Sedd i 15 bilder per sekund. Frukten går inte genom stocken eller marken, och huvudet går fritt från stockänden.

**Klippet efter, nu 0:41** (förut 0:38, då hon bytte sida i klippet): hon skuttar in bakom stocken och vidare åt vänster, och klippet ligger 60 % in i skuttet. I nästa bild kommer hon in från höger bakom stocken i samma riktning, tar ett skutt ut förbi änden och vänder sig mot stocken i ett sista skutt (högst 290 grader/s). Biten mitt på stocken hoppas över i klippet, så läget skiljer 4,3 m men riktning och rörelse går vidare. Blomman ritas framför henne medan hon är bakom den (`blomFram`). Koden: `XB`, `u1`, `u2`, `i3`.

**Kontroller:** glidkollen flaggar 13 rader för rosa och 3 för lilla dinon (förut 10 och 8). En rad ligger i de ändrade scenerna: 0:38,8 (36 mm), när hon tar sats för skuttet. Resten är små rader (högst 78 mm) i gungscenerna, som inte är ändrade, bara flyttade i tid. Stillakollen har samma enda rad som förut. Ljudkollen: inga krockar i de ändrade scenerna; de nio som finns ligger i scener som inte är ändrade.

**Längden är ny** (204,1 s före kortet, 4,7 s längre), så hela filmen måste renderas om. Kommandot står i [LAGE.md](../LAGE.md). Kapitlen i `youtube.md` gäller den gamla filmen. När den nya är renderad: 0:36 En flygande frukt!, och alla kapitel efter det flyttas 5 s. De tre första är som förut.

## Sannas två punkter 27/12 (`dinorna-gungar-omg9.mp4`)

Skrivna på versionen från 26/12; tiderna här är filmens nya. Längden är oförändrad (204,1 s före kortet), så bara 0:56–1:34 är renderat om och insatt i `dinorna-gungar-omg8-bild.mp4`.

- **1:00 (hennes 0:58), "turn face to camera":** lilla dinon stod i profil när Malin säger hej. Det lilla skuttet när hon stannar landar nu vänt 34° mot kameran, och hon tittar rakt mot oss från strax före klippet till halvbilden och hela repliken ut (`KAMMAL` 0,95). Båda ögonen syns.
- **1:23–1:27 (hennes 1:22), "not sad thats too much, maybe just frustrated or tired or annoyed":** lilla dinon har en ny min, `UTL.trumpen` (ritas i `index.html`): nästan vågräta bryn, rak mun, runda kinder. Inga ledsna bryn och inga blanka ögon. Hon trummar med tårna och vickar på svansen i stället för att hänga med huvudet. Samma min tonar bort när kritan kommer (1:29). Rosa dinon ser också mindre bekymrad ut (1:27). Lätet `lilla-ledsen-1` är bytt mot `pip-dino-trott-1`.
- **Inte ändrat:** Malins replik *"Åh. Ingen gungtur för lilla dinon."* är inspelad med taggen [sad]. En ny tagning kostar krediter och väntar på Sannas ord.

Glidkollen: samma 13 och 3 rader som förut, ingen i de ändrade bilderna.

## Sannas två punkter 27/12 eftermiddag (`dinorna-gungar-omg10.mp4`)

*"reduce swaying bg elements , dont animate the trees in far away horisont"* (1:08) och *"we dont neeed the sway of grass and bg plants, remove it"* (2:25). Gäller hela filmen: `DALEN.vind(0)` i `film.js` stänger av vinden i träd, gräs och växter, bara i det här avsnittet (`../platser/dal.js` är orörd). Blomman vajar inte heller av sig själv, men böjs fortfarande av gungbrädan. Vattnet glittrar som förut. Tider, röst och ljud är orörda.
