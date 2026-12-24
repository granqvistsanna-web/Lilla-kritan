# Inspelning den 28 december (spår B)

ElevenLabs-kontot är tomt till **28 dec ca 16.07**. Sanna 24/12: *"Wait until the 28th"*. Sex manus är godkända (*"Record the 11"*) men inte inspelade.
**092 är inte godkänt** och spelas inte in. Titlarna är förslag, inte godkända. Ingen modersmålstalare har granskat språket.

| Film | Repliker | Tecken ca | Röst |
|---|---|---|---|
| 091 pl | 37 | 1 535 | Julia |
| 078 de | 63 | 2 852 | Mama |
| 078 pl | 63 | 2 471 | Julia |
| 098 de | 28 | 1 118 | Mama |
| 098 pl | 28 | 1 030 | Julia |
| 058 de | 65 | 2 535 | Mama |

Summa ca 11 500 tecken. Spår B har använt 10 011 av taket 27 000.

## 1. Spela in och dela (alla sex)

`spela-in.sh` hoppar över tagningar som redan finns, så den tar bara de sex. `dela.sh` delar vid pauserna och lägger varje replik på −3 dBFS.

```bash
bash produktion/youtube/inspelning-2026-12-28/spela-in.sh
```

```bash
bash verktyg/rendera-plats.sh bash -c 'for x in "091 pl" "078 de" "078 pl" "098 de" "098 pl" "058 de"; do bash produktion/youtube/inspelning-2026-12-28/dela.sh $x; done'
```

Sedan `qa-uttal.py` på varje röstmapp (tyska: skillen `tysk-ljudkoll`). Lyssna extra på: *Psst* och *Ciii* (078: 44a), *pyr, pyr, pyr* (098 pl: 09).

## 2. Kvar per film när rösten finns

Ordtid = tystnadens slut före ordet (`silencedetect=n=-35dB:d=0.06`, whisper ord för ord som kontroll).

**091 pl** (fframes, renderas lokalt). Titeln (*Piesek buduje plac zabaw*) och hundens ljud är klara.
1. `ORDTID.pl` i `fframes/rader-v2.mjs`: `DROM` (06: *piaskownicą*, *zjeżdżalnią*), `TAL` (36: jeden, dwa, trzy, cztery), `HEJDA` (41: de fyra *Pa, pa*).
2. `node avsnitt/091-…/fframes/rader-v2.mjs --sprak pl`
3. I `fframes/`: `bash ../../../verktyg/rendera-plats.sh cargo run --release -- --sprak pl render -o ../film/scen-091-pl.mp4`, sedan `film/satt-ihop.sh --pl`.

**078 de och pl** (three.js, molnet). Växeln, ljuden och `satt-ihop.sh --de/--pl` är klara. Ingen titel i bild i den här filmen utöver bokens egen: kontrollera omslaget i stillbilderna.
1. `node verktyg/rostdata.mjs avsnitt/078-raven-och-paraplyet-i-boken --sprak de` (och `pl`).
2. `ORD` i `storyboard/rader.mjs` (nu `null`): `tal` (41: tre räkneord), `farg` (49: fyra färger), `kojan` (34: *Blätterhütte*, *domek*).
3. Stillbilder, push, `molnrender.sh …/scener/boken --bitar 10 --de`, `satt-ihop.sh --de`.

**098 de och pl** (three.js, molnet). Växeln, titelförslagen (*Der Traktor hilft dem Pferd*, *Traktor pomaga konikowi*) och `satt-ihop.sh` är klara.
1. `node verktyg/en-tid.mjs avsnitt/098-…/de/langder.json assets/ljud/roster/traktorn-drar-loss-vagnen-i-boken-de assets/ljud/roster/traktorn-drar-loss-vagnen-i-boken` (och `pl`).
2. `ORD` för rad 17 i `scener/hagen/hagen.js` (nu `null`): *raus*, *udało się*.
3. Stillbilder (första gången titeln syns på tyska och polska), push, molnet, `satt-ihop.sh --de`.

**058 de** (2D, molnet). Växeln, björnens *Hallo!* och `satt-ihop.sh --de` är klara. Följer den svenska v2 (65 repliker, med 34b och 35b).
1. `node verktyg/rostdata.mjs avsnitt/058-pandan-leker-ute --sprak de`
2. `DAR` (19, 20, 24: *da!*) och `GUNG` (16b, 46: de två *Schaukel*) i `storyboard/rader.mjs` (nu `null`).
3. `DE=1 node avsnitt/058-pandan-leker-ute/storyboard/bygg.mjs` skriver `rader-de.json`.
4. Introt med pandan är renderat 24/12: `produktion/youtube/bilderbok-intro/intro-de-pandan-pim.mp4` (5,2 s, som de andra tyska; filmen ligger lokalt, inte i git).
5. Stillbilder, push, molnet, `satt-ihop.sh --de`.

Alla: `qa-film.sh` och `qa-uttal.py --sprak <l>` på filmen, svenska filmens md5 oförändrad, kort `NNN-<l>` på feedbacksidan. `dump.mjs <scenmapp> <ut.json> sv,en` före och efter ändringar visar att de färdiga språken är orörda.

## 3. Omtagningar i det som redan är inspelat

En film som behöver en omtagning laddas inte upp. Tre tagningar per rad, i samma tagning som grannraderna, sedan `qa-uttal.py` på de nya filerna.

| Film | Rad | Text | Varför |
|---|---|---|---|
| 099 de | 03-ritar-nagot-runt | Der Malstift malt was Rundes. Was wird das wohl? | *Malstift* har tyngden på *stift*: MAL 69 dB, stift 77 dB (−12,4, tyska röster −2,6 till 4,8). I rad 11 och 13 mäter samma ord rätt |
| 099 de | 32-hej-da-lila-dinon | Tschüss, lila Dino! Bis bald! | *ü* låter som *i* (−5,8), samma fel som gjordes om i 075. Ta den i samma omgång |

Efter omtagningen av 099 de: `node avsnitt/099-dinon-och-agget-i-boken/fframes/rader-v2.mjs --sprak de` (längderna mäts om), sedan rendering, `film/satt-ihop.sh --de` och QA. Filmen är inte renderad än.

Kollat och lämnat i 099 de: 05 *Dino* (tonen toppar på DI), 27 *Schlafenszeit* (vanlig frågemelodi), 25c (slutet på *Freund* återställt ur tagningen 24/12). 099 pl: inga omtagningar, osäkrast är *robimy* i rad 29.
