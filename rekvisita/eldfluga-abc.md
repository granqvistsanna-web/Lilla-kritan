# Eldflugan (ABC)

En liten söt eldfluga framifrån, i exakt samma form och plats som fjärilen Fia (`fia-faceless.png`): ett runt mörkbrunt huvud (`#764E3E`, lite ljusare än Flow gjorde det, så att ögonen i kod syns) med två korta antenner med prickar, en gul lykta (`#F7D23C`) med ljusare mitt som underkropp och fyra ljusblå vingar (`#B5DBF2`) med ljusa kritstreck. Ingen mörk kontur, vit klistermärkeskant. Inget ansikte i bilden: ögonen, kinderna och munnen är Fias kodansikte.

**I Kritans ABC: F (recept 3), bara på engelska:** kompisen och ord 1, i stället för fjärilen (*butterfly* börjar inte på F): *"A firefly! Yes! Firefly starts with F!"* (Sanna 2026-12-06). Den använder Fias rigg (`fia-rigg.json`), vridpunkter, flax och ansikte; bara bilderna byts (`FIA_DELAR` i [`produktion/youtube/alfabet/abc-f-recept-3/index.html`](../produktion/youtube/alfabet/abc-f-recept-3/manus.md), `if (EN)`). Den svenska filmen har kvar fjärilen. Fia är inte ändrad.

**Kritans teckning:** konturen (`cut/eldfluga-faceless-kontur.json`) och kroppen (`cut/eldfluga-kropp-kontur.json`) spåras med `kontur-bild.py`; lyktans ljusa mitt (ellips kring (512, 642), `fragaVid`) och Fias ögon, mun och kinder läggs till som egna drag.

**Bild (2026-12-06, Google Flow, Nano Banana Pro, 0 krediter, gjord av Claude, Fias `fia-faceless.png` som mall):** två tagningar i `assets/rekvisita/eldfluga-abc/original/eldfluga-1.jpeg` och `-2.jpeg` (1024²). Nr 1 används: den ligger pixel för pixel som Fia (färgytan x 126–892, y 258–797, Fias 125–892, 258–797). Provbild med ansikte: `eldfluga-prov.jpg`.

**Delarna** (`assets/rekvisita/eldfluga-abc/cut/`, samma namn som Fias `cut-slat/`): `fia-body.png` (huvud, lykta och antenner ur Flow, ny vit kant 9 px), `fia-wing-l.png` och `fia-wing-r.png` (Fias vingform och vita kant, färgen ur Flow, inmålad under kroppen). Görs med `python3 assets/rekvisita/eldfluga-abc/delar.py`.

```prompt
Image 1 is the exact template: keep its composition, framing, size, position and silhouette EXACTLY the same, pixel for pixel where possible: the same bean-shaped body made of two round segments in the middle, the same two short antennae with dot tips, the same four rounded wings in the same shapes and places, the same thick clean white sticker border, the same flat wax-crayon and oil-pastel technique with fine speckled paper grain and soft mottled crayon strokes, no dark outline. Only change the colours so it becomes a cute little FIREFLY for a toddler picture book: the upper body segment and the antennae a soft dark warm brown-black (#3E3434); the lower body segment is the firefly's glowing lantern, a warm bright lemon-yellow (#F7D23C) with a soft paler yellow centre, still flat crayon, no glow rays, no light effects outside the body; all four wings a soft pale sky-blue (#B5DBF2) crayon with a few lighter streaks, no dots, no pattern. No eyes, no face, no mouth, no legs, no text, no 3D, no shine. Plain pure solid white background, no shadow.
```

Används i: Kritans ABC: F (recept 3), engelska versionen.
