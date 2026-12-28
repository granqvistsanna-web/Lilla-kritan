# Dinoland 5: Dinon vill bada

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)). Manuset ligger i [manus.md](manus.md), Malins repliker i [rost.txt](rost.txt).

> **Sanna, lyssna först på *Moln nummer tre. Oj, ett jättemoln!* (1:42 i filmen).** Whisper hör *mål* i stället för *moln* i fem olika tagningar, och i den här versionen även i *Moln nummer två* (1:20). Det är antagligen whisper som hör fel, men ingen har lyssnat.

| Fil | Vad |
|---|---|
| `film.js` | hela filmen: dammen och vattnet, tidslinjen, rörelserna, kamerorna, molnen, regnet, plasken, fontänen, kritan och ljuden |
| `index.html` | laddar avsnitt 2:s `bas.html` (dinorna, ansiktena, ängen, palmen, ljuset, ändras aldrig här) och lägger in `film.js` |
| `rost/`, `rost-langd.json`, `rost-niva.json` | replikerna, deras längder (hela tidslinjen räknas ur dem) och lyftet per replik till samma ljudstyrka |
| `tagning/` | Malins hela tagning (`tagning-1.mp3`) och omtagningarna (`tagning-2` till `-5`), orörda. *Moln nummer två* och *tre* kommer ur `tagning-4`. *Det räcker till tårna!* kommer ur `tagning-2`, för i den första lät det som *läcker* |
| `bilder/` | de tre molnen och plasket ur ElevenLabs (`bubbla.png`, tankebubblan, används inte sedan 26/12), friställda. `original/` = som de kom, `jobb.json` = prompterna, `moln.json` = konturen och detaljstrecken som kritan ritar |
| `bilder/fond.py`, `dungen.webp`, `raden.webp`, `fond.json` | växterna vid dammen ur Google Flow, frilagda (`original/dungen.jpg`, `original/raden.jpg`, prompterna i `bilder/flow-prompter.md`) |
| `dinon-vill-bada-dalen-j9.mp4` | **gällande** förhandsvisning med tydlig pust och nya plask 28/12: 960 × 540, 3:53. `-j9-bild.mp4` = bilden utan ljud, kort och intro, för nästa fix med `hel.py --i` |
| `dinon-vill-bada-dalen-j7.mp4` | versionen före 28/12, sparas tills den nya är godkänd |
| `dinon-vill-bada-dalen.mp4` | förhandsvisningen i dalen efter Sannas feedback 26/12: 960 × 540, 30 bilder/s, 3:50 |
| `dinon-vill-bada-dalen-bild.mp4` | samma films bild utan ljud, kort och nytt intro. Nästa fix läggs in i den med `hel.py --i` |
| `dinon-vill-bada-dalen-forra.mp4` | versionen före 26/12 (med tankebubblan och siffermärkena), sparas tills den nya är godkänd |
| `youtube.md`, `thumbnail/` | utkast till YouTube-text och miniatyr |
| `stills/omgang-4/` | tolv stillbilder ur dalen i 1920 × 1080 |
| `bilder/dal.py`, `back-torr.webp`, `back-full.webp`, `sten-flat.webp`, `ormbunke.webp` | bilderna till `&dal`: bäcken torr och med vatten, trollsländans flata sten och trädormbunken (`original/ormbunke.jpg` ur Flow, prompten i `bilder/flow-prompter.md`) |
| `st/dal-*.jpg` | stillbilderna från omgång 4: `dal-fore-efter-1` till `-3`, `dal-bredvid-dinoland-1`, `dal-a`, `dal-b` |
| `stills/omgang-3/` | stillbilder före och efter omgång 3, en per kamera |
| `rendera-snabb.sh` | förhandsvisningen (960 × 540, 15 bilder/s) med röst, ljud och prenumerera-kortet. `LK_FPS=30` före ger 30 bilder/s, så är filmen från 24/12 gjord |
| `strip.mjs` | bildremsor direkt ur scenen: `node strip.mjs namn "a:b:steg,t" [kolumner] [bredd]`, till `st/` i mappen där den körs. Genom `rendera-plats.sh` |
| `rorelsekoll.mjs` | glidkoll och huvudkoll för den här filmen |
| `prov.html`, `vatten-prov.js`, `stills/prov/` | stillbildsproven av vattnet som Sanna godkände 24/12 |

```bash
bash produktion/da2/dinon-vill-bada/rendera-snabb.sh
```

## Rattar (i `film.js`)

- **Dammen:** formen i `DP`, djupet i `djup(k)`, markens höjd överallt i `BOT(z, x)`. Fötter, skuggor och lutning räknas ur `BOT`.
- **Vattnet:** nivåerna i `YN` (pölen, magen, full), tiderna i `REGN` (sätts av `regna`). Ringarna runt kropparna räknas ur kroppen, stänkens ringar ligger i `SLAG`.
- **Regnet:** `regna(moln, start, slut, plats, bredd, droppar)`. Molnet krymper medan vattnet stiger (`molnK`).
- **Plask:** `plask: [[tid, x, z, storlek, 1 = bakom dinorna, bredd (1 om inget anges)]]` i scenen. Ritas i kod (`plaskRita`, `tungor`): vattentungor ur skum, som delar sig till droppar och slår ner. Höjden kommer ur storleken (`PH`).
- **Fontänen:** `font: [[start, slut, x, z, höjd över munnen]]`, där x och z är punkten i ytan där strålen slår ner. Nedslaget är samma plask, i liten storlek.
- **Pusten:** `PUSTAR = [[andas in, ut, klar, styrka]]` i öppningen. `pust: 1` i scenen ritar andetaget (`pusten`).
- **Svallet:** `svallet` ritar vågorna efter den som simmar eller vadar, ur banan i `r`/`l`. Inget att ställa in per scen.
- **Vattnet som rinner av:** `vat: [[start, slut, 'r' | 'l', sekunder mellan dropparna]]`.
- **Rosa dinons gång:** `gaRosa`. Foten planteras i marken och benet räknas efter den, så att inget glider. `PER_R` är takten.
- **Platsen:** `FONDER` (växtgrupperna), `RUGGAR` (krittuvornas ruggar längs strandkanten), trollsländans sten i `STENP`.
- **Lilla dinons gång:** `torr: 1` i scenen ger avsnitt 3:s gång med viktöverföring (`gaFot`), annars gäller `gaVatten`.
- **Skakningen:** 2 Hz i 1,7 s (`sks`), fötterna utanför bild.

## ElevenLabs

| Vad | Krediter |
|---|---|
| Fyra bilder (moln, sprucken jord, tankebubbla, plask) | ca 1 000 |
| Malin, en hel tagning (v4) | ca 1 342 |
| Omtagning av tre repliker, två försök (`tagning-2`, `tagning-3`, 2 × 213 tecken) | ca 430 |
| Putsomgången: *Moln nummer två* och *Moln nummer tre*, två försök (`tagning-4`, `tagning-5`, 2 × 124 tecken) | ca 250 |
| Omgång 3: ett bildförsök stoppades av slut saldo, inget drogs | 0 |
| **Summa** | **ca 3 050 av 6 000** (putsomgångens tak: 500) |

Omgång 3:s två växtbilder är gjorda i Google Flow (Nano Banana 2.1, två bilder i två varianter var, ett av jobben fick köas om): 0 krediter.

Saldot går inte att läsa med nyckeln, så siffrorna är räknade för hand. Inga nya ljudeffekter: nysningen och flämtningen för rosa dinon gjordes av en syskonsession och låg redan i `assets/ljud/effekter/`.

## Val som gjordes utan att fråga (24/12)

- **Dammen ligger på en annan plats på ängen** och förklaras inte. Den tomma dammen visas först när rosa dinon hoppar i, så att skämtet håller.
- **Molnen kommer ett i taget** och krymper medan det regnar. Molnen räknas bara av Malin, utan siffror eller hopp på räkneordet (Sanna 26/12).
- **Regnet faller bredvid rosa dinon**, aldrig rakt på ansiktet.
- **Gången:** Meshys gång gled mot marken, så rosa dinons fötter planteras i stället med `gaRosa`.
- **Droppen i palmen** fick en egen närbild, den syntes inte i helbilden.
- **`gaspning-1`** är nästan stum i filen och byttes mot `dinon-oj-1`.
- **Lilla dinon har alltid huvudet över vattnet**, står på minst tre fötter och backar själv. Rosa dinon ligger still när hon står på ryggen.
- **Ingen ny musik och inga nya ljudeffekter.**

## Putsomgången (24/12, efter samordnarens granskning)

1. **Hoppet upp på ryggen** är omgjort. Kameran ligger lågt vid sidan och hela stunden är en tagning: rosa dinon sjunker, ryggen är kvar över ytan, lilla dinon hukar, hoppar och landar, och rosa dinon gungar till. Båda tittar åt samma håll och alla fyra fötterna står på ryggen (förut stod bakfötterna i vattnet). Fötterna räknas mot ryggens verkliga höjd (`HF`, `paRygg`). Fontänen och trollsländan på huvudet filmas från samma sida.
2. **Efter nysningen** flyger jordklumpen i väg, studsar två gånger och ligger kvar (`KLUMP`). Rosa dinon tittar på den, skrattar till, viftar på svansen och tittar en gång till när Malin säger *Bara jord!*
3. **Närbilden före nysningen** är lägre och lite längre bort, så att hela huvudet och kammen syns.
4. **Ljudet** är sänkt 0,9 dB och taket är 0,8 i stället för 0,88 (`rendera-snabb.sh`). Uppmätt nivå står under *Kontroller*.
5. **Introt 0:00–0:02** har ingen röst. Där ligger bara seriens jingel och fågelkvitter, och whisper hör bara musik både i filmen och i jingelfilen. *Det räcker till tårna!* hörs rätt. *Moln nummer två/tre* är inspelade på nytt i ett sammanhang. Whisper hör *moln* i hela tagningen, men fortfarande *mål* när repliken spelas för sig och i *Moln nummer tre* i filmen. Samma sak i fem tagningar, så det är antagligen whisper, men **någon behöver lyssna på 1:42**.
6. **Plaskets ljusa rand** tas bort när bilden laddas (`KRON2`). Storleken är densamma. Plasket växer upp ur ytan, sjunker tillbaka och tonar ut, och foten sitter lägre, så att rosa dinon inte skymtar under det.
7. **Hoppet i vattnet** är granskat med 8 bilder per sekund: hon hukar före, fötterna står stilla på gräset och kroppen går över strandkanten.

Hittat på vägen: lilla dinons svans slog ner genom rosa dinons rumpa. Nu svänger den ut åt sidan och slår i vattnet bakom rosa dinons svans (`SVU`, `SVS`).

## Omgång 2: charm och rörelse (24/12)

1. **Vattnet:** dinorna speglas svagt i ytan (`spegla`) och vattnet är mörkare runt dem när dammen är full. Ringarna från kropparna går längre ut, korta kritstreck glittrar var för sig (`glittT`) och regnets ringar hänger kvar i ca 4 s.
2. **Molnen** (`molnForm`, `poffet`) pustar upp sig och mörknar i underkanten före regnet, säckar ihop och försvinner med ett poff. Moln 1 pustar en gång. Moln 2 pustar två gånger och vrider ur sig de sista dropparna. Moln 3 pustar tre gånger, darrar och slingrar i väg som en ballong. Moln 2 och 3 har flyttats så att de syns hela.
3. **Rörelsen:** djupare hukning före skutten, svans och hals följer efter två bildrutor senare (`slap`), och kroppen guppar efter plasken (`gupp`). Lilla dinon vinglar på ryggen: hon lutar sig bakåt, svansen väger emot, en framfot i taget tar ett steg och sedan ler hon (`ving`, `steget`).
4. **Ansiktena:** automatiska blinkningar när en scen saknar egna (`sjalvB`), och lilla dinon tittar ner på rosa dinon från ryggen. Ny bild 26 b: rosa dinon ser att lilla dinon är ledsen, slutar vifta och le och lägger huvudet på sned innan hon vadar fram.
5. ***Moln nummer tre*:** inga fler krediter. Står överst här som det första Sanna ska lyssna på.
6. **Förhandsvisningen** är omrenderad i 30 bilder/s. `LK_UT=…` i `rendera-snabb.sh` lägger filmen vid sidan om, så att den kan kontrolleras före bytet.

## Omgång 3, bilden och platsen (24/12)

Målet var att varje bild ska se ut att höra hemma i samma film som Dinoland 1: rosa och persikofärgad himmel, låga gröna kullar, ren äng med krittuvor och få saker i kraftig krita. Repliker, tider, ljud, handling och själva vattnet är oförändrade.

**Det som var fel:** palmen stod ensam på en tom äng med vita rester vid foten. Lösa blommor och släta stenar var ritade i kod. En hård mörkgrön kant skilde dammen från gräset och inget växte vid vattnet. Många kameror tittade brant nedåt, utan horisont. Fötter klipptes vid palmen, huvuden nuddade överkanten och moln 3 låg mot rosa dinons nos.

**Platsen, Dammen och Fräkenkärret:**

- **Bakgrund:** Dinoland 1:s himmel och kullar. Två målade grupper ur Flow: fräkendungen till vänster om dammen (speglad även bakom palmen) och den låga raden med ormbunkar vid bortre stranden till höger. Raden är tonad mörkare i `film.js`, för den var blekare än dungen.
- **Scen:** dammen och ängen närmast den. Mitten är tom, där ritas molnen och där går dinorna.
- **Förgrund:** krittuvor i ruggar där gräset möter jorden, vid växternas och palmens fot och glest på ängen. Trollsländans sten är den målade stenen ur Dinoland 1.

**Kamerorna** (raka klipp, inga zoomar):

| Bild | Ändring |
|---|---|
| Hoppet i dammen 0:17, torra dammen 0:25, 0:29 och 0:37 | lägre kamera, horisont och himmel syns, dungen bakom |
| Palmen 0:43 och 0:52 | hela fötterna i bild, palmen står vid dungen och tuvorna |
| Regn 1 och 2 (1:07, 1:28), vattnet till magen 1:15, efter regnet 1:35 | horisont i bild, molnen högre upp |
| Moln 2 och 3 (1:20, 1:42) | molnet ritas mot tom himmel, moln 3 går fritt från nosen. När moln 3 pustar upp sig på land (1:49) är det flyttat 0,22 m åt vänster och 6 % mindre, annars kapades det av den nya kamerans högerkant |
| Upp på land 1:47, tomma molnet 1:54, plasket 2:02–2:04, efter plasket 2:06 | lägre kamera, strandkanten leder in i bilden |
| Lilla dinon kommer 2:18–2:22, tårna 2:32, för djupt 2:39, nos mot nos 2:55 | hela kroppar med luft över huvudet, raden bakom |
| Slutet på land 3:26–3:36 | båda dinorna 0,13 m åt vänster, så att svansen går fri från stammen |
| Oförändrade kameror | introt, 0:12, före nysningen 0:32, droppen 0:46, moln 1 1:01, fötterna 1:11, svansen 1:59, fontänen 2:12, 2:48, ryggen och trollsländan 3:03–3:22, hejdå 3:41 |

**Gången:** lilla dinon går in på land med avsnitt 3:s gång med viktöverföring (`torr: 1`).

**Stillbilder:** `stills/omgang-3/fore-*.jpg` och `efter-*.jpg`, samma nummer är samma tid, och `ark-fore.jpg` och `ark-efter.jpg` med alla kameror.

## Omgång 4: dalen (24/12)

Med `&dal` i adressen står avsnittet i **Dammen** i den långa dalen (`../platser/dal.js`, [README-dalen.md](../platser/README-dalen.md)). Utan `&dal` är filmen som förut, utom vattnet från kvällen 25/12 (se sist). Dalens kod i `film.js` ligger bakom `D5 = window.DALEN`. Repliker, tider, ljud och handling är oförändrade, och `dal.js` är inte rörd.

Stillbilder: `st/dal-fore-efter-1.jpg` till `-3.jpg` (vänster i dag, höger med dalen, scen.kamera och tid) och `st/dal-bredvid-dinoland-1.jpg` (Dinoland 1 uppe till vänster).

```bash
FRAGA='&dal' bash verktyg/rendera-plats.sh node strip.mjs namn "16.4,45.6,122.5" 3 640   # körs i den här mappen, med hela sökvägen till rendera-plats.sh
uv run --with numpy --with pillow --with scipy python bilder/dal.py                       # bilderna till &dal
# hela filmen, körs från repots rot
LK_KODA=1 LK_FPS=30 LK_FRAGA=dal LK_UT=$PWD/produktion/da2/dinon-vill-bada/dinon-vill-bada-dalen.mp4 bash produktion/da2/dinon-vill-bada/rendera-snabb.sh
# stillbilder i 1920 × 1080, från repots rot
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/dinon-vill-bada 45.6 122.5 --fraga 'rost&dal'
```

**Krocken: två dammar och en vägg långt bort.** Dalens egen damm och fräkenvägg är gjorda för en tom mitt, avsnittets damm är 9 × 13 m och ligger där dinorna är.

| Sak | I dalen | Här |
|---|---|---|
| Dalens damm (`vatten.damm`) | syns | gömd, avsnittets damm är den enda |
| Dammens mitt | – | dalmeter 23 (`DM_`), så att klippans vänsterkant inte syns |
| Fräkenväggen, höjd | 5 m | 2,1 m (`VAGG_K` 0,42), ca 6,8 m bred |
| Fräkenväggen, avstånd bakom dinorna | 18,5 m | 6,0 m (`VAGG_P`), ca 1,5 m bakom bortre stranden, foten i gräs och tuvor |
| Bäcken | rinner förbi | flyttad så att mynningen möter dammens bortre vänstra hörn (`BACK_P`) |

**Väggen flyttas mellan klipp (`vaggen`)**, så att ingen fräkenstjälk står bakom ett huvud. Den rör sig aldrig inne i en scen.

| Scen | Väggen mot grundläget | Lösa växter bakom dammen (`LOSA`) |
|---|---|---|
| 6 och 23 | 1,6 m åt höger | gömda i 6 |
| 12 | grundläget | gömda |
| 13 (moln 2) | 8 m längre bort och 4,4 m åt höger, låg till höger om huvudet och under molnet | den vänstra gruppen gömd |
| 15 | 1,6 m åt höger | gömda |
| 16 (moln 3) | 8 m längre bort och 5,4 m åt höger | den vänstra gruppen gömd |
| 17 | 3 m åt höger | kvar |
| 24–28 och från 30 | 1,4 m åt vänster, till vänster om den rosa dinon eller utanför bild | gömda |
| 29 | 4,4 m åt höger | kvar |
| övriga | grundläget | kvar |

**Bäcken** är en torr sandfåra tills det tredje molnet regnar. Vattnet rinner in från längst bort 1:52,2–1:54,8, före *Hela dammen är full!* (1:55,1), och går då över i dammen (`backen`, `BACK_T`, `FULL`, `MYNN`). Ingen replik nämner det.

**Horisontbandet** (bergen med palmerna) är skjutet i sidled i scenerna 23, 25, 26, 28–31, 33, 34 och 37 (`BANDZ`), så att ingen palm växer ur ett huvud eller en nos.

**Utbytt:** palmen mot en trädormbunke, dungen och raden mot dalens växter, lösa tuvor mot dalens tuvor, den mörka strandkanten mot ljus sand som gräset växer in över, trollsländans sten mot en flat sten ur dalens damm. **Kvar som de var:** dammen, vattnet, speglingen, ringarna, glittret, den spruckna jorden, molnen, regnet, dinorna, trollsländan och kritan.

**Trädormbunken** ligger på palmkortets mått. Droppen hänger i samma punkt (`SPETS`), så puttandet, gungningen och droppens fall är desamma. Trollsländan sitter på bladets båge (`BLAD` 518, 242). Flows bild hade för kort stam (spetsen hängde en tredjedel upp), så `dal.py` lägger stammen två varv och behåller kronan. Vid foten står en ormbunke, vass och en ormbunke till.

**Flyttad kamera:** en, närbilden på droppen (scen 8.2, 0:45–0:46): 0,45 m längre bort och 0,25 m högre, så att både trollsländan på bågen och droppen får plats. Kameran i scen 17 (1:45,5–1:47,8) är också flyttad, så att den inte är densamma som i nästa scen. Alla andra kameror står där de stod.

**Val som gjordes utan att fråga:**

- Dalens fallande löv är gömda, de såg ut som smuts bredvid molnen och dropparna.
- Bärklasen är borta med palmen.
- Ingen fräkenstjälk står bakom ett huvud (inte sett av Sanna än). Vid 1:23–1:31 når ryggkammens översta taggar upp till växterna vid väggens fot.
- Rutorna runt dammen där dinorna går (1,9 m framför till 0,9 m bakom) har inga tuvor.
- Skuggan i dammen är en kopia av ängens skugga, och `dal.js` lägger den i kön för ogenomskinligt. Kopior måste få `transparent: true` igen, annars döljer de sanden och den blöta jorden.

**Kontrollerat 24/12 (stillbilder):** alla 48 stillbilder, de känsligaste i 960 × 540. Utan `&dal`: nio bilder med gammal och ny kod i samma ordning. Sju är identiska och två skiljer sig i högst 200 bildpunkter, lika lite som gammal kod mot sig själv.

### Hela filmen, första versionen (natten till 25/12, inte sett av Sanna än)

Den här versionen finns inte kvar som film. Kontrollerna i det här stycket gäller den.

Rättat efter stillbilder i 1920 × 1080:

| Fel | Rättat | Var |
|---|---|---|
| Himmel mellan stammen och kronan på trädormbunken | stammen går hel in bakom bladen | `bilder/dal.py` |
| Bäckens grå kant såg ut som en trottoarkant nära kameran | dammens ljusa sand, fuktig närmast vattnet (`back-full.webp`) | `bilder/dal.py` |
| Skarv i mynningen och kantigt hörn till höger | bäcken går över i dammens blå och vidgas de sista 2,2 m, och högra stranden är en enda båge ut i dammen | `bilder/dal.py`, `MYNN` |
| Fräkenväggen bakom den rosa dinons huvud i molnscenerna (1:19, 1:39), och även i scen 6, 24, 27 och 29–32 | väggen står på en annan plats i de scenerna | `vaggen`, `LOSA` |
| Växterna var platt avskurna nedtill | tre små tuvor framför varje fot | `vaxt` |
| Hack i nederkanten på trollsländans sten | nederkanten är hel | `bilder/dal.py` |
| Skuggan i dammen ritades även på undersidan | bara ovansidan | `BackSide` |

**Val åt Sanna (inte sett av Sanna än):**

- Trädormbunkens stam är inte gjord om i Google Flow. I närbilden (0:45) är den lika skarp som bladen, felet satt i toppen.
- Bäcken har dammens sandstränder här. Den grå kanten är kvar i `dal.js` och på de andra platserna.
- De gråbruna strecken i den torra jorden är kvar, de finns i dagens film också.

**Kontrollerat:** filmen är renderad sex gånger under natten. Den sista är den som nu heter `-forra`.

- **Den sista renderingen:** scen 6 i 6 bilder/s. Mot den femte, två bilder i sekunden, skiljer sig bara scen 6 (0:27–0:30) i mer än 0,4 % av bilden.
- **Den femte:** alla klipp, tre bildrutor före till åtta efter, och 2:19–2:34 i 4 bilder/s.
- **Den fjärde:** 0:16–0:39, 1:03–1:12, 1:15–1:58 och 2:34–3:24 i 2–4 bilder/s. Samma ark ur den femte är lika.
- **Den första:** 0:03–3:43 i 6 bilder/s, 0:47–0:49 i 12. Inget går genom något. Rörelserna är oförändrade sedan dess, bara väggen, lösa växter, stränder och mynning har ändrats.
- Mynningen är granskad i 1920 × 1080 vid 2:02.
- Ljudet är bit för bit samma som i `dinon-vill-bada-snabb.mp4`, och längden är densamma (6 903 bildrutor, 230,1 s). Den gamla filmen är orörd.
- `verktyg/qa-film.sh` på den sista renderingen: −14,9 LUFS, topp −1,7 dBFS. Svart 3:42,6–3:43,5 (irisen) och 3:49,4 (slutet), övriga rader tomma.
- Utan `&dal`: nio bilder mot den gamla koden. Fem är identiska, resten skiljer sig i högst 299 bildpunkter. Gammal kod mot sig själv skiljer sig i upp till 200.

**Inte kontrollerat, och kända fel:**

- Filmen är sedd som bildrutor, inte uppspelad. Tempot i vinden och vattnet är inte bedömt.
- Hela filmen är inte renderad i 1920 × 1080.
- Ljudet är jämfört, inte lyssnat på.
- En tunn brun strimma syns i den närmaste strandkanten i scenen vid 2:22. Den finns i dagens film också och är inte rättad.

### Oberoende granskning och rättningar (25/12, inte sett av Sanna än)

En ny Claude-subagent (Opus), som inte varit med i arbetet, såg den första versionen som bildrutor med replikerna bredvid. Den hittade 49 saker: 38 säkra, 10 osäkra och en där den inte skrev vilket. **25 är rättade, 2 delvis och 22 inte.** Rättningarna ligger i `film.js` bakom `D5`. Repliker, tider, ljud och handling är desamma. Scennumren är kamerascenerna i `film.js`.

| Nr | Tid | Fynd | Rättat? |
|---|---|---|---|
| 1 | 1:57,1 | Bäcken är torr och sedan full mitt i ett klipp | **Rättat.** Vattnet rinner in 1:52,2–1:54,8, före *Hela dammen är full!* |
| 2 | 3:35,8–3:37,1 | Trollsländan är över den rosa dinon och i nästa klipp på den lilla | **Rättat.** Den flyger tillbaka mot den lilla före klippet |
| 3 | 1:03,4 | Rosa dinon står på gräset, i nästa klipp i dammen | Inte rättat. Att visa steget är ny handling |
| 4 | 1:03,4, 1:23,0, 1:47,8 | Molnet byter plats i bild vid klippen | Inte rättat. Molnet står för sig i varje kamera, och en flytt ändrar räkningen och regnet |
| 5 | 1:47,8 | Samma kamera före och efter klippet, dinon byter håll | **Rättat.** Egen kamera i scen 17 |
| 6 | 3:16,1 | Trollsländan dyker upp mitt i bild | **Rättat.** Den börjar utanför bild |
| 7 | 2:14,9 | Kritan finns plötsligt i bild | **Rättat.** Den flyger in ovanifrån före klippet |
| 8 | 3:28,7–3:33,7 | Trollsländans stjärt och vinge går in i den lillas panna | **Rättat.** Den sitter 5 cm högre (`LYFT`) |
| 9 | 3:33,9–3:34,2 | Trollsländan sjunker framför ögat när den lyfter | **Rättat.** Den lyfter uppåt |
| 10 | 3:16,3–3:18,2 | Den andra fontänen börjar bredvid munnen och är kvar när munnen är stängd | **Rättat.** Strålen följer munnen och tonar ut när den stängs |
| 11 | 0:33,5–0:38,9 | Sittande: framtassarna i luften, bakbenen syns inte | Inte rättat. Posen är riggens sittställning. En ny pose behöver Sannas öga |
| 12 | 3:05,1–3:24,3 | Ryggtaggarna försvinner in i den lillas mage, bakfoten sitter på sidan | Inte rättat. Det är ritten själv, en ny sits är ny handling |
| 13 | 3:05,1–3:05,6 | Dropparna vid landningen kommer mitt på kroppen | **Rättat.** De börjar vid vattenlinjen |
| 14 | 1:33,2, 2:05,8, 2:29,3, 2:36,0, 2:59,2 | Samma sak med dropparna vid stegen och plasket | **Rättat.** Samma ändring |
| 15 | 1:05,0, 1:24,3, 1:49,5 | Regnet syns framför molnet | **Rättat.** Det börjar under molnet |
| 16 | 2:10,7 | Den första fontänen kommer ur en stängd mun | **Rättat.** Munnen är öppen när strålen kommer |
| 17 | 0:45,0–0:46,2 | Trollsländans stjärt är bakom stammen och vingen framför | **Rättat.** Den sitter längre ut på bladet (`BLAD` 518, 242) |
| 18 | 2:05,3 | *Där kom plasket!* sägs efter plasket | Inte rättat. Repliker och tider är låsta |
| 19 | 2:11,6 | *… är en fontän!* sägs efter strålen | Inte rättat. Samma skäl |
| 20 | 3:12,3 | *Vilken plasksvans!* sägs strax efter | Inte rättat. Samma skäl |
| 21 | 0:10,5–0:14,5 | *Titta, en damm!* men bara tankebubblan syns | Rättat 26/12: bubblan är borta, dinon får syn på dammen, och strandkanten syns framför henne |
| 22 | 0:27,0–0:30,6 | Inget hål där dinon gräver, tassarna rör sig lite | Inte rättat. Ett hål är ny handling |
| 23 | 3:29,5–3:32,9 | Trollsländan sägs vara blöt, men det droppar från den lillas haka (osäkert) | Inte rättat. Båda blev blöta i skakningen |
| 24 | 2:15,3–2:19,7 | En palm växer ur den rosa dinons huvud | **Rättat.** Horisontbandet flyttat (`BANDZ`) |
| 25 | 2:41,9–2:47,3 | En palmstam under den lillas haka | **Rättat.** Samma |
| 26 | 3:24,3–3:26,9 | En palm bakom den lillas huvud | **Rättat.** Samma |
| 27 | 1:36,9–1:45,6 | Väggens kant och ett blad tätt mot halsen och munnen | **Rättat.** Väggen längre till höger |
| 28 | 1:16,2–1:23,0 | Väggen börjar i halsens kontur | **Rättat.** Samma |
| 29 | 2:23,7–2:27,8 | Palmblad som morrhår vid den lillas nos | **Rättat.** Horisontbandet flyttat |
| 30 | 2:58,4–3:04,5 | Dungen bakom den lillas nos | **Rättat.** Samma |
| 31 | 1:12,3–1:14,0, 1:34,0–1:36,8 | Tuvor och vass bakom ryggkammen | **Rättat.** De är gömda i scen 12 och 15 |
| 32 | 3:37,1–3:42,0 | Bäcken bakom den lillas hals, horisonten bakom huvudena | **Delvis.** Palmerna är flyttade, bäcken och horisonten går bakom dem som förut |
| 33 | 1:05,0–1:16,0, 1:23,0–1:25,5 | Pölen har en mörk, suddig skugga och en taggig kant | **Rättat.** Den mörka kanten är hälften så stark |
| 34 | 1:07,7, 1:28,2, 1:54,8 | Molntussarna är platta vita cirklar utan krita | **Delvis.** De har fått ljusblå skugga men inget kritkorn |
| 35 | 1:20–1:22, 1:41–1:44 | Skenet runt molnet bleker väggen och bergen | **Rättat.** Det är mindre och sitter högre |
| 36 | 0:17,0, 0:33,7 | Dammolnen är tunna ringar | Inte rättat. De tonar bort på en halv sekund |
| 37 | 0:30,7–0:32,8, 1:33,0–1:36,8 | Det bortre ögat är ett smalt streck | Inte rättat. Det är figurens ansikte i halvprofil, och det ligger i `bas.html` som är frusen |
| 38 | 2:47,9 | Samma öga ser grått och utsmetat ut (osäkert) | Inte rättat. Samma skäl |
| 39 | 2:42,2–2:42,8 | Ett litet plask utan orsak | **Rättat.** Borttaget i bild, ljudet är orört |
| 40 | 0:30,6–0:32,9 | Trollsländan skärs av bildkanten | **Rättat.** Den är 0,2 m längre in |
| 41 | 2:19,7–2:23,0 | Ljusblå fläckar i fräkenväggen | Inte rättat. Det är bäcken som syns mellan stjälkarna |
| 42 | 0:55,9–1:03,4 | Moln 1 räknas i helbild, inte halvbild (osäkert) | Inte rättat. Kritan, molnet och dinon ska få plats samtidigt |
| 43 | hela | Skuggorna faller åt vänster fast ljuset är uppe till vänster (osäkert) | Inte rättat. Det är dalens ljus på alla platser |
| 44 | 2:05,0–2:07,0 | En vit droppe vid munnen ser ut som dregel (osäkert) | Inte rättat. Den hör till plasket |
| 45 | 2:58–3:06 | En mörkbrun strimma nederst där vattnet möter gräset (osäkert) | Inte rättat. Känt sedan förut, den finns i filmen utan dalen också |
| 46 | 1:57,2–2:19,0 | Bäcken möter dammen i ett kantigt hörn (osäkert) | Inte rättat. Det är ingen skarv, formen är en smaksak |
| 47 | 3:10,0–3:12,0 | Plasket från svansen går över sanden (osäkert) | Inte rättat. Det är dinon som plaskar |
| 48 | 0:38,9–0:45,0, 0:51,3–0:55,8, 2:42,0–2:47,0 | Nästan stilla partier (osäkert) | Inte rättat. Tiderna är låsta |
| 49 | introt | Titeln står i himlen, Flygturen läggs till senare (osäkert) | Inte rättat. Introt ska inte röras nu |

**Sett av mig under rättningen:** vid 3:19,7–3:20,1 går trollsländan delvis utanför bildens överkant innan den landar. Så var det förut också. Inte rättat.

**Att fråga Sanna om:** den sittande posen (11), ritten (12) och hålet där dinon gräver (22).

**Så är filmen gjord:** 0:30–3:43 är renderat om (0:30–1:03, 1:03–2:23, 2:27–2:35 och resten var för sig) och insatt i filmen. Introt fram till 0:30 och prenumerera-kortet är de gamla bildrutorna, omkodade en gång.

**Kontrollerat på den här versionen:**

- 6 903 bildrutor, 230,1 s. Ljudet är kopierat och bit för bit samma som förut. `dinon-vill-bada-snabb.mp4` är orörd.
- 0:30–3:43 sett i 6 bilder/s ur de nya bitarna. Inget nytt går genom något.
- Skarvarna vid 0:30, 1:03, 2:23, 2:27, 2:35 och 3:43 jämförda ruta för ruta i siffror, de fyra första även i bild: rörelsen fortsätter och färgen är densamma.
- 0:00–0:30 och kortet: ingen synlig skillnad mot den förra versionen (jämfört i halv storlek).
- `verktyg/qa-film.sh`: −14,9 LUFS, topp −1,7 dBFS. Svart 3:42,6–3:43,5 (irisen) och 3:49,4 (slutet), övriga rader tomma.
- Utan `&dal`: 15 bilder med gammal och ny kod. 14 är identiska, en (2:25) skiljer sig i 928 bildpunkter längs konturen. Gammal kod mot sig själv skiljer sig i 86 bildpunkter i en annan bild.
- Tolv stillbilder i 1920 × 1080 ur den här koden ligger i `stills/omgang-4/`.

**Inte kontrollerat:** filmen är sedd som bildrutor, inte uppspelad, och ljudet är inte lyssnat på. Rättningarna är inte sedda av granskaren.

**Utkast till publiceringen (inte sett av Sanna än):** texten i [youtube.md](youtube.md) och miniatyren `thumbnail/miniatyr-dinoland.png` (hjälten ur Google Flow, 0 krediter, originalet i `thumbnail/flow/`). Miniatyrens rad ligger i `verktyg/miniatyr-dinoland.html`, `id: '5'`.

### Om Dammen ska se likadan ut från andra platser

Då måste dalens egna delar göras om (inget av det är gjort):

- **Dammen:** samma form som här (två bukter, ca 9 m djup och 13 m bred), sandstrand med gräs som växer in i stället för kontur, och mitten vid dalmeter 23.
- **Fräkenväggen:** ca 2,1 m hög och 6 m bakom gånglinjen, i stället för 5 m hög och 18,5 m bort. Från långt håll ser den då mindre ut, så Stora ängen och Stenbacken behöver nya stillbilder.
- **Bäcken:** mynningen i dammens bortre vänstra hörn, och samma läge (torr eller rinnande) som i avsnittet.

## Kontroller (24/12, versionen från omgång 3, kl. 16:01)

- **Glidkoll och huvudkoll** (`rorelsekoll.mjs`): inget nytt. Lilla dinon glider inte. För rosa dinon listas samma ställen som förut: landningen i pölen (1:07), stegen i vattnet (1:33) och skakningen (3:27). Körd före de sista ändringarna, som bara rörde växterna och moln 3.
- **Ljudet:** inga ljudrader i `film.js` är ändrade, längden är densamma (3:43, 3:50 med kortet). Två fniss (2:05 och 2:11) tonar ut 0,18 s in i nästa replik, som före omgången.
- **`qa-film.sh` på hela filmen (30 bilder/s):** raderna är tomma. Det svarta 3:43 är pausen före prenumerera-kortet och 3:49 är kortets slut. −14,9 LUFS, toppen −1,7 dBFS.
- **Bilden:** en stillbild per kamera bredvid samma bild före omgången och bredvid Dinoland 1, hela filmen glest, och 6 bilder/s på hoppet i den torra dammen (0:14), upp på land och moln 3 (1:45), plasket (1:59), lilla dinons gång (2:19) och skakningen (3:24, 3 bilder/s).
- **Inte kontrollerat:** ingen har lyssnat på *Moln nummer tre* (1:42). Whisper är inte kört om, eftersom rösten är oförändrad. Växtbilderna är 1 376 px breda, till slutrenderingen i 1080p kan de hämtas i 2K ur Flow.
- **Förra versionen** (kl. 02:34) ligger kvar som `dinon-vill-bada-snabb-forra.mp4` tills den nya är godkänd.

### Sannas feedback på filmen (25/12, senaste rundan)
Tiderna i hennes kolumn gäller filmen före. **Trollsländan är borta ur filmen**, så allt om den längre upp gäller äldre versioner (den flata stenen vid vattnet är kvar).

| Hon skrev | Ändrat |
|---|---|
| 0:23 "edge of road blink a bit" | ängens skuggyta skrev djup och täckte sanden i vissa bildrutor: `depthWrite = false` på den. Strandmasken har inga mipnivåer |
| 0:42 "rosa ser något glimra på bladet" | hon hör ett pling, tittar upp, klipp till droppen som glimrar, hon går dit |
| 1:26 "remove counting stickers" | siffrorna syntes bara när molnet ritades, inte i regnbilderna (helt borta sedan 26/12) |
| 1:52 "improve splashes" | plasket är i tre lager, skum och kronor bara där det finns vatten |
| 2:23 "improve water animation" | ny vattenshader |
| 2:57 "better transition" | rosa dinon simmar en halvcirkel ut från stranden |
| 3:23 "improve transition to them going up from bath" | ny scen 33: rosa dinon simmar in med lilla dinon på ryggen, lilla dinon hoppar av och båda går upp |
| 3:26 "remove trollsländan" | borta överallt, med repliken `c11` |

- `c13-blot` är ersatt av `c13-haha` (bara "Haha!", klippt ur den gamla tagningen): ElevenLabs-krediterna var slut.
- `BANDZ` och `vaggen` räknar på scennummer: en ny eller borttagen scen flyttar dem.

### Vattnet igen (25/12, kvällen)

Sanna, 3:22: *"improve water animation"*. Vid 3:22 är det **fontänen** som syns. Dinorna går upp först 3:24–3:30. Båda är omgjorda. Röst, ljud och tider är orörda.

| Tid | Fel | Nu |
|---|---|---|
| 3:21,5–3:24 (och 2:13–2:15) | tre raka rör som började bredvid munnen, droppar genom Rosas öga, ingenting hände i ytan | en stråle ur den ritade munnen (`munV3`) i en båge, i samma krita som plasken (`VMON`). Den delar sig på väg ner och slår ner i dammen med krona, skum och ringar. Den släpper från munnen när hon stänger den |
| 3:21,5 | Rosa tittade mot kameran, så strålen gick över ansiktet | hon vänder nosen framåt medan hon sprutar, och Lilla följer strålen med blicken |
| 3:24–3:27, 2:58–3:00, 2:50 | ringarna följde med den som simmade som en tallrik | ringarna tonar ut när kroppen rör sig, och ett svall stannar kvar i vattnet efter den (`svallet`, `uFart`) |
| 3:28,6 | landningsplasket var större än Lilla och gick upp på gräset | 60 % så brett och lägre |
| alla plask | skummet var halvgenomskinliga fläckar ovanpå bilden, även på gräset | skummet ligger i ytan (i vattenshadern), klipps vid stranden och löses upp |
| 3:27–3:30 | inget vatten rann av dem | droppar från undersidan och hakan (`rinner`) |

- Alla vågor räknas ur banan och tiden, aldrig ur bilden före, så filmen kan renderas i bitar.
- Rosas droppar pausar när Lilla står framför henne: de ritas ovanpå 3D-bilden och skulle annars synas på Lilla.
- Småplasken i simturen (3:25) ligger framför Rosa i stället för på ryggen. Det lilla plasket efter landningen är borta i bild.
- Vattnet är detsamma med och utan `&dal`, så den gamla varianten utan dalen får också det nya vattnet om den renderas om.
- **Kontroll:** ljudet är bit för bit detsamma som i förra versionen (avkodat och jämfört), 3:50. `qa-film.sh` utan anmärkning. Tätt granskat i stillbilder (6 per sekund) 2:12–2:17 och 3:20–3:31, glesare 1:05–3:20.

### Sannas feedback 26/12

Röst, repliktider och längd (3:50) är orörda, och inga krediter är använda. Introt till 0:07 och prenumerera-kortet är desamma.

| Hon skrev | Ändrat |
|---|---|
| 0:14 "remove tankebubbla" | bubblan och dess två ljud är borta. Dinon får syn på dammen, trampar av iver, tittar på oss och tillbaka på dammen. Kameran visar strandkanten hon ser. Scenen är lika lång |
| 1:06 "remove counting animation" | siffermärkena är borta på alla tre ställena (1:04, 1:23, 1:46), och koden med dem. Molnet hoppade och fick ett gult sken på räkneordet: också borta. Molnet svävar bara. Malin räknar som förut |
| "polish overall", "make video look beautiful animation" | tabellen nedan |

| Tid | Såg stelt eller ofärdigt ut | Nu |
|---|---|---|
| hela filmen | huvudet stod helt stilla mellan rörelserna | det söker svagt hela tiden (under 2,5°) |
| hela filmen | det bortre ögat blev ett svart streck på nosen i halvprofil | det ritas först när det syns som ett öga (ersättningen i `index.html`), och huvudet är vridet lite mer mot oss 0:11, 0:31 och 2:51 |
| 0:17, 0:34 | dammet när hon landar var platta cirklar | målade tussar i sandens färg (`dammet`) |
| 0:23, 1:13 | foten som lyftes var den bortre, gömd bakom benet | den främre foten lyfts och sätts ner (`E.fot`), plasket ligger runt den |
| 0:33–0:39 | hon satt med tassarna i luften | alla fyra fötterna står i marken (`sittR`) |
| 0:50 | nosen nådde inte stammen när hon puttade | den når fram |
| 0:55–0:59 | stod still och besviken | suckar, tittar upp igen, skakar på huvudet, svansen sjunker |
| 1:00, 1:20, 1:41 | tittade rakt fram medan kritan ritade | blicken följer kritans spets, sedan molnet |
| 1:11, 1:32, 1:58 | molnen poffade i platta cirklar | små målade moln som far ut och tunnas bort (`poffet`) |
| 1:45 | munnen stod vidöppen i tre sekunder | hon gapar, ler, och blundar glatt på *jättemoln* |
| 1:50 | nosen klipptes av bildkanten i hoppet upp på land | hela hon ryms |
| 2:33 | *Det kittlar* utan att något hände | den lilla lyfter tassarna i taget i vattnet |
| 2:27, 2:45 | skuggan på sanden var nästan svart | ljusare |
| 2:45–2:50 | den lilla stod still och ledsen | tittar på vattnet, upp på rosa dinon, suckar, skakar på huvudet |
| 2:57, 3:01 | rosa dinons huvud snärtade till på en bildruta | en halv sekund per vridning, och blicken går inte genom huvudet |
| 3:02, 3:24 | hon vände runt på stället i vattnet | hon simmar en båge (`simRunt`, radie 0,8 m) |
| 3:05 | hoppet kom utan ansats | den lilla laddar, rosa dinon gungar inbjudande |
| 3:33 | dropparna kom bara från huvudet när hon skakade sig | från huvud, rygg och svans |


**Kontroll 26/12:** `qa-film.sh` utan anmärkning (det svarta 3:42 är pausen före kortet). `rorelsekoll.mjs`: ingen fot glider på land (3:02 och 3:24 listas, där simmar de). Introt, kortet och rösten är jämförda med förra versionen: ljudet skiljer sig bara vid 0:09–0:10, där bubblans två ljud låg. Alla ändrade ställen är granskade i täta bildremsor. Ingen har lyssnat på filmen.

**Kvar, inte ändrat:** *… är en fontän!* och *Vilken plasksvans!* sägs strax efter att det hänt (repliktiderna är låsta). Inget hål där dinon gräver 0:27 (det vore ny handling). Rosa dinon står ganska stilla 1:45–1:47 och 0:45–0:48, där hon tittar uppåt med avsikt.

## Ny öppning (27/12, beats godkända av Sanna: "Ja, bygg den")

*"i just dont like the dino walk and the cut to another walk"* och *"intro with o oo sound it a bit jagged"*. *"Vad varmt det är idag!"* och "oj" fick vara kvar. Scen 1 och 2 (gången och springet) är ersatta, resten av berättelsen är oförändrad men ligger senare:

1. Rosa dinon sitter och är varm, flämtar med huvudet hängande och röda kinder. Hon fläktar sig med svansen, allt fortare (`E.flakt`, `FLF`), gräset fladdrar. Hon orkar inte mer: svansen dunsar ner och hon pustar ut.
2. Närbild, huvudet åker upp: "Oj!" (`dinon-oj-1` från 0,2 s, så att det lösa "o" är borta).
3. Dammen från marken, *"Titta, en damm!"*. Kameran ligger på 0,13 m så att det inte syns att den är torr.
4. Tillbaka till henne: *"Där vill rosa dinon bada."* Hon reser sig och skuttar fram (`BADH`). Klippet ligger mitt i skuttet, och scen 3 fortsätter det till strandkanten och badhoppet.

Repliken `a02` är en enda fil, delad i sin paus vid 1,74 s (`MALIN.push` med fyra värden: tid, fil, längd, start). Dinobädden börjar 1,2 s tidigare, under jingelns slut, annars blir det tyst 6,3–7,3 s. `&introljud` finns inte längre. `introljud-prov.mp4` är ljudprovet från före ombygget.

## Inget vajar i bakgrunden (27/12)

Sanna: *"Stäng av vajandet i träd, gräs och växter i Dinoland 2, 3 och 5 också, som i 4:an"*. `DALEN.vind(0)` i `film.js`, och avsnittets egna växter rör sig inte längre av sig själva. Det som händer i berättelsen är kvar: gräset fladdrar när hon fläktar med svansen, och palmen rör sig när hon knuffar den. Tider, röst och ljud är orörda. Film: `dinon-vill-bada-dalen-j7.mp4`.

## Pusten och plasken (28/12)

Sanna på j7: *"make pustande more clear"* (0:07) och *"imporve splags animation"* (2:28). Film: `dinon-vill-bada-dalen-j9.mp4`. Repliker och tider är oförändrade.

- **Pusten:** tre andetag i stället för flämtningar, det sista störst och i närbild. Bröstet växer och huvudet lyfts vid inandningen. Vid utandningen sjunker hon ihop lite, blundar, öppnar munnen, blir röd om kinderna och blåser ut ett litet moln. Första kameran är närmare, och klippet till närbilden ligger 0,8 s tidigare. Svansfläktandet börjar 8,1 s (förut 7,65). Ljuden är `dinon-pust-3` två gånger och `dinon-pust-1`, `flamt-2` är borta.
- **Plasken:** den uppskalade bilden av en krona är borta. Vattnet kastas upp i tungor ur vitt skum, delar sig i droppar, faller i bågar och ger små kronor där det slår ner. Gäller alla plask i filmen och fontänens nedslag.
- **2:27–2:30:** svansen lyfts och slår i ytan när plasket börjar, och dropparna till lilla dinons nos kommer ur det tredje plasket. Dropparna i rosa dinons ansikte (3:18) kommer på samma sätt ur den lillas svansplask.
- **Badhoppet 2:11:** plasket och dess ljud ligger 0,08 s senare, så att de börjar när fötterna når ytan.
- **3:32:** plasket i strandkanten är litet och ligger i vattnet, förut hamnade det på sanden.

**Kontroll:** täta bilder (6/s) ur filmen vid 0:05–0:12 och vid plasken 1:16, 1:53, 2:11, 2:17, 2:27–2:30, 3:14, 3:18, 3:25 och 3:32. `qa-film.sh` utan anmärkning. Ljudet är mätt mot j7: det skiljer bara i öppningen och vid badhoppet, resten är kodningsbrus. Ingen har lyssnat på de nya pustarna.
