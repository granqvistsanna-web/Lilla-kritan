# Bildlista – Avsnitt 077 Leoparden mjölkar kon i boken (grind 2)

Här står bara det som är nytt. Allt annat finns redan, se *Nya saker (grind 2)* i [`manus.md`](manus.md). Kon, katten och kattungarna är riggarna från 075 och 076. Ladan med kattluckan, hagen, staketet, grinden, höstacken och hötussen är 075:s och 076:s kort.

Bilderna görs i Flow (Nano Banana, 0 krediter), fyra tagningar per sak i `assets/rekvisita/<sak>/original/<sak>-v1…4.jpeg` och sida vid sida i `original/jamforelse.jpg`. Stilförlagor: `assets/rekvisita/ladugard-lucka/cut/ladugard-lucka.png` (076:s lada) och `produktion/three-rum/popupbok/bilder/mjolkkanna.png` (075:s mjölkkanna, samma plåt).

| # | Vad | Hamnar i | Status |
|---|---|---|---|
| 1 | **Mjölkhinken** (kritans teckning 1, pärmens siluett) | `assets/rekvisita/mjolkhink/`, `rekvisita/mjolkhink.md`, kontur med `verktyg/kontur.py` (kontur + handtag + två ringar) | ✅ tagning 3 (Sanna 2026-12-10). `cut/mjolkhink.png`, kant 19 px, kontur med 4 detaljstreck (`grind2/mjolkhink-kontur.jpg`), pärmen `grind2/parm-siluett.jpg` |
| 2 | **Den stora skålen** (kritans teckning 2) | `assets/rekvisita/skal-stor/`, `rekvisita/skal-stor.md`, kontur (oval + kant + fisken) | ✅ tagning 2 (Sanna 2026-12-10). `cut/skal-stor.png`, kant 14 px, kontur med 3 detaljstreck (`grind2/skal-stor-kontur.jpg`) |
| 3 | **Mjölkpallen**, en låg pall med tre ben som leoparden hukar på. **Förslag** att välja mot den befintliga trappallen `pall-tunn.png`, som har två steg och passar sämre vid en ko | `assets/rekvisita/mjolkpall/` eller `assets/rekvisita/pall/cut/pall-tunn.png` | ✅ tagning 1 (Sanna 2026-12-10), i stället för trappallen. `cut/mjolkpall.png`, kant 15 px |
| 4 | Juvret, mjölkstrålen, mjölken i hinken och skålen, mjölkfläcken på nosen, kattens lilla skål | kod (`skalBild()` ur 076) | i grind 6 |

Alla tagningar sida vid sida, med den nuvarande trappallen längst till höger: [`grind2/jamforelse.jpg`](grind2/jamforelse.jpg). Flow-jobbet: `~/flow-mcp-out/lk-077-mjolk/`.

## Prompterna

### Mjölkhinken

```prompt
Image 1 and image 2 are STYLE references only (the red barn and the milk churn from the same picture book): copy their drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain and soft crayon strokes, soft toddler picture-book look, no dark outline, thick clean even white sticker border). Draw ONE simple, friendly MILK PAIL for a toddler picture book, seen straight from the side at eye level: a chunky light grey metal bucket (#B9C3CC) that is a little wider at the top than at the bottom, two slightly darker grey bands around it (#9AA6B0), one near the top rim and one near the bottom, a soft lighter top rim, and a thin round wire handle standing up in an arch above the bucket. Empty, very simple shapes, slightly uneven hand-drawn edges, like a toy. No milk, no animal, no ground, no grass, no text, no face, no shading, no 3D, no shine, no reflection. Centered with space around, the pail fills about 65 percent of the frame, plain pure solid white background, no shadow.
```

### Den stora skålen

```prompt
Image 1 and image 2 are STYLE references only (the red barn and the milk churn from the same picture book): copy their drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain and soft crayon strokes, soft toddler picture-book look, no dark outline, thick clean even white sticker border). Draw ONE big, low, wide PET BOWL for a toddler picture book, seen from the side and a little from above so the inside rim shows as a flat oval: a warm sky blue bowl (#6FA8DC) much wider than it is tall, a soft lighter blue rim (#A9CDEB), the empty inside a pale blue, and one small simple orange fish shape (#F2994A) painted on the outside of the bowl. Very simple shapes, slightly uneven hand-drawn edges, like a toy. Empty, no milk, no food, no cat, no ground, no text, no face, no shading, no 3D, no shine. Centered with space around, the bowl fills about 70 percent of the frame width, plain pure solid white background, no shadow.
```

### Mjölkpallen

```prompt
Image 1 and image 2 are STYLE references only (the red barn and the milk churn from the same picture book): copy their drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain and soft crayon strokes, soft toddler picture-book look, no dark outline, thick clean even white sticker border). Draw ONE small, low MILKING STOOL for a toddler picture book, seen straight from the side: a round flat seat of warm light wood (#E8B97E) with a slightly lighter top (#F2CFA0), on three short, chunky, slightly splayed wooden legs, low and wide and sturdy, like a toy. Very simple shapes, slightly uneven hand-drawn edges. No bucket, no animal, no ground, no grass, no text, no face, no shading, no 3D, no shine. Centered with space around, the stool fills about 60 percent of the frame width, plain pure solid white background, no shadow.
```

## Kontroll före Sanna

- Kanten blir ca 1 % av höjden (`verktyg/tunn_kant.py` eller `egen_kant.py`), mätt.
- Hinken och skålen får konturer med `verktyg/kontur.py` (2–6 detaljstreck, synliga i den storlek kritan ritar dem), kontrollbilder i `grind2/`.
- Siluetten: hinken som svart form i miniatyrstorlek (`grind2/parm-siluett.jpg`), så att den går att känna igen på pärmen.
