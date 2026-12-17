# Gula segelbåten

En liten öppen leksakssegelbåt från sidan, vänd åt höger, i art direction v2: ett långt, djupt skrov i varmt gult (`#F5B82E`) med en ljusare kant upptill, en rak ljusbrun mast och ett stort rundat trekantssegel i varmt rött (`#EE4B3B`) som buktar lite i vinden. Platt kritfyllning, ingen kontur, tunn vit klistermärkeskant. Inget ansikte, ingen flagga, inga linor.

Gjord i Google Flow (Nano Banana 3, 0 krediter) 2026-12-16 för 089 Båten guppar, med [`orange-baten-v2`](orange-baten-v2.md) som förlaga för formen och stilen. Sanna valde tagning 2 av två (*"Tagning 2"*), med längre skrov och mer plats bakom masten. Båda tagningarna och jämförelsen ligger i `assets/rekvisita/segelbat-gul/original/`.

**Delarna** (`assets/rekvisita/segelbat-gul/cut/`, 2048 × 2048, samma läge som hela bilden): `segelbat-gul-hel.png` (urklippet med `verktyg/klistra.py`), och `verktyg/dela_segelbat.py` delar den i `segelbat-gul-skrov.png`, `segelbat-gul-mast.png` och `segelbat-gul-segel.png`. Varje del är bildens egna pixlar med en egen vit kant på 16 px, lika tjock som bildens. Masten är förlängd 120 px nedåt bakom skrovet (lång rot), så att den kan flyttas. Seglet sitter mot mastens högra sida (x 955) och kan bukta ut i x från den kanten.

**Pandan i båten** (provbild `avsnitt/089-baten-guppar/provbild/pandan-i-baten.jpg`): masten och seglet flyttas ca 200 px framåt (åt höger), och pandan sitter bakom skrovet akter om masten, så högt att armarna är ovanför relingen. Ordningen bakifrån: segel, mast, pandan, skrov. Sanna valde den större pandan (2026-12-16, *"den större"*): 900 px hög i båtens 2048-ruta, mitt i x 600, toppen i y 672 (armarna strax ovanför relingen), masten och seglet 250 px framåt. Relingens överkant ligger ca y 1204 vid fören och y 1260 akterut, och skrovets botten ligger vid y 1771.

Används i: 089 Båten guppar.

```prompt
Image 1 is the DESIGN and STYLE reference: copy its drawing technique exactly (soft premium toddler picture-book look, flat even wax-crayon fill with fine paper grain and soft crayon strokes, only a faint slightly darker crayon edge, no dark outline, no 3D shading, a clean thin even white sticker border around the whole silhouette) and its chunky open-boat shape. Draw ONE cute, chunky little open toy SAILBOAT seen exactly from the side, facing right, completely flat, no perspective. A round, soft, deep hull in warm sunny yellow (#F5B82E) with a gently curved bottom and a slightly raised rounded bow on the right, a thin lighter yellow rim (#FAD77A) along the top edge, and an open top with room for a small character to sit inside, behind the middle. One straight light brown wooden mast standing up from the middle of the hull, about twice as tall as the hull. One big rounded triangular sail in one plain warm red (#EE4B3B) attached along the right side of the mast, its bottom edge a little above the hull, gently curved as if catching a soft breeze. No second sail, no boom, no ropes, no flag, no stripes, no windows, no motor, no face, no rider, no water, no text. Friendly, round, simple shapes a toddler recognises at once. Centered with space around, the whole boat including the mast fits in the frame, plain pure solid white background, no shadow, no ground.
```

Referens: `assets/rekvisita/orange-baten-v2/cut/orange-baten-v2.png`.
