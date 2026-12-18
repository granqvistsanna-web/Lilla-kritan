# Avsnitt 094 – Frukten dansar (Kritans musik)

Musikvideo efter receptet [`format/kritans-musik.md`](../../format/kritans-musik.md), med en egen sång (2026-12-18, R&B, färgerna upprepas) i stället för den instrumentala bädden, och frukterna är figurerna. Idé 2 ur USA-researchen 17/12 ([`usa-research-2026-12-17.md`](../../produktion/youtube/kanal-en/usa-research-2026-12-17.md), del 2), formatet lånat från dansande frukt på ren botten. Bara formatet: egna frukter, egen musik och eget utseende.

Syskon: [095 Fruktsallad](../095-fruktsallad/manus.md) (räkna 1–10) och den långa fruktfesten (mix, se nedan).

## Status

| Grind | Status |
|---|---|
| 0 · Plan | ✅ Sanna 2026-12-17: *"1 och 2, sedan 3"* (den här, sedan 095, sedan den långa mixen) |
| Bädden | ✅ uppmätt 2026-12-17, se *Bädden* |
| 1 · Stillbilder | ✅ Sanna 2026-12-17 (*"Ja, kör vidare"*): [`scener/stillbilder.jpg`](scener/stillbilder.jpg), en bild per fras och titeln. Scenen i `scener/frukten/`, stillbilder med `bash scener/stills.sh [tider]` |
| 2 · Förhandsvisning | ⏳ **väntar på Sanna** (2026-12-18 eftermiddag): **fframes-versionen med sången** på feedbacksidan (#094). Koden i `fframes/` (se `src/video.rs`), världen exporterad ur `scener/frukten/frukten.js`. Hela filmen renderas på 1:18. QA utan fel; ljudet −23 LUFS, höjs till −14 i slutmixen. Färgerna ögonmätta mot three.js (ingen passad matris än) |
| 3 · Slutrendering | – |
| **Ny sång + fframes** | Sanna 2026-12-18: sång i stället för bädden, och 094 görs om i **fframes** (Rust) och det är den versionen som publiceras (utrullningsplanen steg 7, `produktion/fframes-utrullning-plan.md`). three.js-scenen i `scener/frukten/` är nu bara förlaga. Sången ligger i `sang.m4a`, se *Sången* |

## Avsteg från receptet

1. ~~Ingen sång.~~ Sedan 2026-12-18 finns en sång, och den bestämmer allt som i receptet: varje frukt får sin vers.
2. **Ingen figur som huvudperson.** Frukterna dansar själva. Ingen berättare.
3. **Inget stort ögonblick på ett ord.** Det stora ögonblicket är när alla åtta dansar ihop.

## Sången

Suno 2026-12-18: R&B, 88 slag/min i prompten (librosa mäter ca 86: halvslag 0,34 s, `storyboard/sang-slag.txt`, 516 halvslag, första 0,53 s). Instrumentalt intro 0–11 s. Radernas tider följer med i filens textspår (`ffmpeg -i sang.m4a -map 0:s:0 rader.srt`), och whisper hör samma tider.

Stil: *Swedish children's song, gentle R&B groove, warm soulful female vocal with a playful smile, smooth Rhodes piano, soft finger snaps, round mellow bass, laid-back swing, 88 BPM, major key, catchy repetitive hook, clear diction, fun toddler sing-along*

| Ca tid | Del | Bilden |
|---|---|---|
| 0:00 | intro (instrumentalt) | titeln, kameran ner till skålen |
| 0:11 | *Kolla skålen, blå och rund …* | skålen |
| 0:22 | *Gul, gul, gul, bananen är gul …* | bananen, ljusgul botten |
| 0:33 | *Rött, rött, rött, äpplet är rött …* | äpplet |
| 0:43 | *Orange, orange, orange …* | apelsinen |
| 0:54 | *Lila, lila, lila …* | druvorna |
| 1:05 | refräng | de fyra ihop |
| 1:16 | *Grön, grön, grön, melonen är grön …* | melonen |
| 1:27 | *Grönt, grönt, grönt, päronet är också grönt …* | päronet |
| 1:38 | *Gul, gul, gul, ananasen är också gul …* | ananasen |
| 1:49 | *Röd, röd, röd, jordgubben är också röd …* | jordgubben |
| 1:59 | refräng | de fyra nya ihop |
| 2:10 | *Alla frukter här på rad …* | alla åtta i en rad, stora hoppet på *ett stort hopp* |
| 2:20 | refräng | alla åtta dansar |
| 2:32 | *Nu är festen slut …* | hem i skålen, den sista kikar upp på *kikar upp* |

Texten:

```
Kolla skålen, blå och rund,
vem hoppar upp om en sekund?
Hör musiken? Är du med?
Frukten dansar, vill du se?

Gul, gul, gul, / bananen är gul. / Den svänger loss, / dansa med oss!
Rött, rött, rött, / äpplet är rött. / Det studsar som en boll, / helt utan kontroll!
Orange, orange, orange, / apelsinen är orange. / Rund som en sol, / den är så cool!
Lila, lila, lila, / druvorna är lila. / Ett helt gäng / som tar en sväng.

Refräng: Frukten dansar, upp och ner, / gul och röd och ännu fler! / Orange och lila, kom igen, / dansa med, min bästa vän!

Grön, grön, grön, / melonen är grön. / Jättestor och tung, / hoppa med och sjung!
Grönt, grönt, grönt, / päronet är också grönt. / Det har en liten hatt / och dansar jätteglatt!
Gul, gul, gul, / ananasen är också gul. / Med krona, kolla där, / den tror att den är kung här!
Röd, röd, röd, / jordgubben är också röd. / Pytteliten, grön på topp, / men gör ett jättehopp!

Refräng 2: … Grön och lila, kom igen …

Alla frukter här på rad, / ett stort hopp, ja, hurra! / Stora, små, / upp på tå!

Refräng

Nu är festen slut, / alla hoppar hem och vilar ut. / Den sista kikar upp och ser: / hej då, i morgon dansar vi mer!
```

## Kort

| | |
|---|---|
| **Sort** | saken växer (kopiera 081, världen står still), men nästan hela filmen på tonbotten |
| **Sång** | `sang.m4a` (Suno, 2026-12-18), 2:57, ca 86 slag/min. Förut bädden `tiny-curious-steps.m4a` (4:00), som inte används längre |
| **Figurer** | inga. Frukterna är saker (8 st) |
| **Platser (2)** | A: ängen med fruktkorgen (081:s värld, `DAGSLJUS`). B: tonbottnarna, en ateljé med golv som rundar upp i en vägg, som i 085 |
| **Frukterna** | banan, äpple, apelsin, druvor, vattenmelon, päron, ananas, jordgubbe |
| **Nytt att göra** | jordgubben och päronet, båda klara 17/12 |
| **Titel i himlen** | **Frukten dansar**, en färg: bananens gul `#FFC928` med vit kant |
| **Stora ögonblicket** | alla åtta i en rad, samma dans på samma slag, ett stort hopp på basen |

## Frukterna och tonbottnarna

Varje frukt dansar på en botten i sin egen ton, ljusare men mättad (inte nästan vit, då blir den grå i ljuset, se 085). Står flera ihop byts tonen till den som just skuttat, mjukt på 0,35 s (`TON`/`ton(s)` i 085:s `angen.js`).

| # | Frukt | Finns | Botten |
|---|---|---|---|
| 1 | banan | `assets/rekvisita/banan/cut` | ljusgul |
| 2 | äpple | `applet-rott/cut` | ljusröd |
| 3 | apelsin | `apelsin-v2/cut` | ljusorange |
| 4 | druvor | `druvor/cut` | ljuslila |
| 5 | vattenmelon (hel) | `vattenmelon/cut` (saknar `rekvisita/*.md`, skrivs till) | ljusmint |
| 6 | päron | [`paron`](../../rekvisita/paron.md) (ny 17/12) | ljusgrön |
| 7 | ananas | `ananas/cut` | ljust guld |
| 8 | jordgubbe | [`jordgubbe`](../../rekvisita/jordgubbe.md) (ny 17/12) | ljusrosa |

- **Fruktskålen** på ängen (Sanna 2026-12-17: *"3d bowl instead of basket"*): en ljusblå skål i 3D i koden, rund buk och vit kant, hel runt om (som 077:s `skal3d.js`). Frukterna står som kort i två rader i skålen, framkanten döljer dem nedtill. Prov: [`scener/skalen.jpg`](scener/skalen.jpg).
- **Blåbären är utbytta mot päronet** (2026-12-17): det finns ingen bild på lösa blåbär, och päronet gjordes ändå till 095.
- *(förslag)* Frukterna får ansikte när de dansar (ögon, kinder, leende i kod), som formerna i 085. I skålen har de inget.
- Moroten i 3D (`produktion/sculta/morot/morot.glb`) kan titta in i slutet som en bonus, och som en bro till 081 i den långa mixen. *(förslag)*

## Bädden

Uppmätt 2026-12-17 (librosa, whisper large-v3-turbo):

- **Ingen sång.** Whisper hör bara sin vanliga hallucination, samma rad i varje 30-sekundersfönster.
- Första slaget 0,53 s, 479 slag. Medianperiod 0,511 s, men **tempot driver** (5,2 s mot ett fast rutnät i slutet), så använd alla uppmätta slag (`SLAG`, som 082), aldrig en fast period.
- Jämn styrka hela vägen (−16 dB per fras ±0,5), inget eget intro, inget mellanspel. Musiken är en slinga.
- **Slutar tvärt vid 4:00**, utan utklang. Bädden är ingen sång, så den får tonas ut över den sista frasen (ca 4 s). Inget klipps bort. *Sanna: ok?*
- Bestäm basens slag i fraserna med librosa (som `BAS` i 081) innan dansen läggs.

## Bild för bild (förslag, tiderna sätts i `storyboard/takt.mjs`)

En fras är 8 takter, ca 16 s.

| Ca tid | Fras | Bilden |
|---|---|---|
| 0:00 | intro | Blå himmel, titeln **Frukten dansar** bokstav för bokstav, ett ord i taget på slaget. Kameran åker ner till fruktskålen på ängen. Skålen gungar på slaget |
| 0:12 | 1 | Bananen hoppar ur skålen på slaget, rakt klipp till ljusgul botten. Bananen dansar: från fot till fot, tyngst på basen, gung åt sidan, huk och ett stort hopp före klippet |
| 0:28 | 2 | Tillbaka till skålen ett slag, äpplet hoppar ur, klipp till ljusröd. Samma dans |
| 0:44 | 3 | Apelsinen, ljusorange |
| 1:00 | 4 | Druvorna, ljuslila. Varje druva gungar lite efter klasen |
| 1:16 | 5 | **De fyra ihop** på en bred botten. Samma rörelse på samma slag. Tonen byts till den som skuttar |
| 1:32 | 6 | Vattenmelonen, ljusmint |
| 1:48 | 7 | Päronet, ljusgrönt |
| 2:04 | 8 | Ananasen, ljust guld. Bladen fjädrar efter landningen |
| 2:20 | 9 | Jordgubben, ljusrosa |
| 2:36 | 10 | **De fyra nya ihop** |
| 2:52 | 11–12 | **Alla åtta i en rad.** Samma dans, kameran glider lugnt längs raden och in nära. Det stora hoppet på basen före nästa klipp |
| 3:24 | 13 | Tillbaka på ängen: frukterna hoppar in i skålen en i taget på slaget, i samma ordning som de kom |
| 3:40 | 14 | Skålen gungar, den sista frukten kikar upp. Kameran åker in nära, bädden tonas ut, kritringen sluter sig runt skålen |

Sedan prenumerera-kortet och outrot.

## Dansen

- `lk-figur` 3c och 081:s `rosaDans()`: tyngden landar **på** slaget, resten följer efter. Tyngre landning på basens slag.
- Lika saker gör samma rörelse på samma slag, högst 0,05 slag mellan grannarna. **Inga mönster, inga förskjutna vågor.**
- 2D-frukterna **snurrar aldrig runt**: hopp, gung, huk och sträck. Lugna hopp.
- Bedöm dansen i 30 bilder/s (`LK_FPS=30` med `--snabb`).

## Kameran

- Raka klipp på slaget till och från tonbottnarna. Kritringen bara i sista bilden.
- På tonbotten: en lugn åkning i en båge (högst ca 10°) och närmare. Högst tre bilder per fras.
- Närbild när frukten landar efter det stora hoppet.
- Molnen på ängen står nästan still i bild (`HDX` i 085).
- En skugga per sak, mjuk kontaktskugga under (`KSKUGGA`).

## Ljudet

Bädden är starkast, effekterna få och svaga (0,2–0,4): plopp när en frukt hoppar ur skålen, ett mjukt dunk på det stora hoppet. Inget *jippi*. Mät slutfilmen (−14 LUFS, topp högst −1,5 dBFS).

## Den långa fruktfesten (grind 3 för hela idén)

En samling i Hey Bears längd, när 094 och 095 är klara. Hela filmer, ihopfogade med `kritovergang`:

1. 094 Frukten dansar (4:00)
2. 081 Lilla morot (2:47, renderas om när omgång 12 är avgjord)
3. 095 Fruktsallad (ca 4:00)
4. 084 Ett, två, tre (2:13)

Ca 13–14 min, sist prenumerera-kortet.

## Tiny Crayon TV

- Titel: *Dancing Fruit Party 🍌🍎 Fruit Dance for Toddlers*. Inte "low stimulation": det är en dansvideo.
- Ingen röst, så den engelska versionen är samma film med engelsk titel och miniatyr.
- Mixen: *Dancing Fruit & Veggies 🥕🍉 15 Minutes of Fruit Dance and Counting for Toddlers*.

## Grind 1 (2026-12-17): så är det byggt

- `storyboard/takt.mjs`: alla 479 slag, `BAS` (slag med tung bas), taktettan på slag 3, en fras = 32 slag = 16,0 s. Fraserna börjar 2,0 · 18,0 · 34,0 … 226,0 s.
- `scener/frukten/frukten.js`: ängen och tonbottnarna ur 085, titeln ur 081, `DAGSLJUS`. Ansiktena ritas i kod ovanpå urklippen (som 085). Dansen: landning på varje slag, tyngre på basen, gung från fot till fot över två slag, två små skutt och ett stort hopp på slag 28 i varje fras. Inget snurrar.
- Kameran: korgen i bild ett slag, rakt klipp på slag 4 till tonbotten, en lugn åkning (±10°) per bild. Fyra ihop i en bredare bild, alla åtta i en rad (fras 11) och närmare (fras 12). Kritringen runt korgen i slutet.
- Ljudet: bädden hel, tonas ut de sista 4 s, ett svagt plopp när en frukt hoppar ur och landar i korgen, fågelkvitter mycket lågt.
- Ej gjort än: `--kontroll`, förhandsvisning (`--snabb`), och dansen bedömd i rörelse.
