# Ålen (ABC)

En snäll liten ål, ett vanligt djur från sidan (inte en figur, inte en orm), **vänd åt vänster**: en lång, mjuk, knubbig kropp i en svag S-böj, rundat huvud till vänster, olivgrå rygg (`#6F8A7A`) och ljust gräddgul buk (`#F1E7C4`), en lång låg fena längs ryggen runt svansspetsen och en liten rund bröstfena bakom huvudet (den runda fläcken är fenan, inget öga). Inget öga och ingen mun i bilden (ritas i kod), ingen mörk kontur, vit klistermärkeskant.

**I Kritans ABC: Å (recept 3):** ord 3. Huvudet tittar upp ur vattnet vid kanten (gissningen, kritan ritar den inte), sedan hoppar ålen upp i båten. I berättelsen syns bara huvudet och halsen ovanför vattnet och båtkanten; hela bilden behövs på klossen. ([`produktion/youtube/alfabet/abc-aa-recept-3/`](../produktion/youtube/alfabet/abc-aa-recept-3/manus.md))

**Bild (2026-12-06, Google Flow, Nano Banana, 0 krediter, gjord av Claude):** fyra tagningar i `assets/rekvisita/al-abc/original/al-abc-1…4.jpeg`, sida vid sida i `original/jamforelse.jpg`. **Sanna valde nr 4** (`assets/rekvisita/al-abc/al-abc.jpeg`).

**Urklippet (2026-12-06):** `assets/rekvisita/al-abc/cut/al-abc.png` (958 × 488), klippt med `verktyg/egen_kant.py`, kanten jämnad med `tunn_kant.py 14` (som oxen och pingvinen). **Kontur:** `cut/al-abc-kontur.json` (`produktion/youtube/alfabet/kontur-bild.py`, 204 punkter).

**Lång ål (2026-12-23, Flow, 0 krediter):** samma ål rak från sidan, `al-lang.jpeg` (två tagningar, `original/al-lang-1…2.jpeg`, nr 1 vald av Claude), urklipp `cut/al-lang.png` (`egen_kant.py`, `tunn_kant.py 14`). I Å-filmen böjs den i kod så att hela kroppen slingrar sig. På klossen ligger `cut/al-slingrar.png`, samma bild böjd i en S-kurva av `produktion/youtube/alfabet/abc-aa-recept-3/al-kloss.py`. Prompten:

> Image 1 is the eel to redraw: keep exactly its drawing technique, colours and character. Draw the SAME friendly eel completely STRETCHED OUT in a perfectly STRAIGHT HORIZONTAL line, seen exactly from the side, FACING LEFT: a long, slim, soft body, a round blunt gentle head at the left, the cream belly along the whole underside, the low soft fin running along the whole back and around the tail tip. NO eye, no mouth, no face details, no water, no text. Plain pure solid white background, no shadow.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, clean white sticker border), not their subjects. Draw ONE friendly little eel, a real ordinary fish and not a snake, seen from the side, FACING LEFT, very simple and childish like a toddler picture-book drawing: a long, soft, plump body lying in one gentle S-curve, a round blunt head at the left, soft olive-grey back (#6F8A7A) and a pale creamy yellow belly (#F1E7C4), one long low soft fin running along the whole back and around the tail tip, and one small round fin just behind the head. Gentle and cute, round and chubby. NO eye, no mouth, no face details (the face is drawn in code), no teeth, no water, no text, no 3D, no shine. A thick, clean, even white sticker border all around. Centered, the eel fills about 80 percent of the frame width, plain pure solid white background, no shadow.
```

Stilreferenser: `assets/rekvisita/pingvin/cut/pingvin.png` och `assets/rekvisita/oxe/cut/oxe.png`.
