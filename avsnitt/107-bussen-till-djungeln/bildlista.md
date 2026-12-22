# Bildlista – Avsnitt 107 Bussen till djungeln

Det fasta (planeten, bussen, fönstret, kritan, kritövergången, rullgardinen, muggen, prenumerera) finns i 104. Rekvisita görs tillsammans med Sanna; fråga före krediter. Djuren görs efter [`djurdocka-profil.md`](../../format/djurdocka-profil.md), förlagan godkänns före dockarket. Inga bilder är gjorda än.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Intro | platsen *djungeln*, ikonen palmen | `palm.png` finns i `nalle-flow/intro/media/`; en `Plats` över Sydamerika behövs | ☐ |
| 2 | Bakgrund | himmel, trädvägg och mark | ny, prompt nedan | ☐ |
| 3 | Lager | floden, träd med lianer, stora blad, buskar, bananknippe | nya, prompter nedan | ☐ |
| 4 | Djur | apan i profil, hänger i lianen, lång svans som egen bit | ny docka | ☐ |
| 5 | Djur | sengångaren i profil under grenen, den vinkande armen som egen bit | ny docka | ☐ |
| 6 | Djur | papegojan i profil på gren, undernäbben som egen bit så att den kan öppnas | ny docka | ☐ |
| 7 | Djur | grodan i profil, sitter och hoppar | ny docka (`groda-abc` och `groda-gron` är andra stilar) | ☐ |
| 8 | Fikapausen | regnmolnet | nytt, i kraftig blågrå ton; kontur med `verktyg/kontur.py` | ☐ |
| 9 | Fikapausen | bananen | bild i `assets/rekvisita/banan/`; stilen och konturen behöver kollas | ☐ |
| 10 | Fikapausen | det stora bladet | samma blad som i stopp 1 (rad 3) | ☐ |
| 11 | Slutet | den höga palmen i landskapets storlek | ny, samma form som ikonen | ☐ |
| 12 | Nallen | hoppa till, gunga, vinka i halv fart, fnissa | hoppa och gunga ur 106 om de godkänns; `arm` och `fnissar` finns. **Inget nytt Flow-klipp** | ☐ |
| 13 | Kod | nya handlingar: hoppar i båge, gungar i lian, vinkar sakta, tutar med näbben | i `produktion/kritans-resa/stopp/` | ☐ |
| 14 | Ljud | papegojans tut, apan (mjukt), sengångarens suck | nya, Openverse först; tutet byggs på `leksakstut-2` | ☐ |

## Prompter till djuren

Flow, Nano Banana 2.1, 0 krediter. Referens: en av Sannas förlagor i den nya stilen. Dockarken skrivs när förlagorna är godkända.

**Apan**

```prompt
Cute cartoon small brown monkey for small children, seen exactly from the side, facing left, hanging calmly from one plain vertical green vine, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. One long arm reaches up and holds the vine, the other arm hangs relaxed, the two legs are gently bent. The head is in profile with a cream face patch and one small round ear, and has no eyes, no mouth and no cheeks. The body is one soft rounded shape. The far arm and far leg are a little darker and sit behind the body. One very long tail curls softly at the end. Rounded simple hands and feet without separate fingers. Soft wax crayon texture, flat warm colors, thin slightly darker crayon outline, simple big shapes, no small details, plain white background, nothing else in the picture. Same style as the reference.
```

**Sengångaren**

```prompt
Cute cartoon sloth for small children, seen exactly from the side, facing left, hanging calmly upside down under one plain straight horizontal brown branch, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. Long soft arms and legs hold the branch from below, each ending in a rounded hand with three short, blunt, rounded claws. The head is in profile, turned the right way up, with a cream face patch and one darker brown stripe, and has no eyes, no mouth and no cheeks. The body is one big soft rounded grey-brown shape. The far arm and far leg are a little darker and sit behind the body. Soft wax crayon texture, flat warm colors, thin slightly darker crayon outline, simple big shapes, no small details, plain white background, nothing else in the picture. Same style as the reference.
```

**Papegojan**

```prompt
Cute cartoon red parrot for small children, seen exactly from the side, facing left, sitting still on one plain short horizontal brown branch, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The head is in profile with a big rounded cream beak, upper and lower beak clearly separate, and has no eyes, no mouth and no cheeks. The body is one soft rounded red shape. One folded wing lies on top of the body in three broad bands of red, yellow and blue. Very long red tail feathers hang straight down below the branch. Two small simple grey feet hold the branch. Soft wax crayon texture, flat strong colors, thin slightly darker crayon outline, simple big shapes, no small details, plain white background, nothing else in the picture. Same style as the reference.
```

**Grodan**

```prompt
Cute cartoon bright green tree frog for small children, seen exactly from the side, facing left, sitting still, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The head is in profile with one round bump on top where the eye will be, and has no eyes, no mouth and no cheeks. The body is one soft rounded shape with a pale yellow belly. The near front leg and the big folded near hind leg are separate stickers laid on top of the body; the far legs are a little darker and sit behind it. Simple rounded orange feet with three round toes. Soft wax crayon texture, flat warm colors, thin slightly darker crayon outline, simple big shapes, no small details, plain white background, nothing else in the picture. Same style as the reference.
```

## Prompter till lagren

**Bakgrunden** (rad 2; referens: savannens bakgrund, för stilen)

```prompt
Very wide calm jungle landscape for a children's picture book, seen straight from the side, soft wax crayon texture, few big rounded shapes, very few details, bright warm daylight. Pale yellow-green sky at the top. Behind, one soft row of big rounded treetops in light green. In front of it, one lower row of rounded hills of leaves in deeper saturated green. At the bottom, a smooth flat strip of warm green ground. Open and friendly, not dark, not dense. No vines, no flowers, no animals, no people, no text. The left and right edges have the same heights and colors so the picture can repeat.
```

Alla lager nedan börjar med samma stycke (referens: den valda bakgrunden) och klipps ut ur det rosa:

```prompt
Same picture-book style and colors as the reference: soft wax crayon texture, simple big rounded shapes, very few details, gentle soft depth, thin darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture.
```

**Träden** (apans och papegojans gömställen)

```prompt
Two separate tall jungle trees. Left: a thick smooth brown trunk with one wide rounded crown and two long plain green vines hanging straight down from it. Right: a slimmer trunk with one long, strong, straight horizontal branch reaching out to the left, and a rounded crown above it. Flat bottoms.
```

**Bladen** (grodans gömställe och fikapausens tredje sak)

```prompt
Three separate jungle plants. Left: one single huge rounded leaf on a short thick stem, smooth simple outline that is easy to draw in one stroke, one clear middle line and four side lines. Middle: a low plant with three big broad leaves that lean outwards. Right: one low, wide, rounded green bush. Flat bottoms.
```

**Floden** (glider in till *"Titta! Där är floden!"*)

```prompt
One very wide, low strip of calm river, warm turquoise green, with a soft rounded green bank along its whole top side and another along its bottom side. The water has only three long, gently curved lighter lines, no small waves, no foam. The left end closes with a soft rounded green shore, the right end is cut straight.
```

**Bananerna och regnmolnet**

```prompt
Two separate objects. Left: one bunch of five big yellow bananas hanging from a short thick green stem, simple rounded shapes. Right: one big, soft, rounded rain cloud in clear medium blue-grey, simple outline with five round bumps and a flat bottom, no raindrops.
```

**Palmen** (rad 11; referens 2: `palm.png`)

```prompt
The same palm tree as in image 2, with exactly the same silhouette and the same main lines, redrawn taller and cleaner in the colors of image 1. Smooth flat areas, simple big leaves. Flat bottom.
```
