# Resväskan

Älgens lilla resväska på hjul i teal `#2E8B7A` med ljust gräddgult foder `#F6EBD0`. Tre bilder av samma väska: **öppen från sidan** (locket uppfällt bakom lådan), **stängd från sidan** (den rullar bredvid älgen) och **öppen uppifrån** med fyra fack, 2 × 2, där sakerna landar. Väskan är alltid tom i bilderna; sakerna, siluetterna, orden och bokstavslappen läggs på i scenen.

Används i: Kritans ABC recept 4, *Packa väskan* (`format/abc-recept-4-packa-vaskan.md`, först B, `produktion/youtube/alfabet/packa-b/`). Färgen byts per bokstav i koden eller med en ny tagning.

**Bilder (2026-12-24, Google Flow, Nano Banana 2.1, 0 krediter, stilreferenser `assets/rekvisita/banan/banan-v2.png` och `assets/rekvisita/kola/cut/kola-karamell-v2.png`):** tagningarna ligger i `assets/rekvisita/resvaska/original/`. 

**Valt (Sanna 2026-12-24):** *Stängd låg 1* (`original/resvaska-stangd-lag-1-2k.jpeg`) och *Uppifrån 1* (`original/resvaska-uppifran-1-2k.jpeg`). Den första stängda väskan var för hög: *"closed bag should look more low"*, *"like suitcase bag"*. Den öppna väskan från sidan ritades först av Flow (öppen 1 och 2, öppen låg 1 och 2), men ingen av dem är lika bred som den låga stängda. Därför är den öppna väskan nu **samma bild i delar**: locket är utklippt ur den stängda väskan och vänds till sin insida i kod, så att väskan inte byter form när locket fälls upp.

**Urklipp i `assets/rekvisita/resvaska/cut/`** (vit kant ca 1 % av höjden, hålet i handtaget genomskinligt):

| Fil | Vad |
|---|---|
| `resvaska-stangd.png` | hela väskan stängd, från sidan |
| `resvaska-uppifran.png` | öppen uppifrån, fyra fack |
| `resvaska-bas.png` | lådan under skarven, med spännet |
| `resvaska-lock-ut.png` | locket utifrån, med handtaget |
| `resvaska-lock-in.png` | locket inifrån, uppfällt: gräddgult foder, teal kant |
| `resvaska-oppen.png` | lock-in + bas, för stillbilder |
| `resvaska-delar.json` | skarvens höjd (vridlinjen) och lagerordningen |

De fyra delarna ligger i samma ruta (1941 × 1401). Lager bakifrån: `lock-in`, saken som packas, `bas`. Stängd väska: `bas` + `lock-ut`. Görs om med `assets/rekvisita/resvaska/skript/kant.py` (kanten) och `skript/delar.py` (delarna), kommandona står överst i filerna. Prompten för *stängd* nedan gav den höga väskan; den låga gjordes med den höga och den öppna som referens och tillägget att väskan ska vara ungefär dubbelt så bred som hög.

Öppen från sidan:

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon and oil pastel with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE small, chunky, cute child's suitcase seen exactly from the side, straight-on flat view, no perspective, standing OPEN: the bottom half is a low, wide, rounded box in bold teal (#2E8B7A) standing on two small round dark grey wheels, and the lid is flipped straight up behind it, the same width as the box, showing its plain pale cream (#F6EBD0) inside with a thick teal rim. One small rounded cream clasp in the middle of the front of the box. The suitcase is completely EMPTY, nothing inside and nothing sticking out. Very simple shapes for 2-year-olds, few details. No face, no eyes, no text, no letters, no logo, no travel stickers, no characters. Centered with space around, pure solid white background, no shadow, no ground.
```

Stängd från sidan (med den öppna som referens):

```prompt-stangd
The last reference image is the suitcase to redraw, the other one is a STYLE reference only. Draw the SAME small teal child's suitcase, same colours (#2E8B7A), same wax crayon style and same white sticker border, seen exactly from the side, straight-on flat view, now CLOSED: the lid is down, so it is one compact rounded box, wider than tall, on the same two small round dark grey wheels, with one thin darker teal line all the way across where lid and box meet, the small rounded cream clasp in the middle of the front, and one small rounded teal handle on top. Very simple shapes for 2-year-olds, few details. No face, no text, no letters, no logo, no travel stickers. Centered with space around, pure solid white background, no shadow, no ground.
```

Öppen uppifrån, fyra fack:

```prompt-uppifran
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon and oil pastel with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE open child's suitcase seen exactly from straight ABOVE, bird's-eye top-down view, completely flat, no perspective, no visible sides: only the open bottom half, a wide landscape rounded rectangle, about one and a half times as wide as tall, with a thick bold teal (#2E8B7A) rim all around. The inside is a plain pale cream (#F6EBD0) fabric floor, divided into FOUR equal compartments, two by two, by one straight vertical and one straight horizontal teal strap that cross in the middle. One small rounded teal handle sticks out at the middle of the top edge. The suitcase is completely EMPTY: nothing in the compartments, no pockets, no pattern. Very simple shapes for 2-year-olds. No lid, no wheels, no face, no text, no letters, no logo, no characters. Centered, fills most of the frame, pure solid white background, no shadow, no ground.
```
