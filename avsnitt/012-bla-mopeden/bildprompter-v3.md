# Bildprompter 012 (Google Flow, Nano Banana Pro, fyra tagningar var)

## 1. Loket
Bild 1 (stil och säte): `assets/rekvisita/traktor-gron-v2/original/traktor-gron-v2.jpg`. 1:1.

```prompt
Image 1 is the reference for STYLE and SEAT only: keep its flat wax-crayon technique EXACTLY (one even crayon fill with fine paper grain and soft scratchy crayon strokes, no shading, only a faint slightly darker crayon edge, no dark outline), its clean even white sticker border, and its wide low open cream-coloured seat tub so a driver shows from the tummy up with both arms free. Not its subject. Draw ONE small round toy train engine seen exactly from the side, FACING RIGHT, completely flat, no perspective, that a two-year-old recognises at once: a short fat rounded boiler at the front on the right with one short wide chimney on top, and behind it a WIDE, LOW, OPEN cream-coloured driver's tub with no roof, no posts and no windows, its edge low and level. Three equal round dark grey wheels with round light grey hubs in a row underneath, each clearly separate with a small gap between them. A small dark grey coupling hook low at the back on the left. Bright clear blue body (#2F6FD6), one thin cream stripe along the side. Very simple, bold, chunky and cute, premium toddler picture-book look. Empty, no driver. No face, no eyes, no smoke, no rails, no text, no numbers, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```

## 2. Vagnen
Bild 1: den valda tagningen av loket. 1:1.

```prompt
Image 1 is the reference for STYLE, COLOUR and SCALE: keep its flat wax-crayon technique, its blue (#2F6FD6), its cream stripe, its wheels and its white sticker border EXACTLY. Draw ONE open toy train wagon that belongs to the same train, seen exactly from the side, completely flat, no perspective: a simple low rounded rectangular blue box, open at the top with a thin cream-coloured inner edge, the top edge straight and level, about as long as the engine's seat part. Two round dark grey wheels with round light grey hubs underneath, same size as the engine's wheels, with a clear gap between them. A small dark grey coupling hook low on both the left and the right side. Empty, nothing inside. No face, no driver, no rails, no text, no numbers, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```

## 3. Tunnelkullen
Bild 1 (stil): `assets/bakgrunder/skogen-gron-saker/barbuske.png`. 16:9.

```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (clean even crayon colour fill with a subtle fine grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not its subject. Draw ONE low wide round grassy hill that a toy train can disappear behind, seen exactly from the side, completely flat, no perspective: one smooth soft half-dome, wider than tall, warm mid green (#5FA845) with a few loose lighter green crayon strokes (#86C25C) and three tiny white daisies. On the far left edge and on the far right edge of the hill stands one matching tunnel portal seen from the side: a short upright rounded band of five or six big soft warm grey-beige stones (#CDBFA8), as tall as two thirds of the hill. No dark hole, no black opening, no train, no rails. Friendly and bright, nothing scary. No blue anywhere. No face, no text. Flat straight bottom edge. Centered with space around, plain pure solid white background, no shadow, no ground.
```

## 4. Plattan
Bild 1 (stil): `assets/bakgrunder/angen/angen-v4.png`. 16:9.

```prompt
Image 1 is a STYLE reference only: copy its crayon and oil-pastel technique exactly, not its colours and not its composition. Background plate for a toddler cartoon, wide 16:9, completely flat, straight-on, no perspective, designed to scroll sideways: the left and right edges match in height and colour. The top 58% is one even warm butter yellow sky (#FBE3A1) with dense fine paper grain and a few loose thin lighter crayon streaks, and two soft cream-white clouds. The bottom 42% is one calm fresh green meadow (#A9D07A), meeting the sky at one almost straight, slightly rough horizontal crayon line. One row of small rounded pale green bushes far away along the horizon. Short darker green grass strokes along the very bottom edge and a few tiny white daisies in the two bottom corners. The middle is empty for a railway track. No blue anywhere, no orange, no sun, no mountains, no trees, no path, no rails, no train, no characters, no text.
```

## Val (Sanna 2026-11-30)

- **Tunnelkullen:** tagning 1 (`assets/rekvisita/tunnelkulle/original/tunnelkulle-1.jpeg`). Vit kant läggs på vid urklippet. Delas i två lager: bortre stenbågen och öppningen bakom tåget, främre bågen och kullen framför.
- **Plattan:** tagning 3 (`assets/bakgrunder/ralsen/original/ralsen-3.jpeg`).
- **Loket:** inte valt. Sätet i tagning 1, 3 och 4 är för smalt för rävens armar (`lok-prov-raven.jpg`). Ny version av 3 med bredare säte görs.
- **2K-filer:** `tunnelkulle-vald-2k.jpeg` och `ralsen-vald-2k.png` i samma mappar. Flows 2K av plattan ritade in gula blommor på ängen, så himlen är ur 2K och ängen är originalet uppskalat.
- **Loket och vagnen:** `lok-brett-1…4.jpeg` och `vagn-1…4.jpeg` i `assets/rekvisita/taget-blatt/original/`. Förslag: lok-brett 1 och vagn 4, inte valt.

## Valt 2026-12-01 (Sanna)
Brett lok 4 och vagn 4 (2K i `assets/rekvisita/taget-blatt/original/`), tunnel 1, platta 3. Räven sitter djupt i karet som bild 1 i `lok-brett-4-hojd.jpg`.
Himlen är starkt orange (Sanna 2026-12-01, "more bold orange bg"): `assets/bakgrunder/ralsen/ralsen-orange.jpg`, gjord ur platta 3 med `storyboard-v2/lager/farg.py`. Discot följer 013.

## Kraftigare bakgrund (Sanna 2026-12-01, "new more bold bg")
`assets/bakgrunder/ralsen/ralsen-bold.jpg`, gjord med `storyboard-v2/lager/platta.py` ur Flow-bilden `original/bold-orange-2k.jpeg` (de röda kullarna gjorda gröna, tunnelkullen mättad i `tunnel-*-bold.png`). Också i `original/`: två gula förslag (`bold-gul-2k`, `bold-gul-2-2k`), inte använda. Prompt:

```prompt
Image 1 is a STYLE reference only: copy its crayon and oil-pastel technique exactly, not its colours and not its composition. Background plate for a toddler cartoon, wide 16:9, completely flat, straight-on, no perspective, very bold and graphic: few big simple shapes, strong saturated colours, high contrast. The top 60% is one vivid solid tangerine orange sky (#FF9A1F) with dense paper grain and bold visible diagonal wax crayon strokes in slightly lighter orange. Two big chunky pure cream-white clouds with simple round bumps, cropped by the top edge. Behind the ground one row of three huge overlapping rounded hills in strong sunny yellow (#FFD23F) and deep coral red (#F0583C), thick crayon edges. The bottom 34% is one flat strong saturated grass green meadow (#4FAE45), meeting the hills at one clear slightly rough horizontal crayon line, with a few bold darker green grass strokes along the bottom edge and a few big simple white daisies in the two bottom corners. The middle of the meadow is empty for a railway track. No blue anywhere, no purple, no sun, no trees, no path, no rails, no train, no characters, no text.
```

## Vanligare tåg (Sanna 2026-12-01, "draw a more normal tåg")
Referens i Flow: `lok-2k.jpeg`. Loket i filmen: `original/lok-tak-4.jpeg` (hytten), loket på ritpapperet: `original/lok-rit-3.jpeg`.

```prompt
Edit image 1. Keep the blue train engine EXACTLY as it is: same position, same size, same three wheels, same cream tub, same boiler, same chimney, same stripe, same wax crayon technique and white sticker border. Add ONLY a classic steam engine cab roof so that a two-year-old recognises a normal train at once: one slightly curved, thick, rounded dark blue roof slab that covers the whole cream tub and sticks out a little on both sides, held up by two straight blue posts, one at the far left back edge of the tub and one at the right end of the tub next to the boiler. The space under the roof is wide, tall and completely open and empty, pure white, so a driver fits there. The roof is as high as the top of the chimney. Also add one small rounded brass-yellow dome on top of the boiler between the roof and the chimney, if there is room. Seen exactly from the side, facing right, completely flat, no perspective. No face, no driver, no smoke, no rails, no text, no numbers. Pure solid white background, no shadow.
```

```prompt
Image 1 is the reference for STYLE, COLOUR and WHEELS: keep its flat wax-crayon technique, its blue, its cream stripe, its dark grey wheels with light grey hubs and its white sticker border EXACTLY. Draw ONE classic steam train engine, the most normal and recognisable train a two-year-old knows, seen exactly from the side, FACING RIGHT, completely flat, no perspective: a long round horizontal boiler in front on the right, one tall dark grey funnel chimney at the front of the boiler, one small yellow dome behind it, and at the back on the left a tall square driver's cab with a curved roof that sticks out on both sides and one big wide open window hole (pure white inside). A small cow-catcher at the front. Three equal round wheels in a row underneath, clearly separate. A small coupling hook low at the back. Simple, bold, chunky and cute, premium toddler picture-book look. No face, no driver, no smoke, no rails, no text, no numbers, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```

## Ljusblå himmel (vald av Sanna 2026-12-01)
`assets/bakgrunder/ralsen/ralsen-ljusbla.jpg`, gjord i kod med `storyboard-v2/lager/platta-lugn.py bla` (ingen ny Flow-bild).
