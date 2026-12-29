# Bildlista 137

Alla bilder görs i Google Flow med `model: "Nano Banana 2.1"` och `max_credits: 0`, två varianter var, 16:9, 2K. Prompterna nedan skrivs ut ur [`lager/prompter.py`](lager/prompter.py), som är originalet.

| Bild | Visar | Används | Status |
|---|---|---|---|
| `dopping` | doppingens förlaga (dockan) | stopp 1, slutet | klar 27/12 |
| `utter` | utterns förlaga (dockan) | stopp 3, fikan, slutet | klar 27/12 |
| `bakgrund` | himmel i kvällsljus och blått vatten | alla stopp, utsidan | klar 27/12 |
| `husrad` | fem låga hus i ljusgult och vitt | vägen in, stopp 2 och 4, slutet | klar 27/12 |
| `litet-hus` | gult trähus (pirogerna i fönstret är bortklippta 29/12) | vägen in | klar 27/12 |
| `kyrka` | domkyrkan rakt framifrån | stopp 2, återblicken, slutet | klar 27/12 |
| `trappa` | kyrkans trappa, och en liten kupol med stjärnor till närbilden | stopp 2 | klar 27/12 |
| `isbrytare` | isbrytaren från sidan | introts ikon, stopp 4, slutet | klar 27/12 |
| `klippor` | utterns klippa, runda klippor, stenar, markremsa | alla stopp | klar 27/12 |
| `bjorkar` | björkar, vass och grästuva | alla stopp | klar 27/12 |
| `brygga` | låga öar långt bort (bryggan ersatt av `badbrygga`) | alla stopp | klar 27/12 |
| `bastu` | timmerbastun rakt framifrån | fikan, återblicken | ny 29/12, inte sedd av Sanna |
| `badbrygga` | bryggan med stege och pollare, två plankor kortare än i Flow (`lager/klipp.py`) | fikan, återblicken | ny 29/12, inte sedd av Sanna |
| `pirog` | pirogen på fat | fikan, återblicken | klar 27/12 |
| `dopping-ark`, `ungar` | doppingens lösa delar och de två ungarna | dockan | klar 27/12 |
| `utter-ark`, `utter-rullad` | utterns lösa delar, och uttern hoprullad | dockan, fikan | klar 27/12 |

Prompterna till arken och varianten som valdes: `python3 lager/prompter.py <namn>`, och `lager/original/` (den valda har inget tillägg i namnet, den andra slutar på `-b`). Skorstenen är gjord högre och trappan bredare i `lager/klipp.py`.

**Görs efter förlagorna**, med dem som referens: dockarken (delarna fritt var för sig), doppingens två randiga ungar, uttern på magen (kanan) och uttern hoprullad (fikan).

**Kollat mot foton:** domkyrkans stjärnor sitter på de små kupolerna, den stora är slät. De äldre isbrytarna har gul överbyggnad och gul skorsten.

**Lånas:** `buss-fonster-ny.png`, `ryggsack-brun.png` och `krita-rod-tunn.png`, som finns i `media-c` som länkar.

## Prompterna

`dopping`, referens `126-bussen-till-kopenhamn/dockor/svan/original/forlaga-a.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book great crested grebe, a water bird, seen exactly from the side, facing left, sitting calmly as if it swims, with no legs and no feet visible. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One long, plump, soft, low, boat-shaped body in calm warm grey brown with a wide creamy white belly along the front and the underside, almost level underside, a softly rounded back that is nearly flat on top like a little bench, and a very short rounded tail. One simple rounded folded wing in slightly darker grey brown lying low along the side. A long, slender, upright, soft neck in creamy white with a grey brown back edge, and a small round head in profile with a creamy white cheek, a short, straight, soft, pointed dusty pink beak, a wide soft ruff of warm rust red with a dark brown edge around the back of the cheek, and on top of the head a big, clear, dark brown feather crest: two thick, soft, rounded tufts that point up and back. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. No water, no ground. Plain light pink background, nothing else in the picture.
```

`utter`, referens `127-bussen-till-stockholm/dockor/baver/original/forlaga-a.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book otter, seen exactly from the side, facing left, standing calmly on four short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One long, low, smooth, soft, sausage-shaped body in warm chocolate brown with a creamy light beige belly and chest, a round broad flat head in profile with a short blunt muzzle in creamy light beige, one simple dark brown nose, one very small round ear, a thick soft neck, four short sturdy legs with simple rounded paws, the two far legs a little darker and behind, and one long, thick, smooth tail that is wide at the body and tapers to a soft rounded tip, stretched out straight back. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single hairs, no small details. No water, no ground. Plain light blue background, nothing else in the picture.
```

`bakgrund`, referens `avsnitt/124-bussen-till-paris/lager/original/1-bakgrund.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain, completely matte. Draw only an empty background plate for a toddler picture book, seen straight from the side: a calm, wide, open sea on a light northern summer evening. The upper two thirds is sky: a smooth soft gradient from clear pale light blue at the top through pale creamy white to a warm soft peach glow just above the horizon, with nothing in it, no clouds, no sun, no birds. The lowest third is calm, smooth, light blue water, a little lighter and slightly peach near the horizon and a little deeper clear blue at the bottom, with only a few long, soft, level, very faint lighter ripple strokes. The horizon is perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No islands, no land, no boats, no houses, no trees, no stones. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

`husrad`, referens `avsnitt/124-bussen-till-paris/lager/original/2-husrad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw one single wide object for layering in a toddler picture book: one long row of five calm, low, wide old city houses standing wall to wall, seen exactly straight from the front, all completely inside the picture. The houses are plain and stately, two floors high, with smooth walls in this order from the left: pale butter yellow, warm white, soft pale apricot, butter yellow, very pale mint. Each house has a slightly different height, white corners, one simple white band under the roof, and one low, wide, softly rounded roof in pale grey green. Few, big, simple windows in even rows with calm dusty blue glass and white frames, and one simple wide rounded door in dusty blue at the bottom of each house. The whole row stands on one perfectly straight ground line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no chimneys, no towers, no domes, no signs, no lamps, no ground, no sky, no water, no flags, no shadow, no animals, no people, no faces, no text.
```

`litet-hus`, referens `avsnitt/124-bussen-till-paris/lager/original/3-fonster.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw one single object for layering in a toddler picture book: one small, friendly, low, butter yellow wooden house, seen exactly straight from the front, completely inside the picture, a little wider than it is tall, with white corners and one simple, low, softly rounded pale grey green roof. In the middle one single very big, wide, low open window with a thick white frame, a calm plain warm brown room behind, and a thick deep white window sill. On the window sill stands one wide, low, light blue dish with four big oval pasties lying side by side on it: each one is a flat oval boat of thin brown rye crust with a pinched, wavy, pleated edge all the way around, open on top and filled with smooth creamy white rice porridge. The pasties are large and easy to see. To the right one simple rounded dusty blue door. The house stands on one perfectly straight ground line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no chimney, no signs, no lamps, no plants, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

`kyrka`, referens `avsnitt/124-bussen-till-paris/lager/original/2-husrad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw one single object for layering in a toddler picture book, very large, completely inside the picture: one big, friendly, stately white cathedral, seen exactly straight from the front, perfectly symmetrical, about as wide as it is tall. In the middle a wide front with six thick, simple, round white columns and one plain low triangular gable on top. Behind it, high up in the middle, one wide round white tower drum with a few tall simple windows in dusty blue, and on it one very big, round, smooth, plain green dome in calm copper green with one small round golden ball on top. On each side of it, lower down, one small square white tower with one small round copper green dome covered with about seven simple, clear, five-pointed golden stars, with one small golden ball on top. To the left and right one lower plain white side wing with two columns. The walls are warm white with very soft pale blue grey shading. The bottom is one perfectly straight flat line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no crosses, no statues, no clocks, no letters, no stairs, no ground, no sky, no flags, no shadow, no animals, no people, no faces, no text.
```

`trappa`, referens `avsnitt/124-bussen-till-paris/lager/original/2-husrad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light blue background. Draw a sheet with exactly two separate things for layering in a toddler picture book, one above the other, well apart, not touching, both completely inside the picture. Top, very large: one enormous, very wide, empty stone staircase seen exactly straight from the front, about five times as wide as it is tall, one simple block with a perfectly level top edge, perfectly level bottom edge and straight vertical ends, made of exactly ten long, broad, perfectly horizontal steps from the left end to the right end, in warm light grey with a hint of pink, each step one lighter band and one slightly darker band. Bottom: one small round copper green dome alone, very large and clear, on a short square white tower block, with nine simple, clear, five-pointed golden stars spread evenly over the dome and one round golden ball on top. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no railings, no crosses, no statues, no lamps, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

`isbrytare`, referens `avsnitt/124-bussen-till-paris/lager/original/2-husrad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw one single object for layering in a toddler picture book, very large, as wide as the picture allows, completely inside the picture: one enormous, friendly, sturdy ice-breaking ship, seen exactly straight from the side, with the front pointing left. A very big, high, heavy, simple hull in deep navy blue with a strong, rounded, sloping front and a rounded back, one wide warm white stripe along the top edge, and a perfectly straight, level, flat bottom edge where the water would be. On top, a little in front of the middle, one big, wide, stepped deck house in warm golden yellow with three floors, each floor a little smaller, with simple even rows of round-cornered dusty blue windows, and at the top one wide bridge with one long row of big windows. Behind it, standing alone and clearly higher than everything else, one thick, tall, straight, round-cornered chimney in warm golden yellow with one wide navy blue band at the top. One short simple mast in front. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no letters, no numbers, no name, no flags, no anchors, no ropes, no lifeboats, no smoke, no ice, no waves, no water, no sky, no shadow, no animals, no people, no faces, no text.
```

`klippor`, referens `avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw a sheet with exactly five separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, seen straight from the side with level flat bottoms. 1) top, very large and wide: one long, low, very smooth, rounded granite rock by the sea, about three times as wide as it is tall, polished like the back of a whale, with a wide almost level top, a short soft slope down at the right end and one long, even, gentle, smooth slope all the way down to the ground at the left end, in warm light grey with a hint of pink and two broad soft darker grey bands. 2) bottom left: one medium, high, rounded boulder in the same grey with a soft cap of moss green on top. 3) one wide low rounded rock in the same grey. 4) two small smooth round stones lying close together as one group. 5) bottom right: one long, very low strip of the same smooth grey rock, about seven times as wide as it is tall, with a softly wavy top edge and three small tufts of green grass. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no cracks, no sharp edges, no water, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

`bjorkar`, referens `avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light blue background. Draw a sheet with exactly six separate things for layering in a toddler picture book, side by side, well apart, not touching, all completely inside the picture, seen straight from the side with level flat bottoms. 1) left, very large: one tall, friendly birch tree with one straight, smooth, clearly white trunk with six short, simple, soft dark grey horizontal marks, a few simple white branches, and a big, airy, rounded crown of a few soft masses of fresh light green leaves in three close tones. 2) one slimmer, a little shorter birch tree of the same kind. 3) one group of two slender birch trees standing close together from the same root. 4) one tall, wide, very dense clump of reeds: many broad simple soft green blades standing straight up with four plump brown cattails. 5) one lower, wider clump of the same reeds with only green blades. 6) one small round tuft of green grass with three small simple white flowers. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no black outlines, no water, no soil, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

`brygga`, referens `avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw a sheet with exactly two separate things for layering in a toddler picture book, one above the other, well apart, not touching, both completely inside the picture. Top, large: one simple, friendly wooden jetty seen straight from the side, about four times as wide as it is tall: one long, straight, perfectly level, thick deck of warm honey coloured wood with a few soft plank lines, standing on five short, thick, straight, round wooden posts, all with level flat bottoms on the same line. Bottom, very wide: one long, very low group of three far-away islands lying in one row on one perfectly straight level line, about ten times as wide as tall, soft low rounded rocks in pale grey with low rounded treetops in dusty blue green, pale and calm as if seen through light evening haze. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no railing, no ladder, no boats, no houses, no water, no sky, no shadow, no animals, no people, no faces, no text.
```

`pirog`, referens `avsnitt/124-bussen-till-paris/lager/original/9-fika.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light blue background. Draw one single object, very large, in the middle of the picture, completely inside the picture: one big oval pasty lying on one wide, simple, round light blue plate, seen a little from above. The pasty is a flat, open, oval boat of thin brown rye crust with a pinched, wavy, evenly pleated edge of about fourteen big soft folds all the way around, filled with smooth, thick, creamy white rice porridge with a few very soft golden baked spots. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no butter, no egg, no cutlery, no napkin, no steam, no table, no hands, no shadow, no animals, no people, no faces, no text.
```

`bastu`, referens `lager/original/brygga.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light blue background. Draw one single object, very large, in the middle of the picture, completely inside the picture: one small, cosy, friendly Finnish log sauna cabin seen exactly straight from the front, a little wider than it is tall, with a level flat bottom. The wall is built of seven big, thick, round, horizontal logs in warm honey brown and slightly darker brown, and at both corners the round log ends stick out in a neat stack. A simple gabled roof in soft dark grey green with a wide overhang, and one short, thick chimney in warm grey stone on the right side of the roof. In the wall on the left: one plank door in darker warm brown with a simple round wooden handle. On the right: one square window with a white frame and a white cross, glowing in soft warm yellow. Below the window stands one round wooden bucket with a wooden ladle in it, and beside the door hangs one small green bundle of birch leaves. The cabin stands on one low, level row of rounded grey stones. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no smoke, no steam, no water, no grass, no soil, no snow, no trees, no sky, no shadow on the background, no animals, no people, no faces, no text, no letters.
```

`badbrygga`, referens `lager/original/brygga.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw one single object, very large, in the middle of the picture, completely inside the picture: one friendly wooden bathing jetty seen from the side and a little from above, about three times as wide as it is tall. One long, straight, perfectly level, thick deck of warm honey coloured wood with nine wide, clearly separated planks lying across it, and a thick front edge. It stands on four thick, straight, round wooden posts along the front, all with level flat bottoms on the same line. At the right end of the deck one simple wooden swimming ladder goes straight down along the front, with two tall rounded side poles that stick up above the deck and curve softly, and four round rungs. At the left end one short, thick mooring post stands up from the deck with a few soft loops of light cream rope around it. The middle of the deck is completely empty. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no railing, no towel, no boats, no houses, no water, no sky, no shadow on the background, no animals, no people, no faces, no text, no letters.
```
