# Bildlista – Avsnitt 135 Bussen till Rom

Listan visar vad manuset kräver. Prompterna står längst ner och skrivs av [`lager/prompter.py`](lager/prompter.py). Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Lagren är utan konturer, i stora släta former med svagt kritkorn.

**Varje jobb i Google Flow får `model: "Nano Banana 2.1"` och `max_credits: 0`**, högst två jobb i kön åt gången.

**Ingen vit kant inne i djuren** (Sanna 27/12): varje del klipps utan vit kant, och delarnas vita siluetter ritas längst bak bakom hela djuret. Provbild per docka i vila och i ytterlägena.

**Budget:** högst ca 90 MB avkodat (bredd × höjd × 4), varje bild med ett eget mått.

| # | Typ | Vad | Val |
|---|---|---|---|
| 1 | Djur, förlaga och dockark | svalan i profil åt vänster: kropp, huvud, kluven stjärt, hopfälld vinge, och två utfällda vingar (den närmre och den bortre) till flykten | ✅ förlaga a, ark v1 (`dockor/svala/`) |
| 2 | Djur, förlaga och dockark | hägern i profil åt vänster: kropp, vinge, huvud med S-böjd hals, samma huvud med utsträckt hals till hugget, ett ben | ✅ förlaga b, ark v1 (`dockor/hager/`). Rak hals till hugget |
| 3 | Bakgrund | klarblå himmel, ett lågt band av avlägsna träd, ljus stengata. Speglas skarvfritt. Stopp 4 och slutet får kvällsljus i koden | ✅ v1, torget jämnat i klippningen (`lager/rom.jpg`) |
| 4 | Lager | tre hus i ockra, terrakottarosa och persika. I mittenhusets fönster står glassen i en bägare på ett fat | ✅ v1 (`hus-1`, `vagg-glass`, `hus-3`, och `hoga-vagg` hopsatt av dem) |
| 5 | Lager | väggen med det utskjutande tegeltaket till stopp 1, och boet av lera för sig | ✅ v1 |
| 6 | Lager | två höga träd med platt krona, cypress, apelsinträd, kruka med buske | ✅ v1 |
| 7 | Lager | fontänen utan vatten, den låga ockramuren | ✅ v1 |
| 8 | Lager | stenbron med tre valv, den hängande grenen, vassen, fisken | ✅ v1 |
| 9 | Lager | Colosseum framifrån. Samma bild till fönstret, utsidan och ikonen i introt | ✅ v1, de översta valven öppna |
| 10 | Fikapausen | glassen i bägaren på fatet, apelsinen på sin kvist, taket med väggbiten och boet | ✅ v1 |
| 10b | Lager (28/12) | husraden i två delar (`husrad`, `husrad-b`), siluetten med kupolen (`siluett`), glasskiosken (`kiosk`), ny bro med hela torn i ändarna (`bron`), `hoga-vagg` ur husraden | ✅ `lager/original/9–12` |
| 10c | Fikapausen (28/12) | skotern och pelaren i stället för apelsinen och taket | ✅ `lager/original/13–14` |
| 11 | Kod | fontänens strålar, regnbågen, floden, ringarna runt benen, lerklumpen, droppen från glassen, kvällsljuset, fågelflocken (ett fyrtiotal små siluetter) | |
| 12 | Nallen | tittar, ler och vinkar (`arm`). Seriens klipp, inget nytt | |
| 13 | Karta | introts världskarta: vägen till Italien | ☐ |
| 14 | Miniatyr | hägern stor i floden | ☐ |

## Prompterna

### svala

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, small, chubby, friendly toddler picture book swallow, a house martin, seen exactly from the side, facing left, sitting calmly. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, soft, rounded, drop-shaped body, deep warm blue along the back and clean creamy white on the whole breast and belly. One rather big round head in profile in the same deep blue on the top and creamy white on the throat, with a very short, small, wide, soft rounded dark beak, close to the body with no neck. One long, narrow, pointed, folded wing in darker blue lying along the side of the body, its tip reaching the tail. One clear, long tail in dark blue at the back, split into exactly two long soft points like a V, both points easy to see. Two tiny short creamy white legs with small simple feet. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. Plain light pink background, nothing else in the picture.
```

### hager

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, tall, friendly toddler picture book grey heron, seen exactly from the side, facing left, standing calmly on two long legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, soft, egg-shaped body in calm light blue grey with one big, simple, rounded folded wing in a slightly darker blue grey. One long, soft neck in very pale grey, curved like a gentle letter S, with one simple row of three soft dark dashes down the front. One small rounded pale head in profile with one broad black stripe from above the eye to the back of the head, ending in one soft black plume that hangs down behind. One long, straight, pointed but softly rounded beak in warm orange yellow, pointing left. A short simple grey tail. Two very long, thin, straight legs in warm yellow brown, each with one small knee and a simple foot with three long soft toes; the far leg is a little darker and behind. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. Plain light pink background, nothing else in the picture.
```

### bakgrund

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain, completely matte. Draw only an empty background plate for a toddler picture book, seen straight from the side: a calm, wide, open town square on a clear, bright, sunny morning in the south. The upper two thirds is sky: a smooth soft gradient from clear warm blue at the top to very pale creamy white near the horizon, with nothing in it, no clouds, no sun, no birds. Under it one long, low, soft, hazy band of far away rounded tree tops in pale muted olive green, all almost exactly the same height. The lowest third is one open, flat, smooth, paved square of warm light sandy stone in almost one single tone, with only a few very faint, broad, soft, level stripes. The horizon is perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No houses, no towers, no ruins, no mountains, no water, no road, no single trees, no stones. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### hus

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light blue background. Draw a sheet with exactly three separate old town houses for layering in a toddler picture book, side by side, well apart, not touching, all completely inside the picture, all standing on the same straight ground line, all seen exactly straight from the front. Smooth plaster walls in warm southern colours and low, wide, gently sloping roofs of soft terracotta tiles that stick out a little over the walls. 1) left: a tall narrow house with three floors in warm ochre yellow, simple tall windows with soft grey green shutters and one round-arched wooden door. 2) middle, the widest: a lower house with two floors in soft terracotta pink, on the ground floor one single very big open window with a thick pale stone window sill and grey green shutters folded out at the sides, a calm plain dark warm brown room behind, and on the window sill, in front, one white plate with one simple clear blue cup with three big round scoops of ice cream in pink, cream and pale green, large and easy to see. 3) right: a house with three floors in pale peach with grey green shutters and one round-arched door. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no chimneys, no signs, no shops, no lamps, no flags, no laundry, no plants, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### takvagg

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light blue background. Draw a sheet with exactly two separate things for layering in a toddler picture book, well apart, not touching, both completely inside the picture. 1) the upper part of one big old house wall seen exactly straight from the front, very large and wide, filling most of the picture: at the top one long, low, gently sloping roof of big, simple, rounded terracotta tiles in three calm rows, sticking out clearly over the wall like a wide brim, with one row of a few simple thick dark wooden beam ends right under the edge of the roof, and under it one big, calm, completely smooth wall in warm ochre yellow with one single tall window with soft grey green shutters far to the left and one more far to the right, and a wide empty plain wall between them. The bottom and the sides of the wall are cut off perfectly straight. 2) bottom right corner, small: one single swallow nest made of mud, a simple, plump, rounded half bowl of small soft brown lumps of clay, open at the top, flat at the back, seen from the front, empty. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no door, no lamps, no signs, no plants, no eggs, no birds, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### trad

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw a sheet with exactly five separate things for layering in a toddler picture book, side by side, well apart, not touching, all completely inside the picture, all with flat bottoms on the same ground line, seen straight from the side. 1) a very tall umbrella pine tree with one long, straight, bare, warm brown trunk that splits into a few simple branches at the top, and one very wide, flat, low crown like an open umbrella in three close deep green tones. 2) another umbrella pine, a little lower, with a wider and flatter crown. 3) one tall, narrow, smooth cypress tree in dark green. 4) one small round orange tree with a short brown trunk and one big round leafy green crown with eleven big, simple, round, clear orange oranges. 5) one simple big terracotta pot with a low rounded green bush. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no flowers, no grass, no nests, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### fontan

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw a sheet with exactly two separate things for layering in a toddler picture book, one above the other, well apart, not touching, both completely inside the picture, both with perfectly flat straight bottoms, seen exactly straight from the front. Top, very large: one big, round, simple old stone fountain without any water: one very wide, low, round basin at the bottom with a thick rounded rim, in the middle one short sturdy round column, on it one smaller round bowl, on it one more short column with one small round bowl, and at the very top one simple round stone ball. Pale warm cream grey stone in three close tones, completely symmetrical. Bottom: one long, low, plain garden wall, about seven times as wide as it is tall, smooth plaster in warm ochre yellow with one simple thick flat cap of pale stone along the whole top. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no water, no splashes, no statues, no figures, no fish, no coins, no plants, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### flod

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw a sheet with exactly four separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, seen straight from the side. 1) top left, very large and wide: one long, low, old stone bridge, about four times as wide as it is tall, with exactly three big, simple, round arches that are open so that the background shows through, thick rounded pillars with flat straight bottoms, and one simple low flat wall along the top, in warm pale beige stone in three close tones. 2) right side, very large, hanging down from the top: one big, wide, soft hanging tree branch of a plane tree with dense, simple, broad leaves in three close fresh green tones, thick and completely closed at the top, ending at the bottom in several soft rounded hanging bunches of leaves at different heights. 3) bottom left: one tuft of river reeds with about nine long, broad, softly bent green blades and a flat bottom. 4) bottom middle, small: one very simple, small, plump silver blue fish seen from the side, facing left, with one simple tail fin, no eye, no mouth. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no water, no trunk, no flowers, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### colosseum

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light blue background. Draw one single object for layering in a toddler picture book, very large, completely inside the picture: the ancient Colosseum in Rome, seen exactly straight from the front from outside, as one enormous, wide, round stone building, about twice as wide as it is tall, with gently curved horizontal rows like a big round drum. Three rows of big, simple, tall round arches, about thirteen arches in each row, narrower towards the left and right sides because the building is round, dark warm brown shade inside each arch, and above them one plain high wall row with a few small square windows. The top edge is level on the left two thirds and steps down in two big, soft, simple steps on the right, where the outer wall ends and one lower inner wall with two rows of arches goes on. Warm pale sandy cream stone in three close tones. A perfectly flat straight bottom. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no flags, no rubble, no scaffolding, no trees, no birds, no grass, no road, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### fika

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light blue background. Draw a sheet with exactly three separate things for a toddler picture book, side by side, well apart, not touching, all large and completely inside the picture. 1) left: one simple round clear blue cup with exactly three very big, round, soft scoops of ice cream in it, one pink, one creamy white and one pale green, two scoops side by side and one on top, standing in the middle of one simple flat white plate seen from the side. 2) middle: one single big, round, clear orange orange hanging from one short, simple, brown twig, with two big simple green leaves at the top, seen straight from the side. 3) right: one piece of an old house seen straight from the front: one low, wide, simple gently sloping roof with three rows of big rounded terracotta tiles, sticking out clearly on both sides over a short piece of smooth warm ochre yellow wall with a flat straight bottom, and right under the edge of the roof, in the middle of the wall, one simple plump half bowl swallow nest of brown mud, empty. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no spoon, no wafer, no cherry, no window, no birds, no eggs, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```
