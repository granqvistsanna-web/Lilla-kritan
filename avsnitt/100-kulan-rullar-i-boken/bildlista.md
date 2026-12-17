# 100 – bildlista (grind 2, föreslagen 2026-12-17)

Inget är nytt: bron tas från 099. Allt annat finns eller ritas i kod.

## Saker

| Sak | Fil | Status |
|---|---|---|
| **Bron** över bäcken | `bro-tra` (från 099) | finns |
| Rutschkanan | `rutschkana-gul` | finns |
| Gungbrädan | `gungbrada` (`cut/gungbrada-sving.png` plankan, `cut/gungbrada.png` triangeln) | finns, används i provet |
| Hinken | `hink-gul` | finns. Framkanten och bakkanten blir två kort i kod (samma bild, framkanten maskad under kanten), så att bollen hamnar i hinken |
| Ringklockan | `ringklocka` (`cut/ringklocka-utan-visare.png`, visarna i kod) | finns |
| Himlen, kullarna, solen, molnen, träden | `produktion/three-rum/popupbok/bilder/` | finns |
| Kulan, bollen, brickorna, bäcken, gräset, siffrorna 1–5 | kod (som provet) | kod |

Kritans två teckningar: **kulan** (en cirkel och ränderna, ur kulans form i kod) och **bron** (konturen ur bildens alfa med `verktyg/kontur.py` när bilden finns, och 2–4 detaljstreck för plankorna). Teckningen har samma form och delar som bilden (*teckningen-som-bilden*).

## Beslut (Sanna 2026-12-17)

*"Use 099's bridge"*: 100 använder träbron `assets/rekvisita/bro-tra/cut/bro-tra.png` (tagning 2) och dess kontur `bro-tra-kontur.json`. Ingen ny bild. Den raka plankan nedan görs inte. I animatiken mäts bågens ovansida ur urklippet som kulans väg (som gungbrädans planka i provet), och kulan rullar upp, över och ner. Räcket står framför kulan bara om det inte skymmer den; annars läggs kulan framför räcket men bakom plankans framkant.

<details><summary>Den kasserade plankan (prompt)</summary>

## Prompt (Flow, Nano Banana 3, 16:9 eller 1:1)

Stilreferenser: bild 1 `assets/rekvisita/ramp/cut/` (honungsfärgat trä, 008) och bild 2 `assets/rekvisita/gungbrada/cut/gungbrada-sving.png` (samma bana).

```prompt
Images 1 and 2 are the reference for STYLE only: copy their flat premium wax-crayon fill with fine paper grain and soft scratchy crayon strokes, even colour, soft slightly darker crayon edge, no dark outline, no 3D shading, and the clean even white sticker border. Draw ONE small simple wooden toy FOOTBRIDGE seen exactly from the side, completely flat, no perspective, that a two-year-old recognises at once: one long straight flat plank in warm honey-coloured wood (#D9A055) lying level, with a short gentle slope going down to the ground at each end like a tiny ramp, so a ball could roll up, across and down. Under the plank two short sturdy round wooden posts, one near each end. Three or four faint darker crayon lines across the plank show the boards. No railing, no water, no ground, no grass, no shadow, no face, no text. The whole bridge is about five times as wide as it is tall. Centered on a plain pure white background with lots of empty space around it.
```

Leverans: tagningarna i `assets/rekvisita/bro-tra/original/`, den valda urklippt i `cut/bro-tra.png` med egen vit kant (*vita-kanter*: 3 px + 1 % av höjden i bild). Sedan mäts plankans ovansida (kulans väg) ur urklippet, som gungbrädans plankan i provet. Rekvisitafilen `rekvisita/bro-tra.md` skrivs tillsammans med Sanna när bilden är vald.

</details>
