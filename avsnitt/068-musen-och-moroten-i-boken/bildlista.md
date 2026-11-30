# Bildlista – Avsnitt 068 Musen och moroten i boken (grind 2)

Bara det som är **nytt** eller ska göras i ordning. Resten står i *Uppslaget – korten* i [`manus.md`](manus.md). **Sanna gjorde bilderna i Flow 2026-11-30** (tre morötter, en påse, en mullvad), urklippta, kontrollark [`grind2/urklipp.jpg`](grind2/urklipp.jpg) och [`grind2/konturer.jpg`](grind2/konturer.jpg). Planen per bild var: 4 tagningar (Google Flow, Nano Banana, 0 krediter), sida vid sida i `original/jamforelse.jpg`, Sanna väljer. Kanten ca 1 % av höjden (`tunn_kant.py`).

## Ordning

1. **Klossmodellen** av jordlandet (grå lådor, luckan öppen och stängd, musens platta kort bredvid): en stillbild per variant A, B och C. Den låser lådans mått, och därmed hur stora moroten och mullvaden får vara.
2. Moroten och fröpåsen (beror knappt på måtten).
3. Mullvaden, när måtten är låsta.
4. Molnets kontur ur `popupbok/bilder/moln-stor.png` (ingen ny bild), påsens kontur ur den valda tagningen. Klara: `grind2/moln-stor-kontur.json` och `assets/rekvisita/fropase-morot/cut/fropase-morot-kontur.json`.

**Påsen är stängd i bilden** (min prompt bad om det). Fliken fälls upp i kod när musen får påsen, och då byts den till `fropase-morot-oppen.png`.

## Nya bilder

| # | Vad | Referenser i Flow | Hamnar i | Klar |
|---|---|---|---|---|
| 1 | Moroten, stående med blast | Image 1 = `assets/rekvisita/morot/original/morot-1.png` | `assets/rekvisita/morot/cut/morot-staende-1/2/3.png` (den liggande rörs inte) | ✅ godkänd (Sanna 2026-11-30) |
| 2 | Fröpåsen med morot (kritans teckning 1) | Image 1 = `assets/rekvisita/fropase/original/fropase-4.jpeg`, Image 2 = `assets/rekvisita/morot/original/morot-1.png` | `assets/rekvisita/fropase-morot/` | ✅ godkänd (Sanna 2026-11-30) |
| 3 | Mullvaden (statist) | Image 1 = `assets/rekvisita/morot/original/morot-1.png`, Image 2 = `assets/rekvisita/fropase/original/fropase-4.jpeg` | `assets/rekvisita/mullvad/` | ✅ godkänd (Sanna 2026-11-30) |

### 1. Moroten, 1:1

```prompt
Image 1 is the carrot to redraw: keep its exact drawing technique, orange colour (#F28A2E), chubby tapering shape and faint darker crosswise lines. Draw the SAME carrot standing upright, the pointed tip straight DOWN and the thick end UP, seen straight on and perfectly vertical. On top, a bigger, fuller tuft of five soft rounded green (#3E9A5A) leaves on short stalks, about half as tall as the carrot body and a little wider than it, all stalks meeting in one narrow point at the middle of the carrot's top. Flat, even wax-crayon and oil-pastel fill with fine speckled paper grain, only a faint slightly darker crayon edge. NO face, no soil, no hand, no text, no shading, no shine, no 3D, no outline. A thick, clean, even white sticker border all around the carrot and its leaves. Centered, the whole carrot with leaves about 80 percent of the frame height, plain pure solid white background, no shadow, no ground.
```

### 2. Fröpåsen, 1:1

```prompt
Images 1 and 2 are STYLE references: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain, only a faint slightly darker crayon edge, no dark outline, clean white sticker border). Draw ONE small closed paper seed packet, seen flat from the front, very simple and childish like a toddler picture-book drawing: an upright chubby rounded rectangle in soft cream-yellow crayon (#F6E3A8), about 1.4 times as tall as wide, the top edge folded over once in a slightly darker yellow band (#E8C766). In the middle of the packet one big simple carrot like the one in Image 2, standing upright with its tip pointing down: chubby orange (#F28A2E) body and a tuft of green (#3E9A5A) leaves on top, filling more than half of the packet's height, without its own white border. No seeds visible, no text, no letters, no numbers, no face, no shading, no 3D, no shine. A thick, clean, even white sticker border all around the packet. Centered, the packet fills about 60 percent of the frame height, plain pure solid white background, no shadow, no ground.
```

### 3. Mullvaden, 1:1

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled strokes, only a faint slightly darker crayon edge, no dark outline, clean white sticker border), not their subjects. Draw ONE small ordinary baby mole, an animal and not a dressed-up character, seen straight from the front in an upright position, very simple and childish: a soft rounded upright oval body in warm dark grey-brown (#5E5048), head and body one shape, a slightly lighter muzzle (#8A776A) with a small round pink nose (#F08FA0) in the middle of the face, no visible ears, two big rounded pink paws (#F2A6AE) with short stubby fingers, raised straight up on each side of the head and clearly separated from it, and two tiny pink feet at the bottom. NO eyes and NO mouth (they are added later). Friendly and soft, no sharp claws, no teeth, no whiskers, no clothes, no soil, no text, no shading, no shine, no 3D. A thick, clean, even white sticker border all around the whole mole. Centered, about 75 percent of the frame height, plain pure solid white background, no shadow, no ground.
```

Mullvadens tassar klipps loss som egna delar (de sträcks på *"knuffar"*, håller den lilla moroten och vinkar). Ögonen och munnen ritas i kod.

## Ritas i kod

Jordlandet (låda, lucka, hål, jordbild, klumpar, mullvadens hög), fröna med blundande ögon, rötterna, regnet, droppen på nosen, de blöta fläckarna, jordpuffarna, tuggorna i morötterna, kvälls- och morgonhimlen. Vaxkorn med `kritYta`, vit kant enligt `vita-kanter`, boil 2,5 px i bild.
