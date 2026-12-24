# Köksklockan

En enkel rund väggklocka sedd rakt framifrån: en tjock rund ram i tomatröd (`#E0533D`), en gräddvit urtavla (`#FFF4E2`) och tolv små röda prickar i stället för siffror. Ren fyllning med svagt kritkorn och vit klistermärkeskant. Visarna är bortmålade ur bilden och ritas i kod, mörkt brungrå (`#4A3B33`), så att klockan visar tio över åtta och minutvisaren går som en riktig (bildens egna visare låg i en rak linje och såg ut som en enda visare).

**I 022:** hänger uppe till höger på köksväggen, 190 px i diameter i helbild, så att tickandet i hemmaljudet har en källa (Sanna 2026-11-11: "add clock to breakfast scene too"). Inte samma klocka som den blå väggklockan i 024 (`klocka.md`).

Används i: 022 Kaninen äter frukost, 114 Kaninens dag.

**I 114 (2026-12-24):** klockan är filmens huvudsak och ritas av kritan. Den använder `cut/klocka-rod-tom.png`, samma urklipp med de tolv prickarna bortmålade (`cv2.inpaint`), och konturen `cut/klocka-rod-tom-kontur.json`. Siffrorna 1–12, den gula plattan och visarna ritas i kod, se `format/kritans-klocka.md`. Tavlans mitt (448,5, 446,5), tavlans radie 352 px, ramens 425,5 px.

**Bilder (2026-11-11, Google Flow, Nano Banana, 0 krediter, stilreferens bordet och pallen):** två tagningar i `assets/rekvisita/klocka-rod/original/klocka-rod-1…2.jpeg`. Vald nr 2 (renast ram), visarna bortmålade i `original/klocka-rod-utan-visare.png`, utklippt med `verktyg/egen_kant.py` till `cut/klocka-rod.png` (898×894), kanten omräknad till 9 px (1 %) med `tunn_kant.py`. Den ritade kanten ligger i `cut/klocka-rod-tjock.png`.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (clean, smooth, even colour fill with only a very subtle fine crayon grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not their subjects. Draw ONE simple round kitchen wall clock for a toddler picture book, seen exactly straight from the front: a thick round frame in tomato red (#E0533D), a cream white face (#FFF4E2), twelve small round dots instead of numbers in the same red, two short rounded hands in dark brown-grey (#4A3B33) showing ten past eight, and a small round dot in the middle. Flat and very simple. No numbers, no text, no letters, no face, no bells, no shading, no 3D, no shine, no outline. A thick, clean, even white sticker border all around the clock. Centered with space around, plain pure solid white background, no shadow, no wall.
```
