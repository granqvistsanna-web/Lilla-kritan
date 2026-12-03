# Bildprompter 071 (Google Flow, Nano Banana Pro, fyra tagningar var)

Utkast 2026-12-02. Inget valt. Saker läggs i `rekvisita/` och `bakgrunder/` först när Sanna valt tagning.

## 1. Silverraketen
Bild 1 (stil): `assets/rekvisita/taget-blatt/original/lok-brett-4.jpeg`. 1:1.

Raketen står upprätt. Katten syns genom ett stort runt fönster, så fönstret är ett vitt hål som klipps ut: katten ligger bakom kroppen och fönsterringen framför (två lager, inget går genom något). Kattens huvud med öronen är stort, därför är fönstret stort.

**A, helt i silver:**
```prompt
Image 1 is a STYLE reference only: copy its flat wax-crayon technique EXACTLY (one even crayon fill with fine paper grain and soft scratchy crayon strokes, no 3D shading, only a faint slightly darker crayon edge, no dark outline) and its clean even white sticker border. Not its subject and not its colours. Draw ONE small, round, chubby toy rocket that a two-year-old recognises at once, standing upright, seen exactly from the side, completely flat, no perspective: a short fat rounded body like an egg standing on its end, a soft rounded pointed nose on top, three short round stubby fins at the bottom (one on the left, one on the right, one in the middle at the front), and one small round nozzle underneath. In the middle of the body one VERY BIG round window, about 60% as wide as the body, with a thick, even, darker silver ring around it; inside the window is pure solid white and empty. The whole rocket is SILVER: a light cool silver grey (#C9CED6) with a darker silver (#9AA2AE) for the fins, the nose tip and the window ring, and clear shiny white highlight strokes down one side of the body and on the nose, plus three tiny white four-pointed sparkles near the edge, so it reads as shiny metal silver, not dull grey. Simple, bold, chunky and cute, premium toddler picture-book look. Empty, no driver. No face, no eyes, no smoke, no fire, no flames, no stars, no text, no numbers, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```

**B, silver med korallröda fenor och nos** (samma prompt, bara färgmeningen byts):
```prompt
Image 1 is a STYLE reference only: copy its flat wax-crayon technique EXACTLY (one even crayon fill with fine paper grain and soft scratchy crayon strokes, no 3D shading, only a faint slightly darker crayon edge, no dark outline) and its clean even white sticker border. Not its subject and not its colours. Draw ONE small, round, chubby toy rocket that a two-year-old recognises at once, standing upright, seen exactly from the side, completely flat, no perspective: a short fat rounded body like an egg standing on its end, a soft rounded pointed nose on top, three short round stubby fins at the bottom (one on the left, one on the right, one in the middle at the front), and one small round nozzle underneath. In the middle of the body one VERY BIG round window, about 60% as wide as the body, with a thick, even, darker silver ring around it; inside the window is pure solid white and empty. The body is SILVER: a light cool silver grey (#C9CED6) with a darker silver (#9AA2AE) window ring, clear shiny white highlight strokes down one side of the body, plus three tiny white four-pointed sparkles near the edge, so it reads as shiny metal silver, not dull grey. Only the nose tip and the three fins are a soft warm coral red (#F06A5A). Simple, bold, chunky and cute, premium toddler picture-book look. Empty, no driver. No face, no eyes, no smoke, no fire, no flames, no stars, no text, no numbers, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```

A följer regeln "bara det vi letar efter har färgen" fullt ut. B är lättare att känna igen som raket och silvret blänker mer bredvid den varma färgen. Prova katten i fönstret innan valet (som `lok-brett-4-hojd.jpg` i 012).

## 2. Stjärnhimlen (plattan)
Bild 1 (stil): `assets/bakgrunder/himlen-lila/himlen-lila.jpg`. 1:1, så att kameran kan åka uppåt i den som i 008.

```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (soft premium toddler picture-book look, flat wax-crayon fill with fine paper grain and visible soft crayon strokes, no dark outline, no 3D shading, no photo realism), not its colours. Draw ONE wide empty sky background, only sky: a strong, saturated, happy cornflower blue (#3E6FD8) at the top getting gently lighter to a bright clear blue (#7FA6EE) at the bottom, with bold visible diagonal wax-crayon strokes in a slightly lighter blue. A few chunky soft cream-white crayon clouds low down near the bottom edge and at the far left and right edges, nothing in the middle. Bright, bold and cheerful, like a clear day, not night, not dark, not navy, not stormy. No moon, no stars, no sun, no planets, no ground, no hills, no animals, no people, no text, no border.
```

Månen och stjärnorna läggs på som egna urklipp (3), så att de kan blinka, regna glitter och ha ansikte i kod.

## 3. Månen och stjärnorna (ett ark)
Bild 1 (stil): den valda raketen. 1:1. Klipps med `verktyg/egen_kant.py ark.png utmapp --ark mane stjarna-1 stjarna-2 stjarna-3`.

```prompt
Image 1 is the reference for STYLE and SILVER: keep its flat wax-crayon technique, its silver colours, its white highlight strokes and its white sticker border EXACTLY. Not its subject. A sheet with four separate simple things in a 2x2 grid, each with its own thick clean, even white sticker border and lots of white space between them: top left, one big round full moon seen straight on, a perfect soft circle, shiny light silver (#D9DDE3) with three or four soft pale grey round crater spots and a white highlight curve along the upper left edge, no face; top right, bottom left and bottom right, three chunky five-pointed stars with soft rounded tips, the same shiny silver with one white highlight stroke each, one big, one medium, one small. Flat like a child's drawing, chunky shapes for 2-year-olds, shiny metal silver, not dull grey. No faces, no eyes, no glow, no rays, no sky, no text. Pure solid white background, no ground, no shadow.
```

Stjärnan som ramlar ner i mellanspelet är den mellersta. Glitterregnet görs i kod.

## 4. Månen i Flow (Sanna 2026-12-02: "create google flow moon")
Bild 1 (stil): `assets/rekvisita/silverraketen/cut/raket.png`. 1:1, Nano Banana, 2K. Ut: `assets/bakgrunder/stjarnhimlen-saker/original/mane-flow-1.jpg` (utan vit kant) och `mane-flow-2.jpg` (med vit kant, vald). Ansiktet ritas i kod ovanpå.

```prompt
Image 1 is the reference for STYLE and SILVER only: copy its flat wax-crayon technique, its fine paper grain, its soft visible crayon strokes, its silver colours, its white highlight strokes and its thick clean white sticker border EXACTLY. Not its subject. Draw ONE big round full moon seen straight on, centred, filling about 80 % of the image: a perfect soft circle in shiny light silver (#D9DDE3) with gentle lighter and slightly darker silver crayon strokes, four or five soft round crater spots in pale blue-grey of different sizes (none in the middle of the face area, keep the centre calm and smooth for a face to be added later), and one curved white highlight stroke along the upper left edge. A thick, even, clean white sticker border all the way around. Flat like a premium toddler picture book, chunky and simple for 2-year-olds, friendly and soft, shiny metal silver, not dull grey, not realistic. No face, no eyes, no mouth, no glow, no halo, no rays, no aura, no stars, no sky, no text. Pure solid white background, no shadow.
```

## 5. Sleekare silverraket i Flow (Sanna 2026-12-03 "new more sleek rocket in flow")
Bild 1 (stil och silver): `assets/rekvisita/silverraketen/cut/raket.png`. 1:1, Nano Banana, 2K, fyra varianter. Ut: `assets/rekvisita/silverraketen/original/raket-sleek-1…4.jpeg`, jämförelse `raket-sleek-jamforelse.jpg` (dagens raket först). Inget valt.

```prompt
Image 1 is the reference for STYLE and SILVER only: copy its flat wax-crayon technique, its fine paper grain, its soft visible crayon strokes, its shiny silver colours, its white highlight strokes, its tiny white four-pointed sparkles and its thick clean even white sticker border EXACTLY. Not its shape. Draw ONE new, sleeker silver toy rocket that a two-year-old recognises at once, standing upright, seen exactly from the side, completely flat, no perspective: a taller, slimmer, streamlined body like a smooth bullet or a tall raindrop (about one and a half times as tall as it is wide), with an elegant pointed nose cone on top, two longer swept-back fins curving out and down at the bottom left and right plus one slim fin in the middle at the front, and one small round nozzle underneath. In the upper middle of the body one BIG round window, about 55% as wide as the body, with a thick, even, darker silver ring around it; inside the window is pure solid white and empty. The whole rocket is shiny SILVER: a light cool silver grey (#C9CED6) with a darker silver (#9AA2AE) for the fins, the nose tip and the window ring, one long clean white highlight stroke down one side of the body and one on the nose, and three tiny white four-pointed sparkles near the edge, so it reads as polished metal, not dull grey. Sleek, elegant and fast-looking but still soft, rounded and cute, premium toddler picture-book look. Empty, no driver. No face, no eyes, no smoke, no fire, no flames, no stars, no text, no numbers, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```

### 5b. Utan glitter (Sanna 2026-12-03 "i dont want the sparkles on it")
Bild 1: `raket-sleek-3.jpeg`. Ut: `original/raket-sleek-utan-glitter-1…4.jpeg`, jämförelse `raket-sleek-utan-glitter.jpg` (version 3 först).

```prompt
Image 1 is the reference: keep this exact rocket, its shape, its pointed nose cone, its two long swept-back fins and slim middle fin, its nozzle, its big round window with the thick darker silver ring and the pure white empty inside, its flat wax-crayon technique, fine paper grain, shiny silver colours (#C9CED6 body, #9AA2AE fins, nose tip and window ring), its long white highlight strokes and its thick clean even white sticker border EXACTLY. The only change: NO sparkles at all, remove every small white four-pointed star and twinkle from the body and around the rocket, so the silver is clean and smooth with only the long soft white highlight strokes showing the shine. Standing upright, seen exactly from the side, completely flat. Empty, no driver. No sparkles, no stars, no twinkles, no glints, no face, no eyes, no smoke, no fire, no flames, no text, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```
