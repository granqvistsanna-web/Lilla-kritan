# Gula stövlarna

Ett par små, knubbiga gula gummistövlar från sidan, med tårna åt höger, en rullad kant upptill och en lite mörkare gul sula. Art direction v2, smörgula som bananen. De har inget mönster och inget ansikte.

Används i: 011 Gula sången (02b: ploppar fram på Lages fötter på "gula stövlar"; 11e: med i bågen av gula saker).

**Filer (2026-11-10):** tagning a av två (den andra i `original/`).
- `assets/rekvisita/stovlar-gula/stovlar-gula.png`: originalet.
- `cut/stovlar-gula.png`: paret, klippt med `verktyg/egen_kant.py` (den ritade kanten behålls).
- `cut/stovel-gul-1.png` och `cut/stovel-gul-2.png`: en stövel var, för var sin fot. Paret delades i luften mellan stövlarna och kanten räknades om med `verktyg/tunn_kant.py 46` (samma tjocklek som den ritade). Spegla i kod om en fot ska peka åt vänster.

Nano Banana 2, image2image, 2K, 4:3: bild 1 = `assets/rekvisita/banan/cut/banan-v2.png` och bild 2 = `assets/rekvisita/flygplan-rod/cut/flygplan-rod-v2.png` (v2-stilen).

```prompt
Images 1 and 2 are the STYLE references: copy their premium toddler picture-book look exactly – neat, controlled soft wax crayon and oil pastel with fine crayon hatching, bold flat colours, NO dark outlines, and a clean, even, smooth white sticker border all around each silhouette like a die-cut vinyl sticker. Draw a pair of small yellow rubber rain boots for a toddler, side view, standing next to each other with a clear gap of white space between them, both toes pointing right: short, chunky and rounded, a wide rounded toe, a straight short shaft with a slightly rolled top rim, a thin flat sole in a slightly deeper golden yellow. Bright flat butter yellow (#FFD84A) with soft lighter yellow crayon streaks and one simple pale highlight stroke on each shaft. Very simple and chunky for 2-year-olds, no laces, no buckles, no pattern, no face, no text. The pair fills the frame, centered, on a pure solid white background, no ground, no shadow, no puddle, no characters.
```
- `cut/stovel-gul-kort-1.png` (2026-11-17, för 039): stövel 1 med kortare skaft, skaftets raka del (y 260–760) ihoptryckt till 200 px, kanten upptill och foten orörda.
- `cut/stovel-gul-kort-farg.png` (2026-11-29, för 063): den korta stöveln utan vit kant, till rävens rigg (scenen lägger riggens kant). `cut/stovlar-gula-kort-par.png` är paret spegelvänt (tårna utåt, som på fötterna) med tunn kant, det som kritan ritar, med konturen `stovlar-gula-kort-par-kontur.json` (båda stövlarna, kanten och sulan).
