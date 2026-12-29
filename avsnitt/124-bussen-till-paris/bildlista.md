# Bildlista – Avsnitt 124 Bussen till Paris

Allt som hör till Paris är nytt. Bilderna är gjorda i Flow, Nano Banana 2.1, 0 krediter, två varianter av varje, 2026-12-26. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Inget är godkänt var för sig, Sanna ser allt samlat i förhandsvisningen. Översikt: [`kontaktark.jpg`](kontaktark.jpg).

| # | Typ | Vad | Flow | Val |
|---|---|---|---|---|
| 1 | Djur, förlaga | duvan i profil åt vänster | `kritans-resa-paris-djur` 1 | ☑ v1 (lugn hållning, tydlig näbb) |
| 2 | Djur, förlaga | katten i profil åt vänster. Orange, för kanalens katter är svarta och grå | `kritans-resa-paris-djur` 2 | ☑ v2 (rundare huvud, tydlig svans) |
| 3 | Djur, dockark | duvan i delar | `kritans-resa-paris-dockor` 1 | ☑ v1 (halsen har en hel nederkant) |
| 4 | Djur, dockark | katten i delar | `kritans-resa-paris-katt` 1 | ☑ v2 (exakt sex delar, v1 hade ett ben för mycket) |
| 5 | Fikapausen | katten som sover, till fönstret | `kritans-resa-paris-katt` 2 | ☑ v1 (rakt från sidan, jämn undersida) |
| 6 | Bakgrund | ljusblå himmel, trädrand. Marken är utbytt mot slät grå gatsten i kod (`lager/klipp.py`). Speglas skarvfritt | `kritans-resa-paris-lager` 1 | ☑ v2 |
| 7 | Lager | husraden, också husen långt bort (samma bild, blekt) | `kritans-resa-paris-lager` 2 | ☑ v1 |
| 8 | Lager | det öppna fönstret med luckor, och blomlådan. Båda också fikapausens fönster | `kritans-resa-paris-lager` 3 | ☑ v1 (enkla luckor, helt fönster) |
| 9 | Lager | kafébordet, två stolar, tallriken med croissanten | `kritans-resa-paris-lager` 4 | ☑ v2 (enkla ränder, tallriken rakt från sidan) |
| 10 | Lager | kastanjeträdet, parkträdet, häcken, gatlyktan | `kritans-resa-paris-lager` 5 | ☑ v2 (mjuk krona utan bladkonturer) |
| 11 | Karusellen | tak, mittpelare, golv | `kritans-resa-paris-lager` 6 | ☑ v2 (hela guldkulan syns) |
| 12 | Karusellen | tre trähästar, på grön botten eftersom de är vita | `kritans-resa-paris-lager` 7 | ☑ v1 (åt vänster). Ögat är målat i klippningen |
| 13 | Tornet | hela tornet: fönstret, de tre utsnitten utifrån, återblicken, slutet och ikonen i introt | `kritans-resa-paris-lager` 8 | ☑ v1 (lugnt mönster, ren båge) |
| 14 | Fikapausen | croissanten, den stängda kastanjen, det öppna skalet, kastanjen | `kritans-resa-paris-lager` 9 | ☑ v2 (få stora veck). Skalets grönt är ljusat till den stängda kastanjens |
| 15 | Kod | väggen runt kattens fönster, den låga muren i slutet och molnet vid tornets spets | [`lager/rita.py`](lager/rita.py) |  |
| 16 | Kod | karusellen som snurrar: bara den främre hästraden, hästarna smalnar av vid kanten och kommer tillbaka från höger, ingen vänds | `stopp/src/paris.rs` |  |
| 17 | Kod | ångan ur croissanten, skalet som öppnas, solblänket i tornets spets | `fika/src/paris.rs`, `stopp/src/paris_vag.rs` |  |
| 18 | Nallen | tittar, ler och vinkar (härmningarna togs bort 26/12) | seriens klipp, inget nytt |  |
| 19 | Miniatyr | ett djur stort, nallen i bussfönstret | ny, görs när Sanna har sett filmen | ☐ |
| 20 | Lager | flodbåten (Sanna gjorde den i Flow, spegelvänd i `klipp.py`), baskern (vriden 17°), stenbron och kaféhuset. Nano Banana 2.1, 0 krediter | `kritans-resa-paris-6` | ☑ 29/12: båt 1, basker 2, bro 1, kaféhus 1 |

Klippningen: `python3 lager/klipp.py`, `python3 lager/rita.py`, `python3 dockor/bygg.py`, `python3 intro/bygg.py`, sedan `python3 produktion/kritans-resa/stopp/klipp-paris.py` till filmens media.

## Prompterna

### Duvan, förlaga

`kritans-resa-paris-djur/scene-01`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book city pigeon, an ordinary grey pigeon, seen exactly from the side, facing left, standing calmly on two short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, soft, egg-shaped body in soft blue grey, leaning a little forward, with one big simple rounded wing in slightly lighter grey with two wide simple darker grey bands across it, and a short, straight, rounded tail in darker grey. A short, thick, soft neck in a gentle dusty violet and green tone, one calm band only. A small round head in profile in blue grey with a short, small, soft, rounded beak in dark grey with one small cream white spot at the top of the beak. Two short, simple legs in warm coral red with a simple foot with three soft rounded toes; the far leg is a little darker and behind. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. No ground. Plain light pink background, nothing else in the picture.
```

### Katten, förlaga

`kritans-resa-paris-djur/scene-02`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book cat, an ordinary house cat, seen exactly from the side, facing left, standing calmly on all four legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One soft, plump, rounded, long body in warm ginger orange with a cream white belly edge and three wide, simple, soft, slightly darker orange stripes over the back. A big round head in profile with a very short soft rounded cream white muzzle with a small soft pink nose, and two rounded triangular ginger ears with a pale pink inside. Four short simple legs in the same ginger orange, all the same shape, with soft rounded cream white paws; the two far legs are a little darker and sit behind the body. A long, thick, soft, smooth tail that stands up behind the body in a gentle curve, ginger orange with two wide soft darker orange bands and a cream white tip. The face is blank: no eyes, no pupils, no mouth line, no smile, no cheeks, no whiskers. No collar, no clothes, no accessories. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

### Duvan, dockark

`kritans-resa-paris-dockor/scene-01`

```prompt
Character parts sheet for the same cartoon pigeon puppet as the reference, exactly the same crayon style, soft blue grey colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light pink background, parts spaced well apart and not touching. Exactly four parts. 1) top right, very large: the body alone from the side, one plump egg shape in soft blue grey with the short straight rounded darker grey tail at the right, complete and closed and evenly rounded all the way around also where the wing, the neck and the legs cover it in the reference, NO wing, NO neck, NO head, NO legs. 2) top left, large: the round head in profile facing left together with the short thick neck as one single piece, the same head with the small dark grey beak and the small cream spot, the soft green and violet band low on the neck, the neck getting wider downwards and ending in a plain wide rounded lower end in blue grey for attaching, NO eye, NO mouth line, NO cheeks. 3) bottom left: the one big simple rounded wing in lighter grey with the two wide darker grey bands, complete. 4) bottom right: one short straight upright coral red leg with a small rounded blue grey thigh at the top for attaching and a simple foot with three soft rounded toes pointing left. Only one leg. No text, no numbers, no other objects.
```

### Katten, dockark

`kritans-resa-paris-katt/scene-01`

```prompt
Character parts sheet for the same cartoon cat puppet as the reference, exactly the same crayon style, warm ginger orange and cream white colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. Exactly six parts. 1) top center, large: the body alone from the side, one plump rounded egg shape in ginger orange with three simple darker orange stripes on the back and the cream white belly along the lower edge, complete and closed all the way around also where the head and the legs cover it in the reference, NO head, NO legs, NO tail. 2) top left, large: the head alone in profile facing left, the same round head with the cream muzzle and the small pink nose, complete and rounded at the top and at the neck, NO ears, NO eye, NO mouth line, NO cheeks. 3) small: one rounded triangular orange ear with a pink inside, with a plain rounded base for attaching. 4) bottom left: one front leg, straight and upright, with a big rounded top for attaching and a soft rounded cream white paw. 5) bottom center: one hind leg, straight and upright, with a big rounded thigh for attaching and a soft rounded cream white paw. 6) right side, tall: the thick smooth tail alone, standing up in a soft S-curve, with three darker orange rings and a cream white tip, and a plain rounded root at the bottom. No text, no numbers, no other objects.
```

### Katten som sover

`kritans-resa-paris-katt/scene-02`

```prompt
The same cartoon ginger cat as the reference, exactly the same crayon style, colors and thin white sticker rim, now fast asleep: lying down on its side on a flat surface, seen from the side, facing left, curled into one low, soft, long, cosy shape, the head resting low on the front paws, the paws tucked in, and the thick ringed tail with the cream white tip wrapped around the front of the body. The face is blank: no eyes, no mouth line, no cheeks, only the cream muzzle and the small pink nose. The whole animal is one single sticker with one thin white rim around it and a smooth, almost level underside, so that it can lie on a window sill. No pillow, no window, no ground, no shadow. Plain light blue background, nothing else in the picture.
```

### Bakgrunden

`kritans-resa-paris-lager/scene-01`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain. Draw only an empty background plate for a toddler picture book, seen straight from the side: a calm, wide, open street in a friendly old European city on a clear late summer morning. The upper two thirds is sky: a smooth soft gradient from clear light blue at the top to pale creamy blue near the horizon, with nothing in it, no clouds, no sun, no birds. Low on the horizon one long, very low, soft, even strip of far-away dusty blue green treetops, only a thin band. The lowest third is one open, calm, flat street in warm light grey with a hint of beige: first a wide pale pavement, then one long straight soft slightly darker kerb line, then the grey street with a few big, soft, very faint rounded cobble shapes in almost the same grey. The horizon and the kerb are perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No houses, no towers, no cars, no lamps, no signs. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### Husraden

`kritans-resa-paris-lager/scene-02`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw one single wide object for layering in a toddler picture book: one long row of six old city town houses standing wall to wall, seen exactly straight from the front, all completely inside the picture. Cream white and warm pale beige stone walls, each house a slightly different cream tone and a slightly different height, every house with a steep soft grey blue slate roof with rounded edges, one or two small round-topped roof windows and one short chubby chimney. Few, big, simple windows in even rows: tall windows with calm dusty blue glass and grey blue shutters. Some lower windows have one simple long flower box with a row of soft round red blossoms. Simple wide rounded doors in grey blue at the bottom. The whole row stands on one perfectly straight ground line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no signs, no lamps, no ground, no sky, no shadow, no flags, no animals, no people, no faces, no text.
```

### Fönstret och blomlådan

`kritans-resa-paris-lager/scene-03`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly two separate things for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture, both seen exactly straight from the front. Left, very large: one wide open window with a tall opening that is wider than it is high, a thick cream white frame, a calm plain dark dusty blue room behind it with nothing in it, a pair of grey blue wooden shutters folded wide open, one on each side, each shutter with only four broad soft slats, and a thick, deep, straight cream stone window sill along the whole bottom. The window is completely empty. Right: one long low flower box in grey blue wood, about four times as wide as it is tall, full of one kind of flower: one thick even row of big soft round bright red blossoms with a few big simple rounded green leaves between them, the blossoms standing up only a little over the edge of the box. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no curtains, no wall, no shadow, no animals, no faces, no text.
```

### Kaféet

`kritans-resa-paris-lager/scene-04`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly four separate things for layering in a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture, all seen exactly straight from the side. 1) one small round café table: a thin round light cream table top seen from the side as a flat oval, one straight dark teal leg in the middle and a simple round flat foot. Nothing on the table. 2) one simple café chair turned to the right, with a rounded back in warm red and cream woven in only a few broad simple stripes, a round seat and four slim straight legs in warm honey wood. 3) the same café chair turned to the left. 4) one low, wide, simple cream white plate with one big, plump, golden brown croissant on it, the croissant with only five big soft rounded folds, much bigger than in real life. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no cups, no cloth, no ground, no shadow, no animals, no faces, no text.
```

### Träden, häcken och lyktan

`kritans-resa-paris-lager/scene-05`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly four separate things for layering in a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture, all standing straight up with flat bottoms, seen straight from the side. 1) one big friendly chestnut tree with a straight short thick warm brown trunk and one very big, wide, round, soft crown of big simple rounded leaf shapes in fresh teal green, with seven round, light yellow green balls with short soft rounded spikes hanging clearly in the crown. 2) one simple park tree with a slim straight grey brown trunk and one tall, smooth, egg-shaped crown in soft teal green. 3) one long low clipped hedge, a smooth rounded box shape about three times as wide as it is tall, in deep soft teal green. 4) one tall old-fashioned street lamp: one slim straight dark blue grey post with a rounded foot and one simple lantern with warm cream yellow glass on top. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no animals, no faces, no text.
```

### Karusellen

`kritans-resa-paris-lager/scene-06`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly three separate parts of one friendly old merry-go-round for a toddler picture book, one above the other, well apart, not touching, all completely inside the picture, all centred, all seen exactly straight from the side at eye level. Top, very large: the round pointed roof like a wide low tent, with wide even vertical stripes in warm red and cream white that meet in the point, one golden ball on the very top, and along the lower edge one straight band in gold with a row of big soft rounded scallops in red and cream. Middle: the thick round middle pillar alone, a short wide cylinder in cream white with three large simple rounded panels in soft light blue with gold edges. Bottom: the round floor alone, a very wide, low, flat drum seen from the side, with a cream white top edge and a red side with a row of golden round dots. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no horses, no poles, no ground, no shadow, no flags, no animals, no people, no faces, no text.
```

### Trähästarna

`kritans-resa-paris-lager/scene-07`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light green background. Draw a sheet with exactly three separate wooden merry-go-round horses for a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture, all seen exactly from the side and all facing left, all in exactly the same pose: a chubby, round, friendly toy horse in a gentle gallop with the front legs bent forward and the hind legs stretched back, a short thick neck, a round soft head, a simple smooth mane and a full simple tail. They are clearly painted wooden toys. Horse 1: cream white body, golden yellow mane and tail, a red saddle. Horse 2: soft light blue body, cream white mane and tail, a golden yellow saddle. Horse 3: warm soft pink body, cream white mane and tail, a light blue saddle. The faces are blank: no eyes, no mouths, no nostrils. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no poles, no platform, no reins, no shadow, no people, no text.
```

### Tornet

`kritans-resa-paris-lager/scene-08`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw one single object for a toddler picture book, seen exactly straight from the front, perfectly symmetrical, completely inside the picture, filling almost the whole height: one very tall, slender iron lattice tower in warm golden brown. It stands on wide sturdy legs that curve inwards and upwards and meet high up, with one big soft round open arch between the legs at the bottom, where you can see the white background straight through. Above the legs one simple wide level platform, then two slimmer legs that come closer together, one more smaller platform, and then one long slender column that gets thinner and thinner up to a small rounded top and one thin straight spire. The whole tower is filled with one calm, simple, regular pattern of big criss-crosses in a slightly lighter brown on the darker brown, only a few big crosses, all in one tone. Large simple shapes, few details, friendly and clean. NO outlines, no dark contour lines, no white rims, no flag, no lights, no ground, no clouds, no shadow, no people, no text.
```

### Fikapausens saker

`kritans-resa-paris-lager/scene-09`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly four separate things for a toddler picture book, in one row, well apart, not touching, all completely inside the picture, seen straight from the side. 1) large: one plump, soft, golden brown croissant lying down, a clear crescent shape with both tips pointing down, with only seven big soft rounded folds, a lighter golden top. 2) large: one closed chestnut fruit, a round light yellow green ball with short, thick, soft, rounded spikes all around, with one narrow opening down the middle where a little of the shiny dark brown nut can be seen. 3) large: the same fruit wide open, the two light green halves of the shell folded apart like a bowl with a soft cream white inside, empty, with no nut in it. 4) smaller: one round, smooth, shiny, warm dark brown chestnut nut with one big soft light spot and a pale beige patch at the bottom. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no leaves, no plate, no ground, no shadow, no animals, no faces, no text.
```
