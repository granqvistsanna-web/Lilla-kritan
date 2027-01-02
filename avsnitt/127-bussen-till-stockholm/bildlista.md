# Bildlista – Avsnitt 127 Bussen till Stockholm

Allt som hör till Stockholm är nytt. Bilderna är gjorda i Flow, 0 krediter, två varianter av varje, 2026-12-27. **Modellen angavs inte i något av anropen**, så alla 15 bildjobben gick på Flow-verktygets dåvarande standardval, som enligt verktygets kod var Nano Banana 3 och inte 2.1. **Sanna godkände bilderna 27/12** (*"nej de ser bra ut"* på frågan om de skulle göras om). Nya bilder görs med `model: "Nano Banana 2.1"` i varje anrop. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Lagren är utan konturer, i stora släta former med svagt kritkorn. Översikt: [`kontaktark.jpg`](kontaktark.jpg).

**Sanna 27/12 om djuren:** *"bäver need 2 ears"* och *"make inner white lines thinner mre seamless"*. Ingen vit kant alls inne i djuret, bara den tunna kritlinjen mellan delarna, med katten i 124 som mått. Ytterkanten runt hela djuret är kvar (`dockor/bygg.py`).

| # | Typ | Vad | Flow | Val |
|---|---|---|---|---|
| 1 | Djur, förlaga | koltrasten i profil åt vänster, näbben gul | `kritans-resa-stockholm-djur` 1 | ☑ v1 (rund och lugn, tydlig näbb) |
| 2 | Djur, förlaga | bävern i profil åt vänster | `kritans-resa-stockholm-djur` 2 | ☑ v2 (låg och lång kropp, tydlig platt svans) |
| 3 | Djur, dockark | koltrasten i delar, näbben i två halvor (öppen och stängd) | `kritans-resa-stockholm-ark` 1 | ☑ v1 (hela former). Undernäbben är skild från den övre i klippningen, ögats gula ring är målad i kod och vingen mörkare |
| 4 | Djur, dockark | bävern i delar. **Två öron**, det bortre bakom huvudet (Sanna 27/12: *"bäver need 2 ears"*) | `kritans-resa-stockholm-ark` 2 | ☑ v1 (bred paddelsvans, nosspringa som tänderna sitter under) |
| 5 | Djur, närbild | bäverns ansikte med de två orange framtänderna: dockans eget huvud, stort | ingen egen bild | ☑ |
| 6 | Fikapausen | ~~den lilla bävern som simmar~~ | borttagen 27/12, hyddan blev tåget | – |
| 7 | Bakgrund | klar blå himmel, öppet vatten, en ö med tallar långt bort. Speglas skarvfritt | `kritans-resa-stockholm-lager` 1 | ☑ v1 (lugnast vatten) |
| 8 | Lager | ockragula hus med gröna tak, också blekta långt bort | `kritans-resa-stockholm-lager` 2 | ☑ v1 |
| 9 | Lager | björken, björken som lutar, tallen, gatlyktan | `kritans-resa-stockholm-lager` 3 | ☑ v2 |
| 10 | Lager | grå klippor, stenar och grästuvan. Smultronen mellan stenarna är borttagna 28/12 | `kritans-resa-stockholm-lager` 4 | ☑ v1, gräset ur v2 |
| 11 | Lager | den gröna kiosken och bullen på ett fat | `kritans-resa-stockholm-lager` 5 | ☑ v2 |
| 12 | Globen | det vita klotet med svagt rutmönster, och ett litet hus att mäta mot | `kritans-resa-stockholm-lager` 6 | ☑ v1 |
| 13 | Färjan | den gula färjan från sidan. Stävarna är borttagna i klippningen, så att bussen kan rulla rakt ombord. Sidan och räcket utanför bussfönstret är gjorda ur samma bild | `kritans-resa-stockholm-lager` 7 | ☑ v2 (plant däck, styrhytten högt på två ben) |
| 14 | Lager | öar med klippor och tallar, tre storlekar | `kritans-resa-stockholm-lager` 8 | ☑ v1 |
| 15 | Slutet och introt | Stadshuset: rött tegel, tornet med tre kronor. Också ikonen | `kritans-resa-stockholm-lager` 9 | ☑ v1 (stora kronor) |
| 16 | Fikapausen | kanelbullen (28/12 på ett fat, `bulle-fika.png`), smultronen (bytta mot dalahästen 28/12) och högen av pinnar hos bävern (hyddan, borttagen ur pausen 27/12) | `kritans-resa-stockholm-lager` 10 | ☑ v1 (lugnast hydda, störst bär) |
| 17 | Lager | koltrastens björkgren och en tät lövklunga | `kritans-resa-stockholm-gren` 1 | ☑ grenen v2 (rak, så att trasten står stadigt), lövklungan v1 (rund runt om) |
| 18 | Kod | kajen, parkens kulle, bäverns häll och rampen, i lagrens färger och med samma korn | [`lager/rita.py`](lager/rita.py) | ☑ |
| 19 | Kod | gungningen på färjan, solblänket på klotet och kronorna, molnskuggan, ringarna och svansplasket | `stopp/src/stockholm.rs` |  |
| 20 | Nallen | tittar, ler, vinkar och gungar (`gungar`) | seriens klipp, inget nytt |  |
| 22 | Fikapausen | **tunnelbanetåget** i stället för hyddan (Sanna 27/12: *"Tunnelbanetåget"*), även i återblicken | `kritans-resa-stockholm-taget` 1 | ☑ v1 (jämna fönster, tydlig dörr). `lager/tag.png` |
| 23 | Kod | stadens strand och kaj, bullarna på fat i kiosken, tunnelns kulle | [`lager/rita.py`](lager/rita.py) | ☑ |
| 24 | Lager | **husraden med kyrkan**, den andra husraden i Gamla stan: staden är sammanhängande på två djup (Sannas krav 28/12) | `kritans-resa-stockholm-krav` 1 | ☑ v1 (rena former). `lager/gamlastan.png` |
| 25 | Fikapausen | **dalahästen** i stället för smultronen (Sanna 28/12), även i återblicken | `kritans-resa-stockholm-krav` 2 | ☑ v1 (tydlig sadel). `lager/dalahast.png` |
| 26 | Fikapausen | **tunnelbanetåget**, större och med fler detaljer, ersätter nr 22 | `kritans-resa-stockholm-krav` 3 | ☑ v2 (klarblått, hela hjul). `lager/tag.png` |
| 27 | Kod | kiosken med högre lucka, i grönt och faluröd, och bullen på fat | [`lager/rita.py`](lager/rita.py) | ☑ |
| 28 | Lager | kafémannen (130) och kafékvinnan (126) bakom kioskernas diskar | finns i andra resor, inget nytt | ☑ |
| 21 | Miniatyr | bävern stor med en gren | ny, görs när Sanna har sett filmen | ☐ |
| 29 | Fikapausen | **tunnelbanestationen** med valvet, perrongen och ett blått tåg med två vagnar, även i återblicken (Sanna 2027-01-02: *"make it look more like tunnelbana"*) | `kritans-resa-stockholm-tunnelbana` 1–3 | ☑ station v1, tåg v2, tom station v1. Läggs ihop till `lager/tunnelbana.png` (och `tb-station`, `tb-fram`, `tb-tag`) av `tunnelbana` i `lager/klipp.py`. Ersätter `lager/tag.png` och tunneln i kullen |

Klippningen: `python3 lager/klipp.py`, `python3 lager/rita.py`, `python3 dockor/bygg.py`, `python3 intro/bygg.py`, sedan `python3 produktion/kritans-resa/stopp/klipp-stockholm.py` till filmens media.

## Prompterna

### Koltrasten, förlaga

`kritans-resa-stockholm-djur/scene-01`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book common blackbird, a small songbird, seen exactly from the side, facing left, standing calmly on two short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, soft, round egg-shaped body in warm soft charcoal, a dark brownish grey, never pure black, with one big simple rounded wing in a slightly lighter charcoal, and a rather long, straight, rounded tail in charcoal pointing gently upwards. A big round head in profile in the same charcoal, close to the body with hardly any neck, with a short, straight, soft, rounded, bright golden yellow beak, closed. Two short, simple legs in dark warm brown with a simple foot with three soft rounded toes; the far leg is a little darker and behind. The face is blank: no eyes, no eye ring, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. No ground, no branch. Plain light pink background, nothing else in the picture.
```

### Bävern, förlaga

`kritans-resa-stockholm-djur/scene-02`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book beaver, seen exactly from the side, facing left, standing calmly on four very short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One big, plump, round, low body in warm chestnut brown with a softer lighter brown belly edge. A big round head in profile with a short, wide, soft, rounded muzzle in lighter honey brown and one rounded dark brown nose at the tip, and one very small round ear high up at the back of the head. Short simple legs in the same chestnut brown with soft rounded darker brown paws, the hind paw longer; the two far legs are a little darker and sit behind the body. A big, wide, flat, oval, paddle-shaped tail in dark cocoa brown lying straight back behind the body, with only three broad soft slightly lighter crossing lines. The face is blank: no eyes, no pupils, no mouth line, no smile, no teeth, no cheeks, no whiskers. No clothes, no accessories, no stick. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

### Koltrasten, dockark

`kritans-resa-stockholm-ark/scene-01`

```prompt
Character parts sheet for the same cartoon blackbird puppet as in the first reference image, exactly the same crayon style, dark warm charcoal colors and line. Use the second reference image only for the layout of a part sheet. Exactly seven separate paper sticker parts, laid out with wide empty space between them, not touching, each part with a thin white sticker rim. Top row, from left to right: 1. a big round head in profile facing left with a short round neck stub below, WITHOUT any beak, dark warm charcoal, never pure black. 2. one plump, smooth, egg-shaped body in the same charcoal, lying slightly tilted with the chest to the left, complete and closed all the way around, without head, wing, tail or legs. 3. one long, straight, rounded tail in the same charcoal. Bottom row, from left to right: 4. the upper half of a beak: a soft rounded bright golden yellow wedge with its tip pointing left. 5. the lower half of the beak: a thinner soft rounded golden yellow wedge with its tip pointing left. 6. one short, simple leg in dark warm brown with a foot with three soft rounded toes pointing left. 7. one big simple rounded wing in a slightly lighter grey charcoal, pointing to the right. The face is blank: no eyes, no eye ring, no mouth line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. Plain light pink background, no text, no numbers, nothing else in the picture.
```

### Bävern, dockark

`kritans-resa-stockholm-ark/scene-02`

```prompt
Character parts sheet for the same cartoon beaver puppet as in the first reference image, exactly the same crayon style, warm chestnut brown colors and line. Use the second reference image only for the layout of a part sheet. Exactly seven separate paper sticker parts, laid out with wide empty space between them, not touching, each part with a thin white sticker rim. Top row, from left to right: 1. a big round head in profile facing left with the light tan muzzle and the dark brown nose, WITHOUT ears and WITHOUT teeth. 2. one plump, long, low, bean-shaped body lying level, chestnut brown with a lighter tan belly along the lower edge, complete and closed all the way around, without head, legs or tail. 3. one broad, flat, long oval paddle tail in dark grey brown, lying level, with a few very faint simple crayon lines. Bottom row, from left to right: 4. one short, simple, rounded front leg in chestnut brown with a small dark brown paw pointing left. 5. one short, thick back leg with a rounded thigh in chestnut brown and a long flat dark brown foot pointing left. 6. one small round ear in chestnut brown with a darker brown inside. 7. two long front teeth side by side, one small sticker, bright warm orange, flat and rounded at the bottom. The face is blank: no eyes, no mouth line, no whiskers, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single hairs, no small details. Plain light green background, no text, no numbers, nothing else in the picture.
```

### Bakgrunden

`kritans-resa-stockholm-lager/scene-01`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain. Draw only an empty background plate for a toddler picture book, seen straight from the side: calm open water in a friendly archipelago on a clear early summer day. The upper half is sky: a smooth soft gradient from clear bright blue at the top to pale creamy blue near the horizon, with nothing in it, no clouds, no sun, no birds. Low on the horizon one long, low, soft, even strip of far-away islands with rounded blue green treetops, only a thin band. The whole lower half is open calm water in a clear friendly medium blue with a hint of turquoise, with only a few big, soft, long, level, very faint lighter bands in almost the same blue. The horizon is perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No houses, no boats, no rocks, no waves with foam, no reflections. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### Husraden

`kritans-resa-stockholm-lager/scene-02`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw one single wide object for layering in a toddler picture book: one long row of six old Nordic city town houses standing wall to wall, seen exactly straight from the front, all completely inside the picture. Plain smooth plaster walls in warm ochre yellow, golden ochre, soft apricot ochre and one in soft terracotta rose, each house a slightly different ochre tone and a slightly different height, every house with a simple rounded roof in soft copper green, some roofs steep and some with a soft rounded stepped or curved gable, one or two small round-topped roof windows and one short chubby chimney. Few, big, simple windows in even rows: tall windows with calm dusty blue glass and a plain cream white frame, no shutters. Simple wide rounded doors in dark green at the bottom. The whole row stands on one perfectly straight ground line. Large simple shapes, few details, like a big paper cut-out. NO outlines, no dark contour lines, no white rims, no signs, no lamps, no flower boxes, no ground, no sky, no shadow, no flags, no animals, no people, no faces, no text.
```

### Träden och gatlyktan

`kritans-resa-stockholm-lager/scene-03`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw a sheet with exactly four separate things for layering in a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture, seen straight from the side. 1) one friendly tall birch tree standing straight: a slim cream white trunk with only five short soft dark grey marks, and one big, soft, airy, rounded crown of a few big rounded shapes in fresh light spring green. 2) one birch tree that leans clearly to the left in one long gentle curve, a slim cream white trunk with four short soft dark grey marks, growing from the lower right and bending out to the upper left, with a soft rounded light green crown hanging out to the left. 3) one tall simple pine tree: a straight slim warm reddish brown trunk, bare below, with three wide, flat, soft, rounded cloud-shaped clumps of deep blue green needles at the top. 4) one tall old-fashioned street lamp: one slim straight dark green post with a rounded foot and one simple lantern with warm cream yellow glass on top. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no animals, no faces, no text.
```

### Klipporna

`kritans-resa-stockholm-lager/scene-04`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw a sheet with exactly five separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all with flat bottoms, seen straight from the side. Top row, two things: 1) very wide: one long, low, smooth, rounded slab of bare grey rock polished by ice, gently sloping like the back of a whale, in warm light grey with one or two broad soft slightly pinkish grey bands, four times as wide as it is tall. 2) one bigger, higher, rounded grey rock hill with two soft broad steps and one soft patch of green moss on top. Bottom row, three things: 3) one small group of three smooth rounded grey stones. 4) one wide soft low tuft of simple broad fresh green grass blades. 5) one low clump of five smooth rounded grey stones with fresh green three-lobed leaves and small round bright red berries growing up between the stones, six big simple berries. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no water, no shadow, no animals, no faces, no text.
```

### Kiosken

`kritans-resa-stockholm-lager/scene-05`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw a sheet with exactly two separate things for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture, both seen exactly straight from the front. Left, very large: one small friendly old park kiosk, a little six-sided wooden hut in deep leaf green with a few broad upright boards, a soft pointed roof in a lighter copper green with one small round ball on top and a row of a few big soft rounded scallops along the edge, and one big wide open serving hatch in the middle with a calm plain warm cream yellow inside and a wide, thick, light wooden counter board in front of it. The hatch and the counter are completely empty. Flat straight bottom. Right: one low, wide, simple cream white plate seen exactly from the side with one big, plump, golden brown Swedish cinnamon bun on it, a soft round bun with a clear thick spiral swirl and a few big white grains of pearl sugar on top, much bigger than in real life. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no sign, no awning, no ground, no shadow, no animals, no people, no faces, no text.
```

### Globen

`kritans-resa-stockholm-lager/scene-06`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw a sheet with exactly two separate things for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture, both seen exactly straight from the front. Left, very large, filling almost the whole height: one enormous perfectly round smooth white building shaped like a ball, a complete circle, only a small flat piece cut off at the very bottom where it stands. It is clean soft white with a very gentle cool light grey blue shade along the lower right edge, and one calm, regular, very faint pattern of a few big curved squares in pale grey, like the lines on a globe, hardly visible. No windows, no doors, no signs. Right, small: one little town house in warm ochre yellow with a simple copper green roof, one dark green rounded door and three simple dusty blue windows with cream frames, flat straight bottom. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no logo, no letters, no ground, no sky, no shadow, no animals, no people, no faces, no text.
```

### Färjan

`kritans-resa-stockholm-lager/scene-07`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw one single very wide object for a toddler picture book, seen exactly straight from the side at eye level, completely inside the picture: one friendly, simple, bright warm yellow car ferry, long and low, about four times as long as it is tall. A long flat yellow hull with a perfectly straight, level, open, empty car deck along the whole length, the bottom edge of the hull straight, with one broad dark blue band along the waterline. Along the deck runs one simple low yellow railing with a few wide even upright posts and one top bar; you can see the white background straight through between the posts. In the exact middle of the ferry one small, friendly wheelhouse in cream white stands high up on two tall slim yellow legs like a bridge over the deck, so that a bus can drive underneath: the space under the wheelhouse is completely open and empty and the white background is seen through it. The wheelhouse has three big simple dusty blue windows, a yellow roof and one short red funnel. Both ends of the deck are open, no railing at the ends, no ramps. Large simple shapes, few details, like a chubby wooden toy. NO outlines, no dark contour lines, no white rims, no cars, no water, no lifebuoys, no flags, no anchor, no shadow, no people, no faces, no letters, no text.
```

### Öarna

`kritans-resa-stockholm-lager/scene-08`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw a sheet with exactly three separate small islands for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all with perfectly flat straight bottoms, seen straight from the side. Top, very wide: 1) one long low island of smooth rounded light grey rock with soft green grass on top and a group of five tall simple pine trees with reddish brown trunks and flat rounded blue green crowns, and one birch with a light green crown. Bottom row: 2) one smaller low island of smooth rounded grey rock with two pine trees and a little soft green grass. 3) one very small bare island, only two smooth rounded grey rocks with one small tuft of green grass. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no houses, no boats, no water, no waves, no shadow, no animals, no people, no faces, no text.
```

### Stadshuset

`kritans-resa-stockholm-lager/scene-09`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain white background. Draw one single object for a toddler picture book, seen exactly straight from the front, completely inside the picture: one big friendly old city hall by the water in warm red brick. On the right side stands one tall, sturdy, square red brick tower, very slightly narrower towards the top, much taller than the rest, with a few narrow simple window slits. On top of the tower stands one small open lantern of slim columns in soft copper green with a small rounded copper green roof, and at the very top one thin golden rod carrying three simple big golden crowns close together, two beside each other and one in the middle a little higher, clearly visible, bigger than in real life. To the left of the tower stretches one long, low, calm red brick building about twice as wide as the tower, with a simple low copper green roof, one even row of tall rounded windows in dusty blue, and at the bottom a row of simple wide open round arches in cream and darker red. Everything stands on one perfectly straight ground line. Large simple shapes, few details, the brick only as a very few faint soft marks. NO outlines, no dark contour lines, no white rims, no flags, no statues, no signs, no clock, no ground, no water, no sky, no shadow, no people, no text.
```

### Fikapausens tre saker

`kritans-resa-stockholm-lager/scene-10`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw a sheet with exactly three separate things for a toddler picture book, in one row, well apart, not touching, all completely inside the picture, seen straight from the side. 1) large: one plump, soft, golden brown Swedish cinnamon bun seen from the front, a big round swirl with one clear thick spiral of only two and a half turns, a slightly darker cinnamon brown line between the turns, and nine big white grains of pearl sugar on top. 2) large: three big, ripe, bright red wild strawberries hanging from one thin, curved, fresh green stalk, each berry a soft rounded cone with a few big pale yellow seeds and a small green star of leaves at the top, each on its own short thin stem, and two big simple green three-lobed leaves at the bottom of the stalk. 3) very large: one beaver lodge, a big, wide, round, dome-shaped heap of thick short brown sticks laid criss-cross, in three close warm brown tones, only about twenty big simple sticks, a flat straight bottom, a few stick ends poking out along the edge. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no plate, no ground, no water, no shadow, no animals, no faces, no text.
```

### Björkgrenen

`kritans-resa-stockholm-gren/scene-01`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw a sheet with exactly two separate things for layering in a toddler picture book, one above the other, well apart, not touching, both completely inside the picture, seen straight from the side. Top: one long, thick, sturdy, almost straight and almost level birch branch, cream white with seven short soft dark grey marks, thickest at the right end and slowly thinner towards the rounded left end, with the whole upper side bare and smooth so that a small bird can stand on it, and only three small groups of big simple rounded fresh light green leaves hanging down from the underside near the left end. Bottom: one big, dense, wide, soft, rounded bunch of birch leaves in fresh light spring green, about twice as wide as it is tall, made of big simple rounded leaf shapes in three close green tones, no trunk and no branch visible. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no bird, no ground, no shadow, no animals, no faces, no text.
```

### Husraden med kyrkan

`kritans-resa-stockholm-krav/scene-01` (Nano Banana 2.1)

```prompt
Use the reference for the drawing technique, the colours and the house style: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw one single continuous row of old Stockholm old town houses for layering in a toddler picture book, seen exactly straight from the front, completely inside the picture, all standing wall to wall with no gaps on one perfectly flat straight bottom line. From left to right eight narrow tall houses in different heights and widths: ochre yellow, deep rust red, pale apricot, warm orange, one slender church with a cream wall, a tall square tower and a pointed dark copper green spire with a small golden ball at the top, soft pink, ochre yellow, rust red. Some have stepped gables, some have rounded gables, some have soft copper green hipped roofs with small dormers and chimneys. Even rows of simple dusty blue windows with thin cream frames, and simple dark green arched doors on the ground floor. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no signs, no text, no flags, no street, no water, no trees, no people, no shadow on the ground.
```

### Dalahästen

`kritans-resa-stockholm-krav/scene-02` (Nano Banana 2.1)

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes, flat colours with two or three close tones per shape, soft light from the upper left, subtle paper grain, plain light blue background. Draw one single very large object for a toddler picture book, completely inside the picture, seen exactly straight from the side, facing right: one friendly traditional Swedish carved and painted wooden toy horse. Sturdy simple carved body with a short thick arched neck, a rounded head with a blunt muzzle and two small pointed ears, a smooth rounded rump without any hanging tail, and four straight sturdy legs, all four clearly separated with the background visible between front and back legs, flat straight feet. The wood is painted bright warm red. A painted saddle in white, leaf green, blue and golden yellow with a scalloped lower edge and one simple big flower, a painted harness band across the chest with leaf green and white scallops and small yellow dots, a painted bridle on the head in white and yellow, a painted mane of broad soft green and white strokes along the neck, and small green bands above the feet. One simple dark eye dot. The painted pattern is made of large clear simple shapes. No rider, no ground, no shadow, no text, no other objects.
```

### Tunnelbanetåget, större

`kritans-resa-stockholm-krav/scene-03` (Nano Banana 2.1)

```prompt
Use the reference for the drawing technique, the colours and the style: soft wax crayon and oil pastel shapes, flat colours with two or three close tones per shape, subtle paper grain, plain light pink background. Draw one single very large underground train car for a toddler picture book, completely inside the picture, seen exactly straight from the side, facing right, a little more detailed than the reference and taller, about twice as long as it is high. Bright blue body with one broad cream white stripe below the windows, a rounded sloping front at the right end with one big slanted driver window and two round warm yellow headlights, straight flat rear end at the left. Four big rounded windows with warm yellow light and thin light frames, two pairs of light blue sliding doors, each door with its own tall window and a thin gap in the middle. A slightly raised darker blue roof with two low rounded boxes on top. A dark grey undercarriage with four large clearly round wheels with light grey hubs in two pairs, and a small coupling at the front. Large clear simple shapes. No logo, no letters, no numbers, no text, no people, no faces, no rails, no ground, no shadow.
```

### Tunnelbanestationen, förlagan med tåget (`original/16-tunnelbana-forlaga.jpeg`: den som valdes, valvets insida mäts i den)

`kritans-resa-stockholm-tunnelbana/scene-01` (Nano Banana 2.1)

```prompt
Use the reference only for the drawing technique and the blue train: soft wax crayon and oil pastel shapes, flat colours with two or three close tones per shape, soft light from the upper left, subtle paper grain, plain light lilac background. Draw one single very large picture-book object for toddlers, completely inside the picture, seen exactly straight from the side: an underground metro station as one wide arch shape, like a cave cut out with scissors, wider than it is tall (about 3 to 2), with a smooth rounded top and a completely flat bottom. The thick outer edge of the arch is warm grey-brown rock. Inside the arch is the vaulted ceiling of raw bedrock painted soft warm terracotta and apricot, with a few large soft uneven rock facets and four simple round warm lamps hanging in a row from the ceiling. On the track stands a long clear blue metro train seen exactly from the side, filling the whole width inside the arch from edge to edge and continuing into the rock at both sides, with one long straight row of big warm yellow lit windows and three pairs of light blue sliding doors, a flat straight roof and one cream stripe. In front of the train, along the whole flat bottom, runs a light grey station platform with a straight edge and one yellow safety line, and one simple wooden bench stands on the platform at the left. The train wheels are hidden behind the platform. Large simple clear shapes, few details. No people, no animals, no signs, no letters, no numbers, no logos, no text.
```

### Tunnelbanetåget med två vagnar (`original/17-tunnelbana-tag.jpeg`)

`kritans-resa-stockholm-tunnelbana/scene-02` (Nano Banana 2.1)

```prompt
Use the reference only for the drawing technique and the colours of the train: soft wax crayon and oil pastel shapes, flat colours with two or three close tones per shape, soft light from the upper left, subtle paper grain, plain light lilac background. Draw one single very long object for a toddler picture book, completely inside the picture, seen exactly straight from the side, facing right: one modern underground metro train made of two connected cars, about six times as long as it is tall. Clear blue metal body with a flat straight roof, one long straight even row of big rounded warm yellow lit windows, and on each car two pairs of light blue sliding doors that go all the way down, one cream stripe below the windows. Both far ends of the train are almost vertical and gently rounded, each end with one front window and one round yellow headlight. A dark narrow flexible joint between the two cars. Small dark wheels close together under the floor. No buffers, no pantograph, no wires, no rails, no platform, no ground, no shadow, no people, no signs, no letters, no numbers, no logos, no text, no other objects.
```

### Stationen utan tåg (`original/16-tunnelbana-station.jpeg`), redigerad ur förlagan

`kritans-resa-stockholm-tunnelbana/scene-03` (Nano Banana 2.1)

```prompt
Edit Image 1. Keep everything exactly the same: the grey-brown rock arch, the terracotta and apricot rock wall, the four hanging round lamps, the grey platform with the yellow line, the wooden bench, the plain lilac background, the same framing, the same positions and sizes. The ONLY change: REMOVE the blue train completely. Where the train was, the same terracotta and apricot rock wall simply continues straight down to the back edge of the platform, a little darker and calmer towards the bottom, with the two dark round tunnel openings at the far left and far right continuing down to the platform. No train, no rails in front, no people, no signs, no text.
```
