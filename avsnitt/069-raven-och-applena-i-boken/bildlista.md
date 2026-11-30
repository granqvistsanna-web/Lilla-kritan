# Bildlista – Avsnitt 069 Räven och äpplena i boken (grind 2)

Bara det som är nytt. Allt annat finns, se *Uppslaget – korten* i [`manus.md`](manus.md).

| # | Vad | Hur | Hamnar i | Status |
|---|---|---|---|---|
| 1 | **Skottkärran** (kritans teckning 1) och hjulet för sig | Flow, ark A, 4 tagningar | `assets/rekvisita/skottkarra/`, `rekvisita/skottkarra.md` | ✅ Sannas bild, urklipp och kontur 30/11 |
| 2 | **Krattan** (kritans teckning 2) | Flow, ark B, 4 tagningar | `assets/rekvisita/kratta/`, `rekvisita/kratta.md` | ✅ kratta 1, vald av Sanna 30/11 (`cut/kratta.png`, kontur) |
| 3 | Gult och grönt äpple | kod: `applet-rott-v3-tunn.png` färgas, bladet och skaftet orörda | `grind2/applet-gult.png`, `applet-gront.png` | gjorda 30/11, väntar på Sanna |
| 4 | **Tre gröna äppelträd** | finns: `trad-var-1`, `-2`, `-3`, äpplena läggs på i kod | [`grind2/s3-skaka-traden.png`](grind2/s3-skaka-traden.png) | ✅ inget nytt behövs (Sanna 30/11: *"Ja, skaka"*) |
| 5 | Igelkottens öga, blink och mun | kod | scenen | ⏳ |

När Sanna valt: klipp ut, kant 1 % av höjden, kontur med `verktyg/kontur.py` (skottkärran: **hjulet först**, sedan baljan, skaften, benet), README-raderna, kontrollbild i `grind2/`.

## Måtten ur riggen (mätt 2026-11-30)

Räven i knuffposen (`rikt −0,8`, `bada 1`), [`grind2/raven-knuffpose-matt.png`](grind2/raven-knuffpose-matt.png), mittbilden. Rävens höjd är från fötterna till huvudets topp utan öron = 100 %.

| | Höjd över marken |
|---|---|
| Övre tassen (ytterst) | 44 % |
| Nedre tassen (ca 9 % närmare kroppen) | 34 % |

Nedre skaftet måste vara **längre** än det övre, inte kortare (tassen sitter närmare kroppen); det är rättat i klippet.

Skottkärran anpassas efter det: total höjd ca 46 % av räven, längd ca 95 %, övre skaftets ände vid 95 % av kärrans höjd, nedre vid ca 74 %. Blir skaften fel i Flow justeras de i klippet (skaften är raka, så de går att flytta var för sig). Färg: blå balja, så att den inte smälter ihop med den orange räven eller de röda, gula och gröna äpplena.

## Prompterna (Google Flow, Nano Banana, 0 krediter, 4 tagningar var)

Bild 1 = `produktion/three-rum/popupbok/bilder/glass.png`. Bild 2 = `assets/rekvisita/vattenkanna/cut/vattenkanna.png`. Båda är bara stilreferenser.

### Ark A – skottkärran och hjulet (16:9)

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain, soft toddler picture-book look, no dark outline, thick clean even white sticker border), not their subjects. Draw TWO separate things with lots of white space between them. On the left, large: ONE simple child's wheelbarrow seen exactly from the side, its wheel at the far LEFT and its handles pointing to the RIGHT. A deep rounded open tub in bold sky blue (#3B9BE8) with a thick straight top rim, one big round front wheel in warm yellow (#FFC61A) with a dark brown (#4A2E22) tyre and four thick spokes, one short straight brown support leg under the back of the tub, and two straight sturdy wooden handles in warm brown (#9A6236) reaching out to the right past the tub, almost horizontal, one clearly above the other with a gap between them; the upper handle is longer and ends nearly as high as the top rim, the lower handle is a little shorter. The wheel and the leg stand on the same flat level. The wheelbarrow is about twice as long as it is tall, the wheel a bit more than half its height. The tub is empty. On the right, smaller: the SAME wheel alone, a perfect circle seen straight from the side. No face, no eyes, no apples, no leaves, no person, no shading, no 3D, no shine, no outline. Plain pure solid white background, no shadow, no ground, no text.
```

### Ark B – krattan (1:1)

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain, soft toddler picture-book look, no dark outline, thick clean even white sticker border), not their subjects. Draw ONE simple child's garden leaf rake, standing perfectly upright and seen straight from the front: one long straight sturdy wooden handle in warm brown (#9A6236) going up, and at the bottom one wide straight crossbar in bold red (#E8322E) with five short thick rounded straight teeth pointing straight down, evenly spaced with clear gaps between them. The crossbar is about half as wide as the rake is tall. Chunky, friendly proportions, nothing thin or sharp. No face, no leaves, no hand, no shading, no 3D, no shine, no outline. Centered with space around, plain pure solid white background, no shadow, no ground, no text.
```

## Prov S1 och krattorna (2026-11-30)

[`grind2/s1-skottkarra-och-krattor.png`](grind2/s1-skottkarra-och-krattor.png): grepp A håller i alla tre lägen med tassarna på skaften (lyft 2,5°, `armar` 7; 18 gömde den övre armen). B och C är reserv. Krattan lutad 12° står inte med alla pinnar på marken: i scenen hålls den upprätt. Platt prov utan rörelse, inte kontrollerat i three.js-boken. Konturerna: [`grind2/konturer.png`](grind2/konturer.png) (bilden är från före sista rättningen av detaljstrecken).

## Prov S2, grenen (2026-11-30) – utgår, se Träden nedan

[`grind2/s2-grenen.png`](grind2/s2-grenen.png): räven når med den raka armen (`armar [95, 0]`), tassens spets 47 % av kroppens höjd över marken och ca 35 % åt sidan. Äpplena hängs så att underkanten ligger på tassen (i provet ca 15 px för högt). Skottkärran står **framför** räven (närmare kameran) med baljan under tassen, så att äpplet faller rakt ner. **Det röda hänger närmast räven**, sedan gult och grönt (tvärtom i provet), och räven tar ett litet steg åt vänster mellan äpplena. Grenen och skaften är provform i kod och ska ersättas med kritad gren ur `trad-gren.png`; grenens rot göms bakom kronan.

## Träden – ingen låg gren (Sanna 2026-11-30)

*"do we really need the stray branch, cant trees be greenish and place apples on them"*, *"and then räv get them as they fall down or using stege"*. Bokens gröna träd används med äpplen i kod, inget från Flow. Räven skakar stammen och äpplena faller i kärran. **Stege valdes bort:** en tredje ny sak (regeln är två), rävens raka, korta armar kan inte klättra utan att gå genom stegen, och 059 har redan en pall.

## Nya träd och ny igelkott (Sanna 2026-11-30: *"create more trees in flow so they dont look identical, new igelkott too"*)
Flow, Nano Banana Pro, 0 krediter. Valda tagningar i `grind6/original/`, urklippen i `grind6/`.

### trad-gult.png (tagning 1)
```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon, one warm even colour with visible soft crayon grain, small lighter curved leaf strokes inside the crown, no dark outline, no shading, a clean even white sticker border around the whole silhouette), but NOT its shape. Draw ONE new friendly tree with a clearly different shape: a WIDE, LOW, perfectly rounded umbrella crown, much wider than tall, with many small soft scallops along its edge, in fresh mid green (#5FA24B). The trunk is warm brown (#8F5E3A), short and sturdy, dividing into a visible Y fork just under the crown, with a slightly flared base and a flat bottom, a few crayon bark strokes. No apples, no fruit, no flowers, no face. Seen straight from the front, whole tree inside the frame with margin. Pure solid white background, no shadow, no ground, no text.
```

### trad-gront.png (tagning 2)
```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon, one warm even colour with visible soft crayon grain, small lighter curved leaf strokes inside the crown, no dark outline, no shading, a clean even white sticker border around the whole silhouette), but NOT its shape. Draw ONE new friendly tree with a clearly different shape: a TALL rounded egg-shaped crown, a little taller than wide, with a smooth gently wavy edge, only a few very soft bumps, in deep calm green (#3F7F4A). The trunk is warm brown (#7E4F30), slim, straight and simple with a rounded base and no roots, flat bottom, a few crayon bark strokes. No apples, no fruit, no flowers, no face. Seen straight from the front, whole tree inside the frame with margin. Pure solid white background, no shadow, no ground, no text.
```

### trad-rott.png (tagning 1)
```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon, one warm even colour with visible soft crayon grain, small lighter curved leaf strokes inside the crown, no dark outline, no shading, a clean even white sticker border around the whole silhouette), but NOT its shape. Draw ONE new friendly tree with a clearly different shape: an uneven crown made of THREE big separate round leaf balls, a large one on top in the middle, a medium one lower left and a small one lower right, overlapping each other like a cloud, in light yellow-green (#86B54A). The trunk is warm brown (#9A6840), slightly crooked like a soft S, with a few chunky roots and a flat bottom, a few crayon bark strokes. No apples, no fruit, no flowers, no face. Seen straight from the front, whole tree inside the frame with margin. Pure solid white background, no shadow, no ground, no text.
```

### trad-host.png (tagning 2)
```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon with visible soft crayon grain, small curved leaf strokes inside the crown, no dark outline, no shading, a clean even white sticker border around the whole silhouette), but NOT its shape. Draw ONE new autumn tree with a clearly different shape: a tall slender pointed-oval crown like a flame with softly wavy edges, in warm rust red-orange (#D9632E) with a few soft lighter orange patches. The trunk is brown (#7A4A2E), slim and straight with a small flared base and a flat bottom. No fruit, no face, no falling leaves. Seen straight from the front, whole tree inside the frame with margin. Pure solid white background, no shadow, no ground, no text.
```

### igelkott.png (tagning 2)
```prompt
Image 1 is a STYLE reference only: copy its drawing technique (flat premium wax crayon, warm even colours with visible soft crayon grain, no dark outline, no shading, a clean even white sticker border around the whole silhouette). Draw ONE very cute small chubby baby hedgehog for toddlers, seen from the side, facing RIGHT, standing on all fours. A big soft round dome body, almost a half ball, covered from forehead to tail with a warm chocolate brown coat (#7B4E33) whose edge is a row of short, soft, rounded, chunky spikes, with a few rows of small lighter brown (#A9774F) crayon spike strokes inside the coat. The face, cheek and belly are one soft creamy beige patch (#F2D9B5), clearly separate from the brown coat, with a short rounded snout pointing right and slightly up, ending in a small round dark brown nose. One small round ear in light brown where the coat meets the face. Four very short stubby beige feet with a flat bottom, all on the same level. The face patch is large, smooth and completely EMPTY: NO eye, NO mouth, NO cheeks, NO eyelashes (they are added later). Whole animal inside the frame with margin. Pure solid white background, no shadow, no ground, no text.
```

## Skogen i bakgrunden (Sanna 2026-11-30: *"more trees to bg … to it looks like a forest a bit"*, *"reuse trees"*)
Skogskanten mellan och framför kullarna: de nya tre nedan plus de andra träden återanvända. Två bilder valdes bort (hängträd, träd i tre våningar).

### trad-boll.png
```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon with visible soft crayon grain, small curved leaf strokes inside the crown, no dark outline, no shading, a clean even white sticker border around the whole silhouette), but NOT its shape. Draw ONE new autumn tree with a clearly different shape: one perfectly round ball crown like a lollipop, smooth edge, in warm burgundy red (#A8433A) with a few lighter red leaf strokes. The trunk is brown (#7A4A2E), medium thick and straight with a flat bottom. No fruit, no face, no falling leaves. Seen straight from the front, whole tree inside the frame with margin. Pure solid white background, no shadow, no ground, no text.
```

### trad-bjork.png
```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon with visible soft crayon grain, small curved leaf strokes inside the crown, no dark outline, no shading, a clean even white sticker border around the whole silhouette), but NOT its shape. Draw ONE new autumn birch tree: a tall narrow soft oval crown with a loose wavy edge, in light golden yellow (#F0C24A). The trunk is slim and cream coloured (#EBDCC0) with a few short dark brown horizontal bark marks and a flat bottom. No fruit, no face, no falling leaves. Seen straight from the front, whole tree inside the frame with margin. Pure solid white background, no shadow, no ground, no text.
```

### trad-hand.png
```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon with visible soft crayon grain, small curved leaf strokes inside the crown, no dark outline, no shading, a clean even white sticker border around the whole silhouette), but NOT its shape. Draw ONE new young tree with a clearly different shape: a thin trunk that splits into five thin curved branches like an open hand, each branch ending in one small round leaf ball, all balls in muted olive green (#8F9A45) with two of them in mustard yellow (#D9A93C). The trunk is brown (#7E5233) with a flat bottom. No fruit, no face, no falling leaves. Seen straight from the front, whole tree inside the frame with margin. Pure solid white background, no shadow, no ground, no text.
```

## Ändrat 2026-11-30

- **Skogen bakom kullen:** `grind6/skog-1.png`, `skog-2.png` och `skog-3.png`, tre skogsblock som Sanna gjorde i Flow.
- **Det röda trädet** är det befintliga `trad-var-3`, beskuret till `grind6/trad-rott.png`. Inget nytt träd behövdes (Sanna 2026-11-30).
