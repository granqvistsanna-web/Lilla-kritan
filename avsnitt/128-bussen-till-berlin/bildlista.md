# Bildlista – Avsnitt 128 Bussen till Berlin

Allt som hör till Berlin är nytt. Bilderna är gjorda i Flow, Nano Banana 2.1, 0 krediter, två varianter av varje, 2026-12-27. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md) och har ingen vit kant inne i djuret, bara runt om. Lagren är utan konturer, i stora släta former med svagt kritkorn. Inget är godkänt var för sig, Sanna ser allt samlat i förhandsvisningen. Översikt: [`kontaktark.jpg`](kontaktark.jpg).

| # | Typ | Vad | Flow | Val |
|---|---|---|---|---|
| 1 | Djur, förlaga | sparven i profil åt vänster | `kritans-resa-berlin-djur` 1 | ☑ v2 (lugnare ytor) |
| 2 | Djur, förlaga | vildsvinet i profil åt vänster, runt och mjukt | `kritans-resa-berlin-djur` 2 | ☑ v1 (ljus kind, tydligt tryne) |
| 3 | Djur, docka | sparven i delar, också en uppburrad kropp till sandbadet (gjord av kroppen) | klippt ur förlagan, som redan var delad av sin vita kant | ☑ `dockor/bygg.py` |
| 4 | Djur, docka | vildsvinet i delar | klippt ur förlagan | ☑ `dockor/bygg.py` |
| 5 | Bakgrund | ljus himmel, trädrand. Marken är utbytt mot slät grå gatsten i kod. Speglas skarvfritt | `kritans-resa-berlin-lager` 1 | ☑ v1 (rak horisont, ingen trottoarkant) |
| 6 | Lager | husraden: sandfärgade stenhus med tegelröda tak, också husen långt bort (samma bild, blekt) | `kritans-resa-berlin-lager` 2 | ☑ v1 (olika höga hus) |
| 7 | Lager | linden i två storlekar, den låga häcken, gatlyktan | `kritans-resa-berlin-lager` 3 | ☑ v2 (tydliga hjärtformade blad) |
| 8 | Lager | boden med randigt tak och fatet med munken | `kritans-resa-berlin-lager` 4 | ☑ v2 (enklare trä) |
| 9 | Spårvagnen | den gula spårvagnen från sidan med bygel, tomma rutor. Den som går längre bort är samma bild, mindre | `kritans-resa-berlin-lager` 5 | ☑ v1 (stora rutor) |
| 10 | Lager | parken: ek, buske, lövhög, två ekblad, ekollon | `kritans-resa-berlin-lager` 6 | ☑ v2 (enklare lövhög och ekollon) |
| 11 | Stenbjörnen | björnen i grå sten på sockel, rakt framifrån, tassarna i knät, lite mossa. Den klippta häcken | `kritans-resa-berlin-lager` 7 | ☑ björnen v2 (ingen mun, känns mest som sten), häcken v1 (rakt framifrån) |
| 12 | Slutet och introt | porten med sex pelare. Också ikonen | `kritans-resa-berlin-lager` 8 | ☑ v2 (enkla block, ingen marklinje) |
| 13 | Slutet och introt | de fyra hästarna och vagnen i grön koppar, utan kusk och ängel | `kritans-resa-berlin-lager` 9 | ☑ v1 |
| 14 | Fikapausen | munken, kringlan (båda på ståndets tallrik) och tv-tornet, gjorda om 28/12 efter Sannas noter | `kritans-resa-berlin-fika` 1–3 | ☑ v1 av munken och kringlan, `lager/rita.py` |
| 15 | Fikapausen | sparven som pickar på smulan: hela dockan, smulan ritas i kod | samma docka som 3 |  |
| 16 | Kod | skenorna, trottoaren, gräsmattan, sandgropen, sanden som yr, löven som yr, gnistan på bygeln, lindbladet som singlar, solblänket på porten, sylten | `stopp/src/berlin.rs`, `stopp/src/slut_berlin.rs`, `fika/src/berlin.rs` |  |
| 17 | Nallen | tittar, ler och vinkar (`arm`) | seriens klipp, inget nytt |  |
| 18 | Miniatyr | vildsvinet stort i löven | ny, görs när Sanna har sett filmen | ☐ |

Klippningen: `python3 lager/klipp.py`, `python3 lager/rita.py`, `python3 dockor/bygg.py`, `python3 intro/bygg.py`, sedan `python3 produktion/kritans-resa/stopp/klipp-berlin.py` till filmens media.

## Prompterna

### Sparven, förlaga

`kritans-resa-berlin-djur/scene-01`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, tiny, chubby, friendly toddler picture book house sparrow, seen exactly from the side, facing left, standing calmly on two very short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, soft, almost round little body in warm light beige grey on the belly and soft warm brown on the back, with a short, straight, rounded darker brown tail that tilts up a little at the back. One simple rounded wing in warm chestnut brown with two wide simple darker brown bands and one narrow cream white band. A big round head in profile with almost no neck, a soft warm brown cap, a pale beige grey cheek and one small soft dark brown patch under the beak. A very short, thick, soft, rounded cone beak in dark grey. Two very short, simple legs in soft brown pink with a simple foot with three soft rounded toes; the far leg is a little darker and behind. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. No ground. Plain light pink background, nothing else in the picture.
```

### Vildsvinet, förlaga

`kritans-resa-berlin-djur/scene-02`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, soft, friendly toddler picture book wild boar, seen exactly from the side, facing left, standing calmly on all four legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One big, plump, rounded body, higher at the shoulders and lower at the back, in warm dark grey brown, with a soft low comb of broad, rounded, darker brown bristles along the top of the back, only about nine big soft tufts. A big, long, wedge-shaped head in profile in the same grey brown, getting slimmer towards a long, straight, soft, rounded snout that ends in a flat round dusty pink brown nose disc, a slightly lighter brown cheek, and one very small, short, rounded cream white tusk that hardly shows. One small rounded upright ear with a dusty pink inside. Four short, simple, sturdy legs in darker brown, all the same shape, with small soft rounded dark grey hooves; the two far legs are a little darker and sit behind the body. A short, thin, straight tail with a small dark tuft. The face is blank: no eyes, no mouth line, no smile, no cheeks. It is a wild boar, not a pink farm pig. Friendly and gentle, not fierce. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. No ground. Plain light blue background, nothing else in the picture.
```

### Sparven, dockark

(används inte: dockan klipptes direkt ur förlagan)

`kritans-resa-berlin-dockor/scene-01`

```prompt
Character parts sheet for the same cartoon sparrow puppet as the reference, exactly the same crayon style, warm brown and light beige grey colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light pink background, parts spaced well apart and not touching. Exactly six parts. 1) top center, very large: the body alone from the side, one plump almost round shape, warm brown on the back and light beige grey on the belly, complete and closed and evenly rounded all the way around also where the wing, the head, the tail and the legs cover it in the reference, NO wing, NO head, NO tail, NO legs. 2) top right, very large: the same body once more but all puffed up and fluffy, a wider, rounder ball in exactly the same colors with a soft wavy edge of about fourteen big soft rounded feather bumps all the way around, NO wing, NO head, NO tail, NO legs. 3) top left, large: the round head alone in profile facing left, the same head with the soft warm brown cap, the pale cheek, the small dark brown patch under the beak and the very short thick dark grey beak, complete and rounded at the bottom, NO eye, NO mouth line, NO cheeks. 4) bottom left: the one simple rounded chestnut brown wing with the two darker brown bands and the narrow cream white band, complete. 5) bottom center: the short straight rounded darker brown tail alone, with a plain rounded root for attaching. 6) bottom right: one very short straight upright soft brown pink leg with a small rounded beige grey thigh at the top for attaching and a simple foot with three soft rounded toes pointing left. Only one leg. No text, no numbers, no other objects.
```

### Vildsvinet, dockark

(används inte: dockan klipptes direkt ur förlagan)

`kritans-resa-berlin-dockor/scene-02`

```prompt
Character parts sheet for the same cartoon wild boar puppet as the reference, exactly the same crayon style, warm dark grey brown colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. Exactly six parts. 1) top center, very large: the body alone from the side, one big plump rounded shape in warm dark grey brown, higher at the shoulders at the left, with the soft low comb of about nine big rounded darker brown bristle tufts along the top of the back, complete and closed all the way around also where the head and the legs cover it in the reference, NO head, NO legs, NO tail. 2) top left, large: the head alone in profile facing left, the same big wedge-shaped head with the long straight soft snout that ends in the flat round dusty pink brown nose disc, the lighter cheek and the one very small cream white tusk, complete and rounded at the neck, NO ear, NO eye, NO mouth line. 3) small: one rounded upright ear with a dusty pink inside, with a plain rounded base for attaching. 4) bottom left: one front leg, straight, short and sturdy, upright, in darker brown with a big rounded top for attaching and a small soft rounded dark grey hoof. 5) bottom center: one hind leg, straight, short and sturdy, upright, in darker brown with a big rounded thigh for attaching and a small soft rounded dark grey hoof. 6) bottom right, small: the short thin straight tail alone with a small dark tuft at the end and a plain rounded root. No text, no numbers, no other objects.
```

### Bakgrunden

`kritans-resa-berlin-lager/scene-01`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain. Draw only an empty background plate for a toddler picture book, seen straight from the side: a calm, wide, open street in a friendly green city on a clear, mild early autumn morning. The upper two thirds is sky: a smooth soft gradient from clear light blue at the top to pale warm cream near the horizon, with nothing in it, no clouds, no sun, no birds. Low on the horizon one long, very low, soft, even strip of far-away rounded treetops in dusty light green, only a thin band. The lowest third is one open, calm, flat street in plain warm grey, smooth and empty. The horizon is perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No houses, no towers, no cars, no lamps, no signs. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### Husraden

`kritans-resa-berlin-lager/scene-02`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. Draw one single wide object for layering in a toddler picture book: one long row of six old city town houses standing wall to wall, seen exactly straight from the front, all completely inside the picture. Sand coloured stone walls, each house in a slightly different warm sand, honey beige or pale ochre tone and a slightly different height, every house with a wide, steep, simple roof in warm terracotta red tiles with rounded edges, one or two small round-topped roof windows and one short chubby chimney. Two of the houses have one simple rounded stepped gable. Few, big, simple windows in even rows with calm dusty blue glass and cream white frames, no shutters, no flower boxes. Simple wide rounded doors in deep green at the bottom. The whole row stands on one perfectly straight ground line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no signs, no lamps, no ground, no sky, no shadow, no flags, no animals, no people, no faces, no text.
```

### Lindarna, häcken och gatlyktan

`kritans-resa-berlin-lager/scene-03`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly four separate things for layering in a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture, all standing straight up with flat bottoms, seen straight from the side. 1) one big friendly linden tree with a straight short thick grey brown trunk and one very big, wide, round, soft crown in fresh light yellow green, built of a few big soft rounded shapes, with about twelve single big simple heart-shaped leaves in a slightly lighter green showing clearly on the crown. 2) one smaller, slimmer linden tree with a slim straight grey brown trunk and one smooth, rounded, egg-shaped crown in the same light yellow green, without single leaves. 3) one long low clipped hedge, a smooth rounded box shape about three times as wide as it is tall, in fresh middle green with a few big soft rounded lighter leaf shapes. 4) one tall old-fashioned street lamp: one slim straight dark green grey post with a rounded foot and one simple lantern with warm cream yellow glass on top. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no animals, no faces, no text.
```

### Boden och fatet med munken

`kritans-resa-berlin-lager/scene-04`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. Draw a sheet with exactly two separate things for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture. 1) left, very large: one small friendly wooden market stall seen exactly straight from the front, a little wider than it is tall: one straight thick counter in warm honey wood with three broad simple planks, two straight wooden posts, a calm plain dark teal inside behind the counter with nothing in it, and on top one simple awning with wide even stripes in warm red and cream white and one row of big soft rounded scallops. The counter is completely empty. The stall stands on one perfectly straight ground line. 2) right, medium: one low, wide, simple cream white plate seen exactly from the side with one big, plump, round, golden brown doughnut without a hole on it, dusted with white sugar on top, with one paler band around the middle and one small round spot of red jam on its side. The doughnut is much bigger than in real life. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no signs, no letters, no cups, no ground, no shadow, no flags, no animals, no people, no faces, no text.
```

### Spårvagnen

`kritans-resa-berlin-lager/scene-05`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. Draw one single object for layering in a toddler picture book: one friendly, chubby old city tram, seen exactly straight from the side, completely inside the picture, about three times as long as it is tall. The whole body is one clear, warm, sunny yellow with softly rounded corners at both ends, one simple cream white band under the roof and one low dark grey skirt along the bottom. One row of five big, simple, rounded windows in calm light sky blue with one soft white reflection stripe each, and two simple wide yellow doors with the same light blue glass. The inside is not visible, all windows are plain light blue and completely empty. A soft light grey roof, and on the middle of the roof one simple dark grey bow collector, a thin folded arm shaped like a diamond with one straight bar on top. Four small simple dark grey round wheels half hidden under the skirt, all standing on one perfectly straight level line. One small round cream white lamp at the left end. Large simple shapes, few details, like a big wooden toy. NO outlines, no dark contour lines, no white rims, no signs, no numbers, no letters, no advertisements, no rails, no wires, no ground, no shadow, no driver, no people, no faces, no text.
```

### Parken: ek, buske, lövhög, löv och ekollon

`kritans-resa-berlin-lager/scene-06`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. Draw a sheet with exactly six separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all seen straight from the side with level flat bottoms. 1) left, very large: one big friendly old oak tree with a thick, sturdy, warm brown trunk that is wider at the foot, and one very big, wide, round crown of a few big soft bumpy cloud shapes in deep warm green with a few soft golden yellow patches. 2) top middle, large: one wide, dense, round bush in deep green, about twice as wide as it is tall, with a few big soft rounded lighter leaf shapes. 3) bottom middle, large: one wide, low, soft heap of fallen autumn leaves in golden yellow, orange and warm brown, about three times as wide as it is tall, built of big simple rounded leaf shapes. 4) small: one single simple oak leaf in golden orange with big soft rounded lobes. 5) small: one single simple oak leaf in warm brown with big soft rounded lobes. 6) small: one plump acorn lying on its side, a smooth shiny warm light brown nut with a darker brown cap. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no mushrooms, no animals, no faces, no text.
```

### Stenbjörnen och den klippta häcken

`kritans-resa-berlin-lager/scene-07`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw a sheet with exactly two separate things for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture. 1) left, very large: one old, friendly, simple stone statue of a sitting bear on a low, wide, plain square stone plinth, seen exactly straight from the front, perfectly calm and symmetrical. The bear is carved from one single block of plain warm grey stone, unpainted: a big round soft body sitting down like a teddy bear, both short thick arms resting down with the paws together in its lap, two rounded feet in front, a big round head with two clearly round ears standing up on top, a short rounded muzzle and one simple rounded nose, all in the same grey stone. Two small simple closed carved lines for eyes. One small soft patch of green moss on one shoulder and a little moss on the plinth. The whole statue is clearly stone, in only three close tones of grey, with a little rough stone grain. 2) right, large: one tall, clipped park hedge, a smooth box shape with softly rounded corners, about twice as wide as it is tall, in deep fresh green with a few big soft rounded lighter leaf shapes. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no colours on the bear, no patterns, no crown, no raised arms, no signs, no letters, no ground, no shadow, no people, no text.
```

### Porten

`kritans-resa-berlin-lager/scene-08`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. Draw one single object for a toddler picture book, seen exactly straight from the front, perfectly symmetrical, completely inside the picture: one big, wide, old, friendly city gate in warm sand coloured stone. Exactly six tall, thick, round columns stand side by side in one row with five open passages between them, where you can see the plain light blue background straight through. The columns have a few broad soft vertical grooves, a simple square foot and a simple square top. On the columns lies one long, thick, straight stone beam with one row of simple square blocks, and on top of the beam one lower, shorter, straight stone block in the middle with a flat, empty top. Nothing stands on the top. The gate is about as wide as it is tall and stands on one perfectly straight level ground line. Large simple shapes, few details, like a big toy made of building blocks. NO outlines, no dark contour lines, no white rims, no side houses, no statues, no flags, no lights, no signs, no letters, no ground, no sky, no shadow, no animals, no people, no text.
```

### De fyra hästarna

`kritans-resa-berlin-lager/scene-09`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw one single object for a toddler picture book, completely inside the picture: one old statue group in weathered pale green copper, exactly four horses standing side by side in front of one simple old two-wheeled chariot, seen exactly straight from the front, calm and symmetrical, two horses on each side of the middle. All four horses are the same size, clearly separate from each other and easy to count, each with a friendly simple long head, two small upright ears, a short simple mane, a round chest and two straight front legs, one front leg gently lifted. Behind and between them the rounded front of the empty chariot and the upper part of its two big simple wheels. The whole group is one and the same material: smooth green copper in only three close tones of soft mint green and blue green, clearly statues. It stands on one flat straight thin base. The horses have no eyes, no mouths and no harness. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no driver, no angel, no wings, no eagle, no cross, no wreath, no flags, no building, no ground, no shadow, no people, no text.
```

### Fikapausens tre saker

(kördes inte klart: Flow spärrade. Sakerna görs i `lager/rita.py`)

`kritans-resa-berlin-lager/scene-10`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. Draw a sheet with exactly three separate things for a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture. 1) large: one plump, soft, round, golden brown doughnut without a hole, seen straight from the side, a little wider than it is tall, with one paler cream band around the middle, a thick soft layer of white sugar on the top and one round spot of shiny red jam on its right side. 2) large: one single linden leaf seen flat from the front, clearly shaped like a heart with a soft pointed tip at the bottom and one short straight stem at the top, in fresh light green with one simple lighter middle vein and only three pairs of simple lighter side veins, soft smooth edges. 3) large: one long, low, dense, rounded hedge seen straight from the side, about twice as wide as it is tall, in fresh middle green, built of big simple soft rounded leaf shapes, with a level flat bottom. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no plate, no ground, no shadow, no animals, no faces, no text.
```

### Fikapausens saker, 28/12

Nano Banana 2.1, 4:3 (tornet 3:4), 0 krediter, två förslag av varje.

**Munken**

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Draw one single object, very large, centered and completely inside the picture, for a toddler picture book: one Berliner jam doughnut without a hole. The doughnut is one plump, soft, single round ball, only slightly wider than it is tall, in one even warm golden brown, NOT split, NOT sliced, no pale band around the middle, no layers, nothing like a burger or a sandwich. On top lies one thick, bright white cap of powdered sugar that covers the upper third like soft snow, one single clear shape with a wavy lower edge of about six big soft rounded bumps. In the middle of the front, below the sugar, one big round opening filled with shiny bright red strawberry jam, and the jam runs out as one short, fat, rounded drip down the front. One small soft white highlight on the jam. Large simple shapes, very few details. NO outlines, no dark contour lines, no white rim, no plate, no ground, no shadow, no face, no text. Plain flat light blue background.
```

**Kringlan**

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Draw one single object, very large, centered and completely inside the picture, for a toddler picture book: one classic big soft German pretzel (Brezel), seen exactly straight from the front, symmetrical. One thick, plump, rounded rope of dough in warm chestnut brown, thickest at the wide round bottom, crossed and twisted once in the middle, with the two thinner ends resting on the lower curve. Exactly three clear, big, open holes: two large ones side by side and one smaller one in the middle, and the plain background shows through all three. One soft lighter golden split along the thick bottom curve. About twelve big, white, simple rounded salt grains spread evenly on the dough. Large simple shapes, very few details. NO outlines, no dark contour lines, no white rim, no plate, no ground, no shadow, no face, no text. Plain flat light blue background.
```

**Tv-tornet**

```prompt
A single tall television tower for a toddler picture book, seen straight from the front, centered, the whole tower visible with space around it. Slender light warm-grey concrete shaft that flares out gently at the foot, a big round shiny silver ball two thirds of the way up with one row of small dark window squares around its middle and soft light and shade so it looks round, a small grey cylinder above the ball, and a tall thin antenna with clear red and white stripes at the very top. Simple clean shapes, soft hand-painted wax crayon and gouache texture, gentle depth, slightly darker outline in the same colors as each part, no black lines. The ball is large and chunky compared to the shaft so it reads at a glance. Plain flat light blue background, nothing else, no ground, no clouds, no text, no letters, no people, no faces.
```
