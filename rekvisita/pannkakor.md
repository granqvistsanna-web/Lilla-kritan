# Pannkakorna

Två bilder som hör ihop: **traven**, fyra tunna gyllengula pannkakor på varandra med en klick röd sylt överst, sedd framifrån och lite ovanifrån, och **den rullade pannkakan**, en ihoprullad pannkaka från sidan med lite sylt i spiralen i höger ände. Mjuk krita, varm gyllenbrun kantlinje, få detaljer, tunn vit kant.

Traven står på tallriken (`tallrik`) på pallen. Figuren tar en rullad pannkaka i klöven eller tassen och äter den med samma rörelse som äpplet.

**Bilder (2026-12-24, Google Flow, gjorda av Sanna med prompterna nedan, stilreferens tallriken och röda äpplet):** `assets/rekvisita/pannkakor/original/pannkakor-trave.jpeg` och `pannkaka-rullad.jpeg` (1344 × 756, inte uppskalade). En tagning av varje.

**Urklippen:** `assets/rekvisita/pannkakor/cut/pannkakor-trave.png` (727 × 342) och `pannkaka-rullad.png` (708 × 246). Bildernas egna vita kanter var ojämna efter urklippet (`verktyg/egen_kant.py`), så kanten är lagd om med `verktyg/tunn_kant.py`: 11 px på traven och 12 px på den rullade. Traven 250 px bred i bild ger en kant på ca 4 px (3 px + 1 % av höjden), den rullade 170 px bred ca 3 px. Visas de större än så (närbild) räknas kanten om med ett lägre tal.

Provet mot torsdagens vägg: `produktion/veckodagar/stillbild/pannkakor-prov.jpg`.

Används i: 115 Älgens vecka (torsdagen, *"På torsdag äter älgen pannkakor."*).

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (soft simple wax-crayon picture-book look for toddlers, smooth even colour with a subtle fine crayon grain and a little gentle depth, no dark outline), not their subjects. Draw ONE small stack of four pancakes lying flat on top of each other, one single object centred in the frame, seen from the front and only slightly from above (the same angle as the plate in image 1), so the stack is a wide low shape about three times as wide as it is tall. Each pancake is a soft round golden-yellow disc with a slightly darker golden-brown edge, and the edges are a little uneven so the four layers can be counted. On top, one small round dollop of red strawberry jam. Simple shapes, very few details. No plate, no butter, no syrup, no dripping, no berries, no fork, no steam, no face, no text. A thin clean white rim around the whole object. Pure solid white background, no shadow, no table.
```

## Den rullade pannkakan

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (soft simple wax-crayon picture-book look for toddlers, smooth even colour with a subtle fine crayon grain and a little gentle depth, no dark outline), not their subjects. Draw ONE thin pancake rolled up into a short plump roll, like a rolled crepe that a small child holds in one hand, one single object centred in the frame, lying horizontally and seen straight from the side. About three times as long as it is thick, with softly rounded ends. Golden yellow with a slightly darker golden-brown edge along the overlap, and at the right end the spiral of the roll is visible with a little red strawberry jam peeking out. Simple shapes, very few details. No plate, no bite taken, no butter, no syrup, no dripping, no berries, no fork, no hand, no face, no text. A thin clean white rim around the whole object. Pure solid white background, no shadow, no table.
```
