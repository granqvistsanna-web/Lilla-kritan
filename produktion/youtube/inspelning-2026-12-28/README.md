# Inspelning den 28 december (spår B)

> **Raderna är ändrade 27/12 och godkända av Sanna.** Tre nya: `d01-ser-inget`, `d02-visar-vagen`, `d03-titta-ut`, i Sannas egna ord 27/12: *"ja, alla tre replikerna är godkända"*. `c12` och `c13` är bara flyttade, till direkt efter `c02`. `rost.txt` har nu 28 rader, 1 187 tecken i en tagning. Taket är fortfarande 2 000 tecken med omtagningar: ta bara om enstaka rader. Inspelningen 28/12 är fri att göra.

**103 på tyska är struken (Sanna 27/12: *"Ja, stryk den"*).** 103 är arkiverad på svenska, engelska och polska. Inga omtagningar, ingen rendering och ingen film av 103 de, även om den står i listorna nedan.

**Hela kön på ett ställe (alla spår, tillagt 25/12):** `alla.py` i den här mappen listar allt som ska spelas in den 28:e. Utan argument visar den bara kön, med `kor` spelar den in det godkända i ordning. Den använder samma filnamn som skripten nedan och hoppar över det som finns, så **kör listan utan argument innan något spelas in med andra kommandon**.

```bash
python3 produktion/youtube/inspelning-2026-12-28/alla.py kor
```

**Budgeten är snävare än tabellerna säger:** spår C är 13 501 tecken med radbrytningarna, inte 12 727. Med alla omtagningar i kön (en tagning av 068, 046, 059 och 063, tre av de enstaka raderna) blir det 10 011 + 34 977 = 44 988 av de 45 000 (110 och 114 ligger utanför). Fler omtagningar kräver ett nytt ja från Sanna.

ElevenLabs-kontot är tomt till **28 dec ca 16.07**. Sanna 24/12: *"Wait until the 28th"*. Nio manus är godkända men inte inspelade: sex ur *"Record the 11"* och 092 på tre språk (*"approve the 092 scripts"*, 24/12).
Titlarna är godkända av Sanna 24/12 (listan i `sprakkontroller-2026-12-24-b.md`). Ingen modersmålstalare har granskat språket.

## Teckenbudget (omräknad natten till 25/12)

Tecken = det `eleven-tagning.py` faktiskt skickar (taggar och radbrytningar räknas med), mätt ur manusen som de står nu. De tidigare talen (ca 19 500) var uppskattade utan radbrytningarna.

| Ordning | Film | Repliker | Tecken | Röst |
|---|---|---|---|---|
| 1 | **omtagningar** 099 de (2 rader), 103 de (3 rader) och 099 pl (1 rad), tre tagningar | 6 × 3 | 807 | Mama, Julia |
| 2 | 091 pl | 37 | 1 493 | Julia |
| 3 | 078 de | 63 | 2 858 | Mama |
| 4 | 078 pl | 63 | 2 411 | Julia |
| 5 | 098 de | 28 | 1 133 | Mama |
| 6 | 058 de | 65 | 2 573 | Mama |
| 7 | 092 en | 75 | 2 822 | Shanny |
| 8 | 092 de | 75 | 2 941 | Mama |
| 9 | 092 pl | 75 | 2 620 | Julia |
| 10 | 098 pl | 28 | 1 004 | Julia |
| | **Summa** | | **20 662** | |

- **Taket är 20 700** (höjt från 19 900 av Sanna 25/12: *"raise the books cap to 20,700 and use the first title proposals"*). Allt på listan är 20 662, så **098 pl spelas in**, sist av böckerna. Omtagningarna går först, för de gör tre nästan färdiga filmer klara (099 de, 103 de och 099 pl).
- **Kvar att göra om nya rader i:** 38 tecken. Räcker de inte: sluta och skriv upp raden, höj inget själv.
- **De godkända 45 000 gäller fortfarande för allt tillsammans:** 10 011 använda + 12 727 (spår C) + 20 662 (böckerna) = 43 400. Alltså ca 1 600 kvar till alla omtagningar, även de i äldre filmer (703 tecken om första tagningen blir bra) och `022-pl`.
- **114 Kaninens dag (svenska, Malin) ligger utanför de 45 000:** Sanna godkände högst 3 300 tecken till den 25/12 (*"Approve 3,300"*): 2 173 för de 71 replikerna i fem tagningar och resten till omtagningar. Dagens tak är alltså 48 300. Planen står i `avsnitt/114-kaninens-dag/inspelning.md`, och 114 spelas in efter omtagningarna.
- **Dinoland 7 (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände högst 2 000 tecken den 25/12 (*"Ja, med Malin"*, *"den 28e"*). En tagning är 1187 (28 rader sedan 27/12). Dagens tak är alltså 50 300. **Schemalagd kl. 18.00** (`dinoland-7-malin-28-dec`, Sanna: *"Ja, schemalägg"*): jobbet spelar in om tagningen saknas, delar och bygger grovfilmen. Tagningen heter `produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3`: finns den, spela inte in igen. Stegen efteråt står i `produktion/da2/dinon-och-flygdinon/efter-inspelningen.md`. **Klart 28/12 kl. 18.30:** tagningen spelades in av kön kl. 17.06 (1 187 tecken, inga omtagningar, 813 kvar av de 2 000), är delad till `rost/` och ligger i grovfilmen (3:12 med introt), som är upplagd under Att granska som `dinoland-7`.
- **Tyska ABC H (Mama) ligger också utanför:** Sanna godkände högst 3 000 tecken till den 25/12 (*"Yes, record H"*). Dagens tak är alltså 53 300. **Schemalagd kl. 20.30** (`tyska-abc-h-mama-28-dec`), efter allt annat i kön. Ligger inte i `alla.py`, för den spelas in rad för rad. Kommandon och kontroller: `produktion/youtube/alfabet/abc-de/inspelning.md`.
- **115 Älgens vecka (svenska, Malin) ligger också utanför:** Sanna godkände inspelningen den 25/12 (*"Yes, record 115"*): en tagning på 1 539 tecken, plus sex korta upptäcktsrepliker (*"Titta, en ryggsäck!"* m.fl., 152 tecken till, alltså 1 691) som Sanna godkände samma kväll (*"Ja, spela in dem"*). **Den 26/12 godkände Sanna berättelsens åtta repliker** (*"Godkänn replikerna"*, *"Ja, lägg till de nya replikerna i 115"*): sju nya rader (06k, 06h, 11s, 19s, 25s, 30s, 37s) och en längre rad 43, som ersätter den gamla. Tagningen är nu **70 rader och 2 021 tecken** enligt `alla.py`, en tagning tillsammans med resten. Omtagningar kräver ett nytt ja. Ligger i `alla.py` efter ABC Mix 3; delning och film görs efteråt, inte i kl. 16.30-körningen.
- **118 elefantens nysning (ljudeffekt, inte röst):** Sanna 25/12: *"Gör nysljudet"*, *"vi gör den den 28e lägg till på lista"*. Körs för sig efter `alla.py`, sist i kön: `python3 avsnitt/118-vad-gor-elefanten/gor-nysning.py` (sex korta tagningar, drar krediter utöver tecknen ovan). Sedan whisper, välj två och lägg dem i ljudbanken.
- **118 Vad gör elefanten (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände inspelningen den 25/12 (*"Ja, spela in"*): en tagning på 1 696 tecken. Omtagningar kräver ett nytt ja. Ligger i `alla.py` efter 115; delning och animatik görs efteråt.
- **117 Räven och kaninen gör tvärtom (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände inspelningen den 25/12 (*"Ja, spela in"*): en tagning på 1 562 tecken. Omtagningar kräver ett nytt ja. Ligger i `alla.py` efter 118; delning och animatik görs efteråt.
- **112 Vad gör kaninen (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände inspelningen den 25/12 (*"ja spela in sen 28"*): en tagning på 1 502 tecken. Omtagningar kräver ett nytt ja. Ligger i `alla.py` efter 117.
- **119 Bussen till Sydpolen (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände inspelningen den 25/12 (*"Ja, spela in"*): fem tagningar på sammanlagt 1 966 tecken. Omtagningar kräver ett nytt ja. Ligger sist av det godkända i `alla.py`, efter böckerna; delning och film görs efteråt, i avsnittets egen session.
- **Dinoland 3, 17 nya korta rader (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände inspelningen den 25/12 (*"Ja, spela in"*): en tagning på 398 tecken. Omtagningar kräver ett nytt ja. Raderna är *Ett … Två … Tre!*, *Nu kommer jag!* och två om trollsländan, efter hennes noter 25/12. Ligger i `alla.py` som `dinoland-3 nya rader`. **Schemalagd kl. 19.00** (`dinoland-3-malin-28-dec`, Sanna: *"Ja, schemalägg"*): jobbet spelar in om tagningen saknas, delar, renderar om och lägger filmen under Att granska. Tills de är inspelade står de som text i bilden. Efteråt: dela `rost-2026-12-28.txt` till `produktion/da2/dinon-gommer-sig/rost/`, skriv de riktiga längderna i `rost-langd.json`, ta bort id:na ur `EJ` i `film.js` och rendera om.
- **ABC väska K, S, P och T (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände inspelningen den 26/12 (*"Ja, spela in"*): 24 tagningar, sex per film, sammanlagt 6 940 tecken, en gång var. Omtagningar kräver ett nytt ja. Ligger i `alla.py` som `ABC väska K` … `T`. **B och de sju andra bokstäverna ingår inte i det jobbet.** V, D, G och F ligger sist i kön sedan 28/12 kl. 09 (Sanna 28/12: *"Ja, spela in ABC väska V, D, G och F med Malin i dag, lägg dem i kön före 16.20"*): 24 tagningar, 7 022 tecken, en gång var, bara inspelningen. Spelas in av kl. 16.30-körningen, som kör hela kön. Schemalagt kl. 17.20 (`abc-vaska-malin-28-dec`, Sanna 26/12: *"Ja, schemalägg"*): delar, kontrollerar och lägger rösten i filmerna, och spelar in det som eventuellt saknas.
- **125 Älgen dukar till fika (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände animatiken och inspelningen den 26/12 (*"Approve, queue the voice"*): en tagning på ca 1 340 tecken, 44 rader, sist i `alla.py` (rad 44, *"Hej då, lilla fågeln!"*, lades till samma kväll efter granskningen av animatiken, Sanna: *"fix all"*, och godkänd av henne den 27/12: *"Keep the line"*). Räkneorden spelas inte in, de tas ur `assets/ljud/roster/rakna-snogubbens-knappar/`. Omtagningar kräver ett nytt ja. Delning vid pauserna och filmen görs efteråt, se `avsnitt/125-algen-dukar-till-fika/manus.md`.
- **124 Bussen till Paris (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände den 26/12 att rösten läggs i kön (*"Ja, lägg i kön"*): fem tagningar, en per del, sammanlagt 1 843 tecken (manuset skattade ca 1 340 utan taggar och radbrytningar). Sist i `alla.py` som `124 paris 1/5` … `5/5`. Omtagningar kräver ett nytt ja. Efteråt: `python3 langder.py`, `FIKA` i `paris_vag.rs` och omrendering, se LÄGE i `avsnitt/124-bussen-till-paris/manus.md`.
- **126 Bussen till Köpenhamn och 127 Bussen till Stockholm (svenska, Malin) ligger också utanför de 45 000:** Sanna 27/12: *"Spela in rösten för 126 och 127 28 dec"*. Fem tagningar per film, en per del, 1 864 och 1 900 tecken enligt `alla.py`, en gång var. Omtagningar kräver ett nytt ja. Sist i `alla.py` som `126 köpenhamn 1/5` … och `127 stockholm 1/5` …, och spelas in av kl. 16.30-körningen. **Schemalagt kl. 21.15** (`126-127-malin-28-dec`, Sanna 27/12: *"Ja, schemalägg"*): delar, kontrollerar, räknar om tiderna, bygger en gång för båda filmerna, renderar förhandsvisningarna med rösten och lägger dem under Att granska, och spelar in det som eventuellt saknas. Stegen står i LÄGE i respektive `manus.md`.
- **128 Bussen till Berlin och 129 Bussen till Tokyo (svenska, Malin) ligger också utanför de 45 000:** Sanna 27/12: *"Spela in rösten för 128 och 129 också 28 dec"*. Fem tagningar per film, en per del, 1 891 och 1 928 tecken enligt `alla.py`, en gång var. Omtagningar kräver ett nytt ja. Allra sist i `alla.py` som `128 berlin 1/5` … och `129 tokyo 1/5` …, och spelas in av kl. 16.30-körningen. **Schemalagt kl. 22.30** (`128-129-malin-28-dec`, Sanna 27/12: *"Ja, schemalägg"*): delar, kontrollerar, räknar om tiderna, bygger en gång för båda filmerna, renderar förhandsvisningarna med rösten och lägger dem under Att granska. Är en films förhandsvisning utan röst inte byggd än gör körningen bara delningen och kontrollen för den filmen.
- **130 Bussen till Washington, 131 Bussen till Brasilia och 132 Bussen till Kapstaden (svenska, Malin) ligger också utanför de 45 000:** Sanna 27/12: *"Spela in rösten för 130–132 också 28 dec"*. Fem tagningar per film, en per del, 2 009, 1 995 och 1 995 tecken enligt `alla.py`, en gång var. Omtagningar kräver ett nytt ja. Allra sist i `alla.py` som `130 washington 1/5` …, `131 brasilia 1/5` … och `132 kapstaden 1/5` …, och spelas in av kl. 16.30-körningen. Filmerna är inte byggda än (bygget startade 27/12), så delning, nya tider och rendering görs av avsnittens egna sessioner när förhandsvisningarna utan röst finns. Inget är schemalagt för det.
- **Kritans matte, sex korta filmer (svenska, Malin) ligger också utanför de 45 000:** Sanna 27/12: *"Approve and queue"*. En tagning, 51 rader, 1439 tecken enligt `alla.py`, en gång, sist i kön som `Kritans matte korta`. Delas till `assets/ljud/roster/kritans-matte-korta/`. Räkneorden spelas inte in, och sju rader tas ur 125, så 125 måste vara inspelad och delad innan filmerna byggs. Omtagningar kräver ett nytt ja. Manus: `produktion/kritans-matte/korta/manus.md`.
- **133 Vad gör räven (svenska, Malin) ligger också utanför de 45 000:** Sanna godkände inspelningen den 27/12 (*"Blå, spela in"*): en tagning på 1 572 tecken, 60 rader, en gång. Omtagningar kräver ett nytt ja. Allra sist i `alla.py`. Delning och animatik görs efteråt, i avsnittets egen session.
- Kontrollera kontots kvot före första raden. Spår B hade använt 10 011 före 24/12.

## 1. Spela in och dela

Omtagningarna först (kommandot står i avsnitt 3), sedan de nio filmerna.

`spela-in.sh` hoppar över tagningar som redan finns, så den tar bara de nio, 092 och sedan 098 pl sist (`namn.sh` har ordningen och rösterna). `dela.sh` delar vid pauserna och lägger varje replik på −3 dBFS.

```bash
bash produktion/youtube/inspelning-2026-12-28/spela-in.sh
```

```bash
bash verktyg/rendera-plats.sh bash -c 'for x in "091 pl" "078 de" "078 pl" "098 de" "058 de" "092 en" "092 de" "092 pl" "098 pl"; do bash produktion/youtube/inspelning-2026-12-28/dela.sh $x; done'
```

Delningen jämför varje fil med sin manusrad och säger till när ett ord ligger i fel fil. Kör jämförelsen en gång till på varje färdig mapp, även efter omtagningar, och rätta innan något renderas (session A hittade felet i tre av fyra polska böcker 24/12, och `qa-uttal.py` visade det inte tydligt):

```bash
SPRAK=pl python3 verktyg/dela-tagning.py --kolla <rost.txt> <röstmapp>
```

Sedan `qa-uttal.py` på varje röstmapp (tyska: skillen `tysk-ljudkoll`). Lyssna extra på: *Psst* och *Ciii* (078: 44a), *pyr, pyr, pyr* (098 pl: 09), *Orange!* (092 de: 30, ska låta som färgen).

## 2. Kvar per film när rösten finns

**fframes-filmerna (091 pl, 092 en/de/pl, och 099 de och 103 de efter omtagningen): två extra steg.** Med flera GPU-kontexter (`MaxPerformance`) ritar fframes enstaka rutor fel, 4–15 per film och olika varje gång (mätt av 113, 24/12).
1. **Före renderingen:** `grep ConcurrencyPolicy:: <avsnitt>/fframes/src/main.rs` ska säga `OnePipeline`. Ändrat i 091, 092, 099 och 103 natten till 25/12, inte committat. Renderingen tar ca 1,7 gånger så lång tid, så räkna med det för fem–sex filmer efter varandra (börja med 099 de och 103 de).
2. **Efter monteringen, före uppladdning och `klar`:** rutkontrollen. Titta på varje bild i mappen (rutan före, rutan, rutan efter). Snabba streck och blinkningar är i sin ordning. En del som saknas, byts ut eller har fel storlek: rendera om den biten.

```bash
bash verktyg/rendera-plats.sh python3 avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/kolla-rutor.py <film.mp4> --grans 25 --ut <mapp>
```

Ordtid = tystnadens slut före ordet (`silencedetect=n=-35dB:d=0.06`, whisper ord för ord som kontroll).

**091 pl** (fframes, renderas lokalt). Titeln (*Piesek buduje plac zabaw*) och hundens ljud är klara.
1. `ORDTID.pl` i `fframes/rader-v2.mjs`: `DROM` (06: *piaskownicą*, *zjeżdżalnią*), `TAL` (36: jeden, dwa, trzy, cztery), `HEJDA` (41: de fyra *Pa, pa*).
2. `node avsnitt/091-…/fframes/rader-v2.mjs --sprak pl`
3. I `fframes/`: `bash ../../../verktyg/rendera-plats.sh cargo run --release -- --sprak pl render -o ../film/scen-091-pl.mp4`, sedan `film/satt-ihop.sh --pl`.

**078 de och pl** (three.js, molnet). Växeln, ljuden och `satt-ihop.sh --de/--pl` är klara. Ingen titel i bild i den här filmen utöver bokens egen: kontrollera omslaget i stillbilderna.
1. `node verktyg/rostdata.mjs avsnitt/078-raven-och-paraplyet-i-boken --sprak de` (och `pl`).
2. `ORD` i `storyboard/rader.mjs` (nu `null`): `tal` (41: tre räkneord), `farg` (49: fyra färger), `kojan` (34: *Blätterhütte*, *domek*).
3. Stillbilder, push, `molnrender.sh …/scener/boken --bitar 10 --de`, `satt-ihop.sh --de`.

**098 de och pl** (three.js, molnet). Växeln, titlarna (*Der Traktor hilft dem Pferd*, *Traktor pomaga konikowi*) och `satt-ihop.sh` är klara.
1. `node verktyg/en-tid.mjs avsnitt/098-…/de/langder.json assets/ljud/roster/traktorn-drar-loss-vagnen-i-boken-de assets/ljud/roster/traktorn-drar-loss-vagnen-i-boken` (och `pl`).
2. `ORD` för rad 17 i `scener/hagen/hagen.js` (nu `null`): *raus*, *udało się*.
3. Stillbilder (första gången titeln syns på tyska och polska), push, molnet, `satt-ihop.sh --de`.

**058 de** (2D, molnet). Växeln, björnens *Hallo!* och `satt-ihop.sh --de` är klara. Följer den svenska v2 (65 repliker, med 34b och 35b).
1. `node verktyg/rostdata.mjs avsnitt/058-pandan-leker-ute --sprak de`
2. `DAR` (19, 20, 24: *da!*) och `GUNG` (16b, 46: de två *Schaukel*) i `storyboard/rader.mjs` (nu `null`).
3. `DE=1 node avsnitt/058-pandan-leker-ute/storyboard/bygg.mjs` skriver `rader-de.json`.
4. Introt med pandan är renderat 24/12: `produktion/youtube/bilderbok-intro/intro-de-pandan-pim.mp4` (5,2 s, som de andra tyska; filmen ligger lokalt, inte i git).
5. Stillbilder, push, molnet, `satt-ihop.sh --de`.

**092 en, de och pl** (2D i fframes, renderas lokalt; molnet kan inte rendera den). Växeln är skriven 24/12: `storyboard/rader.mjs`, `fframes/hamta.mjs --sprak`, `fframes/src` (`--sprak`) och `film/satt-ihop.sh --en/--de/--pl`. **Byggt och provat 24/12:** svenskans ljud är identiskt med det i filmen (md5), och provbilder med `--sprak de` och uppskattade tider ritar kulorna och ringarna rätt. Längder med uppskattade repliker: ca 404 s (en), 409 s (de) och 388 s (pl) mot svenska 383 s, inga krockar mellan repliker. Bilden har ingen text utom introts titel.
Intronen per språk ligger i `intro/intro-v2-<l>.mp4` (8,7 s, instrumentala; i det korta på 5,5 s hinner titeln inte skrivas klart före svepet). Titlarna är: *Learn Colors with the Crayon*, *Farben lernen mit dem Malstift*, *Nauka kolorów z kredką*. Byts en titel: `bash produktion/youtube/sang-intro-v2/fframes/render.sh turkos "<titel>" $PWD/avsnitt/092-kritan-overraskar-med-farger/intro/intro-v2-<l>.mp4 --<l> --jingel c2`.
När rösten finns, per språk (`<l>` = en, de, pl):
1. `node verktyg/rostdata.mjs avsnitt/092-kritan-overraskar-med-farger --sprak <l> --mapp kritan-overraskar-med-farger`. Den listar `../hmm-1…7` som utan replik, det är rätt: de delade hmm i `roster/<l>/` används.
2. `ORDTID` i `storyboard/rader.mjs` (nu `null`, hamta.mjs stoppar tills de finns), sekunder in i ljudfilen: `kula` = när första och andra kulan sägs i 38 (*scoop, scoop*; *Kugel, Kugel*; *kulkę, kulkę*), `ring` = två och tre i 43 (*Two, Three*; *Zwei, Drei*; *Dwa, Trzy*).
3. `node avsnitt/092-kritan-overraskar-med-farger/fframes/hamta.mjs --sprak <l>` skriver `data/rader-<l>.json`. `data/rader.json` ska ha md5 `0539b2cee7de3775e0927641dcd85c0b`.
4. I `fframes/`: `bash ../../../verktyg/rendera-plats.sh cargo run --release -- --sprak <l> render -o ../scener/rummet/rummet-<l>.mp4`, sedan `… -- --sprak <l> audio render -o ../scener/rummet/rummet-<l>-effekter.wav`. Ett språk i taget: ljudmappen i tmp är gemensam.
5. `bash verktyg/rendera-plats.sh bash avsnitt/092-kritan-overraskar-med-farger/film/satt-ihop.sh --<l>`. Slutar med prenumerera-kortet: kaninoutrot säger "lilla kritan" och finns bara på svenska.
Titta extra på: kulorna (38) och ringarna (43) mot orden, grodan (20, 22) och *Mmm* efter moroten (32). Kaninens *hej*, *tack* och *hejdå* är bytta mot språkets läten eller läten utan ord. På polska finns inget *hej*, där ligger det svenska kvar (*hej* är samma ord på polska).

Alla: `qa-film.sh` och `qa-uttal.py --sprak <l>` på filmen, svenska filmens md5 oförändrad. `dump.mjs <scenmapp> <ut.json> sv,en` före och efter ändringar visar att de färdiga språken är orörda.

**Uppladdning (ny regel, Sanna 24/12 kl. 20.05–20.22):**
- **Tyska och polska** (078, 098, 058, 091, 092, och 099 de och 103 de efter omtagningen): kortet `NNN-<l>` med `--status pagar`, aldrig granska. Klar först efter extrakontrollen nedan. Skriv en rad per film i `produktion/youtube/sprakkontroller-2026-12-24-b.md`.
- **Extrakontroll av varje tysk och polsk film**, efter radjämförelsen, `qa-film.sh` och `qa-uttal.py`: en ny Claude-subagent (`general-purpose`, inte Kimi, Gemini eller OpenRouter) som inte sett arbetet, en åt gången. Den jämför filmens tal med `rost.txt` rad för rad, ger svensk betydelse mot originalet och läser titel, miniatyrtext och YouTube-beskrivning. Hela proceduren: sista punkten i `produktion/youtube/dagsplan-2026-12-24.md`. En flagga: rätta och kör om. Inga flaggor: skriv filmen som godkänd i listan, en rad per kontroll, och sätt kortet till klar (`python3 verktyg/feedback.py status klar NNN-<l>`; Sanna 24/12, till huvudsessionen: *"Yes, set klar"*). En flagga som inte går att avgöra: kortet står kvar på pagar och flaggan går till Sanna med svensk betydelse. Finns ingen YouTube-beskrivning eller miniatyr på språket: skriv det i listan, de kontrolleras innan filmen laddas upp.
- **Engelska** (092 en): `--status granska`, som förut.
- Inget läggs på YouTube.

```bash
python3 verktyg/feedback.py video NNN-de <film> --namn "NNN <titel> (tyska)" --status pagar --not "Språket är kollat av maskin, inte av en tysktalande."
```

## 3. Omtagningar i det som redan är inspelat

En film som behöver en omtagning laddas inte upp förrän den är gjord. Tre tagningar per rad, med grannraderna som sammanhang (de skickas som text och ska inte räknas som tecken; kontrollera kvoten efter första körningen):

```bash
bash produktion/youtube/inspelning-2026-12-28/omtagning.sh
```

De nya filerna hamnar i `produktion/ljud-original/roster/<mapp>/omtag-1`, `-2` och `-3`. Röstmappen rörs inte. Jämför dem med `qa-uttal.py` på en lista (`ljudfil<tab>text` per rad), välj den tagning som mäter bäst för varje rad, flytta den gamla filen till `aldre/` i originalmappen och lägg den nya i `assets/ljud/roster/<mapp>/` med samma namn. Mäter alla tre lika fel som förut: byt orden enligt tabellen i stället för att spela in igen.

| Film | Rad | Tecken × 3 |
|---|---|---|
| 099 de | 03-ritar-nagot-runt | 174 |
| 099 de | 32-hej-da-lila-dinon | 111 |
| 103 de | 22a-ritar-nagot | 153 |
| 103 de | 22b-en-radio | 117 |
| 103 de | 38-gommer-sig-bakom | 159 |
| 099 pl | 10d-inte-langt | 93 |

| Film | Rad | Text | Varför |
|---|---|---|---|
| 099 de | 03-ritar-nagot-runt | Der Malstift malt was Rundes. Was wird das wohl? | *Malstift* har tyngden på *stift*: MAL 69 dB, stift 77 dB (−12,4, tyska röster −2,6 till 4,8). I rad 11 och 13 mäter samma ord rätt |
| 099 de | 32-hej-da-lila-dinon | Tschüss, lila Dino! Bis bald! | *ü* låter som *i* (−5,8), samma fel som gjordes om i 075. Ta den i samma omgång |
| 103 de | 22b-en-radio | Ein Radio! Jetzt gibt es Musik! | *Musik* har tyngden på *Mu* (81 mot 71 dB, −11,6, tyska röster −4,2 till −0,2). Ska vara mu-SIK. Hjälper inte tagningarna: prova *Jetzt machen wir Musik an!* (027: *Wollen wir Musik hören?* mäter −2,9) |
| 103 de | 22a-ritar-nagot | Der Malstift malt was. Was wird das wohl? | *Malstift* svagt på MAL (−6,2). Raden före 22b, ta den i samma tagning |
| 103 de | 38-gommer-sig-bakom | Das Lamm versteckt sich hinter der Rutsche! | *versteckt* lite för starkt på *ver* (−4,0, tyska röster −0,7 till 0,6). Osäkert, ta den i samma omgång |
| 099 pl | 10d-inte-langt | Hmm. **To jeszcze za mało.** ("Hmm. Det räcker inte än.") | Nu sägs *Troszkę za blisko* ("lite för nära") om det korta skuttet. Två granskare: inte fel, men vid vattnet kan det höras som "du står för nära". Den nya texten ligger i `099-pl-omtag.txt`, **inte sedd av Sanna**. Vid byte: samma rad i `avsnitt/099-…/pl/rost.txt`, filen i röstmappen, `rader-v2.mjs --sprak pl`. Blir repliken lika lång räcker ett nytt ljud (bilden kopieras) |

Efter omtagningen av 099 de: `node avsnitt/099-dinon-och-agget-i-boken/fframes/rader-v2.mjs --sprak de` (längderna mäts om), sedan rendering, `film/satt-ihop.sh --de` och QA. Filmen är inte renderad än.

Kollat och lämnat i 099 de: 05 *Dino* (tonen toppar på DI), 27 *Schlafenszeit* (vanlig frågemelodi), 25c (slutet på *Freund* återställt ur tagningen 24/12). 099 pl: bara 10d ovan, osäkrast därefter är *robimy* i rad 29.

Efter omtagningen av 103 de: `node verktyg/rostdata.mjs avsnitt/103-vad-gor-djuren-i-boken --sprak de` och `node produktion/fframes-bok/exportera.mjs avsnitt/103-vad-gor-djuren-i-boken --sprak de` (kommer orden på andra tider: rätta ordtiderna i `storyboard/rader.mjs`), sedan rendering, `film/satt-ihop.sh --de` och QA. Filmen är inte renderad än.

103 pl och 091 de: inga omtagningar. 091 de rad 08 *Hörst du das?* lät som *Hast* och är bytt mot samma replik ur 077 (samma röst). 103 pl: *cz* och *dż* larmar genomgående, samma falsklarm som i 090 och 093. Rad 30 *zjeżdża na zjeżdżalni* är osäkrast.

**Tillagt 25/12 efter extra ljudkoll, utanför spår B:s skript och budget:** `022-pl` rad 27 "[happy sigh] Mmm… pełniutki brzuszek." görs om (p låter som t), tre tagningar. Se `produktion/youtube/ljudkoll-extra-2026-12-25.md`.
