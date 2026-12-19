# Svampparaplyet

Ett uppfällt paraply från sidan som en snäll skogssvamp: hela kupolen i varmt tomatrött som de röda svamparna i skogen, med mjuka gräddvita prickar, sex mjuka uddar längs nederkanten, en liten gräddvit knopp, ett tunt skaft i varm brun (`#8A5A36`) och ett J-böjt handtag. Ingen mörk kontur, vit klistermärkeskant. Gjort för skogen i 102: det är den varma klicken mot det gröna och hör ihop med svamparna (färgernas utgångsläge, `stil/art-direction-v2.md`).

**I 102 Tittut i skogen:** kritan ritar det ovanför lammet när det regnar (rad 16), det landar i lammets högra tass (17), och lammet delar det med fågeln (19–20). I scenen är det en sak i lammets tass med riggens `sakIn` (`verktyg/rigg-motor.js`), se `avsnitt/102-tittut-i-skogen/storyboard/scen.js`.

**Bild (2026-12-19, Google Flow, Nano Banana 2.1, 0 krediter, gjord av Claude):** sex tagningar i tre färgställningar i `assets/rekvisita/paraply-skog/original/paraply-skog-1…6.jpeg`, mot skogen i `original/jamforelse.jpg`. Sanna valde **nr 1** (*"Nr 1"*). Referenser: bokens paraply (`paraply/cut/paraply-bok.png`, form) och svampklasen (`produktion/three-rum/popupbok/bilder/svampklase.png`, stil och färg).

**Urklippet:** `cut/paraply-skog.png` (702 × 670), klippt med `verktyg/egen_kant.py`, kanten jämnad med `tunn_kant.py 12`. **Kontur:** `cut/paraply-skog-kontur.json` (`verktyg/kontur.py`, medelavvikelse 0,8 px). Skaftet står i x ≈ 350, greppet om skaftet (575) och foten (663) i bildens px.

```prompt
Image 1 is the DESIGN reference: the same open umbrella seen straight from the side, same shape (wide round dome canopy with six soft scalloped points, small round knob on top, thin straight wooden shaft, J-shaped handle). Image 2 is a STYLE and COLOUR reference only: copy its drawing technique exactly (soft premium toddler picture-book look, flat even crayon fill with fine grain, no dark outline, clean white sticker border) and its colours. Draw ONE open umbrella like a friendly forest mushroom cap: the whole canopy in the same warm tomato red as the mushroom in image 2, with a few soft round creamy-white dots scattered on it like the mushroom, a small cream knob on top, a thin warm wooden shaft and handle in soft brown (#8A5A36). Very simple, chunky and rounded. No hand, no rain, no face, no text, no shading, no 3D, no outline. A clean even white sticker border all around. Centered with space around, plain pure solid white background, no shadow, no ground.
```
