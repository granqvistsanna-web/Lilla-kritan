# Ärtskidan

Pips enda ärtskida med precis tre ärtor: en till Lova, en till Pip och en till Gurra. Ljust ärtgrön (`#8CCB4E`), ljusare än traktorn och Gurra. Tre varianter: den öppna skidan med tre ärtor i rad (huvudbilden), samma skida stängd (redigerad ur den öppna, pixeljusterad) och en lös ärta (klippt ur den öppna skidan, så att den är exakt lika). Ärtorna klipps ut var för sig så att de kan plockas ur skidan i kod. Ingen korg: då finns det inte fler.

Gjord i Google Flow (Nano Banana, 0 krediter) med gröna traktorn som stilreferens. Bilderna ligger i `assets/rekvisita/artskida/`.

Används i: 014 Gröna sången.

**Vald bild (Sanna, 2026-11-05):** v1 (mörkgrönt inuti, så att ärtorna syns). Stängd: v2 av redigeringen (tre små bulor längs ovansidan), tom: v1. Reserver: `artskida-v2.jpeg`, `artskida-stangd-v1.jpeg`, `artskida-tom-v2.jpeg`.

Utklippen i `cut/`: `artskida.png` (öppen med ärtor), `artskida-tom.png` (öppen utan ärtor), `artskida-stangd.png` och `artskida-arta-1..3.png` (ärtorna på sina platser, utan inbakad kant; en lös ärta får kanten i kod med `kant.lagg(g, { andel: 0.01 })`). Lovas ärta är `arta-1`. Platserna står i `artskida-rigg.json`.

## Ny bild i premiumstilen (ABC väska Ä, 2026-12-31)

Skidan från november är i den gamla kritstilen. Till ABC väska Ä gjordes en ny i samma stil som seriens andra saker: en lång båtformad skida i ärtgrönt (`#5DB544`) med tre blanka runda ärtor i ljusare gulgrönt (`#A6D94A`), och en lös ärta. Google Flow, Nano Banana 2.1, 0 krediter, gjord av Claude. Stilreferenser: `assets/rekvisita/kudde/kudde-v2.jpeg` och `assets/rekvisita/bank/original/bank-2-2k.jpeg`.

- `assets/rekvisita/artskida/original/artskida-oppen-1.jpeg`, `-2.jpeg`: skidan med tre ärtor och en lös ärta. **Vald: tagning 1.**
- `original/artskida-oppen-tom-1.jpeg`, `-2.jpeg`: samma skida tom (redigering av tagning 1). **Vald: tagning 1.**
- Urklippen (`produktion/youtube/alfabet/abc-vaska-ae/skript/klipp.py`): `cut/artskida-oppen-0…3.png` (noll till tre ärtor, alla 1043 × 404 i samma ruta; ärtorna fylls på från vänster och ligger bakom skidans framkant) och `cut/arta.png` (den lösa ärtan, 183 × 180).

Används i: ABC väska Ä (sak 1). Den högra ärtan hoppar ur skidan och sätter sig som en tredje prick på Ä:et.

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw two separate things for a toddler picture book, well apart, not touching, each with its own white sticker border. 1) In the middle, large: ONE open PEA POD lying perfectly horizontal, seen from the front and a little from above: a long, plump, boat-shaped pod in fresh pea green (#5DB544) with softly pointed ends and a tiny curly stem at the left end. The pod is split open along the top so that you look into it, and inside lie exactly THREE big, perfectly round, shiny peas in a row, in a lighter yellow-green (#A6D94A), each with one small white shine spot. The front wall of the pod covers the lower third of each pea. 2) In the upper right corner, small and far away from the pod: ONE single loose round pea, the same lighter yellow-green with one small white shine spot, a perfect little ball. Extra chubby and very simple shapes for 2-year-olds. No leaves, no plant, no bowl, no face, no text. Pure solid white background, no shadow.
```

## Den första skidan (014)

```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly, not the tractor. Draw a single pea pod split open, lying on its side, in that same soft crayon style, very minimal and childish like a toddler's crayon drawing: a slightly lopsided long rounded pod shape in fresh pea green wax crayon (#8CCB4E), open along the top, with three round peas inside in a row, the peas a little lighter green, one tiny curled stem at the left end. NO black outline, mottled grainy streaky wax crayon with visible paper grain, only a thin uneven white rim around the edge. No face, no text. Very simple, bold, for 2-year-olds. Centered on a pure solid white background, no shadow, no ground.
```

```delar
open pod without peas, pea 1, pea 2, pea 3, closed pod
```
