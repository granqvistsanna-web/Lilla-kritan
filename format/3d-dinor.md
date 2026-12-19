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

### Gången

- **Fötterna står kvar** (`fotter()`): varje fot sätts ned på ett ställe och står där medan kroppen går över den, och lyfts sedan i en låg båge (0,025) till nästa ställe. Benvinklarna räknas ur var foten ska vara, med IK för två leder i benets plan. Foten hålls platt.
- Fyrbent skritt i ordningen vänster bak, vänster fram, höger bak, höger fram. Varje fot står 60 % av steget.
- `STEG 0.62`, `FART 0.4486`: korta, lugna leksakssteg. Steglängden blir FART·STEG, så fötterna glider aldrig.
- **Magen får inte gunga:** de övre benbenen börjar djupt inne i kroppen och drar magens hud med sig. Därför får övre benet vridas högst ±0,35 (±0,3 i luften), knät gör resten, och knät begränsas till −0,45…0,6 så framfoten inte sparkar bakåt. Sänk inte kroppen mer än 0,006: Meshys ben är nästan raka i vila, och en sänkning på 3 cm vek knäna 60° (19/12).
- En liten svikt för varje fot som sätts ned (0,003).
- Sist lyfts eller sänks kroppen så att den lägsta tån står på marken (eller på en sten, som i Mat i trädet).
- **Titta och nicka:** mitt i gången vrids hals och huvud mot kameran (−0,55 och −0,85), dinon blir glad och nickar två gånger.
- Huvudet vrids 0,12 mot kameran i närbilder.

## 5. Kontroll

- `cargo run --release -- strip 0.2s..5s -n 12` för gången: fötterna står still i marken och glider inte.
- Täta bildrutor runt ansiktsvridningar: båda ögonen syns, och inget öga klistras mot kanten.
- Rendera genom `bash verktyg/rendera-plats.sh`.
