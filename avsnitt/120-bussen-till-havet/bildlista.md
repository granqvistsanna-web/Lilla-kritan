# Bildlista – Avsnitt 120 Bussen till havet

**Allt som hör till havet görs nytt** (Sanna 2026-12-25: *"create new assets and dont rely on the earlier ones"*): vattnet, korallerna, sjögräset, stenarna, de fyra djuren, fiskarna, snäckan och vågen. Inga äldre bilder av de sakerna används, inte heller som formreferens. Referenserna är bara för seriens stil: `flodhast-forlaga-2.jpg` (klistermärken), `lager/original/stilreferens.jpg` i 111 (lager) och `isen.jpg` (bakgrundens lugna sidovy). Seriens fasta delar (planeten, bussen, fönstret, kritan, rullgardinen, muggen, nallen, prenumerera) är samma i alla resor och behålls.

Bilderna görs i Flow, Nano Banana 2.1, 0 krediter, två varianter av varje. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md): förlagan godkänns före dockarket.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Bakgrund | ljust turkost vatten, låga sanddyner, solstrimmor | **ny**, prompt nedan | ✅ vald 2026-12-25 |
| 2 | Kod | solstrimmor som rör sig, ljusnät på sanden, små bubblor, sandmoln vid hjulen | **ny** i fframes | ☐ |
| 3 | Kod | glas i bussens fönster utifrån, en svag ljus ton över nallen | **ny** i `utsidan/`. Tonas bort före glidet in | ☐ |
| 4 | Kod | bubblor bakom träramen i fönsterbilden | **ny** i `stopp/`, i lagret utanför rutan | ☐ |
| 5 | Lager | stor rosa korall, hög och bred orange korall, rund gul, solfjäder i lila | **ny**, prompt nedan | ✅ vald 2026-12-25 |
| 6 | Lager | sjögräs: tre lösa strån och ett litet knippe | **ny**, prompt nedan | ✅ vald 2026-12-25 |
| 7 | Lager | rund sten (krabban), stor låg sten (bläckfisken) | **ny**, samma ark som 6 | ✅ vald 2026-12-25 |
| 8 | Intro | ikonen vågen till planeten (`HAVET` i koden finns) | **ny**, prompt nedan. Ersätter introts gamla våg | ✅ vald 2026-12-25 |
| 9 | Djur | **krabban**, framifrån | **ny**, prompt nedan | ✅ vald 2026-12-25 |
| 10 | Djur | **sköldpaddan** i profil | **ny**, prompt nedan | ✅ vald 2026-12-25 |
| 11 | Djur | **bläckfisken**, framifrån | **ny**, prompt nedan | ✅ vald 2026-12-25 |
| 12 | Djur | **delfinen** i profil, vänd åt vänster | **ny**, prompt nedan | ✅ vald 2026-12-25 |
| 13 | Djur | två små fiskar, en gul och en blå, vända åt vänster | **ny**, prompt nedan. Öga och mun i kod | ✅ vald 2026-12-25 |
| 14 | Fikapausen | snäckan | **ny**, prompt nedan. Sedan kontur (`verktyg/kontur.py`) | ✅ vald 2026-12-25 |
| 15 | Fikapausen | sjögräset | knippet i nr 6. Kontur | ☐ |
| 16 | Fikapausen | korallen | den stora rosa i nr 5, så att barnet känner igen den i slutet. Kontur | ☐ |
| 17 | Nallen | klappar, sträcker på halsen, vinkar, dricker, fnissar, gungar | seriens klipp: `klappar`, `stracker`, `arm`, `kakao`, `fnissar`, `gungar`. Inget nytt Flow-klipp | ☑ |
| 18 | Nallen | letar med blicken, lutar örat mot snäckan | blicken och lutningen i kod, på `andas`. Prova i närbilden | ☐ |
| 19 | Miniatyr | delfinen stor, nallen i bussfönstret | ny, när delfinen är godkänd | ☐ |

**Gjort 2026-12-25 (0 krediter):** [`djur-prov.jpg`](djur-prov.jpg) (djuren, A och B), [`lager-prov.jpg`](lager-prov.jpg) (vattnet, lagren och sakerna, A och B) och [`havet-prov.jpg`](havet-prov.jpg) (allt i samma bild, byggt av `prov.py` med grova urklipp och provögon). Originalen ligger i `original/` och `lager/original/`.

**Valt av Sanna 2026-12-25** (*"Ta dina förslag"*): **A** för djuren, korallerna, sjögräset, snäckan och vågen, **B** för vattnet (låga dyner i kanterna, så att skarven inte syns) och fiskarna (sidfenan utan vit kant). Till dockarken:

- Krabban har tre ben på varje sida i båda varianterna. Den ska ha fyra, benen är lika och görs på arket.
- Sköldpaddan A har en liten målad mun som ska bort.
- Bläckfisken A har huvudet som egen bit, och alla åtta armar syns. I B sitter armarna ihop med huvudet.
- Delfinen gjordes om en gång. Omgång 1 (`delfin-omgang-1-*.jpeg`) såg ut som en val. Stjärtfenan sitter ihop med kroppen och ska vara en egen bit.

**Lagren** är klippta med `lager/klipp.py` till `lager/*.png` och `lager/havet.jpg`. Originalen är 1376 px breda. Behövs mer skärpa i närbilderna hämtas samma bilder i 2K ur Flow.

**Bussen under vattnet (stillbild, `buss-prov.py`):** [`buss-prov.jpg`](buss-prov.jpg). Bussen är lyft ur filmen från savannen och nallen ur filmen från isen. Bussen står på sanden, havet syns genom rutorna och glaset är en svag ljus ton. Rörliga bubblor, ljusnät och sandmoln görs i filmen.

**Svagare vita linjer** (Sanna 2026-12-25: *"make white lines less noticeable"*): djurens och fiskarnas vita kant 2,4 px i bild (förut ca 6) och lite genomskinlig, ingen vit kant mellan kroppsdelarna, och solstrimmorna i vattnet på 35 % (`STRIMMOR` i `lager/klipp.py`). Gäller även dockorna. Nallens kant är seriens och är orörd.

**Dockorna ✅ godkända av Sanna 2026-12-25** (*"Godkänn dockorna"*)**:** [`dockor-prov.jpg`](dockor-prov.jpg), tre ställningar av varje. `python3 dockor/bygg.py [djur]` klipper Flows dockark (variant 1 av varje, 0 krediter, promptar som börjar "Character parts sheet for the same cartoon … puppet", referensen är den valda förlagan) och skriver `dockor/<djur>/cut/` och `<djur>-rigg.json`.

- Krabban: 15 delar, fyra ben per sida (Flows fyra ben används två gånger var), klon och fingret för sig. Klon nyper när `finger-v`/`finger-h` vrids.
- Sköldpaddan: 7 delar, den målade munnen borttagen, svansen ur variant 2.
- Bläckfisken: 9 delar, åtta armar. Vinkar med `arm-h1` åt minus (plus går in bakom huvudet), högst 20 grader.
- Delfinen: 4 delar, kroppens bakkant tonad över stjärtfenan och ingen skugga mellan delarna (den syntes som ett band). Stjärtfenan högst 9 grader upp och 11 ner.

Rörelseprov ✅ godkänt av Sanna 2026-12-25 (*"Godkänn rörelserna"*): `riggtest.mp4` (25 s, `riggtest.py`): krabban nyper och går i sidled, sköldpaddan simmar och sträcker på halsen, bläckfisken vinkar, delfinen simmar förbi. Klon och fingret följer armen (`kopplad`).

Kvar: kopian till `assets/rekvisita/` och `stopp/media/` när de är godkända.

**Storlekar (förslag, provas i kontaktark):** delfinen är störst, ca 640 px bred i fönstret. Sköldpaddan ca 480 bred, bläckfisken ca 440 bred med armarna, krabban ca 320 bred och fiskarna ca 90. På gruppbilden är krabban tydligt liten.

**Färger mot det turkosa vattnet:** krabban korallröd, sköldpaddan olivgrön med varmbrunt skal, bläckfisken lila, delfinen klarblå med gräddvit mage. Inget djur är turkost. Den gula kritkonturen syns mot alla fyra.

## Djuren, förlagorna

Flow, Nano Banana 2.1, 4:3, två varianter av varje. Referens: `assets/rekvisita/flodhast-fyra/flodhast-forlaga-2.jpg` (bara stilen), inget annat. Inga målade ögon eller munnar. Dockarken skrivs när Sanna har valt.

**Krabban** (framifrån, varje klo är två bitar så att den kan öppnas)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book crab in warm coral red, seen exactly from the front, standing on short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One wide, round, soft body like a flattened oval with a lighter peach belly. Two big rounded claws raised up and out at the left and the right, each on a short thick arm; each claw is made of two separate stickers, one large rounded lower part and one smaller rounded upper finger, slightly open, with soft round tips and no teeth. Four short, thick, rounded legs on each side at the bottom, all the same shape. Two short eye stalks on top of the body with plain round knobs. The face is blank: no eyes, no pupils, no mouth, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no spots, no small details. Plain light blue background, nothing else in the picture.
```

**Sköldpaddan** (i profil, simmar; halsen är hel in under skalet)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book sea turtle, seen exactly from the side, facing left, floating calmly in a level swimming pose. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One big, smooth, rounded domed shell in warm brown with five or six large simple rounded patches in lighter honey brown, and a narrow cream belly edge below. A big round head in profile with a short soft rounded snout, soft olive green, on a short thick neck that goes in under the front edge of the shell. One long, wide, rounded near front flipper is a separate sticker on top of the body, pointing down and back; one short rounded near back flipper; the far flippers are a little darker and behind the body. One tiny rounded tail. Flippers only, no legs, no feet, no toes, no claws. The face is blank: no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small scales, no small details. Plain light blue background, nothing else in the picture.
```

**Bläckfisken** (framifrån, åtta hela armar som inte korsar varandra)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book octopus in soft warm purple, seen exactly from the front, sitting upright. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim. One very big, smooth, round head like a soft balloon, a little wider at the bottom. Exactly eight arms, four on the left side and four on the right side, spread out evenly like an open fan below the head. Every arm is one whole separate sticker: thick at the top, getting thinner, with one gentle curve and a small soft curl at the tip. The arms do not cross, do not touch each other and are all fully visible from root to tip. The arms have slightly different curves, not mirror copies. A few large, simple, round lighter lilac suction cups along the lower edge of each arm. The tops of the arms go in behind the head. The face is blank: no eyes, no mouth, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no spots, no small details. Plain light blue background, nothing else in the picture.
```

**Delfinen** (i profil, rak simställning, stjärtfenan som egen bit)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book dolphin, seen exactly from the side, facing left, swimming calmly in a level, almost straight pose, with the snout at the left and the tail at the right. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One plump, smooth body in clear medium blue with a cream white belly, a big rounded forehead and a short rounded snout, getting narrower towards the tail. One soft, low, rounded back fin leaning backwards, not pointed. One rounded near side flipper is a separate sticker on top of the body; the far flipper is a little darker and behind the body. The tail fluke is a separate sticker at the narrow back end: wide and soft, with two large rounded lobes that are both clearly visible. The face is blank: no eyes, no mouth line, no smile, no cheeks, no blowhole. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. No water, no splash, no bubbles. Plain light yellow background, nothing else in the picture.
```

Delfinen omgång 2 (den som visas), med `original/delfin-omgang-1-a.jpeg` som enda referens:

```prompt
Redraw the dolphin in the reference so that it clearly reads as a dolphin and not as a whale. Keep the drawing style, the clear medium blue, the cream white belly, the soft wax crayon texture, the plain light yellow background and the separate stickers with thin white sticker rims. Keep it exactly from the side, facing left, swimming level. Change the proportions: a slimmer, longer, smoothly streamlined body, about three times as long as it is tall, thickest just behind the head and narrowing gently to a slim tail stem; a smaller rounded forehead; and a clearly visible, longer, soft rounded beak-like snout, about one sixth of the body length, with a clear dip between forehead and snout. One soft curved back fin in the middle of the back, leaning backwards, with a rounded tip. One rounded near side flipper as a separate sticker on top of the body, the far flipper a little darker and behind the body. The tail fluke is a separate sticker with two wide soft rounded lobes, both clearly visible. Still cute, soft, rounded and friendly for a toddler. The face is blank: no eyes, no mouth line, no smile, no cheeks, no blowhole. Flat colors, thin slightly darker crayon outline, very little shading. Nothing else in the picture.
```

**Kolla i förlagorna före dockarken:** bläckfisken har exakt åtta armar och alla går att klippa ut hela, krabban har fyra ben på varje sida, delfinen är vänd åt vänster med rund ryggfena, och inget ansikte är målat.

## Rörelserna i riggen

- **Krabban:** benen trippar i två grupper, kroppen håller höjden. Klapper: det övre fingret vrids 20° mot det undre. Nick: hela kroppen 4°.
- **Sköldpaddan:** fenorna 15° på 2,4 s, framfenan först. Huvud och hals glider ca 40 px framåt. Halsens rot är lång, så att den aldrig släpper skalet.
- **Bläckfisken:** åtta armar med vridpunkten under huvudet, måtten står i [`manus.md`](manus.md) under stopp 3. Huvudet andas 1,5 %.
- **Delfinen:** stjärtfenan vrids ±12° upp och ner på 1,2 s, kroppen lutar ±2° efter. Aldrig i sidled, så simmar fiskar.

## Vattnet, lagren och sakerna

Lagren har ingen kontur och ingen vit kant, bara släta former med svagt kritkorn (Sanna 2026-12-23 i 107). Fiskarna, snäckan och vågen är klistermärken med tunn vit kant.

**Vattnet och sanden (16:9)**

```prompt
Use the reference only for the soft wax crayon texture and the calm flat side view with a low horizon. Draw a completely different place: the shallow, sunny bottom of a tropical sea, seen from the side under the water, for a toddler picture book. The whole upper part is clear, bright, light turquoise water: almost white aqua at the top, turning gently into clear light turquoise further down, never dark blue. A few very wide, soft, pale sunbeams fall down from the top. Far away two very low, wide, gently rounded sand dunes in pale aqua, almost flat at the left and right edges. The ground is one smooth, open, even floor of warm light sand with a few long soft curved crayon strokes, empty so that animals can be placed there; it fills the lowest third of the picture. Very minimal, large simple shapes, no outlines, subtle crayon grain. Bright, airy and friendly. No water surface line, no waves, no sky, no clouds, no corals, no seaweed, no stones, no shells, no bubbles, no fish, no animals, no people, no text. The left and right edges match so the picture can repeat. Fills the whole picture edge to edge.
```

**Korallerna (16:9)**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Draw different objects: four separate sea corals in a row. Simple big rounded shapes, very few details, flat colors, two or three close tones per shape, no outlines, subtle crayon grain. No white sticker rim, no shadows on the ground, no fish, no animals, no faces, no text. Seen straight from the side. Flat plain light blue background, objects well apart and not touching, every object completely inside the picture, flat bottoms. First, the tallest: one big friendly branching coral in warm coral pink, with a short thick trunk and seven thick, soft, rounded branches like chubby fingers, a clear simple silhouette that is easy to draw in one stroke. Second: one very wide, high, dense coral in warm orange, shaped like a big rounded bush of thick soft lobes, completely solid with no holes. Third: one low, round, dome-shaped coral in soft golden yellow with a few wide wavy lines. Fourth: one fan-shaped coral in soft lilac with five wide rounded lobes.
```

**Sjögräset och stenarna (16:9)**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Draw different objects from the bottom of the sea. Simple big rounded shapes, very few details, flat colors, two or three close tones per shape, no outlines, subtle crayon grain. No white sticker rim, no shadows on the ground, no fish, no animals, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture, flat bottoms. Six separate objects in a row. First, second and third: three single tall blades of seaweed, each one wide, soft ribbon with a gentle wave and a rounded tip, in fresh green, medium green and light yellow green, all with different curves. Fourth: one small full tuft of seaweed made of five wide wavy rounded blades growing from one point, in fresh green, a clear simple silhouette. Fifth: one round smooth stone in warm light grey beige, almost as tall as it is wide. Sixth: one wide, low, smooth flat-topped stone in warm grey lilac, three times as wide as it is tall.
```

**De två små fiskarna (4:3)**

```prompt
Use the reference only for the drawing style, the thin white sticker rim and the simple big rounded shapes. Draw a different subject: two small, separate, chubby, friendly toddler picture book fish, well apart and not touching, one above the other. Both are seen exactly from the side and face left, with the rounded nose at the left and the tail at the right. The upper fish is sunny golden yellow with a slightly deeper yellow tail and fins, a plump round body and a soft fan tail. The lower fish is clear bright blue with a lighter blue belly, a slightly longer oval body and a soft heart-shaped tail. Each fish has one small rounded back fin and one small rounded side fin, plain bodies with no stripes and no scales. The tail is its own sticker overlapping the body. The faces are blank: no eyes, no mouth, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small details. One thin clean white sticker rim around each fish. Plain light pink background, nothing else in the picture.
```

**Snäckan (1:1)**

```prompt
Use the reference only for the drawing style, the thin white sticker rim and the simple big rounded shapes. Draw a different subject: one single empty seashell for a toddler picture book, a plump, rounded spiral sea snail shell seen from the side, lying on its side with the pointed spiral tip at the upper right and the wide rounded opening at the lower left. Four soft, thick, rounded swirls getting smaller towards the tip. Warm peach pink with cream bands along the swirls and a soft darker rose inside the opening. A clear simple silhouette that a two-year-old recognises at once and that is easy to draw in one stroke. No animal inside, no face, no eyes, no sand, no spikes. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, few large shapes. One thin clean white sticker rim around the whole shell. Plain light blue background, one single object, centered, nothing else in the picture.
```

**Vågen till introt (1:1)**

```prompt
Use the reference only for the drawing style, the thin white sticker rim and the simple big rounded shapes. Draw a different subject: one single friendly ocean wave as an icon for a toddler picture book, seen from the side. One big, chubby, rounded wave in clear bright turquoise that curls over softly to the left, with a thick, soft, rounded cream white foam edge along the curl and two or three wide lighter turquoise curved bands inside. The base is low, wide and softly rounded at both ends, like a little hill of water, never a straight cut edge or square corners. Calm and playful, not big or scary. No face, no drops, no fish, no boat, no sun. Flat colors with soft wax crayon texture, thin slightly darker turquoise crayon outline, very little shading, few large shapes. One thin clean even white sticker rim around the whole wave. Plain light yellow background, one single object, centered, nothing else in the picture.
```
