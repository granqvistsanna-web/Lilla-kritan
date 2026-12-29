# Bilderna till ABC väska A

Skrivet av Claude 2026-12-29. Nya bilder görs i Google Flow (Nano Banana 2.1, 0 krediter, två tagningar per bild). Stilreferenser: `assets/rekvisita/kudde/kudde-v2.jpeg` och `assets/rekvisita/bank/original/bank-2-2k.jpeg`, och älgen utan ansikte för mössan. Valet av tagning står i varje saks fil i `rekvisita/`.

| Sak | Bild |
|---|---|
| Badmössan, armpuffarna (paret och en för sig), armbandet, gummialligatorn, luftmadrassen, ankan | **nya**, prompterna nedan |
| Avokadon | finns, `assets/rekvisita/avokado/cut/avokado.png` |
| Väskan | den vanliga, färgad `#1FA8BD` med `skript/farga.py`, i `assets/rekvisita/resvaska/cut/turkos/` |
| A:et | märket ur recept 3 |
| Simhallen: kaklet, fönstren, livbojen, stegen, banlinan, bassängkanten, vattnet, strålarna, noterna | ritade i koden, [`../abc-vaska/a/src/film.rs`](../abc-vaska/a/src/film.rs) |

## Badmössan på älgen

Till `assets/karaktarer/algen-ella/klader/badmossa/original/`. Referens: `algen-utan-ansikte.png`. Tre omgångar, vald: **tagning 4** (omgång 2). Klippt med `skript/klipp.py`, som lyfter kanten 52 px så att ögonbrynen syns och ritar om remmen till den nya kanten.

**Omgång 2, den valda** (tagning 3 och 4): slät med en våglinje.

```prompt
Edit Image 1. Keep the little moose exactly as it is: the same shape, size, position, colours, soft wax-crayon texture and white sticker border, and still NO face (no eyes, no mouth, no nostrils). The ONLY change: the moose now wears a thin stretchy rubber SWIMMING CAP like the ones children wear at the indoor pool. It fits like a second skin: it follows exactly the rounded outline of the top of the head, never wider than the head, with NO brim, NO rim, NO visor and NO thick edge anywhere, just a thin clean smooth curved edge that ends HIGH on the forehead, level with the bottom of the antlers and well above the ears, so that the whole lower forehead stays brown and free. Smooth shiny bright red (#E5463E) with one soft light shine spot, and one single white wavy water line running sideways around the middle of the cap like a small wave pattern. A thin white rubber strap runs from the cap edge in front of each ear down along the outer cheeks and under the chin, far below the light muzzle patch, with one small round white button. The two antlers and both ears stick out freely. It must look like soft thin rubber, never like a bicycle helmet, a hard hat, a baseball cap or a knitted hat. No goggles, no vertical stripes. The whole face area stays completely open. Same soft wax-crayon picture-book style: simple round shapes, very few details, no dark outline. Plain pure solid white background, no shadow, no text, no letters, no numbers, no logo.
```

**Omgång 1** (tagning 1 och 2): underkänd, läses som en cykelhjälm och täcker ögonbrynen.

```prompt
Edit Image 1. Keep the little moose exactly as it is: the same shape, size, position, colours, soft wax-crayon texture and white sticker border, and still NO face (no eyes, no mouth, no nostrils). The ONLY change: the moose now wears a classic smooth rubber SWIMMING CAP: a tight, snug, perfectly smooth, rounded bright red cap (#E5463E) that hugs the top of the head like a second skin, with two broad white stripes running over it from the front to the back, and a clean, slightly thicker white rolled rim that crosses the forehead in a soft curve, high above where the eyes would be. A thin white chin strap comes down from the cap on each side just inside the ears, follows the sides of the face and passes under the light muzzle patch, with one small round white button on the left side. The two antlers stick out freely through the cap and both ears stick out freely below it. No visor, no brim, no pompom, no knitting, no goggles, no fur on top. The whole face area stays completely open. Drawn in the same soft wax-crayon picture-book style as the moose: simple round shapes, very few details, gentle soft depth, no dark outline. Plain pure solid white background, no shadow, no text, no letters, no numbers, no logo.
```

**Omgång 3** (tagning 5 och 6): underkänd, gummiblommorna läses som en sjal eller en blomkrans.

```prompt
Edit Image 1. Keep the little moose exactly as it is: the same shape, size, position, colours, soft wax-crayon texture and white sticker border, and still NO face (no eyes, no mouth, no nostrils). The ONLY change: the moose now wears a funny old-fashioned rubber BATHING CAP with big rubber flowers, like grandmothers wore at the swimming pool: a thin, tight, smooth red rubber cap (#E5463E) that follows exactly the rounded outline of the top of the head like a second skin, never wider than the head, with NO brim, NO rim and NO visor, and a thin clean edge that ends HIGH on the forehead, level with the bottom of the antlers and well above the ears, so that the whole lower forehead stays brown and free. On the cap, between the two antlers, sit exactly three big, simple, puffy rubber daisies side by side: white, sunny yellow and white, each with five round petals. A thin white rubber strap runs from the cap edge in front of each ear down along the outer cheeks and under the chin, far below the light muzzle patch, with one small round white button. The two antlers and both ears stick out freely. It must look like soft thin rubber, never like a helmet, a straw hat or a knitted hat. No goggles, no stripes. The whole face area stays completely open. Same soft wax-crayon picture-book style: simple round shapes, very few details, no dark outline. Plain pure solid white background, no shadow, no text, no letters, no numbers, no logo.
```

## Armpuffarna, paret

Till `assets/rekvisita/armpuffar/original/`. Referens: kudden och bänken.

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw a pair of TWO separate inflatable children's swimming ARM BANDS (water wings) for a toddler picture book, side by side with a little white space between them, each with its own white sticker border: each one is a short, very puffy, fat inflated tube lying with its round arm hole facing us and slightly to the side, so that you clearly see the big round hole that the arm goes through, bright orange (#F58A1F) with one broad sunny yellow stripe around the middle, a soft welded seam and one small white air valve sticking up on top. Extra chubby and very simple shapes for 2-year-olds. No arms, no body, no water, no face, no logo, no text. Centered with space around, pure solid white background, no shadow.
```

## Armpuffen på armen

Till `assets/rekvisita/armpuffar/original/`. Referens: kudden och bänken.

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE single inflatable children's swimming ARM BAND (water wing) for a toddler picture book, seen exactly straight from the side as it looks when it sits around an arm, so that the arm hole is NOT visible at all: one short, very fat, puffy, plump barrel standing upright, a little taller than wide, with softly bulging rounded sides, bright orange (#F58A1F) with one broad sunny yellow horizontal stripe around the middle and one small white air valve sticking out on the right side. Extra chubby and very simple shapes for 2-year-olds. No hole, no arm, no body, no water, no face, no logo, no text. Centered with space around, pure solid white background, no shadow.
```

## Armbandet

Till `assets/rekvisita/armband/original/`. Referens: kudden och bänken.

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE child's BRACELET for a toddler picture book, seen from the front and slightly from above so that it is a wide open oval ring with a big empty hole in the middle: exactly ten big, chunky, round wooden beads threaded close together on a string, in clear bright colours that change from bead to bead (red, yellow, blue, pink, orange, purple), and in the middle of the front one bigger red heart-shaped bead. The hole in the middle is completely empty and white. Extra chubby and very simple shapes for 2-year-olds. No arm, no hand, no box, no letters on the beads, no face, no text. Centered with space around, pure solid white background, no shadow.
```

## Alligatorn

Till `assets/rekvisita/alligator-gummi/original/`. Referens: kudden och bänken.

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE small squeezable rubber BATH TOY alligator for a toddler picture book, seen exactly from the side and facing LEFT, clearly a rubber toy and not a living animal: one single chubby, smooth, bean-shaped body lying flat on its belly, bright grass green (#5DB544) with a pale yellow belly (#F3E08A) and a soft rubber shine, a long, thick, rounded snout pointing left with one small round dark hole at the very tip where water squirts out, a simple happy closed smile line, five big soft rounded bumps along the back, two tiny stubby feet moulded into the body, a short thick tail curving gently upwards on the right, and one simple small round black printed eye with a tiny white dot. No teeth, no claws, no scales. Extra chubby and very simple shapes for 2-year-olds. No water, no drops, no text. Centered with space around, pure solid white background, no shadow.
```

## Luftmadrassen

Till `assets/rekvisita/luftmadrass/original/`. Referens: kudden och bänken.

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE inflatable POOL AIR MATTRESS (lilo) for a toddler picture book, lying flat and seen straight from its long side and a little from above, perfectly horizontal and not tilted: a long, wide, puffy mattress made of eight thick rounded air tubes lying next to each other, in broad stripes that alternate between raspberry pink (#E0527A) and cream (#FFF1D6). The stripes run across the mattress, from the back edge over the top and straight down the front side, so that the front side is a row of straight vertical stripes with rounded bottoms. At the RIGHT end a raised, plump pink pillow. Extra puffy and very simple shapes for 2-year-olds. No pump, no water, no person, no face, no logo, no text. Centered with space around, pure solid white background, no shadow.
```

## Ankan

Till `assets/rekvisita/anka-uppblasbar/original/`. Referens: kudden och bänken.

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE big inflatable ride-on pool DUCK for a toddler picture book, seen exactly from the side and facing RIGHT: a very wide, low, plump, boat-shaped body in warm egg yellow (#FFCF3F) that is about twice as wide as it is tall, with a long, almost flat back that you can sit on, a small upturned pointed tail at the far left, and at the far right one big round head on a short thick neck with a short, broad, rounded orange beak (#F26B1D) pointing right. One soft curved wing line on the side of the body, one simple round black printed eye with a tiny white dot, and a soft air-filled look. The underside is one smooth complete round curve. Extra chubby and very simple shapes for 2-year-olds. No feet, no water, no person, no text, no logo. Centered with space around, pure solid white background, no shadow.
```

