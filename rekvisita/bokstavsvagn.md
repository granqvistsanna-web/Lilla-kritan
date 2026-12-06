# Bokstavsvagnen

Den lilla vagnen i bokstavståget i 074 A till Ö, i **art direction v2** ([`stil/art-direction-v2.md`](../stil/art-direction-v2.md), "Fordon (bilen)"). Den hör ihop med [röda veteranbilen](bil-rod-veteran.md): samma vaxkrita, samma klarröda (`#DD4424`) och gräddvita färger. En låg, bred öppen vagn från sidan med rak överkant (insidan syns inte), gräddvita stänkskärmar som går ihop i ett fotsteg som på bilen, två svarta hjul med ljusgrå nav och en ljusgrå dragstång åt höger, mot bilen. Inga konturer, en jämn vit klistermärkeskant, inget ansikte, ingen text.

En bokstav står i varje vagn: bokstaven står bakom hela vagnen, och vagnens sida döljer bokstavens fot. 29 likadana vagnar blir tåget A–Ö.

Vald av fyra förslag i Flow (2026-12-06): `scene-01-v1`, för att stänkskärmarna och fotsteget är bilens, överkanten är rak och båda hjulen syns hela. Alla lager är klippta ur den bilden (`bokstavsvagn-original.jpeg`).

Filer i `assets/rekvisita/bokstavsvagn/`:
- `bokstavsvagn.png`: hela vagnen, urklippt (`verktyg/egen_kant.py`) med 40 px kant (`verktyg/tunn_kant.py 40`), för skala 0,095 i scenen (3,8 px kant + 1 px från `kant.lagg(g, { bas: 1 })` ≈ bilens 4,8 px).
- `cut/vagn.png`, `cut/hjul-fram.png`, `cut/hjul-bak.png` och `cut/matt.json` (hjulens mitt och radie, marken, den röda lådan, dragstången): görs av `klipp.py`. I `cut/vagn.png` är dragstången förlängd 1254 px, så att den första vagnens stång når bilens bakre stänkskärm; mellan vagnarna ligger resten av stången bakom nästa vagn.
- Lagerordning: bokstav, vagn, hjul. Ingen frampanel.

Används i: 074 A till Ö.

Gör den i Google Flow (Nano Banana, 2 varianter) med **bild 1 = röda veteranbilen utan ratt** (Flow-bilden `lk-074-bil-scene-10-v1`). Sätt inget bildformat i Flow; bilden blir kvadratisk och skalas upp till 2K.

```prompt
Image 1 is the reference for STYLE and COLOURS: the same flat wax-crayon technique (one even crayon fill with fine paper grain and visible soft scratchy crayon strokes, no shading, no dark outline), the same bright red, the same cream-white, the same black wheels with light grey hubs and the same thick even white sticker border. Draw ONE small toy trailer wagon that belongs to this car, seen exactly from the side as a flat side view, so the inside is NOT visible: a low, wide, simple open cart with a rounded rectangular bright red body (#DD4424) and a straight, flat, level top edge; a cream-white fender band along the bottom that curves over the two wheels and joins in a low running board between them, like the car's fenders; two small black wheels with light grey hubs; a short light grey tow bar sticking out to the RIGHT. The wagon is about twice as wide as it is tall and completely empty: nothing in it, nothing above it. Very simple, bold and cute, like a premium toddler picture-book illustration. No car, no figures, no face, no eyes, no text, no numbers, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```

```delar
wagon (the whole wagon with the tow bar), front wheel, back wheel
```
