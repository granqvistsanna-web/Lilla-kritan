# Dinoland 3: Dinon gömmer sig

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)). Manuset ligger i [manus.md](manus.md) (manus 3). Byggd natten 24/12 efter [bygge-3-6.md](../bygge-3-6.md).

| Fil | Vad |
|---|---|
| `dinon-gommer-sig-omg9.mp4` | den senaste förhandsvisningen (omgång 8, med Malins alla rader) |
| `dinon-gommer-sig-snabb.mp4` | den första förhandsvisningen (960 × 540) med röst, ljud, intro, kritring och prenumerera-kort |
| `film.js` | hela filmen: platsen, buskarna, gräset, gömposerna, scenerna, kritan och ljuden |
| `index.html` | laddar avsnitt 2:s frusna `../dinon-sitter-fast/bas.html` med `film.js`. Basen läses bara, den ändras aldrig |
| `rost/`, `rost.txt`, `rost-langd.json` | Malins repliker och deras längder. Hela tidslinjen räknas ur längderna. `rost-2026-12-28.txt` är de 17 rader som spelades in 28/12 |
| `bilder/` | buskarna, löven och bladbakgrunden ur ElevenLabs, dungen och gräset ur Google Flow (frilagda), `original/` källbilderna, `jobb.json` prompterna, `frilagg.py` friläggningen, `kontur1–3.json` konturerna som kritan ritar |
| `rendera-snabb.sh` | förhandsvisningen. `rendera-snabb.sh ljud` lägger bara nytt ljud på `bild.mp4` |
| `strip.mjs` | bildremsor direkt ur scenen till `st/`: `node strip.mjs namn "a:b:steg,t,t" [kolumner] [bredd] [--js uttryck]` |
| `rorelsekoll.mjs`, `ljudkoll.mjs` | glidande fötter och ryck i huvudet, och repliker ovanpå varandra eller på ett läte. Kommandona står överst i filerna |
| `gom-prov.js`, `prov.html` | stillbildsproven av gömställena (godkända av Sanna) |

## Så fungerar det

- **Platsen:** palmen står på z 0. Gräset ligger bakom till vänster (`GX`, `GZ`), buskarna på rad till höger (`BM` = bredd och höjd, `GLUGG` = 1,6 m mellan dem). Allt räknas från de måtten.
- **Gömposerna** (`rosaLos`, `lillaLos`) löses en gång när sidan laddas, i den kamera där de först syns: `kant` (sticker ut så många meter förbi buskens kant), `ogon` (ögonen så högt över bladen), `nosz` (nosen vid stammen). `blanda` låter en pose övergå i en annan med bakfötterna stilla.
- **Buskarna rör sig** (`buskRor`): vinden alltid, `skak` när någon fnissar i dem, `gung` när någon puffar. Några lösa blad (`FAST`) rasslar för sig och andra faller (`LOVF`).
- **Ansiktena** ritas ovanpå 3D-bilden och suddas där buskar, gräs, palm eller den närmare dinon står framför (`ansikten`).

## Kommandon

```bash
bash produktion/da2/dinon-gommer-sig/rendera-snabb.sh
```

Kontrollerna körs från mappen:

```bash
FRAGA='&dal' node rorelsekoll.mjs /tmp/koll && uv run --with numpy python ../stenar-till-frukten/glidkoll.py /tmp/koll-glid.json
```

```bash
node strip.mjs --js 'window.LJUD' > /tmp/l.json && node ljudkoll.mjs /tmp/l.json
```

## Val som gjordes i stället för att fråga

- **Lövverket är nya bilder ur ElevenLabs** (åtta körningar: tre buskar, gräset, löven och bladbakgrunden) i samma krita som palmen. Dinorna, palmen, ängen och trollsländan är avsnitt 1 och 2:s.
- **Palmen utan grästuvor vid foten** (`kritig/palm-utan-klase-utan-gras.png`): de gamla tuvorna hade vita rester. Tre av ängens tuvor står där i stället.
- **Förvåningen är en liten rund mun** (`UT.forv`), inte den stora munnen med tänder, som såg skrämd ut.
- **Slutet är en ny bild** där båda tittar mot barnet framför jättebusken. Kritringen skulle annars ha slutit sig om bara en buske.
- **De svagt inspelade replikerna lyfts i mixen** (`LYFT_R`). Tagningarna är orörda.
- **Inga löv på dinorna:** först togs löven på huvudena bort, sedan även lövet på nosen (Sanna 26/12: *"Ja, ta bort det"*). Inga repliker är ändrade.

## ElevenLabs, 24/12

| Körning | Krediter |
|---|---|
| Röst: Malin, 34 repliker i hela tagningar (v4) | 1 431 |
| Bilder: 8 st, id `8nDAr5VMPwROQB3XcR4m`, `KazJ8gUTxIzRb89Guxio`, `Kyw9Zqrt4j6jLnCJdvKk`, `SigB35FDMCgVajGsrne0`, `hVvMDipVX7RNb0vHwgbV`, `QzBDBQiKEuZw4ykAzsUL`, `kdIzEUNJLzYN8BM5HJXG`, `nwih16HD2MRghFt3nWCc` | ca 2 000 |
| Bilder omgång 3, inga av dem används: berg, sten, träd, växter (`bilder/jobb-plats.json`), id `4YBMzAmupPG4YF9XhkKm`, `mYmXwFuKubgzNf3jSq5n`, `9Q2iwHhp3pqlox5wlvzu`, `OLvWNWLtN98g3QelmXfT` | ca 1 000 |
| Skogsfond i 2K (`skog-h`), id `kYzggOxOaj7iM0I3Zm7g`. 2K kostar 1 530 per bild mot ca 250 i 1K. Används inte | 1 530 |
| **Summa** (budget 6 000). Kontot var tomt 24/12 kl. 09:40, nya bilder görs i Google Flow | **ca 5 980** |

Inga nya ljudeffekter och ingen ny musik.

## Kontrollerat 24/12

- **Whisper på hela filmen:** alla 34 repliker hörs som i manuset. Ingen replik i en annan eller ovanpå ett tydligt dinoläte (`ljudkoll.mjs`).
- **Hela bilden** genomgången i 2,5 bilder/s, kontakterna i 6 bilder/s.
- **Fötterna:** glidkollen visar bara små fjädringar (högst 15 mm per ruta i bild, högst 50 mm per tillfälle) och 3:35, där båda drar in svansarna och fötterna är gömda bakom busken.
- **qa-film.sh:** tom efter kolon (svart är bara när kritringen har slutit sig och sista halvsekunden av prenumerera-kortet), −14,8 LUFS, topp −1,7 dBFS (omgång 2, versionen från 02:33, 3:54).
- **Räknas inte ut:** inget går genom något är granskat med ögat, inte med `--kontroll` (`verktyg/qa-3d.js`).

## Efter samordnarens granskning 24/12 (versionen från 01:21)

1. **Bakom palmen (0:20–0:32):** rosa dinon smyger in bakom stammen i bild (ny scen 4a). Sedan hoppar hon fram och tillbaka: när nosen syns försvinner rumpan, och tvärtom. Huvudena är isär (hon sträcker på halsen, lilla dinon lutar huvudet lägre). Nosen och svansen har var sin närbild på orden.
2. **Ljudet:** gränsen i `rendera-snabb.sh` är sänkt till 0,72.
3. **Räknebilden (2:16):** buskarna står tätare (`TATT`, bara i räknebilden och när trollsländan letar) och fyller bredden. De tänds en i taget, jättebusken sist och längst, och den sväller till på ordet *jättebuske* (`LYSER`, `SVALL`). Buskarnas mått är oförändrade.
4. **Akt 3 (3:03–3:16):** närbild på rosa dinons ansikte i *"Nej, där är det tomt"*, och en halvnära när hon tittar upp bakom den större busken.
5. **Gräset och jättebusken** granskade i 6 bilder/s: inget glider och inget går genom busken eller gräset framifrån.

Inga nya krediter användes. 

## Omgång 2, charm och rörelse (24/12)

1. **Egna händelser, kinder, musikpaus:** trollsländan tror att kullarna i gräset är kullar och provar två, som båda hoppar till (`tr7`). Vid jättebusken sätter den sig på ett blad bredvid svansen, tittar på den och flyger fel (`tr20`). Bland löven har rosa dinon riktiga runda kinder i 3D-modellen, med konturen (`PUTA`, `PUFF`). Musiken tystnar 0,75 s före *Tittut!* och *Dubbelt tittut!* och börjar om på tittutet (`TYST`); den lilla busken darrar till först.
2. **Förväntan och efterslag:** alla hopp går genom `lage()`, som nu har en längre och djupare hukning (minst 0,44 s när det finns tid), halsen 0,07 s efter kroppen och svansen led för led efter det. Hoppen bakom palmen och puffarna på svansen och busken tar sats bakåt. Buskarna svajar till när någon gått in bakom dem (`svaj`) och darrar när någon fnissar där bakom (`fnissB`).
3. **Ansiktena:** en liten ändring var 1,8:e sekund, i otakt mellan de två (`LIV`), blinkningar i egen takt, korta blickar på den andra eller på barnet i scener med `titta: 1` (`glimt`), och lilla dinon nickar som om hon räknar när hon blundar. Scener med `stilla: 1` lämnas i fred. `node ansiktskoll.mjs` mäter att inget uttryck står still över 2 s och att båda inte blundar glatt längre än så: tom.
4. **30 bilder/s:** `rendera-snabb.sh` renderar bilden i 30 bilder/s till `dinon-gommer-sig-ny.mp4`, som byter plats med den gamla först när den är kontrollerad.

Inga nya bilder, inga nya krediter.

## Omgång 3, platsen och lilla dinons gång (24/12)

Efter Sannas feedback under dagen (orden står i [format/dinoland.md](../../../format/dinoland.md) under *Platsen och kartan*). Måttet är Dinoland 1: en ren bild med få saker i kraftig krita.

1. **Dungen:** gömpalmen stod ensam (*”the palm tree just looks randm and alone”*). Bakom det höga gräset står nu en dunge i EN bild ur Google Flow (`bilder/dunge.webp`: tre palmer, ormbunkar, en kottepalm), ritad med Dinoland 1:s palm som stilreferens. Den trappar ner mot gömpalmen, som blir dungens yttersta träd. Bakom buskarna står ingenting: där ritar kritan. Blocket ”platsen” i `film.js`.
2. **Det höga gräset** är en ny tuva ur Flow i samma krita som palmens blad (`original/gras-tuva.jpg`), lagd fyra gånger i ett band av `frilagg.py`. Det gamla gräset ur ElevenLabs hade tunna streck i en annan stil. En glesare rad krittuvor längre fram och några runt ändarna gör att det växer ur ängen.
3. **Tre vida bilder är omkadrerade** så att ingen dino klipps av bildkanten: när kritan ritar buske ett och två, och när lilla dinon tittar fram ur lilla busken.
4. **Blundbilderna** (scen 2, 6, 12, 15, 19a) är halvbilder i stället för närbilder: hela lilla dinon syns med mark under fötterna och luft framför nosen.
5. **Lilla dinons gång** (`gaFot`, `GANG`): kroppen väger över i takt med stegen, höften vickar, nosen nickar lite, foten rullar av och svansen följer efter. Fötterna står fortfarande på en punkt medan de bär.
6. **Lilla dinons spring** (`spr: 1`, `SPR_L`): språng där bakbenen skjuter ifrån och frambenen tar emot, med en kort svävfas. Används i introt (i stället för de fem hoppen), när hon springer till svansen (scen 12) och när hon springer och gömmer sig (scen 27).
7. **Kontrollerat:** glidkollen som förut (högst 16 mm per ruta i bild, 3:35 är de gömda fötterna), ljudkollen 34 repliker och 48 läten utan krockar, ansiktskollen tom. `qa-film.sh` på förhandsvisningen (234,3 s, −14,8 LUFS): inget fryst, inget tyst, ingen boil, ingen röst tvärt vid klipp; svart bara vid toningen till prenumerera-kortet och i slutet. Genomtittad på kontaktkarta och en tät remsa av introt, inte i rörelse. Upplagd under Att granska som `dinoland-3` kl. 14:16.

**Provat och borttaget samma dag:** lila berg i horisonten (*”remove the moutain in bg i dont like it”*), lösa träd, sten och markväxter utställda i gräset (*”they dont look seamless”*) och en blek målad skog som fond (*”it looks bad”*). Bilderna till dem kom ur ElevenLabs och ligger kvar i `bilder/original/` (berg, sten, trad, vaxter, skog-h) som kvitto, men används inte. `tradkoll.py` räknar hur länge en stam på en viss plats står bakom ett huvud (`python3 tradkoll.py 6,-5.3`), om lösa träd skulle bli aktuella igen.

**Google Flow** (0 krediter, Nano Banana 2.1, referens `stenar-till-frukten/kritig/palm-flow.jpg`): dungen och grästuvan, två varianter av varje i `~/flow-mcp-out/dinoland-3-plats/`, de valda uppskalade i `bilder/original/dunge.jpg` och `gras-tuva.jpg`.

Gömpalmen är kvar som gömställe: replikerna säger *”Bakom palmen!”*, så en sten i stället kräver nya tagningar av a04 och a05. Dinoland 4–6 har kopior av den gamla gången och kan få den nya.

## Omgång 4: dalen (24/12)

**Förhandsvisningen är [dinon-gommer-sig-dalen.mp4](dinon-gommer-sig-dalen.mp4)** (natten till 25/12, 960 × 540, 3:54). Bilden är ny, ljudet är kopierat rakt av från `dinon-gommer-sig-snabb.mp4`, som ligger kvar orörd. Alla val nedan är Claudes, inte sett av Sanna än.

Med `&dal` i adressen står avsnittet i **Skogsbrynet** i den långa dalen (`../platser/README-dalen.md`). Utan `&dal` är filmen som förut. Palmens fot står vid −2,5 m, precis där skogsväggen tar slut: palmen och det höga gräset har skogen bakom sig, kritans tre buskar står på den öppna ängen.

**Utbytt:** dungen, de lösa grupperna, tuvorna, himlen och horisonten är dalens. Gömpalmen, de tre buskarna och de sex lösa löven är omritade i skogens stil.
**Orört:** höga gräset, bladbakgrunden i närbilden 2:42, dinorna, gömposerna, trollsländan, kritan och dess konturer, alla tider, repliker och ljud. **Ingen kamera är flyttad.**

### Val (i `film.js`, sök på `DALEN`)

- **Gömpalmen** var tegelröd mot skogens ljusa stammar. Den nya har samma form: stammens kanter ligger 1–3 px från den gamlas i en bild som är 1 452 px hög, så gömposerna stämmer. Inga frukter, eftersom klasarna klipptes av bildens överkant. Stammen är något mörkad, mot skogen och den gula dinon.
- **Buskarna och löven** såg blanka och mjuka ut mot skogens tunna, mörka linje. De nya täcker de gamla till 99,6–99,9 %, så `kontur1–3.json` och bladens nerver används som de är.
- **Ljusare skuggor och tunnare linje** (natten till 25/12, inte sett av Sanna än): i närbilderna 23.1 och 24.4 var busken mörkare än i helbilderna. `lyft` i `frilagg-dal.py` blandar in 60 % av den gamla bilden där den nya är mörkare, och `tona` tar bort den svarta linjen på palmens stam och ljusgrå prickar i kanterna. Bilderna före det ligger i `bilder/original/forra/`.
- **Skogen flyttas i sidled mellan klippen** (`SKOG_DZ`), så att ingen stam står rakt bakom ett huvud. Den står still inom varje bild. Grundläget är −0,9 m. Undantagen: 1.1 −1,8, 4.1 −1,5, 5.1 −0,4, 5.2 −0,6, 5.3 +0,1, 6.1 −0,2, 8.1 −0,4, 9.1 −2,6, 9.2 −2,4, 10.1 +0,25, 11.1 −1, 13.2 −1,3, 14.1 −1,3, 24.1 −0,7 och 28.1 −2 (de fem 6.1, 9.1, 9.2, 10.1 och 28.1 ändrade i omgång 5).
- **Horisontens palmer** ligger 7 m längre åt vänster (`bandZ` 41), så att de går fria från rosa dinons huvud bakom buskarna. I 15.1 (1:30) och 33.1 (3:25) flyttas de 6 m till (`BAND_DZ`), annars stack en palm upp ur huvudet som en tofs (inte sett av Sanna än).
- **Lövet på nosen** (14.1, 1:24; borttaget 26/12) täcker nu ögat och näsborren bakom det. De ritades ovanpå lövet, och gör det fortfarande utan `&dal` (inte sett av Sanna än).
- **Gömt:** fruktpalmen, dalens seglande löv (de såg ut som buskarnas), en rosa blomma vid rosa dinons fötter, och tuvor och blommor vid höga gräset och framför jättebusken.
- **Titeln** har två moln i stället för fyra. De två nedre hamnade framför trädkronorna.
- **Buskarnas tuvor** växer nu upp när busken landar. Utan `&dal` står de som en rad i gräset redan innan busken är ritad (syns i 22.1, 2:12).

### Nya bilder

Google Flow, Nano Banana 2.1, 0 krediter, två varianter av varje (löven en), i `~/flow-mcp-out/dinoland-3-plats/`. Referenser: den gamla bilden och skogsväggen. De valda ligger i `bilder/original/` (`palm-dal`, `busk1–3-dal`, `lov-dal`).

### Kommandon

Från repots rot:

```bash
S=produktion/da2/dinon-gommer-sig
python3 $S/bilder/frilagg-dal.py
LK_KODA=1 LK_FPS=30 bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs $S --snabb --fraga 'rost&dal' --ut "$PWD/$S/bild-dal.mp4"
bash verktyg/rendera-plats.sh ffmpeg -y -i $S/bild-dal.mp4 -i $S/dinon-gommer-sig-snabb.mp4 -i produktion/youtube/prenumerera/prenumerera.mp4 -filter_complex "[0:v]fps=30,format=yuv420p,setsar=1[v0];[2:v]scale=960:540,fps=30,format=yuv420p,setsar=1[v1];[v0][v1]concat=n=2:v=1:a=0[v]" -map "[v]" -map 1:a -c:v libx264 -preset veryfast -crf 20 -c:a copy -movflags +faststart $S/dinon-gommer-sig-dalen.mp4
node produktion/three-rum/render.mjs $S 28.9 143.2 158.5 207.3 --fraga 'rost&dal'
```

Det första friläggar bilderna och passar in dem i de gamlas mått. Det andra renderar bilden utan ljud (ca 2 min när en plats är ledig), det tredje lägger på det gamla ljudet och prenumerera-kortet. Det sista tar stillbilder i 1920 × 1080 till `stills/`; de granskade ligger i `st/dal-1080/`. `rendera-snabb.sh` gör fortfarande filmen utan `&dal`.

### Kontroller

- **Längd och ljud:** 7 030 bildrutor i båda filmerna, och ljudspåren är bit för bit lika.
- **`qa-film.sh`:** alla rader tomma, −14,8 LUFS. Svart bara vid toningen till prenumerera-kortet och i slutet, som förut.
- **Rörelsen:** hela filmen i 6 bilder per sekund, och sista och första rutan vid varje klipp. Inget går genom stammen, gräset eller buskarna, skogen står still inom varje bild, och kritans konturer stämmer med de nya buskarna. Genomgången gjordes på den första renderingen. Den slutliga jämfördes sedan med den två gånger per sekund och skiljer sig bara i de utsnitt som ändrades, och de är sedda igen.
- **1920 × 1080:** sju bilder i `st/dal-1080/`. Skogen är skarp i närbilderna och linjen på buskarna lagom.
- **Utan `&dal`:** sju bilder skiljer lika lite från dagens film överallt (2–3 av 255, komprimeringen), även där koden ändrats.
- **Alla 49 kameror** bredvid dagens film (`st/dal-fore-efter-1.jpg` till `-3.jpg`), fem bilder bredvid Dinoland 1 (`st/dal-bredvid-dinoland-1.jpg`) och kritan ritar de tre buskarna (`st/dal-ritar.jpg`). De två sista är från före den ljusare busken.

**Inte kontrollerat:** filmen är sedd som täta stillbilder, inte uppspelad med ljud. Hela filmen är inte renderad i 1920 × 1080.

**Hör till de delade bilderna i `../platser/`, inte ändrat här:** små vita prickar mellan ormbunksbladen under den lilla lutande palmen (2:25, 0:47) och en brun jordfläck längst till vänster i skogen.

## Omgång 5: oberoende granskning (natten till 25/12)

En ny Opus-agent som inte hade byggt filmen granskade `dinon-gommer-sig-dalen.mp4` mot manuset och Dinoland-reglerna och hittade 29 saker. **15 är rättade, 2 delvis rättade, 10 inte rättade och 2 är inga fel.** Inga repliker, tider, ljud eller händelser är ändrade, ingen kamera är flyttad och introt är orört. Alla val är Claudes, **inte sett av Sanna än**. Filmen före rättningarna ligger kvar som `dinon-gommer-sig-dalen-forra.mp4` tills den nya är sedd.

| # | Tid | Fynd | Rättat? |
|---|---|---|---|
| 1 | 2:39 | ”svansen” sägs över en närbild av ansiktet, reaktionen kommer sent och huvudet ser konstigt ut | **Delvis.** Hon vickar på en gång, ser in i bilden i stället för uppåt och ler från början. Att svansen inte syns när den nämns kräver ett flyttat klipp, alltså nya tider |
| 2 | 1:59 | ”Ögonen sticker upp”, men hela huvudet syns | **Rättat.** Bara ögonen och pannan är ovanför bladen |
| 3 | 2:51 | Nosarna går in i varandra | **Rättat.** Större avstånd och en lugnare nick |
| 4 | 2:15, 3:29 | De tre buskarna står tätare när de räknas än i de andra bilderna | **Inte.** Med flit (`TATT`): annars får alla tre inte plats i bilden |
| 5 | 1:24, 1:30 | Rosa dinons huvud är bakom busken, fritt i närbilden och bakom busken igen. Lilla dinon har bytt sida utan att man sett det | **Inte.** Kräver nya poser och en gång i bild, alltså ny tid |
| 6 | 1:11 | Rosa dinon står till höger om busken och i nästa bild till vänster | **Inte.** Samma skäl |
| 7 | 0:34 | Lilla dinons mun försvinner när nosarna möts | **Rättat.** Hon står lite längre bort, och munnen syns hela tiden |
| 8 | 3:26 | Trollsländans slutna ögon är bara blå bulor | **Rättat.** En mörk båge på varje ögonlock (`FRANS`) |
| 9 | 1:37, 2:05 | Huvudena tippar upp mot kritan, och munnen ser ut som ett extra öga | **Rättat.** Mindre nick, och munnarna är stängda i 2:05. I 1:37 är munnen mindre |
| 10 | 0:32, 0:49, 0:51, 0:55, 2:58 | En stam rakt bakom ett huvud | **Rättat.** Skogen är flyttad i de fem utsnitten. I 0:55–1:02 och 0:51 skymtar en stam nära huvudet när det rör sig |
| 11 | 1:41–2:15 | Horisonten och vattnet går som streck genom huvudena | **Delvis.** Vattnet är flyttat ur bild i 1:41 och 2:09, och i 3:15 där det också syntes (`VATTEN_DZ`). Horisonten går inte att rätta utan att flytta kameran |
| 12 | 3:16 | Lilla dinons svans är borta efter klippet | **Rättat.** Hon drar in den före klippet |
| 13 | 3:20, 3:41 | Lövet på lilla dinons huvud ramlar av men sitter där igen i slutbilden | **Rättat.** Hon har ett löv på huvudet redan när hon tittar fram bakom stora busken (3:37) |
| 14 | 1:51 | ”Men halsen är lång!” men nästan ingen hals syns | **Rättat.** Hon är 10 cm högre, resten av kroppen är fortfarande gömd |
| 15 | 3:29 | Man ser aldrig dinorna gömma sig (osäkert) | **Inte.** Det är skämtet: trollsländan blundar och man hör stegen |
| 16 | 0:16 | Rosa dinons huvud rycker när blicken byter sida | **Rättat.** Blicken går i en båge framför henne |
| 17 | 2:18 | Trollsländan sjunker in i busken när den landar | **Rättat.** Den följer med när busken sviktar |
| 18 | 1:46 | ”Två buskar!” men den första är avklippt | **Rättat.** Den står 0,85 m längre in, bara i den bilden |
| 19 | 0:47 | Grästuvor framför lilla dinons fötter | **Rättat.** De är gömda i den scenen |
| 20 | 2:17 | Skenet på buske 1 och 2 slocknar medan 3 är kvar | **Rättat.** Alla tre lyser lika länge och slocknar ihop |
| 21 | närbilderna | Dinornas kontur är prickig och mörk, bladens är mjuk | **Inte.** Figurernas kontur är delad med de andra avsnitten |
| 22 | 2:58 | Strecket på rosa dinons slutna öga är blekt (osäkert) | **Inte.** Delad figurkod |
| 23 | 1:31 | Lilla dinons nos mot rosa dinons panna (osäkert) | **Inte.** Den tröstande knuffen: de nuddar, inget går igenom |
| 24 | 3:23 | Trollsländan flyger över lilla dinons ansikte (osäkert) | **Inget fel.** Den flyger drygt en meter framför |
| 25 | 0:49 | Lilla dinons nos ligger på svansspetsen (osäkert) | **Rättat.** Hon lutar sig mindre än hälften så långt och nuddar den bara |
| 26 | 0:43 | ”Små kullar i gräset”, men knölarna sticker upp ur en stor buske (osäkert) | **Inget fel.** Det är det höga gräset |
| 27 | 1:59, 2:04 | Två snarlika utsnitt efter varandra (osäkert) | **Inte.** Kräver en ny kamera |
| 28 | flera | Buskarnas underkant är rak (osäkert) | **Inte.** Tuvorna täcker det mesta, resten kräver nya bilder |
| 29 | 0:00 | Introt är inte ”Flygturen”: titeln ligger i himlen från start, bokstäver går in i palmbladen och det finns moln | **Inte.** Introt skulle inte röras i natt |

**Rättningarna ligger i `film.js` utan villkor**, så filmen utan `&dal` får också de flesta av dem om den renderas om. `dinon-gommer-sig-snabb.mp4` är inte ändrad.

**Förslag som väntar på Sanna:** flytta klippet vid 2:39 en dryg sekund, så att svansen syns när Malin säger det.

### Så sattes den ihop

Nio bitar (0:14–0:20, 0:32–0:37, 0:47–1:03, 1:30–2:08, 2:08–2:20, 2:39–2:44, 2:48–3:03, 3:07–3:20 och 3:25–3:42) renderades om med `--fran`/`--till` och sattes in i `bild-dal.mp4` på samma bildrutor. Kommandona i omgång 4 gör samma film i ett svep.

### Kontroller efter rättningarna

- **Längd och ljud:** 7 030 bildrutor som förut, och ljudspåret är bit för bit lika.
- **Utanför bitarna:** alla 3 352 rutor jämförda med den förra filmen, bara komprimeringen skiljer (lägst 43 dB PSNR).
- **De ändrade bitarna** är sedda i 6 bilder per sekund. Inget nytt går genom något.
- **`qa-film.sh`:** alla rader tomma, −14,8 LUFS. Svart bara vid toningen till prenumerera-kortet och i slutet.

**Inte kontrollerat:** filmen är inte uppspelad med ljud, och den är inte renderad i 1920 × 1080.

### YouTube-text och miniatyr

Utkast, inte sett av Sanna än, inget är uppladdat: [youtube.md](youtube.md) och [thumbnail/miniatyr-dinoland.png](thumbnail/miniatyr-dinoland.png) (i mobilstorlek bredvid Dinoland 1: [thumbnail/prov-mobil.png](thumbnail/prov-mobil.png)). `node thumbnail/render.mjs` gör miniatyren med den delade mallen utan att ändra den. Raden `RAD` i filen ska in i `verktyg/miniatyr-dinoland.html` när Sanna har sagt ja. Bilden är gjord i Google Flow för 0 krediter, källorna ligger i `thumbnail/flow/`.

## Omgång 6: en egen palm att gömma sig bakom (25/12)

Sannas rad på feedbacksidan: *"0:34 have pink hide behidn another tree"*, och i chatten *"polish and make more better story"*, *"better animation"*, *"visually beautiful"*. Vid 0:34 stod båda vid samma palm: rosa dinon gömde sig bakom stammen som lilla dinon blundade mot, så det fanns inget att leta efter.

1. **En andra palm** (`PALM2`, samma bild spegelvänd i 80 %) står 4 m till vänster om den stora (`ZP2 = -4.0`). Lilla dinon blundar kvar vid den stora, så de tio blundar-scenerna är orörda. Det höga gräset är flyttat från −4,4 till −7,0 m (`GZ`), så att palmen inte står framför det.
2. **Berättelsen i första rundan:** rosa dinon ser sig om och får syn på den andra palmen, smyger dit med fyra små skutt bakom lilla dinons rygg (samma bild som scenen före, så ingen skarv syns; hon vänder sig i luften, inte på stället) och drar in huvudet bakom stammen. Nosen och svansen får var sin bild som förut. Sedan **letar** lilla dinon: hon kommer nosande längs marken, svansen bakom palmen stelnar när hon kommer nära och slappnar av när hon gått förbi, och så är de nos mot nos. *"Hittad!"* kommer nu 0:38 (förut 0:34).
3. **Svansen på ordet:** *"Trollsländan landar på svansen."* hörs nu över närbilden på svansen, och klippet till ansiktet kommer på *"Det kittlar!"* (punkt 1 i omgång 5).
4. **Ljuset** (`PUTS`, stängs av med `&utanputs` för jämförelse): sex svaga solstrimmor snett in från skogssidan med var sin ljus fläck på marken, 34 pollenkorn som driver i två lager, och en svag varm vinjett. Allt står stilla i bilden mellan klippen, inget blinkar.
5. **Introt:** dinorna skuttar in framför palmerna (x −0,6 och −0,45), så att de inte går genom den nya stammen.
6. **Inga nya repliker.** Allt bygger på de 34 inspelade tagningarna, så det kostade inga ElevenLabs-krediter. Filmen är 4 s längre (3:56 med kortet).

### Kontroller

- **Glidkollen** jämförd med filmen före: de tre nya gångbitarna flaggades först (introts spring, smygandet, letandet). Introt springer nu samma sträcka som förut (6,1 m) och smygandet är skutt, så de två är borta. I letandet står fötterna still i gångriktningen (0 mm); det som flaggas är samma ±7 mm sidsvaj i djupled som i den godkända gången vid busken (0:52).
- **Ljudkollen:** 34 repliker och 49 läten utan krockar. **Ansiktskollen:** tom (två scener fick en extra blinkning).
- **Filmen:** `dinon-gommer-sig-omg6.mp4` (960 × 540, 3:58 med kortet; `-omg6-bild.mp4` är bilden utan ljud för nästa fix). `qa-film.sh`: −15,1 LUFS, inget fryst, inget tyst, ingen boil, ingen röst tvärt vid klipp; svart bara vid toningen till kortet och i slutet. De ändrade delarna (0:14–0:39) sedda i 6 bilder per sekund. Whisper mot manus kördes inte, replikerna är samma tagningar som förut. Den förra filmen (`dinon-gommer-sig-dalen.mp4`) ligger kvar tills den nya är godkänd.
- Inte gjort: sidbytena runt buske 1 (punkt 5 och 6 i omgång 5), de två lika utsnitten (27) och Flygturen som intro (kräver `--intro` på en 1080-rendering).

## Omgång 7: Sannas tolv noter (25/12)

Tiderna i vänster kolumn är i `omg6`, i höger i `dinon-gommer-sig-omg7.mp4` (4:31 med kortet, förut 3:58).

| Not | Gjort |
|---|---|
| 0:12 svansen över trädet, zooma ut, lägre steg | Rosa dinon står framför och till höger om palmen, som är flyttad 0,6 m åt vänster (`ZP2`). Utsnitten är vidare 0:00–0:20 |
| 0:21 går genom trädet | Hon skuttar bakom stammen, ett skutt per räkneord (0:20) |
| 0:35 räkna och *Nu kommer jag!* | *Ett … Två … Tre!* i runda 1, 2 och 6 och *Nu kommer jag!* i alla sex |
| 0:35 lägre steg | Alla steg −5 dB (`STEG` 0,55), landningarna −3 dB (0,7), i hela filmen |
| 0:38 bättre upptäckt | Lilla dinon går förbi, rosa dinon kikar fram och fnissar, lilla dinon stelnar, vänder i ett skutt, nos mot nos, *Hittad!* (0:41) |
| 0:55 lilla dinon ser sig om | Tre bilder: vid palmen, bakom palmen och en närbild (1:02–1:12) |
| 1:02 hopp i läge mellan klipp | Alla klipp genomgångna. Rosa dinon reser sig ur gräset i bild (1:15) och står till vänster om buskarna i hela akt 2, och lilla dinon kommer alltid från vänster |
| 1:28 tydligare lek | Samma ordning i varje runda: blunda, gömma, *Nu kommer jag!*, leta, hittad |
| 2:20 räkneanimationen | Siffrorna, märkena, skenet och deras ljud är borttagna |
| 2:48 trollsländan | Flyger förbi svansspetsen och ut ur bild (3:07). Ny replik |
| 2:55 fram ur busken | En tagning: busken skakar, huvudet far fram med löv, lilla dinon hoppar till, två skutt ut och ett glädjeskutt (3:18) |
| 3:51 hej då trollsländan | Ny replik, trollsländan dyker ned och dinorna tittar upp (4:19) |

**Inte inspelat:** 17 korta rader (398 tecken), som står som text i bilden. De ligger i inspelningskön som `dinoland-3 nya rader`, godkända av Sanna 25/12 (*"Ja, spela in"*), och spelas in 28/12. Den gamla `rost/b13-kittlar.m4a` är kvar men används inte.

**Kontroller:** glidkollen flaggar bara landningar, sidsvaj i gången och dinor som är gömda. Ljudkollen: 33 inspelade repliker och 61 läten utan krockar (de nya raderna ingår inte). Ansiktskollen tom. `qa-film.sh`: −15,8 LUFS, svart bara vid toningen till kortet och i slutet, resten tomt. De ändrade rörelserna sedda i täta bilder. Filmen är inte uppspelad med ljud.

## Att putsa härnäst

1. **Ljud i hukningen:** hoppen och puffarna har fått tydligare rörelser, och några av dem kan få ett eget litet ljud i hukningen.
2. **Slutrendering** i 1920 × 1080 när filmen är godkänd.

## Att ta med i renderingen efter inspelningen (28/12)

- **1:21–1:27, palmfoten i nedre högra hörnet:** rättad i koden 26/12, scenen har nya utsnitt (punkt 4 nedan).
- **Hela filmen måste renderas om**, inte bara de ändrade bitarna: längden är ny (263,8 s före kortet, förut 264,4). Kommandot står i [LAGE.md](../LAGE.md).
- **Introt:** `hel.py --intro` eller `../intro/pa-forhandsvisning.sh`, annars får filmen det gamla introt.
- **Kapitlen** i `youtube.md` mäts om efter inspelningen, då flyttas tiderna igen.

## Sannas sex punkter 26/12 (rättat i koden, inte renderat)

Tiderna till vänster är i `dinon-gommer-sig-omg7-j4.mp4`. Alla är sedda i täta stillbilder ur scenen, ingen film är renderad.

| Tid | Sanna | Ändrat | Före och efter |
|---|---|---|---|
| 0:09, 0:13 | "improve intro", "maybe intro should start with this scene lilla counting" | Skuttandet in till palmen är borta. Efter titeln öppnar filmen på lilla dinon vid stammen: hon lägger nosen mot den, blundar och nickar som om hon räknar. Sedan helbild där rosa dinon studsar av iver bakom henne, och en närbild där rosa dinon ser sig om åt båda håll. Därefter räkningen som förut | [bild](st/sanna-26-dec-1-2-oppningen.jpg) |
| 1:17 | "remove leafs on head" | Grästussen på rosa dinons huvud är borta | [bild](st/sanna-26-dec-3-lov-graset.jpg) |
| 1:24 | "change up this scene and scenes transition" | Hon står inte längre framför gräset efter ett hopp i klippet. Hon duckar ner i gräset i slutet av förra bilden, och klippet ligger i duckningen. Närbild: ryggen syns, svansen far upp, hon tittar upp och suckar. Helbild: kritan kommer, och lilla dinon springer i väg åt höger i bild. I nästa bild är hon framme vid palmen och rosa dinon springer in | [bild](st/sanna-26-dec-4-graset.jpg) |
| 3:33 | "more close crops on face" | Två närbilder i räkningen: lilla dinon innan hon springer, och rosa dinon när hon räknar klart och tittar upp | [bild](st/sanna-26-dec-5-narbilder.jpg) |
| 4:17 | "remove leaf on head" | Lövet på lilla dinon är borta i alla fyra scenerna (3:50 till slutet), och lövet på rosa dinon vid 3:18 också | [bild](st/sanna-26-dec-6-lov-slutet.jpg) |

**Klippen som är ändrade**, läge och vridning 0,02 s före och efter: 0:09,9 0 cm, 0:14,0 0 cm, 1:18,9 1 cm, 1:24,9 0 cm, 3:28,6 0 cm, 3:30,4 0 cm, 3:32,2 0 cm, alla 0 grader. Klipp till en ny plats utanför de sex punkterna är som förut.

**Kontroller:** ljudkollen 33 repliker, 61 läten, inga krockar. Glidkollen flaggar 12 rader för rosa och 11 för lilla dinon (förut 10 och 11). De nya raderna är kontrollerade i siffror (1:29, 3:20, 4:14 och 0:21): språng, landningar och ett klipp, inget glid. Ansiktskollen flaggar 0:00,7–0:06,3, där introt mest ligger över.

**Frågor till Sanna:**

1. Replikerna i öppningen kommer nu i ordningen *"Lilla dinon blundar."*, *"Rosa dinon och lilla dinon leker kurragömma!"*, *"Rosa dinon vill gömma sig. Men var?"*. Texten och id:na är oförändrade. Är ordningen bra?

**Lövet på nosen vid 1:51 är borttaget** (Sanna 26/12: *"Ja, ta bort det"*). Inget annat byggde på det: ingen nysning, inget eget ljud, och repliken *"Åh. Rosa dinon blir hittad varje gång."* handlar om att bli hittad. Hon ler, blinkar, och leendet försvinner när huvudet sjunker, i samma tider som förut. Utan lövet syntes en smal strimma av det bortre ögat, så huvudet börjar nu 10 grader mer från sidan (`vand` 24, sedan 34). Koden för löv på dinorna (`PALOV`, `paNosen`, `pa`) är borttagen. Resten av filmen är sedd i stillbilder: inget löv ligger på någon av dinorna. Löv som skakar loss ur buskarna är kvar, och vid 4:10 faller några förbi lilla dinon. Före och efter: `st/sanna-26-dec-8-lov-nosen.jpg`.

## Inget vajar i bakgrunden (27/12)

Sanna: *"Stäng av vajandet i träd, gräs och växter i Dinoland 2, 3 och 5 också, som i 4:an"*. `DALEN.vind(0)` i `film.js`, och avsnittets egna växter rör sig inte längre av sig själva. Det som händer i berättelsen är kvar: buskarna skakar när någon gömmer sig eller stöter till dem. Tider, röst och ljud är orörda. Film: `dinon-gommer-sig-omg8.mp4`.

## Omgång 8: Malins 17 nya rader (28/12)

Film: `dinon-gommer-sig-omg9.mp4` (4:30 med kortet, 960 × 540, J5-introt). Namnet `omg8` var upptaget av filmen från 27/12. `omg7` och `omg8` är kvar tills Sanna har godkänt.

- **Rösten:** en tagning, 398 tecken (`produktion/ljud-original/roster/dinon-gommer-sig/tagning-nya-1.mp3`), delad för hand vid pauserna eftersom `dela-tagning.py` skar *Ett* och *Två* i runda 6 fel. Nivån är höjd per fil (0–6,5 dB) till de gamla replikernas. Farten är orörd. `EJ` är tom, så ingen text står i bild.
- **`KITTL` 2,4:** *"Det kittlar!"* börjar 2,4 s in i b13.
- **Tre tider ändrade:** räkneorden i runda 2 och 6 har fått 0,07–0,1 s mer luft, och *"Och hej då, trollsländan!"* väntar 0,8 s till, för den låg ovanpå dinornas hej-läten.
- **Kontroller:** ljudkollen 50 repliker och 61 läten utan krockar. Ansiktskollen flaggar bara 0:00,7–0:06,3 (introt ligger över). Glidkollen 19 rader, landningar och klipp som förut. Whisper hör alla 17 rader som i manuset. `qa-film.sh`: −14,6 LUFS, topp −2,2 dBFS, svart bara vid toningen till kortet och i slutet, resten tomt. Filmen är mätt, inte lyssnad på.
- **Kvar:** kapitlen i `youtube.md` stämmer inte med de nya tiderna.

```bash
LK_KODA=1 python3 produktion/da2/hel.py dinon-gommer-sig --ut produktion/da2/dinon-gommer-sig/<ny>.mp4 --snabb --intro --fraga dal
```

## Omgång 9: puts (30/12)

Sanna: *"polera och utveckla denna videon … kanske ska några delar tas bort eller så kan annat ändras eller stärkas"*. Hela `dinon-gommer-sig-full.mp4` sågs igenom på kontaktark (1 bild/s) och i täta remsor över de fem längsta sträckorna utan röst. Bilden håller. Det som drog ner var tre ställen där inget hände eller där bilden var trång, och några pauser som låg kvar för länge. Ingen runda är struken: receptet (två egna försök, kritan ritar tre gånger, kompisens tur) och de inspelade raderna (*"Två buskar"*, *"Tre buskar"*) bygger på alla, och en struken runda kräver nya rader av Malin.

Film: `dinon-gommer-sig-omg10.mp4` (960 × 540, J5-introt, kortet). Tidslinjen är 258,4 s, 4,6 s kortare än förut. Röst, ljud och texter är desamma, inga nya rader och inga nya ljud.

| Var (nya tider) | Förut | Nu | Bild |
|---|---|---|---|
| 0:47–0:59, runda 2 | Lilla dinon stod med nosen mot palmen i 7 s medan Malin sa *"En gång till!"* och räknade. Rosa dinon låg redan gömd när gräset kom i bild | Bilden vid palmen håller bara *"En gång till! Lilla dinon blundar igen."* (4,3 s). Räkningen hörs över gräset: rosa dinon står i det höga gräset och ler mot oss på *"Ett"*, duckar på *"Två"*, och på *"Tre"* syns bara kullarna. Sedan landar trollsländan som förut. Huvudet står i luckan mellan två stammar (`SKOG_DZ '8.1'` −1,2) | [bild](st/puts-30-dec-graset.jpg) |
| 1:54–2:03, lilla dinon ber kritan om hjälp | Halvbild 3,0 m där lilla dinon skars av bildkanten och dinorna stod i varandra, 9,8 s | Helbild 3,6 m, lite högre kamera (1,18) och sned 0,08 åt vänster så att lilla dinons huvud går fritt från stammen. Hon stannar 0,3 m längre från rosa dinon. 8,8 s | [bild](st/puts-30-dec-trost.jpg) |
| 2:54–3:01, *"Var är rosa dinon?"* | 4,6 s gissningspaus | 3,6 s. Lilla dinons blick mot busken, svanstippen som vickar och prasslet ligger 0,3–0,4 s tidigare | [bild](st/puts-30-dec-jattebusken.jpg) |
| 0:33 och 1:00, *"Nu kommer jag!"* | 1,75 s efter repliken | 1,3 s. Blicken mot gömstället kommer 0,25 s tidigare, en blinkning i stället för två | |
| 0:44, *"Hittad!"* | 2,0 s efter repliken | 1,7 s | |
| 1:02, lilla dinon kikar fram bakom palmen | 2,75 s | 2,45 s | |
| 3:59, två svansar ur jättebusken | 4,4 s innan svansarna dras in | 3,9 s | |

**Klippen som är ändrade** är sedda 0,02 s före och efter (0:51,2 bara efter, där byter bilden figur): 0:35,5, 0:46,9, 0:51,2, 0:59,5, 1:02,7, 1:05,2, 1:54,3, 2:03,1, 3:04,1, 3:59,0 och 4:08,6. Ingen figur byter ställning i något av dem utöver det som redan fanns (lilla dinon är framme vid palmen igen efter *"Hittad!"*, en tidslucka som förut).

**Kontroller (30/12):** ljudkollen 50 repliker och 61 läten utan krockar. Glidkollen 19 rader, samma landningar och klipp som i förra versionen (körd på båda och jämförd), ingen ny i de ändrade scenerna. Ansiktskollen flaggar introt som förut och nu också 0:55,0–0:58,2: där ligger rosa dinon gömd i gräset och bara kullarna syns, medan trollsländan landar. Täta stillbilder (6 per sekund) över den nya gömscenen, och 2 per sekund över de andra ändrade scenerna. Hela filmen sedd på kontaktark, 1 bild/s: figurerna finns i alla bilder. `qa-film.sh`: −14,5 LUFS, topp −1,6 dBFS, svart bara vid toningen till kortet och i slutet, resten tomt. **Filmen är mätt och sedd i stillbilder, inte lyssnad på och inte sedd i rörelse.**

**Inte gjort:** slutfilmen i 1920 × 1080 (`dinon-gommer-sig-full.mp4` är förra versionen). `omg9` och `full` ligger kvar i huvudkatalogen tills Sanna har godkänt `omg10`. Arbetet ligger på grenen `claude/dinoland-3-video-edit-396700`, inget är committat.

**Möjligt nästa steg, kräver nya rader av Malin (krediter):** filmen är 4:18 före kortet mot receptets 3:20–3:45. Det enda som kortar den på riktigt är att stryka en runda, t.ex. gräset (runda 2) eller den första busken, och det ändrar *"Två buskar"* och *"Tre buskar"*.
