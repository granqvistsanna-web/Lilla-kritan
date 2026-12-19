# Recept: 3D-dinor (DA-1)

Så görs en dino i 3D för Kritans dinoäventyr, som den rosa dinon (`produktion/meshy-prov/da1-dino/`) och mamman (`produktion/meshy-prov/da1-mamma/`). Kroppen är en Meshy-modell med toonljus och kritkontur. Ansiktet ritas i 2D ovanpå, så att det kan röra sig. Filmen byggs i fframes (Rust).

Provfilmer: `da1-dino/da1-dino-gang.mp4` (gång, titt och nick, åtta uttryck) och `da1-dino/mat-i-tradet.mp4` (en hel liten berättelse, 34 s).

## 1. Referensbild i Flow

En ansiktslös leksak, Nano Banana 2.1, figurens teckning som referens. Kärnan i prompten:

```prompt
A smooth matte vinyl toy version of the [color] long-necked dinosaur in the reference image, clean side view turned slightly toward the camera (three-quarter side), standing on all four legs on a plain white background. Same shape and proportions as the reference. Four short sturdy legs clearly apart from each other with small gaps between them. The head is completely blank and smooth: no eyes, no mouth, no nostrils, no facial features at all. Flat colours, soft even studio light, no strong shadows, no props, no text, whole toy in frame.
```

- **Inget ansikte.** Meshy skulpterar ögon och mun som bulor som inte kan röra sig.
- **Trekvart, inte rak profil.** Då ser Meshy alla fyra benen och hur bred kroppen är.
- **Benen isär med glipor.** Annars kan riggen inte skilja dem åt.
- Slät vinyl, inte tyg: texturen blir ren.

## 2. Meshy (41 krediter, fråga före)

1. `image_to_3d`: geometri Meshy 7.5 (`latest`), textur Meshy 7. 30 krediter. Visa miniatyren för Sanna.
2. `remesh_model` till ca 60 000 trianglar. 5 krediter.
3. `check_rigging`, sedan `rig_model` som fyrbent (quadruped). 1 + 5 krediter.
4. Ladda ned GLB:n (fråga först). Skriv task-id:n i mappens `README.md`.

Meshys fyrbenta rigg har 32 ben utan vilorotationer. X-vridning nickar huvudet och svingar benen, Y vrider och dinon går mot +Z. three.js tar bort punkterna i bennamn (`frontLegR_01`), så slå upp båda stavningarna.

## 3. Ansiktspunkter i three.js

Kopiera `da1-dino/index.html`. Placera ögon, kinder, mun och näsborrar i texturens bildpunkter (`?ogon=…&mun=…&kinder=…&nos=…&prickar=…`). Kör med `?export` så skrivs punkterna i benens eget rum till `ansikte.json` (fråga-strängen står i dinons commit-historik).

- **Ögonen sitter fram på ansiktet nära nosen och nära varandra**, som en leksaksdino i trekvart (Sannas referens 19/12). Ute på sidorna ser dinon konstig ut rakt framifrån.
- Näsborrarna är två små ovaler, isärdragna ±0,03 från mittpunkten.

## 4. fframes-craten

Kopiera `da1-dino/fframes/` (Cargo.toml med `fframes_three_d`-patchen från `produktion/fframes-bok/vendor`). Bygget går till `target-rust/` i repots rot, så kör alltid `cargo run --release -- frame|strip|render`. `svgr!` tål inga HTML-kommentarer.

### Utseende

- **Två renderingar per bildruta:** texturen oupplyst, och en vit ljusmask som går genom `#toon` (tre steg) med `mix-blend-mode:multiply`.
- **Ljuset som i ängen:** solen lågt från vänster, `Light::directional(WHITE, 2.4, vec3(-3.2, 2.6, -1.5))`, omgivning 0,45. Varma ljusa steg och sval lila skugga: R `0.8 0.9 1 1`, G `0.76 0.865 0.985 0.985`, B `0.86 0.91 0.95 0.95`, och efter stegen `feGaussianBlur 3.2` så skuggkanten blir mjuk.
- **Kontur:** inverterat skal, skinnat, BackSide, tjocklek 0,011 med lätt darr, normalerna utjämnade över svetsade punkter. Färgen är en mörk ton av figurens egen färg: rosa `#B23A62`, lila `#5e3a86`.
- **Kritan sitter i texturen:** krit- och papperskornet bakas in i UV-texturen med Python (numpy, PIL), svagt. Ett lager ovanpå bilden ser ut som en hinna som inte följer kroppen.
- **Prickarna målas i texturen** på rätt UV (närmaste vertex till varje prick, storlek ur UV-tätheten). Prickar i SVG syns genom halsen, och 3D-skivor sjunker under huden när benen rör sig.
- Skuggor: en mjuk ellips under kroppen (0,28) och en per tå, svagare ju högre foten är.

### Ansiktet i 2D

SVG ovanpå 3D-bilden, ritat inuti dinons siluett (`<mask>` med maskbilden), punkterna projicerade från benen varje bildruta.

- Ögonen är varmt nästan svarta med två högdagrar. Det bortre ögat knuffas lite inåt så kanten inte klipper det.
- Munnen skalas 0,72 mot sin mitt och jämnas (tre pass [1 2 1], 21 punkter jämnt fördelade), sedan mjuka kurvor genom mittpunkterna. Öppen mun: underläpp och tunga. Gropar i mungiporna när dinon är glad.
- Ledsen: mitten av munnen lyfts och ögonbrynets inre ände (närmast näsborren) lyfts.
- Åtta uttryck finns i `posera()`: glad, skrattar, förvånad, nyfiken, ledsen, pratar, gäspar, sömnig.

### Laga Meshys benrigg först

Meshys fyrbenta rigg har två fel på benen (granskat 19/12):
- **Benens övre leder sitter mitt i kroppen** (x ≈ 0), inte där benen börjar, så benen svänger från kroppens mittlinje.
- **Vikterna läcker:** varje övre benben drar hud långt upp i kroppen och på andra sidan, så magen gungar när benet rör sig.

Kör `python3 verktyg/meshy-fixa-rigg.py x-rigg.glb x3-rigg.glb`. Skriptet flyttar de fyra lederna rakt upp ovanför knät (framben 55 %, bakben 82 % av vägen upp mot den gamla leden). Det låter bara benets egen sida och delen nedanför leden följa benet, med en mjuk övergång över 0,2 och 0,12 åt sidan, och lägger resten på bröstet eller höften. En kort övergång ger veck där konturen syns.

### Gången

- **Fötterna står kvar** (`fotter()`): varje fot sätts ned på ett ställe och står där medan kroppen går över den, och lyfts sedan i en låg båge (0,035) till nästa ställe. Benvinklarna räknas ur var foten ska vara, med IK för två leder i benets plan. Foten hålls platt.
- Fyrbent skritt i ordningen vänster bak, vänster fram, höger bak, höger fram. Varje fot står 55 % av steget.
- `STEG 0.78`, `FART 0.3`, står 55 %, lyft 0,035: lugna leksakssteg. Snabbare gång på så korta ben ser ut som tripp. Steglängden blir FART·STEG, så fötterna glider aldrig.
- Med lagad rigg behövs inga gränser i IK:n. Sänk inte kroppen mer än 0,006: benen är nästan raka i vila, och en sänkning på 3 cm vek knäna 60°.
- En liten svikt för varje fot som sätts ned (0,003).
- Sist lyfts eller sänks kroppen så att den lägsta tån står på marken (eller på en sten, som i Mat i trädet).
- **Titta och nicka:** mitt i gången vrids hals och huvud mot kameran (−0,55 och −0,85), dinon blir glad och nickar två gånger.
- Huvudet vrids 0,12 mot kameran i närbilder.
- **Kameran står still i gången** när bakgrunden är en stillbild. En kamera som följer dinon får fötterna att glida över gräset.
- **Ingen line boil** på 3D-dinorna (Sanna 19/12): den fick munnen och konturen att darra. Undantag från seriens regel.
- **Gången är Meshys färdiga hundgång** (Sanna 19/12, valdes före den egna IK-gången): `animate_model` med Dog-Walk (action 1107, 3 krediter) på Meshy-riggens task, sedan `meshy-gang/bake.py`, som bakar rotationerna per ben och bildruta och tar bort hundens medelhållning (rot, höft, bröst, hals, huvud, svans; benens rötter får tillbaka förfädernas medel så de står som förut). Spelas på den **lagade** riggen (mindre veck än på Meshys egen), 1,3 s per cykel, kroppen går 0,52/s så fötterna står still (fötterna trycker bakåt 0,8/s vid 0,85 s per cykel). Den går fortare än den egna gången, så den går samma sträcka och stannar tidigare; titt och nick sker stående. Den egna IK-gången finns kvar med `DINO_EGEN=1`.
- **Munnen är liten:** `MUN_STORLEK` 0,46 (Sanna 19/12, minskad två gånger), och öppningen krymper i samma takt.
- **Munnen är en ren båge:** munpunkterna anpassas till u(1−u) plus en sned del mellan mungiporna, annars ger nätets ojämna punkter bulor. Bortre mungipan kortas med en mellanpunkt när huvudet vrids, inte en punkt i taget.

## 5. Kontroll

- `cargo run --release -- strip 0.2s..5s -n 12` för gången: fötterna står still i marken och glider inte.
- Täta bildrutor runt ansiktsvridningar: båda ögonen syns, och inget öga klistras mot kanten.
- Rendera genom `bash verktyg/rendera-plats.sh`.
