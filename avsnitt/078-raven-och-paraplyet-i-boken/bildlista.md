# Bildlista – Avsnitt 078 Räven och paraplyet i boken (grind 2)

Här står bara det som är nytt. Allt annat finns, se *Uppslaget – korten* i [`manus.md`](manus.md).

| # | Vad | Förslag | Status |
|---|---|---|---|
| 1 | **Kojan** (kritans teckning 2) | tagning 1 | ✅ vald 2026-12-13 |
| 2 | ~~Ekorren med svansen som paraply~~ | – | struken 2026-12-13 (*"too many animals"*), bilderna sparade |
| 3 | ~~Musen, `mus-bok`~~ | tagning 3 | vald 2026-12-13, samma dag ersatt av 5 |
| 4 | Regnbågen | kod | i animatiken |
| 5 | **Musen och igelkotten med rörliga delar** (`mus-fyra`, `igelkott-fyra`) | dockark 1 och 3 | ✅ godkänd 2026-12-13 (*"Ja, grind 6"*) |
| 6 | **Paraplyet**, smalare skaft (`paraply-bok.png`, [`grind5/paraply-jamforelse.jpg`](grind5/paraply-jamforelse.jpg)) | – | ✅ godkänd 2026-12-13 (*"Ja, grind 6"*) |

Alla tagningar: [`grind2/jamforelse.jpg`](grind2/jamforelse.jpg). Flow, 0 krediter.

**Musen var inte planerad som ny bild.** Den och ekorren skulle tas ur de äldre bilderna (`ekorre-orange`, `mus-gra`), men provet visade att de är ritade i en skrapigare stil än räven och 069:s igelkott.

## Proven

Gjorda innan ekorren ströks, så den syns i bilderna.

- **P1, paraplyet i tassen:** [`grind2/p1-paraplyet.jpg`](grind2/p1-paraplyet.jpg). Fungerar. Vänstra armen upp bakom kroppen (`armar: [92, 0]`), tassens spets på skaftet, öronen framför duken, svansspetsen utanför kanten. Att hålla armen rakt ut provades också: då skymde duken huvudet.
- **P2, alla i kojan:** [`grind2/p2-koja-1.jpg`](grind2/p2-koja-1.jpg) och [`grind2/p2-koja-3.jpg`](grind2/p2-koja-3.jpg). I koja 1 får räven, hela svansen och djuren plats. I koja 3 går svansen och ekorren över grenarna.

Proven görs om med `node avsnitt/078-raven-och-paraplyet-i-boken/grind2/p1.mjs` från repots rot.

## Efter valet

- [x] De valda klippen i `assets/rekvisita/{koja,mus-bok}/cut/`
- [x] Kojans kontur och sex detaljstreck: `assets/rekvisita/koja/cut/koja-kontur.json`, kontrollbild [`grind2/koja-kontur.jpg`](grind2/koja-kontur.jpg)
- [x] Benen som egna delar (`mus-fyra`, `igelkott-fyra`)
- [x] Pärmens siluett av paraplyet

## Prompterna

Den runda kojan, ekorren och musen står i `rekvisita/koja.md`, `ekorre-regn.md` och `mus-bok.md`. Den spetsiga kojan (tagning 3 och 4):

```prompt
Image 1 and image 2 are STYLE references only (a leaf pile and a tree from the same picture book): copy their drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain, soft toddler picture-book look, no dark outline, clean even white sticker border), not their shapes. Draw ONE cosy little DEN built from sticks in the forest for a toddler picture book, seen straight from the front: a wide, low triangular hut with a softly rounded top, made of chunky brown branches (#8A5A34) that lean together and cross at the top where the branch ends stick up a little, the two sloping sides covered with big simple overlapping autumn leaves in orange (#E8832A), red (#D9482B) and golden yellow (#F2B632). In the front is ONE very wide, tall, rounded opening that takes up about 65 percent of the width of the hut at the bottom. Inside the opening everything is one plain, flat, even warm brown colour (#7A4A2C), completely empty. The bottom is flat and straight. The hut is wider than it is tall, chunky and simple like a toy, with slightly uneven hand-drawn edges. It must be recognised at once as a small hut you can sit inside. No door, no window, no animal, no person, no ground, no grass, no text, no face, no shading, no 3D, no shine. Centered with space around, the hut fills about 80 percent of the frame width, plain pure solid white background, no shadow.
```
