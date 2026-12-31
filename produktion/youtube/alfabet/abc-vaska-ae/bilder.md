# Bilderna till ABC väska Ä

Skrivet av Claude 2026-12-31. Nya bilder är gjorda i Google Flow (Nano Banana 2.1, 0 krediter, två tagningar per bild). Stilreferenser: `assets/rekvisita/kudde/kudde-v2.jpeg` och `assets/rekvisita/bank/original/bank-2-2k.jpeg`, och älgen utan ansikte för hatten. **Sanna har inte sett bilderna.**

| Sak | Bild |
|---|---|
| Äventyrarhatten, ärtskidan (med ärtor och tom), ärtpåsen | **nya**, prompterna nedan |
| Äppelkakan | fanns (`assets/rekvisita/appelkaka/appelkaka.jpeg`, Sannas val nr 2). Urklippt nu, tuggorna klippta i kod |
| Dockan | fanns (`assets/rekvisita/docka/cut/docka.png`). Ögon, mun och kinder ritade i kod, och älgens hatt lagd på: `docka/cut/docka-hatt.png` |
| Ägget | fanns, `assets/rekvisita/agg-abc/cut/agg-abc.png`. Får mörkare linje (`tonkant`) |
| Den lilla älgen | en bildruta av riggen, [`skript/liten-alg.py`](skript/liten-alg.py), i `assets/karaktarer/algen-ella/liten/alg-liten.png` |
| Väskan | den vanliga, färgad `#8E3A7D` (plommon) med `assets/rekvisita/resvaska/skript/farga.py`, i `assets/rekvisita/resvaska/cut/plommon/` |
| Ä:et | märket ur recept 3 |
| Gläntan | himmel, kullar och gräs ritade i koden. Ekarna, stubben, tuvan, blommorna och molnen är urklipp som fanns (`ek`, `stubbe`, `grastuvor`, `blomgrupper`, `moln`), se [`../abc-vaska/ae/bilder.py`](../abc-vaska/ae/bilder.py) |

Urklippen görs av [`skript/klipp.py`](skript/klipp.py) (sakerna) och `assets/karaktarer/algen-ella/klader/aventyrarhatt/skript/klipp.py` (hatten).

**Väskans färg:** planen sa korall. Korallen låg för nära P:s röda och V:s orange och försvann mot den varma kakan och den gulröda påsen. Plommon är ledig bland de femton, och det gröna (hatten, skidan, Ä:et) syns bäst mot den.

## Äventyrarhatten på älgen

Till `assets/karaktarer/algen-ella/klader/aventyrarhatt/original/`. Referens: `algen-utan-ansikte.png`. **Vald: tagning 2** (smalare hatt, hornen fria). `klipp.py` passar in bilden i riggens ruta efter älgens kropp, maskar ut hatten och fjädern, lägger vit kant och lyfter hatten 24,5 px så att brättet ligger ovanför ögonen.

```prompt
Edit Image 1. Keep the little moose exactly as it is: the same shape, size, position, colours, soft wax-crayon texture and white sticker border, and still NO face (no eyes, no mouth, no nostrils). The ONLY change: add a small storybook ADVENTURER'S HAT, sitting on the top of the head between the two antlers, above where the eyes would be: a soft felt hat in fresh forest green (#3F9E4D, clearly lighter and greener than the moose's brown fur) with a tall, softly pointed crown that leans a little backwards, a narrow brim that is turned up at the back and comes to a soft point at the front like a little beak, one thin darker green band around the crown, and one big, long, bright red feather (#E5302A) tucked into the band on the right side, standing up and leaning backwards, taller than the hat itself. The hat is small and narrow: it is narrower than the gap between the antlers. The two antlers and both ears stick out freely and the whole face area below the hat stays completely open. The hat is smooth soft felt, NOT straw, no weave pattern, never a cowboy hat, a cap or a wizard hat. Drawn in the same soft wax-crayon picture-book style as the moose: simple round shapes, very few details, gentle soft depth, no dark outline. Plain pure solid white background, no shadow, no text, no letters, no numbers, no logo.
```

## Ärtskidan med tre ärtor, och en lös ärta

Till `assets/rekvisita/artskida/original/artskida-oppen-1.jpeg`, `-2.jpeg`. **Vald: tagning 1.**

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw two separate things for a toddler picture book, well apart, not touching, each with its own white sticker border. 1) In the middle, large: ONE open PEA POD lying perfectly horizontal, seen from the front and a little from above: a long, plump, boat-shaped pod in fresh pea green (#5DB544) with softly pointed ends and a tiny curly stem at the left end. The pod is split open along the top so that you look into it, and inside lie exactly THREE big, perfectly round, shiny peas in a row, in a lighter yellow-green (#A6D94A), each with one small white shine spot. The front wall of the pod covers the lower third of each pea. 2) In the upper right corner, small and far away from the pod: ONE single loose round pea, the same lighter yellow-green with one small white shine spot, a perfect little ball. Extra chubby and very simple shapes for 2-year-olds. No leaves, no plant, no bowl, no face, no text. Pure solid white background, no shadow.
```

## Den tomma ärtskidan

Redigering av den valda skidan, till `artskida-oppen-tom-1.jpeg`, `-2.jpeg`. **Vald: tagning 1.** `klipp.py` lägger den lösa ärtan i öppningen, bakom skidans framkant, en, två eller tre gånger (`artskida-oppen-0…3.png`), så att ärtorna kan hoppa ur en i taget.

```prompt
Edit Image 1. Keep the open pea pod exactly as it is: the same shape, size, position, colours, curly stem, soft wax-crayon texture and white sticker border. The ONLY change: the pod is now EMPTY. Remove the three peas inside the pod completely. Where the peas were you now see the smooth, darker green inside of the pod, the hollow back wall, as one calm even surface with soft crayon shading, and the front wall of the pod keeps its exact same upper edge. Also remove the single loose pea in the upper right corner, so that only the empty pod is left. Everything else stays exactly the same. Same soft wax-crayon picture-book style, no dark outline. Plain pure solid white background, no shadow, no text.
```

## Ärtpåsen

Till `assets/rekvisita/artpase/original/`. **Vald: omgång 2, tagning 1.**

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE small BEAN BAG for children's throwing games, the kind used in preschool gym class, for a toddler picture book, seen from the front. It is NOT a cushion and NOT a pillow: it is a small, thin, limp, floppy little cloth sack that is only half full of dried peas. All the peas have slumped down to the bottom, so the bag is shaped like a soft, lumpy, sagging drop or pear: wide, heavy and bumpy at the bottom, where many small round pea bumps clearly push out under the cloth, and thin, flat, empty and wrinkled at the top, where the two upper corners flop over to the sides like little soft ears. The cloth is checked in sunny yellow (#F6C63C) and warm red (#E5463E) with big simple squares, with one plain row of small white stitches along the edge. No piping, no plump stuffed middle, no buttons, no zipper, no label. Extra chubby and very simple shapes for 2-year-olds. No hands, no face, no text, no loose peas. Centered with space around, pure solid white background, no shadow.
```

**Omgång 1:** underkänd av Claude, lästes som en kudde (fylld, fyrkantig, blårutig). Bilderna sparades inte.

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE small children's BEAN BAG for throwing games, the kind used in preschool, for a toddler picture book, seen from the front and lying flat: a small, soft, square fabric pouch with softly rounded corners, a little floppy and slumped, plump in the middle and flatter at the edges, so that you can see it is filled with dried peas: a few small round bumps push out under the fabric. The fabric is gingham checked in clear sky blue (#3B8FD9) and white, with big simple squares, and one neat row of small white stitches along all four edges. Extra chubby and very simple shapes for 2-year-olds. No hands, no face, no label, no text, no loose peas. Centered with space around, pure solid white background, no shadow.
```

## Äppelkakan med en tugga (används inte)

Flows redigering av den hela kakan låg inte pixelrätt mot den, så bytet från hel till biten hade hoppat. Tuggorna klipps i stället i kod ur den hela kakan (`klipp.py`: tre små bågar per tugga, ljust innanmäte, vit kant). Bilderna sparades inte.

```prompt
Edit Image 1. Keep the apple cake exactly as it is: the same shape, size, position, colours, apple slices, soft wax-crayon texture and white sticker border. The ONLY change: someone has taken ONE big bite out of the cake at the upper LEFT edge. The bite is one clear, round, semicircular hole in the edge of the cake, about one fifth of the cake's width, with three soft rounded tooth scallops along its inner edge, and inside the bite you see the pale golden yellow, fluffy inside of the cake. Two or three tiny crumbs lie right next to the bite. The white sticker border follows the new outline with the bite in it. Everything else stays exactly the same. Same soft wax-crayon picture-book style, no dark outline. Plain pure solid white background, no shadow, no text.
```
