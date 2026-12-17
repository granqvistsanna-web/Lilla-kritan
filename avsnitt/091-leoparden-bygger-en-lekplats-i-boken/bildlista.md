# 091 – bildlista (grind 2)

Tagningarna sida vid sida: [`grind2/fordon.jpg`](grind2/fordon.jpg). Alla tagningar ligger i `assets/rekvisita/<fordon>/original/`.

## Saker

| Sak | Fil | Status |
|---|---|---|
| **Grävskopan** | `assets/rekvisita/gravskopa/` | **ny**, fyra tagningar, väntar på Sannas val |
| **Tippbilen** | `assets/rekvisita/tippbil/` | **ny**, fyra tagningar, väntar på Sannas val |
| **Kranen** | `assets/rekvisita/kran/` | **ny**, fyra tagningar, väntar på Sannas val |
| Sandlådan | `sandlada` | fanns |
| Rutschkanan | `rutschkana-gul` | fanns |
| Staketet, himlen, kullarna | 075:s uppslag 1 | fanns |
| Ritningen, gropen, jordhögen, sanden som rinner | kod | kod |

Fordonen görs i samma stil som traktorn och släpet i 082 (`traktor-gron-v2`, `slap-rott`), som är stilförlagorna (bild 1 och 2). Ögonen och den glada munnen ritas i kod. Delarna klipps ur den valda tagningen: kaross, hjul och den del som gör jobbet (armen med skopan, flaket, bommen med kroken).

## Prompter (Flow, Nano Banana, 1:1)

### Grävskopan

```prompt
Images 1 and 2 are the reference for STYLE only: copy their flat premium wax-crayon fill with fine paper grain and soft scratchy crayon strokes, bold even colour, soft slightly darker crayon edge, no dark outline, no 3D shading, and the thick clean even white sticker border. Draw ONE small round cute toy DIGGER (excavator) on wheels, seen exactly from the side, FACING RIGHT, completely flat, no perspective, that a two-year-old recognises at once: a chubby rounded body in bright sunny yellow (#F2B630) on two big round dark grey wheels with light grey hubs, a small rounded cab on top at the back with one big open window (empty, no driver), and at the front on the right one long chunky yellow digging ARM bent like an elbow, pointing up and forward, ending in a round friendly dark grey BUCKET with three short rounded teeth, the bucket's opening facing down and back. The arm is clearly separate from the body, joined at one round pivot. Very simple, bold, chunky, cosy toddler picture-book look. No face, no eyes, no text, no numbers, no logos, no dirt. Centered with space around, the whole digger including the arm fits in the frame, pure solid white background, no shadow, no ground.
```

```delar
body with cab, digging arm with bucket, front wheel, back wheel
```

### Tippbilen

```prompt
Images 1 and 2 are the reference for STYLE only: copy their flat premium wax-crayon fill with fine paper grain and soft scratchy crayon strokes, bold even colour, soft slightly darker crayon edge, no dark outline, no 3D shading, and the thick clean even white sticker border. Draw ONE small round cute toy DUMP TRUCK, seen exactly from the side, FACING RIGHT, completely flat, no perspective, that a two-year-old recognises at once: a short rounded cab at the front on the right in warm orange-red (#E8613C) with one big open window (empty, no driver) and a short rounded bonnet, behind it a big deep open TIPPER BOX in the same orange-red with a lighter rim along the top, rounded corners, lying flat and level on the chassis, hinged at its back end. Three round dark grey wheels with light grey hubs: one under the cab, two under the box. The tipper box is EMPTY, no sand. Very simple, bold, chunky, cosy toddler picture-book look. No face, no eyes, no text, no numbers, no logos. Centered with space around, pure solid white background, no shadow, no ground.
```

```delar
cab with chassis, tipper box, three wheels
```

### Kranen

```prompt
Images 1 and 2 are the reference for STYLE only: copy their flat premium wax-crayon fill with fine paper grain and soft scratchy crayon strokes, bold even colour, soft slightly darker crayon edge, no dark outline, no 3D shading, and the thick clean even white sticker border. Draw ONE small round cute toy CRANE TRUCK, seen exactly from the side, FACING RIGHT, completely flat, no perspective, that a two-year-old recognises at once: a chubby rounded truck body in friendly sky blue (#4A93D6) with a small rounded cab at the front on the right with one big open window (empty, no driver), three round dark grey wheels with light grey hubs, and on the back a round turntable holding one long straight chunky crane BOOM in sunny yellow (#F2B630), pointing up and forward to the right at about 45 degrees, joined at one round pivot. From the tip of the boom hangs one thin dark grey rope straight down, ending in one big friendly rounded dark grey HOOK, not sharp. Very simple, bold, chunky, cosy toddler picture-book look. No load on the hook, no face, no eyes, no text, no numbers, no logos. Centered with space around, the whole crane including boom and hook fits in the frame, pure solid white background, no shadow, no ground.
```

```delar
truck body with cab and turntable, boom, rope and hook (in code), three wheels
```

Rep och krok ritas helst i kod (repet blir längre och kortare när kroken sänks). Kranen speglas i scenen, så att den kommer in från höger.

## Kvar efter valet

1. Klipp delarna och lägg kanten (ca 1 % av höjden, `tunn_kant.py`), rigg-json med vridpunkterna.
2. `rekvisita/gravskopa.md`, `tippbil.md`, `kran.md` och README.
3. Stillbilder i boken: P1 varje fordon med bara delen synlig och helt i bild, P2 hela lekplatsen med fordonen vid staketet, P3 ritningen som kontur på gräset.
