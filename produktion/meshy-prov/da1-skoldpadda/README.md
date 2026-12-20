# DA-1 sköldpaddan i 3D (Sigge, avsnitt 3 Över floden)

Görs efter `format/3d-dinor.md`. Steg 1, Flow (2026-12-20): Nano Banana 2.1, 0 krediter, ingen referensbild (det finns ingen teckning av sköldpaddan än), bara text. Karamellorange sköld med djupare plattor och gräddvit kant, smörgult huvud, hals, ben och svans, ansiktslös, benen isär med glipa under skölden.

- `original/scene-01-v1…v4.jpeg`, `original/jamforelse.jpg`: fyra tagningar. Alla ansikten tomma. Tydligast glipor mellan benen: 2 och 4.
- Sanna valde **tagning 4** (20/12) → `skoldpadda-referens.jpg`.
- `image_to_3d`: Meshy 7.5 (`latest`) + Meshy 7-textur, task `01a2932c-2e23-752b-a2b6-8b5a8fe93e8f`, 30 krediter. Miniatyr `skoldpadda-thumb.png`. 1,9 lång (som alla Meshy-modeller), 1,05 hög.
- Ommesh till ca 60 000 trianglar: task `01a2932c-e081-729f-88f6-374c2a0c0466`, 5 krediter.
- **Riggkollen sa ja** direkt: quadruped, animerbar, inga anmärkningar (task `01a2932d-d69e-7169-95d8-da8ff9c08ca1`, 1 kredit). Glipan under skölden räckte.
- Riggad som fyrbent: task `01a2932e-032d-74a2-9ba7-6d6cd69c2d3a`, 5 krediter. Totalt 41 krediter.
- `skoldpadda.glb` (ommeshad, 35 152 hörn) och `skoldpadda-rigg.glb` (Meshys rigg) nedladdade 20/12. Texturen har inga målade ögon eller munstreck.

## Riggen

- **Ny sorts skelett:** `purebind_armature` med `joint_01`–`joint_23` utan namn, inte Meshys vanliga 32 namngivna ben. Allt hänger under `joint_02` (kroppen). Framben fyra leder (nyckelben inne i skölden, överben, knä, fot), bakben tre (höft, knä, fot), inga tår, svans fyra, hals två plus huvud.
- **Bara `skoldpadda4-rigg.glb` ligger kvar** (Sanna 20/12: de gamla riggversionerna borttagna). `skoldpadda-rigg.glb` (Meshys rigg), `skoldpadda2-rigg.glb` och `skoldpadda3-rigg.glb` är mellansteg och finns i git-historiken: `git show daf208ad3:produktion/meshy-prov/da1-skoldpadda/skoldpadda-rigg.glb > skoldpadda-rigg.glb` hämtar tillbaka Meshys rigg om stegen nedan ska köras om.
- `skoldpadda2-rigg.glb`: `python3 byt-bennamn.py skoldpadda-rigg.glb skoldpadda2-rigg.glb` ger benen namnen verktygen känner: `hips`, `chest`, `neck_01`, `neck1`, `head`, `tail_01–04`, `clavicle.L/R` → `frontLwr` → `frontHorselink` → `frontToe`, `rearLeg.L/R_01` → `rearLwr` → `rearFoot`.
- `skoldpadda3-rigg.glb`: `python3 verktyg/meshy-fixa-rigg.py skoldpadda2-rigg.glb skoldpadda3-rigg.glb`, ny gren först i skriptet (känns igen på `purebind_armature`). Nyckelbenen flyttas ut över benen (x ±0,23 → ±0,29), bakhöfterna står kvar.
- `skoldpadda4-rigg.glb`: `python3 laga-skal.py skoldpadda3-rigg.glb skoldpadda4-rigg.glb`. Meshy gav skölden till nyckelbenen, höfterna, halsroten och svansroten. (1) Skölden hittas på texturens färg (orange och den gräddvita kanten), all rörlig vikt där går till `chest`, mjuk kant över sex grannvarv. (2) Magen som stegosaurusens `laga-mage.py`. (3) 315 hörn på höger bakben hade upp till 0,18 av höger nyckelben: frambenens vikt bakom mitten går till samma sidas bakbensrot och tvärtom. 17 727 av 35 152 hörn ändrade. **Det här är riggen provet använder** (`?rigg`).
- `index.html`: three.js-provet, kopierat från stegosaurusens, kontur mörkt karamell `#8a4a1c`. Ansiktet är inte gjort (sidan har kvar stegosaurusens ansiktsvärden; använd `?utanogon` tills vidare).
- `stills/rigg-jamforelse.jpg` (inte i git): vila, `?benprov=0.5` med Meshys rigg och med lagad rigg, profil och trekvart. Med lagad rigg står skölden och kanten stilla när benen svingas.
- **Hård huvudkula** (`laga-skal.py` steg 4): Meshy gav ansiktets hud 0,7–0,8 till `neck1`. Hela kulan (z > 0,64, mjukt från halsens smalaste ställe z 0,54) går till `head`, och `head`-leden flyttas från kulans framkant (z 0,80) till där halsen möter kulan (z 0,60). Ansiktet sitter på `head`, och huvudet vrids med `head` (`VRIDBEN`).

## 2D-ansiktet (förslag 20/12, väntar på Sanna)

`?rigg&ogonstorlek=0.9&ogon=[[0.398,0.315]]&ogontona=0.12,0.3&mun=[[1418,476],[1440,486],[1462,488]]&kinder=[[1335,440,1.1]]&nos=[[1486,425,1.3]]&munfarg=5a2e12`

- Ögonen på huvudkulans sidor, en bit bakom och ovanför nosen, så att ögat syns i profil och bortre ögat göms i trekvart. Storlek 0,9 som stegosaurusen.
- **Ögon, kinder och näsborrar tonas ut vid kanten** (`tonaVidKant()`, `?ogontona=0.12,0.3`: vinkeln mellan hudens normal och riktningen mot kameran). Huvudet är en rund kula, så när det vrids mot kameran stack bortre ögats platta skiva ut utanför konturen (och en flik av kinden). Ny i den här sidan.
- Ett litet leende i mörkbrunt `#5a2e12` lågt fram på nosen, två mörkbruna näsborrar högt på nosen, rosa kinder, ögonskugga i hudens gula, lite djupare (`rgba(214,160,64)`, 0,4).
- `stills/ansikte.jpg` (inte i git): profil, trekvart, `?anim` 0,5 s och 3 s (huvudet vridet mot kameran).
- `ansikte.json`: punkterna för fframes (`?export` + frågan ovan), allt på `head`, 25 munpunkter, `skala` 1,053, `vridben` `head`, `ogontona`.

## Kvar

Sannas ja till ansiktet, gången (Meshys Cat-Walk eller Dog-Walk, 3 krediter, eller IK-gången), storleken i scenen.
