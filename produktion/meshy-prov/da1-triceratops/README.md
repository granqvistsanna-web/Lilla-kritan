# DA-1 triceratopsen i 3D (Meshy, 2026-12-19)

Gästen i 101 Var är mamma, gjord efter `format/3d-dinor.md` som den rosa dinon och mamman: en ansiktslös leksaksbild i Flow → Meshy → ommeshad → riggad som fyrbent. Himmelsblå som 2D-figuren (`karaktarer/triceratopsen.md`). Ansiktet ritas i 2D ovanpå (inte gjort än).

- `triceratops-referens.jpg`: Flow-bilden, Nano Banana 2.1, 0 krediter, `assets/karaktarer/triceratopsen/cut/triceratops-hel.png` som referens. Sanna valde tagning 3 av 4 (`original/jamforelse.jpg`, `original/scene-01-v*.jpeg`).
- `triceratops.glb`: rå modell, Meshy 7.5 (`latest`) + Meshy 7-textur. Task `01a29056-0362-7255-831a-e9523076ef0c`.
- Ommeshad till ca 60 000 trianglar: task `01a29056-9d37-72e5-9f06-cd2becdc9a64`.
- **Riggkollen sa nej** (task `01a29057-9ef0-70ca-bc9c-27f7cfa1b1fd`, `limbs_not_separated`: de korta benen rör den runda magen). En ny Flow-omgång med längre ben (`original/omgang2-v*.jpeg`, `jamforelse-2.jpg`) och en modell av tagning 4 (task `01a2905d-803d-7705-bfd8-7fb6a8c4b94e`) kasserades: Sanna, *"legs are way too long"*. Sanna riggade sedan på Meshys webb, och riggen via API:t gick också igenom trots kollen.
- `triceratops-rigg.glb`: riggad som fyrbent, task `01a2905f-25ee-75b7-8049-64a1bd58a684`.
- `triceratops3-rigg.glb`: lagad benrigg, `python3 verktyg/meshy-fixa-rigg.py …/triceratops-rigg.glb …/triceratops3-rigg.glb`. **Tredje namnsättningen:** framben `frontUpr.L` och `clavicle.R`, inga övre bakben (`rearLwr.L/R` sitter direkt under `hips`), knän `frontLwr`/`rearHorselink`. Lederna sitter redan ovanför benen (x ±0,21, mittlinje x 0,007), så skriptet låter dem stå kvar på sin höjd (andel 1,0) och begränsar bara vikterna. Huvudet har egna ben för hornen (`head_01`–`head_04`) och kragen (`ear.L/R`).
- `index.html`: three.js-provet, kopierat från mammans, med mörkblå kontur `#2c5a86`. `?rigg` visar `triceratops3-rigg.glb`. `?benprov` känner igen triceratopsens bennamn.
- `stills/` (inte i git): `rigg-vila.jpg`, `benprov.jpg` (lagad rigg), `benprov-meshyrigg.jpg`, `narbild.jpg`. Benen svingas och magen står still i båda riggarna.

Kvar: 2D-ansiktet (ögon, kinder, mun i texturens bildpunkter), konturens färg och tjocklek mot ängen, gången (Meshys Dog-Walk eller den egna IK-gången), storleken mot dinon (1,35 gånger dinons höjd).

Krediter: 30 (modell) + 5 (ommesh) + 1 (koll) + 5 (rigg) = 41, plus 30 för den kasserade modellen med långa ben = 71.
