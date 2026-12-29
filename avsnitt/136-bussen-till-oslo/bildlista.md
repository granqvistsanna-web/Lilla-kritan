# Bildlista – Avsnitt 136 Bussen till Oslo

Listan visar vad manuset kräver. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Lagren ska vara utan konturer, i stora släta former med svagt kritkorn. Snön är svagt blåvit, och ljusa saker står framför mörk gran, fjord eller himmel.

**Varje jobb i Google Flow får `model: "Nano Banana 2.1"` utskrivet** och `max_credits: 0`. Högst två jobb i kön åt gången.

**Ingen vit kant inne i djuren:** dockarken beställs med vit kant bara runt varje dels ytterkant, och delarna läggs i `sjalvkant` mot allt de kan ligga över.

| # | Typ | Vad | Val |
|---|---|---|---|
| 1 | Djur, förlaga och dockark | domherren i profil åt vänster: rund röd mage, svart hätta, blågrå vinge | ✅ förlagan v2, arket v2, dockan klippt 27/12, ljus ring runt ögat |
| 2 | Djur, förlaga och dockark | rådjuret i profil åt vänster: två stora öron, vit bak. Huvudet och halsen i en bit, så att nosen når marken | ✅ förlagan v1 (tydligast huvud), arket v2, dockan klippt 27/12 (benen färgade om till kroppens gråbruna) |
| 3 | Bakgrund | ljus vinterhimmel, låga skogsåsar, fjorden, slät snö. Speglas skarvfritt | ✅ v1, klippt 27/12 |
| 4 | Lager | trähusen: rött, senapsgult med våfflorna på ett blått fat i fönstret, vitt | ✅ v1, klippt 27/12 |
| 5 | Lager | granarna: en stor, en mindre, en låg, och en tät grupp | ✅ v1, klippt 27/12 |
| 6 | Lager | den snöiga grenen och granriset som domherren gömmer sig bakom | ✅ v1, klippt 27/12 |
| 7 | Skeppet | skrovet med drakhuvudet, det randiga seglet, klippan med snö. Masten ritas i koden | ✅ v2 (snällast drake, inga horn), klippt 27/12 |
| 8 | Lager | den höga drivan rådjuret gömmer sig bakom, den låga drivan, de gröna bladen under snön, busken, staketet | ✅ v2, klippt 27/12 |
| 9 | Hoppbacken | hela backen från sidan, utan lampor. Också ikonen i introt (`intro/bygg.py`: kapad fot, blåare snö, en gran) | ✅ v1, klippt 27/12 |
| 10 | Fikapausen | våfflan på sitt blå fat uppifrån, granen, fågelbordet, det lilla fatet med våfflor till slutet | ✅ våfflan och fatet v1, granen och fågelbordet v2, klippt 27/12 |
| 11 | Kod | snön som dråsar, gropen i snön, krusningarna, vinden i seglet, skymningen, de tolv lamporna och deras sken, ångan |  |
| 12 | Nallen | tittar, ler och vinkar. Seriens klipp, inget nytt |  |
| 13 | Karta | introts världskarta: Oslo till vänster om Stockholm | ✅ prickad i introt, ingen ny bild |
| 15 | Staden (28/12) | en rad trånga trähus, rådhuset med klocktorn, operan, en ljusblå spårvagn, en gatlykta | ✅ stad: husraden v2, saksarket v1, klippt 28/12 (`klipp.py husrad stad`) |
| 16 | Skogen (28/12) | snötäckta åsar och en granrad på snö, utan vatten. Ligger över fjorden från rådjuret till slutet | ✅ skog v2, klippt 28/12 (`klipp.py skogsrand`) |
| 17 | Hoppbacken, ny (28/12) | samma sorts backe, med bågformad pelare, ett snöberg bakom, gula fönster. Ersätter nr 9 | ✅ skog scene-02 v2, klippt 28/12 (`klipp.py backe`), ytan mätt till `BACKE_LINJE` |
| 18 | Haren på skidor (28/12) | tre lägen: hukar, flyger, jublar. Röd mössa, röda skidor, vit kant runt om | ✅ v2, klippt 28/12 (`klipp.py hare`) |
| 19 | Rådjurets kropp, ny (28/12) | hel, rund bringa, så att halsen kan ligga bakom kroppen | ✅ v2, i dockarket 28/12 (`dockor/bygg.py radjur`) |
| 20 | Våfflan i fikapausen, ny (28/12) | fem tydliga hjärtan med sylt i mitten. Byggd av hjärtat i arket till nr 10 | ✅ `klipp.py vaffla` |
| 21 | Tröjan i fikapausen (28/12) | blå stickad tröja med stjärnmönster rakt framifrån. Klipps i kropp och två ärmar, så att den kan sträcka på sig | ✅ v2, klippt 28/12 (`klipp.py troja`) |
| 22 | Skidorna i fikapausen (28/12) | ett par röda skidor i kors med bambustavar | ✅ v1, klippt 28/12 (`klipp.py skidor`) |
| 23 | Gula huset med tomt fönster (28/12) | nr 2 med rummet innanför ifyllt, plats för kafékvinnan (126) och fatet | ✅ `klipp.py vaffelhus`, ingen ny bild |
| 14 | Miniatyr | ett stort djur (rådjuret), nallen i bussfönstret | ☐ |

## Prompterna

Alla jobb: Google Flow, `Nano Banana 2.1`, `max_credits: 0`, två bilder var. Lagren skrivs av `lager/prompter.py`.

### kritans-resa-oslo-domherre

Referens: `avsnitt/128-bussen-till-berlin/dockor/sparv/original/forlaga.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book bullfinch, a male Eurasian bullfinch, a small round winter bird, seen exactly from the side, facing left, standing calmly on two short thin legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One very plump, almost ball-shaped body with a big clear warm coral red front and tummy and a soft blue grey back, the red filling most of the body. A round head in profile with a simple smooth black cap that comes down around the beak, the cheek below it in the same coral red, and a very short, thick, rounded black beak. One simple rounded wing in soft blue grey with one broad pale band and a black tip. A short, straight, simple black tail pointing right and a little down. Two short, simple, dark brown legs with three simple rounded toes. The face is blank: no eyes, no mouth line, no smile. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. Plain light blue background, nothing else in the picture.
```

### kritans-resa-oslo-radjur

Referens: `avsnitt/124-bussen-till-paris/dockor/katt/original/forlaga-b.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book young roe deer in its winter coat, without antlers, seen exactly from the side, facing left, standing calmly on all four legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One soft, rounded, compact body in warm grey brown, a little lighter along the belly, with one big, round, clear white patch on the rump at the far right and NO visible tail. A softly bent, rather thick neck going up to the left and a rounded head in profile in the same warm grey brown, with a short soft pale muzzle, a white chin and one soft rounded dark nose at the tip. Two big, tall, soft, leaf-shaped ears standing up on the back of the head, dark edged with a pale cream inside. Four slim but sturdy, simple, straight legs in warm brown with simple small dark hooves; the two far legs are a little darker and sit behind the body. The face is blank: no eyes, no mouth line, no smile, no cheeks, no eyelashes. No antlers, no spots. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light green background, nothing else in the picture.
```

### kritans-resa-oslo-bakgrund

Referens: `avsnitt/124-bussen-till-paris/lager/original/1-bakgrund.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain, completely matte. Draw only an empty background plate for a toddler picture book, seen straight from the side: a calm, wide, open winter landscape by a fjord on a clear, bright, still winter morning. The upper half is sky: a smooth soft gradient from clear medium light blue at the top to very pale warm peach near the horizon, with nothing in it, no clouds, no sun, no birds. At the horizon one long, low, softly wavy, even band of far away forest hills in calm muted blue green with a little pale snow on top, low all the way across. Under it, about one eighth of the picture, one long, perfectly level band of calm deep blue fjord water with only two or three very long, thin, soft, level lighter lines. The lowest third is one open, flat, smooth field of snow in very pale cool blue white in almost one single tone. The water line is perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No high mountains, no islands, no ice floes, no boats, no houses, no single trees, no stones, no tracks, no road, no fence. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### kritans-resa-oslo-trahus

Referens: `avsnitt/124-bussen-till-paris/lager/original/2-husrad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light green background. Draw a sheet with exactly three separate old Norwegian wooden houses for layering in a toddler picture book, side by side, well apart, not touching, all completely inside the picture, all standing on the same straight ground line, all seen exactly straight from the front. Each has smooth painted walls with only a few broad vertical wooden boards, white corner boards and white window frames, and one simple pitched roof covered with thick, soft, rounded, smooth snow in very pale cool blue white with one slightly darker pale blue tone low down. 1) left: a warm barn red house, two low floors, one white door and four simple windows with calm grey blue glass. 2) middle, the largest: a soft mustard yellow house with one low floor, one single very big open window in the middle of the wall with a deep white window sill, a calm plain dark warm brown room behind, and on the window sill, in front, one round clear blue plate standing with a stack of four thick round golden brown waffles made of heart shapes, large and easy to see. 3) right: a creamy white house, two low floors, one blue grey door and four simple windows. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no chimney smoke, no icicles, no lamps, no signs, no flags, no plants, no fence, no snow on the ground, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### kritans-resa-oslo-granar

Referens: `avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw a sheet with exactly four separate things for layering in a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture, all standing straight up with flat bottoms, seen straight from the side. 1) left, very large, almost as tall as the whole picture: one big friendly spruce tree with a short brown trunk and five wide, soft, rounded, hanging tiers of branches in deep calm green with two close tones, and thick, soft, rounded, smooth snow in very pale cool blue white with one slightly darker pale blue tone low down lying on the tips of each tier. 2) one smaller, slimmer spruce of the same kind with four tiers. 3) one small, round, low spruce with three tiers. 4) right, very wide: one single dense group of five such spruces of different heights standing close together like one connected piece of forest, deep green with the same snow on the tiers, closed and full all the way down to one straight flat bottom. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no Christmas decorations, no star, no lights, no cones, no snow on the ground, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### kritans-resa-oslo-gren

Referens: `avsnitt/129-bussen-till-tokyo/lager/original/2-kvist.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw a sheet with exactly two separate things for layering in a toddler picture book, one above the other, well apart, not touching, both completely inside the picture. Top, very large, filling almost the whole width: one single long, sturdy, simple, almost level branch of a bare tree in dark warm brown, seen straight from the side. It comes in thick at the right edge side and grows gently thinner to the left, with only three short simple side twigs that point upwards, and along almost the whole upper side lies thick, soft, rounded, smooth snow in very pale cool blue white with one slightly darker pale blue tone low down, in one long even soft layer. Bottom: one dense, wide, rounded bunch of spruce twigs in deep calm green, like a soft fan of about nine broad simple twigs that hang down a little, about one and a half times as wide as it is tall, with one big soft cap of the same snow on top. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no leaves, no berries, no cones, no nest, no birds, no trunk, no sky, no ground, no shadow, no animals, no people, no faces, no text.
```

### kritans-resa-oslo-skepp

Referens: `avsnitt/124-bussen-till-paris/lager/original/8-torn.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light green background. Draw a sheet with exactly three separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all seen exactly straight from the side. 1) left, very large: one long, low, elegant old wooden longship without sail and without mast, bow pointing left, a softly curved hull in warm honey brown made of only five broad planks, the bow and the stern sweeping up high in soft curves. The bow ends in one big, simple, friendly carved wooden dragon head in profile facing left, with a rounded snout, a small curled ear and a small curled mane, clearly made of the same wood, kind and not scary, with a closed mouth and no teeth. The stern ends in one simple rounded spiral. Along the side hang seven simple round wooden shields, every second one clear red and every second one warm cream. The boat is empty. 2) top right, large: one single big square sail seen from the front, almost as wide as it is tall, a little rounded at the bottom like a full sail, with seven broad vertical stripes in clear warm red and warm cream, hanging from one straight brown wooden yard at the top. 3) bottom right: one low, wide, smooth, rounded rock in calm blue grey, about two and a half times as wide as it is tall, with thick, soft, rounded, smooth snow in very pale cool blue white with one slightly darker pale blue tone low down on top and a flat bottom. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no people, no oars, no mast on the boat, no rope, no water, no waves, no flags, no letters, no weapons, no fire, no tongue, no horns, no ground, no sky, no shadow, no animals, no text.
```

### kritans-resa-oslo-drivor

Referens: `avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat medium blue background. Draw a sheet with exactly five separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all with flat bottoms, seen straight from the side. 1) top, very large and wide: one long, high, smooth, rounded snowdrift like a soft hill, about three times as wide as it is tall, thick, soft, rounded, smooth snow in very pale cool blue white with one slightly darker pale blue tone low down. 2) one longer, lower snowdrift, about seven times as wide as it is tall, in the same snow. 3) bottom left: one low tuft of simple green winter plants, about nine short broad rounded leaves and twigs in fresh calm green, standing close together, low and wide. 4) bottom middle: one low, round, bare little bush with a few simple dark warm brown twigs and a soft cap of the same snow. 5) bottom right: one simple low wooden fence section with three posts and two rails in warm brown, with a soft cap of the same snow on each post and on the upper rail. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no footprints, no stones, no flowers, no berries, no sky, no ground, no shadow, no animals, no people, no faces, no text.
```

### kritans-resa-oslo-backe

Referens: `avsnitt/124-bussen-till-paris/lager/original/8-torn.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light pink background. Draw one single object for layering in a toddler picture book, very large, completely inside the picture: one single enormous ski jumping hill, seen exactly straight from the side. At the far right stands one very tall, simple, slim tower in calm blue grey with a small rounded cabin with one row of pale windows at the very top. From the top of the tower one single long, smooth, even, white, snow-covered track sweeps down to the left in one big, beautiful, concave curve, steep at the top and almost level at the end, like a giant slide, carried by a thick, simple, blue grey beam and four simple slanting blue grey supports. The track ends in a small short level edge in the air. Under and to the left of that edge a big, wide, smooth, snowy hill slope continues down to the left and flattens out softly into level ground, in very pale cool blue white with a slightly darker pale blue tone low down. The whole object is about one and a half times as wide as it is tall and has one perfectly flat straight bottom. The upper edge of the track is one clean, clear, unbroken line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no lamps, no lights, no flags, no rings, no signs, no spectators, no skiers, no people, no trees, no houses, no sky, no shadow, no animals, no faces, no letters, no numbers, no text.
```

### kritans-resa-oslo-fika

Referens: `avsnitt/124-bussen-till-paris/lager/original/9-fika.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte like dry chalk, no shine, no glossy highlights. Plain flat light green background. Draw a sheet with exactly five separate things for a toddler picture book, well apart, not touching, all completely inside the picture. 1) top left, very large: one single round waffle seen exactly straight from above, made of exactly five big, plump, equal heart shapes that meet with their points in the middle like a flower, golden brown with a simple pattern of a few broad darker squares, lying in the middle of one simple round clear blue plate that is a little larger than the waffle, with one round spoonful of red jam in the middle. 2) top right: one single such waffle heart alone, seen from above, in the same golden brown with the same pattern. 3) bottom left, large: one simple wooden bird table seen exactly straight from the front: one straight brown post on a small simple foot, one wide flat tray with a low edge and a heap of pale brown sunflower seeds on it, and above it one simple pitched wooden roof on two short posts, the roof covered with thick, soft, rounded, smooth snow in very pale cool blue white with one slightly darker pale blue tone low down, with plenty of open space between the tray and the roof. 4) bottom middle: one friendly spruce tree with a short brown trunk and four wide, soft, rounded tiers of branches in deep calm green, with a little of the same snow on the tips of the tiers. 5) bottom right: one simple round clear blue plate seen from the side, low and wide, with a stack of three thick golden brown heart waffles on it. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no birds, no cutlery, no cup, no table, no string, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### kritans-resa-oslo-radjurark

Referens: `avsnitt/136-bussen-till-oslo/dockor/radjur/original/forlaga.jpeg`

```prompt
Character parts sheet for the same cute cartoon roe deer puppet as the reference, exactly the same crayon style and line: soft wax crayon texture, flat colors, thin darker crayon outline. The whole animal, the legs too, is in the same warm soft grey brown, not orange. Each part is a separate sticker with a thin white sticker rim, on a plain light green background, parts spaced well apart and not touching. Exactly six parts. 1) top right, very large: the body alone from the side, one smooth plump rounded bean shape in warm soft grey brown, with a paler cream belly along the bottom and one big round white patch at the back end on the right, completely closed and evenly rounded all the way around also where the neck and the legs cover it in the reference, NO neck, NO head, NO legs, NO tail. 2) top left, very large: the head and the whole neck together as one single part in profile facing left: the same round head with the short muzzle, the black nose and the white chin, and from the back of the head one long, thick, smooth neck that slopes down to the right, gets wider downwards and ends in one big, round, closed shoulder shape for attaching, NO ears, NO eye, NO mouth line. 3) one large upright leaf-shaped ear seen from the front, with a dark edge and a cream inside, and a rounded base for attaching. 4) one large upright leaf-shaped ear seen from the back, plain warm grey brown with a dark tip, with a rounded base for attaching. 5) one slim straight front leg, upright, with a wide rounded shoulder at the top for attaching and one small dark brown hoof at the bottom pointing left. 6) one hind leg with a big rounded thigh at the top for attaching, a gentle bend, and one small dark brown hoof at the bottom pointing left. Only one front leg and only one hind leg. No antlers, no spots, no text, no numbers, no other objects.
```

### kritans-resa-oslo-domherreark

Referens: `avsnitt/136-bussen-till-oslo/dockor/domherre/original/forlaga.jpeg`

```prompt
Character parts sheet for the same cute cartoon bullfinch puppet as the reference, exactly the same crayon style, coral red, black and blue grey colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light green background, parts spaced well apart and not touching. Exactly five parts. 1) top right, very large: the body alone from the side, one very plump, almost ball-shaped round body, coral red front and tummy at the left and bottom, soft blue grey back at the upper right, completely closed and evenly rounded all the way around also where the head, the wing and the legs cover it in the reference, NO head, NO wing, NO legs, NO tail. 2) top left, large: the head alone in profile facing left with the smooth black cap, the coral red cheek and the short thick black beak, the back of the head completely round and closed for attaching, NO eye, NO mouth line. 3) the one simple rounded wing in soft blue grey with one broad pale band and a black tip, the tip pointing right. 4) the short straight black tail with a rounded base at the left for attaching, pointing right. 5) one short, simple, dark brown leg with a rounded top for attaching and three simple rounded toes at the bottom pointing left. Only one leg and only one wing. No text, no numbers, no other objects.
```

### kritans-resa-oslo-v2-stad, bild 1

Referens: `avsnitt/136-bussen-till-oslo/lager/original/2-trahus.jpeg`

```prompt
Use the reference only for the drawing technique, the snow and the colours: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte. Plain flat light green background. Draw exactly one long, connected row of eight tall old Scandinavian city town houses standing wall to wall in a winter city street, for layering in a toddler picture book, seen exactly straight from the front, the whole row completely inside the picture with a little empty background at the left and right ends, all standing on one straight ground line with one straight flat bottom. The houses are three and four floors high with different widths and different roof heights, so the skyline steps up and down in a friendly rhythm: some with stepped or pointed gables, some with simple steep roofs, one with a small round corner turret with a pointed roof. Wall colours, one per house: warm brick red, soft mustard yellow, creamy white, muted sage green, dusty light blue, soft terracotta, pale peach, warm red again. Simple white window frames in neat rows, about a third of the windows glowing in warm light yellow and the others calm grey blue. On the ground floor two small cosy shop windows glowing warm yellow under simple striped awnings, and simple doors. Thick, soft, rounded, smooth snow in very pale cool blue white on every roof, and thin snow on the awnings. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no signs, no letters, no flags, no smoke, no lamps, no plants, no cars, no snow on the ground, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### kritans-resa-oslo-v2-stad, bild 2

Referens: `avsnitt/136-bussen-till-oslo/lager/original/2-trahus.jpeg`

```prompt
Use the reference only for the drawing technique and the snow: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte. Plain flat light green background. Draw a sheet with exactly four separate things for layering in a toddler picture book about a winter city by a fjord, well apart, not touching, all completely inside the picture, all seen exactly straight from the side or front, all with straight flat bottoms. 1) top left, large and wide: a big city hall of warm brown red brick, two tall, broad, plain square towers with flat tops standing on each side of one lower, wide middle building, simple rows of small windows, a few glowing warm yellow, one simple round golden clock on one tower, thin soft snow on the flat tops. 2) top right, large, wide and low: a modern white opera house by the water, a long low wedge shape like a big smooth sloping white ice floe rising from the left, with one tall simple block of pale blue glass panes glowing softly warm yellow in the middle and one plain light silver grey box on top. 3) bottom left, long: one friendly city tram seen exactly from the side, light sky blue with a cream white band, rounded ends, six big simple windows glowing warm yellow, two simple doors, small dark wheels half hidden, thin soft snow on the roof, no driver. 4) bottom right, slim and tall: one simple old fashioned black green street lamp with one round warm yellow globe and a small cap of snow. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no signs, no letters, no numbers on the clock, no flags, no wires, no plants, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### kritans-resa-oslo-v2-skog, bild 1

Referens: `avsnitt/136-bussen-till-oslo/lager/original/3-granar.jpeg`, `avsnitt/136-bussen-till-oslo/lager/original/1-bakgrund.jpeg`

```prompt
Use the references only for the drawing technique, the spruces, the snow and the colours: soft wax crayon and oil pastel, smooth simple shapes with NO outlines, two or three close tones per shape, subtle paper grain, completely matte. Draw only an empty background plate for a toddler picture book, seen straight from the side: a calm deep winter forest high up on the hills, with NO water anywhere. The upper half is sky: a smooth soft gradient from clear medium light blue at the top to very pale warm peach low down, nothing in it. Behind, two long, soft, rolling, snowy forest hills, one behind the other, very pale misty blue green, the farthest one the palest, covered with a soft simple pattern of tiny rounded spruce tops with a little pale snow. In front of them one long even row of simple snowy spruces standing close together all the way across the picture, in soft misty blue green, a little darker than the hills, of slightly different heights, all quite far away. The lowest third is one open, smooth, gently rolling field of snow in very pale cool blue white with two or three very broad, soft, slightly darker blue shadows. Everything gets softer and paler with distance, like cold winter mist. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No water, no lake, no river, no houses, no road, no tracks, no fence, no stones, no big trees in front. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### kritans-resa-oslo-v2-skog, bild 2

Referens: `avsnitt/136-bussen-till-oslo/lager/original/7-backe.jpeg`

```prompt
Use the reference only for the drawing technique, the colours and the direction of the hill: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, completely matte. Plain flat light pink background. Draw exactly one single thing, very large, completely inside the picture: a famous big modern ski jumping hill seen exactly from the side, for a toddler picture book, as one elegant sweeping shape. High up at the far right stands the top: a simple friendly tower cabin with one row of big windows glowing warm yellow. From the cabin a long, smooth, slim, curved steep track sweeps down to the left like a slide, white snow on top and a light silver blue wall along its side, and it ends in a short, almost level lip in the air at about the middle of the picture. The track is carried by one broad, solid, gracefully curved light silver blue support that grows up from the ground under the tower, with only two slim slanting legs. Below and to the left of the lip begins one big, wide, soft, rounded snowy hill: its top is a little lower than the lip, so that there is a clear small step down from the lip, then the snow slope runs down steeply and smoothly to the left and flattens out in a long, soft, level run at the far left. The snowy hill continues softly behind and under the whole track all the way to the right edge of the tower, as one connected, rounded, natural snowy mountain with a straight flat bottom, in very pale cool blue white with two broad soft blue shadows, with a few small simple dark green snowy spruces standing in a little group on the snow under the track. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no lamps, no flags, no signs, no numbers, no stands, no sky, no animals, no people, no text.
```

### kritans-resa-oslo-v2-hare, bild 1

Referens: `avsnitt/136-bussen-till-oslo/dockor/radjur/original/forlaga.jpeg`

```prompt
Use the reference only for the drawing technique, the soft wax crayon texture, the flat colours, the thin darker crayon outline and the thin white sticker rim. Plain flat light green background. Draw a sheet with exactly three separate stickers of the SAME small, cute, simple cartoon mountain hare on skis, for a toddler picture book, well apart, not touching, all completely inside the picture, all seen exactly from the side and all facing LEFT. The hare is soft pale cream white with light grey shading, a small round body, a round head, one small black nose, one simple round black eye with a white highlight, a small calm happy smile, two long ears with dark grey tips, a small round tail. It wears one simple warm red knitted hat with a cream pompom, the ears sticking out behind the hat and pointing backwards to the right. It stands on one pair of long simple warm red skis with gently turned up tips at the left. No poles. 1) left: crouching low on the skis, knees bent, body leaning forward to the left, arms stretched back to the right, flat horizontal skis, ready to slide down. 2) middle: flying calmly through the air in a ski jump, the body long and stretched out leaning far forward to the left over the skis, arms along the sides, ears streaming back to the right, the skis almost parallel to the body with the tips lifted a little. 3) right: standing upright and proud on flat horizontal skis after a good landing, both arms stretched happily up in the air. Exactly the same size, colours and proportions in all three. Large simple shapes, few details. No snow, no ground, no shadow, no poles, no scarf, no goggles, no numbers, no flags, no text, no people.
```

### kritans-resa-oslo-v2-radjur, bild 1

Referens: `avsnitt/136-bussen-till-oslo/dockor/radjur/dockark.png`

```prompt
Use the reference for the exact drawing style, the grey brown fur colour, the soft wax crayon texture, the flat colours, the thin darker brown crayon outline and the thin white sticker rim. Plain flat light green background. Draw exactly one single sticker, very large, in the middle of the picture, completely inside it: ONLY the body of the same cute cartoon roe deer puppet seen from the side, the chest at the LEFT and the back end at the RIGHT, for a cut-out puppet whose head, neck and legs are attached later. One smooth, compact, plump, softly rounded bean shape, about one and a half times as wide as it is high: a full, high, round chest at the left that bulges softly forward, a gently curved back, a round high rump at the right with one big round white patch, and a paler cream belly along the bottom that continues softly up the front of the chest. Completely closed and evenly rounded all the way around, the outline and the white rim unbroken everywhere. NO neck, NO head, NO legs, NO tail, no holes, no stumps, no flat or pointed left end, no other objects, no shadow, no text.
```

### kritans-resa-oslo-fika-2

Referens: `avsnitt/136-bussen-till-oslo/lager/original/8-fika.jpeg`, 1:1

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes, two or three close tones per shape, gentle soft shading, subtle paper grain, completely matte. Plain flat light green background. Exactly one single thing for a toddler picture book, large, centred, completely inside the picture with space all around: one cosy thick hand knitted Norwegian winter sweater seen exactly straight from the front, laid out flat, perfectly symmetrical. Medium clear blue wool. Round ribbed cream collar. Across the shoulders and chest one wide cream band with a simple traditional pattern of three big eight-pointed snowflake stars in blue, edged by one row of small red diamonds. Two long, thick sleeves that hang down and out at the sides with a clear open gap of background between each sleeve and the body, one cream stripe on each sleeve and cream ribbed cuffs. Wide cream ribbed hem at the bottom. Softly visible knitted stitches, soft shadow in the folds under the arms, chunky and warm. Large simple shapes, easy to recognise. No person, no hanger, no buttons, no text, no letters, no logo, no ground, no shadow on the background, no white rim.
```
```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes, two or three close tones per shape, gentle soft shading, subtle paper grain, completely matte. Plain flat light green background. Exactly one single motif for a toddler picture book, large, centred, completely inside the picture with space all around: one pair of classic children's cross-country skis, crossed in a big upright X, seen from the front. Each ski is one long, wide, chunky flat board in clear warm red with one broad cream stripe along the middle, with a rounded, softly pointed tip that curls forward at the top and a straight flat end at the bottom, and one simple dark brown leather binding in the middle. Behind the skis two ski poles cross in the same point in a wider, lower X: each pole is one straight, thick, light brown bamboo stick with a dark brown handle and a small loop strap at the top and one round simple basket ring near the bottom tip. Everything is joined in the middle where it crosses, everywhere else there is clear open background between the parts. Perfectly balanced and nearly symmetrical, thick sturdy shapes, easy to recognise. No person, no boots, no snow, no text, no letters, no logo, no ground, no shadow on the background, no white rim.
```
