# Stenarna (dino)

Två släta grå stenar från sidan i en platt varmgrå (`#A39E96`) med svagt kritkorn och vit klistermärkeskant: en liten rund (`sten-liten`) och en stor, bred med rundad, nästan platt topp (`sten-stor`, ca 2,5 gånger så bred).

**I 101 Var är mamma?:** kritans teckning 2 (rad 27–32). Kritan ritar först den lilla stenen, dinon kliver upp och ser fortfarande inget över ormbunkarna. Sedan ritar kritan den stora, och från den syns mammas kam.

**Urklippen:** `cut/sten-liten.png` (320 × 283) och `cut/sten-stor.png` (827 × 470), klippta ur samma ark med `egen_kant.py --ark`, kanten tunnad till 6 px (`tunn_kant.py 6`, ritad kant var 19 px). Lika skala i båda, så de kan stå i samma scen utan att kanterna skiljer. Konturer för kritan: `cut/sten-liten-kontur.json`, `cut/sten-stor-kontur.json` (`kontur.py --krymp 6`). Den ritade kanten är kvar i `original/*-klipp.png`.

**Obs:** stenarna har en svag ljusare fläck uppe till vänster, alltså lite skuggning. Det syns knappt i scenstorlek.

Bild: Sannas egen, Google Flow 2026-12-18 (1376 × 768), lagd i Hämtade filer och vald av Sanna. Prompten nedan är den Claude föreslog i [`101 bildlista`](../avsnitt/101-var-ar-mamma/bildlista.md); Sanna kan ha ändrat den i Flow.

```prompt
Image 1 is a STYLE reference only: copy its drawing technique (flat, even wax-crayon fill with fine, subtle paper grain, clean white sticker border), not its subject. Draw TWO simple stones side by side with a wide gap between them, for a toddler picture book, seen from the side, completely flat: on the left a small round pebble, on the right a big wide boulder with a gently rounded flat top, about three times as wide as the pebble. Both in one flat warm grey (#A39E96) with only a soft, subtle crayon grain. Very simple big rounded shapes, no cracks, no spots, no moss, no inner lines, no shading, no highlights, no gradients, no 3D. A clean, even white sticker border around the outer edge of each stone only. Pure solid white background, no ground, no shadow, no text.
```
