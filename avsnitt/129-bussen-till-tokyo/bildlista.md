# Bildlista – Avsnitt 129 Bussen till Tokyo

Listan visar vad manuset kräver, och vad som är valt. Prompterna står längre ner, djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Lagren ska vara utan konturer, i stora släta former med svagt kritkorn. Ingen text och inga tecken i någon bild.

| # | Typ | Vad | Val |
|---|---|---|---|
| 1 | Djur, förlaga och dockark | karpen i profil åt vänster, orange och vit: kropp, stjärtfena, munnen stängd och gapande | ✅ förlaga a, ark v1 (`dockor/karp/`). Skäggtömmarna är bortplockade, de såg ut som tänder. Munnen ritas i kod |
| 2 | Djur, två bilder | två karpar till, uppifrån snett: en röd och vit, en gul med svarta fläckar | ✅ `tva-v1`, sedda uppifrån (`lager/karp-vit.png`, `karp-gul.png`) |
| 3 | Djur, förlaga och dockark | glasögonfågeln i profil åt vänster och bakifrån: kropp, huvud, stjärt, ett ben. Olivgrön med ljus buk. Ringen runt ögat ritas i kod | ✅ förlaga a, ark v1, rygg v1 (`dockor/fagel/`, `lager/fagel-rygg.png`) |
| 4 | Fikapausen | den lilla karpen som simmar | ✅ karpdockan ur 1 i liten storlek (`karpliten`), ingen egen bild |
| 5 | Bakgrund | ljus vårhimmel, låg trädrand, grå gata. Speglas skarvfritt | ✅ v1 (`lager/tokyo.jpg`) |
| 6 | Lager | låga hus i mörkt trä, runda klippta buskar, stenmuren, gatlyktan | ✅ husraden v1 (utan skorstenar och spjälstaket), buskarna, muren och lyktan v2 |
| 7 | Lager | dammen med näckrosblad, den röda bron, tallen klippt i tussar | ✅ v1 |
| 8 | Lager | ett fönster med ett fat med en risboll | ✅ v1. Fatet med risbollen står i `lager/rishus.png`, husradens mittersta hus med dörren utbytt mot fönstret |
| 9 | Tåget | det vita tåget med lång nos och blå rand, nosen för sig och två vagnar. Banvallen, perrongen med tak | ✅ tåget v2 (vit dörr, bälgar mellan vagnarna), perrongen med tak v2. Banvallen ritas i kod |
| 10 | Lager | muren med den ensamma grenen med några rosa blommor | ✅ grenen v2 (lång fri bit där fågeln hoppar). Den kommer fram bakom ett hus, så att den avsågade änden inte syns |
| 11 | Körsbärsträden | ett rosa träd i två storlekar, grenen i närbild, ett blomblad i tre vinklar, den rosa marken | ✅ träden: andra omgången v2, första omgången var blanka ballonger. Kvisten ur första arket, blombladen och marken ur det andra |
| 12 | Slutet och introt | en röd papperslykta, slät, och raden av lyktor. Också ikonen | ✅ v1, en rund och en smal lykta. Raden sätts ihop i kod |
| 13 | Fikapausen | risbollen, tallen, bron | ✅ v2. Kritans detaljstreck: `lager/detaljstreck.json` |
| 14 | Kod | bubblorna, fågelns ögonring, tågets fart, blomregnet, vinden i grenarna | |
| 15 | Nallen | tittar, ler och vinkar. Seriens klipp, inget nytt | |
| 17 | Kiosken (28/12) | en låg träkiosk med blågrått tak och tom lucka. Kafémannen är 130:s | se `lager/original/14-kiosk.jpeg` |
| 18 | Höghusen (28/12) | en obruten rad ljusa höghus långt bort, utan text | se `lager/original/15-langhus.jpeg` |
| 19 | Fikapausen (28/12) | solfjädern i stället för tallen, risbollen på fat och en bro med fler delar | se `lager/original/16-fika.jpeg`, `17-bro.jpeg` |
| 16 | Miniatyr | karpen stor, rosa grenar upptill | ☐ |

## Prompterna

**Modell: alltid `Nano Banana 2.1`, utskriven i varje jobb** (Sanna 27/12: *"sluta använda 3 du måste använda modell 2.1"*). Verktyget tar annars den nyaste, som är 3. Jobben ligger färdiga med modell, format och referensbild i [`lager/prompter.json`](lager/prompter.json).

### Karpen, förlaga

`kritans-resa-tokyo-djur/scene-01`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book garden carp, an ornamental pond fish, seen exactly from the side, facing left, swimming level. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One long, plump, smooth, rounded body in creamy white with three big, simple, soft, clear orange patches: one over the top of the head, one on the middle of the back and one near the tail. A big round soft head end with a short blunt rounded snout, a small closed soft pale peach mouth at the front, and two very short soft barbels at the mouth. One low, long, softly rounded fin on the back, one small rounded fin on the side behind the head, one small rounded fin under the belly, and one big, soft, rounded, two-lobed tail fin, all fins in light orange with only three or four broad soft lines. The face is blank: no eyes, no smile, no cheeks. No single scales. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No water, no bubbles. Plain light blue background, nothing else in the picture.
```

### De två andra karparna, uppifrån

`kritans-resa-tokyo-djur/scene-02`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a sheet with exactly two separate animals, one above the other, well apart, not touching: two cute, chubby garden carps, ornamental pond fish, seen from above as when you look down at them in a pond, both swimming to the left, each one single sticker with one thin white rim. Each has a long, smooth, plump, gently curved torpedo body with a broad round head to the left, two small rounded side fins spread out behind the head, one on each side, and one soft rounded tail fin to the right. Top carp: creamy white with four big simple clear red patches. Bottom carp: warm golden yellow with five big simple round black brown spots. No single scales. No eyes, no mouths, no faces. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No water, no bubbles, no shadow. Plain light blue background, no text, nothing else in the picture.
```

### Glasögonfågeln, förlaga

`kritans-resa-tokyo-djur/scene-03`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, tiny, chubby, friendly toddler picture book garden bird, a small olive green songbird called a white-eye, seen exactly from the side, facing left, standing calmly on two short thin legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One small, plump, almost ball-shaped body in soft olive green on the back with a pale cream belly, one simple small rounded wing in slightly darker olive green, and one short straight rounded tail in darker olive green. A big round head in the same soft olive green sitting close to the body with almost no neck, a soft warm yellow throat, and a short, slim, softly pointed, slightly curved dark grey beak. Two short, thin, simple dark grey legs with simple rounded toes. The face is blank: no eyes, no ring around the eye, no mouth line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. No branch, no ground. Plain light pink background, nothing else in the picture.
```

### Körsbärsträden

`kritans-resa-tokyo-lager/scene-01`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light green background. Draw a sheet with exactly two separate trees for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture, both standing straight up with flat bottoms, seen straight from the side. 1) left, very large: one big friendly blossoming cherry tree with a short, sturdy, softly curved dark warm brown trunk that divides into three thick simple branches, and one very wide, low, soft, cloud-like crown made of five or six big smooth rounded puffs in soft light pink with two or three close pink tones, the crown much wider than the trunk is tall, a few glimpses of brown branch between the puffs. 2) right, smaller: one younger cherry tree with a slim, straight, dark warm brown trunk and one round, soft crown of three big smooth puffs in the same soft light pink. The crowns are smooth soft masses of colour, no single flowers and no single leaves. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no falling petals, no ground, no grass, no shadow, no animals, no people, no faces, no text.
```

### Grenen i närbild, kronbladen och den rosa marken

`kritans-resa-tokyo-lager/scene-02`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light green background. Draw a sheet with exactly five separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture. Upper half, very large, filling almost the whole width: 1) one single long, gently curved dark warm brown cherry branch that comes in from the right and points left, with two short side twigs, full of about fourteen big, simple, round, open cherry blossoms, each with five wide rounded soft light pink petals and one small darker pink centre, in three loose clusters, and four round closed pink buds. Lower half, in one row: 2) one single loose cherry blossom petal seen flat from the front, large, a wide soft rounded heart-like drop shape in soft light pink, a little darker pink at the pointed end. 3) the same single petal seen half from the side, narrower and slightly cupped like a small boat. 4) the same single petal seen almost edge-on, a slim curved sliver. 5) one long, very low, flat carpet of fallen pink petals lying on the ground, seen from the side, about six times as wide as it is tall, soft uneven rounded edge, light pink with a few big simple petal shapes in a slightly darker pink. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no leaves, no shadow, no animals, no faces, no text.
```

### Bakgrunden

`kritans-resa-tokyo-lager/scene-03`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain. Draw only an empty background plate for a toddler picture book, seen straight from the side: a calm, wide, open street on a clear, mild spring morning. The upper two thirds is sky: a smooth soft gradient from clear light spring blue at the top to pale warm creamy white near the horizon, with nothing in it, no clouds, no sun, no birds. Low on the horizon one long, very low, soft, even strip of far-away rounded clipped treetops in fresh soft green, only a thin band. The lowest third is one open, calm, flat street in warm light grey: first a wide pale pavement, then one long straight soft slightly darker kerb line, then the smooth grey street in almost one single tone. The horizon and the kerb are perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No houses, no mountains, no towers, no cars, no lamps, no signs, no pink. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### Husraden

`kritans-resa-tokyo-lager/scene-04`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light green background. Draw one single wide object for layering in a toddler picture book: one long row of five old, small, low wooden town houses standing close together, seen exactly straight from the front, all completely inside the picture. Each house has only one or two low floors, walls of dark warm brown wooden boards drawn as a few broad calm vertical planes, each house in a slightly different brown, and a wide, low, gently sloping roof in soft dark blue grey that sticks out over the wall with softly rounded edges. Few, big, simple windows: wide sliding windows with a calm grid of only four or six warm cream white paper panes. Wide sliding doors in lighter honey brown wood with a few broad vertical slats. Low wooden fence boards between two of the houses. The whole row stands on one perfectly straight ground line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no signs, no banners, no curtains with pictures, no lanterns, no lamps, no temple, no curved ornamental roofs, no plants, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### Buskarna, gatlyktan och stenmuren

`kritans-resa-tokyo-lager/scene-05`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly four separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all with flat bottoms, seen straight from the side. 1) one round clipped bush, a smooth low half ball in deep soft green. 2) one group of three round clipped bushes growing together, one big and two smaller smooth half balls in two close deep soft greens. 3) one tall simple street lamp: one slim straight dark grey post with a small foot and one simple round milky warm yellow globe on top. 4) one long low garden wall seen straight from the front, about five times as wide as it is tall, built of big, soft, rounded grey stones in three close warm grey tones, with a straight flat slightly darker grey stone slab along the whole top. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no flowers, no ground, no grass, no shadow, no animals, no faces, no text.
```

### Bron, tallen, näckrosbladen och stenarna

`kritans-resa-tokyo-lager/scene-06`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly five separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture. 1) top left, large: one simple arched garden footbridge seen exactly straight from the side, one smooth high round arch in clear warm red with a thin darker red walking deck and a simple red railing of one curved hand rail and seven short straight posts, open and empty underneath so that the white background shows. 2) top right, large: one old garden pine tree seen straight from the side, with one thick warm brown trunk that leans and bends in a soft S-curve, and four separate wide, flat-bottomed, smooth, rounded green tufts like green cushions at different heights on short branches, clipped and simple, no needles drawn. 3) bottom left: one big round water lily leaf lying flat on water, seen at a low angle as a wide flat oval with one small notch, fresh green. 4) bottom middle: a group of three such flat oval water lily leaves of different sizes overlapping a little. 5) bottom right: a low row of four smooth rounded grey stones for a pond edge, flat at the bottom. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no flowers, no water, no ground, no shadow, no animals, no people, no faces, no text.
```

### Tåget

`kritans-resa-tokyo-lager/scene-07`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light green background. Draw a sheet with exactly two separate railway carriages of one friendly modern fast train for a toddler picture book, one above the other, well apart, not touching, both completely inside the picture, both seen exactly straight from the side, both exactly the same height, with perfectly level straight roof and floor lines. Top: the front carriage, pointing to the left: clean warm white, with a very long, low, smooth, pointed rounded nose at the left end that slopes gently up to the roof like a duck bill, one dark blue grey slanted front window high up on the slope, six small rounded square dark blue grey windows in one even row, and one broad straight clear blue stripe along the whole side under the windows that gets thinner and follows the nose to its tip. The right end is cut straight and vertical. A low dark grey skirt along the bottom. Bottom: the middle carriage: the same clean warm white body as one long rectangle with softly rounded ends cut straight and vertical, nine small rounded square dark blue grey windows in one even row, one simple door, the same broad straight blue stripe at exactly the same height and the same low dark grey skirt. The windows are empty. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no headlights that look like eyes, no logos, no numbers, no letters, no rails, no ground, no shadow, no people, no faces, no text.
```

### Perrongen

`kritans-resa-tokyo-lager/scene-08`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw a sheet with exactly three separate things for layering in a toddler picture book, one above the other, well apart, not touching, all completely inside the picture, all seen exactly straight from the side. Top: one long railway platform roof, a wide, flat, gently curved canopy in soft blue grey, about six times as wide as it is tall, with a cream edge along the bottom, standing on four slim straight dark blue grey posts that go straight down to the same level. Under the roof and between the posts it is completely open and empty so that the pink background shows. Middle: one long, low, straight railway platform, about ten times as wide as it is tall, a light warm grey slab with one straight soft yellow line near the top edge. Bottom: one long, straight railway embankment, about eight times as wide as it is tall, a calm wall of large pale grey rounded stone blocks with a thick strip of short green grass on the top and one thin straight dark grey rail along the very top. Everything perfectly level. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no signs, no clock, no benches, no train, no shadow, no people, no faces, no text.
```

### Fönstret och fatet med risbollen

`kritans-resa-tokyo-lager/scene-09`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light green background. Draw a sheet with exactly two separate things for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture, both seen exactly straight from the front. Left, very large: one wide open window in a dark warm brown wooden frame, wider than it is high, with one wooden sliding shutter with a calm grid of six cream white paper panes pushed to the right side, a calm plain warm dark honey brown room behind the opening with nothing in it, and a thick, deep, straight lighter wooden window sill along the whole bottom. The window is completely empty. Right: one low, wide, simple blue plate seen straight from the side with one single big white rice ball standing on it: a chubby rounded triangle of soft white rice with very softly bumpy edges and one straight wide dark green, almost black strip of seaweed at the middle of the bottom edge. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no curtains, no wall, no chopsticks, no shadow, no animals, no faces, no text.
```

### Den ensamma grenen

`kritans-resa-tokyo-lager/scene-10`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light green background. Draw one single object for layering in a toddler picture book, very large, completely inside the picture: one single long, simple, almost bare cherry branch in dark warm brown, seen straight from the side. It comes in thick from the right edge side, runs almost level to the left in one gentle curve and ends in a thin tip, with three short simple side twigs pointing upwards. On the branch sit only six big, simple, open cherry blossoms, each with five wide rounded soft light pink petals and one small darker pink centre: two near the left tip, one hanging a little below the branch at the left, two in the middle on the twigs, one to the right, and three small round closed pink buds. The upper side of the thick middle part of the branch is free and clear, with room for a small bird to stand. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no leaves, no bird, no ground, no shadow, no animals, no faces, no text.
```

### De röda lyktorna

`kritans-resa-tokyo-lager/scene-11`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly two separate paper lanterns for a toddler picture book, side by side, well apart, not touching, both completely inside the picture, both seen exactly straight from the front, both hanging straight down. Left, very large: one round, plump, slightly wide paper lantern in clear warm red, with only six broad soft horizontal bands in two close red tones that show that it is made of folded paper, a warm softly glowing lighter orange red middle, one short flat black brown ring at the top with a small simple loop, one short flat black brown ring at the bottom, and one short simple red tassel. Right, smaller: one taller, oval lantern in the same red paper with the same bands, rings and tassel. The paper is completely plain. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no signs, no letters, no characters, no patterns, no rope, no shadow, no faces, no text.
```

### Fikapausens tre saker

`kritans-resa-tokyo-lager/scene-12`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light blue background. Draw a sheet with exactly three separate things for a toddler picture book, in one row, well apart, not touching, all completely inside the picture, all with flat bottoms, seen straight from the side. 1) one plump white rice ball standing up: a chubby triangle with very round corners, soft warm white with only a few big soft rice bumps in very pale cream, and one wide straight dark green, almost black strip of seaweed at the middle of the bottom edge. 2) one small crooked garden pine tree: one thick warm brown trunk that bends in one clear soft S-curve, and exactly three separate smooth round green tufts like balls, one at the top, one to the left lower down and one to the right in the middle, each at the end of a short brown branch. 3) one simple arched garden footbridge: one smooth high round arch in clear warm red with a simple red railing of one curved hand rail and five short straight posts, open and empty underneath so that the blue background shows. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no plate, no water, no ground, no shadow, no animals, no faces, no text.
```

### Projekt `kritans-resa-tokyo-dockor` (köas när förlagorna är valda, den valda förlagan är referens)

**01 karpens delar (referens: vald karp ur `kritans-resa-tokyo-djur` 01)**

```prompt
Character parts sheet for the same cartoon carp puppet as the reference, exactly the same crayon style, colors and proportions, everything seen exactly from the side, facing left. Each part is a separate flat sticker with one thin white sticker rim only around its own outer edge, on a plain light blue background, all parts spaced well apart and not touching, all completely inside the picture. Exactly three parts. 1) very large, in the middle: the whole body with the head and the long low back fin in one single piece, creamy white with the same three soft orange patches, a round blunt snout to the left, two very short soft barbels, and a smooth rounded back end to the right without any tail fin. No side fin on the body. 2) the big soft two-lobed tail fin in light orange, with a long rounded root to the left. 3) one small rounded side fin in light orange, with a rounded root to the left. The face is completely blank: no eyes, no mouth, no smile, no cheeks. No single scales. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No text, no numbers, no other objects.
```

**02 glasögonfågelns delar (referens: vald fågel ur 03)**

```prompt
Character parts sheet for the same tiny olive green cartoon bird puppet as the reference, exactly the same crayon style, colors and proportions, everything seen exactly from the side, facing left. Each part is a separate flat sticker with one thin white sticker rim only around its own outer edge, on a plain light pink background, all parts spaced well apart and not touching, all completely inside the picture. Exactly five parts. 1) the plump almost ball-shaped body alone, olive green back and pale cream belly, smooth and complete all the way round, without head, wing, tail and legs. 2) the big round head alone with the soft warm yellow throat and the short slim slightly curved dark grey beak, smooth and complete at the neck. 3) the small rounded wing alone. 4) the short straight tail alone with a long rounded root. 5) one single short thin dark grey leg with simple rounded toes. The face is completely blank: no eyes, no ring around the eye, no mouth line, no cheeks. No single feathers. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No text, no numbers, no other objects.
```

**03 glasögonfågeln bakifrån (referens: vald fågel ur 03)**

```prompt
Use the reference for exactly the same bird, the same crayon style, colors and proportions. Draw only one picture: the same tiny plump olive green bird sitting calmly, seen exactly straight from behind, as one single sticker with one thin white rim only around the outside of the whole bird and no white lines inside it. We see the round olive green back of the head, the round olive green back, the two small folded wings as two simple rounded shapes in slightly darker olive green, the short straight tail hanging straight down in the middle, and two very short dark grey legs. No beak and no face can be seen. No branch, no ground, no shadow. Plain light pink background. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No text, no numbers, no other objects.
```
