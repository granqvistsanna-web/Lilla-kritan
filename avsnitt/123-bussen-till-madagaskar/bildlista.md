# Bildlista – Avsnitt 123 Bussen till Madagaskar

Allt som hör till Madagaskar är nytt. Bilderna är gjorda i Flow, Nano Banana 2.1, 0 krediter, två varianter av varje. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Sanna 2026-12-26: *"dont ask for approoval just go, dont stop"*, så inget är godkänt var för sig. **Val** fylls i när bilderna är sedda.

| # | Typ | Vad | Flow | Val |
|---|---|---|---|---|
| 1–4 | Djur, förlagor | kameleonten, lemuren, flamingon, geckon i profil åt vänster | `kritans-resa-madagaskar-djur` 1–4 | v1 av alla fyra (`dockor/<djur>/original/forlaga-a.jpeg`, v2 är `forlaga-b`) |
| 5–8 | Djur, dockark | samma fyra i delar | `kritans-resa-madagaskar-dockor` 6–9 | kameleont v2, lemur v2, flamingo v1, gecko v1 |
| 9 | Fikapausen, **utgår 29/12** | lemuren som sover, till grenen | `kritans-resa-madagaskar-dockor` 10 | v1 |
| 10 | Bakgrund | rosa och aprikos himmel, låga lila kullar, röd jord. Speglas skarvfritt | `kritans-resa-madagaskar-lager` 1 | v2, horisonten högre upp |
| 11 | Lager | två baobabträd. Det höga är geckons stam, det tjocka är det stora trädet i slutet, ikonen i introt och fikapausens träd | `…-lager` 2 | v2, mörkare stam och en hel krona |
| 12 | Lager | två gräs, vass, tuva, sten (också fikapausens) och buske | `…-lager` 3 | v2 |
| 13 | Lager, **ersatt av 23** | trädet med den vågräta grenen (kameleonten) | `…-lager` 4 | v1, längre och rakare gren |
| 14 | Lager | lagunen, och baobaberna långt bort | `…-lager` 5 | lagunen v2, träden v1 |
| 15 | Fikapausen, **utgår 29/12** | grenen för sig | `kritans-resa-madagaskar-gren` 1 | v2 |
| 16 | Kod | kameleontens tre färger: samma delar i tre uppsättningar, med samma krita och kant ([`farger.py`](dockor/farger.py)). Den nya färgen tonas in över den gamla på 1,5 s | `stopp/src/madagaskar.rs` | |
| 17 | Kod | vinden i gräset, ringarna i lagunen, djurens ansikten, solskenet på stenen | `stopp/src/madagaskar.rs`, `fika/src/madagaskar.rs` | |
| 17b | Intro | ön Madagaskar i en egen kopia av världskartan, i kartans egen kritfärg | [`intro/bygg.py`](intro/bygg.py) | |
| 18 | Nallen | armarna ut (`gungar`), klappar (`klappar`), huvudet på sned (hela nallen lutar i kod) | seriens klipp, inget nytt | |
| 19 | Miniatyr | kameleonten i tre färger, nallen i bussfönstret | ny, görs när Sanna har sett djuren | ☐ |
| 20 | Fikapausen | vaniljen: en ranka med blad, en gul blomma och fem bruna skidor | `kritans-resa-madagaskar-v2` 1 | v2, jämn båge och tydliga skidor (`lager/original/7-vanilj.jpeg`) |
| 21 | Fikapausen, **ersatt av 27** | segelbåten med utriggare på en strimma vatten | `…-v2` 2 | v1 (`8-bat.jpeg`) |
| 22 | Fikapausen | kakaofrukten med en öppning där bönorna syns, och en chokladkaka som poppar fram på ordet | `…-v2` 3 | v1 (`9-kakao.jpeg`) |
| 23 | Lager | kameleontens nya träd: låg stam, krona och EN tjock, rak gren åt vänster. Stammen står på marken i bild och fötterna griper om grenen | `…-v2` 4 | v1, tjockare gren (`10-trad.jpeg`) |
| 24 | Bakgrund | samma landskap, rikare: solnedgång med tunna moln, tre rader kullar, band i jorden och blomprickar. Ersätter 10 | `…-v2` 5 | v1, lugnare och närmast den gamla (`11-bakgrund.jpeg`) |
| 25 | Lager | solfjäderspalmen, de rosa blommorna och blombusken, i stället för stenen. Flaskväxten på samma ark används inte, den ser ut som en vas | `…-v2` 6 | v1 (`12-vaxter.jpeg`) |
| 26 | Lager | allén av baobabträd långt bort, i färg, i två grupper. Ersätter de bleka siluetterna i 14 | `…-v2` 7 | v1 (`13-fjarran.jpeg`) |
| 27 | Fikapausen | segelbåten på nytt, **utan utriggare**: skrov, mast och randigt segel, så att kritans teckning blir tydlig (Sanna 29/12: *"improve drawing of boat, more clear"*). Samma bild som 21 i övrigt, gjord med 21 som referens | `…-v2` 8 | v1 (`lager/original/14-bat.jpeg`) |

Sanna 2026-12-29: *"sten is very boring, change"*, *"träd har vi haft innan, finns inget mer unikt för platsen"*, *"polish assets and make video more stunning"*, *"place kameloint better on gren"*. Raderna 20–26 är gjorda samma dag, Nano Banana 2.1, 0 krediter, två varianter av varje.

Klippningen: `python3 lager/klipp.py`, `python3 dockor/bygg.py`, sedan `python3 produktion/kritans-resa/stopp/klipp-mada.py` till filmens media.

## Prompterna

### Kameleonten, förlaga

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book chameleon, an ordinary chameleon, seen exactly from the side, facing left, standing level on four short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One big, soft, rounded, arched body in clear fresh green with three wide, simple, slightly lighter green bands. A big round head in profile with a short soft rounded snout, a low soft rounded crest at the back of the head, and one large round smooth bulging eye dome in lighter green, a plain dome with nothing drawn on it. Four short thick legs, all the same shape, each with a simple mitten-shaped foot with two soft rounded toes; the two far legs are a little darker and sit behind the body. A thick tail at the back that hangs down and is rolled into one neat round spiral like a snail shell, the whole spiral clearly visible. The face is blank: no pupils, no mouth line, no smile, no cheeks. Everything in the animal is green, no other colours, no horns, no spikes, no spots. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small scales, no small details. Plain light blue background, no branch, nothing else in the picture.
```

### Lemuren, förlaga

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book ring-tailed lemur, an ordinary wild animal, seen exactly from the side, facing left, standing calmly on all four legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One soft, plump, rounded body in warm light grey with a cream white belly edge. A round head in profile with a short soft rounded snout with a small dark nose, a cream white face, one soft dark grey round patch where the eye would be, a grey crown, and one rounded cream ear with a grey inside. Four short simple legs in the same grey, all the same shape, with soft rounded darker feet; the two far legs are a little darker and sit behind the body. A very long, thick, fluffy tail that stands straight up behind the body and ends in a soft curve at the top, with even, wide, clear rings in black and cream white. The face is blank: no eyes, no pupils, no mouth line, no smile, no cheeks. No clothes, no crown, no accessories. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. Plain light blue background, nothing else in the picture.
```

### Flamingon, förlaga

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book flamingo, seen exactly from the side, facing left, standing calmly on two long legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, soft, egg-shaped body in warm pink with one big simple rounded wing in slightly deeper pink on its side and a short soft rounded tail tip. A long, thick, smooth neck in a gentle S-curve rises from the front of the body, about as long as the legs. A small round head in profile with a big, soft, rounded, bent-down beak, cream near the face and dark grey at the tip. Two long, straight, simple legs in deeper pink with one round knee in the middle and a wide soft webbed foot; the far leg is a little darker and behind. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. No water, no ground. Plain light blue background, nothing else in the picture.
```

### Geckon, förlaga

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book day gecko, a small ordinary lizard, seen exactly from the side, facing left, walking level on four short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One long, low, plump, smooth body in bright turquoise green with a cream belly edge and four or five large, simple, round coral red dots along the back. A big rounded head in profile with a short soft rounded snout, joined to the body. Four short thick legs, all the same shape, each with a big soft foot with four round toe pads like little balls; the two far legs are a little darker and sit behind the body. A long, thick, smooth tail that gets narrower and ends in a soft rounded upward curl. The face is blank: no eyes, no pupils, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small scales, no small details. Plain light pink background, nothing else in the picture.
```

### Bakgrunden

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain. Draw only an empty landscape background plate for a toddler picture book, seen straight from the side: the wide dry west of a big warm island in the late afternoon. The upper two thirds is sky: a smooth soft gradient from soft rose pink at the top, through warm peach, to light glowing apricot orange near the horizon, with nothing in it, no clouds, no sun, no birds. Low on the horizon one long, very low, soft row of far hills in pale dusty mauve pink. The lowest third is one open, calm, flat ground of warm brick red earth, a little lighter and more orange far away and a little deeper red near the bottom edge, with only a few long soft horizontal crayon strokes. The line where the ground meets the hills is soft and almost level, and perfectly level at the left edge and the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No yellow savanna grass, no trees, no plants, no stones, no water. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### Två baobabträd

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly two separate trees for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture. Both are the famous giant baobab trees of Madagascar, seen straight from the side: a very tall, very thick, smooth, straight trunk like a big round column, much taller than it is wide, in warm pinkish brown with a softer lighter side, and only at the very top a small, flat, wide crown of a few short thick branches with small soft rounded clusters of fresh green leaves. Left: a tall one with a trunk that is a little wider at the bottom and five short branches. Right: a shorter and chubbier one, with a very fat round trunk like a bottle and four short branches. The trunks are flat and straight at the bottom, no roots. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no animals, no faces, no text.
```

### Gräs, vass, tuva, sten och buske

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly six separate things for layering in a toddler picture book, in two rows of three, well apart, not touching, all completely inside the picture. Top row: 1) a tall, dense, wide clump of dry grass with long, soft, wide blades in pale light green and a little straw, thick at the foot; 2) another tall, dense clump of the same grass with a different outline, a little lower and wider; 3) a tall, dense, wide clump of green lagoon reeds, long straight wide leaves in fresh blue green with four soft brown cattail heads. Bottom row: 4) a small low tuft of the pale green dry grass; 5) one large, smooth, rounded stone in warm terracotta and rose brown with a lighter sunny top, flat at the bottom; 6) a low, wide, round bush in soft olive green. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no animals, no faces, no text.
```

### Trädet med grenen (kameleonten)

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw one single object for layering in a toddler picture book: a small friendly tree seen straight from the side, standing at the far right of the picture, with a smooth curved trunk in warm grey brown, and ONE long, thick, strong, almost perfectly horizontal branch that grows out from the trunk to the left, across nearly the whole width of the picture, at a little above the middle height. The branch is smooth, thick and level, thinner towards its rounded left tip, with bare empty bark along the top so that an animal can walk on it. A few small pairs of big rounded green leaves hang under the branch near the left tip. At the right, where the branch meets the trunk, there is one big, dense, round cluster of large soft rounded leaves in fresh green that covers the joint, and more leaves on top of the trunk. The trunk is flat at the bottom. The whole tree is inside the picture. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no animals, no faces, no flowers, no fruit, no text.
```

### Lagunen och baobaberna långt bort

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly two separate things for layering in a toddler picture book, one above the other, well apart, not touching, both completely inside the picture. Top: one long, low, shallow lagoon lying flat on the ground, seen from the side at a low angle, a very wide, thin, softly rounded pool shape about eight times as wide as it is tall, in calm light turquoise with a few long soft lighter horizontal strokes, a thin edge of pale wet peach sand around it. Bottom: one long row of six far-away giant baobab trees as simple pale silhouettes standing on one common straight ground line, tall thick column trunks with small flat crowns, of clearly different heights, unevenly spaced in two loose groups with an open gap between them, every tree ONE single flat dusty mauve pink colour like a cut paper silhouette. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no shadow, no animals, no plants in the water, no text.
```

### Fikapausens gren

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw one single object for a toddler picture book: one long, thick, friendly tree branch lying almost perfectly horizontal, seen straight from the side, in warm grey brown, thicker at the right end and thinner towards the left end, both ends soft and rounded, with a smooth, bare, level upper side in the middle so that a small animal can lie on it. One short side twig near each end, with three or four big, soft, rounded, fresh green leaves on each twig, the leaves pointing up and out at the two ends only, none in the middle. The whole branch is inside the picture with space all around it. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no trunk, no ground, no shadow, no animals, no faces, no flowers, no fruit, no text.
```

### Vaniljen (fikapausen, 29/12)

```prompt
Use the references only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, two or three close tones per shape with a soft lighter sunny side and a soft darker side, subtle paper grain, plain white background. Draw one single object for a toddler picture book, large, filling most of the picture: one sprig of a vanilla plant from Madagascar, seen straight from the side. A thick, smooth, fresh green stem that curves gently across the top like a soft arch. On the stem three big, smooth, thick, oval, glossy green leaves. In the middle one big open vanilla orchid flower in soft butter yellow with a deeper golden yellow frilly trumpet in its centre, five simple rounded petals. Under the stem hangs one neat bunch of exactly five long, thin, smooth vanilla pods like long slim beans, in dark warm chocolate brown with a soft lighter stripe of light along each pod, all hanging straight down side by side, clearly separated, with rounded tips. Large simple shapes, few details, clear and easy to recognise. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no pot, no faces, no text.
```

### Segelbåten (fikapausen, 29/12)

```prompt
Use the references only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, two or three close tones per shape with a soft lighter sunny side and a soft darker side, subtle paper grain, plain white background. Draw one single object for a toddler picture book, large, filling most of the picture: a small traditional wooden fishing sailboat from Madagascar, an outrigger canoe, seen exactly from the side. One long, low, narrow canoe hull in warm honey brown wood with both ends rising to soft rounded points, a slightly darker brown band along the top edge. One straight thin wooden mast in the middle. On the mast one single big, simple, almost square sail that bulges softly with the wind, in warm apricot orange with one wide horizontal band in sunny golden yellow across the middle. Two short thin wooden poles reach out from the hull to one small, long, thin wooden float that lies in the water in front of the hull. The boat sits on one short, low strip of calm turquoise sea, only a little wider than the boat, with a softly wavy top edge, two lighter wave strokes and softly rounded ends. Large simple shapes, few details, clear and easy to recognise. NO outlines, no dark contour lines, no white rims, no white parts, no people, no fish, no flag, no birds, no sky, no faces, no text.
```

### Segelbåten utan utriggare (fikapausen, 29/12 kväll)

Referens: `lager/original/8-bat.jpeg`. Nano Banana 2.1, 0 krediter, två varianter.

```prompt
Redraw the sailboat from the reference picture in exactly the same drawing technique, colours and size: soft wax crayon and oil pastel shapes with NO outlines, two or three close tones per shape, subtle paper grain, plain white background. Make it simpler and instantly readable as a sailboat for a toddler picture book, seen exactly from the side. Keep the long, low honey brown wooden canoe hull with both ends rising to soft rounded points and the slightly darker band along its top edge. Keep one straight wooden mast standing in the middle of the hull. Keep the one big, almost square sail in warm apricot orange with one wide sunny golden yellow band across the middle; the sail hangs from one short wooden yard at the top and its bottom edge ends clearly above the hull, so that a piece of the mast is visible between the sail and the hull. REMOVE the outrigger completely: no float in the water, no poles or sticks reaching out from the hull, no ropes, no oars, nothing in front of the hull. The hull is one clean, unbroken shape. Under the boat one short, low strip of calm turquoise sea, only a little wider than the hull, with a smooth, almost straight top edge, softly rounded ends and just three short lighter wave strokes; the water covers only the very bottom of the hull. Large simple shapes, few details, clean silhouette, the whole boat and the water completely inside the picture with white space all around. No people, no text, no border, no shadow on the background.
```

### Kakaofrukten och chokladkakan (fikapausen, 29/12)

```prompt
Use the references only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, two or three close tones per shape with a soft lighter sunny side and a soft darker side, subtle paper grain, plain white background. Draw a sheet with exactly two separate things for a toddler picture book, side by side, well apart, not touching, both completely inside the picture. Left, very large, about two thirds of the picture: one cocoa fruit lying at a slight angle, a big, plump, long oval cocoa pod like a small rugby ball with a softly pointed tip, with five soft rounded ridges running along its length, in warm golden yellow that turns to glowing orange and a little red on the shaded side, a short thick brown stalk at the top with one big smooth green leaf. A wide wedge is cut out of the side of the pod, so that we see two neat rows of big, round, cream coloured cocoa beans inside. Right, smaller: one bar of milk chocolate seen from the front, a simple rounded rectangle in warm chocolate brown with six raised square pieces in two rows of three, each square with a soft lighter top edge. Large simple shapes, few details, clear and easy to recognise. NO outlines, no dark contour lines, no white rims, no wrapper, no plate, no ground, no shadow, no faces, no text.
```

### Trädet med den tjocka grenen (kameleonten, 29/12)

```prompt
Use the references only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, two or three close tones per shape, subtle paper grain, plain white background. Draw one single object for layering in a toddler picture book: a low, wide, sturdy, friendly old tree seen straight from the side. Its short, very thick trunk in warm grey brown stands at the far right of the picture, flat at the bottom, with a softer lighter left side. Low on the trunk, only about one third of the way up from the ground, ONE very thick, heavy, strong branch grows out to the left, perfectly horizontal, across nearly the whole width of the picture. The branch is as thick as a log, almost as thick as the trunk, the same thickness all the way and only a little thinner at its softly rounded left tip. Its upper side is smooth, bare, straight and level, with a soft lighter stripe of light along the top and a darker underside, so that an animal can walk along it. Above the branch, on the right half only, the trunk carries one big, dense, round crown of large soft rounded leaf clumps in fresh greens, well above the branch, leaving clear open air over the left two thirds of the branch. Two small twigs with three big rounded green leaves each hang under the branch near the left tip. The whole tree is inside the picture. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no animals, no faces, no flowers, no fruit, no text.
```

### Bakgrunden, rikare (29/12)

```prompt
Redraw the reference picture as a richer, more beautiful version of the same empty landscape background plate for a toddler picture book, in the same drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, subtle paper grain. Keep the same layout and the same warm palette: the upper two thirds is sky, the lowest third is flat brick red earth, and the horizon stays at the same height and perfectly level. Make it more stunning and deep: the sky is a glowing smooth sunset gradient from soft rose pink at the top through warm peach to bright golden apricot at the horizon, with four or five long, thin, soft, horizontal clouds in lighter peach and pale gold, lit from below, spread across the upper sky. On the horizon three overlapping rows of low, softly rounded far hills, the farthest in pale lilac, the middle in dusty mauve pink, the nearest in warm rose brown, each row low and gentle. The red earth has more life: long soft bands of lighter orange and deeper red, a few long low patches of pale sage green dry grass far away near the hills, and scattered loose groups of tiny soft pink and cream flower dots in the middle distance, all very simple and calm. Nothing distinctive near the left and right edges, and hills, clouds and ground perfectly level and plain at both edges, so that the picture can be mirrored and repeated side by side. No sun disc, no trees, no bushes, no stones, no water, no path, no animals, no people, no birds, no text. Fills the whole picture edge to edge.
```

### Palmen, blommorna och blombusken (29/12)

```prompt
Use the references only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, two or three close tones per shape with a soft lighter sunny side, subtle paper grain, plain white background. Draw a sheet with exactly four separate plants from Madagascar for layering in a toddler picture book, in one row, well apart, not touching, all completely inside the picture, all flat at the bottom, seen straight from the side. 1) far left, the tallest: one traveller's palm, a straight smooth grey brown trunk with one huge flat fan of about nine long, wide, paddle shaped green leaves on long stalks, spread out evenly like an open hand fan. 2) one low, wide, round, dense clump of Madagascar periwinkle: soft rounded fresh green leaves covered with many simple five-petal flowers in bright rose pink with darker pink centres. 3) one funny bottle shaped plant, a short fat smooth silvery grey trunk like a round bottle, with a tuft of long narrow green leaves at the top and three small sunny yellow flowers. 4) far right: one lush, round, soft bush in fresh and deep greens with a few coral red blossoms. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no white flowers, no ground, no shadow, no pots, no animals, no faces, no text.
```

### Allén av baobabträd långt bort (29/12)

```prompt
Use the references for the drawing technique and for the shape of the trees: soft wax crayon and oil pastel shapes with NO outlines, two close tones per shape, subtle paper grain, plain white background. Draw one long row of exactly seven giant baobab trees of Madagascar, like the famous avenue of the baobabs seen from far away, straight from the side, all standing on one common invisible straight ground line with flat bottoms, all completely inside the picture with white space above. Tall, thick, smooth column trunks in soft dusty rose brown with a lighter left side, and small, flat, wide crowns of a few short branches with soft rounded clumps in muted sage green. Clearly different heights and thicknesses, unevenly spaced in two loose groups of four and three with an open gap between the groups, the trees inside a group close together and partly overlapping. Soft, calm, slightly pale colours, as if seen through warm evening haze. Large simple shapes, very few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no animals, no text.
```

## Dockarken

Referens: djurets valda bild. Varje del är hel, också där den skyms. Ögon och munnar ritas i kod.

### Kameleonten

```delar
Character parts sheet for the same cartoon chameleon puppet as the reference, exactly the same crayon style, clear fresh green colors and line: soft wax crayon texture, flat colors, thin darker green crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. Exactly five parts. 1) top right, very large: the body alone from the side, one big soft arched rounded shape with the lighter green bands, complete and closed all the way around also where the head and the legs cover it in the reference, NO head, NO legs, NO tail. 2) top left, large: the head alone in profile facing left, the same big round head with the short rounded snout, the low soft crest and the one round smooth lighter green eye dome, complete and rounded at the neck, NO pupil, NO mouth line, NO cheeks. 3) bottom left: one short thick front leg, straight and upright, with a big rounded top for attaching and the simple two-toed mitten foot. 4) bottom center: one short thick hind leg, straight and upright, with a big rounded top for attaching and the same foot. 5) bottom right: the thick tail alone, rolled into one neat round spiral like a snail shell, with a long plain thick rounded root pointing to the left for attaching. Everything is green, no other colors in any part. No text, no numbers, no other objects.
```

### Lemuren

```delar
Character parts sheet for the same cartoon ring-tailed lemur puppet as the reference, exactly the same crayon style, warm light grey, cream white and black colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. Exactly six parts. 1) top center, large: the body alone from the side, one plump rounded egg shape in warm light grey with the wide cream white belly along the lower edge, complete and closed all the way around also where the head and the legs cover it in the reference, NO head, NO legs, NO tail. 2) top left, large: the head alone in profile facing left, the same round head with the cream face, the soft dark grey patch where the eye would be, the short snout and the small dark nose, complete and rounded at the neck, NO ear, NO eye, NO mouth line, NO cheeks. 3) small: one rounded cream ear with a grey inside, with a plain rounded base for attaching. 4) bottom left: one front leg, straight and upright, slim and soft, with a big rounded top for attaching and a soft rounded darker paw. 5) bottom center: one hind leg, straight and upright, with a big rounded thigh for attaching and a soft rounded darker paw. 6) right side, tall: the very long thick fluffy tail alone, standing straight up with a soft curve at the top, with even wide clear rings in black and cream white, and a plain rounded root at the bottom for attaching. No text, no numbers, no other objects.
```

### Flamingon

```delar
Character parts sheet for the same cartoon flamingo puppet as the reference, exactly the same crayon style, warm pink colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. Exactly four parts. 1) top right, large: the body alone from the side, one plump egg shape in warm pink with the short soft rounded tail tip at the right, complete and closed all the way around also where the wing, the neck and the legs cover it in the reference, NO wing, NO neck, NO legs. 2) center: the one big simple rounded wing in slightly deeper pink, complete. 3) left, tall: the long thick smooth neck in a gentle S-curve together with the small round head in profile facing left and the big soft bent-down beak, cream near the face and dark grey at the tip, all as one single piece, the neck with a plain rounded lower end for attaching, NO eye, NO mouth line, NO cheeks. 4) bottom right, tall: one long straight leg in deeper pink with one round knee in the middle and a wide soft webbed foot pointing left, with a plain rounded top for attaching. Only one leg. No text, no numbers, no other objects.
```

### Geckon

```delar
Character parts sheet for the same cartoon day gecko puppet as the reference, exactly the same crayon style, bright turquoise green with coral red dots, colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light pink background, parts spaced well apart and not touching. Exactly five parts. 1) top right, very large: the body alone from the side, one long low plump rounded shape with the cream belly edge and the large round coral red dots along the back, complete and closed all the way around also where the head and the legs cover it in the reference, NO head, NO legs, NO tail. 2) top left, large: the head alone in profile facing left, the same big rounded head with the short soft snout, complete and rounded at the neck, NO eye, NO mouth line, NO cheeks. 3) bottom left: one short thick front leg, straight and upright, with a big rounded top for attaching and the big soft foot with four round toe pads. 4) bottom center: one short thick hind leg, straight and upright, with a big rounded top for attaching and the same foot with four round toe pads. 5) bottom right: the long thick smooth tail alone, getting narrower and ending in a soft rounded upward curl, with a plain thick rounded root pointing to the left for attaching. No text, no numbers, no other objects.
```

### Lemuren som sover (fikapausen)

```delar
The same cartoon ring-tailed lemur as the reference, exactly the same crayon style, colors and thin white sticker rim, now fast asleep: lying down flat on its belly, seen from the side, facing left, curled up into one low, soft, round, cosy shape, the head resting low on the front paws, all paws tucked in, and the long thick ringed tail with wide clear black and cream rings wrapped around the front of the body like a scarf. The face is blank: no eyes, no mouth line, no cheeks. The whole animal is one single sticker with one thin white rim around it and a smooth, almost level underside, so that it can lie on a branch. No branch, no ground, no shadow. Plain light blue background, nothing else in the picture.
```
