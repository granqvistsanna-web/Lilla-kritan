# Bildlista – Avsnitt 111 Bussen till skogen

Det fasta (planeten, bussen, fönstret, kritan, rullgardinen, muggen, nallen, prenumerera) finns i 104 och 106. Djurens förlagor är valda, resten är inte gjort. Fråga Sanna före krediter. Djuren görs efter [`djurdocka-profil.md`](../../format/djurdocka-profil.md): förlagan godkänns före dockarket.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Intro | platsen *Skogen* (en ny `Plats`), ikonen granen | `gran.png` finns i `nalle-flow/intro/media/`. Punkten på kartan: se **Öppet** i [`manus.md`](manus.md) | ☐ |
| 2 | Bakgrund | ljus eftermiddagshimmel, låga skogsåsar, mossig mark | gjord | ✅ |
| 3 | Lager | höga granen, björken, trädet med hål och gren | gjord | ✅ |
| 4 | Lager | liten gran, stubben, mosskudden, blåbärsriset | gjord | ✅ |
| 5 | Lager | lövhögen i klara färger, med lösa löv framför så att igelkotten kan ligga i den och löven glida av | gjord | ✅ |
| 6 | Lager | grangrenarna i rutans överkant och grenen över bussens tak | egna bilder: `gren` och `grankant` | ✅ |
| 7 | Djur | **älgen** i profil | ny, prompt nedan. `algen-ella` är tvåbent och framifrån | ☐ |
| 7b | Djur | **haren** i profil, bredvid älgen i stopp 1 | ny, prompt nedan. Inte kaninen: varmt ljusbrun, smal, med långa ben och svarta örontippar | ☐ |
| 8 | Djur | igelkotten, öppen | [`igelkott-boll`](../../rekvisita/igelkott-boll.md) i hela filmen (Sanna 2026-12-24: *"Yes, use F"*), inte `igelkott-fyra`. Den har inga gående ben, så den ligger | ☐ |
| 9 | Djur | igelkotten som boll | samma docka, lagren `boll` och `ansikte` | ☐ |
| 10 | Djur | **ugglan** på grenen vid hålet | ny, prompt nedan. `uggla-brun` är en annan stil | ☐ |
| 11 | Djur | **ekorren** i profil, sitter upprätt | ny docka, prompt nedan. Färg och form från [`ekorre-abc`](../../rekvisita/ekorre-abc.md), som är en hel bild utan delar | ☐ |
| 12 | Sak | kotten | [`kotte`](../../rekvisita/kotte.md), `cut/kotte-v2-premium.png`. Vita kanten är för tjock: `tunn_kant.py` till ca 1 % | ☐ |
| 13 | Fikapausen | stubben | `form-stubbe.png` och `form-stubbe-kontur.json` (utan mossan), samma bild som nr 4 | ✅ |
| 14 | Fikapausen | blåbären, och ett löst bär | `form-blabar.png` ([`blabar-klunga`](../../rekvisita/blabar-klunga.md)) och `form-blabar-kontur.json`. Det lösa bäret klipps ur den | ☐ löst bär |
| 15 | Fikapausen | lövhögen | `form-lovhog.png` och `form-lovhog-kontur.json`, samma bild som nr 5 | ✅ |
| 16 | Slutet | den höga granen i landskapets storlek | samma som nr 3 | ✅ |
| 17 | Nallen | kurar ihop sig | **nytt Flow-klipp**, det enda, prompt nedan | ☐ |
| 18 | Nallen | skakar på huvudet, blinkar, fnissar, vinkar | `tuggar` i snabbare fart utan tuggmun, `andas`, `fnissar`, `arm`. Blinkandet, blicken uppåt och tuggandet ritas i kod | ☑ |
| 19 | Kod | lövet på hornet, bollen, ögonlocken, blå mun, mossan som växer, kottarna som studsar, kotten på listen, kameran på bussens tak | i `produktion/kritans-resa/stopp/` och `utsidan/` | ☐ |

**Storlekar (förslag, provas i kontaktark):** älgen ska vara störst, ca 640 px hög i fönstret med hornen, och hela hornen syns. Haren ca 230 (når älgen till knäna), igelkotten ca 300, ugglan ca 340 och ekorren ca 360. På gruppbilden är haren, igelkotten och ekorren tydligt små bredvid älgen.

## Djuren, förlagorna

Flow, Nano Banana 2.1, 4:3, två varianter av varje. Referens: `assets/rekvisita/flodhast-fyra/flodhast-forlaga-2.jpg` (bara stilen). Ekorren får också `assets/rekvisita/ekorre-abc/cut/ekorre-abc.png` och igelkottens boll får `assets/rekvisita/igelkott-fyra/dockark.jpeg`. Dockarken skrivs när Sanna har valt.

**Gjort 2026-12-24 (0 krediter):** två varianter (A och B) av varje i [`djur-prov.jpg`](djur-prov.jpg), och storlekarna med provögon i [`storlek-prov.jpg`](storlek-prov.jpg). Filerna ligger i `original/`. ✅ **Sanna valde B för alla fem 2026-12-24** (*"b"*). Älgen och haren gjordes om en gång, för första omgången blev stel och realistisk; A och B är från omgång 2. Till dockarken: älgen får **ingen mun** (båda varianterna har ett svagt målat leende) och en ren gräns mellan brunt och grått på benen.

**Älgen** (hornen är egna bitar, så att lövet kan sitta på det närmre)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book moose, warm chocolate brown, seen exactly from the side, facing left, standing still. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big long rounded head in profile with a large, soft, drooping rounded muzzle in lighter brown, one small dark nostril, and one simple leaf-shaped ear. One big wide antler shaped like an open mitten, light sand beige, with a smooth palm and four short, thick, rounded points; the far antler is a little darker and mostly hidden behind the near one. A large plump rounded body with a soft hump over the shoulders. Two sturdy, fairly long near legs are separate stickers laid on top of the body, lighter grey-beige from the knee down; the two far legs are a little darker and behind the body. One very short stubby tail. Simple rounded hooves. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

Omgång 2 (den som visas), med `original/alg-omgang-1-referens.jpeg` som enda referens:

```prompt
Redraw the moose in the reference as a cuter, rounder toddler picture book moose. Keep the drawing style, the warm chocolate brown, the sand beige mitten-shaped antlers with four thick rounded points, the soft wax crayon texture and the separate stickers with thin white sticker rims. Keep it exactly from the side, facing left, standing still. Change the proportions: a much bigger, rounder head, about half as long as the body, with a short, wide, very soft drooping muzzle in lighter brown and one small dark nostril; a shorter, chubby, rounded body with a soft hump over the shoulders; four shorter, thick, straight, sturdy legs that are all the same shape, like soft rounded posts, lighter grey-beige at the bottom with one clean soft edge between the two colors, and simple round hooves without toe lines. The head is its own sticker in front of the body. The two near legs are separate stickers on top of the body, the two far legs are a little darker and behind it. One simple leaf-shaped ear, one tiny stubby tail, no skin flap under the chin. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors, thin slightly darker crayon outline, very little shading. Plain light blue background, nothing else in the picture.
```

**Haren** (en vild skogshare, inte en rund kanin)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, friendly toddler picture book wild forest hare, soft grey-brown, seen exactly from the side, facing left, sitting upright and alert on its haunches. Clearly a hare and not a round pet bunny: a slim oval body, long strong hind legs and two very long upright ears with dark brown tips. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A small rounded head in profile with a short soft muzzle and one small dark nose. The near ear lies in front, the far ear is a little darker and behind the head. A cream tummy. One big folded near hind leg with a long rounded foot lies on top of the body; one straight slim near front leg; the far legs are a little darker and behind the body. One small rounded cream tail. The face is blank: no eyes, no mouth line, no smile, no whiskers, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

Omgång 2 (den som visas), med `original/hare-omgang-1-referens.jpeg` som enda referens:

```prompt
Redraw the hare in the reference as a cuter, softer toddler picture book forest hare. Keep the drawing style, the sitting pose exactly from the side facing left, the very long upright ears with dark brown tips, the cream tummy, the soft wax crayon texture and the separate stickers with thin white sticker rims. Change the color to a warm light brown, like hazelnut and oat, not grey. Change the proportions: a bigger, rounder head with a full soft cheek and a very short rounded muzzle in cream with one small dark nose; a softer, rounder body; one short, thick, straight near front leg; one big rounded near hind leg with a long rounded foot. The near ear has a cream inside, the far ear is a little darker and behind the head. One round fluffy cream tail. It is still clearly a wild forest hare with long ears and long hind feet, not a pet bunny. The face is blank: no eyes, no mouth line, no smile, no whiskers, no cheeks blush. Flat colors, thin slightly darker crayon outline, very little shading, no fur strokes. Plain light blue background, nothing else in the picture.
```

**Ugglan** (kroppen från sidan, ansiktet mot oss; de gula ögonen, ögonlocken och pupillerna ritas i kod)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book owl, warm grey-brown, sitting still on one plain short straight horizontal brown branch. The body is seen from the side, facing left; the big round head is turned towards the viewer and seen exactly from the front. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big wide round head like a ball, no ear tufts, with two large round cream face discs side by side and one small soft rounded yellow-orange beak between them. A plump egg-shaped body with a cream tummy and a few large soft light spots. One folded rounded wing on top of the body in two broad brown tones. A short rounded tail below the branch. Two small simple rounded feet on the branch. The face is blank: the cream discs are completely empty, no eyes, no pupils, no eyebrows, no smile. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small feathers, no small details. Plain light blue background, nothing else in the picture.
```

**Ekorren** (utan kotte: den är ett eget lager framför tassarna)

```prompt
Use the first reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. The second reference shows the animal: keep its warm orange-brown color, cream tummy, tufted ears and big curled tail. Draw a very cute, chubby, friendly toddler picture book squirrel, seen exactly from the side, facing left, sitting upright on its haunches. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A round head in profile with a short rounded muzzle, one small dark nose and two short pointed ears with soft tufts. A plump pear-shaped body with a cream tummy. One big rounded near hind leg lies on top of the body. The near front arm is short and thick and reaches forward in front of the tummy with an empty, simple rounded mitten paw, as if holding something; the far arm is a little darker and behind the body. One very big, bushy, rounded tail rises behind the back and curls softly at the top. The paws are empty. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

**Igelkotten som boll** (samma färger som figuren, ingen vit mage)

```prompt
The reference shows a hedgehog puppet in separate parts. Copy its dark brown color, its soft rounded scalloped edge, its small light brown V-shaped spine marks and its crayon texture exactly. Draw the same hedgehog rolled up into one ball, seen from the side: a perfectly round, plump ball, spines all the way around, with the same soft scalloped edge all around the circle and the small light V-marks evenly spread. No tummy, no face, no nose, no legs, no feet, no ears, no tail. The spines are soft and rounded, never sharp. Flat colors, soft wax crayon texture, one thin clean white sticker rim around the whole ball. Plain light blue background, one single object, centered, nothing else in the picture.
```

Omgång 2, efter Sannas *"improve hedgehog"* 2026-12-24: C och D är den slutna bollen, E och F visar nosen. De ligger i [`igelkott-prov.jpg`](igelkott-prov.jpg). ✅ **Sanna valde F 2026-12-24** (*"use f"*). Referens: igelkottens `dockark.jpeg`.

```prompt
The reference shows a hedgehog puppet in separate parts. Use its warm dark brown, its light brown, its cream and its soft wax crayon texture. Draw the same friendly hedgehog curled up into a round ball, seen from the side, for a toddler picture book. It must clearly read as a curled-up hedgehog, not as a biscuit, a flower or a button. The ball is round and plump. It is covered in short, thick, soft spines with rounded tips, drawn as overlapping rows like leaves, all sweeping in the same direction around the ball from the lower left, over the top and down the back. The spines alternate between warm dark brown and medium brown with lighter tips, so the rows are easy to see. The rounded tips stick out a little all along the outer edge. At the lower left the ball closes in a soft curved fold, where only a small edge of cream forehead and one small round light brown ear are tucked in. No eyes, no mouth, no nose, no legs. The spines are soft and friendly, never sharp. Flat colors, thin slightly darker crayon outline, very little shading, few large shapes. One thin clean white sticker rim around the whole ball, no white lines inside. Plain light blue background, one single object, centered, nothing else in the picture.
```

```prompt
The reference shows a hedgehog puppet in separate parts. Use its warm dark brown, its light brown, its cream and its soft wax crayon texture. Draw the same friendly hedgehog sleeping-style curled up into a round ball, seen from the side and facing left, for a toddler picture book. It must clearly read as a curled-up hedgehog, not as a biscuit, a flower or a button. The ball is round and plump and covered in short, thick, soft spines with rounded tips in overlapping rows, sweeping from the face backwards around the ball, in warm dark brown and medium brown with lighter tips. In the lower left part of the ball the hedgehog's small cream face is tucked in against its tummy, partly covered by the spines: a small soft cream shape with one round dark brown nose at the tip, one small round light brown ear, and two tiny cream paws tucked right under the nose. The face is blank: no eyes, no mouth, no cheeks. The spines are soft and friendly, never sharp. Flat colors, thin slightly darker crayon outline, very little shading, few large shapes. One thin clean white sticker rim around the whole hedgehog, no white lines inside. Plain light blue background, one single object, centered, nothing else in the picture.
```

**Dockorna** (älgen, haren, ugglan, ekorren, igelkotten) är hopsatta: [`dockor-prov.jpg`](dockor-prov.jpg). Mått och prompter ligger i `rekvisita/alg-fyra.md`, `hare-skog.md`, `uggla-parl.md`, `ekorre-skog.md` och `igelkott-boll.md`. Rörelserna provas i `riggtest.py`: [`riggtest-ark.jpg`](riggtest-ark.jpg), och `riggtest.mp4` när den är renderad.

## Nallen kurar ihop sig

Sanna gör klippet i Flow. Samma stillbild i båda rutorna: `start-framifran.jpg`. 16:9, 720p. Ansiktet ritas i kod, så huvudet får bara sänkas lite och aldrig vridas bort.

```prompt
2D picture-book cartoon of a seated teddy bear in a red striped t-shirt, facing the viewer. The bear slowly curls up and makes itself small and round: it lays both paws on the middle of its tummy, lifts its shoulders softly and lowers its head a little towards its chest, still facing the viewer. It stays curled up and still for two seconds, then slowly straightens up again, lowers both arms and ends in exactly the same pose as it started. The paws stay on the tummy the whole time and never come near the face. The whole face stays visible the whole time. The arms stay short and thick, the same length as at the start. The face is smooth plain brown fur with only the cream muzzle and brown nose. The paws are smooth, simple round shapes. Same drawing, outlines, colors and stripes throughout. Locked camera, no zoom. Flat plain green background, no shadows. Silent.
```

## Lagren

Lagren har ingen kontur och ingen vit kant, bara släta former med svagt kritkorn (Sanna 2026-12-23 i 107).

**Gjort 2026-12-24** i Google Flow (Nano Banana 2.1, 0 krediter, två varianter av varje, originalen i `lager/original/`). **Godkänt av Sanna 2026-12-24** (*"Approve forest"*), och sedan ändrat efter hennes ord: *"add more forest bg in horisont"*, *"darker green trees"* och *"more colorful leaf hög"* (de tre ändringarna: ⏳ väntar på Sanna). [`lager-prov.jpg`](lager-prov.jpg) visar bakgrunden, de fyra stoppen och fikapausens tre saker, och [`slutbild-prov.jpg`](slutbild-prov.jpg) hej då-bilden.

- `lager/bakgrund.py` gör `skogen.jpg` ur variant 2. Fönstret lägger bilden spegelvänd bredvid sig själv, så åsarna är låga och ligger plant vid kanterna. Vid horisonten står tre bleka rader av våra egna granar och björkar, med ett helt träd mitt på varje skarv.
- `lager/klipp.py` klipper ut resten ur den rosa bottnen: `gran`, `bjork`, `ugglans-trad` (nära), `ugglans-trad-hel` (hela trädet, till återblicken), `gran-liten`, `stubbe`, `mossa`, `blabarsris`, `lovhog`, `lov-1` till `lov-4`, `gren` och `grankant`.
- **Färgerna** ändras i `klipp.py` (`GRON` för träden, `LOV` för löven), inte i Flow. Kör sedan `bakgrund.py`, `prov.py` och `till-film.py`.
- `lager/till-film.py` kopierar allt till `produktion/kritans-resa/stopp/media/`: `skogen.jpg`, `skog-*.png`, `form-stubbe`, `form-blabar`, `form-lovhog` och de fem djuren (med små kopior, `…liten`).
- **Konturerna** till fikapausen ligger i `nalle-flow/fika/data/form-{stubbe,blabar,lovhog}-kontur.json`, med detaljstrecken i `detaljer`. [`kontur-prov.jpg`](kontur-prov.jpg) visar dem på bilderna och för sig.
- `lager/prov.py` gör kontaktarket. Måtten och platserna där är utgångsläget för scenerna.
- **Lövhögen:** högen ligger bakom igelkotten och en rad lösa löv framför. Löven kan därför glida av ett och ett.
- **Grenarna** på hej då-bilden ritas bakom granen, så att de växer ut ur den.

**Bakgrunden** (16:9, referens `produktion/kritans-resa/stopp/media/isen.jpg`)

```prompt
Same picture as the reference in composition, crayon texture and calm flat side view: the same horizon height and the same large open sky with two small soft clouds near the middle. Change the place to a friendly Swedish forest landscape in late summer, in warm afternoon light. Light blue sky that turns soft warm cream near the horizon, bright and open. Far away two very low, wide, gently rounded forest ridges in pale blue green and soft sage green, drawn as simple smooth shapes, low and almost flat at the left and right edges of the picture. The ground is one smooth, open, even clearing in warm moss green with a few long soft curved crayon strokes, empty so that animals can be placed there. Very minimal, large simple shapes, no outlines, subtle crayon grain. Bright, warm and airy, never dark, never dense. No trees, no bushes, no mushrooms, no flowers, no snow, no water, no road, no animals, no people, no buildings, no text. The left and right edges match so the picture can repeat. Fills the whole picture edge to edge.
```

**Granen och björken**

```prompt
Use the first reference only for the soft wax crayon texture and simple picture-book shapes. The second reference shows only the silhouette of the spruce tree: keep its friendly shape with soft rounded tiers, but without its dark outline and without its white rim. Simple big rounded shapes, very few details, flat colors, two or three close tones per shape, no outlines, subtle crayon grain. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture, both filling almost the whole height of the picture. Two separate tall trees. Left: one tall friendly spruce tree in warm fresh green with four wide soft rounded tiers and a short brown trunk, no cones. Right: one tall slim birch tree with a straight cream white trunk with a few soft grey marks and one light rounded crown in soft green with a little yellow. Flat bottoms.
```

Referenser: `lager/original/stilreferens.jpg` och `gran-form.jpg` (granens form ur introt). Resten har bara stilreferensen.

**Ugglans träd, helt**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, flat colors, two or three close tones per shape, no outlines, subtle crayon grain. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, the object completely inside the picture and filling almost the whole height. One single sturdy old tree with a very thick, straight, smooth warm brown trunk, about one third as wide as the picture. In the middle of the trunk one large, simple, round hole in a warm medium brown, a little darker than the trunk, not black, empty inside. Just below the hole one thick, long, perfectly straight horizontal branch reaching out to the left, smooth, with only two small green leaves at its tip. On top one large rounded leafy crown in fresh green, wider than the trunk. Flat bottom.
```

**Ugglans träd, nära, 1:1, referens: det hela trädet, variant 2 används**

```prompt
Same tree as the reference: the same colors, the same soft wax crayon texture, the same simple rounded picture-book shapes, no outlines, subtle crayon grain, the same flat plain pink background. Change only the proportions: show the tree closer, so that the thick straight trunk is almost half as wide as the picture and goes straight down to the bottom, and only the lower part of the large rounded green leafy crown is seen as a wide band along the top of the picture. The round hole in the trunk is much bigger, a simple clean circle more than half as wide as the trunk, in warm medium brown, a little darker than the trunk, not black, empty inside, with a slightly lighter soft rim along its lower edge. The straight horizontal branch reaches out to the left from the trunk just below the hole; it is twice as thick as in the reference, smooth, perfectly straight along the top, and has only two small green leaves at its tip. No animals, no faces, no text, no shadows, no white rim.
```

**Liten gran, stubbe, mossa och blåbärsris**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, flat colors, two or three close tones per shape, no outlines, subtle crayon grain. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Four separate objects in a row. First: one small, round, chubby young spruce tree in fresh green with three soft tiers. Second: one short, wide tree stump in warm brown with softly flared roots, three soft bark lines, and a light oval top with two growth rings, clear simple shape that is easy to draw in one stroke, no moss. Third: one low, wide, soft cushion of bright moss green moss, shaped like a thick rounded cap that could lie on top of the stump, with a soft bumpy edge. Fourth: one low, wide blueberry plant with small rounded green leaves and seven large round deep blue berries. Flat bottoms.
```

**Lövhögen och de lösa löven**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, flat colors, no outlines, subtle crayon grain. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Left, large: one low, wide, rounded pile of dry birch leaves in late summer colors, soft yellow, ochre, light brown and a few pale green leaves, about twice as wide as it is tall, with whole, large, simple oval leaves clearly readable all over it, a clear simple outline that is easy to draw in one stroke, no red leaves. Right, four loose single leaves of the same kind, well apart from each other, each one large simple oval birch leaf with one soft middle line: one yellow, one ochre, one light brown, one pale green. Flat bottom on the pile.
```

**Grenarna**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, flat colors, two or three close tones per shape, no outlines, subtle crayon grain. No white sticker rim, no shadows, no animals, no people, no faces, no cones, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Two separate spruce branches, one above the other, each almost as wide as the picture. Top: one long, thick, perfectly straight horizontal warm brown branch, smooth and clearly visible along its whole upper side so that a small animal could stand on it, with one row of large soft rounded fresh green spruce sprays hanging down below it. Bottom: one long soft drooping spruce bough in fresh green, made of five large rounded scalloped tiers of needles, like the edge of a curtain, straight along the top.
```
