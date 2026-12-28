# Bildlista – Avsnitt 126 Bussen till Köpenhamn

Allt som hör till Köpenhamn är nytt. Bilderna är gjorda i Flow, Nano Banana 2.1, 0 krediter, två varianter av varje, 2026-12-27. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Inget är godkänt var för sig, Sanna ser allt samlat i förhandsvisningen. Översikt: [`kontaktark.jpg`](kontaktark.jpg). Lagren är utan konturer, i stora släta former med svagt kritkorn, och klipps med `lager/klipp.py`, dockorna med `dockor/bygg.py`.

| # | Typ | Vad | Flow | Val |
|---|---|---|---|---|
| 1 | Djur, förlaga | måsen i profil åt vänster | `kritans-resa-kopenhamn-mas` 1 | ☑ v2. Delarna ligger så fritt att dockan är klippt direkt ur förlagan, utan dockark |
| 2 | Djur, förlaga och dockark | svanen i profil åt vänster, simmande: kropp, hals med huvud, vinge | `kritans-resa-kopenhamn-djur` 2, `kritans-resa-kopenhamn-svan` 1 | ☑ förlaga v1, dockark v2 (rundad bringa under halsen) |
| 3 | Djur, en bild | två grå svanungar till ryggen | `kritans-resa-kopenhamn-svan` 3 | ☑ v1 |
| 4 | Fikapausen (borttagen 28/12, väderkvarnen i stället) | svanen som vilar med näbben under vingen, till boet | `kritans-resa-kopenhamn-svan` 2 | ☑ v1 (utan inritat öga). De vita kanterna inne i svanen är borttagna, och vingen är lite större (`vinge_over` i `dockor/bygg.py`) |
| 5 | Bakgrund | ljus sommarhimmel, trädrand och blågrått vatten. Speglas skarvfritt | `kritans-resa-kopenhamn-lager` 1 | ☑ v2 |
| 6 | Lager | röda tegelhus med gröna koppartak, också blekta långt bort | `kritans-resa-kopenhamn-lager` 2 | ☑ v2 |
| 7 | Lager | bageriet med markis och fönster | `kritans-resa-kopenhamn-lager` 3 | ☑ v1. Fatet med wienerbrödet (nr 14) är inlagt i fönstret |
| 8 | Lager | gräsremsan med prästkragar | `kritans-resa-kopenhamn-lager` 4 | ☑ v1 |
| 9 | Cykeln | cykeln med trälåda och blommor, hjulet som egen del | `kritans-resa-kopenhamn-lager` 5 | ☑ v2. De fem cyklarna i stället är samma cykel i fem färger |
| 10 | Lager | vassen, häcken, gatlyktan och boet i vassen | `kritans-resa-kopenhamn-lager` 6 | ☑ v2, boet v1 |
| 11 | Bron | brohalvan, brotornet, bommen | `kritans-resa-kopenhamn-lager` 7 | ☑ v2 |
| 12 | Bron, vägen in | segelbåten med hög mast och hoprullat segel, träbåten vid kajen | `kritans-resa-kopenhamn-lager` 8 | ☑ v1 |
| 13 | Slutet och introt | de färgade husen vid vattnet. Introts ikon är de fyra första | `kritans-resa-kopenhamn-lager` 9 | ☑ v2 |
| 14 | Fikapausen (ersatt av 23 och 24, 28/12) | wienerbrödet, prästkragen, fatet | `kritans-resa-kopenhamn-lager` 10 | ☑ v2 |
| 15 | Kod | tegelmuren, cykelstället, pollaren, masken, hålet, smulorna, kajen, krusningarna | | `lager/klipp.py`, `stopp/src/kopenhamn.rs` |
| 16 | Nallen | tittar, ler och vinkar. Seriens klipp, inget nytt | | |
| 17 | Miniatyr | svanen stor med en unge på ryggen | | ☐ inte gjord (görs efter att filmen är godkänd) |
| 18 | Lager | sex blandade hus till husraden, två av dem gula (Sanna 27/12) | `kritans-resa-kopenhamn-kommentarer` 1 | ☑ v2 (`11-blandhus.jpeg`) |
| 19 | Lager | fatet med tre wienerbröd till bageriets fönster (Sanna 27/12) | `kritans-resa-kopenhamn-kommentarer` 2 | ☑ v1 (`12-fat-wiener.jpeg`) |
| 20 | Figur | kafékvinnan: kroppen och den vinkande armen. Stilreferens tandläkaren (doktorn B), men en ny person | `kritans-resa-kopenhamn-kafe` 1 | ☑ v1 (`13-kafekvinna.jpeg`). Godkänd av Sanna 27/12. Den vinkande armen är delad i armbågen |
| 21 | Lager | bageriet omritat med större fönster, tomt (ersätter nr 7) | `kritans-resa-kopenhamn-kiosk` 1 | ☑ v1 (`14-kiosk.jpeg`) |
| 22 | Lager | kanalens lilla gula motorbåt, utan mast (Sanna 27/12) | `kritans-resa-kopenhamn-kanalbat` 1 | ☑ v1 (`15-kanalbat.jpeg`) |
| 23 | Fikapausen | wienerbrödet med vikta hörn, röd sylt och vit glasyr (Sannas fyra krav 28/12) | `kritans-resa-kopenhamn-fika2` 1 | ☑ v1 (`16-wienerbrod.jpeg`). Ligger på ett fat som `lager/fika.py` ritar |
| 24 | Fikapausen | prästkragen med tolv tydliga blad | `kritans-resa-kopenhamn-fika2` 2 | ☑ v1 (`17-prastkrage.jpeg`) |
| 25 | Fikapausen och återblicken | väderkvarnen: huset och vingarna var för sig, så att vingarna kan snurra. Sanna valde väderkvarnen 28/12 | `kritans-resa-kopenhamn-fika2` 3 | ☑ v1 (`18-kvarn.jpeg`), klipps i `lager/fika.py` |

## Prompterna

`kritans-resa-kopenhamn-djur/scene-01`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book seagull, seen exactly from the side, facing left, standing calmly on two short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, soft, egg-shaped body in warm off-white with very soft pale blue grey shading along the belly, leaning a little forward, with one big simple rounded wing in calm light blue grey with one wide darker grey tip, and a short, straight, rounded off-white tail. A short, thick, soft off-white neck. A round off-white head in profile with a short, sturdy, soft, rounded, warm yellow beak. Two short, simple legs in warm yellow orange with simple webbed feet with soft rounded edges; the far leg is a little darker and behind. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker blue grey crayon outline, very little shading, no single feathers, no small details. No ground. Plain light pink background, nothing else in the picture.
```

`kritans-resa-kopenhamn-djur/scene-02`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book swan, seen exactly from the side, facing left, sitting calmly as if it swims, with no legs and no feet visible. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One big, plump, soft, boat-shaped body in warm off-white with very soft pale blue grey shading low on the belly, a smooth, gently rounded, almost level underside, and a short soft pointed tail that lifts a little at the back. One big simple rounded wing in off-white lying calmly along the side, with only three broad soft scallops at its back edge in very pale blue grey. A long, slender, soft, elegant neck that rises from the front of the body in one clear S-curve like a hook, and a small round head in profile with a short, soft, rounded warm orange beak with a small rounded black patch where the beak meets the face. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker blue grey crayon outline, very little shading, no single feathers, no small details. No water, no ground. Plain light pink background, nothing else in the picture.
```

`kritans-resa-kopenhamn-lager/scene-01`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain. Draw only an empty background plate for a toddler picture book, seen straight from the side: a calm, wide harbour canal on a clear bright summer day. The upper two thirds is sky: a smooth soft gradient from clear light blue at the top to pale creamy blue near the horizon, with nothing in it, no clouds, no sun, no birds. Low on the horizon one long, very low, soft, even strip of far-away dusty blue green treetops, only a thin band. The lowest third is calm, smooth, shiny water in soft blue grey, a little lighter near the horizon and a little deeper blue at the bottom, with only a few long, soft, level, very faint lighter ripple strokes. The horizon is perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No houses, no boats, no quay, no towers, no bridge. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

`kritans-resa-kopenhamn-lager/scene-02`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw one single wide object for layering in a toddler picture book: one long row of six old city town houses standing wall to wall, seen exactly straight from the front, all completely inside the picture. All the walls are warm red brick, each house in a slightly different calm brick red or reddish brown tone and a slightly different height, only a few single big bricks hinted here and there. Every house has a steep soft green copper roof in pale mint green with rounded edges, one or two small round-topped roof windows and one short chubby chimney. Few, big, simple windows in even rows with calm dusty blue glass and cream white frames. Simple wide rounded doors in dark green at the bottom. The whole row stands on one perfectly straight ground line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no signs, no lamps, no ground, no sky, no water, no shadow, no flags, no animals, no people, no faces, no text.
```

`kritans-resa-kopenhamn-lager/scene-03`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw one single object for layering in a toddler picture book: one small friendly old bakery house, seen exactly straight from the front, completely inside the picture, a little wider than it is tall. A warm red brick wall with only a few single big bricks hinted, a steep soft pale mint green copper roof with rounded edges and one short chubby chimney. In the middle one very big, wide, low shop window with a thick cream white frame, a calm plain warm golden cream room behind the glass with nothing in it, and a thick straight wooden display shelf along the bottom of the window. The shop window is completely empty. Above the window one simple striped awning with wide even stripes in warm yellow and cream and big soft scallops. To the right one simple wide rounded dark green door. The house stands on one perfectly straight ground line. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no signs, no letters, no ground, no sky, no shadow, no flags, no animals, no people, no faces, no text.
```

`kritans-resa-kopenhamn-lager/scene-04`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw a sheet with exactly three separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all seen straight from the side with level flat bottoms. 1) top, very wide: one long low strip of soft fresh green grass, about six times as wide as it is tall, with a softly wavy top edge of a few broad rounded blades, and seven simple oxeye daisies of different heights standing up out of it, each with one round warm yellow centre and about ten big soft rounded white petals and a plain green stem. 2) bottom left: one small round tuft of the same grass with three of the same daisies. 3) bottom right: one small round tuft of the same grass with no flowers. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no soil, no shadow, no animals, no faces, no text.
```

`kritans-resa-kopenhamn-lager/scene-05`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly three separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all seen exactly straight from the side. 1) left, very large: one friendly old delivery bicycle facing left, with two equally big wheels, a simple curved frame in calm teal blue, a brown saddle, simple curved handlebars with one small round golden bell, and one big wooden box in warm honey wood mounted in front of the handlebars, above the front wheel, not touching or covering the wheel, full of big soft round pink and yellow flowers with a few simple green leaves. Each wheel is one dark grey round tyre with only eight thin straight spokes and a small hub, with the plain white background visible between the spokes. 2) right, medium: one plain simple bicycle facing left without any box, with a simple curved frame in warm red, a brown saddle, simple handlebars and the same two wheels. 3) bottom right, small: one of the same bicycle wheels alone, a perfect circle seen exactly from the side. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no stand, no lock, no ground, no shadow, no people, no text.
```

`kritans-resa-kopenhamn-lager/scene-06`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly five separate things for layering in a toddler picture book, side by side, well apart, not touching, all completely inside the picture, all seen straight from the side with level flat bottoms. 1) one tall, wide, dense clump of reeds: many broad simple soft green blades standing straight up, and five plump brown cattails, about as tall as it is wide. 2) one lower, wider clump of the same reeds with only broad green blades and no cattails. 3) one big, wide, round bird's nest: a large, low, thick heap of straw and dry reeds in warm honey yellow and light brown, with a soft shallow empty hollow on top, built of only a few broad simple bent straws, completely empty. 4) one long low clipped hedge, a smooth rounded box shape about three times as wide as it is tall, in deep soft green. 5) one tall slim old-fashioned street lamp: one straight dark green post with a rounded foot and one simple round lantern with warm cream yellow glass on top. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no water, no eggs, no birds, no ground, no shadow, no animals, no faces, no text.
```

`kritans-resa-kopenhamn-lager/scene-07`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly three separate parts of one friendly old city drawbridge for a toddler picture book, well apart, not touching, all completely inside the picture, all seen exactly straight from the side at eye level. 1) top, very wide: one half of the bridge deck alone, one long, straight, perfectly level, solid slab about seven times as long as it is tall, with a thin dark grey road surface on top, a strong side beam in calm green with a row of big simple round rivets in lighter green, square at the left end and square at the right end, and on top of the road one simple low railing in the same green with a few straight evenly spaced posts and one straight handrail. 2) bottom left: one sturdy bridge tower, a wide square pillar of warm red brick with a broad pale grey stone foot, one small round-topped window with dusty blue glass and a small steep pale mint green copper roof with rounded edges. 3) bottom right: one level road barrier, one long straight thick pole with wide even stripes in warm red and cream white, held at its right end by one short sturdy dark grey post with a rounded foot. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no signs, no lamps, no water, no ground, no shadow, no flags, no cars, no people, no faces, no text.
```

`kritans-resa-kopenhamn-lager/scene-08`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly two separate boats for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture, both seen exactly straight from the side, both with the front pointing left and a level flat underside. 1) one friendly old wooden sailing boat with a short, round, chubby hull in deep warm blue with one cream white stripe along the top edge, a small low cabin in warm honey wood with two round windows, one very tall, straight, slim mast in honey wood in the middle, much taller than the boat is long, and one long straight boom low above the cabin with the sail rolled up tightly around it in soft rust red. The sail is rolled up, nothing hangs from the mast. 2) one small simple empty wooden rowing boat in warm honey wood with one mint green stripe along the top edge. Both boats are completely empty. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no flags, no ropes, no oars, no water, no shadow, no animals, no people, no faces, no text.
```

`kritans-resa-kopenhamn-lager/scene-09`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. Draw one single wide object for layering in a toddler picture book: one row of six tall narrow old harbour houses standing wall to wall, seen exactly straight from the front, all completely inside the picture. Each house is one strong, clear, happy, plain colour, in this order from the left: sunny yellow, warm red, clear blue, bright orange, soft yellow, brick red. Each house has a slightly different height and one simple steep gable roof in warm terracotta red with rounded edges and one short chubby chimney. Few, big, simple windows in even rows with calm dusty blue glass and cream white frames. One simple door in dark green at the bottom of each house. The whole row stands on one perfectly straight ground line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no signs, no lamps, no parasols, no boats, no ground, no sky, no water, no shadow, no flags, no animals, no people, no faces, no text.
```

`kritans-resa-kopenhamn-lager/scene-10`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. Draw a sheet with exactly three separate things for a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture. 1) large: one plump golden brown danish pastry seen from the front and slightly from above, clearly a square with rounded corners, the four corners folded in towards the middle as four big soft triangular flaps, and one big round shiny spoonful of red jam in the very middle, with only a few soft flaky lines and no icing. 2) large: one single oxeye daisy seen from the front, one big round warm yellow centre and twelve big soft rounded white petals with very pale blue grey shading, on one straight plain green stem with two simple rounded green leaves. 3) medium: one low wide simple cream white plate seen exactly from the side, empty. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no table, no ground, no shadow, no animals, no faces, no text.
```

`kritans-resa-kopenhamn-mas/scene-01`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book seagull, seen exactly from the side, facing left, standing calmly on two short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, soft, egg-shaped body in warm off-white with very soft pale blue grey shading along the belly, leaning a little forward, with one big simple rounded wing in calm light blue grey with one wide darker grey tip, and a short, straight, rounded off-white tail. A short, thick, soft off-white neck. A round off-white head in profile with a short, sturdy, soft, rounded, warm yellow beak. Two short, simple legs in warm yellow orange with simple webbed feet with soft rounded edges; the far leg is a little darker and behind. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker blue grey crayon outline, very little shading, no single feathers, no small details. No ground. Plain light pink background, nothing else in the picture.
```

`kritans-resa-kopenhamn-svan/scene-01`

```prompt
Character parts sheet for the same cartoon swan puppet as the reference, same drawing, same colors, same crayon texture, same thin white sticker rims. Exactly 3 separate parts laid out with wide empty space between them, no part touches or overlaps another: 1) top, large: the body alone, one plump boat-shaped body seen from the side facing left with the short pointed tail at the right, whole and complete, with no neck, no head and no wing on it, the front of the body a smooth full rounded chest and the back a smooth gently curved line, so that the whole surface is visible. 2) bottom left: the neck and head in one piece, the long S-curved neck with the small round head facing left, the orange beak and the small black patch, the neck ending at the bottom in a long smooth rounded end. 3) bottom right: the one big rounded wing alone with its three broad soft scallops at the back edge. The face is blank: no eyes, no mouth line, no cheeks. Do not repeat any part. No text, no labels. Plain light pink background.
```

`kritans-resa-kopenhamn-svan/scene-02`

```prompt
The same cartoon swan as the reference, same drawing, same colors, same crayon texture, same thin white sticker rim, now resting and sound asleep, seen exactly from the side, facing left: the plump body lies low and level, the long neck is bent softly backwards in one wide calm curve over the back, and the small head rests on the back with the orange beak tucked in under the edge of the big rounded wing, so that only the round head, the black patch and the very base of the beak are visible. One single complete animal in one piece. The face is blank: no eyes, no mouth line, no cheeks. No nest, no water, no ground, no legs. Plain light pink background, nothing else in the picture.
```

`kritans-resa-kopenhamn-svan/scene-03`

```prompt
Use the reference only for the drawing style, the colours of the outline, the crayon texture and the thin white sticker rims. Draw two different baby animals side by side, well apart, not touching: two tiny cute fluffy newborn swan chicks, both seen exactly from the side, both facing left. Each one is only the head, the short neck and the round chest in one single piece, like a small soft bowling pin with a wide, smooth, rounded bottom, with no wings, no legs and no tail. Soft light warm grey down with slightly lighter cheeks and chest, a round head and a short, small, soft, rounded dark grey beak. The left chick is a little taller, the right chick is a little shorter and rounder. The faces are blank: no eyes, no mouth line, no smile. Flat colors with soft wax crayon texture, thin slightly darker grey crayon outline, no single feathers, no small details. No water, no ground. Plain light pink background, nothing else in the picture.
```

### 18. De blandade husen

```prompt
Use the first reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. The second reference is one street in an old harbour city; draw the NEXT part of the same street, with the same window style, the same level flat ground line and the same drawing, but with clearly DIFFERENT houses so the street feels varied. One single wide object for layering in a toddler picture book: one row of six old city town houses standing wall to wall, seen exactly straight from the front, all completely inside the picture. In this order from the left: 1) a soft warm butter yellow plaster house with a steep pale mint green copper roof and two small round-topped roof windows, 2) a narrow, taller warm red brick house with a simple stepped gable, 3) a wide, lower cream white plaster house with a warm terracotta roof and one chubby chimney, 4) a calm dusty blue grey plaster house with a steep pale mint green copper roof, 5) a taller warm ochre yellow plaster house with one simple pointed gable, 6) a wide reddish brown brick house with a steep pale mint green copper roof and one round-topped roof window. Clearly different widths and heights, a lively skyline. The plaster walls are plain and smooth, the brick walls have only a few single big bricks hinted. Few, big, simple windows in even rows with calm dusty blue glass and cream white frames. Simple wide rounded doors in different calm colours: dark green, dusty blue, warm brown. All colours soft and calm, not bright. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no signs, no letters, no flags, no lamps, no people, no plants, no ground, no street, no shadow, no text.
```

### 19. Fatet med wienerbröden

```prompt
Use the first reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. The second reference shows the danish pastry to draw: golden brown, square with rounded corners, the four corners folded in towards a round shiny spoonful of red jam. Draw one single object for a toddler picture book, completely inside the picture, seen from the front and a little from above, like something on a shop counter: one wide, low, simple cream white oval plate with a thin rim, and three of these plump golden danish pastries LYING FLAT on the plate, two side by side at the bottom and one resting on top of them in the middle, each clearly lying down and seen in soft perspective, with the red jam on top, soft puffy golden sides, a few soft flaky lines and a small soft shadow where they touch the plate and each other. They look fresh, soft and delicious. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no icing, no crumbs, no napkin, no table, no shadow on the background, no text.
```

### 20. Kafékvinnan

```prompt
Use the reference for the drawing style and for the kind of person: the same soft wax crayon drawing, the same simple round head on a short neck, the same small dark oval eyes with one white dot, small eyelashes, small nose, soft round pink cheeks and small calm closed smile. But draw a DIFFERENT, new person: a friendly woman who works in a small bakery. She has warm honey blond hair in a round bun on top of her head with a soft short fringe, a soft sage green long sleeved sweater, and a simple cream white bakery apron with two wide shoulder straps and no pocket. No coat, no stethoscope. Cut-out puppet parts sheet with exactly 2 separate parts on a plain flat light blue background, wide empty space between them, not touching: 1) left, large: the woman seen straight from the front from the waist up, cut off straight at the waist, looking straight at us, head, neck, sweater body, apron and her right arm on the left side of the picture hanging straight down close along the body, but with NO arm at all on the right side of the picture: there the shoulder is just smooth and rounded. 2) right: her other arm alone, one single straight simple arm pointing straight up, in the same green sweater sleeve, with a simple open mitten shaped hand at the top, palm towards us, thumb pointing towards the head on the left, the sleeve a little longer than needed at the bottom with a round end. Large simple shapes, few details, soft calm colours. No white sticker border, no dark outlines, no letters, no logo, no name tag, no text, no shadow on the background.
```

### 21. Bageriet med större fönster

```prompt
Redraw exactly the same little brick bakery shop as in the reference: same soft wax crayon and oil pastel drawing without outlines, same colours, same pale mint green copper roof with chimney, same warm red brown brick wall with a few single big bricks, same yellow and cream striped awning, same round-topped dark green door, plain white background, seen exactly straight from the front, one single building, completely inside the picture. Change only this: the shop window is much BIGGER and TALLER, so that a grown-up could stand behind it: it fills most of the wall to the left of the door, from just under the roof almost down to the ground, with a cream white frame. The striped awning is shorter in height and sits high up, right under the roof edge, and covers only the very top of the window. Inside the window there is one empty flat warm sand yellow wall, and low down one simple wide wooden counter along the whole window. The window is completely EMPTY: no people, no food, no plates, no shelves. The roof is a little lower than in the reference. No signs, no letters, no text, no plants, no ground, no shadow.
```

`kritans-resa-kopenhamn-kanalbat/scene-01`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Draw a different boat: exactly one single small friendly old wooden motor boat for layering in a toddler picture book, completely inside the picture, seen exactly straight from the side, with the front pointing right and a level flat underside. A short, round, chubby wooden hull painted warm sunny yellow with one cream white stripe along the top edge and two or three long soft plank lines. A small, chubby wooden wheelhouse in warm honey wood standing in the middle of the boat, with two big simple rounded windows with calm dusty blue glass and a gently rounded roof in soft rust red. One very short chubby chimney pipe in dark green behind the wheelhouse. The boat is clearly wider than it is tall. NO mast, no sail, no boom. The boat is empty. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no flags, no ropes, no oars, no fenders, no water, no waves, no smoke, no shadow, no animals, no people, no faces, no text, no numbers. Plain light pink background, nothing else in the picture.
```

### 23–25. Fikapausens saker, omritade 28/12

`kritans-resa-kopenhamn-fika2/scene-01`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Draw one single object, very large, centered and completely inside the picture, for a toddler picture book: one classic Danish pastry (spandauer), seen from slightly above and in front. A plump, soft, square golden brown pastry with rounded corners, its four corners folded in toward the middle so that four clear, big, pointed flaps with visible flaky layered edges meet around one big round pool of shiny bright red strawberry jam in the middle. Three thick, simple, bright white icing stripes run zigzag across the pastry on both sides of the jam. One small soft white highlight on the jam. Large simple shapes, few details. NO outlines, no dark contour lines, no white rim, no plate, no ground, no shadow, no face, no text. Plain flat light blue background.
```

`kritans-resa-kopenhamn-fika2/scene-02`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Draw one single object, very large, centered and completely inside the picture, for a toddler picture book: one big oxeye daisy (marguerite), the flower seen exactly straight from the front. One big, round, warm yellow center with a slightly darker lower edge, and exactly twelve long, clearly separated, rounded cream white petals around it like the rays of a sun, each petal a distinct long oval with a narrow gap of background visible between it and the next petal, and one soft light grey shade line along the middle of every petal. One straight, thick, green stem, and low on the stem two big simple green leaves with soft toothed edges, one to the left and one to the right, each with one lighter vein along the middle. Large simple shapes, few details. NO outlines, no dark contour lines, no white rim, no pot, no grass, no ground, no shadow, no face, no text. Plain flat light blue background.
```

`kritans-resa-kopenhamn-fika2/scene-03`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light blue background. Draw a sheet with exactly two separate things for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture. 1) left: the building of one old Danish smock windmill WITHOUT any sails, seen exactly straight from the front: a low, wide, round base of warm red brick with one dark green rounded door in the middle, above it a simple wooden gallery balcony with a white railing all the way around, above that a tall tapering eight-sided tower covered in dark warm brown wooden shingles with two small white-framed windows above each other, and on top a rounded cap like an upturned boat in soft green copper. There are no sails, no blades and no cross on this building, only one small round wooden hub in the middle of the cap. 2) right: only the four sails of the same windmill, alone, seen exactly straight from the front, as one big symmetrical X-shaped cross: four long, equal, straight cream white wooden sails at right angles to each other, each a long narrow rectangle with a simple lattice of a few wide squares, joined in the middle by one round brown wooden hub. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no flags, no animals, no people, no faces, no text.
```
