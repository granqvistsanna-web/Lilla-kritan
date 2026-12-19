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

- **2D-ansiktet** (godkänt av Sanna 19/12): `?rigg&ogonstorlek=1.15&ogon=[[0.2656,0.095]]&mun=[[1290,666],[1310,669],[1328,665]]&kinder=[[1180,600,1.35]]&munfarg=243a5a`. Ögonen nära noshornet men lite isär (Sanna 19/12: *"eyes look a bit close together"*; längre isär hamnar bortre ögat på huvudets kant i trekvart), liten mun (Sanna: *"make mouth small"*), en rosa kind, leende under noshornet i mörkblått (`?munfarg`, ny i provet; mamman har lila `4a2660`). Inga näsborrar, som 2D-figuren. `stills/ansikte.jpg`: trekvart till vänster, profil till höger. **I ren profil syns varken ögon eller mun** (de sitter fram på ansiktet), och kragen är en tunn skiva från sidan. Visa henne i trekvart eller vrid huvudet mot kameran, som dinon.

- `triceratops-dog-walk.glb`: Meshys Dog-Walk (action 1107, 3 krediter) på hennes Meshy-rigg, task `01a29076-60f3-75b1-9f01-526d468884a1`. 0,67 s per varv, på stället.
- **Gången är hundgången, bakad som mammans** (19/12): `python3 bake-gang.py` (mammans skript med triceratopsens benrötter `frontUpr.L`, `clavicle.R`, `rearLwr.L/R`) gör `dog-walk.json`. `?hund` spelar den på `triceratops3-rigg.glb`, 1,3 s per cykel. Ny här: `?hoft` skalar lårens sving (som mammans 0,7). Prov: `?rigg&hund&hoft=0.7&fart=0.22&` + ansiktet ovan → `da1-triceratops-gang-snabb-hoft07.mp4` (`--snabb`, inte i git). Vid full sving (`hoft=1`, `fart=0.37`) lyfts bakfötterna 22–24 cm och sparkar bakåt; vid 0,7 ca 10 cm. Tårna trycker bakåt olika fort (0,05–0,24/s vid 0,7), så fart 0,22 följer bakfötterna och framfötterna glider lite. På de korta benen ser hundgången travig ut, fötterna är i luften det mesta av cykeln. Hon stannar, vänder ansiktet mot kameran och nickar; båda ögonen och munnen syns då.

Kvar: `?export` till `ansikte.json` för fframes, konturens färg och tjocklek mot ängen, storleken mot dinon (1,35 gånger dinons höjd).

Krediter: 30 (modell) + 5 (ommesh) + 1 (koll) + 5 (rigg) = 41, plus 30 för den kasserade modellen med långa ben = 71, plus 3 för Dog-Walk = 74.
