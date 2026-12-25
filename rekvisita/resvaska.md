# Resväskan

Älgens lilla resväska på hjul i teal `#2E8B7A` med ljust gräddgult foder `#F6EBD0`. Tre bilder av samma väska: **öppen från sidan** (locket uppfällt bakom lådan), **stängd från sidan** (den rullar bredvid älgen) och **öppen uppifrån** med fyra fack, 2 × 2, där sakerna landar. Väskan är alltid tom i bilderna; sakerna, siluetterna, orden och bokstavslappen läggs på i scenen.

Används i: *ABC väska* (Kritans ABC recept 4) (`format/abc-recept-4-packa-vaskan.md`, först B, `produktion/youtube/alfabet/packa-b/`). Färgen byts per bokstav i koden eller med en ny tagning.

**Bilder (2026-12-24, Google Flow, Nano Banana 2.1, 0 krediter, stilreferenser `assets/rekvisita/banan/banan-v2.png` och `assets/rekvisita/kola/cut/kola-karamell-v2.png`):** tagningarna ligger i `assets/rekvisita/resvaska/original/`. 

**Valt (Sanna 2026-12-24):** *Stängd låg 1* (`original/resvaska-stangd-lag-1-2k.jpeg`) och *Uppifrån 1* (`original/resvaska-uppifran-1-2k.jpeg`). Den första stängda väskan var för hög: *"closed bag should look more low"*, *"like suitcase bag"*. Den öppna väskan från sidan ritades först av Flow (öppen 1 och 2, öppen låg 1 och 2), men ingen av dem är lika bred som den låga stängda. Därför är den öppna väskan nu **samma bild i delar**: locket är utklippt ur den stängda väskan och vänds till sin insida i kod, så att väskan inte byter form när locket fälls upp.

**Ny öppen väska (Sanna 2026-12-25: *"Rebuild the suitcase"*):** lockets insida ur den stängda bilden var en slät gräddgul skiva och lästes inte som ett lock. Den öppna väskan är nu en egen Flow-bild, **sedd lite uppifrån så att man ser ner i fodret** (`original/resvaska-oppen-bred-1.jpeg`, 2752 × 1536, grå botten; `-bred-2` är reserven). Första försöket med bara en referens gav fyra nästan kvadratiska väskor (`resvaska-oppen-djup-1…4.jpeg`). Den breda kom med två referenser: filmens väska för formen och `resvaska-oppen-djup-3.jpeg` för insidan. `vaska_oppen()` i `produktion/youtube/alfabet/packa-b/fframes/bygg-media.py` klipper den i tre lager i den stängda väskans ruta, passade mot den stängda lådans bredd och underkant, på den stängda väskans hjul:

| Fil | Vad |
|---|---|
| `resvaska-oppen-lock.png` | locket med fodret, remmen och handtaget; fälls kring gångjärnet |
| `resvaska-oppen-lada.png` | hela lådan med öppningen, och hjulen |
| `resvaska-oppen-fram.png` | framväggen från öppningens framkant och ner |
| `resvaska-oppen.json` | lagrens plats (x, y, b, h i en 1000 bred bild), gångjärnet och öppningens framkant |

Lager bakifrån: `oppen-lock`, `oppen-lada`, saken som packas, `oppen-fram`. `resvaska-lock-in.png` och `resvaska-oppen.png` används inte längre i filmen.

**Andra färger (ABC väska, en färg per bokstav, 2026-12-25):** `uv run --with pillow --with numpy assets/rekvisita/resvaska/skript/farga.py <namn> <hex>` färgar om alla sju delarna (stängd, bas, lock-ut, uppifrån och den öppna väskans tre lager) och lägger dem i `cut/<namn>/`. Bara det tealfärgade byter färg; fodret, spännet, hjulen, den vita kanten och kritstrecken är kvar. Måtten i de två json-filerna gäller alla färger.

| Mapp | Färg | Film |
|---|---|---|
| `cut/` | teal `#2E8B7A` | B |
| `cut/gul/` | `#F2B632` | K (Sanna 2026-12-25) |
| `cut/havsbla/` | `#2F7FC1` | S (förslag) |
| `cut/rod/` | `#D6453D` | P (förslag) |
| `cut/lila/` | `#8A63C0` | T (förslag) |


```prompt-oppen-bred
Two reference images of the same teal child's suitcase standing OPEN, drawn in neat soft wax crayon and oil pastel with a clean white sticker border. Image 1 shows the exact SHAPE and PROPORTIONS to keep: a very WIDE and LOW suitcase seen from the side, the bottom box about four times as wide as it is tall, on two small dark grey wheels, with a wide lid flipped straight up behind it that is exactly as wide as the box. Image 2 shows HOW the open inside should be drawn: we look very slightly down into the box, so along the top of the box there is a long narrow opening where we see the pale cream lining inside, shaded a little darker towards the bottom, with a thick teal rim all the way around it; the lid stands up behind the opening with a pale cream lining, a thick teal rim, one simple slightly darker cream strap straight across the middle, and one small low rounded teal handle on its top edge.

Draw ONE suitcase that has the wide, low proportions of image 1 and the open inside of image 2. It must be much wider than image 2: the whole open suitcase is about 1.6 times as wide as it is tall, and the opening along the top of the box is a long flat band, about eight times as wide as it is tall. Keep the bold teal (#2E8B7A) and pale cream (#F6EBD0), the small cream clasp in the middle of the front wall, the two small wheels, the rounded soft corners, the soft crayon texture and the clean, even white sticker border. The suitcase stands perfectly straight and symmetrical, seen from straight in front, centred, filling most of the picture. It is completely EMPTY, nothing inside and nothing sticking out. Very simple shapes for 2-year-olds, few details. No face, no text, no letters, no logo, no travel stickers, no characters. Pure solid flat mid grey background (#808080), no shadow, no ground, no gradient.
```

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
