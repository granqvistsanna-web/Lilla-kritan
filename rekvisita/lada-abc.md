# Lådan (ABC)

En vanlig brun papplåda rakt framifrån, lite högre än bred, med fyra öppna flikar som står snett upp och ut från överkanten. En ljusare tejpremsa går lodrätt ner mitt på framsidan, och kartongens skarv syns som ett svagt mörkare streck. Varm kartongbrun krita (`#C8935A`), flikarnas insida lite mörkare (`#A8743F`). Ingen mörk kontur, vit klistermärkeskant. Inget ansikte, ingen text.

**I Kritans ABC: L (recept 3):** ord 2, gömstället. Lammet kryper bakom lådan och tittar fram vid kanterna, tittut! ([`produktion/youtube/alfabet/abc-l-recept-3/`](../produktion/youtube/alfabet/abc-l-recept-3/manus.md)). Lådan ska vara ca 1,1 gånger lammets höjd i scenen och bredare än lammet, så att lammet döljs helt. Den är rakt framifrån, så att ingen insida eller botten syns och huvudet som tittar fram klipps rent längs sidokanterna.

**Kritans teckning:** konturen spåras med `kontur-bild.py`; flikarna (`fragaVid`), tejpen och skarven läggs till som egna drag.

**Bild (2026-12-05, Google Flow, Nano Banana 2.1, 0 krediter, gjord av Claude):** två tagningar i `assets/rekvisita/lada-abc/original/lada-abc-1.jpeg` och `-2.jpeg`, sida vid sida i `original/jamforelse.jpg`. Flows bildformat gick inte att välja den dagen, så de blev 1024 × 1024. **Sanna valde nr 1** (smalare och högre, ingen insida syns).

**Urklippet:** `assets/rekvisita/lada-abc/cut/lada-abc.png` (750 × 799). Flows grå bakgrund gjordes vit, sedan `verktyg/egen_kant.py` (den ritade kanten följde med bakgrunden) och en ny kant med `tunn_kant.py 8`, ca 1 % av höjden. Kontrollerad mot mörk bakgrund. **Mått (px, ungefär):** lådan x 9–741, y 9–790; framsidan x 132–615, y 245–775 (framkantens överkant y 245); flikarna ovanför, toppen y ca 20. Tejpen x ca 338–412. Lammet tittar fram vid framsidans sidokanter (x 132 och 615), inte vid flikarna. **Kontur:** `cut/lada-abc-kontur.json` (`kontur-bild.py`, 204 punkter, avvikelse medel 0,7 px), kontrollbild `original/kontur-kontroll.jpg`.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (simple soft toddler picture-book look, flat even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, no highlights, no shine, no 3D, a thin clean even white sticker border all around the whole silhouette), not their subjects. Draw ONE simple empty cardboard box seen exactly from the front, straight on, at eye level: a plain upright rectangle, a little taller than wide, in warm cardboard brown (#C8935A). The four top flaps are open and stick up and slightly outwards above the top edge, two at the sides and two in the middle, their visible inner sides a slightly deeper brown (#A8743F). One lighter beige strip of tape runs straight down the middle of the front, and one faint darker crayon line marks a seam. No inside or bottom of the box visible, no face, no text, no logo, no stickers, no shadow, no ground. Centered, the whole box visible with space all around, on a plain light grey background.
```

Används i: Kritans ABC: L (recept 3).
