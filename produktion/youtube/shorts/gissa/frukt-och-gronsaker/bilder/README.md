# Kritbilder till fyra gissa-filmer

Paprika, päron, broccoli och majs, skapade med det inbyggda bildverktyget Imagegen 2026-11-30. PNG-filerna har genomskinlig bakgrund. De används bara av de fyra shortsen. Röster, musik och den gemensamma gissa-motorn är oförändrade.

`konturer.js` innehåller konturer spårade från bildernas färgytor med `spara-konturer.py` (Python, OpenCV, numpy). `../teckning.js` passar både bild och ritstreck till samma scenruta. Päronets mage och hals ritas som två öppna bågar utan tvärskarv. Fyllningarna har tätare drag. På svaret används motorns befintliga övertoning till bilden.

2026-12-01: den inbakade vita kanten är borttagen med `utan-kant.py` (motorn lägger den vita kanten själv), och skissernas detaljer följer bilden och syns tydligt: paprikans skåror, broccolins buketter och ljusa knoppar, majsens korn, päronets bladnerver och prickar. I `R.pa` används bara absoluta M, L, C och Q (`V`, `H` och små bokstäver skalas inte och blåser upp den vita kanten).

## Bildprompter

Gemensam prompt, följd av respektive motiv nedan:

```prompt
Use case: illustration-story. Asset: a single cutout prop for a Swedish toddler guessing-drawing animation. One object only, centered with generous transparent padding, full object visible. Neat hand-drawn wax crayon and oil pastel on toothy paper: dense flat colour, tiny flecks of paper and gentle scratchy strokes. Simple readable rounded silhouette, warm playful picture-book craftsmanship. NO black outline, NO face, NO eyes or mouth, NO anthropomorphic limbs, NO cast shadow, NO gradients, NO 3D rendering, NO lettering or extra objects. Fine even white sticker rim around the complete silhouette, not a thick border. Transparent background.
```

Paprika:

```prompt
ONE red bell pepper upright seen straight on, broad and slightly squat, three softly lobed plump red segments and a scalloped base, shallow red crayon groove lines. A small green star-shaped calyx and thick short gently bent green stem at the top. Rich tomato red flat fill, not shiny.
```

Päron:

```prompt
ONE green pear standing upright, distinctly pear-shaped with a wide round belly tapering smoothly into a narrow rounded neck, no seam across the belly. A short brown stem leaning slightly left and ONE green leaf extending up-right from the neck. Fresh yellow-green flat crayon, tiny darker green speckles and a very gentle pale crayon patch on left.
```

Broccoli:

```prompt
ONE fresh broccoli floret upright, frontal view. A wide rounded dark forest-green crown made of 6-7 overlapping soft bumpy floret clusters, tiny curved lighter green stippled marks for the buds, a short sturdy pale yellow-green stalk widening into three branches just beneath the crown. Broad crown, short stalk: recognizably broccoli, not a lollipop tree. Flat chalky wax crayon.
```

Majs:

```prompt
ONE yellow corn cob upright seen straight on. A broad plump slightly tapered yellow cob with rounded top, clearly visible neat curved rows of large rounded golden kernels (about 5 columns, 10 rows). Two broad green husk leaves peeled outward to the left and right from the base, curving gently up to halfway up the cob. Flat mustard yellow and fresh leaf green wax crayon, very simple outline.
```
