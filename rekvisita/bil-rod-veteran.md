# Röda veteranbilen

Kaninens bil i 074 A till Ö, i **art direction v2** ([`stil/art-direction-v2.md`](../stil/art-direction-v2.md), "Fordon (bilen)"). En liten rund, gammaldags leksaksbil från sidan, **vänd åt höger: den kör alltid åt höger (→)** och vänds aldrig. Klarröd (`#DD4424`), gräddvita stänkskärmar som går ihop i ett fotsteg, reservhjul bak, rund gul strålkastare, ljusgrå stötfångare, inga konturer, en jämn vit klistermärkeskant, inget ansikte, ingen text.

**Ingen ratt** (Sanna 2026-12-06: *"no ratt needed"*). Karet är helt tomt, så kaninen sitter i det med fria tassar och kan vinka.

Sanna valde nr 6 av sex förslag (2026-12-06, `avsnitt/074-a-till-o/scener/bilen/nya-bilar-forslag.jpg`). Bilen med ratt (`bil-rod-veteran-med-ratt.jpeg`) ritades om utan ratt i Flow med bilden som referens; alla lager är klippta ur den bilden (`bil-rod-veteran-original.jpeg`).

Filer i `assets/rekvisita/bil-rod-veteran/`:
- `bil-rod-veteran.png`: hela bilen, urklippt (`verktyg/egen_kant.py`) med 14 px kant (`verktyg/tunn_kant.py 14`), för skala 0,34 i scenen.
- `cut/bil-bak.png`, `cut/bil-fram.png`, `cut/hjul-fram.png`, `cut/hjul-bak.png` och `cut/matt.json` (hjulens mitt och radie, karet, marken): görs av `klipp.py`.
- Lagerordning: baksida, figur, frampanel, hjul. Kaninen (`kaninen-kanel`) står i `figur(900, 600, 1.4)` i bilens mått.

Används i: 074 A till Ö.

Gör den i Google Flow (Nano Banana, 2 varianter) med **bild 1 = v2-bilen** `assets/stiltest-premium/bil/hel-b.png`, speglad så att den är vänd åt höger. Sätt inget bildformat i Flow (4:3 och 16:9 gav fel 2026-12-06); bilden blir kvadratisk och skalas upp till 2K.

```prompt
Image 1 is the reference for STYLE and BUILD: the same flat wax-crayon technique (one even crayon fill with fine paper grain and visible soft scratchy crayon strokes, no shading, no dark outline), the same thick even white sticker border, the same big open cream-coloured cockpit with low edges taking up about two thirds of the length, and the same two big black wheels with light grey hubs. Seen exactly from the side, FACING RIGHT (the round yellow headlight is on the right). Draw a NEW little red toy car with a different body shape: a soft old-fashioned toy convertible with a rounded bonnet that slopes down to the front, big round cream-white fenders that curve over both wheels and join in a low running board between them, a round spare wheel on the back, and a small light grey bumper at the front. Bright red body (#DD4424). Nothing above or around the cockpit: no windshield, no roof, no arch, no roll bar. NO steering wheel and no steering column: the cockpit is completely empty, no driver, no seat back sticking up. No exhaust pipe. Very simple, bold and cute, like a premium toddler picture-book illustration. No figures, no face, no eyes, no text, no numbers, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```

```delar
car back (the whole car with the cream inside of the cockpit), front panel (everything except the cockpit opening: the cream inside and the far edge above it), front wheel, back wheel
```
