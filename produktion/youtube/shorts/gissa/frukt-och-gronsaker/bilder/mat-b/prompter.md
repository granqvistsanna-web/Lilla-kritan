# Omgång B – bildprompter (Flow, Nano Banana Pro, 1:1, bild 1 = assets/rekvisita/apelsin/cut/apelsin.png)

Gemensam början: `Match the STYLE of image 1 exactly (flat wax crayon and oil pastel on toothy paper, dense matte colour, gentle scratchy strokes, fine white sticker rim), but draw a different object.`
Gemensamt slut: `Centered, full object visible, generous padding. NO dark outer outline, NO face, NO eyes or mouth, NO limbs, NO cast shadow, NO glossy highlights, NO gradients, NO 3D rendering, NO lettering, NO extra objects. Fine even white sticker rim around the complete silhouette. Plain flat light grey background.`

| Sak | Mitten av prompten |
|---|---|
| tomat | `Asset: ONE ripe red tomato for a Swedish toddler guessing-drawing animation, seen straight from the side, round and slightly wider than tall with a softly lobed top. A small green star-shaped calyx with five pointed sepals and a short green stem on top. Rich tomato red flat fill with a few tiny lighter specks.` |
| potatis | `Asset: ONE potato …, lying horizontally, a lumpy oval clearly wider than tall with gentle bumps in its outline. Warm light-brown flat crayon fill, about seven small darker brown dimple eyes scattered on the skin, a few tiny specks. No sprouts.` |
| jordgubbe | `Asset: ONE strawberry …, upright, a plump rounded heart shape with a broad top and a rounded point at the bottom. Rich strawberry red flat fill with about twenty small yellow seeds spread evenly over the surface. A leafy green crown of five or six pointed leaves on top with a short green stem.` |
| melon | `Asset: ONE slice of watermelon …: a half-circle wedge with the straight cut edge on top and the curved rind at the bottom, like a smile. Bright watermelon red-pink flesh, a thin pale cream band, then a dark green rind along the curve. About nine small black seeds in one loose arc in the red flesh.` |
| svamp | `Asset: ONE edible brown mushroom …, upright, seen from the side: a broad smooth rounded warm-brown cap like a dome, and under it a short thick cream-white stem that widens slightly at the bottom. A few soft lighter brown crayon strokes on the cap, a thin pale line where the cap meets the stem. NO spots or dots on the cap. No grass.` |

Därefter: klipp med `~/.claude/skills/ai-video/.venv/bin/python -I .claude/skills/ai-video/scripts/cutout.py`, spara som `original/<sak>.png`, mät med en `spara-konturer.py` som i `../mat-a/`, rita som omgång A.
