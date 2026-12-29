# Bildlista – Avsnitt 131 Bussen till Brasilia

Listan visar vad manuset kräver och vad som är valt. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Lagren ska vara utan konturer, i stora släta former med svagt kritkorn.

**Varje jobb i Google Flow får `model: "Nano Banana 2.1"` utskrivet** (Sanna 27/12: *"sluta använda 3 du måste använda modell 2.1"*) och `max_credits: 0`. Högst två jobb i kön åt gången.

**Ingen vit kant inne i djuren** (Sanna 27/12): dockarken beställs med vit kant bara runt varje dels ytterkant, och delarna läggs i `sjalvkant` mot allt de kan ligga över. Provbild per docka i vila och i två ytterlägen.

Allt samlat: [kontaktark.jpg](kontaktark.jpg).

| # | Typ | Vad | Val |
|---|---|---|---|
| 1 | Djur, förlaga och dockark | tukanen i profil åt vänster: svart kropp med vit haklapp, huvud, den stora orange näbben i två delar (över och under), stjärt, ett ben | ☑ förlaga a, dockark v2 (näbben i två halvor). [Prov](dockor/tukan/prov.jpg) |
| 2 | Djur, förlaga och dockark | kapybaran i profil åt vänster: rund brun kropp, huvud med trubbig nos, öra, framben och bakben. Också sittande, med alla fyra tassarna synliga | ☑ förlaga b, dockark v2. Bara sittande. Halsen är ifylld bakom huvudet (`dockor/bygg.py`). [Prov](dockor/kapybara/prov.jpg) |
| 3 | Djur, en bild | den lilla fågeln i profil, stående: gul mage, grått huvud, olivbrun rygg. Kopieras till två | ☑ variant 1, ögat ritas i kod. [Bild](dockor/fagel/fagel.png) |
| 4 | Bakgrund | stor blå himmel med vita moln, röd jord, låg trädrand. Speglas skarvfritt | ☑ variant 2, provad spegelvänd bredvid sig själv. Molnen ligger som egna lager. [Bild](lager/brasilia.jpg) |
| 5 | Lager | gatan vid vägen in: låga vita hus med mjuka bågar, mangoträd med frukter, gula träd utan blad, fönstret med korgen små bröd | ☑ arken husrad (variant 1, bottenvåningen bortklippt i `lager/klipp.py`), trad (variant 2) och fonster (variant 2, djup bräda som korgen står på). [Husen](lager/husrad.png), [mangoträdet](lager/mangotrad.png), [fönstret](lager/fonster.png), [korgen](lager/korg.png) |
| 6 | Lager | tukanens träd: täta mörkgröna blad, små röda frukter, en bar gren, muren | ☑ ark tukantrad, variant 1. Frukten längst ut på kvisten är borttagen ur bilden och ritas i kod. [Trädet](lager/tukantrad.png), [grenen](lager/gren.png) |
| 7 | Katedralen | de vita böjda pelarna som går ihop på mitten och öppnar sig upptill, glas i blått, grönt och vitt mellan dem. Inga statyer, inget kors. Också ikonen | ☑ katedralen variant 1. [Bild](lager/katedral.png) |
| 8 | Bron | den långa bron med tre vita bågar som går snett över brobanan, i tre delar så att bågarna kan komma en i taget. Också hela bron liten, långt bort | ☑ ark bro, variant 1. En [båge](lager/bage.png), höjd 1,6 gånger i `lager/klipp.py`, används tre gånger. Brobanan och tre moln ligger på samma ark |
| 9 | Lager | sjön: blank vattenyta, palmer, strand med högt gräs och vasstrån | ☑ ark strand, variant 1 (höga palmen, vasstrået lutar åt vänster). Vattnet ritas i kod. [Vasstrået](lager/vasstra.png) |
| 10 | Fikapausen | ostbrödet, fotbollen (28/12, i stället för mangon), sjön med strand och vass där kapybaran simmar, och kiosken på gatan efter tukanen | ☑ ark fika, brödet ur variant 2, fotbollen (`original/boll-v2.jpeg`) och [kiosken](lager/kiosk.png) (`original/kiosk-v1.jpeg`, vingarna bortklippta) ur egna jobb 28/12, sjön ur ett eget jobb 28/12 (`original/sjo-v1.jpeg`, Nano Banana 2.1, 0 krediter), med stoppets höga gräs som tuva till höger. [Brödet](lager/ostbrod-fika.png), [fotbollen](lager/boll-fika.png), [sjön](lager/sjo-fika.png) |
| 10b | Återblicken | sjön som en yta på marken (29/12, Sanna: *"better integrate sjön"*) | ☑ målad i kod av [`lager/sjo-mark.py`](lager/sjo-mark.py) efter fikasjöns former och färger, ingen Flow-bild och ingen prompt |
| 11 | Kod | frukten som rullar ner i gapet när tukanen kastar huvudet bakåt, glaset som lyser och glittrar, ångan, fåglarnas hopp, kapybarans blinkning och gäspning (ansiktet ritas i kod) |  |
| 12 | Nallen | tittar, ler och vinkar (`arm`). Seriens klipp, inget nytt |  |
| 13 | Karta | introts världskarta: vägen till Brasilien. Kolla att Sydamerika syns i 124:s karta | ☑ den vanliga kartan, punkten (0,3375, 0,70) ligger rätt i Sydamerika. Ingen egen karta behövs |
| 14 | Miniatyr | kapybaran stor med en liten gul fågel på huvudet | ☐ |

## Prompterna

Alla jobb: `model: "Nano Banana 2.1"`, `max_credits: 0`, två varianter. Lagrens prompter ligger också i [prompter.json](lager/prompter.json).

### Tukanen, förlaga

`kritans-resa-brasilia-djur/scene-01`, 4:3, referens: `avsnitt/124-bussen-till-paris/dockor/duva/original/forlaga-a.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book toucan, seen exactly from the side, facing left, standing calmly on two short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, soft, egg-shaped body in soft warm black, almost charcoal, leaning a little forward, with one big simple rounded wing in slightly lighter charcoal grey, and a short, straight, rounded black tail. A round soft black head close to the body with one big clean cream white bib that covers the cheek, the throat and the chest. One enormous, long, thick, softly curved, rounded beak in clear warm orange, almost as long as the whole body, clearly made of two halves, a big upper half and a slimmer lower half with one simple dark line between them, and one soft rounded black spot at the tip of the upper half. Two short, simple legs in soft blue grey with simple rounded toes; the far leg is a little darker and behind. The face is blank: no eyes, no ring around the eye, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. No branch, no ground. Plain light pink background, nothing else in the picture.
```

### Kapybaran, förlaga

`kritans-resa-brasilia-djur/scene-02`, 4:3, referens: `avsnitt/124-bussen-till-paris/dockor/katt/original/forlaga-a.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, calm, friendly toddler picture book capybara, seen exactly from the side, facing left, sitting upright and still on its bottom like a calm dog. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One big, soft, plump, barrel-shaped body in warm reddish brown, leaning upwards to the left, with a slightly lighter warm brown belly, and no tail at all. A big, long, blocky, rounded head in profile held level, with a high, blunt, square, soft muzzle in slightly darker brown with one small simple dark nostril, and one tiny rounded ear in darker brown far back on the top of the head. Two short, straight, sturdy front legs standing in front of the chest with rounded dark brown paws with three simple soft toes; the far front leg is a little darker and behind. One big rounded folded thigh at the bottom right with a long flat dark brown hind foot lying on the ground and pointing left; the far hind foot shows a little in front of it and is darker. All four paws are clearly visible. The face is blank: no eyes, no mouth line, no smile, no cheeks, no whiskers, no teeth. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. No ground, no grass, no water. Plain light blue background, nothing else in the picture.
```

### Tukanen, dockark

`kritans-resa-brasilia-tukanark/scene-01`, 4:3, referens: `avsnitt/131-bussen-till-brasilia/dockor/tukan/original/forlaga-a.jpeg`

```prompt
Character parts sheet for the same cartoon toucan puppet as the reference, exactly the same crayon style, colors and proportions, everything seen exactly from the side, facing left. Each part is a separate flat sticker with one thin white sticker rim only around its own outer edge, on a plain light pink background, all parts spaced well apart and not touching, all completely inside the picture. Exactly seven parts. 1) very large: the plump egg-shaped black body alone, with the lower part of the cream white bib on the chest, smooth and complete all the way round, without head, beak, wing, tail and legs. 2) the round black head alone with the cream white cheek and throat, smooth, round and complete also where the beak sits, without any beak. 3) the big upper half of the orange beak alone with the soft black spot at the tip, one long softly curved shape with a wide rounded root to the right. 4) the slimmer lower half of the orange beak alone, one long softly curved shape with a wide rounded root to the right. 5) the one big simple rounded charcoal grey wing alone. 6) the short straight black tail alone with a long rounded root. 7) one single short blue grey leg with simple rounded toes pointing left and a small rounded black thigh at the top. The face is completely blank: no eyes, no ring around the eye, no mouth line, no cheeks. No single feathers. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No text, no numbers, no other objects.
```

### Kapybaran, dockark

`kritans-resa-brasilia-kapybaraark/scene-01`, 4:3, referens: `avsnitt/131-bussen-till-brasilia/dockor/kapybara/original/forlaga-b.jpeg`

```prompt
Character parts sheet for the same cartoon sitting capybara puppet as the reference, exactly the same crayon style, colors and proportions, everything seen exactly from the side, facing left. Each part is a separate flat sticker with one thin white sticker rim only around its own outer edge, on a plain light blue background, all parts spaced well apart and not touching, all completely inside the picture. Exactly five parts. 1) very large: the big pear-shaped reddish brown body alone in exactly the same upright sitting shape as in the reference, with the long sloping back and the lighter chest patch, with a smooth rounded neck at the top, smooth and complete all the way round, without head, ears, legs, thigh and feet, no tail, no white lines inside it. 2) large: the big, long, blocky, rounded head alone in profile with the high, blunt, square, darker muzzle and one small nostril, smooth, round and complete at the neck, without any ears. 3) small: one tiny rounded darker brown ear with a plain rounded root. 4) one single straight, upright, sturdy front leg with a big rounded top for attaching and a dark brown paw with three simple soft toes pointing left. 5) one big rounded folded thigh together with its long, flat, dark brown hind foot lying level at the bottom and pointing left, as one single piece. The face is completely blank: no eyes, no mouth line, no smile, no cheeks, no whiskers, no teeth. No fur strokes. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No text, no numbers, no other objects.
```

### Fagel

`kritans-resa-brasilia-fagel/scene-01`, 4:3, referens: `avsnitt/124-bussen-till-paris/dockor/duva/original/forlaga-a.jpeg`

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw only one picture of a different animal: a very cute, tiny, chubby, friendly toddler picture book bird, a small songbird, seen exactly from the side, facing left, standing calmly on two short thin legs. The whole bird is one single sticker with one thin white rim only around the outside of the whole bird and no white lines inside it, only thin crayon lines between the parts. One small, plump, rounded body with a clear bright sunny yellow belly and chest and a soft olive brown back, one simple small rounded olive brown wing folded against the side, and one short straight olive brown tail. A round soft light grey head sitting close to the body with almost no neck, a small cream white throat, and a very short, small, pointed dark grey beak. Two short, thin, simple dark grey legs with simple toes. The face is blank: no eyes, no mouth line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no single feathers, no small details. No branch, no ground, no shadow. Plain light blue background, nothing else in the picture.
```

### Bakgrund

`kritans-resa-brasilia-bakgrund/scene-01`, 16:9, referens: `avsnitt/124-bussen-till-paris/lager/original/1-bakgrund.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel, smooth simple shapes with no outlines, two or three close tones per shape, subtle paper grain. Draw only an empty background plate for a toddler picture book, seen straight from the side: a very wide, open, flat, warm landscape under an enormous sky on a clear sunny day. The upper two thirds is sky: a smooth soft gradient from strong clear blue at the top to pale light blue near the horizon, with nothing in it, no clouds, no sun, no birds. Low on the horizon one long, very low, soft, even strip of far-away dusty olive green treetops, only a thin band. The lowest third is one open, calm, flat ground of warm terracotta red earth, a soft brick red with two or three close tones in long, level, very faint bands, a little lighter near the horizon. The horizon is perfectly level all the way from the left edge to the right edge. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. No road, no houses, no towers, no cars, no lamps, no signs, no plants in front. Large simple shapes, no outlines, bright, clean, calm and friendly. No animals, no people, no text. Fills the whole picture edge to edge.
```

### Strand

`kritans-resa-brasilia-strand/scene-01`, 16:9, referens: `avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain white background. Draw a sheet with exactly six separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture, all standing straight up with flat bottoms, seen straight from the side. Upper row: 1) one tall palm tree with a slim, straight, smooth light grey brown trunk and one big round crown of about nine long, simple, softly drooping feather-shaped green leaves. 2) one shorter palm tree of the same kind with a slightly curved trunk. 3) one tall, dense, wide tuft of high lake grass, about as tall as it is wide, made of many broad, simple, soft, upright blades in fresh green and yellow green that bend a little outwards. Lower row: 4) one low, wide tuft of the same grass, about four times as wide as it is tall. 5) a group of four tall slim reeds, straight green stems with a few long narrow leaves and soft oval brown tops. 6) one single, long, strong reed that leans gently over to the left in one smooth curve, green stem, two long narrow leaves low down and no brown top. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no water, no ground, no flowers, no shadow, no animals, no faces, no text.
```

### Katedral

`kritans-resa-brasilia-katedral/scene-01`, 1:1, referens: `avsnitt/124-bussen-till-paris/lager/original/8-torn.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light pink background. Draw one single object for a toddler picture book, seen exactly straight from the front, perfectly symmetrical, completely inside the picture, filling almost the whole height: one big modern round building shaped like a white crown. It is built of tall, slender, smooth, clean white curved pillars that stand in a wide circle at the bottom, all lean inwards and meet close together in a narrow waist high up, and then bend outwards again and open like a crown with free pointed white tips against the background. We see eight big curved white pillars from the front, four on each side of the middle, evenly spaced. Between the pillars, from the ground up to the narrow waist, the whole wall is coloured glass in big, calm, soft flowing wave shapes in only three colours: clear blue, fresh green and white. Above the waist there is no glass, only the free white tips with the plain pink background between them. A low, wide, flat white ring around the bottom. A straight, flat ground line. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, absolutely no cross, no spire on top, no statues, no figures, no bells, no tower, no door, no steps, no water, no ground, no clouds, no shadow, no people, no faces, no text.
```

### Bro

`kritans-resa-brasilia-bro/scene-01`, 16:9, referens: `avsnitt/124-bussen-till-paris/lager/original/7-hastar.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light pink background. Draw a sheet with exactly five separate white things for layering in a toddler picture book, well apart, not touching, all completely inside the picture. 1) top, very large, almost the whole width: one single slender, smooth, clean white steel arch seen exactly straight from the side, one perfect wide even half-ellipse curve, about two and a half times as wide as it is tall, the same thickness all the way, a slightly greyer white along the underside, both ends cut straight at exactly the same level, completely open and empty underneath so that the pink background shows. 2) middle, the whole width: one long, straight, perfectly level, thin white bridge deck seen exactly straight from the side, about fourteen times as wide as it is tall, with a thin simple light grey railing line along the top and a soft grey underside. 3) to 5) bottom row: three separate fluffy fair weather clouds, each one single soft, wide, rounded cloud with a flatter bottom, in clean white with very pale blue grey undersides, one big, one middle-sized and one small. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no cables, no cars, no lamps, no water, no ground, no shadow, no animals, no people, no faces, no text.
```

### Husrad

`kritans-resa-brasilia-husrad/scene-01`, 16:9, referens: `avsnitt/124-bussen-till-paris/lager/original/2-husrad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light green background. Draw one single wide object for layering in a toddler picture book: one long row of five low, modern, friendly white houses standing close together, seen exactly straight from the front, all completely inside the picture. Each house has only one or two floors, smooth clean warm white walls and a thin flat roof that sticks out a little, and along the front of every house a calm row of big soft curved arches: some are round arches, some are slender white columns that curve like sails. Behind the arches big simple windows in calm dusty blue. Each house is a slightly different height and a slightly different warm white. A few simple doors in soft blue and in warm yellow. The whole row stands on one perfectly straight ground line. Large simple shapes like a big paper cut-out. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no signs, no lamps, no plants, no ground, no sky, no shadow, no flags, no cross, no animals, no people, no faces, no text.
```

### Tukantrad

`kritans-resa-brasilia-tukantrad/scene-01`, 16:9, referens: `avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain white background. Draw a sheet with exactly four separate things for layering in a toddler picture book, well apart, not touching, all completely inside the picture. 1) left, very large: one big tree standing straight up with a flat bottom, seen straight from the side, with a thick straight warm brown trunk and one very big, wide, dense, round crown of big simple rounded leaf shapes in deep dark green with a few slightly lighter green leaves, and about sixteen small round bright red berries in twos and threes. 2) upper right: one separate dense cluster of about nine big, simple, pointed oval leaves in the same deep dark green, all growing out from the middle like a wide leafy tuft, with three small round red berries. 3) middle right: one single long, thick, bare warm brown branch, seen straight from the side, coming in thick from the right end and running almost perfectly level to the left, a little thinner towards a rounded tip, smooth and simple, with one tiny side twig pointing up near the tip that carries exactly two small round bright red berries, and no leaves. 4) lower right: one long, low garden wall seen straight from the front, about five times as wide as it is tall, smooth warm white plaster with a straight, flat, slightly thicker light grey top. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no birds, no animals, no faces, no text.
```

### Trad

`kritans-resa-brasilia-trad/scene-01`, 16:9, referens: `avsnitt/124-bussen-till-paris/lager/original/5-trad.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain white background. Draw a sheet with exactly four separate things for layering in a toddler picture book, side by side in one row, well apart, not touching, all completely inside the picture, all standing straight up with flat bottoms, seen straight from the side. 1) one big friendly mango tree with a short, thick, straight brown trunk and one very big, wide, round, dense, soft crown in deep green with a few big soft rounded lighter green shapes, and nine big plump mangoes hanging clearly in the crown on short stems, each mango a soft rounded drop shape in warm yellow orange with a red blush. 2) one tree in full bloom without a single leaf: a slim, slightly crooked grey brown trunk with a few simple bare branches, and on them one airy, wide, soft rounded crown made only of big soft clear sunny yellow blossom clouds, with some of the branches showing between them. 3) one small low savanna tree with a thin crooked brown trunk and three flat soft olive green tufts. 4) one low, wide, round bush in soft olive green. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no ground, no grass, no shadow, no animals, no faces, no text.
```

### Fonster

`kritans-resa-brasilia-fonster/scene-01`, 16:9, referens: `avsnitt/124-bussen-till-paris/lager/original/3-fonster.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain light green background. Draw a sheet with exactly two separate things for layering in a toddler picture book, side by side, well apart, not touching, both completely inside the picture, both seen exactly straight from the front. Left, very large: one wide open window opening with a softly rounded arched top in a thick smooth white frame, a calm plain dusty blue room behind the opening with nothing in it, and a thick, deep, straight white window sill along the whole bottom. The window is completely empty. Right: one low, wide, simple woven basket in warm honey brown with only a few broad simple weave bands, seen straight from the side, heaped with seven small, plump, round golden buns, clearly bigger than in real life, smooth and slightly bumpy, warm golden yellow with soft light brown tops. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no curtains, no shutters, no wall, no cloth, no shadow, no animals, no faces, no text.
```

### Fika

`kritans-resa-brasilia-fika/scene-01`, 16:9, referens: `avsnitt/124-bussen-till-paris/lager/original/9-fika.jpeg`

```prompt
Use the reference only for the drawing technique: soft wax crayon and oil pastel shapes with NO outlines, flat colours with two or three close tones per shape, subtle paper grain. Plain flat light pink background. Draw a sheet with exactly three separate things for a toddler picture book, in one row, well apart, not touching, all completely inside the picture. 1) large: one single, small, plump, round golden cheese bun seen straight from the side, a little wider than it is tall, with a flat bottom, warm golden yellow with a soft light brown top, a softly bumpy crust and two tiny soft cracks. 2) large: one big plump mango hanging straight down from a short brown twig, a soft rounded, slightly lopsided drop shape in warm golden yellow with a big soft red blush on one shoulder, and exactly two long, simple, pointed oval deep green leaves on the twig, one to each side. 3) large: one calm little lake seen a little from above, one long, wide, smooth, soft bean-shaped surface of clear blue water, about twice as wide as it is tall, with two or three broad lighter blue bands, and a narrow, soft, even edge of light warm sand all around it, a little wider at the front. Completely matte like dry chalk, no shine, no glossy highlights. Large simple shapes, few details. NO outlines, no dark contour lines, no white rims, no plate, no cheese, no trees, no grass, no bridge, no boats, no shadow, no animals, no faces, no text.
```
