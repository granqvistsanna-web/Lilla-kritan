# Sakerna i himlen och på sjön

Fyra enkla saker till 087 Flygplanet: en **segelbåt** (rött skrov, gräddvita segel), en **luftballong** (en enda gul färg, brun korg), en **ankfamilj** i rad (en vit och tre gula små) och en **sol** med rosa kinder. Få färger och tydliga kritstreck, tunn vit klistermärkskant (Sanna 2026-12-15: *"dont use orange boat, create new assets when needed"*, *"maybe look for a bit more one color or simple and also a bit crayon texture"*).

Gjorda i Google Flow (Nano Banana 2.1, 1:1, 0 krediter) 2026-12-15. Originalen i `assets/rekvisita/himlen-saker/original/`, urklippen i `cut/` (`verktyg/klistra.py`, kanten 9 px med `verktyg/tunn_kant.py`).

- **Båten och ballongen är omfärgade.** Flow ritade dem med ränder och flera färger. `verktyg/en_farg.py` målar om en del till en enda färg och behåller kritans streck: ballongen `#FFCF3A`, seglen `#FFF6E0`, skrovet `#E23A2E`.
- **Solens ögon och mun** ritas i kod (`himlen.js`): den blinkar och ler större på *ler*.

Används i: 087.

## Segelbåten (`cut/segelbat.png`)

```prompt
Images 1 and 2 are the reference for STYLE only: copy their soft wax-crayon fill with fine paper grain, bold flat saturated colours and the thin even white sticker border. Draw ONE small cute toy sailboat seen exactly from the side, facing right: a chubby rounded hull in bright cherry red with one cream white stripe, a short light brown mast, one big rounded cream white main sail with two wide sky blue stripes, and one smaller sunny yellow front sail, a tiny red pennant on top. Very simple, bold, chunky shapes, premium toddler picture-book look, for 2-year-olds. The bottom of the hull is flat as if sitting in water, but draw NO water and NO waves. No people, no animals, no text, no orange, no shadow. Centered with space around, pure solid white background.
```

## Luftballongen (`cut/luftballong.png`)

```prompt
Images 1 and 2 are the reference for STYLE only: copy their soft wax-crayon fill with fine paper grain, bold flat saturated colours and the thin even white sticker border. Draw ONE cute round hot air balloon seen straight from the front: a big chubby round balloon with wide vertical panels in cheerful pink, sunny yellow, turquoise and lavender, a small scalloped cream edge at the bottom of the balloon, four short light brown ropes and a small rounded woven light brown basket close underneath. Empty basket. Very simple, bold, chunky shapes, premium toddler picture-book look, for 2-year-olds. No people, no animals, no face, no text, no clouds, no shadow. Centered with space around, pure solid white background.
```

## Ankorna (`cut/ankor.png`)

```prompt
Image 1 is the reference for STYLE only: copy its soft wax-crayon fill with fine paper grain, bold flat saturated colours and thin even white sticker border. Draw a cute little duck family swimming in a row, all seen exactly from the side and facing right: one round white mother duck with an orange beak in front, and three tiny round yellow ducklings close behind her, all joined in one single sticker shape. Each has one simple friendly black dot eye and a small pink cheek. They sit as if in water with flat bottoms, but draw NO water and NO waves, no legs. Very simple, bold, chunky shapes, premium toddler picture-book look, for 2-year-olds. No text, no shadow. Centered with space around, pure solid white background.
```

## Solen (`cut/sol.png`)

```prompt
Images 1 and 2 are the reference for STYLE: soft wax-crayon fill with fine paper grain, bold flat saturated colours, thin even white sticker border. Draw ONE big cheerful round sun for a toddler picture book: a warm sunny yellow disc with a soft golden crayon edge, and around it chunky rounded rays in alternating golden yellow and warm orange, long and short, all joined to the disc so it is one single sticker shape. Two soft pink cheeks on the disc, but NO eyes, NO mouth and no other face parts. Very simple and bold, for 2-year-olds. No text, no clouds, no shadow. Centered with space around, pure solid white background.
```
