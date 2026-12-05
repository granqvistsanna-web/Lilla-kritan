# Kalaskakan (ABC)

En liten rund tårta från sidan: ljust vaniljgul botten, ett tjockt jordgubbsrosa lager glasyr ovanpå med mjuk, vågig kant och tre små vita gräddtoppar, och mitt på ett randigt ljus (ljusblått och vitt) med en gul och orange låga. Vit klistermärkeskant. (Inte samma som `kaka-abc`, chokladbitskakan i engelska C.)

**I Kritans ABC: K (recept 3):** ord 2, kakan på kaninens kalas. Kaninen blåser ut ljuset. Två bilder i samma läge: ljuset tänt och ljuset släckt. Lågan är skillnaden mellan dem (`verktyg/delar_diff.py`) och fladdrar i kod; röken görs i kod.

**Bild (2026-12-05, Google Flow, Nano Banana, 0 krediter):** `assets/rekvisita/kalaskaka-abc/original/`: `kalaskaka-tand.jpg` (förslag, den runda), `kalaskaka-tand-2.jpg` (andra tagningen, rakare), `kalaskaka-slackt.jpg` (släckt, redigering av den tända i samma läge; bara lågan skiljer) och `kalaskaka-slackt-2.jpg`. Vald av Sanna 2026-12-05: `kalaskaka-tand.jpg` och `kalaskaka-slackt.jpg`. Urklipp 1024 × 1024 i samma läge, grå bakgrund bortfylld från hörnen, kant 11 px (`verktyg/tunn_kant.py 11`): `cut/kalaskaka-tand.png` (ytan x 188–836, y 143–895), `cut/kalaskaka-slackt.png` och `cut/kalaskaka-lagan.png` (bara lågan med sin kant, x 468–560, y 143–276; läggs över den släckta, täcker veken). Ljusets topp ca (514, 280). Kontur: `cut/kalaskaka-tand-kontur.json`.

Stilreferenser (bild 1 och 2): `assets/rekvisita/glass-abc/original/glass-abc.jpg` och `assets/rekvisita/juice-abc/original/juice-full.jpg`.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (simple soft toddler picture-book look, flat even wax-crayon fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, no highlights, no shine, no 3D, a thin clean even white sticker border all around the whole silhouette), not their subjects. Draw ONE small round birthday cake seen exactly from the side, a little wider than tall: a soft pale vanilla-yellow (#F3D98B) sponge base with straight sides and a softly rounded bottom edge, topped by a thick layer of strawberry-pink (#F28AB2) frosting whose lower edge is softly wavy, and three small round white cream dots along the top. In the middle of the top stands ONE single straight candle, about as tall as the cake, with soft light blue (#8CC8E8) and white diagonal stripes, and on top of it one small calm teardrop flame, warm yellow (#F7D046) with a soft orange (#F59A23) center. No plate, no stand, no face, no letters, no sprinkles, no drips, no fruit, no hand, no text, no shadow, no ground. Centered, the whole cake and flame visible with space all around, on a plain light grey background.
```

Sedan, med den valda bilden som enda referens (ljuset släckt):

```text
Image 1 is the exact drawing to copy. Redraw image 1 pixel-for-pixel identical (same cake, same size, same position in the frame, same pink frosting, same three white cream dots, same striped candle, same crayon texture, same white sticker border, same light grey background), with only ONE change: remove the flame on top of the candle, so that the candle is blown out: the top of the candle ends in a short dark wick, and the white sticker border follows the top of the candle and wick. No smoke, no flame, nothing else changes, no new elements.
```

Används i: Kritans ABC: K (recept 3).
