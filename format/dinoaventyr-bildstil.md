# Kritans dinoäventyr – bildstilen "Dis och motljus" (utkast)

Så ser **alla** DA-1-scener ut. Stilen byggdes 2026-12-19 för avsnitt 101 *Var är mamma?* (`avsnitt/101-var-ar-mamma/utkast-2/`) och ska användas i hela serien. Serien och berättelsen står i `kritans-dinoaventyr.md`, bildutsnitten i `bildutsnitt.md`, världen och ljuset i övrigt i `kritans-musik.md`.

**Status: utkast.** Sanna valde riktning 3 av 3 (*Dis och motljus*) ur en HTML-skiss 2026-12-19 (`avsnitt/101-var-ar-mamma/utkast-2/skiss/index.html`). Hela filmen i den här stilen är inte godkänd än. Siffrorna nedan är hämtade ur koden `varld.js` och `scen.js` i samma mapp.

## Kort sammanfattning

- Djupt teal gräs nära, persikovarm dis i mitten och ett lysande berg långt bort.
- Låg eftermiddagssol uppe till vänster: långa mjuka skuggor åt höger, solstrålar och ljusfläckar på marken.
- Längre bort är allt ljusare och blåare. Dis ligger som band mellan lagren.
- Bara hjälten (den rosa dinon) är starkt mättad. Ängen, himlen och bergen är dämpade.
- Figurerna är klippta ur samma lager som allt annat men får en **tunn** pappersvit kant med kritkorn, inte en tjock klistermärkeskant.

Färgriktningarna **a** (Salvia) och **b** (Sommaräng) provades och valdes bort. Bara **c** gäller (`PAL.c`, `?r=c`).

| Färg | Hex |
|---|---|
| Himmel (uppe → nere) | `#BEDDE3`, `#F2E9D4`, `#FCE5C2` |
| Sol | `#FFE9BC` (styrka 1) |
| Moln | `#FFFBF2`, `#F4DFC8` |
| Berget | `#D8CDEC`, `#BDB0DE`, `#A394CB` |
| Dis | `#FBF3E4` (styrka 1,5) |
| Vatten | `#CDEAEE` |
| Gräs långt bort | `#AFD3AE`, `#BEDCB8`, `#A2C9A4` |
| Gräs mitten | `#68AD8C`, `#7ABA98`, `#5AA080` |
| Gräs bakom figurerna | `#2F8C74`, `#3E9B80`, `#267E68`, `#52A98C` |
| Gräs framför | `#1F6F62`, `#2B7F6E`, `#3A8E7A` |
| Oskarpa förgrundsblad | `#185C54`, `#226B60` |
| Mark | `#C2DEA6`, `#8FC49A`; ljusfläck `#FFF2B8`; stig `#E2E8B8` |
| Skugga | `#15473F` |

## Ljuset

- **Solen står lågt uppe till vänster.** Allt ljus kommer därifrån, i varje bild.
- **Skuggor** (`V.skugga`): en lång mjuk slagskugga åt **höger** om varje figur (0,36 × höjden åt höger, bredd 0,85 × höjden, alfa 0,5), en kontaktskugga under kroppen (0,42 × höjden, alfa 0,55) och en liten under varje fot (alfa 0,8, bara när figuren står på marken). Hoppar figuren blir skuggan mindre och svagare.
- **Solstrålar** (`stralar`): breda ljusband snett in från vänster, blandade med *screen*, alfa 0,27 × 1,5 (`PAL.c.stral`), de andas långsamt. Starkare (×1,2) när gräset är högt.
- **Ljuspölar på marken** (`mark`): mjuka platta ljusfläckar i `#FFF2B8`, som solen genom bladen.
- **Frön i ljuset** (`fron`): 18 små ljusa korn som svävar förbi.
- **Sist över allt** (`yta`): solvärme **högst 0,03**, grå vinjett 0,12 (gränsen är 0,14) och pappersstrukturen **en enda gång** med *overlay* 0,2. Solen får aldrig värma hela bilden mer än 0,03: dagsljuset är neutralt.

## Djupet

Kameran flyttar lagren olika mycket. p = parallaxfaktor (0 står still, 1 följer figurerna).

| Lager | p | Anmärkning |
|---|---|---|
| Solen | 0,05 | glöd uppe till vänster, blek mjuk skiva |
| Berget (`BERG.p`) | 0,05 | tre kupoler, ljus aura bakom |
| Moln | 0,06 | tre stora, glider 2,2 px/s |
| Himmelstoning | 0,1 | |
| Kullar långt bort | 0,09, 0,16, 0,24 | ljusare upptill |
| Palmer långt bort | 0,34 | |
| `fjarr` (gräs) | 0,45 | dis efter |
| Palmer mitten | 0,56 | |
| `mitt` (gräs) | 0,68 | dis efter |
| `bak` (gräs) | 0,9 | |
| **Figurlagret** | **1** | fötterna på `G` = 900 |
| `fram` (låga tuvor) | 1,12 | |
| Oskarp förgrund (`forgrund`) | 1,5 i sidled | bladen står vid bildkanterna |

**Disbanden** (`disband`) ligger efter berget (alfa 0,5), efter `fjarr` (0,26) och efter `mitt` (0,1), alla gånger 1,5. Det är dem som gör bergen blåare och ljusare ju längre bort de är.

## Ängen

- **Breda gräsblad, inte ormbunkar.** Berättaren Malin säger *"Högt, grönt gräs"*, så ängen ska se ut som det. Ormbunkarna (`orm`) är avstängda i den här stilen (`PAL.c.orm = 0`).
- En **tuva** (`tuva`) är 3–6 breda blad ur en smal rot. Vänstra halvan är i sol, högra mörkare, roten mörk och toppen ljus. Roten tonas mjukt ner i marken.
- **Inga vita kanter på gräset** (`kanter: 0`). Det är skillnaden mot riktning a och b.
- Fyra gräslager (`LAGER`): `fjarr` (steg 84, höjd 210), `mitt` (128, 350), `bak` (170, 300), `fram` (300, 120). Höjden skalas med 1,15 (`hojd`) utom i `bak` och `fram`.
- **Gläntor** (`glanta`) kommer ur mjukt brus längs x, så gräset aldrig står i jämn rad. Höjden varierar 0,6–1,4 gånger per tuva. Vinden går som en långsam våg över fältet (±0,03 rad).
- **Blommor** står bara längst fram (`fram`), några få, vita med gul mitt.
- **Lägen** (`s.orm` i scenens rad):

| Läge | Höjd i `bak` | Används till |
|---|---|---|
| `lag` | 360 | öppen äng där vi ser berget och stigen |
| `hog` | 440 | gräset är högre än dinon: tätt, inga gläntor, ingen bäck, mitten höjs till 420 |
| `gles` | 300 | ängens kant: gräset glesnar från x 1700 till 2300, berget större (×1,25) |

## Träden

**Höga palmer**, mycket högre än gräset. Sanna 2026-12-19: *"make trees much higher"*.

- Lång lätt böjd stam, fem breda platta blad i kronan. Kronan sitter högt upp i bilden och ryms i en vid bild.
- Långt bort: `palmer('fjarr', 0.34, 770, 500, 620, …)`, alltså höjd 500, ett träd var 620:e px.
- Mitten: `palmer('mitt', 0.56, 838, 720, 800, …)`, höjd 720, var 800:e px.
- Varje träd varierar 0,85–1,10 gånger höjden, vissa platser hoppas över (30 %) så de inte står i rad.
- **Ingen palm i gläntan framför vattenfallet** (parametern `fri`: 330 px bort från fallet långt bort, 120 px åt vänster i mitten). I utsikten från stenen står två stora palmer (höjd 560 och 680).
- Träden är dimmigare ju längre bort: stam och blad blandas mot disfärgen (45 % långt bort, 18 % i mitten).

## Vattenfallsberget

Målet i hela serien. Sanna 2026-12-19: *"polish waterfall"*; 2026-12-20: *"make the waterfall mountain read more like a waterfall"*, *"Use b2"*. Förlagan är ängens bild `avsnitt/101-var-ar-mamma/fframes/media/gras-2-bred.jpg`.

Ett litet barn ska läsa "vattenfall" även när berget är litet i bild. Därför:

- **Tre rundade kupoler** i lavendel med mjuk skuggsida åt höger och solsida åt vänster: den stora i mitten, den vänstra lägst. Få former, långa mjuka kurvor, inga små vågor.
- **En källa:** vattnet kommer från en **flod i en skåra** överst i den stora kupolen och böjer sig över en rundad läpp. Aldrig en prick mitt på bergssidan.
- **En rak ridå** rakt ner till dammen: parallella sidor, högst lite bredare nertill, ungefär en femtedel till en fjärdedel av den stora kupolens bredd. Ingen triangel, ingen solfjäder.
- **En mörkare vägg bakom** fallet, blåviolett och svalare än berget, lite bredare än ridån, så att det vita har kontrast på båda sidor.
- **Vattnet** är vitt med långa blekblå strimmor som glider nedåt (farten ur Mat i trädet) och en mjuk blå skugga längs högra kanten.
- **Landningen:** en tydligt **turkos damm**, bredare än fallet, vitt skum där vattnet landar, ett lågt dis och ringar som växer (mjuka, inte skarpa linjer). Diset får inte dölja dammen i helbilderna.
- **En sandstig** slingrar från dammen genom ormbunksraden och tonar ut på ängen, med en smal bäck bredvid. Det är vägen ögat följer, och mammas fotspår går på den.
- **Ljus aura bakom berget**, så att det alltid är den ljusaste punkten långt bort, och ett tunt dis över bergets fot så att det står långt bort.
- `glimtBerg` (0–1) höjer auran och glittret när mamma svarar.
- Kritans karta och utsikten från stenen ritar samma berg: tre kupoler, floden överst, den raka ridån, dammen och sandstigen (teckningen har samma form som bilden).
- **Pensionerat 20/12:** de tre banden som fläktar ut och klipphyllan med två runda klippor (de gjorde fallet till en triangel som lästes som en raket, ett tält eller en fontän). Finns kvar i gras-1-bred som den sparade gamla versionen.

## Himlen

Toning i tre steg (se tabellen), en varm solglöd nere till vänster (radie 1250 px, mjuk fyrstegstoning) med en blek skiva, och **tre stora långsamma moln** som mjuka högar med varm undersida.

## Figurerna

Det här är det viktigaste. Sanna 2026-12-19: *"try to reduce the sticker effect of dinos, thinner white rim and a bit more crayon texture to white rim"*.

Alla figurer går genom **en** funktion, `iBild` i `scen.js`, vilken docka de än kommer ur:

1. **Ritas ensam utan kant** i en buffert (`FB`).
2. **Hård mask** (`#hard`, alfa × 6 − 2,5): figurens skarpa form. Mjuka skuggor som sticker ut ur dockan ger ingen kant.
3. **Skuggsidan**: en aning mörkare och svalare (`rgb(70,62,96)`, 0 → 0,13) bort från solen.
4. **Ljuskant** på solsidan: en smal rand i `#FFF1C4` (bredd `d` = 2 % av höjden, minst 2 px), alfa 0,6, lätt oskarp.
5. **Tunn pappersvit kant**: **1,2 px + 0,5 % av höjden** i bild (16 förskjutna kopior). Varm mot solen (`#FFF2D2`), vit i mitten (`#FAF6EC`), sval på andra sidan (`#DCDDE4`).
6. **Kritkorn skärs ur kanten** (`KORN`, 2 600 korta sneda streck, skala 1,6, *destination-out*, alfa 0,55). Mönstret följer figuren (förankrat i fötterna), så kornet inte glider när den rör sig.
7. **Svagt sken bakom** på solsidan (alfa 0,7, oskärpa 3 % av höjden).
8. **Ritas i bilden med line boil**: filtret `#boil` (`feTurbulence` 0,014, `feDisplacementMap`), **2,5 px i bild**, ny brusbild **6 gånger per sekund** (seed byts, skalan sätts varje bildruta i `window.bild`).

**Byta figur** = byta en rad i `RITARE`: en funktion `(c, pose, T, x, y, h, spegel)` som ritar figuren i `c` med fötterna i (x, y) och höjden h. Resten (kant, ljus, skuggor, boil) får figuren gratis.

**Två undantag att känna till:**
- Den tunna kanten är ett avsteg i DA-1 från huvudregeln i skillen `vita-kanter` (3 px + 1 %). Den gäller bara här.
- "Inget korn på saker" gäller fortfarande allt utom just den här kanten.

## Kameran

- Följ `bildutsnitt.md`: helbild, halvnära, närbild, detalj.
- Långsamma pushar och glid på de viktiga ögonblicken: ropet, när mamma svarar, stenen, fotspåren.
- Kameran går aldrig genom blad eller figurer och stannar utanför det som sitter i vägen.
- De oskarpa förgrundsbladen står vid bildkanterna (`FGDX`: räknas ur kamerans x i mitten av varje rad) så de aldrig täcker ett ansikte.

## Regler som alltid gäller

- Inget går genom något (ingen figur, sak eller kamera genom blad, golv eller annan figur).
- Svag line boil: 2,5 px i bild, ny brusbild 6 gånger/s.
- Kritan ritar bara genom `verktyg/kritan-ritar.js`.
- Bara hjälten är starkt mättad.
- Lugn rörelse, inte studsig.

## Så används stilen i en ny DA-1-scen

1. `import { byggVarld, kam, lag, G, duk } from './varld.js'` och `const V = await byggVarld(X, 'c', { spar })`. Riktningen är alltid `'c'`.
2. Varje bildruta (`window.bild(T)`) ritar i den här ordningen:
   1. Sätt kameran (`Object.assign(kam, s.cam)`).
   2. `V.bakgrund(T, s)`: himmel, berg, kullar, palmer, `fjarr` och `mitt`, dis, solstrålar och mark. Ger tillbaka berget (`B`).
   3. Figurer som ska stå *bakom* gräset (`d < -1`).
   4. `V.rad('bak', T, { … })`: gräset bakom figurerna (`s.orm` styr höjd och täthet).
   5. Saker och stenar, sedan `V.skugga(…)` och `iBild` för varje figur.
   6. `V.rad('fram', T)`, `V.fron(T)`, `V.forgrund(T, { dx: FGDX[…] })`.
   7. Glimtar, blad, titel.
   8. `V.yta()` sist (solvärme, vinjett, papper). Efter det kommer bara text och övergångar.
3. Utsikten från en sten eller kulle: `V.utsikt(o, T)` i stället för steg 2–6.

**`varld.js` ligger kvar i 101:s mapp.** Flytta den till `verktyg/` när ett andra avsnitt behöver den, och låt båda importera därifrån.
