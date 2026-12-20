# DA-1 långhalsen i 3D (Meshy, 2026-12-20)

Gästen i avsnitt 2 och 6 (`format/kritans-dinoaventyr.md`), gjord efter `format/3d-dinor.md` som triceratopsen: en ansiktslös leksaksbild i Flow → Meshy → ommeshad → riggad som fyrbent. Havsgrön som 099:s långhals (`karaktarer/mamma-langhals.md`, #7CC7BC, några mörkare prickar, ljus mintgrön buk). Sanna 19/12: färgen som 099, och det går bra att den ser ut som henne. Frambenen är längre än bakbenen.

- `langhals-referens.jpg`: Flow-bilden, Nano Banana 2.1, 0 krediter, `assets/karaktarer/mamma-langhals/original/langhalsen-dalen.png` som referens. Sanna valde tagning 4 av 4 (`original/jamforelse.jpg`, `original/scene-01-v*.jpeg`): tydligast glipor mellan benen och längst framben.
- `langhals.glb`: Meshy 7.5 (`latest`) + Meshy 7-textur, task `01a29090-9605-70a4-9117-41a496eb51a0`, ommeshad till ca 60 000 trianglar (task `01a29091-533a-75e1-8a26-a80856213557`). Det är den ommeshade som ligger här.
- Riggkollen sa ja direkt (task `01a29092-2e32-72af-92ab-1e38617419bd`, quadruped, inga anmärkningar).
- `langhals-rigg.glb`: Meshys fyrbenta rigg, task `01a29092-5619-7432-a505-5d63cc0af5f0`. **Fjärde namnsättningen, bara 18 ben:** framben `frontUpr.L/R` och bakben `rearLwr.L/R` går direkt till tån (`frontToe`, `rearToe`), **inga knän**. Lederna sitter redan ovanför benen (x ±0,19). Svansen `tail1`, `tail4`, `tail_03`. **Halsen har bara ett ben** (`neck1`, från halsroten upp till `neck2` vid huvudet).
- `langhals3-rigg.glb`: lagade benvikter, `python3 verktyg/meshy-fixa-rigg.py langhals-rigg.glb langhals3-rigg.glb`. Ny gren i det delade skriptet för benen utan knä (lederna står kvar, vikterna begränsas till benet).
- `langhals4-rigg.glb`: **halsen delad i fyra ben**, `python3 hals-ben.py langhals3-rigg.glb langhals4-rigg.glb`. Två nya ben, `neck1b` och `neck1c`, på 1/3 och 2/3 av vägen från `neck1` till `neck2`; `neck1`:s vikter fördelas längs halsen med linjära övergångar. Det här är riggen provet använder (`?rigg`).
- `index.html`: three.js-provet, kopierat från triceratopsens, med mörkgrön kontur `#2f6e66`.
  - `halsBoj(v)`: böjen delas på halsbenen 0,6 / 0,22 / 0,1 / 0,08 (mest vid roten, annars rullar halsen ihop sig till en krok), och `neck1c` och `neck2` vrids tillbaka (0,35 och 0,55 av böjen) så att ansiktet håller sig vågrätt. Motvridningen sitter inte på `head`: huden runt huvudet följer mest `neck2`. v > 0 sänker halsen framåt och nedåt, v < 0 lyfter den rakt upp. `?halsprov=v` visar en stillbild.
  - `?hund` spelar gången: Cow-Walk (`cow-walk.json`), 1,6 s per cykel, kroppen 0,2/s (de stående tårna trycker bakåt 0,19–0,22/s, mätt med `?hund&fotkoll&fart=0`). Halsen gungar lite i gången. Framme sänker hon halsen (`?sank`, 1,4), lyfter den högt (`?hog`, 0,55) och nickar en gång. `?titt` vrider också huvudet mot kameran, men då sticker bortre ögat ut över huvudets kant, så den är av.
- **2D-ansiktet** (Sanna 20/12: *"good"*, sedan *"polish eye placement"*): `?rigg&ogonstorlek=0.8&ogon=[[0.2688,0.5667]]&mun=[[1260,286],[1272,289],[1283,287]]&kinder=[[1224,266,1.2]]&munfarg=2f5f58`. Ögat satt först längst fram på huvudet och låg i profil på huvudets kant; nu sitter det en bit bakåt och högre på huvudets sida, fortfarande nära nosen, så att det har lite huvud runt sig både i profil och i trekvart. Kinden under ögat, ett litet leende i mörkgrönt. I profil syns bara det närmre ögat. `stills/ansikte.jpg`: profil till vänster, trekvart till höger.
- `ansikte.json`: ansiktspunkterna för fframes (`?export` + frågan ovan): två ögon och två kinder på `head`-benet, 25 munpunkter, `skala` 1,516.
- `langhals-cow-walk.glb`: Meshys Cow-Walk (action 1063, 3 krediter) på Meshy-riggen, task `01a2909c-5b70-75bd-bfec-d09fa0157e3d`, 1,25 s per varv. `python3 bake-gang.py langhals-cow-walk.glb cow-walk.json` (triceratopsens skript med långhalsens benrötter).
- Film: `da1-langhals-gang-snabb.mp4` (`--snabb`, 16 s, inte i git): `bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/meshy-prov/da1-langhals --snabb --ut produktion/meshy-prov/da1-langhals/da1-langhals-gang-snabb.mp4 --fraga 'rigg&hund&' + ansiktet ovan`.
- `stills/` (inte i git): `node produktion/three-rum/render.mjs produktion/meshy-prov/da1-langhals 0 1 --fraga '<frågan>'`.

Kvar:
- Ett litet veck syns fortfarande högst upp på halsen när den är som lägst.
- Bortre ögat när huvudet vrids mot kameran (`?titt`).
- Gången är lång (9 s fram till stoppet, 0,2/s); i avsnitten syns hon ändå bara fot först och sedan halsen upp, så storleken mot dinon och utsnittet bestäms i scenen.
- Konturens färg och tjocklek mot lerstranden.

Krediter: 30 (modell) + 5 (ommesh) + 1 (koll) + 5 (rigg) + 3 (Cow-Walk) = 44.
