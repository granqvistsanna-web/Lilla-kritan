# Kaninen i 3D (Meshy, 20/12)

Referens: `kanin2-referens.webp` (orange kanin utan ränder, händerna på höfterna). `kanin-referens.webp` är första provet med ränder, kasserat (Sanna: "use this bunny").

- Modell: image-to-3d, meshy-t2.5 + meshy-n1, T-pose, 15 000 trianglar. Task `01a294d0-631d-721a-b50e-812776f9ac49` (15 krediter). `kanin.glb`, `kanin2-preview.png`.
- Riggkoll: biped, riggbar, inga anmärkningar (1 kredit).
- Rigg: Mixamo-skelett (Hips, Spine–Spine2, Neck, Head, armar, ben, tår), task `01a294d1-29b6-77af-a11b-d7d682ef69ac` (5 krediter). `kanin-rigg.glb`, `kanin-gang.glb`, `kanin-spring.glb`.
- Kasserade första provet: task `01a294ce-09c6-74f8-aba4-b8eb2ca77d2d` (15 krediter).

Kvar: inga ben i öronen eller svansen, inga blendshapes. Ögonen och munnen är målade/skulpterade i modellen och kan inte röra sig.

## Kanin 3 – rosa tröja, utan ansikte (20/12)

Referens: `kanin3-referens.webp`, orange kanin med rosa tröja och vit krage, utan ögon och mun (ansiktet ritas i kod, som katten).

- Modell: image-to-3d, meshy-t2.5 + meshy-n1, T-pose, 15 000 trianglar. Task `01a29513-43e4-7368-9995-763b67b5f70a` (15 krediter). `kanin3.glb`, `kanin3-preview.png`. Riggbar enligt Meshy, ännu inte riggad.
- Riggkoll: biped, riggbar (1 kredit). Rigg: Mixamo-skelett, task `01a29514-8b47-70f4-8978-eea49c9e545b` (5 krediter). `kanin3-rigg.glb`, `kanin3-gang.glb`, `kanin3-spring.glb`.

### Riggtest (`index.html`, `kanin3-riggtest.mp4`, 20/12)

Kopierat från katten enligt `format/oil-pastel-3d-test.md`. Skillnader:

- **Färger:** tröjan och de rosa öronen finns i Meshys textur, så texturen samlas till 8 färger (`?farger=`), inte 1. Ingen tröjbild eller öronmask.
- **Nosen** finns i modellen; 2D-lagret ritar bara ögon, mun och kinder (`?nos` ritar 2D-nosen också).
- **Öronen** (Sanna 20/12: "we need some rigs in ears"): tre ben i rad per öra (`oraV`, `oraV1`, `oraV2`; rot 26 cm, mitt 17 cm, spets 8 cm längs ytan från spetsen), vikterna blandade mellan bitarnas mitt, inblandade i huvudet 22–28 cm. `oron(s, bak, ut, vrid, boj, flax)`: `boj` böjer mitt- och spetsbenet bakåt, `flax` ut och ned, spetsen 1,3 gånger mer. Spetsarna släpar efter i bakåt/fram, springet och hoppet, gungar lite hela tiden; nya rörelser "ena örat viks" och "öronen flaxar". `kanin3-ben.py`.
- **Svansen** är en tofs: fyra korta ben på 7 cm.
- **Halsen:** armvikten i huvudet flyttas över 50,5 cm, i halsen 48–50,5 cm.
- **Tröjans nederkant** (Sanna 20/12: "is t-shirt broken on left side"): Meshy viktade vänstra halvan av magen till vänster lår, så en inre linje gick mitt i tröjan och den drogs med benet. Lårets vikt flyttas till höften från 25 cm, helt över 31 cm.

### Collage (`?stil=collage`, `kanin3-collage.mp4`, 20/12)

Prov på Sannas fråga om textur som hör till saken i stället för ett filter (alternativ 1 och 4): varje färgfält får ett eget material i kroppens vilorum (positionen före skinning), så det följer med kroppen. Päls: akvarellpapper med fibrer och laveringsfläckar; tröja: stickat; kräm: kartong; krage: ritpapper; inneröron: silkespapper. Marken har papperskorn och fibrer målade i sin egen bild. Ingen pastellskuggare över bilden.

### Putsning (20/12, kväll)

- **Morrhåren utan kontur** (Sanna: "no outlines for morrhår"): de är sex egna öar i nätet; `kanin3-ben.py` skriver deras hörn i `kanin3-ben.json` (`morrhar`), och skalet hoppar över deras trianglar.
- **Lätt oljepastell per lager** (Sanna: "can light oil pastel look be for layers and not as a overall layer on video"): `lagerPastell()` lägger samma drag och tandning som det gamla filtret i varje saks egen skuggare: kaninen i kroppens vilorum (triplanart, följer med kroppen), marken i sina världskoordinater. 520 bildpunkter per meter, så dragen blir lika stora som filtrets. Ansiktet och linjerna är rena. `?lager=0` av, `?lager=0.8` kraftigare (standard 0,5); filtret över bilden är av (`?pastell=1` slår på det).
- **Munnen** (Sanna: "add mouth"): Meshys skulpterade nos täckte 2D-munnen. Strecket börjar nu under nosen och bågarna ligger lägre och bredare (`MUN_Y` −0,2 HB, `?mun=`).
- **Linjerna** (Sanna: "polish outlines overall"): de inre linjerna prövas i 4 delpunkter per bildpunkt (mjuka kanter i stället för trappor). Id-kroppen bär materialet (tröja, krage) i grönt, och tröjans och kragens kanter får en jämn linje även där djupet knappt skiljer (fållen är 5 mm). `?idbild` visar id-bilden.
- **Fel rättat:** materialkartan jämförde heltalsbildpunkter med flyttalsfärger, så allt blev päls (även i collaget). Färgklasserna: 0 päls, 2 tröja, 3 krage, 4 ljus persika (nos, mage, händer, inneröron).

### Putsning 2 (20/12, kväll)

- **Morrhåren i 2D** (Sanna: "whiskers blink"): Meshys strån var tunnare än en bildpunkt och bröts upp i streck. De tas ur kroppen och ritas i ansiktslagret som mjuka streck genom rot, mitt och spets (`strak` i `kanin3-ben.json`, hörnen följer huden). `?morrhar=3d` visar strånen.
- **Nosen utan kontur** (Sanna: "remove outline of nose"): nosen är en egen ö (`nosen`), skalet hoppar över den, och materialkanterna ritas inte i huvudet.
- **Inga streck på fötterna**: skalet trycks 6 cm bakåt (katten 3), så det inte sticker igenom tåvecken och öronens gropar.
- **Tunnare kontur** (Sanna: "make outline a bit thinner"): 2,6 px i 1280 (katten 3,4).
- **Inget glitter** (Sanna: "some details are flashing"): pastellen på kroppen använder en grövre tandning (`lDragGrov`), den finaste (1,6 och 2,2 px) glittrade när kroppen rörde sig. Marken står still och har kvar den fina.
- **Fläckar och öronen** (Sanna: "a splotch on ear remove"): små fält under 0,08 % av texturen får omgivningens färg (`?flackar=0` behåller dem). Öronens trianglar ritas som en mask i UV; inom den blir allt ljust en jämn rosa ur Meshys egen textur, så glansstrimman i höger öra försvinner och inneröronen blir rosa igen.
- **Gå runt** (Sanna: "add to rig a walk around"): sist i testet, ett varv i en cirkel med radie 0,5 m på 7 s med Meshys gång, kroppen vänd längs vägen, öronen gungar; vänder sig mot kameran i början och slutet. Skuggan följer med. Testet är nu 44,6 s.

### Helt platt (`?stil=enfarg`, `kanin3-platt.mp4`, 20/12)

Sanna: "try to make it fully flat with no texture". En färg per del (den vanligaste färgen i varje klass: päls, tröja, krage, nos/mage/händer, inneröron), ingen toon, ingen pastell, slät mark utan fläckar. Nosen (egen ö) får Meshys nosfärg, annars blev den pälsfärgad. Linjerna, skuggan och 2D-ansiktet är kvar.

### Rosies stil som standard (`kanin3-riggtest-rosie.mp4`, 20/12)

Sanna: "closer match the rosie styling". Som Rosie i `produktion/da2/enkel-scen/` (`format/3d-dinor.md`, "2D-look på 3D-rigg"): inget ljus, platta färgfält (8 färger, specklar bort, rosa inneröron), ingen pastell, linjen i en mörk ton av pälsen (`#98461c`, Rosie `#9c2f55`), munnen ännu mörkare (`#7a3014`), drömsk rosa och persika himmel med Rosies mjuka moln, teal mark med mjuka fläckar, horisont, skugga. Linjen är kvar på 2,6 px (Sanna bad om tunnare; Rosies är lite tjockare).

Stilar: standard Rosie, `?stil=pastell` (lätt oljepastell per lager, grön bakgrund), `?stil=enfarg` (en färg per del), `?stil=collage`, `?stil=tex` (Meshys textur).

### Mjukare kontur (20/12)

Sanna: "how can we make outlines more smooth" → "Smooth the mesh + 2x". Två saker:
- **Loop-steg på kroppen** när sidan laddas (`FORALDER` i `index.html`, `?slat=0` stänger av): varje triangel blir fyra och ytan rundas, så siluetten och konturskalet runt den inte längre har raka bitar och hörn (öronspetsarna, kinderna). Formen svetsas på läge först, så uv-sömmar inte blir kanter; de gamla hörnen behåller sina nummer (morrhår, nos, sulor), nya punkter får medel av uv och de fyra största benvikterna. 15 000 → 60 000 trianglar.
- **Rendera i 2x och skala ned:** `SKALA=2 node kanin3-film.mjs …` tar bilderna i 2560 × 1440 och skalar till 1280 med lanczos. Linjen blir mjukare i kanten; renderingen tar ungefär dubbelt så lång tid.
