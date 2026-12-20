# DA-1 flygödlan i 3D (Meshy, 2026-12-19/20)

Gästen i avsnitt 7 *Uppför berget*, som visar vägen uppifrån (`format/kritans-dinoaventyr.md`). Gjord efter `format/3d-dinor.md` som triceratopsen: en ansiktslös leksaksbild i Flow → Meshy → ommeshad. **Meshy riggar inte flygödlor**, så riggen byggs i three.js. Ansiktet ritas i 2D ovanpå.

- `sanna-referens.jpg`: Sannas klistermärke (persikoorange, kam, lång näbb, gräddvit mage och vingar).
- `original/scene-01-v1…v4.jpeg`, `original/jamforelse.jpg`: Flow, Nano Banana 2.1, 0 krediter, Sannas bild som referens. Vingarna rakt ut som en T-pose, benen isär, framifrån i trekvart lite uppifrån. Sanna valde **tagning 3**.
- `flygodla-referens.png` (= `original/scene-01-v3-slat-lokal.png`): tagning 3 med munstrecket och näsborregropen bortmålade lokalt (OpenCV inpaint, bara innanför siluetten). Flow lade dit dem trots *"no mouth, no nostrils"* i prompten, på alla fyra tagningarna.
- `flygodla.glb`: Meshy 7.5 (`latest`) + Meshy 7-textur, task `01a29095-0375-7220-9305-b5118b511a91`, ommeshad till ca 60 000 trianglar, task `01a29096-1364-766c-88c6-fdfdc999745b` (filen är den ommeshade). Upprätt i filen: huvudet +y, magen +z, vingarna ±x, 1,9 m vingbredd, 1,17 m hög.
- **Riggkollen sa nej**, task `01a29097-0ba2-7684-b908-322307b7fee9`: `unsupported_body_type` (varken två- eller fyrbent). Inga fler krediter lades på rigg.
- `flygodla-tex.png`: Meshys textur med ett målat öga bortmålat (en grå ring på näbbens vänstra sida, trots den ansiktslösa bilden). `?meshytex` visar originalet.

## Riggen i koden (`index.html`)

Nio ben byggda i sidan, vikterna räknade ur var punkten sitter (mjuka övergångar, `vikter()`):
`kropp` (rot), `huvud` (halsen, y 0,06), `axelV/H` (|x| 0,22), `handV/H` (|x| 0,48, där klorna sitter), `benV/H`, `svans`. Lederna står i `RIGG` och exporteras i `ansikte.json`.

- **Huvudet rätas** när modellen laddas: Meshy vred det ca 20° åt −x (som i Flow-bilden). Det vrids 0,36 rad runt halsen med huvudvikten (`?rak`), så näbben pekar rakt fram och ansiktet kan speglas.
- Vingarna slår runt kroppens längdaxel (y i modellen). Upp = mot ryggen (−z). Handen släpar efter axeln 0,8 rad.
- **Flyghållningen:** kroppen lutas 0,9 rad framåt (`?luta`), huvudet böjs tillbaka −0,6 (`?nick`), hela figuren vrids −0,6 (`?vrid`). Vald 20/12 bland fyra vinklar. Flygvyn (vy 1) ser henne **lite underifrån, som dinon ser henne**; ovanifrån skymmer det stora leksakshuvudet kroppen och vingarna syns från kanten.
- `?flyg`: 8 s loop. Två lugna vingslag (2 s per slag, `?slag`, utslag 0,42 `?amp`), glid 4–7 s med lite krängning och en titt nedåt mot den som går där nere, ett slag till. Kroppen gungar med slagen, benen och svansen följer efter, två blinkningar. Ingen line boil (som de andra 3D-dinorna).
- `?kam=x,y,z` sätter kameran fritt (felsökning).

## 2D-ansiktet (förslag, inte godkänt)

`?ogon=[[1000,395]]&mun=[[968,452],[992,472],[1028,482],[1064,485]]&kinder=[[955,448]]` (pixlar i vy 0, 1920×1080).
Ögat strax ovanför näbbroten som på klistermärket, en rosa kind, ett leende längs näbben i mörkbrunt (`?munfarg`, standard `5a2a1a`) som böjer uppåt mot kinden.

**Inget klipps** (Sanna 20/12: *"mouth dont show fully"*, *"eyes clipped too"*):
- Ögonen är dekaler projicerade på huvudets yta (`DecalGeometry`, ögat ritat i en canvas), inte platta skivor. En platt skiva på det runda huvudet sjönk in i huden i kanterna. Blinkningen byter canvas.
- Ett öga som vänder sig bort från kameran döljs (`?ogongrans`, 0,2), annars syns en flisa av det bortre ögat i huvudets kant i flygvyn.
- Munnen samplas i 41 punkter, och varje punkt läggs på huden med en stråle längs ytans normal och sedan 0,006 ut (`?munut`). Kurvan mellan kontrollpunkterna skar förut in under kinden, så munnen syntes i bitar.
- I fframes gäller samma sak: rita ansiktet i 2D ovanpå bilden (som dinon), inte som 3D-skivor. **Ett leende per sida** (näbben är för smal för en båge runt spetsen), så `ansikte.json` har `mun` (nära sidan) och `mun_speglad`. Ögonen är 0,62 av dinons storlek (`?ogonstorlek` skalar). Konturen är rostbrun `#9a4a2a` (`?konturfarg`), 0,009 tjock (`?tjock`).

- `ansikte.json`: `?export` med frågan ovan. Två ögon, två kinder, 2 × 25 munpunkter i `huvud`-benets rum (punkterna efter att huvudet rätats), riggen (`rigg`, `foralder`, `rak`), `skala` 1,17 (modellens höjd).
- `stills/` (inte i git): `ansikte.jpg` (vy 0 och flygvyn), `ansikte-0.jpg`, `ansikte-flyg.jpg`.
- `da1-flygodla-flyg-snabb.mp4` (`--snabb`, inte i git): flygloopen.

## Kvar

- Sannas godkännande av ansiktet och flygningen.
- **Gång på alla fyra på marken** (serien: *"gick på alla fyra på marken"*). Vingarna är utsträckta i modellen; att vika dem i riggen ger stora veck. Enklast är en andra Meshy-modell med hopvikta vingar, stående på fyra (som `assets/karaktarer/flygodlan/original/hopvikt-flow-*.jpg`), riggad som fyrbent om riggkollen säger ja (36 krediter + 5 för rigg). Fråga Sanna först.
- fframes: riggen finns bara i `index.html`; fframes-craten behöver samma ben och vikter (eller en GLB med riggen bakad).

Krediter: 30 (modell) + 5 (ommesh) + 1 (riggkoll) = **36**. Flow 0.
