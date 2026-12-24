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
| **Summa** | **ca 3 050 av 6 000** (putsomgångens tak: 500) |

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

## Kontroller (24/12, versionen kl. 02:34)

- **Glidkoll och huvudkoll:** det som listas är klipp, hopp, nysningen (0:33), landningen i pölen (1:07), stegen i vattnet (1:33) och skakningen (3:27).
- **Repliker mot läten:** ur `window.LJUD` och filernas verkliga längd. Två fniss (2:04 och 2:11) tonar ut högst 0,05 s in i nästa replik, resten går fria.
- **Bildremsor** ur den färdiga filmen: hela filmen glest, och tätare på moln 1–3, landningen på ryggen och scenerna 25–27.
- **`qa-film.sh` på den färdiga filmen (30 bilder/s):** raderna är tomma. Det svarta 3:43 är pausen före prenumerera-kortet och 3:49 är kortets slut. Ljudet ligger på −14,9 LUFS, toppen på −1,7 dBFS.
- **Whisper på hela filmen:** alla 33 repliker finns, i manusets ordning. Whisper skriver *mål* för *moln* i *Moln nummer två* (1:20) och *tre* (1:42) och *flasket* för *plasket* (2:05). Ingen har lyssnat.
