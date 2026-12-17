# 091 – bildlista (grind 2)

Tagningarna sida vid sida: [`grind2/fordon.jpg`](grind2/fordon.jpg). Alla tagningar ligger i `assets/rekvisita/<fordon>/original/`.

**Rörelseprov:** [`grind2/rorelseprov.mp4`](grind2/rorelseprov.mp4) (8 s): de tre fordonen kör in, stannar med en gungning och gör sitt jobb med riggen. Rendera om: `python3 avsnitt/091-leoparden-bygger-en-lekplats-i-boken/grind2/rorelseprov.py`. Delarna klipps med `python3 verktyg/klipp_fordon.py` ur tagning 3 av varje fordon.

## Saker

| Sak | Fil | Status |
|---|---|---|
| **Grävskopan** | `assets/rekvisita/gravskopa/` (`cut/`: kaross, arm, skopa, två hjul) | **ny**, ✅ tagning 3 vald av Sanna 2026-12-17, riggad |
| **Tippbilen** | `assets/rekvisita/tippbil/` (`cut/`: kaross, flak, tre hjul; kolven i kod) | **ny**, ✅ tagning 3 vald av Sanna 2026-12-17, riggad |
| **Kranen** | `assets/rekvisita/kran/` (`cut/`: kaross, bom, krok, tre hjul; repet i kod) | **ny**, ✅ tagning 3 vald av Sanna 2026-12-17, riggad |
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

## Varför tagning 3

Alla tre valdes för att de går att rigga rent: varje rörlig del har **en** tydlig led och ligger mest utanför karossen.
- **Grävskopan 3:** armen sitter i en rund led på karossens framkant, skopan i en egen tapp. Armen vrids kring leden och skopan kring tappen. Karossen under armens led är ifylld, så inget hål syns när armen rör sig.
- **Tippbilen 3:** flaket är en ren låda med gångjärnet synligt längst bak, och en lucka mellan flaket och hytten. Flakets underkant är ifylld där hjulen låg över den.
- **Kranen 3:** bommen sitter på en grå sockel med en tydlig tapp, så den kan svänga långt.

## Ändrat mot manuset

- **Kranen lyfter bakom sig.** Bommen pekar framåt över hytten, så kroken skulle gå genom hytten om den sänktes där. I provet svänger bommen bakåt över flaket (ca 100°) och kroken sänks bakom bilen, som en riktig kranbil. I scenen kör kranen därför förbi rutschkanan och stannar med baksidan mot ritningen.

## Stillbilder i boken (P1–P3)

Alla sida vid sida: [`grind2/stillbilder.jpg`](grind2/stillbilder.jpg). Rendera om: `node avsnitt/091-leoparden-bygger-en-lekplats-i-boken/grind2/p.mjs` (`grind2/boken.js`, 075:s uppslag 1 utan ladugård, staketet utdraget längs baksidan).

| Bild | Vad |
|---|---|
| `p1a-gravskopan-armen.jpg` | Grävskopans arm och skopa sticker in från vänster kant, resten utanför boken |
| `p1b-tippbilen-flaket.jpg` | Tippbilens flak sticker in från höger kant |
| `p1c-kranen-kroken.jpg` | Kranens bom, bakåtsvängd, och kroken sticker in från höger kant |
| `p2-lekplatsen-klar.jpg` | Hela uppslaget: sandlådan, rutschkanan, leoparden, fordonen vid staketet |
| `p3-ritningen.jpg` | Ritningen: kritans kontur av sandlådan och rutschkanan, stående som kritans teckningar i de andra böckerna |

- **Ritningen står upp** som de andra teckningarna i Kritans bok, inte platt på gräset (platt blir den svår att läsa från kamerans höjd). Konturerna: `assets/rekvisita/sandlada/cut/sandlada-kontur.json`, `rutschkana-gul/cut/rutschkana-gul-kontur.json` (`verktyg/kontur.py`).
- **Ögon och mun** på fordonen (regler.md) ritas i kod i grind 3; stillbilderna har dem inte än.
- **P2 är trångt men läsbart:** fordonen står mindre längs staketet, tippbilen bakom sandlådan.
