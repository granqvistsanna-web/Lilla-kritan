# Bildlista – Avsnitt 107 Bussen till djungeln

Det fasta (planeten, bussen, fönstret, kritan, kritövergången, rullgardinen, muggen, prenumerera) finns i 104. Rekvisita görs tillsammans med Sanna; fråga före krediter. Djuren görs efter [`djurdocka-profil.md`](../../format/djurdocka-profil.md), förlagan godkänns före dockarket. Förlagorna till djuren är gjorda 22/12 och väntar på Sannas val, resten är inte börjat.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Intro | platsen *djungeln*, ikonen palmen | `palm.png` finns i `nalle-flow/intro/media/`; en `Plats` över Sydamerika behövs | ☐ |
| 2 | Bakgrund | himmel, trädvägg och mark | ny, prompt nedan | ☐ |
| 3 | Lager | floden, träd med lianer, stora blad, buskar, bananknippe | nya, prompter nedan | ☐ |
| 4 | Djur | apan i profil, hänger i lianen, lång svans som egen bit | docka klar, [`apa-brun`](../../rekvisita/apa-brun.md) (förlaga A i [`djur-prov.jpg`](djur-prov.jpg)) | ☑ |
| 5 | Djur | sengångaren i profil under grenen, den vinkande armen som egen bit | docka klar, [`sengangare`](../../rekvisita/sengangare.md) (förlaga B i [`djur-prov.jpg`](djur-prov.jpg)) | ☑ |
| 6 | Djur | papegojan i profil på gren, undernäbben som egen bit så att den kan öppnas | docka klar, [`papegoja-rod`](../../rekvisita/papegoja-rod.md) (förlaga B i [`djur-prov.jpg`](djur-prov.jpg)) | ☑ |
| 7 | Djur | grodan i profil, sitter och hoppar | docka klar, [`groda-tradgroda`](../../rekvisita/groda-tradgroda.md) (förlaga A i [`djur-prov.jpg`](djur-prov.jpg)) (`groda-abc` och `groda-gron` är andra stilar) | ☑ |
| 8 | Fikapausen | regnmolnet | nytt, i kraftig blågrå ton; kontur med `verktyg/kontur.py` | ☐ |
| 9 | Fikapausen | bananen | bild i `assets/rekvisita/banan/`; stilen och konturen behöver kollas | ☐ |
| 10 | Fikapausen | det stora bladet | samma blad som i stopp 1 (rad 3) | ☐ |
| 11 | Slutet | den höga palmen i landskapets storlek | ny, samma form som ikonen | ☐ |
| 12 | Nallen | hoppa till, gunga, vinka i halv fart, fnissa | hoppa och gunga ur 106 om de godkänns; `arm` och `fnissar` finns. **Inget nytt Flow-klipp** | ☐ |
| 13 | Kod | nya handlingar: hoppar i båge, gungar i lian, vinkar sakta, tutar med näbben | i `produktion/kritans-resa/stopp/` | ☐ |
| 14 | Ljud | papegojans tut, apan (mjukt), sengångarens suck | nya, Openverse först; tutet byggs på `leksakstut-2` | ☐ |

## Prompter till djuren

Körda 2026-12-22 i Flow, Nano Banana 2.1, 0 krediter, 4:3, två varianter, lokal mapp `~/flow-mcp-out/kritans-resa-djungeln-djur/`. Enda referens: `assets/rekvisita/flodhast-fyra/flodhast-forlaga-2.jpg`. Alla åtta i [`djur-prov.jpg`](djur-prov.jpg), A = variant 1 och B = variant 2. Dockarken skrivs när Sanna har valt.

**Apan** (scene-01)

```prompt
Use the reference only for the drawing style, the thick white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby toddler picture book monkey, warm brown, seen exactly from the side, facing left, hanging calmly from one plain straight vertical green vine. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big round head like a ball, almost as big as the body, in profile, with a cream face patch with a short rounded muzzle and one round ear. A small plump round body with a cream tummy. The near arm reaches up and its rounded mitten hand holds the vine; the far arm, a little darker, hangs relaxed behind the body. Two short thick bent legs, the far one a little darker and behind the body. One very long tail hanging down with a soft curl at the end. Hands and feet are simple rounded mittens without separate fingers. The face is blank: no eyes, no mouth, no smile line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

**Sengångaren** (scene-02)

```prompt
Use the reference only for the drawing style, the thick white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby toddler picture book sloth, warm grey-brown, seen exactly from the side, hanging calmly upside down under one plain straight horizontal brown branch, back towards the ground, the head to the left and facing left. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big round head like a ball, in profile, held the right way up, with a cream face patch, one soft darker brown stripe where the eye will be and a small dark rounded nose. A plump round body like a soft loaf. One long thick near arm and one near leg reach straight up and hold the branch, the far arm and far leg are a little darker and behind the body. Each hand and foot ends in three short, blunt, rounded cream claws. The face is blank: no eyes, no mouth, no smile line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

**Papegojan** (scene-03)

```prompt
Use the reference only for the drawing style, the thick white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby toddler picture book parrot, bright warm red, seen exactly from the side, facing left, sitting still on one plain short straight horizontal brown branch. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big round head like a ball in profile, with a cream patch where the eye will be and a big rounded cream beak, the upper beak and the small lower beak clearly two separate parts. A plump egg-shaped red body. One folded wing on top of the body in three broad bands: red, yellow, blue. Two or three very long, rounded red tail feathers hang straight down below the branch. Two small simple rounded grey feet on the branch. The face is blank: no eyes, no smile line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small feathers, no small details. Plain light blue background, nothing else in the picture.
```

**Grodan** (scene-04)

```prompt
Use the reference only for the drawing style, the thick white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby toddler picture book tree frog, bright fresh green, seen exactly from the side, facing left, sitting still. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big wide rounded head in profile with one large round bump on top where the eye will be. A plump rounded body with a pale yellow tummy. One short straight near front leg and one big rounded folded near hind leg are separate stickers laid on top of the body; the far legs are a little darker and behind the body. Simple rounded orange feet with three round toes. The face is blank: the eye bump is plain green, no eyes, no mouth, no smile line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no spots, no small details. Plain light blue background, nothing else in the picture.
```

## Prompter till lagren

Flow, Nano Banana 2.1, 0 krediter, lokal mapp `~/flow-mcp-out/kritans-resa-djungeln-lager/`. Referens för stilen: `produktion/kritans-resa/stopp/media/isen.jpg` (palmen: introts `palm.png`). Två bakgrunder valdes bort av Claude: `kritans-resa-djungeln-land` såg ut som en svensk äng, och scene-01 nedan blev för mörk och plottrig bakom djuren. En ljusare och enklare version görs i `kritans-resa-djungeln-land2`.

**Bakgrunden** (scene-01)

```prompt
Use the reference only for the soft wax crayon texture and the calm flat side view with the ground line a little below the middle. Draw a completely different place: a lush tropical rainforest for a toddler picture book, unmistakably a jungle. The upper part is a tall friendly wall of jungle that reaches almost to the top of the picture: far back a soft pale turquoise-mint layer of tall palm trees with big drooping fan leaves and very tall rounded trees; in front of it a deeper emerald and teal green layer of giant tropical leaves, huge banana leaves and big fern shapes, all as few, large, simple rounded shapes. A small opening of warm pale yellow sky glows in the upper middle between the palms. The ground, the lower third, is one smooth open strip in deep warm teal-green with a few long soft curved crayon strokes, empty so that animals can be placed there. Bright, warm, cheerful daylight, saturated emerald, teal and mint greens, not dark, not scary. No bushes like a park, no meadow, no hanging vines, no flowers, no river, no animals, no people, no text. Fills the whole picture edge to edge.
```

**Träden** (scene-02)

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Two separate tall jungle trees. Left: a thick smooth warm brown trunk with one wide rounded crown of big emerald green leaves. Right: a slimmer warm brown trunk with one long, strong, perfectly straight horizontal bare branch reaching far out to the left at half height, and a rounded crown of big teal green leaves above it. Flat bottoms.
```

**Bladen** (scene-03)

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Three separate jungle plants in deep emerald and teal green. Left: one single huge heart-shaped rounded leaf on a short thick stem, smooth simple outline that is easy to draw in one stroke, one clear lighter middle line and four lighter side lines. Middle: a low plant with one very wide, flat, almost horizontal leaf like a small table, strong enough for a frog to sit on, on a short stem. Right: one low, wide jungle plant with five big broad leaves that lean outwards. Flat bottoms.
```

**Floden** (scene-04)

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, thin slightly darker crayon outline. No white sticker rim, no shadows, no animals, no people, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. One very wide, low strip of calm river across the picture, clear warm turquoise blue, with a soft rounded deep green grassy bank along its whole top side and another along its bottom side. The water has only three long, gently curved lighter lines, no small waves, no foam. Both ends close with a soft rounded green shore.
```

**Bananen, bananklasen och regnmolnet** (scene-05)

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows, no faces, no animals, no people, no text. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Three separate objects in a row. Left: one single big curved yellow banana with a short brown tip and stem, very simple outline that is easy to draw in one stroke. Middle: one bunch of five yellow bananas hanging from a short thick green stem. Right: one big, soft, rounded rain cloud in clear medium blue-grey, simple outline with five round bumps on top and a flat bottom, no raindrops.
```

**Palmen** (scene-06)

```prompt
The same palm tree as in the reference, with the same silhouette, the same number of leaves and the same main lines, redrawn very tall and clean for a picture-book landscape, soft wax crayon texture, thin slightly darker crayon outline, smooth flat areas, simple big emerald green leaves, warm brown trunk. No white sticker rim, no shadow, no ground, no animals, no people, no text. Flat plain bright pink background, the whole tree inside the picture. Flat bottom.
```
