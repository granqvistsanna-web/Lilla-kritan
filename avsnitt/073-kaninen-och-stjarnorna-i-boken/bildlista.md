# Bildlista – Avsnitt 073 Kaninen och stjärnorna i boken (grind 2)

Bara det som är nytt. Allt annat finns, se *Uppslaget – korten* i [`manus.md`](manus.md).

| # | Vad | Hur | Hamnar i | Status |
|---|---|---|---|---|
| 1 | **Månen** (kritans teckning 1, pärmens siluett) | Flow, ark A, 4 tagningar i `grind2/original/scene-03-v1…4.jpeg`, sida vid sida i `grind2/manen-jamforelse.jpg`. Förslag: tagning 4 (mest kritkorn, som bokens sol) | `assets/rekvisita/manen/`, [`rekvisita/manen.md`](../../rekvisita/manen.md) | ✅ tagning 4 (Sanna 2026-12-04), urklipp och kontur klara |
| 2 | Stjärnan (teckning 2) | finns: `assets/rekvisita/stjarna-gul` med kontur | – | ✅ |
| 3 | Täcket (teckning 3) | finns: `assets/rekvisita/tacket/cut/tacket.png`, konturen görs med `verktyg/kontur.py` | `assets/rekvisita/tacket/cut/tacket-kontur.json` | ✅ konturen gjord 2026-12-04 |
| 5 | **Kaninen under täcket** (rad 29c–38) | Flow 2026-12-04, förlagor `kanel-sover.png` och `tacket.png`, 4 tagningar i `grind2/original/kanin-tacke-v1…4.jpeg`, sida vid sida i `grind2/kanin-tacke-jamforelse.jpg`. Urklippt på färgen med ny vit kant 11 px (0,8 %) | `assets/karaktarer/kaninen-kanel/tacke/kanin-tacke.png` | ✅ tagning 1 (Sanna 2026-12-04), ögonen i kod när den är vaken |
| 6 | **Kaninen liggande, utan täcket** (rad 29) | Flow-edit 2026-12-04 av täcke-tagning 1 (täcket borttaget, samma läge), 4 tagningar i `grind2/original/kanin-ligger-v1…4.jpeg`, sida vid sida i `grind2/kanin-ligger-jamforelse.jpg`. Klippt i samma ruta som `kanin-tacke.png` (huvudet ligger på samma pixel) | `assets/karaktarer/kaninen-kanel/tacke/kanin-ligger.png` | tagning 3 (Sanna 2026-12-04 *"match bunny laying down before and after cover, same position"*), väntar på ja i 6a. Vakna ögon i kod: `kanin-ligger-vaken.png`, `kanin-tacke-vaken.png` (`tacke/ogon_vaken.py`) |
| 7 | **Fågelboet** (kritans teckning 4, rad 28c–28d, Sanna 2026-12-05 *"kritan kan kanske måla ett litet bo av kvistar"*) | Flow 2026-12-05 (Nano Banana, 0 krediter), samma stilförlagor som månen, 4 tagningar i `grind2/original/fagelbo-v1…4.jpeg`, sida vid sida i `grind2/fagelbo-jamforelse.jpg`. Förslag: tagning 1 (vit kant och tydliga kvistar; 2 och 3 saknar kanten) | `assets/rekvisita/fagelbo/` | väntar på Sannas val |
| 4 | Kvällshimlen, månskenet, stjärnfallet, spåren | kod | scenen | ⏳ |

Stilförlagor (bild 1 och 2): `produktion/three-rum/popupbok/bilder/sol-bok.png` (bokens sol, samma familj) och `assets/rekvisita/stjarna-gul/cut/stjarna-gul.png`. Månen får inget ansikte i bilden (solens ansikte görs i kod; månen får ett lugnt sovande ansikte i kod bara om Sanna vill).

### Ark A – månen (1:1)

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain, soft toddler picture-book look, no dark outline, thick clean even white sticker border), not their subjects. Draw ONE big friendly full moon: a perfect round disc in warm soft butter yellow (#F6D976), slightly lighter towards the upper left, with two or three soft round craters in a slightly deeper warm yellow (#E8C35A), one larger and one or two small, simple and clearly separate. No face, no eyes, no stars, no clouds, no glow, no rays, no shading, no 3D, no outline. Centered with space around, plain pure solid white background, no shadow, no text.
```
