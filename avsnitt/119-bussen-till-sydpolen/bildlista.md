# Bildlista – Avsnitt 119 Bussen till Sydpolen

Det fasta (planeten, bussen, fönstret, kritan, rullgardinen, muggen, nallen, prenumerera) finns i 104 och 106. Djurens förlagor är valda, resten är inte gjort. Fråga Sanna före krediter. Djuren görs efter [`djurdocka-profil.md`](../../format/djurdocka-profil.md): förlagan godkänns före dockarket.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Intro | platsen *Sydpolen* (en ny `Plats`), ikonen isgrottan med tunn vit kant och skugga som isberget | ny, samma bild som nr 6. Punkten på kartan och iskanten: se **Öppet** i [`manus.md`](manus.md). ✅ gjort 25/12, godkänt av Sanna 25/12 (*"Godkänn båda"*): `film/del-intro.mp4`, bilderna ur `intro/bygg.py`, punkt [0.56, 0.905] **30/12:** ikonen är nu stolpen (nr 21), `intro/bygg.py` gör `sydpolsstolpe.png`. | ☑ |
| 2 | Bakgrund | blekt rosa himmel, låga blå isåsar, blåvit mark. Mjuka moln | ny, 16:9, `isen.jpg` som referens för kompositionen | ☑ |
| 3 | Lager | isblocken, den höga och den låga drivan, snöhögen | `isen-block-1`, `isen-block-2`, `isen-driva-hog`, `isen-driva-lag` och `isen-hog` finns, men är turkosa. Färgas om till klarblått i kod, i egna kopior (`syd-…`) | ☑ |
| 4 | Lager | mörkblått hav med låga, runda vågor | `isen-hav` är en smal turkos remsa. Ny | ☑ |
| 5 | Lager | den lugna viken med låg iskant, i två lager: vattnet bakom, iskanten framför | ny. Pingvinerna kommer upp mellan lagren | ☑ |
| 6 | Lager | **isgrottan**: en rund blå kulle med stor, rundad öppning, klarblå inuti | ny. Används i introt, landskapet, fikapausen och slutet **30/12: borta ur filmen** (såg ut som en igloo, Sanna: *"heter det inte igloo"*). Ersatt av nr 19–21. | ☑ |
| 7 | Lager | istappar under ett isblocks kant | ny, samma bild som nr 13 | ☑ |
| 8 | Djur | **albatrossen** i profil, med infälld vinge och två utfällda | ny docka, prompt nedan | ☑ |
| 9 | Djur | **sjöelefanten** i profil, på magen | ny docka, prompt nedan. Riggas som sälen (`assets/rekvisita/sal-gra/bygg.py`), som också saknar ben | ☑ |
| 10 | Djur | **späckhuggaren**, upprätt i vattnet | ny docka i ett stycke 2026-12-30, prompt i [`rekvisita/spackhuggare.md`](../../rekvisita/spackhuggare.md) | ☑ |
| 11 | Djur | **pingvinen** i tre storlekar | bilden finns, men behöver bli docka, prompt nedan | ☑ |
| 12 | Liten kopia | djuren i återblicken och på gruppbilden (`…liten`) | görs ur dockorna | ☐ |
| 13 | Fikapausen | istappen som hänger från en snökant, med två små bredvid | ny, och kontur med `verktyg/kontur.py`. Droppen ritas i kod. ✅ gjord 25/12, godkänt av Sanna 25/12 (*"Godkänn båda"*): `fika/`, [`fika-prov.jpg`](fika-prov.jpg) **30/12: ersatt av nr 19.** | ☑ |
| 14 | Fikapausen | isgrottan | samma bild som nr 6, och kontur. ✅ gjord 25/12, godkänt av Sanna 25/12 (*"Godkänn båda"*): `fika/` **30/12: ersatt av nr 20.** | ☑ |
| 15 | Fikapausen | vågen | `vag.png` finns i `nalle-flow/intro/media/`. Behöver kontur. **Samma våg är ikon för havet** (120), så prova den bredvid och gör en egen om de blir för lika. ✅ 25/12: egen våg ur Flow (0 krediter, `lager/syd-vag.png`), inte havets ikon. godkänt av Sanna 25/12 (*"Godkänn båda"*): `fika/` **30/12: ersatt av nr 21.** | ☑ |
| 19 | Fikapausen, lager | **huset på ben**: orange hus med snö på taket, fyra gula fönster och fyra höga mörka ben | ny 30/12, Flow (0 krediter): `original/lager-flow/sak-hus.jpeg` → `lager/syd-hus.png`. Står också långt bort i landskapet och i återblicken (`syd-hus-mark.png`, med skugga och snö vid fötterna) | ☑ |
| 20 | Fikapausen, lager | **den röda båten**: liten rund isbrytare åt vänster, rött skrov med vit rand, vit hytt med tre runda fönster, gul skorsten | ny 30/12, Flow: `sak-bat.jpeg` → `lager/syd-bat.png`. Vattnet och isflaket i fikapausen ritas i kod. I återblicken ligger den i en vik | ☑ |
| 21 | Fikapausen, lager, intro | **stolpen**: röd- och vitrandig stolpe med stor blank silverkula i en liten snöhög | ny 30/12, Flow: `sak-stolpe.jpeg` → `lager/syd-stolpe.png`. Ikon i introt, och platsen där bussen stannar i slutet (`syd-stolpe-mark.png`) | ☑ |
| 16 | Nallen | breder ut armarna, sträcker på sig, fnissar, vinkar | `gungar` i lugn fart, `stracker`, `fnissar`, `arm`. Inget nytt Flow-klipp | ☑ |
| 17 | Nallen | brummar tillbaka, huttrar, tittar ner i vattnet | `andas`, och hakan, munnen (ett litet O) och blicken i kod | ☐ |
| 18 | Kod | vingarna som fälls ut, nosen som dinglar, fenan som sjunker, bubblorna, pingvinernas båge och landning, droppen, ljuset i grottan | i `produktion/kritans-resa/stopp/` och `nalle-flow/fika/` | ☐ |

**Lagren** har ingen kontur och ingen vit kant, bara släta former med svagt kritkorn. Prompterna står sist, under *Landskapet*.

**Färger (förslag):** himlen `#F6D9DC` till `#FBEFEA`, isen `#8FC3EA` med ljus `#D6EBF8`, havet `#24487A`, det inre av grottan `#3F8FDB`. Kritövergången i isrosa: `b-f0b7c4`.

**Storlekar i fönstret (förslag, provas i kontaktark):** sjöelefanten är störst, ca 420 px hög och 850 bred. Späckhuggaren når ca 480 px över vattnet. Albatrossen är ca 330 px hög, och ca 600 med vingarna ute. Pingvinerna är 330, 300 och 200. Alla får plats till höger om x 770, så att nallen inte skymmer dem.

## Håller pingvinen vi har?

Jag har jämfört [`pingvin.png`](../../assets/rekvisita/pingvin/cut/pingvin.png) med valen, sälen och isens lager.

**Det som håller:** kritstrukturen, färgerna, den runda formen och riktningen (åt vänster).

**Det som inte håller:**
- Den är **en enda bild**. Huvudet kan inte titta ner i vattnet eller nicka, och vingen kan inte lyftas.
- Den vita kanten är 16 px på 978, ungefär dubbelt så tjock som dockornas 7 px på 1024.
- Ryggen har vita korn som syns tydligt på det mörka. Dockorna är lugnare.

**Förslag:** en ny docka med den gamla bilden som referens, så att det är samma pingvin som i Kritans ABC. Bilden i ABC ändras inte. Flow kostade 0 krediter för de tidigare djuren.

**Reservplan:** den gamla bilden med tunnare kant. Den kan skutta upp, landa och vagga, men bara luta hela kroppen. En nick blir en liten bugning.

## Djuren, förlagorna

Flow, Nano Banana 2.1, 4:3, två varianter av varje. Referens: `assets/rekvisita/flodhast-fyra/flodhast-forlaga-2.jpg` (bara stilen). Pingvinen får också `assets/rekvisita/pingvin/cut/pingvin.png`. Dockarken står längre ner.

**Gjort 2026-12-25 (0 krediter), ✅ Sanna valde albatross A, sjöelefant A, späckhuggare A och pingvin B (*"A, A, A och B"*):** A och B av varje i [`djur-prov.jpg`](djur-prov.jpg), och samma ark med provögon i [`djur-prov-ogon.jpg`](djur-prov-ogon.jpg). Filerna ligger i `original/`. Späckhuggaren och pingvinen är från omgång 1. Albatrossen såg ut som en mås och sjöelefanten var stel, så A och B av dem är från omgång 2.

**Till dockarken:**
- Albatrossen: inget näshål, och de utfällda vingarna ska vara mycket längre än kroppen. På förlagan är den infällda vingen bara lite längre än stjärten.
- Sjöelefanten: ingen vit kant mellan nosen och huvudet, så att nosen ser fastvuxen ut.
- Späckhuggaren: ögat ritas med en grå ring, annars försvinner det i det svarta.
- Pingvinen: utan vita korn på ryggen.

**Albatrossen** (vingen infälld på förlagan; de utfällda vingarna görs på dockarket som egna bitar, den närmre och en mörkare bortre)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book albatross, seen exactly from the side, facing left, standing still on two short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. A big round creamy white head in profile with a long, thick, soft pink beak that ends in a small rounded downward tip. A plump, egg-shaped creamy white body with a short rounded dark grey tail. One very long folded wing in soft charcoal grey lies along the side of the body as a separate sticker, made of three broad, simple, rounded layers, and its rounded tip reaches a little past the tail. Two short, sturdy, soft pink legs with simple flat rounded webbed feet; the far leg is a little darker and behind the near leg. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small feathers, no small details. Plain light blue background, nothing else in the picture.
```

Omgång 2 (den som visas), med `original/albatross-omgang-1-referens.jpeg` som enda referens:

```prompt
Redraw the bird in the reference as a cuter, rounder toddler picture book albatross. Keep the drawing style, the creamy white body, the soft pink beak and legs, the soft wax crayon texture and the separate stickers with thin white sticker rims. Keep it exactly from the side, facing left, standing still. Change the proportions: a much bigger, perfectly round head, almost half as big as the body, on a very short thick neck; a long, thick, chunky, rounded pink beak with a small soft rounded downward tip; a short, plump, egg-shaped body; two very short, thick legs with simple flat rounded webbed feet without toe lines. The most important change is the wing: one very long folded wing in soft charcoal grey, clearly longer than the whole body, lying along the back and reaching far out past the tail with a soft rounded tip, made of only three broad, smooth, simple overlapping layers from light grey to dark grey, no feathers drawn. It must clearly read as an albatross with enormous folded wings, not as a seagull. The head is its own sticker in front of the body. The face is blank: no eyes, no mouth line, no smile, no nostril, no cheeks. Flat colors, thin slightly darker crayon outline, very little shading, no feather strokes. Plain light blue background, nothing else in the picture.
```

**Sjöelefanten** (orange botten som sälen, för att den grå kroppen ska gå att klippa ut)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, sleepy, friendly toddler picture book elephant seal, warm brown-grey, seen exactly from the side, facing left, lying on its belly with the head lifted. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. A big round head in profile with one large, soft, rounded, droopy nose that hangs down in front like a short, thick, floppy sock, a little lighter than the head, with one small dark nostril. The nose is its own separate sticker in front of the head. A very big, heavy, smooth body like a long soft drop, thick and round at the chest and narrow at the back, with two soft rounded folds at the neck. One short rounded near front flipper is a separate sticker on top of the body; the far front flipper is a little darker and behind the body. The hind flippers are one small fan-shaped sticker at the narrow back end. Flippers only: no legs, no feet, no toes, no ears, no tusks, no teeth, no whiskers. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no scars, no spots, no small details. Plain solid light orange background, nothing else in the picture.
```

Omgång 2 (den som visas), med `original/sjoelefant-omgang-1-referens.jpeg` som enda referens:

```prompt
Redraw the elephant seal in the reference as a cuter, rounder toddler picture book elephant seal. Keep the drawing style, the warm brown-grey color, the soft wax crayon texture and the separate stickers with thin white sticker rims. Keep it exactly from the side, facing left, lying on its belly with the head lifted. Change the proportions: a bigger, softer round head in real side profile with a full round cheek; a chubby, smooth, very round body like a big soft drop, thick at the chest and narrow at the back, without wrinkles; short, simple, rounded mitten-shaped front flippers without claws or finger lines; one small simple fan-shaped hind flipper. The most important change is the nose: one big, plump, soft, rounded nose like a short fat pear, growing smoothly out of the front of the face and drooping down just a little over the place where the mouth would be, a little lighter than the head, smooth without rings or wrinkles, with one small dark nostril on the side near its tip. It is funny and friendly. It is not a long elephant trunk and does not reach below the chin. The nose is its own separate sticker. No ears, no tusks, no teeth, no whiskers. The face is blank: no eyes, no mouth line, no smile, no cheek blush. Flat colors, thin slightly darker crayon outline, very little shading, no skin folds. Plain solid light orange background, nothing else in the picture.
```

**Späckhuggaren** (upprätt, som när den tittar upp ur vattnet; vattnet ligger framför underkanten i scenen. Ögat ritas i kod framför den vita fläcken, så att fläcken inte ser ut som ett öga)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, gentle, friendly toddler picture book orca, seen exactly from the side, facing left, in an upright standing position as if it is calmly peeking straight up out of the sea. The body is vertical, the head is at the top, and the short, blunt, very round snout points to the left and slightly up. Only the head, the chest and the upper body are shown, and the body ends in one straight, flat horizontal edge at the bottom. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The back and the top of the head are soft charcoal black; the chin, throat and belly on the left side are creamy white with one smooth, simple border. One simple, soft, creamy white oval patch on the side of the head. One short, wide, rounded paddle-shaped near flipper is a separate sticker on top of the body; the far flipper is a little darker and behind the body. One separate dorsal fin with a soft rounded top on the back, on the right side. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no teeth, no cheeks. Friendly and round, never sharp. Flat colors with soft wax crayon texture, thin slightly lighter grey crayon outline, very little shading, no small details, no water. Plain solid light orange background, nothing else in the picture.
```

**Pingvinen** (samma pingvin som i ABC, i delar)

```prompt
Use the first reference only for the thin white sticker rims, the calm flat crayon surface and the way the parts overlap. The second reference shows the animal: keep the same plump egg-shaped body, soft dark blue-black back and head, big creamy white belly and face, short rounded orange beak and small flat orange feet. Draw this same very cute, chubby, friendly toddler picture book penguin, seen exactly from the side, facing left, standing upright and still. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The big round head with its creamy white face and short beak is one separate sticker in front of the body. The body is one smooth, plump egg shape. One short, rounded near flipper is a separate sticker on top of the body, hanging down; the far flipper is a little darker and behind the body. Two small, flat, rounded orange feet are separate stickers under the body, the far one a little darker. One tiny rounded dark tail at the back. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no cheeks. Flat colors with soft, subtle wax crayon texture and no white speckles, thin slightly darker crayon outline, very little shading, no small details. Plain light blue background, nothing else in the picture.
```

## Dockarken

**Gjort 2026-12-25 (0 krediter), ✅ Sanna godkände dockorna (*"Godkänn dockorna"*):** ett ark per djur, `original/<djur>-dockark.jpeg` (1152 × 864), med förlagan som enda referens. Delarna är provade ihopsatta med provögon i [`dockor-prov.jpg`](dockor-prov.jpg) (`python3 original/satt-ihop.py`). Platserna och skalorna i skriptet är utgångsläget för riggen.

- Albatrossen är variant 2 (vingarna har samma form), sjöelefanten 2 (längre fäste på bakfenan), späckhuggaren 1 (fenan lutar bakåt, åt rätt håll), pingvinen 1 (rund svans).
- Bortre ben, fötter och fenor görs mörkare i kod. Pingvinens vita korn tas bort i kod.
- **Riggade 2026-12-25** med [`rigg.py`](rigg.py), rörelser i [`riggtest.py`](riggtest.py), alla fyra i [`rorelseprov/alla-fyra.mp4`](rorelseprov/alla-fyra.mp4). ✅ Godkända av Sanna (*"Godkänn djuren"*).
- Efter godkännandet bad Sanna om tre ändringar: svagare vita linjer, sjöelefantens ansikte och pingvinen. Sjöelefanten fick ett nytt huvud och pingvinen ett nytt ark. Prompterna och måtten står i `rekvisita/albatross.md`, `sjoelefant.md`, `spackhuggare.md` och `pingvin-docka.md`. `dockor-prov.jpg` visar läget före ändringarna.

**Albatrossen**

```delar
Character parts sheet for the same cartoon albatross puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain solid light blue background, parts spaced well apart and not touching. Exactly seven parts: 1) top left, large: the creamy white body alone with its short dark grey tail, seen from the side, facing left, a plump egg shape, complete and whole also where the head and the wing cover it in the reference, smooth closed outline, NO head, NO wing, NO legs. 2) top middle: the head alone in profile facing left, the same big perfectly round creamy white head with the long thick soft pink beak, complete and closed all the way around, NO neck, NO nostril, NO eyes, NO mouth line, NO cheeks. 3) top right: the short folded wing alone, the same grey folded wing as in the reference, with only three broad smooth layers. 4) middle row, very long: one fully stretched open wing, extremely long and slim, about twice as long as the body, pointing to the right, the rounded shoulder end at the left and a soft rounded tip at the right, made of only three broad smooth layers from light grey to dark grey, no small feathers. 5) below it: the same fully stretched open wing once more, exactly the same shape, size and direction, slightly darker. 6) and 7) bottom: two separate short soft pink legs seen from the side, both exactly the same shape, straight, with a rounded top and one simple flat rounded webbed foot pointing left, the second one slightly darker. No text, no numbers, no other objects. Same crayon style and colors as the reference.
```

**Sjöelefanten**

```delar
Character parts sheet for the same cartoon elephant seal puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat warm brown-grey colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain solid light orange background, parts spaced well apart and not touching. Exactly six parts: 1) left, very large: the body alone, seen from the side, the same big soft drop shape as in the reference, thick and round at the chest on the left and narrow at the back on the right, complete and whole also where the head and the flippers cover it in the reference, smooth closed outline all the way around, the narrow back end is a simple rounded tip, no wrinkles, NO head, NO front flippers, NO hind flippers. 2) top right: the head alone in profile, the same big smooth perfectly round head, complete and closed all the way around, an empty plain round shape also where the nose covers it in the reference, NO nose, NO neck, NO ears, NO eyes, NO mouth, NO cheeks, NO whiskers. 3) next to it: the big soft drooping nose alone, the same rounded pear shape as in the reference, a little lighter, one small dark nostril near the tip, complete and closed all the way around. 4) and 5) bottom row: two front flippers seen from the side, both exactly the same shape and size, short, rounded, mitten-shaped, with a rounded top, no claws, the second one slightly darker. 6) bottom right: the hind flippers alone as one single piece, a small simple fan pointing right, with a long plain brown-grey stalk at the left end for attaching. No legs, no text, no numbers, no other objects. Same crayon style and colors as the reference.
```

**Späckhuggaren**

```delar
Character parts sheet for the same cartoon orca puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat soft charcoal black and creamy white, thin crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain solid light orange background, parts spaced well apart and not touching. Exactly five parts: 1) left, large and tall: the upright body alone, seen from the side, creamy white belly on the left side and charcoal black back on the right side with one smooth border, a rounded top where the neck would be, complete and whole also where the head and the flipper cover it in the reference, one straight flat horizontal edge at the bottom, twice as tall as in the reference, NO head, NO flippers, NO dorsal fin. 2) top right, large: the head alone in profile facing left, exactly the same head as in the reference with the short blunt round snout, creamy white chin and one creamy white oval patch, complete and closed all the way around, NO eyes, NO mouth line, NO teeth, NO cheeks. 3) and 4) bottom row: two separate flippers seen from the side, both exactly the same shape and size, short, wide, rounded paddles with a rounded top, the second one slightly darker. 5) bottom right: the dorsal fin alone, standing upright, a wide soft triangle with a clearly rounded top and a straight flat bottom edge, charcoal black, never sharp. No water, no text, no numbers, no other objects. Same crayon style and colors as the reference.
```

**Pingvinen**

```delar
Character parts sheet for the same cartoon penguin puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat colors, thin darker crayon outline, but clean dark areas without any white speckles. Each part is a separate sticker with a thin white sticker rim, on a plain solid light blue background, parts spaced well apart and not touching. Exactly seven parts: 1) left, large: the body alone, seen from the side, the same plump egg shape with the big creamy white belly on the left and the dark blue-black back on the right, complete and whole also where the head and the flipper cover it in the reference, smooth closed outline all the way around, NO head, NO flippers, NO feet, NO tail. 2) top right, large: the head alone in profile facing left, exactly the same big round dark blue-black head with the creamy white face and the short rounded orange beak, complete and closed all the way around, NO eyes, NO mouth line, NO cheeks. 3) and 4) middle row: two separate flippers seen from the side, both exactly the same shape and size, short and rounded, hanging straight down, with a rounded top, dark blue-black, the second one slightly darker. 5) and 6) bottom row: two separate small flat rounded orange feet seen from the side, both exactly the same shape and size, pointing left, the second one slightly darker. 7) bottom right: the tiny rounded dark tail alone with a short plain dark stalk at the left end for attaching. No text, no numbers, no other objects. Same crayon style and colors as the reference.
```

**Kontrollera före dockarket:** inga målade ögon eller leenden, späckhuggarens fena och sjöelefantens nos har runda former, och de fyra ser ut att höra ihop bredvid varandra. Lägg dem sida vid sida i ett kontaktark med isens lager i nya färger.

## Landskapet

**Skrivet 2026-12-25. Bakgrunden är gjord i två förslag (`original/bakgrund-a.jpeg` och `-b.jpeg`), provade i bussfönstret i [`bakgrunder-prov.jpg`](bakgrunder-prov.jpg) (`original/fonsterprov.py`), ✅ Sanna valde B (*"B"*). `lager/bakgrund.py` jämnar himlen, flyttar det högra molnet nedåt och skriver `lager/syd.jpg`. Lagren gjorda samma dag, 0 krediter (`original/lager-flow/`): havet 2, viken vattnet 2 och iskanten 1, grottan 2, istapparna 1. `lager/klipp.py` klipper ut dem, färgar isen klarblå (även 106:s block och drivor) och skriver `lager/syd-*.png`. Provade i fönstret i [`lager-prov.jpg`](lager-prov.jpg) (`lager/prov.py`, lägena är utgångsläget för scenerna), ✅ godkända av Sanna (*"Godkänn landskapet"*).** Flow, Nano Banana 2.1, 0 krediter, två varianter av varje. Bakgrunden görs först och godkänns före lagren. Bakgrunden speglas bredvid sig själv i fönstret, så kanterna ska vara tomma.

**Bakgrunden** (rad 2, 16:9). Referens: `produktion/kritans-resa/stopp/media/isen.jpg` (bara stilen och kompositionen).

```prompt
Use the reference only for the drawing style and the simple composition. A calm, wide, empty snow landscape for a toddler picture book, seen straight from the side. The upper half is a soft pale rose pink sky that fades to warm cream near the horizon, with two small soft white clouds near the middle. Along the horizon lies one low, long row of smooth rounded ice ridges in clear light blue. The lower half is flat, almost empty blue-white snow with only three or four very long, soft, faint crayon strokes. The left and right edges are calm and simple, with the horizon at the same height on both sides and no clouds, ridges or snowdrifts cut off there. Soft wax crayon texture with subtle grain, large smooth flat shapes, two or three tones per shape, NO outlines, very few details. No trees, no water, no icebergs, no animals, no people, no text.
```

**Lagren** (4:3). Alla börjar med samma stycke. Referenser: savannens `akacia-1.png` (stilen) och den valda bakgrunden (färgerna).

```prompt
Same drawing style as image 1 and same colors as image 2: soft wax crayon texture with subtle grain, large smooth rounded shapes, two or three flat tones, NO outline, no white sticker rim, very few details, no animals, no people, no text. Seen straight from the side. Flat plain bright green background, objects well apart and not touching, every object completely inside the picture.
```

Havet (rad 4):

```prompt
One very wide, low strip of calm open sea in deep navy blue. The top edge has five or six low, wide, softly rounded waves, all about the same height, each with one lighter blue tone along its top. No foam, no splashes. Both ends are cut straight at the same height.
```

Viken (rad 5):

```prompt
Two separate objects, one above the other. Top: a wide, calm, empty pool of deep navy blue water, a flat oval with two long, soft lighter lines. Bottom: a long, low, thick ice edge for the front of the pool, clear light blue with a smooth snow-white top, straight and flat on top so that a small animal can stand on it, softly rounded at both ends.
```

Isgrottan (rad 6 och 14):

```prompt
One big ice cave: a smooth, round, wide dome of clear light blue ice, like half a ball, with one large rounded arch opening in the middle. Inside the opening it is glowing bright clear blue, lightest in the middle, friendly and inviting, not dark. One soft lighter tone along the top of the dome. Flat bottom. A simple silhouette that is easy to draw in one stroke. No icicles.
```

Istapparna (rad 7 och 13):

```prompt
Two separate objects. Left: a wide, low overhanging edge of soft snow with five chubby icicles hanging from it in different lengths, clear light blue with rounded tips, never sharp. Right: a short snow edge with one large, plump icicle in the middle and one small icicle on each side, all with rounded tips.
```

## Fikapausens nya saker (2026-12-30)

Gjorda efter Sannas val *"Stolpen, huset, båten"*. Google Flow, `model: "Nano Banana 2.1"`, 4:3, två varianter var (variant 2 vald av alla tre), 0 krediter. Referensbilder: `produktion/kritans-resa/utsidan/media/akacia-1.png` (stilen) och `lager/syd.jpg` (snöns och isens färger). Klippta ur den gröna bakgrunden med `python3 produktion/kritans-resa/stopp/klipp-isen.py`. Marken (skugga och snö vid foten) läggs på av `lager/mark.py`, teckningarna byggs av `fika/bygg.py` med detaljstrecken ur `fika/detaljer.py`.

Gemensam början i alla tre:

```prompt
Same drawing style as image 1 and same snow and ice colors as image 2: soft wax crayon texture with subtle grain, large smooth rounded shapes, two or three flat tones per shape, NO outline, no white sticker rim, very few details, no animals, no people, no text, no flags. Seen straight from the side. Flat plain bright green background, the object completely inside the picture with air all around it.
```

Stolpen (rad 21):

```prompt
One single object: a friendly marker pole standing in a small, low, soft mound of white snow. The pole is short and thick, with wide red and white stripes winding around it like a candy cane. On top of the pole sits one big, perfectly round, shiny silver ball, about three times as wide as the pole, with one soft pale blue reflection across it and one small white highlight. The pole is about three ball-heights tall. A simple silhouette that is easy to draw in one stroke.
```

Huset på ben (rad 19):

```prompt
One single object: a small, friendly polar research house standing on four tall, straight, thick legs high above the ground. The house is a long, low box with softly rounded corners in warm orange, with a slightly darker orange band along its lower edge, a thick layer of white snow on its flat roof, and four small windows with rounded corners in a row, glowing soft pale yellow. The four legs are dark blue-grey, as tall as the house itself, evenly spaced, and each leg ends in a small flat foot. Under the house there is clear empty space, so the green background shows through between the legs. No stairs, no ladder, no antennas, no door. A simple silhouette that is easy to draw in one stroke.
```

Den röda båten (rad 20):

```prompt
One single object: a small, chubby, friendly icebreaker boat sailing to the left. The hull is bright red with a rounded bow that slopes forward, and one white stripe along its top edge. On the deck stands a white cabin with three small round blue windows, and behind the cabin one short, wide, yellow funnel. The bottom of the hull is cut perfectly straight and flat at the waterline, with nothing below it: no water, no waves, no ice. A simple silhouette that is easy to draw in one stroke.
```
