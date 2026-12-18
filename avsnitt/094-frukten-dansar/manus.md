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
| **Putsning** | ⏳ **renderad 2026-12-18 kl. 15.43, väntar på Sanna**: hela filmen med putsningen och den nya blå Sculta-skålen ligger på feedbacksidan (#094, status granska). QA utan fel (svart bara i kritringen sista 0,5 s). Den gamla filmen ligger i `scener/frukten/aldre/frukten-fore-skal.mp4`. Granskningspunkterna 1–4 i *Att göra* är bara sedda i kontaktark och i landningen hem i skålen (6 bilder/s) |
| **Outrot** | ⏳ **renderad 2026-12-18 kl. 18.36, väntar på Sanna** (feedback 2:51 *"polish outro"*): efter *hej då* stod alla helt stilla i 12 s medan musiken spelade för fullt. Nu gungar de sömnigt på vartannat slag och andas, i samma fas, och lugnar sig när kritringen kommer (`somn`, `vagga`, `andas` i `video.rs`). Hela filmen på feedbacksidan, QA utan fel. Den förra ligger i `scener/frukten/aldre/frukten-fore-outro.mp4` |
| **Tom skål + prickar** | ⏳ **renderad 2026-12-18 kl. 20.55, väntar på Sanna**: *"can bowl be empty at start and maybe fruit fall and fill it"*: skålen står tom på *"Blå, blå, blå, skålen är blå"*, och frukterna faller ner en per slag (slag 9–16 i introt, `FALL` i `video.rs`) på *"Vem gömmer sig där? Frukten är här!"*, med ett plopp när de landar. Kikandet och uppropet är borttagna, eftersom fallet ersätter dem. *"yellow dots dont show"*: prickarna har fått en krämvit klistermärkskant (`kanter`). QA utan fel. Den förra filmen ligger i `scener/frukten/aldre/frukten-fore-tom-skal.mp4` |
| 3 · Slutrendering | – |
| **Ny sång + fframes** | Sanna 2026-12-18: sång i stället för bädden, och 094 görs om i **fframes** (Rust) och det är den versionen som publiceras (utrullningsplanen steg 7, `produktion/fframes-utrullning-plan.md`). three.js-scenen i `scener/frukten/` är nu bara förlaga. Sången ligger i `sang.m4a`, se *Sången* |

## Att göra: putsningen (påbörjad 2026-12-18, inte klar)

Sanna 2026-12-18: *"polish and improve this video. some cuts and motion looks jagged. aim for fun and visually stunning"*, *"with subtle learning elements"*, och *"i can change up song if needed, maybe the blue bowl intro is a bit slow and need more repetition of colors"*.

**Läget:** koden i `fframes/src/video.rs` är omskriven och bygger (`cargo build --release`). Filmen är **inte** renderad om: `scener/frukten/frukten.mp4` (13:42) och den på feedbacksidan är den gamla versionen. Världen är exporterad om (`data/scen.glb`, äpplet flyttat in i skålen i `frukten.js`). Provbilder ur den nya koden ligger i `fframes/prov/` (`vers*.png`, `banan.png`, `korgh*.png`, `refr*.png`, `rad.png`).

**Det som hackade i den gamla filmen** (mätt i täta bildrutor):
- vickningen snäppte ca 18° tillbaka i en bildruta på varje slag, och landningens tryck kom på en bildruta;
- sidosteg och lutning nollades tvärt när ett hopp började;
- kameran bromsade in till stillastående före varje klipp;
- bilderna på slag 0–6 och 6–10 i varje vers var nästan samma utsnitt, så klippet såg ut som ett hack (samma sak vid klippet in på *hej då*);
- skålen stod nästan stilla i 16 s i introt, och grupperna om fyra hade ojämna mellanrum.

**Det som är skrivet** (i koden, delvis granskat i stillbild, inte i rörelse):
- **Dansen** (`dansa()`): mjuk i varje bildruta. `stot()` ger tryck som växer på två bildrutor, vickningen följer `vikt()` och är framme på slaget, ett hopp tar över dansen gradvis (`ut`), sträck i luften (`luft`), djupare sats. `STIL` rad 8 (`IHOP`) är gemensamma steg i refrängerna.
- **Bilderna:** `Bild.glid` (0 jämnt genom klippet, 1 mjukt, 2 mjukare, 3 fort först). Tre bilder per vers med klipp på radens början (slag 0, 4, 8): helbild där frukten landar, nära på *"bananen är gul"*, vid båge över det stora hoppet (landar på slag 12). Skålbilden ligger kvar tre slag före versen.
- **Introt:** uppropet (frukt j hoppar till på slag 7 + j, svagt popp), hög bild `KORGH` på *"Hör musiken?"* där alla gungar i takt, tre frukter kikar upp på *"vem hoppar upp"*. Skålen själv står still.
- **Lärande inslag:** tre prickar i fruktens färg på väggen, en per färgord (*gul, gul, gul*), som pulserar ihop på det fjärde. Bottnen och prickarna går per färgord (`FARG`, `TON`, `PRICK`): ananasen får bananens gula, jordgubben äpplets röda, päronet melonens gröna. Kompisen med samma färg (`KOMPIS`) hoppar in på slag 5 (*"också"*) i päronets, ananasens och jordgubbens vers och ut före slag 8.
- **Övrigt:** dammpuffar vid landningarna (`puffar()`, inga gnistor), mjuka dunsar (`landa-mjuk`), rader med lika mellanrum (`rad()`), en enda mjuk åkning in till *hej då*, svagt eget ljus i bottnen så att väggen inte blir grå.
- Ordtiderna för färgorden ligger i `data/takt.json` (`ord.farg`, `ord.ar`, whisper large-v3-turbo). Bananens `ar` (25,75) är en uppskattning: whisper hörde inte raden.

**Ny skål (Sanna 2026-12-18, *"use for 094"*):** kodskålen är bytt mot Sculta-skålen `produktion/sculta/fruktskal/` (koboltblå buk på vit fot, vit insida och kant, vita prickar, krämvit klistermärkskant bakom). Den är 0,10 högre, så frukterna ligger 0,10 högre (`LYFT` i `frukten.js`) och skålvyerna `KORG`, `KORGN`, `KORGH`, närbilden på *hej då* och kritiringens punkt i `video.rs` är 0,10 upp. Världen är exporterad om; provbilder i `fframes/prov/skal/ark.jpg`. Hela filmen renderad och uppladdad 2026-12-18 kl. 15.43.

**Kvar att göra, i ordning:**
1. Granska i bild (`../../../target-rust/release/frukten094 frame <tider> -o prov`): refrängerna (66–76, 120–130, 141–152 s) och raden (130–141 s), särskilt den sneda bilden längs de fyra (27°) och att ingen frukt skärs av i stillastående bild. Verserna och introt är sedda i stillbild.
2. Granska kompisverserna (päronet 87–96 s, ananasen 98–106 s, jordgubben 109–118 s): kompisen kommer in utanför bild, landar på slag 5, och båda ryms.
3. Granska slutet (152–177 s): åkningen in till *hej då* och kritringen.
4. Granska rörelsen: rendera `--draft` av 21–33 s och 97–108 s, ta ut varje bildruta runt slagen och se att inget hoppar i läge, vinkel eller storlek mellan två rutor annat än vid klipp. Kör `inspect --pops`.
5. Rendera hela filmen (flytta först den gamla `frukten.mp4` till `aldre/`): `bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../scener/frukten/frukten.mp4` och `cargo run --release -- audio render -o ../scener/frukten/frukten-effekter.wav`.
6. QA: `bash verktyg/qa-film.sh avsnitt/094-frukten-dansar/scener/frukten/frukten.mp4`.
7. Lägg upp: `python3 verktyg/feedback.py video 094 … --status granska`, och uppdatera grind 2 i tabellen ovan.
8. ~~Sångförslag v2~~ skrivet (se *Sångförslag v2*), väntar på Sannas svar och ny tagning i Suno.

**Att fråga Sanna om när hon ser filmen:** prickarna (kvar hela versen eller bara första raden), samma botten för frukter med samma färg (förut hade varje frukt sin egen ton), och om kompisarna på *"också"* ska vara kvar.

## Avsteg från receptet

1. ~~Ingen sång.~~ Sedan 2026-12-18 finns en sång, och den bestämmer allt som i receptet: varje frukt får sin vers.
2. **Ingen figur som huvudperson.** Frukterna dansar själva. Ingen berättare.
3. **Inget stort ögonblick på ett ord.** Det stora ögonblicket är när alla åtta dansar ihop.

## Sången

**Tagning 2 (2026-12-18 kl. 15.20, Sångförslag v2):** `sang.m4a`, 2:55. Den gamla tagningen ligger i `aldre/sang-v1.m4a`. Samma takt (89 slag/min, slagen på samma tider), men delarna har flyttats: instrumentala introt är 7 slag, introt sjungs på slag 7–39 (32 slag, två strofer), bananen, äpplet och apelsinen börjar 8 slag senare (slag 39, 55, 71), och **druvornas vers är bara 8 slag** (87–95, sjungs dubbelt så fort). Från refrängen (slag 95, 1:05) ligger allt som i tagning 1. Delarnas början står i `fframes/data/takt.json` (`delar`), och `video.rs` räknar varje vers som 16 slag (`ds()`), så druvornas vers går dubbelt så fort. Introt i bild: *Blå, blå, blå* nära skålen, *Vem gömmer sig där?* tre kikar upp, *Frukten är här!* uppropet, *Gul och röd och grön och lila* hoppar frukterna i den färgen, *Klappa händerna, ett, två, tre* hoppar alla tre gånger.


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

### Sångförslag v2 (förslag 2026-12-18, inte godkänt)

Nytt intro: samma form som verserna (färgen tre gånger), alla färger i en rad och en klapp-uppmaning. Resten av texten är oförändrad. Instrumentala introt kortas från 11 s till ca 4 takter. Efter en ny tagning mäts slag och ordtider om (`storyboard/sang-slag.txt`, `fframes/data/takt.json`).

```
Blå, blå, blå,
skålen är blå.
Vem gömmer sig där?
Frukten är här!

Gul och röd och grön och lila,
ingen frukt vill sitta stilla!
Klappa händerna, ett, två, tre,
frukten dansar, kom och se!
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
