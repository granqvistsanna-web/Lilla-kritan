# Dinoland 5: Dinon vill bada

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)). Manuset ligger i [manus.md](manus.md), Malins repliker i [rost.txt](rost.txt).

> **Sanna, lyssna först på *Moln nummer tre. Oj, ett jättemoln!* (1:42 i filmen).** Whisper hör *mål* i stället för *moln* i fem olika tagningar, och i den här versionen även i *Moln nummer två* (1:20). Det är antagligen whisper som hör fel, men ingen har lyssnat.

| Fil | Vad |
|---|---|
| `film.js` | hela filmen: dammen och vattnet, tidslinjen, rörelserna, kamerorna, molnen, regnet, plasken, fontänen, kritan och ljuden |
| `index.html` | laddar avsnitt 2:s `bas.html` (dinorna, ansiktena, ängen, palmen, ljuset, ändras aldrig här) och lägger in `film.js` |
| `rost/`, `rost-langd.json`, `rost-niva.json` | replikerna, deras längder (hela tidslinjen räknas ur dem) och lyftet per replik till samma ljudstyrka |
| `tagning/` | Malins hela tagning (`tagning-1.mp3`) och omtagningarna (`tagning-2` till `-5`), orörda. *Moln nummer två* och *tre* kommer ur `tagning-4`. *Det räcker till tårna!* kommer ur `tagning-2`, för i den första lät det som *läcker* |
| `bilder/` | de tre molnen, tankebubblan och plasket ur ElevenLabs, friställda. `original/` = som de kom, `jobb.json` = prompterna, `moln.json` = konturen och detaljstrecken som kritan ritar |
| `bilder/fond.py`, `dungen.webp`, `raden.webp`, `fond.json` | växterna vid dammen ur Google Flow, frilagda (`original/dungen.jpg`, `original/raden.jpg`, prompterna i `bilder/flow-prompter.md`) |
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
- **Plask:** `plask: [[tid, x, z, storlek, 1 = bakom dinorna]]` i scenen. Över 0,14 får det kronan ur `bilder/plask-krona.png`.
- **Fontänen:** `font: [[start, slut, 1 = i en båge, 0 = rakt upp]]`.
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
- **Molnen kommer ett i taget** och krymper medan det regnar. Siffran kommer som klistermärke på Malins ord och tänds då.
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
| Oförändrade kameror | introt, tankebubblan 0:12, före nysningen 0:32, droppen 0:46, moln 1 1:01, fötterna 1:11, svansen 1:59, fontänen 2:12, 2:48, ryggen och trollsländan 3:03–3:22, hejdå 3:41 |

**Gången:** lilla dinon går in på land med avsnitt 3:s gång med viktöverföring (`torr: 1`).

**Stillbilder:** `stills/omgang-3/fore-*.jpg` och `efter-*.jpg`, samma nummer är samma tid, och `ark-fore.jpg` och `ark-efter.jpg` med alla kameror.

## Kontroller (24/12, versionen från omgång 3, kl. 16:01)

- **Glidkoll och huvudkoll** (`rorelsekoll.mjs`): inget nytt. Lilla dinon glider inte. För rosa dinon listas samma ställen som förut: landningen i pölen (1:07), stegen i vattnet (1:33) och skakningen (3:27). Körd före de sista ändringarna, som bara rörde växterna och moln 3.
- **Ljudet:** inga ljudrader i `film.js` är ändrade, längden är densamma (3:43, 3:50 med kortet). Två fniss (2:05 och 2:11) tonar ut 0,18 s in i nästa replik, som före omgången.
- **`qa-film.sh` på hela filmen (30 bilder/s):** raderna är tomma. Det svarta 3:43 är pausen före prenumerera-kortet och 3:49 är kortets slut. −14,9 LUFS, toppen −1,7 dBFS.
- **Bilden:** en stillbild per kamera bredvid samma bild före omgången och bredvid Dinoland 1, hela filmen glest, och 6 bilder/s på hoppet i den torra dammen (0:14), upp på land och moln 3 (1:45), plasket (1:59), lilla dinons gång (2:19) och skakningen (3:24, 3 bilder/s).
- **Inte kontrollerat:** ingen har lyssnat på *Moln nummer tre* (1:42). Whisper är inte kört om, eftersom rösten är oförändrad. Växtbilderna är 1 376 px breda, till slutrenderingen i 1080p kan de hämtas i 2K ur Flow.
- **Förra versionen** (kl. 02:34) ligger kvar som `dinon-vill-bada-snabb-forra.mp4` tills den nya är godkänd.
