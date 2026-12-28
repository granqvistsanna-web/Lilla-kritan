# Bildlista – Avsnitt 130 Bussen till Washington

Manuset är godkänt av Sanna 2026-12-27. Prompterna står längst ner, i samma stil som [124:s bildlista](../124-bussen-till-paris/bildlista.md). Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Lagren ska vara utan konturer, i stora släta former med svagt kritkorn.

**Varje jobb i Google Flow får `model: "Nano Banana 2.1"` utskrivet** (Sanna 27/12: *"sluta använda 3 du måste använda modell 2.1"*) och `max_credits: 0`. Högst två jobb i kön åt gången.

**Ingen vit kant inne i djuren** (Sanna 27/12): dockarken beställs med vit kant bara runt varje dels ytterkant, och delarna läggs i `sjalvkant` mot allt de kan ligga över. Provbild per docka i vila och i två ytterlägen.

| # | Typ | Vad | Val |
|---|---|---|---|
| 1 | Djur, förlaga och dockark | tvättbjörnen i profil åt vänster, på fyra ben: kropp, huvud med mask, randig svans, framben och bakben. Framtassarna som egna delar, till vattnet och nöten. Också hoprullad på sidan, blundande, till trädets hål | ☐ |
| 2 | Djur, förlaga och dockark | gåsen i profil åt vänster: brun kropp, lång svart hals med vit kind, ett ben. Också simmande, utan ben | ☐ |
| 3 | Djur, en bild | gåsungen i profil åt vänster, gul och dunig, gående. Också simmande. Kopieras till tre | ☐ |
| 4 | Bakgrund | blå himmel, grön gräsmatta, mörkgrön trädrand. Speglas skarvfritt | ☐ |
| 5 | Lager | gatan vid vägen in: låga hus i rött tegel med trappor, lönnar (två storlekar), gatlykta, kiosken med kafémannen och pannkakorna (28/12) | ☑ |
| 6 | Lager | parken: höga träd, det stora trädet med hål i stammen, bäcken med runda stenar, nöten | ☐ |
| 7 | Vita huset | det vita huset rakt framifrån med den runda delen med pelare, fönster i två rader, låg häck, fontänen. Ingen flagga, inget staket. Också ikonen | ☐ |
| 8 | Lager | gräset vid gåsen: högt gräs i kanten, den lilla runda dammen | ☐ |
| 9 | Tornet | det höga, vita, spetsiga tornet, slätt. Den långa smala dammen med träd på båda sidor. Trädkronor som skymmer tornet | ☐ |
| 10 | Fikapausen | pannkakan (en trave med en klick), skolbussen (med och utan barn) och raketen, `lager/original/skolbuss-v2.jpeg` och `raket-v1.jpeg` (Flow 28/12) | ☑ |
| 11 | Kod | spegelbilden av tornet (vänds, krusas, går sönder i bitar och sätts ihop), krusningarna, plumsen, fontänens stråle, sirapen som rinner, barnen i skolbussen, raketens eld och rök, månen |  |
| 12 | Nallen | tittar, ler och vinkar (`arm`). Seriens klipp, inget nytt |  |
| 13 | Karta | introts världskarta: vägen till USA. Kolla att Nordamerika syns i 124:s karta | ☐ |
| 14 | Miniatyr | tvättbjörnen stor med tassarna i vattnet | ☐ |

## Klippningen

- **Pannkakorna** läggs på det gräddvita fatet från samma ark (`fika`) och blir en enda bild. Den används i kiosken, i fikapausen och i återblicken.
- **Bakgrundens himmel** beskärs, så att gräset börjar högst 560 px ner i fönsterbilden (`HORISONT`). Annars hamnar den långa dammen och tornets fot i trädranden. `klipp-washington.py` stannar om det inte stämmer.

## Prompterna

Skrivna av [`lager/prompter.py`](lager/prompter.py), som också ger [`lager/prompter.json`](lager/prompter.json) med modell, format och referensbilder. Alla: Nano Banana 2.1, 2 varianter, 0 krediter.

### Tvättbjörnen, förlaga

Jobb `tvattbjorn-forlaga`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/dockor/katt/original/forlaga-b.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book raccoon, seen exactly from the side, facing left, standing calmly on all four legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One soft, plump, rounded body in warm medium grey with a slightly lighter cream grey belly edge. A big round head in profile in the same warm grey with a short soft pointed cream white muzzle with one small rounded black nose at the tip, one big, simple, soft, dark charcoal brown mask patch over the cheek where the eye would be, with a wide cream white band above it, and two small rounded grey ears with cream white edges. Four short simple legs in slightly darker grey, all the same shape, with soft rounded dark charcoal paws with three small simple toe lines; the two far legs are a little darker and sit behind the body. A long, thick, soft, fluffy, smooth tail that points up and back behind the body in a gentle curve, with five wide even bands, light warm grey and dark charcoal by turns, and a rounded dark tip. The face is blank: no eyes, no pupils, no mouth line, no smile, no whiskers. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No fur strokes. Plain light blue background, nothing else in the picture.
```

### Gåsen, förlaga

Jobb `gas-forlaga`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/dockor/duva/original/forlaga-a.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book Canada goose, seen exactly from the side, facing left, standing calmly on two short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One big, plump, soft, long egg-shaped body in warm soft brown with a pale cream chest and a white rounded rear end under a short, straight, rounded, black brown tail. One big simple rounded folded wing in slightly darker brown with three wide simple soft lighter bands. One long, smooth, gently curved, soft charcoal black neck standing up, with a small round charcoal black head in profile, one big clear simple white cheek patch from the throat up over the cheek, and one short, soft, rounded, charcoal black beak. Two short, simple, dark grey legs with a simple wide webbed foot; the far leg is a little darker and behind. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No single feathers. No ground. Plain light pink background, nothing else in the picture.
```

### Gåsungen, gående och simmande

Jobb `ungar`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/dockor/duva/original/forlaga-a.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, tiny, friendly toddler picture book gosling, a fluffy yellow baby goose. Draw a sheet with exactly two separate pictures of the same gosling, side by side, well apart, not touching, both seen exactly from the side and both facing left. Each gosling is one single flat sticker with one thin white rim only around the outside of the whole bird and no white lines inside it, only thin crayon lines between the parts. A round plump soft body in warm golden yellow with a slightly darker olive yellow back, one tiny rounded wing, a very short neck, a big round soft yellow head and one short, soft, rounded, dark grey beak. Left picture: the gosling walks, with two short dark grey legs with simple wide webbed feet, one foot a little in front of the other. Right picture: the same gosling swims, the same size, the underside of the body is one smooth, wide, almost level curve, and no legs and no feet are visible. The faces are blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No single feathers, no ground, no water, no shadow. Plain light blue background, nothing else in the picture.
```

### Bakgrunden

Jobb `bakgrund`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/lager/original/1-bakgrund.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain. Draw only an empty background plate for a toddler picture book, seen straight from the side: a calm, wide, open park lawn on a clear, bright spring morning. The upper two thirds is sky: a smooth soft gradient from clear strong light blue at the top to pale blue near the horizon, with nothing in it, no clouds, no sun, no birds. Low on the horizon one long, low, soft, even strip of far-away rounded treetops in deep dark green, only a thin band. The lowest third is one open, calm, flat green lawn in fresh warm grass green, almost one single tone, a little lighter near the trees. The horizon is perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No road, no path, no houses, no towers, no water, no cars, no lamps, no signs, no flowers. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### Tegelhusen

Jobb `husrad`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/126-bussen-till-kopenhamn/lager/original/2-tegelhus.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain white background. Draw one single wide object for layering in a toddler picture book: one long row of five old low American town houses standing wall to wall, seen exactly straight from the front, all completely inside the picture. Each house has only two floors, a warm red brick wall in a slightly different calm brick red or reddish brown tone, with only a few single big bricks hinted here and there, a flat straight roof line with one broad simple cream moulding along the top, and a slightly different height. Few, big, simple windows with cream frames and calm dusty blue glass. Each house has one simple rounded door in deep blue or dark green, placed a little above the ground, and one short wide staircase of four simple light grey stone steps going straight down from the door to the ground, with a simple dark grey handrail. The whole row stands on one perfectly straight ground line. Like a big paper cut-out. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Lönnarna och huset med pannkakorna

Jobb `lonnar`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light pink background. Draw a sheet with exactly four separate things for layering in a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture, all standing straight up with flat bottoms, seen straight from the side. 1) one big friendly maple tree with a straight, short, thick, warm grey brown trunk and one very big, wide, soft, round crown in fresh deep green, one connected mass with an uneven softly scalloped edge, and about ten big, simple, clearly star-shaped maple leaves with five points in a slightly lighter green lying flat on the crown. 2) one smaller, younger maple tree with a slim straight trunk and one soft egg-shaped crown in the same greens, with five such star-shaped leaves. 3) one tall old-fashioned street lamp: one slim straight dark blue green iron post with a rounded foot and one big simple round milky cream white glass globe on top. 4) one wide open window seen exactly straight from the front, wider than it is high, with a thick cream white frame, a calm plain warm dark blue room behind it with nothing in it, and a thick, deep, straight cream stone window sill along the whole bottom. The window is completely empty. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Parkens träd, trädet med hål, stenarna och nöten

Jobb `park`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light pink background. Draw a sheet with exactly five separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all with flat bottoms, seen straight from the side. 1) left, very large, filling almost the whole height: one big old friendly tree with one extremely thick, short, wide, straight, warm brown trunk that is almost half as wide as the crown, wide soft roots at the foot, one very big, simple, clean, round, dark brown hole in the middle of the trunk, almost two thirds as wide as the trunk, with a softly lighter brown rounded edge around it, and one wide, low, soft, round, deep green crown on top, one connected mass with an uneven softly scalloped edge. The hole is empty. 2) one tall, straight forest tree with a tall slim grey brown trunk and one high, soft, oval, deep green crown. 3) one low wide row of five smooth rounded grey stones of different sizes lying side by side, like the edge of a brook. 4) one single big smooth rounded grey stone with a little soft green moss on the top. 5) one large, round, simple, warm brown acorn-like nut with a darker brown cap, lying down. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Vita huset

Jobb `vitahuset`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/126-bussen-till-kopenhamn/lager/original/2-tegelhus.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light green background. Draw one single wide object for a toddler picture book, seen exactly straight from the front, perfectly symmetrical, completely inside the picture, about two and a half times as wide as it is tall: one large, friendly, elegant, old white mansion in clean warm white with only very pale blue grey shading. The long flat front has two floors with even rows of tall simple rectangular windows with calm dusty blue glass and white frames, eleven windows across on each floor. In the very middle one big half-round part bulges forward, as high as the house, with six tall, smooth, thick, round white columns standing in front of it from the ground floor up to the roof. A low, straight, simple white railing runs along the whole flat roof, and two short simple white chimneys stand behind it. A low wide base with a few round-arched dark blue windows at the bottom. The house stands on one perfectly straight ground line. Like a big paper cut-out. The roof is completely empty: no flagpole, no flag. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Häcken, fontänen och rabatten

Jobb `hack-fontan`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light pink background. Draw a sheet with exactly four separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all with flat bottoms, seen exactly straight from the side. 1) top, very wide: one long, very low, straight clipped hedge, about eight times as wide as it is tall, a smooth rounded box shape in deep dark green. 2) one low, wide, round garden fountain basin without any water jet: a simple smooth light cream white stone rim, about seven times as wide as it is tall, with a narrow flat oval of calm light blue water visible on the top. 3) one low, wide, rounded flower bed full of big, simple, round, warm red blossoms and a few simple green leaves, about six times as wide as it is tall. 4) one big, wide, heavy park tree with a short thick dark brown trunk and one huge, wide, soft, deep dark green crown that reaches almost to the ground, one connected mass with an uneven softly scalloped edge. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Gräset vid gåsens damm

Jobb `gras`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light pink background. Draw a sheet with exactly four separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all with flat bottoms, seen exactly straight from the side. 1) top left, wide: one dense, wide clump of tall grass, about twice as wide as it is tall, many broad, simple, soft green blades standing up and bending a little outwards. 2) top right: one narrower, taller clump of the same tall grass. 3) bottom left, very wide: one long low strip of short soft fresh green grass, about eight times as wide as it is tall, with a softly wavy top edge of a few broad rounded blades. 4) bottom right: one small low tuft of grass with three simple round yellow dandelions. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Tornet

Jobb `torn`, 3:4, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/126-bussen-till-kopenhamn/lager/original/2-tegelhus.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light green background, tall portrait picture. Draw one single object for a toddler picture book, seen exactly straight from the front, perfectly symmetrical, completely inside the picture, filling almost the whole height: one very tall, slender, completely smooth white stone obelisk tower. It has one straight square shaft that gets only a little thinner towards the top, about nine times as tall as it is wide, and on the very top one short, simple, clean, pointed pyramid tip. Two calm flat sides: a wide front in clean warm white and one narrow strip along the right side in very pale blue grey, all the way up into the tip. Only a few very soft, broad, almost invisible stone lines. No windows, no doors, no lights. It stands on one straight ground line. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Träden vid den långa dammen

Jobb `damm-trad`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light pink background. Draw a sheet with exactly three separate things for layering in a toddler picture book, side by side, well apart, not touching, all completely inside the picture, all standing straight up with flat bottoms, seen exactly straight from the side. 1) very large: one wide row of five old park elm trees standing close together, with five straight dark brown trunks and their soft, wide, deep green crowns grown together into one long, connected, high crown with an uneven softly scalloped top and a level lower edge, so that you can see out between the trunks. 2) one single tall park elm tree with a straight dark brown trunk and one high, wide, soft, vase-shaped deep green crown. 3) one single big soft cluster of deep green leaves without any trunk, wide and rounded, like the hanging outer part of a tree crown. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Trädkronorna närmast bussen vid dammen (omgjorda 27/12)

Jobb `kronor`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/130-bussen-till-washington/lager/original/damm-trad-v2.jpeg`. Vald: v2.

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light pink background. Draw a sheet with exactly two separate leafy tree crowns for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture, without any trunks and without any branches. They are the low hanging lower part of big park trees close to us, seen exactly straight from the side. Each crown is one very wide, soft, cloud-shaped mass with a row of big, round, clearly scalloped leaf clumps hanging down along the whole lower edge, each clump a different size, and a gently rounded top. 1) left: fresh medium leaf green. 2) right: slightly cooler medium green, with a different outline. Soft light from above: the upper side of every round clump is a little lighter green, the underside of every clump is a little darker green, so that the crown reads as many soft round clumps of leaves on top of each other. Clean, crisp lower edge. No streaks, no long strokes, no spots, no black, not very dark. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Fikapausens tre saker

Jobb `fika`, 16:9, referens `/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/124-bussen-till-paris/lager/original/9-fika.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light blue background. Draw a sheet with exactly three separate things for a toddler picture book, in one row, well apart, not touching, all completely inside the picture. 1) very large, seen straight from the side: one chubby stack of four thick, round, soft, golden brown pancakes lying on top of each other, each with a paler cream yellow side, and one simple square pat of light yellow butter on the very top. No syrup and no plate. 2) one low, wide, simple cream white plate seen straight from the side, completely empty. 3) very large, seen flat straight from the front: one big, simple, clear maple leaf with exactly five wide, softly pointed lobes, in fresh warm green, with five broad simple lighter green veins that meet at the bottom, and one long, slim, straight stalk pointing down. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no shadow, no flags, no signs, no animals, no people, no faces, no text.
```

### Skolbussen och raketen (28/12)

I stället för lönnlövet och trädet (Sanna 28/12). Projekten `kritans-resa-washington-skolbuss-raket` och `kritans-resa-washington-skolbuss-barn` i Flow, `Nano Banana 2.1`, 0 krediter. Barnen är en ändring av den valda bussen, så att bussen är exakt densamma, och klipps ut för sig (`python3 lager/klipp.py skolbuss raket`).

### Tvättbjörnen, dockark

Jobb `tvattbjorn-ark`, 16:9, referens `dockor/tvatt/original/forlaga.jpeg`

```prompt
Character parts sheet for the same cartoon raccoon puppet as the reference, exactly the same crayon style, warm grey, cream white and charcoal colors, line and proportions, everything seen exactly from the side, facing left. Each part is a separate flat sticker with one thin white sticker rim only around its own outer edge, on a plain light blue background, all parts spaced well apart and not touching, all completely inside the picture. Exactly six parts. 1) top center, large: the body alone, one plump, smooth, rounded egg shape in warm grey with the lighter cream grey belly edge, complete and closed all the way around also where the head and the legs cover it in the reference, NO head, NO legs, NO tail. 2) top left, large: the head alone in profile facing left, the same round head with the cream white pointed muzzle, the small black nose, the one big dark mask patch and the cream white band above it, complete and rounded at the top and at the neck, NO ears, NO eye, NO mouth line. 3) small: one single small rounded grey ear with a cream white edge, with a plain rounded base for attaching. 4) bottom left: one front leg, slim, straight and upright, with a rounded top for attaching and a small soft hand-like dark charcoal paw with four short rounded fingers pointing left. 5) bottom center: one hind leg, straight and upright, with a big rounded thigh for attaching and a soft rounded dark charcoal paw pointing left. 6) right side, tall: the thick fluffy tail alone, standing up in a soft gentle curve, with the same five wide even light and dark bands and the dark rounded tip, and a plain rounded root at the bottom. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No text, no numbers, no other objects.
```

### Gåsen, dockark

Jobb `gas-ark`, 16:9, referens `dockor/gas/original/forlaga.jpeg`

```prompt
Character parts sheet for the same cartoon Canada goose puppet as the reference, exactly the same crayon style, colors, line and proportions, everything seen exactly from the side, facing left. Each part is a separate flat sticker with one thin white sticker rim only around its own outer edge, on a plain light pink background, all parts spaced well apart and not touching, all completely inside the picture. Exactly four parts. 1) top right, very large: the body alone, one plump, smooth, long egg shape in warm soft brown with the pale cream chest to the left, the white rear end and the short straight black brown tail at the right, complete and closed and evenly rounded all the way around also where the wing, the neck and the legs cover it in the reference, NO wing, NO neck, NO head, NO legs. 2) left, tall: the small round charcoal black head in profile facing left with the big white cheek patch and the short black beak, together with the long, smooth, gently curved charcoal black neck as one single piece, the neck getting a little wider downwards and ending in a plain rounded lower end for attaching, NO eye, NO mouth line. 3) bottom center: the one big simple rounded folded wing, complete, with the three wide soft lighter bands. 4) bottom right: one single short dark grey leg, straight and upright, with a small rounded brown thigh at the top for attaching and a simple wide webbed foot pointing left. Only one leg. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No single feathers. No text, no numbers, no other objects.
```

### Gåsens nacke bakifrån

Jobb `gas-nacke`, 16:9, referens `dockor/gas/original/forlaga.jpeg`

```prompt
Use the reference for exactly the same goose, the same crayon style, colors and proportions. Draw only one picture: only the long neck and the head of the same Canada goose, seen exactly straight from behind, standing straight up: one long, smooth, slim, soft charcoal black neck that gets a little wider at the bottom and ends in a plain rounded lower end, and one small, smooth, round charcoal black head on the top. No white patch, no beak and no face can be seen, everything is charcoal black. One single flat sticker with one thin white rim only around the outside and no white lines inside it. No body, no wings, no legs. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No single feathers, no ground, no shadow. Plain light pink background, nothing else in the picture.
```

### Den lilla tvättbjörnen som sover

Jobb `tvattbjorn-sover`, 16:9, referens `dockor/tvatt/original/forlaga.jpeg`

```prompt
The same cartoon raccoon as the reference, exactly the same crayon style and colors, now fast asleep: lying down on its side, seen from the side, facing left, curled up into one low, soft, round, cosy ball, the head resting low on the front paws, the paws tucked in, and the thick ringed tail curled around the front of the body with the dark tip close to the small black nose. The face is blank: no eyes, no mouth line, no whiskers, only the dark mask patch, the cream white muzzle and the small black nose. The whole animal is one single flat sticker with one thin white rim only around the outside of the whole animal, and no white lines inside it, only thin darker crayon lines between the head, the tail and the body. A smooth, rounded, almost level underside. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No fur strokes, no pillow, no tree, no ground, no shadow. Plain light blue background, nothing else in the picture.
```
