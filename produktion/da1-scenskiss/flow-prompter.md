# DA-1 scenskiss – Flow-prompter för boet, äggen och grottan (19/12)

Boet är en jordhög med en grop, inte kvistar eller gräs (Sanna 19/12: *"nest should be like nest in dirt ground, not twigs"*).

Sanna genererar själv i Flow (Nano Banana 2.1, högst två referenser). Ingen bild görs utan att hon ber om det.

**Referens 1 i alla prompter:** mammans kroppslager `assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/figurer/mamma/kropp.png` (tekniken: krita och oljepastell, mjukt djup, tunn mörkare kritkant, få detaljer).

**Ordning (som för figurerna: helbilden först, lagren ur den):**
1. Hela boet med tre ägg. Det är bilden lagren ska passa.
2. Det tomma boet (ref 2 = bild 1). Jordhögen med gropen; bakre och främre kanten klipps isär i kod längs en linje.
3. De tre äggen hela och lösa (ref 2 = bild 1). Den nedre delen, som boet döljer, behövs när ägget vickar.
4. Grottans klippvägg med tom öppning.
5. Grottans insida (ref 2 = bild 4), större än öppningen så den räcker när kameran glider.

**Gemensamt:** ljuset kommer uppifrån vänster. Ingen vit klistermärkeskant: `iBild` lägger på den tunna pappersvita kanten och line boil. Ren vit botten, så att `klipp.py` kan klippa (även vita fält som är helt omslutna, som grottöppningen). Det varma ljuset, ljusstrålen och glöden i grottan ritas i kod.

## 1. Hela boet med tre ägg

```prompt
Image 1 is one paper-doll layer of a cute baby dinosaur from our picture book. Copy ONLY its drawing technique: soft wax-crayon and oil-pastel fill with fine paper grain, soft gentle shading that gives a little depth (not flat), a thin slightly darker crayon edge all the way around, few large shapes and few details. Draw a cosy dinosaur nest with three eggs in it, seen from the side and a little from above, as one object in the middle of the picture with plenty of white space around it. The nest is NOT made of twigs or grass: it is a low, wide, round mound of soft dug-up earth with a shallow hollow scooped out in the top, like a crater, its rim a smooth rounded ring of soft packed soil. Warm earth colours (#DCC092 light, #B98E63 middle, #8C6A4E in the shadow), smooth and soft with a few small round pebbles and one or two fallen broad leaves on the slope, the bottom of the mound flat and spreading out softly. No twigs, no sticks, no woven grass, no straw. Three big round eggs sit in the nest, side by side and slightly overlapping, the middle one a little bigger and a little higher: the left egg pale pink (#F6C9D2), the middle egg pale butter yellow (#F8E3A0), the right egg pale turquoise (#BFE3E6). Each egg has a few soft darker speckles in its own colour and a soft light patch on its upper left side. The front rim of the earth mound hides the lower third of the eggs. Light comes from the upper left: the right side of the nest and of each egg is a little darker and cooler. Plain pure white background. No white sticker border, no cast shadow on the ground, no ground, no scenery, no cracks in the eggs, nothing sharp, no shiny 3D, no realistic texture, no text, no labels.
```

## 2. Boet tomt

```prompt
Image 1 is one paper-doll layer of a cute baby dinosaur: copy its drawing technique (soft wax-crayon and oil-pastel fill with fine paper grain, soft gentle shading that gives a little depth, not flat, a thin slightly darker crayon edge, few large shapes). Image 2 is a nest with three eggs. Draw EXACTLY the same nest as in image 2, same size, same shape, same place in the picture, same colours and the same pebbles and leaves, but EMPTY: no eggs at all. Where the eggs were we now see the inside of the hollow: a soft scooped-out dip of darker earth (#9A7656 to #7A5A42), deepest in the middle, so the back rim and the front rim are clearly two separate curved rounded bands of soil. Light from the upper left as in image 2. Plain pure white background. No eggs, no white sticker border, no cast shadow, no ground, no scenery, nothing sharp, no shiny 3D, no text, no labels.
```

## 3. De tre äggen, hela och lösa

```prompt
Image 1 is one paper-doll layer of a cute baby dinosaur: copy its drawing technique (soft wax-crayon and oil-pastel fill with fine paper grain, soft gentle shading that gives a little depth, not flat, a thin slightly darker crayon edge all the way around, few large shapes). Image 2 is a nest with three eggs. Draw ONLY the three eggs from image 2, whole and complete, each one standing upright on its own, in a row from left to right with clear white space between them, not touching. Same order, same sizes relative to each other, same colours and same soft speckles as in image 2: left egg pale pink (#F6C9D2), middle egg pale butter yellow (#F8E3A0) and a little bigger, right egg pale turquoise (#BFE3E6). Show the WHOLE egg, also the round lower part that the nest hides in image 2, with an evenly rounded bottom. Light from the upper left: a soft light patch on the upper left of each egg, the right side a little darker and cooler. Plain pure white background. No nest, no earth, no white sticker border, no cast shadow, no ground, no cracks, no faces, no shiny 3D, no text, no labels.
```

## 4. Grottan: klippväggen med tom öppning

```prompt
Image 1 is one paper-doll layer of a cute lilac baby dinosaur: copy its drawing technique (soft wax-crayon and oil-pastel fill with fine paper grain, soft gentle shading that gives a little depth, not flat, a thin slightly darker crayon edge all the way around, few large shapes and few details) and its soft lilac colour family. Draw a friendly cave entrance in a big rounded rock, seen straight from the front, as one object that fills most of the picture but stays fully inside it with white space around it. The rock is a soft, lumpy, rounded hill shape made of three or four big round boulders melted together, wider than it is tall, flat along the bottom. Colours: soft lilac grey (#C9BEDF light, #AFA2CF middle, #8F82B6 in the shadow), with a few softly rounded darker cracks and two or three small tufts of teal grass (#3E9B80) and one small fern on the top and along the bottom edge. In the lower middle of the rock is a big, wide, rounded arch-shaped opening, about half the width of the rock and two thirds of its height, its bottom on the bottom edge of the rock. The opening is EMPTY: fill it completely with plain pure white, the same white as the background, with nothing inside it. The rim of the opening is drawn as a soft rounded edge of rock, a little darker on the inner side. Light from the upper left: the right side of each boulder is darker and cooler. Calm and cosy, not scary: no dark hole, no teeth-like rocks, no hanging spikes, nothing sharp. Plain pure white background. No white sticker border, no cast shadow, no ground, no sky, no scenery, no shiny 3D, no realistic rock texture, no text, no labels.
```

## 5. Grottan: insidan

```prompt
Image 1 is one paper-doll layer of a cute lilac baby dinosaur: copy its drawing technique (soft wax-crayon and oil-pastel fill with fine paper grain, soft gentle shading that gives a little depth, not flat, few large shapes and few details). Image 2 is a cave entrance in a rounded lilac rock with an empty white opening. Draw what we see INSIDE that cave, filling the whole picture edge to edge, as the background seen through the opening in image 2. A small, round, cosy cave room: a curved back wall of smooth rounded rock in soft lilac blue (#B7AED8 light, #9C92C6 middle, #7D74AA in the shadows), a few big soft rounded bumps on the wall, a flat sandy floor in pale warm sand (#EBD9B4) with two or three small round pebbles, and high up in the middle of the ceiling a small round hole where pale sky (#E9F2F1) shows. The room is softly and evenly lit, calm and friendly, NOT dark: the floor in the middle is the lightest part, the corners only a little darker. Keep the middle of the picture fairly plain and open (a dinosaur will walk in there). Copy the colour family and crayon style of image 2 so the inside matches the rock. No light beams, no glow, no sun rays (we add the light later). No teeth-like rocks, no hanging spikes, no bats, nothing sharp, nothing scary. No white sticker border, no shiny 3D, no realistic rock texture, no text, no labels.
```

## 6. Bergväggen bakom grottan

Sanna 19/12: *"cave should have wall berg behind it"*. Till dess står en klippvägg i kod i scen 4 (runda block i trappsteg, ljusare och disigare än grottan). Bild 1 = `saker/original/vagg-sanna-1.jpg`, 16:9. Första försöket 19/12 stoppades av Flows användningsgräns (inget drogs). Andra försöket med Nano Banana 2.1 gick (0 krediter): tagning 1 används (`saker/original/bergvagg-flow-v1.jpeg`, urklippt till `saker/bergvagg.png`), tagning 2 sparad.

```prompt
Image 1 is a cave entrance in a rounded lilac rock from our picture book. Copy exactly its drawing technique and colours: soft wax-crayon and oil-pastel fill with fine paper grain, soft gentle shading that gives a little depth (not flat), a thin slightly darker crayon edge, soft lilac grey (#D3C9E6 light, #B4A8D4 middle, #8F82B6 in the shadow), a few softly rounded darker cracks and small tufts of teal grass. Draw a big rocky CLIFF WALL that will stand BEHIND that cave, as one object. It fills the right two thirds of the picture and runs off the top edge and the right edge of the picture. Its left side comes down towards the lower left in big rounded boulders stacked like soft steps, each step a round lumpy boulder, with a little teal grass tuft on top of some steps. The bottom of the cliff is a straight flat line along the bottom edge of the picture. A few broad soft ledges and rounded cracks on the big wall, two or three small ferns and grass tufts growing on the ledges. NO cave, NO opening, NO hole, NO door: just a solid rock wall. Light from the upper left: the sunny left faces of the boulders are lighter, the right side darker and cooler. The cliff is calm and friendly, rounded and soft, nothing sharp, no spikes, no dark holes. The upper left part of the picture, where there is no rock, is plain pure white. No white sticker border, no sky, no ground, no trees, no scenery, no shiny 3D, no realistic rock texture, no text, no labels.
```
