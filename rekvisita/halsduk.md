# Halsduken

En kort, knubbig stickad jul-halsduk i rött (`#C8372D`) och varmvitt (`#F4EFE6`) med sex ränder, böjd som ett mjukt band och med en kort hängande ände åt höger med tre små vita tofsar. Ingen knut. De varmvita ränderna har en svag ljusgrå kritkant så att de syns mot vitt. Inget ansikte, inget mönster utom ränderna.

**I julborstasången (038):** kaninens halsduk (Sanna 2026-11-14: "ta dina förslag"). Läggs runt halsen i kod, under huvudet, med den hängande änden åt det håll kaninen tittar bort från. Den måste inte följa med öronen men ska följa kroppens gungning och kroppsböjen. Halsduken får inte täcka munnen eller hakan i närbilderna (ansiktet 2,8 och munnen 4,0): lägg den lågt på halsen. Speglas bara om hela figuren tittar åt andra hållet.

**Omgjord 2026-12-09** (Sanna: *"the buddy halsduk on borsta tänderna looks bad"*: förut ett stelt urklipp ovanpå kroppen som stack ut över kanterna, hängde ner mot benen och nuddade nosen i närbilderna): som i 050 sitter halsduken nu i kaninens `.kropp`, maskad med kroppens form så att bandets ändar går runt kanten, lägre på halsen (`translate(484 574) scale(0.76 0.5)`), och snibben är en egen bit som svänger lite i takt kring fästet under bandet. Se `halsduk()` i `avsnitt/038-borsta-borsta-jul/scener/badet/index.html`.

**Urklippet:** `assets/rekvisita/halsduk/cut/halsduk.png`, 1024², vit kant 8 px (ca 1 %, med `tunn_kant.py 8`), innehåll ca x 130–917, y 282–770.

**Bild (2026-11-14, Google Flow, Nano Banana Pro, 0 krediter, stilreferenser `assets/rekvisita/tomteluva/cut/tomteluva.png` och `assets/rekvisita/tavlan/tavlan.jpeg`):** tre tagningar i `assets/rekvisita/halsduk/original/`. Vald nr 2 (Claudes val, Sanna: "halsduk 2"): tydligast ränder och en fin böj. Urklippt med `python3 verktyg/klistra.py` och kanten omräknad.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine speckled paper grain, soft mottled crayon strokes, no dark outline, clean white sticker border), not their subjects. Draw ONE Christmas scarf lying flat, seen from the front, very simple and childish like a toddler picture-book drawing: a short chunky knitted scarf laid out as a gently curved horizontal band with stripes in red (#C8372D) and warm off-white (#F4EFE6), about six stripes, a short hanging tail at the right end with three small white fringe tassels, no knot. The off-white stripes have a faint light grey crayon edge so they show on white. No face, no pattern except the stripes, no text, no shading, no 3D, no shine. A thick, clean, even white sticker border all around the whole scarf. Centered, fills about 60 percent of the frame width, plain pure solid white background, no shadow.
```

**I Kritans bok (063, 2026-11-27):** `cut/halsduk-bok.png` är en kopia med kanten tunnad till 5 px (ca 1 % av halsdukens höjd, `tunn_kant.py 5`). `halsduk.png` med 8 px är orörd för 038. Kritans teckning finns i `cut/halsduk-kontur.json` (`kontur.py --krymp 4 --mitt` på bokversionen). `detaljer` är vänsterkanten på bandets fyra vita ränder och den vita randens överkant på den hängande änden. Kontrollbilden ligger i `avsnitt/063-hosten-i-boken/grind2/halsduk-kontur-kontroll.jpg`.

Används i: 038 Borsta, borsta (jul), 063 Hösten i boken (kritan ritar den till räven).
