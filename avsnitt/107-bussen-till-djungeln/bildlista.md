# Bildlista – Avsnitt 107 Bussen till djungeln

Det fasta (planeten, bussen, fönstret, kritan, kritövergången, rullgardinen, muggen, prenumerera) finns i 104. Rekvisita görs tillsammans med Sanna; fråga före krediter. Djuren görs efter [`djurdocka-profil.md`](../../format/djurdocka-profil.md), förlagan godkänns före dockarket. Förlagorna till djuren är gjorda 22/12 och väntar på Sannas val, resten är inte börjat.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Intro | platsen *djungeln*, ikonen palmen | `palm.png` i `nalle-flow/intro/media/`, platsen `DJUNGELN` över Sydamerika i `intro/src/lib.rs` (`PLATS=djungeln`) | ☑ |
| 2 | Bakgrund | himmel, trädvägg och mark | klar, [`lager/djungeln.jpeg`](lager/djungeln.jpeg), godkänd av Sanna 2026-12-22 (*"Approve jungle"*) | ☑ |
| 3 | Lager | floden, träd med lianer, stora blad, buskar, bananknippe | klippta i [`lager/`](lager/) (`flod`, `trad-stort`, `trad-gren`, `blad-platt`, `blad-stort`, `planta`, `bananklase`), godkända av Sanna 2026-12-22; lianen ritas i kod | ☑ |
| 4 | Djur | apan med huvudet framifrån, hänger i lianen, lång svans som egen bit | docka klar, [`apa-brun`](../../rekvisita/apa-brun.md) (förlaga A i [`djur-prov.jpg`](djur-prov.jpg)) | ☑ |
| 5 | Djur | sengångaren i profil under grenen, den vinkande armen som egen bit | docka klar, [`sengangare`](../../rekvisita/sengangare.md) (förlaga B i [`djur-prov.jpg`](djur-prov.jpg)) | ☑ |
| 6 | Djur | papegojan i profil på gren, undernäbben som egen bit så att den kan öppnas | docka klar, [`papegoja-rod`](../../rekvisita/papegoja-rod.md) (förlaga B i [`djur-prov.jpg`](djur-prov.jpg)) | ☑ |
| 7 | Djur | grodan i profil, sitter och hoppar | docka klar, [`groda-tradgroda`](../../rekvisita/groda-tradgroda.md) (förlaga A i [`djur-prov.jpg`](djur-prov.jpg)) (`groda-abc` och `groda-gron` är andra stilar) | ☑ |
| 8 | Fikapausen | regnmolnet | [`lager/regnmoln.png`](lager/regnmoln.png), kontur och detaljstreck i `produktion/kritans-resa/nalle-flow/fika/data/form-regnmoln-kontur.json` | ☑ |
| 9 | Fikapausen | bananen | [`lager/banan.png`](lager/banan.png) i djungelns stil, kontur och detaljstreck i `produktion/kritans-resa/nalle-flow/fika/data/form-banan-kontur.json` | ☑ |
| 10 | Fikapausen | det stora bladet | [`lager/blad-stort.png`](lager/blad-stort.png), kontur och detaljstreck i `produktion/kritans-resa/nalle-flow/fika/data/form-blad-stort-kontur.json` | ☑ |
| 11 | Slutet | den höga palmen i landskapets storlek | [`lager/palm.png`](lager/palm.png), samma form som ikonen | ☑ |
| 12 | Nallen | hoppa till, gunga, vinka i halv fart, fnissa | bara klipp som redan fanns, ligger på i alla delar (`nalle-flow/lagg-pa-djungel.py`). **Inget nytt Flow-klipp** | ☑ |
| 13 | Kod | nya handlingar: hoppar i båge, gungar i lian, vinkar sakta, tutar med näbben | i `produktion/kritans-resa/stopp/src/` (`djungeln.rs`, `djungel.rs`, `slut_djungeln.rs`) | ☑ |
| 14 | Ljud | papegojans tut, apan (mjukt), sengångarens suck | `papegoja-tut-1`–`3`, `apa-1`, `-2`, `sengangare-suck-1`, `-2`, i mixen (`nalle-flow/ljud/bygg-djungel.py`) | ☑ |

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

Flow, Nano Banana 2.1, 0 krediter, lokal mapp `~/flow-mcp-out/kritans-resa-djungeln-lager/`. Referens för stilen: `produktion/kritans-resa/stopp/media/isen.jpg` (palmen: introts `palm.png`). Två bakgrunder valdes bort av Claude: `kritans-resa-djungeln-land` såg ut som en svensk äng, och scene-01 nedan blev för mörk och plottrig bakom djuren. Vald: `kritans-resa-djungeln-land2/scene-02-v1` (ljusare och enklare, gjord ur scene-01-v1), sparad som [`lager/djungeln.jpeg`](lager/djungeln.jpeg). Lagren klipps med [`lager/klipp.py`](lager/klipp.py) och de fyra stoppen provas med [`lager/prov.py`](lager/prov.py) ([`lager/prov.jpg`](lager/prov.jpg)). `trad-stort` och `trad-gren` är omgjorda 2026-12-22 (Sanna: *"the trees we have should be like jungle"*, *"a bit more clean"*): stora hängande blad, breda rötter och lianer, `kritans-resa-djungeln-trad-tva/scene-01-v1`. De runda träden ligger i `original/trad-forra.jpeg`.

**Omgjort 2026-12-23** (Sanna: *"make bg a bit more minimal, the center merge don't look seamless"*, *"a bit too detailed and need more subtle crayon texture to fit the Lilla Kritan style"*). Bakgrunden: `kritans-resa-djungeln-land3/scene-01-v2` (två palmer, en bananplanta), jämnad med [`lager/bakgrund.py`](lager/bakgrund.py): fönstret lägger bilden spegelvänd bredvid sig själv, så kanterna måste vara tomma och ljuset lika i hela bredden. Träden, bladen och floden: `kritans-resa-djungeln-lager-mjuk/` (scene-01-v1, 02-v3, 03-v2), samma former och mått som förut men utan kontur, med savannens träd (`akacia-1`, `baobab`, `buske`) som stilreferens. **Nya lager görs så:** inga konturer, släta stora former, två till tre toner, svagt kritkorn. De förra ligger i `lager/original/` (`*-kontur.jpeg`, `djungeln-forra.jpeg`). Promptens kärna:

```prompt
The first reference is the drawing style: simple cut paper shapes filled with soft matte wax crayon, NO outline at all, a subtle fine crayon grain with tiny pale specks, only two or three close tones per shape, a few broad soft crayon strokes. The second reference is only the subject, the layout, the sizes and the positions. Redraw it in the style of the first reference, much simpler. Same places, same height, same proportions. Told apart only by slightly darker and lighter tones, not by lines. Matte, not glossy. No outlines, no dark contour lines, no leaf veins, no white rim, no shadow, no animals, no people, no text. Seen straight from the side. Flat plain bright pink background, completely inside the picture.
```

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
