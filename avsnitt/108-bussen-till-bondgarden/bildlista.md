# Bildlista – Avsnitt 108 Bussen till bondgården

Det fasta (planeten, bussen, fönstret, kritan, rullgardinen, muggen, nallen, prenumerera) finns i 104. Djuren är dockorna som redan fanns. **Bilderna är gjorda i ElevenLabs** (Sanna 2026-12-22: *"use elevenlabs to make images"*), inte i Flow, och väntar på Sannas ok i förhandsvisningen.

| # | Typ | Vad | Var | Klar |
|---|---|---|---|---|
| 1 | Bakgrund | himmel, kullar, gula fält, äng och grusväg | [`lager/original/land-1.png`](lager/original/land-1.png) | gjord |
| 2 | Lager | buske, träd, grästuva, staket, lerpöl, korg, grus, höstack, lada, jord | klippta i [`lager/`](lager/) med `klipp.py` | gjord |
| 3 | Utsidan | ängen utan väg, grusvägen som band, lammet i bussfönstret | [`lager/utsidan.py`](lager/utsidan.py) | gjord |
| 4 | Fikapausen | höstacken, ladan (stora bilder), moroten (fanns) | `hostack-stor.png`, `lada-stor.png` | gjord |
| 5 | Djur | kon, grisen, hönan, lammet, kycklingen | `ko-fyra`, `gris-fyra`, `hona-fyra`, `lamm-fyra`, `kyckling-tre` | fanns |
| 6 | Intro | ladan på planeten, Nordamerika | `PLATS=bondgarden` i `produktion/kritans-resa/nalle-flow/intro/` | gjord |
| 7 | Bakgrund | röd traktor långt bort på fältet, mellan grisen och hönan (Sanna 2026-12-23: *"maybe a tractor driving in bg of a farm scene"*). Möter bussen, borta innan Malin frågar. Ljud: `tuff-tuff-3` lågt | [`lager/traktor.py`](lager/traktor.py) ur Gissa siluettens traktor, `traktorn` i `gard/src/fonster.rs` | ✅ godkänd av Sanna 2026-12-23 (*"Approve tractor and hay"*), ljudet också (*"Approve tractor sound"*), även höstacken som flyttades fri från staketet |
| 8 | Lager | nya träd (mörkare, brun stam) och två buskar, ritade i kod | [`lager/vaxter.py`](lager/vaxter.py) → `gard/media/` | väntar på Sanna |
| 9 | Lager | ladan ur 076 (`assets/rekvisita/ladugard`), i fikapausen och vid framkomsten, i stället för rad 2 och 4 | [`lager/vaxter.py`](lager/vaxter.py) | väntar på Sanna |

Koden: `produktion/kritans-resa/nalle-flow/gard/` (fönstret, fikapausen, utsidan, slutet), `lagg-pa-gard.py` (nallens spel), `ljud/bygg-gard.py`, `satt-ihop-gard.sh`.

## Prompterna

**land-1**

```prompt
Same picture as the reference in composition, crayon texture and calm flat side view: the same horizon height, the same open sky with a few small soft clouds, the same soft rounded hills, the same large empty ground. Change the place to a friendly Swedish farm landscape in early summer, daylight. Clear light blue sky. Soft rounded hills in fresh grass green with two or three large simple golden yellow rapeseed fields and a few tiny round trees far away. The ground is one smooth open meadow in saturated fresh grass green with a few long soft curved crayon strokes, and a straight pale sandy gravel road runs horizontally across the whole width along the very bottom of the picture. The ground is empty so that animals can be placed there. No buildings, no fences, no trees in the foreground, no flowers, no animals, no people, no text. Fills the whole picture edge to edge.
```

**land-2**

```prompt
Same picture as the reference in composition, crayon texture and calm flat side view: the same horizon height, the same open sky with a few small soft clouds, the same soft rounded hills, the same large empty ground. Change the place to a friendly Swedish farm landscape in early summer, daylight. Clear light blue sky, a little warmer near the horizon. Low wide hills like a patchwork of three greens and one big golden yellow field, very simple. The ground is one calm even meadow in warm spring green with long soft horizontal crayon strokes. The ground is empty so that animals can be placed there. No buildings, no fences, no trees in the foreground, no flowers, no animals, no people, no text. Fills the whole picture edge to edge.
```

**vaxter**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Three separate plants in clear leaf greens. Left: one wide, dense, rounded leafy bush with four soft bumps on top, no gaps to see through. Middle: one friendly round-crowned leafy tree with a short thick warm brown trunk. Right: one low wide tuft of tall soft meadow grass. Flat bottoms.
```

**staket**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Two separate objects, one above the other. Top: one long, sturdy, low wooden farm fence in warm light brown wood, four thick rounded posts and three wide horizontal planks placed close together, seen exactly straight from the front, flat bottom. Bottom: one very wide, flat, low oval mud puddle in warm chocolate brown, seen from a low side angle, with a soft rounded edge and two lighter curved lines, smooth and friendly.
```

**hostack**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Three separate objects in a row. Left: one big round golden yellow haystack, a soft dome shape with a simple smooth outline that is easy to draw in one stroke, and four or five long curved straw strokes. Middle: one low wide woven basket in light brown with no handle, seen straight from the side. Right: one very wide, flat, low oval patch of pale sandy gravel with a few small round pebbles.
```

**lada**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Image 1 is the barn to redraw: keep its shape, its dark brown roof, red walls, white trim and round window, but with both big doors CLOSED flat in the front wall, each door with one white X. One single red barn, whole, seen exactly from the front, simple outline that is easy to draw in one stroke. Flat bottom.
```

**morotsland**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. One single wide, low vegetable bed: a long rounded mound of warm brown soil with a smooth soft top edge and a flat bottom, three soft crayon strokes. Completely empty, no plants.
```

**hostack-stor**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Redraw the haystack in the reference exactly: same golden yellow dome shape, same few long curved straw strokes, same colours. One single haystack, centered, filling almost the whole height of the picture. Nothing else in the picture.
```

**lada-stor**

```prompt
Use the reference only for the soft wax crayon texture and simple picture-book shapes. Simple big rounded shapes, very few details, gentle soft depth, thin slightly darker crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no faces, no text. Seen straight from the side. Flat plain bright pink background, objects well apart and not touching, every object completely inside the picture. Redraw the barn in the reference exactly: same shape, red walls, dark brown roof, round window, both big doors closed with one white X each. One single barn, centered, filling almost the whole height of the picture, flat bottom. Nothing else in the picture.
```
