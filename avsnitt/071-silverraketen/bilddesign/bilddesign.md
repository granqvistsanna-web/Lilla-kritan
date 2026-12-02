# 071 Silversången – bilddesign: komposition, färg och bakgrunder (2026-12-02)

Granskat: `film/avsnitt-071-grovklipp.mp4` (3:20, 1280 px). Jämfört med 008 (`avsnitt-008-final.mp4`), 012 (`avsnitt-012-final.mp4`) och 013 (`avsnitt-013-final.mp4`), mot `stil/art-direction-v2.md`, `format/bildutsnitt.md`, `format/fargsang-v2.md` och minnena kraftiga-bakgrunder, mysiga-rum, premium-finputs, vita-kanter-for-tjocka och 3d-rum-rum2-standard.

Inga scenfiler är ändrade och inget är committat. Skisserna är gjorda i PIL på bildrutor ur grovklippet (färgbyte, urklipp och flytt). Urklippen är grova och visar bara placering och färg, inte färdig konst.

**I mappen:**
- `klipp/`: en bild per klipp (68 st, mitt i varje klipp, filnamn = filmtid), och `klipp-alla.jpg`, alla på ett ark.
- `kontaktark/`: ett ark per del, 1 bild/s.
- `NN-fore-efter.jpg`: skisserna, numrerade efter rangordning.
- `palett.jpg`: paletten.
- `skript/`: koden som gjort skisserna (`mk.py` är verktygen, `fNN_*.py` en per förslag). Kör från `bilddesign/`.

## 1. Diagnos

**Mätt på 1 bild/s utan intro och outro (median per bild):**

| | Färgrikedom* | HSV-mättnad | Ljushet | Kontrast (std L) | Mörkt (L < 50) |
|---|---|---|---|---|---|
| 008 Lila | **87** | 106 | 187 | 35 | 0 % |
| 012 Blå | **92** | 86 | 161 | 44 | 0 % |
| 013 Röd | **107** | 133 | 146 | 40 | 0 % |
| **071 hela** | **29** | 68 | 130 | 58 | 24 % |
| 071 kullen (0:20–0:31) | 68 | 103 | 154 | 50 | 3 % |
| 071 cockpit | 37 | 34 | 166 | 39 | 3 % |
| 071 refräng 1, remsan | 73 | 117 | 136 | 51 | 3 % |
| 071 månytan | **23** | 31 | 119 | 86 | 42 % |
| 071 refräng 2 + mellanspel (rymd) | **24** | 164 | 90 | 77 | 60 % |
| 071 discot | 46 | **27** | 177 | 38 | 3 % |
| 071 sista refrängen (rymd) | **28** | 166 | 66 | 73 | 76 % |
| 071 hemma | 73 | 111 | 167 | 42 | 0 % |

\* Färgrikedom = Hasler–Süsstrunk (hur mycket kulör bilden har totalt). Den är det rättvisa måttet här: HSV-mättnaden blir hög för nästan svart marinblå (rymden får 164–166) fast bilden ser grå ut. Förra granskningens 54 är mätt med `mat-video.py` och pekar åt samma håll.

**Vad siffrorna säger:**
1. **071 har en tredjedel av förlagornas färg (29 mot 87–107).** Allt som händer i rymden, på månen och i discot ligger på 23–46. Bara kullen och den första remsan (grön och kobolt) når 008/012:s nivå.
2. **Silvret har ingen valör att lysa mot.** Silver är inte en kulör, så det syns bara som ljusare eller mörkare än det bakom, plus en glansrand.
   - På månen är marken `#ddd4c6` (ljushet 212) och raketen `#c0c4d2` (196): samma valör.
   - I discot är väggen `#b2b8c8` och kulan silver: samma valör.
   - I cockpit är väggen `#98a2b0` och panelen `#b7c0cc`: grått på grått.
   - Mot den svarta rymden syns raketen, men allt runtom är en enda platt marinblå (`#0e0e24` till `#281e54`) med en sorts prick-stjärnor. Det är därför det känns tomt, inte för att det är mörkt.
3. **Receptets "motfärg bakom" saknas.** I 008 står lila mot gult, i 012 blått mot grönt och himmel, i 013 rött mot turkos och rosa. Silver behöver en mättad, mörkare bakgrund (kobolt eller indigo) och varma små accenter (guld, korall) för temperaturkontrasten. Nu är rymden svartblå, månen grå, discot grått och cockpit grått.
4. **Svarta katten mot mellangrått.** Fönstrets insida är `#868F9E` (ljushet 141) bakom en svart katt, i nästan varje närbild i raketen. Katten syns, men inte som en tydlig silhuett.
5. **Komposition:**
   - Raketen står rak och i mitten i nästan alla bilder, fast planen säger att den lutar och flyger snett upp. Det finns ingen diagonal från raketen till månen som ögat kan följa.
   - På kullen och hemma är raketen störst i bild och står i mitten, med figurerna tryckta mot kanten eller överlappande (hunden och ugglan 3:00). Det bryter mot `bildutsnitt.md`: tredjedelar, isär, och inte halvt vid kanten.
   - Utsnitten varierar bra (helbild, halvnära, närbild, detalj), så det är placeringen och lutningen som ska göras om, inte antalet klipp.

## 2. Förslag, rangordnade

Ägare enligt listan i uppdraget. Positioner i 1920 × 1080.

### 1. Rymden: mörk men rik, eller lyft (Sanna väljer)
`01-fore-efter.jpg`
- **Tid:** 0:44–0:49 (04c–04d), 1:09–1:36 (06a–07e), 2:08–2:45 (09a–09h). Skissen är gjord på 2:19 (09c) och 1:16 (06b).
- **Svagt:**
  - En platt marinblå (`#0e0e24` till `#281e54`, `himmel.py rymd` `(14,14,34)`–`(40,30,84)`) täcker 37 % av alla bildrutor.
  - Stjärnorna är jämnstora prickar, och det finns inget djup.
  - Färgrikedom 24.
- **Rättning A, mörk men rik** (Sannas mörka rymd, färgrikedom 24 → 54):
  - **Gradient:** `#121548` upptill, `#1d2170` i mitten, `#2a2a86` nertill. Mer blått och lila, lika mörkt.
  - **Tre kritnebulosor:** violett `#5a2f9a` uppe till höger (ca 1500, 180, r 520, 70 % täckning), blå `#1f62b0` nere till vänster (250, 880, r 600, 60 %) och `#3b2c8c` i mitten (45 %). Mjuka kanter med kritkorn, inga hårda former.
  - **Stjärnor i tre storlekar:** ca 170 prickar 1–3 px (vita och 35 % varmt `#ffde82`), ca 26 mellanstora på 4–7 px och 7 krit-stjärnor med fyra uddar och vit kant, 14–24 px.
  - **Två planeter långt bort:** en korall `#f07a5a` med en guldring `#f6c945`, r 44 vid (300, 230), och en liten turkos `#3cc7b0`, r 22 vid (1780, 900). De är de enda varma prickarna, och de gör att silvret känns kallt och blankt.
- **Rättning B, lyft** (färgrikedom 81, som 012): kobolt `#1f3aa0` → `#2f57c4` → `#4373d8`, nebulosor `#5a48c8` och `#2a86d0`, samma stjärnor och planeter. Mer glad dag än natt, och månen syns ändå.
- **Min rekommendation: A.** Den håller Sannas mörker och "mindre ljuseffekter" (inga sken, bara kritfläckar) men ger rymden djup och färg. B behövs bara om A blir för mörk på telefonen.
- **Ägare:** 071-storyboard (`lager/himmel.py rymd`, toppen av `lager/remsa.py`, `varld.js`). Samma rymd i 071-stjarnor (mellanspelet) och 071-slutet (09a–09h), så att alla tre har samma himmel.

### 2. Discot: mörk kobolt och silver i stället för blek dimma
`02-fore-efter.jpg`
- **Ersatt (2026-12-02):** Sanna bad om ett mer silvrigt disco ("can disco bg be more silver"). 071-discot bygger nu en silvervägg `#C9D0D8`/`#AEB7C2`/`#8E98A6` med kobolt bara i hörnen och listen, och en mörk vinjett `#141B45` runt kulan vid matchklippet. Skissen nedan gäller bara om hon vill tillbaka till indigo. Det som gäller även på silver: markskuggor i kobolt under figurerna, så att de vita kanterna syns; en mörk platta bakom kulan, så att den lyser; och mät att färgrikedomen inte hamnar under ca 45.
- **Tid:** 1:36–2:08 (08a–08m). Skissen är gjord på 1:37 (08a), med 013:s disco bredvid.
- **Svagt:**
  - Väggen `#b2b8c8` och golvet `#8592bf`/`#c3ccdb` gör filmens blekaste plats (HSV-mättnad 27) av den som ska vara livligast.
  - Silverkulan försvinner mot väggen, och käglorna syns knappt.
  - Matchklippet från rymden blir ett hopp från mörkt till ljust (granskning-dramatik D4, M10).
- **Rättning** (färgrikedom 46 → 69):
  - **Väggen:** `#140f45` upptill till `#2a2280` vid golvkanten (y 690).
  - **Golvet:** rutor i kobolt `#25308f` och silver `#d3d8ea`, med en ljus golvkant `#e9ecf8` (8 px).
  - **Ljuset:** sex vita käglor från kulan (960, 150) på 15 % täckning, ca 70 silverfläckar 3–9 px på väggen och 16 ovala ljusfläckar på golvet.
  - **Kulan och danstecknet** behålls. Kulan blir det ljusaste i bilden, så ögat landar där på "Snurra runt!".
  - **Skillnad mot 012:** 012:s disco är mellanblått (ca `#2f5fd0`). Indigo-violett gör 071:s disco till ett eget rum.
  - **Matchklippet** blir mörkt mot mörkt.
- **Kolla:** katten är svart på indigo. Den vita kanten bär silhuetten, men lägg en svag ljuspöl `#3a3aa0` (r ca 260, 40 %) på golvet bakom katten i helbild. Figurerna är ca 45 % i 08a men 30–35 % i 08e–08m: håll 40–45 % hela vägen (D4).
- **Ägare:** 071-discot.

### 3. Månytan: mörkare lila mark så att silvret lyser
`03-fore-efter.jpg`
- **Tid:** 0:49,7–1:08,7 (05a–05e). Skissen är gjord på 1:09 (05e, helbild) och 0:58 (05b, halvnära).
- **Svagt:**
  - Marken `#ddd4c6` har samma valör som raketen `#c0c4d2`, så raketen, skeden och hjälmens glas smälter in. Färgrikedom 23–30.
  - Den blå filten är den enda färgen och den rosa asken den starkaste.
- **Rättning** (30 → 49–51):
  - **Marken:** `#9c92c8` med kratrar `#6f63a6` och ljusa kraterkanter `#b9b0de`. Mappa marken efter ljusheten, så att kritteckningen följer med.
  - **Horisonten** sitter kvar (ca y 400 i helbild). Rymden ovanför blir A från förslag 1.
  - **Filten:** korall `#f07a5a` och `#d9483b` i stället för blå. Det är den varma motvikten, och koppen `#F2C14E` ligger på den.
  - **Var ögat landar:** på "En liten sked" är skeden det ljusaste i bilden mot den mörkare marken, och glansen behövs inte längre för att den ska synas.
- **Månen i himlen** får vara kvar som ljus silver: på avstånd är den belyst, och på nära håll är det en lila mark.
- **Ägare:** 071-kullen (`manen/`).

### 4. Fönstret: ljust silver bakom den svarta katten
`04-fore-efter.jpg`
- **Tid:** alla närbilder i raketen: 0:36–0:39 (04a–04b), 0:42 (04c), 0:46 (04d), 1:17 (06b2), 1:21 (06d), 1:30 (07c), 2:34 (09g). Skissen är gjord på 0:37 (04b) och 0:42 (04c).
- **Svagt:** insidan är `#868F9E` (`varld.js` INSIDA), mellangrått bakom en svart katt, så fönstret läses som ett hål.
- **Rättning:** insidan blir `#DDE2EC`, med en svagt ljusare mitt bakom huvudet (+18 ljushet, r 0,9 × fönsterradien). Lägg till en vit glasblänk: en båge 205–245° på 0,62 × radien, 200/255, ca 7 % av radien bred.
  - Katten blir en tydlig svart silhuett, och fönstret ser ut som glas.
  - Det förblir silver: **Sanna bytte bort solgult här i dag (2026-12-02)**, så förslaget håller sig inom silver, bara ljusare.
- **Ägare:** 071-storyboard (`varld.js`: `INSIDA`).

### 5. Remsan: ljus himmel, kobolt, indigo, rymd (utan grönt i himlen)
`05-fore-efter.jpg`
- **Tid:** 0:34–0:44 (04a–04b), 2:08 (09a), 2:45–2:51 (10a). Skissen är gjord på 2:48 (10a).
- **Svagt:**
  - `remsa.py` går grön vägg `#59c658` → havsgrönt `#44aaa8` → kobolt. Mittpartiet blir grumligt turkos.
  - På hemvägen står raketen 4 s mot grönt och turkos (M13, M18), så det ser ut som att man är på marken fast man är i luften.
- **Rättning:** nyckelfärger nerifrån och upp (y i remsan, 6472 = botten):
  - `#9edcf5` (6472)
  - `#86cff0` (4700)
  - `#6cc4ee` (4300)
  - `#3f97e0` (3900)
  - kobolt `#1f5fd1` (3400)
  - `#2a3fae` (2900)
  - indigo `#2a2a86` (2200)
  - `#1d2170` (1300)
  - rymd `#121548` (0)

  Det blir inget grönt och inget havsgrönt i himlen. Marken (kullen) möter himlen bara längst ner, som i förslag 7.
- **Varför:** ljusblått → kobolt → indigo är en ren gradient i en kulör, så resan "uppåt" blir mörkare i en riktning. Silvret syns mot alla steg, och hemvägen blir ljusare för varje sekund.
- **Ägare:** 071-storyboard (`lager/remsa.py`, NYCKEL och TEAL_VAGG). Hemvägen (10a) är 071-slutet.

### 6. Raketens silver: tre valörer och en glansrand
`06-fore-efter.jpg`
- **Tid:** hela filmen. Skissen är gjord på 2:19 (09c), närbild.
- **Svagt:** kroppen ligger mellan `#b3b9c1` och `#c9ced8`, ljushet ca 142–221 med det mesta kring 195. Den läses som grå plast, inte metall.
- **Rättning:** lägg det i kod, ovanpå `raket.png`, så att urklippet inte behöver göras om:
  - **Skuggsida:** vänster 15–20 % av bredden, × 0,56–0,74 och 25 % kall blå reflex `#6f8fe0`. Det blir ca `#7d86a6`.
  - **Kropp:** `#c9cfdb`.
  - **Ljus rand:** vid 62 % av bredden, × 1,2.
  - **Varm nederkant:** 18 % `#f3d9a6` nedersta 20 %, som ljus från lågan.
  - **Glansrand:** vit `#ffffff`, 12 px, längs högra kurvan från 12 % till 36 % av höjden och en kort bit vid 42–50 %, plus en krit-gnista (15 px).

  Valörspannet går från 142–221 till 121–227.
- **Ägare:** 071-storyboard (`varld.js`, raketens grupp).

### 7. Kullen: tredjedelar, en himmel att åka upp i, en riktig kulle
`07-fore-efter.jpg`
- **Tid:** 0:19–0:34 (02a–03e). Skissen är gjord på 0:21 (02a/03c).
- **Svagt:**
  - Raketen står mitt i bild och är störst. Katten är klämd mot vänsterkanten (x ca 265).
  - Marken är vit papper, så de vita klistermärkeskanterna och kattens vita tassar försvinner i den (vita-kanter-for-tjocka).
  - Tre gröna träd i samma valör som den gröna väggen blir en grön massa, och trädtopparna kapas.
  - Det finns ingen himmel att lyfta upp i.
- **Rättning:**
  - **Placering:** katten på vänster tredjedel (x 640, fötterna y ca 900), raketen på höger tredjedel (x 1280), med en markskugga under varje.
  - **Himmel:** `#4fb0e8` upptill till `#9edcf5` vid horisonten.
  - **Kulle:** `#3f9a45` med en ljus kant `#7fd36f` (7 px) och en svag båge (70 px högre i mitten).
  - **Träd:** två mörkare träd `#2f8a3c` i kanterna (x 170 och 1830), inga bakom raketen. I skissen är träden enkla platshållare: behåll de riktiga kritträden, bara färre och mörkare.
  - **Var ögat landar:** på "Titta, en raket!" står raketen ensam mot himlen, och på "Kom, nu åker vi!" tittar katten in mot mitten.
- **Obs:** Sanna valde Flow-plattans gröna vägg (`remsa.py` TEAL_VAGG). Vill hon behålla den, gör bara marken grön `#3f9a45` (inte vit) och tredjedelarna. Himlen är det som gör att remsan (förslag 5) börjar rätt.
- **Ägare:** 071-kullen (`kullen/`). Remsans botten är 071-storyboard.

### 8. Refrängen: en diagonal från raketen till månen
`08-fore-efter.jpg`
- **Tid:** helbilder och halvnära med raket och måne: 0:44 (04c), 1:14–1:22 (06b–06c), 2:16–2:45 (09c–09h). Skissen är gjord på 2:19 (09c), med rymd A i båda.
- **Svagt:** raketen står rakt upp och månen ligger på samma höjd, mitt i bild. Ingen rörelse åt något håll, fast sången säger "Upp till månen".
- **Rättning:**
  - **Raketen** lutar 25–30° mot månen, med fönstret nära den vänstra nedre skärningen (640, 640).
  - **Månen** ligger på den högra övre skärningen (1290, 330), skalad 1,12.
  - **Rökpuffarna** kommer i en rad bakåt längs diagonalen, ner till vänster.
  - **Fartstrecken** lutar likadant, i stället för de lodräta.
  - **Var ögat landar:** ögat läser från katten till månen, och "Hej, hej, månen!" får en riktning.
  - Gäller bara bilderna i rymden. Lyftet från kullen är fortfarande rakt upp.
- **Ägare:** 071-storyboard (`resan/`, `refrang2/`) och 071-slutet (09c–09h).

### 9. Cockpit: färgad vägg, silver bara på panelen
`09-fore-efter.jpg`
- **Tid:** 0:31–0:32,6 (03d). Skissen är gjord på 0:32.
- **Svagt:** väggen `#98a2b0`, panelen `#b7c0cc`/`#d3d8e5`. Grått på grått, färgrikedom 36.
- **Rättning A:** turkos vägg `#3fb8a8` till `#2a9d90` (dammens färg från planen, motfärg till silver), färgrikedom 86.
- **Rättning B:** smörgul vägg `#f4c95a` till `#e8b33f`, färgrikedom 97, men gult tog Sanna bort från fönstret i dag.

  I båda är panelen kvar i silver. Krit-dragen på väggen ska vara i väggens egen ljusare ton (i skissen syns de gamla blågrå dragen kvar). **Rekommendation: A.**
- **Ägare:** 071-storyboard (`cockpit/`).

### 10. Ringen i kratern: silver mot mörk sammet
`10-fore-efter.jpg`
- **Tid:** 1:04–1:07,5 (05c2–05d). Klistermärket för ringen kommer 2:27 (09e). Skissen är gjord på 1:06 (05d).
- **Svagt:** den rosa asken `#e8a3b4` är den starkaste färgen på månen, och i en telefon ser barnet "rosa ask" och inte "silverring" (granskning-grovklipp 3).
- **Rättning:**
  - **Asken** i koboltsammet `#1c2a7a` med ljusare kanter `#3a55c4`. Kudden får vara korall, som filten.
  - **Ringen** blir det ljusaste i bilden. Gör den 1,5 gånger så stor, så att den fyller asken, och sätt fyra silvergnistor (fyra uddar, 20–40 px) runt den på "glittrar så".
  - **Klistermärket** i 09e: samma mörka ask, liten under ringen.
- **Ägare:** 071-kullen (`kullen/saker.js`, som `slutet/` också läser). Klistermärket är 071-slutet.

### 11. Hemma: tre vänner på rad, raketen får vila
`11-fore-efter.jpg`
- **Tid:** 2:51–3:05 (10b–10d). Skissen är gjord på 3:00 (10c2).
- **Svagt:**
  - Raketen är störst och står i mitten.
  - Hunden och ugglan överlappar varandra, och hunden står halvt vid kanten 2:57–3:01 (granskning-grovklipp 8).
  - Figurerna är ca 33 %, och det finns ingen bild där alla tre vinkar hela i bild.
- **Rättning:**
  - **Raketen** parkerad till vänster (x 330, skala 0,7).
  - **Figurerna** står på rad med fötterna på y 930, ca 40 % höjd (kropp 430 px): katten x 820, hunden 1250, ugglan 1670, med minst en halv kroppsbredd emellan.
  - **Bakgrund:** samma himmel och kulle som i förslag 7.
  - **Var ögat landar:** hejdået är figurernas, inte raketens.
- I skissen är urklippen grova: kattens svans och ugglans vinge är kapade.
- **Ägare:** 071-kullen (`kullen/hemma`).

### 12. Stjärnraden: de släckta stjärnorna ska synas
`12-fore-efter.jpg`
- **Tid:** 1:24–1:36 (07a–07e). Skissen är gjord på 1:25 (07a).
- **Svagt:** de släckta stjärnorna är `#525373` på `#161442`. De syns knappt, så "raden som ska fyllas" läses inte.
- **Rättning:** de släckta stjärnorna fylls med ljus lavendel `#7c74c4`/`#a59fe0` och får en streckad vit kant (14 px streck, 5 px bred). De tända stjärnorna är silver `#e8ecf6` med gnistor `#f6c945`. Rymd A bakom.
- **Var ögat landar:** barnet ser tomma platser som väntar och förstår när en tänds.
- **Ägare:** 071-stjarnor.

## 3. Palett för hela avsnittet

`palett.jpg`. En rad per plats:

| Plats | Färger |
|---|---|
| Papper (ritintrot) | oförändrat `#FAF3E0` |
| Kullen och hemma | himmel `#4fb0e8` → `#9edcf5`, kulle `#3f9a45`, kullens kant `#7fd36f`, träd `#2f8a3c`, stam `#7a5a33` |
| Cockpit | vägg `#3fb8a8` / `#2a9d90` (A) eller `#f4c95a` (B), panel `#b7c0cc` / `#d3d8e5`, lampor `#ffd23f` |
| Raketen | skuggsida `#7d86a6`, kropp `#c9cfdb`, glans `#ffffff`, blå reflex `#6f8fe0`, varm kant `#f3d9a6`, fönster `#dde2ec`, låga `#FFC93C` |
| Remsan (nerifrån) | `#9edcf5` → `#6cc4ee` → `#3f97e0` → kobolt `#1f5fd1` → `#2a3fae` → indigo `#2a2a86` → `#1d2170` → rymd `#121548` |
| Rymden A (mörk) | `#121548` → `#1d2170` → `#2a2a86`, nebulosor `#5a2f9a`, `#1f62b0`, `#3b2c8c`, stjärnor `#ecf0ff` och `#ffde82`, planeter `#f07a5a` (ring `#f6c945`) och `#3cc7b0` |
| Rymden B (lyft) | `#1f3aa0` → `#2f57c4` → `#4373d8`, nebulosor `#5a48c8`, `#2a86d0` |
| Månen i himlen | oförändrat ljust silver |
| Månytan | mark `#9c92c8`, kratrar `#6f63a6`, ljus kant `#b9b0de`, filt `#f07a5a` / `#d9483b`, ask `#1c2a7a` / `#3a55c4` |
| Stjärnraden | tänd `#e8ecf6`, släckt `#7c74c4` / `#a59fe0` med vit streckad kant, gnista `#f6c945` |
| Discot | vägg `#140f45` → `#2a2280`, golv `#25308f` + `#d3d8ea`, fläckar `#e1e8ff`, käglor vita 15 % |

**Varmt och kallt:**
- Hela avsnittet blir kallt (blått, indigo, lila), och silvret är det ljusaste i varje bild.
- Det varma finns i små mängder: figurerna (hunden, ugglan), lågan, korallplaneten, filten, guldgnistorna och kullens gröna och ljusblå.
- Kullen är den ljusa, varma början och slutet. Rymden och discot är mörkt och glittrande.

**Samma regel överallt:** inget i bakgrunden är silver eller grått (`fargsang-v2.md`), utom månen i himlen och stjärnorna. Väggar, mark och golv i cockpit, på månytan och i discot får färg, och silvret sitter bara på det vi tittar på.

## Topp 5
1. **Rymden A:** indigo, nebulosor, stjärnor i tre storlekar och två varma planeter. Mörk, men med 2,2 gånger så mycket färg (24 → 54).
2. **Discot** (ersatt av Sannas silverdisco): kobolt i hörnen och skuggorna, en mörk platta bakom kulan, och färgrikedomen ska vara minst ca 45.
3. **Månytan lila** `#9c92c8` och filten korall: raketen och skeden lossnar från marken.
4. **Fönstret ljust silver** `#DDE2EC`: svarta katten blir en tydlig silhuett i varje närbild.
5. **Remsan utan grönt:** ljusblått, kobolt, indigo och rymd, så att resan upp och ner blir en ren gradient.
