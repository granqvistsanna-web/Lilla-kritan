# Tunneln

En liten vägtunnel genom en låg, rund gräskulle, sedd rakt från sidan: friskt gräsgrön kulle (`#6CBF4B`) med ljusare kritstreck och två små grästuvor på toppen, helt rak botten, ca 2,5 gånger så bred som hög. Nere i vänstra och högra änden ett runt valv i ljusgrå stenar, och inuti valven mörkt blågrått (`#4A5568`), inte svart. Vit klistermärkeskant, ingen mörk kontur.

**Varför (Sanna 2026-12-17, "Gör tunneln"):** Tittut med fordonen, runda 3 *"I tunneln?"*: tippbilen kör in i ena valvet, flaket syns, och den kommer ut ur det andra. Gör det möjligt att komma ut "i andra änden", som recept v3 vill.

**Bilder (2026-12-17, Google Flow, Nano Banana 3, 1:1, 0 krediter, 2048 px):** två tagningar i `assets/rekvisita/tunnel/original/tunnel-1/2.jpeg`. Tagning 1 vald av Claude: vit kant och större valv. Tagning 2 hade mörk kontur och ingen kant. Byt om Sanna vill. Stilreferenser: `ladugard/cut/ladugard.png` och `snotuss/cut/snotuss.png`.

**Urklippet:** `cut/tunnel.png` (1871 × 752, `verktyg/egen_kant.py`, den ritade vita kanten behålls). Konturen `cut/tunnel-kontur.json` (`kontur.py --krymp 14`). Mått i urklippets pixlar:
- Botten (gräsets underkant) y 709. Hela urklippet med kant y 2–749.
- **Vänstra valvet:** x 268–561, y 409–710 (mörka ytan). **Högra valvet:** x 1317–1608, y 409–708. Valven är ca 300 px höga, alltså 40 % av urklippets höjd: lägg tunneln så stor att valvet är minst lika högt som tippbilen, annars ser den ut att inte få plats.
- I scenen: tippbilen ritas mellan en mörk platta i valvet (bakom) och kullen (framför), så att den syns i valvöppningen och försvinner in i kullen. Valvens mörka yta klipps ut ur kullen i kod (maska från de mätta rutorna ovan).

Används i: Tittut med fordonen (`produktion/youtube/tittut/bondgarden/fordon/`).

```prompt
Images 1 and 2 are STYLE references only: copy their flat wax-crayon and oil-pastel technique exactly (one even crayon fill with fine paper grain and soft scratchy crayon strokes, no 3D shading, only a faint slightly darker crayon edge, no dark outline) and their clean even white sticker border. Not their subjects. Draw ONE small friendly ROAD TUNNEL through a little grassy hill, seen exactly from the side, completely flat, no perspective, very simple for two-year-olds: a long, low, soft rounded green hill (fresh grass green #6CBF4B with a few lighter crayon strokes, a couple of tiny tufts on top), about three times as wide as it is tall, with a perfectly flat straight bottom edge. At the bottom of the LEFT end and the bottom of the RIGHT end there is one rounded tunnel arch each, framed by a simple arch of light grey rounded stones, and the inside of each arch is a soft dark blue-grey (#4A5568), not black. The two arches are the same size, each about half as tall as the hill, standing on the flat bottom edge. Nothing in the tunnel. Cheerful, premium toddler picture-book look. No road, no cars, no animals, no flowers, no sky, no ground, no text. Centered, the whole hill fits in the frame with space around, pure solid white background, no shadow.
```
