# Bildlista – Avsnitt 122 Bussen till hagen

Bilderna görs i Google Flow (Nano Banana 2.1, 0 krediter, två varianter av varje). Inga videoklipp i Flow. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md). Lagren har inga konturer och bara svagt kritkorn. Valen är Claudes: Sanna bad om ett svep utan stopp 2026-12-26, och allt visas samlat i förhandsvisningen.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Bakgrund | hagen: klar himmel, låga ljusa kullar, slät äng. Speglas skarvfritt | **ny**, `lager/hagen.jpg` (variant 1) | ☑ inte sedd av Sanna |
| 2 | Kod | molnen driver, svag vind i gräs och krona, mjuka skuggor, ringar i dammen | `stopp/src/hagen.rs` | ☑ inte sedd av Sanna |
| 3 | Lager | äppelträdet med röda äpplen | **ny**, `lager/trad.png` (variant 1) | ☑ inte sedd av Sanna |
| 4 | Lager | gärdsgården, en lång och en kort bit | målad i kod 26/12, `lager/rita.py` → `stangsel.png`, `stangsel-kort.png` | ☑ inte sedd av Sanna |
| 5 | Lager | högt gräs med och utan blommor, klöver, låga tuvor, buske | målade i kod 26/12, `lager/rita.py` | ☑ inte sedd av Sanna |
| 6 | Lager | dammen, vassen och näckrosen | målade i kod 26/12, `lager/rita.py` | ☑ inte sedd av Sanna |
| 7 | Lager | tre moln, hundens pinne | **ny**, `lager/moln-1.png` … `moln-3.png`, `pinne.png` (variant 2) | ☑ inte sedd av Sanna |
| 8 | Djur | **hästen** i profil | **ny**, `dockor/hast/` (förlaga 2) | ☑ inte sedd av Sanna |
| 9 | Djur | **ankan** i profil | **ny**, `dockor/anka/` (förlaga 1) | ☑ inte sedd av Sanna |
| 10 | Djur | **hunden** i profil | **ny**, `dockor/hund/` (förlaga 1) | ☑ inte sedd av Sanna |
| 11 | Djur | **geten** i profil | **ny**, `dockor/get/` (förlaga 1) | ☑ inte sedd av Sanna |
| 12 | Fikapausen | maskrosen (hel, avblåst, ett frö) och traktorn med hövagn (kaross, tre hjul), med konturer i `stopp/klipp-hagen.py` | målade i kod 29/12, `lager/rita.py fikat`. Ersätter grästuvan och dammen (Sanna 29/12) | ☑ inte sedd av Sanna |
| 13 | Stopp 4, introts ikon (fikapausen ritar äppelträdet, bild 3) | äpplet | finns: `assets/rekvisita/applet-rott/` | ☑ |
| 14 | Nallen | blåser, vickar, vinkar, fnissar, dricker | seriens klipp i `nalle-flow/klipp/`. Inget nytt Flow-klipp | ☑ |
| 15 | Miniatyr | geten stor, nallen i bussfönstret | ny, när geten är godkänd | ☐ |

## Prompter

Dockornas delar klipps direkt ur förlagorna (`dockor/ark_ur_forlaga.py`), och `dockor/bygg.py` gör riggen. Inga egna dockark behövdes.

### Hästen, förlaga

4:3, två varianter.

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book horse, warm reddish chestnut brown, seen exactly from the side, facing left, standing still. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. A big soft rounded head in profile on a short thick neck, with a wide soft muzzle in pale cream, one small dark nostril, a soft cream-blond forelock, one pointed rounded ear, and a full cream-blond mane falling in three or four big soft waves along the back of the neck. A plump rounded body. Two short, thick, straight near legs are separate stickers laid on top of the body, cream at the bottom with a simple rounded dark brown hoof; the two far legs are a little darker and behind the body. One long, full, soft cream-blond tail hanging down at the back. The face is blank: no eyes, no mouth line, no smile, no cheeks. No saddle, no bridle. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no hair strokes, no small details. Plain light blue background, nothing else in the picture.
```

### Ankan, förlaga

4:3, två varianter.

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book farm duck, soft creamy white, seen exactly from the side, facing left, floating level as if resting on calm water. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. A big round head in profile on a short thick neck, with one short, wide, soft rounded orange beak without a mouth line. A plump, smooth, boat-shaped body that is wide at the chest and lifts softly at the back. One big rounded folded wing on top of the body in a slightly darker warm cream beige. One short, soft, upturned pointed tail with a small curl, clearly visible at the back, as a separate sticker. Two short orange legs with wide rounded webbed feet below the body. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker warm brown crayon outline, very little shading, no small feathers, no small details. No water. Plain medium blue background, nothing else in the picture.
```

### Hunden, förlaga

4:3, två varianter.

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book dog, soft sandy golden tan, seen exactly from the side, facing left, standing still. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. A big round head in profile with a short soft rounded muzzle in cream, one big round dark brown nose at the tip, and one long soft floppy hanging ear in dark chocolate brown. A plump rounded body with a cream chest and tummy. Two short, thick, straight near legs are separate stickers laid on top of the body, with rounded cream paws and two small toe lines; the two far legs are a little darker and behind the body. One thick, soft, feathery tail curving upwards at the back with a cream tip. No collar. The face is blank: no eyes, no mouth line, no smile, no tongue, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

### Geten, förlaga

4:3, två varianter.

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book goat, soft warm light grey, seen exactly from the side, facing left, standing still. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. A big rounded head in profile with a short soft rounded muzzle in cream, one small dark nostril, two small, short, softly curved beige-brown horns with round tips on top of the head, one long leaf-shaped ear pointing backwards, and one short soft cream beard under the chin. A plump rounded body in warm light grey with a darker grey-brown patch over the back. Two short, thick, straight near legs are separate stickers laid on top of the body, with simple rounded dark brown hooves; the two far legs are a little darker and behind the body. One very short, upturned, soft tail. The face is blank: no eyes, no mouth line, no smile, no cheeks. Clearly a goat and not a sheep: smooth coat, no wool. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

### Bakgrunden

16:9, två varianter.

```prompt
Image 1 is the reference for composition only: the same calm flat side view, the same horizon height and the same large open sky. Image 2 is the technique reference: soft wax crayon shapes with NO outlines and subtle paper grain. Change the place to a friendly, wide open Swedish summer paddock on a bright morning. Clear light blue sky, a little lighter near the horizon, completely without clouds. Far away two or three very low, wide, gently rounded meadow hills in fresh pale mint green and soft light yellow-green, drawn as simple smooth shapes, with one thin low hedge line in pale blue green, low and almost flat at the left and right edges of the picture. The ground is one smooth, open, even summer meadow in clear fresh spring green, a little lighter far away and a little deeper near the bottom, with a few long soft curved crayon strokes, empty so that animals can be placed there. Very minimal, large simple shapes, bright, sunny and airy, never dark, never autumn colours, no brown, no orange. No trees, no bushes, no flowers, no fence, no barn, no buildings, no water, no road, no clouds, no sun, no animals, no people, no text. Nothing distinctive near the left and right edges, so that the picture can be mirrored and repeated side by side. Fills the whole picture edge to edge.
```

### Äppelträdet

4:3, två varianter.

```prompt
Use the reference only for the soft wax crayon technique and the simple picture-book shapes: no outlines, flat colors, two or three close tones per shape, subtle crayon grain. Draw one single friendly old apple tree, seen straight from the side, on a flat plain white background, the whole tree inside the picture and filling almost the whole height. A short, thick, sturdy, slightly leaning warm brown trunk that divides into three thick branches, and one very wide, soft, rounded leafy crown made of five or six big overlapping cloud-like leaf shapes in fresh summer green, clearly wider than it is tall and reaching a little further out to the left. Nine simple, round, bright red apples of the same size sit well apart in the crown, a few of them low along the lower edge of the crown on the left side, each with a tiny brown stalk. NO outlines, no dark contour lines, no white rims, no white highlight lines, no small leaves drawn one by one, no fallen apples, no grass, no ground, no shadow, no animals, no faces, no text. Flat straight bottom.
```

### Gärdsgården

16:9, två varianter.

```prompt
Use the reference only for the soft wax crayon technique and the simple picture-book shapes: no outlines, flat colors, two or three close tones per shape, subtle crayon grain. Draw a sheet with two separate pieces of the same old Swedish round-pole farm fence for layering in a toddler picture book, seen straight from the side, on a flat plain white background, well apart and not touching, each completely inside the picture. Upper half: one long, low fence, about five times as wide as it is tall: pairs of slim upright round poles standing evenly, and between them long, thick, soft round poles leaning gently in the same direction, five or six overlapping poles per section, with small open gaps between them where you can see through. Lower half: the same fence but only one short section, about one and a half times as wide as it is tall, bigger and closer. Warm light silver-beige wood in two or three close tones, simple rounded pole ends, few poles, friendly and sturdy. NO outlines at all, no dark contour lines, no white rims, no white highlight lines, no nails, no wire, no gate, no grass, no ground, no shadow, no animals, no text. Flat bottoms.
```

### Gräs, klöver, tuvor och buske

16:9, två varianter.

```prompt
Use the reference only for the soft wax crayon technique and the simple picture-book shapes: no outlines, flat colors, two or three close tones per shape, subtle crayon grain. Draw a sheet of separate summer meadow plants for layering in a toddler picture book, seen straight from the side, on a flat plain white background, six objects in two rows, well apart and not touching, every object completely inside the picture, each with a flat bottom. Top row: first, one tall, wide, dense clump of long soft meadow grass, thick rounded blades in fresh green and deeper green curving gently outwards, with four simple white daisies with yellow middles and three small sky blue bell flowers standing at different heights among the blades. Second, one tall dense clump of the same meadow grass without any flowers, a different shape. Third, one group of five tall pink clover flowers with round heads and a few simple green leaves. Bottom row: fourth, one low, wide tuft of short grass with three white daisies. Fifth, one low, small plain tuft of short grass. Sixth, one round, low, soft green bush with simple rounded leaf shapes and a few small white blossoms. Simple big rounded shapes, few details, bright and sunny. NO outlines at all, no dark contour lines, no white rims, no ground, no shadow, no animals, no insects, no faces, no text.
```

### Dammen, vassen och näckrosen

16:9, två varianter.

```prompt
Use the reference only for the soft wax crayon technique and the simple picture-book shapes: no outlines, flat colors, two or three close tones per shape, subtle crayon grain. Draw a sheet with three separate objects for layering in a toddler picture book, on a flat plain white background, well apart and not touching, every object completely inside the picture. Left, very large, about two thirds of the picture width: one small farm pond seen from the side and a little from above, a long, low, smooth, soft oval of clear light blue water, about four times as wide as it is tall, with a thin soft rim of fresh green grass and a few rounded pale stones along the back edge only, two very soft lighter curved ripples on the water, the front edge clean and simple. No plants in the middle of the water. Upper right: one tall group of reeds: six slim green blades and three brown cattails with rounded heads, at clearly different heights, flat bottom. Lower right: one green lily pad with one simple pink water lily, seen from the side and a little from above. NO outlines at all, no dark contour lines, no white rims, no shadow, no animals, no fish, no faces, no text.
```

### Molnen och pinnen

16:9, två varianter.

```prompt
Use the reference only for the soft wax crayon technique and the simple picture-book shapes: no outlines, flat colors, subtle crayon grain. Draw a sheet with four separate simple objects on a flat plain medium blue background, well apart and not touching, every object completely inside the picture. Upper row: three soft, low, wide, fluffy summer clouds with flat bottoms and rounded tops, creamy white with one very soft pale blue tone, clearly different shapes and sizes: one wide, one medium, one small. Lower row: one single short, thick, friendly wooden stick for a dog, lying exactly horizontally, warm light brown in two close tones, with rounded ends and one tiny side twig with one small green leaf. NO outlines, no dark contour lines, no white rims, no shadow, no sun, no birds, no animals, no faces, no text.
```
