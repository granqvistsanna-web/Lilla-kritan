# Bildlista – Avsnitt 110 Bussen till floden

Det fasta (planeten, bussen, fönstret, kritan, rullgardinen, muggen, nallen, prenumerera) finns i 104 och 106. Fråga Sanna före krediter.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Intro | platsen *floden* (en `Plats` över södra Afrika, Zambezi som förebild, inte samma ställe som savannen), ikonen vassknippet | klar 24/12, `nalle-flow/intro/media/vass.png` | ☑ |
| 2 | Bakgrund | kvällshimmel i persika och gult (så att den gula kritkonturen syns), låga kullar, floden, strand | klar 24/12, Flow 0 krediter ([`lager-prov.jpg`](lager-prov.jpg)) | ☑ |
| 3 | Lager | buske, träd med tjock stam, stenar | klar 24/12, Flow 0 krediter | ☑ |
| 3b | Lager | **flodväxter, omgång 2** (Sanna 24/12: trädet och busken ska bli finare och mer flod, i stil med de andra resorna): flodträd med hängande krona, solfjäderspalm, papyrus, flodbuske med långa blad, näckrosor | urklippta 24/12, Flow 0 krediter, `lager/ny/` ([`lager-prov-v2.jpg`](lager-prov-v2.jpg): nu, förslag A, förslag B). Sanna valde **flodträdet (A)** 24/12. Inkopplade i filmen 24/12 (`lager/klipp.py` → `stopp/media/flod-trad.png`, `flod-buske.png`, `flod-papyrus.png`, `flod-nackros.png`): flodträdet och flodbusken i stället för det runda trädet och den blanka busken, papyrus och näckrosor som dekor. Palmen (B) används inte | ☑ |
| 4 | Lager | vassknippet, lerpölen, den lilla ön (även fikapausen, konturer med `verktyg/kontur.py`) | klar 24/12, Flow 0 krediter | ☑ |
| 5 | Djur | strutsen | [`struts-tva`](../../rekvisita/struts-tva.md), godkänd | ☑ |
| 6 | Djur | noshörningen | [`noshorning-fyra`](../../rekvisita/noshorning-fyra.md) | ☑ |
| 7 | Djur | flodhästen | [`flodhast-fyra`](../../rekvisita/flodhast-fyra.md), godkänd | ☑ |
| 8 | Djur | krokodilen i profil | [`krokodil-fyra`](../../rekvisita/krokodil-fyra.md), förlaga A vald av Sanna 23/12 ([`krokodil-prov.jpg`](krokodil-prov.jpg)), riggad, godkänd 23/12 | ☑ |
| 9 | Nallen | kliar sig på magen | klart 24/12, Sannas Flow-klipp, `nalle-flow/klipp/720/nallen-kliar.mp4`. Närbilden är lite vidare än i de andra stoppen, så att tassen syns | ☑ |
| 10 | Nallen | skakar, blundar, skrattar, vinkar | `gungar`, `andas`, `fnissar`, `arm` finns, blundandet i kod | ☑ |
| 11 | Kod | bubblan, vattenytan framför krokodilen och flodhästen, löven och fjädrarna | klart 24/12, `stopp/src/flod.rs` och `floden.rs` | ☑ |

## Krokodilen, förlagan

Körd 2026-12-23 i Flow, 0 krediter, två varianter, 4:3 (`original/krokodil-a.jpeg`, `-b.jpeg`). Enda referens: `assets/rekvisita/flodhast-fyra/flodhast-forlaga-2.jpg`. Sanna väljer före dockarket.

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book crocodile, soft olive green, seen exactly from the side, facing left, standing still. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big rounded head in profile with a long, wide, soft rounded snout, the mouth completely closed, no teeth, one small round nostril bump at the tip and one round bump on top where the eye will be. A long, low, plump body with a pale yellow tummy and a row of five soft rounded bumps along the back. Two short thick near legs are separate stickers laid on top of the body; the two far legs are a little darker and behind the body. One long thick tail that gets narrower towards a rounded tip. Feet are simple and rounded without claws. The face is blank: the eye bump is plain green, no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no scales, no small details. Plain light blue background, nothing else in the picture.
```

## Nallen kliar sig på magen

Sanna gör klippet i Flow. Samma stillbild i båda rutorna: `start-framifran.jpg`. 16:9, 720p.

```prompt
2D picture-book cartoon of a seated teddy bear in a red striped t-shirt, facing the viewer. The bear lifts one paw to the middle of its tummy and scratches it gently, moving the paw slowly from side to side on the striped t-shirt in a steady, even rhythm, eight soft strokes, then lowers the arm and ends in exactly the same pose as it started. The other arm stays still. The paw stays on the tummy and never covers the face. The arms stay short and thick, the same length as at the start. The face is smooth plain brown fur with only the cream muzzle and brown nose. The paws are smooth, simple round shapes. Same drawing, outlines, colors and stripes throughout. Locked camera, no zoom. Flat plain green background, no shadows. Silent.
```

## Lagren

**Bakgrunden** (16:9, referens `produktion/kritans-resa/stopp/media/isen.jpg`)

```prompt
Same picture as the reference in composition, crayon texture and calm flat side view: the same horizon height and the same open sky with a few small soft clouds. Change the place to a calm, wide African river in warm early evening light. Soft warm yellow sky, bright and friendly, never dark. A few very low, wide, rounded hills in yellow green far away. One broad, calm river in soft brown green runs horizontally across the whole width in the middle of the picture, with only three or four long soft curved crayon strokes on the water. In front of the river one smooth, even bank in warm sandy yellow, empty so that animals can be placed there. Very minimal, large simple shapes, no outlines, subtle crayon grain. No trees, no reeds, no bushes, no animals, no people, no buildings, no text. The left and right edges match so the picture can repeat. Fills the whole picture edge to edge.
```

**Växter och stenar**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, flat colors, no outlines, subtle crayon grain. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Three separate objects. Left: one wide, dense, rounded leafy bush in warm olive green, no gaps to see through. Middle: one sturdy tree with a thick, straight, smooth warm brown trunk and one large round leafy crown in fresh green. Right: two low, smooth, rounded stones in warm grey. Flat bottoms.
```

**Vassen, leran och ön**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, flat colors, no outlines, subtle crayon grain. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Three separate objects. Left: one tall bunch of river reeds, seven thick upright green stems with a few long simple leaves, and three stems topped with a rounded brown cattail, clear simple shape that is easy to draw. Middle: one wide, low mud puddle in warm chocolate brown, seen from a low side angle, with a soft wavy rounded edge and two lighter curved lines. Right: one small round sandy island, a low soft dome in sandy yellow with one small tuft of green grass on top and a thin ring of blue green water around its base.
```

**Flodväxterna, omgång 2** (16:9, Nano Banana 2.1, två varianter, enda referens `lager/original/stilreferens-vaxter.jpg`: savannens akacia, baobab och buske och flodens vass på rosa. Klipps med `lager/vaxter-v2.py`)

```prompt
The reference shows the drawing style to match exactly: soft wax crayon picture-book plants with NO outline, simple big shapes, two or three tones of each color, a few light crayon strokes on top, subtle crayon grain. Draw two new trees from a warm African riverbank in that same style, for a calm picture book for toddlers. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text, no water, no ground. Seen straight from the side. Flat plain bright pink background, the two trees well apart and not touching, each tree completely inside the picture with clear space around it. Left: one big old riverside tree that leans a little to the right. A thick, sturdy, smooth warm brown trunk, bare and clear for its whole lower half, dividing into two short thick branches. A wide soft crown made of four or five big drooping leafy clumps that hang down at both sides like soft green curtains, in fresh green with a slightly darker green underneath and a few light yellow green crayon strokes on top. Right: one riverside fan palm. A thick, straight, sturdy warm brown trunk with a few soft curved crayon bands, and a round crown of seven big simple fan-shaped leaves like open hands, in fresh green with slightly darker green behind. Few details, calm rounded shapes, flat bottoms on both trunks.
```

```prompt
The reference shows the drawing style to match exactly: soft wax crayon picture-book plants with NO outline, simple big shapes, two or three tones of each color, a few light crayon strokes on top, subtle crayon grain. Draw three new plants from a warm African riverbank in that same style, for a calm picture book for toddlers. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text, no ground. Seen straight from the side. Flat plain bright pink background, the three things well apart and not touching, each one completely inside the picture with clear space around it. Left: one clump of papyrus. Nine tall, thick, smooth green stems standing close together, each stem topped with one big round fluffy pom-pom head in soft yellow green, like a soft ball of fine grass, the heads at different heights. The lower half of the clump is a dense mass of stems and a few long simple leaves with no gaps to see through. Flat bottom. Middle: one wide, low, dense riverbank bush made of many long, broad, softly arching leaves that fan out from the middle like a big green fountain, rounded overall shape, no gaps to see through, fresh green with slightly darker green underneath and a few light crayon strokes. Flat bottom. Right: a small group of three round flat water lily pads floating, seen from a low side angle so they are wide flat ovals, in fresh green, each with one small notch, and one simple open water lily flower in soft pink with a yellow middle sitting on the biggest pad. Few details, calm rounded shapes.
```

Valda bilder: flodträdet ur `flodvaxter-trad-2.jpeg`, palmen ur `flodvaxter-trad-1.jpeg`, resten ur `flodvaxter-smatt-1.jpeg` (ett näckrosblad som skars av bildkanten tas bort i urklippet). Nästa gång: beställ näckrosen på ljusblå botten, den rosa blomman går nästan ihop med den rosa.
