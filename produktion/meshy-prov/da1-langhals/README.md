# DA-1 långhalsen i 3D (Meshy, 2026-12-20)

Gästen i avsnitt 2 och 6 (`format/kritans-dinoaventyr.md`), gjord efter `format/3d-dinor.md` som triceratopsen: en ansiktslös leksaksbild i Flow → Meshy → ommeshad → riggad som fyrbent. Havsgrön som 099:s långhals (`karaktarer/mamma-langhals.md`, #7CC7BC, några mörkare prickar, ljus mintgrön buk). Sanna 19/12: färgen som 099, och det går bra att den ser ut som henne. Frambenen är längre än bakbenen.

- `langhals-referens.jpg`: Flow-bilden, Nano Banana 2.1, 0 krediter, `assets/karaktarer/mamma-langhals/original/langhalsen-dalen.png` som referens. Sanna valde tagning 4 av 4 (`original/jamforelse.jpg`, `original/scene-01-v*.jpeg`): tydligast glipor mellan benen och längst framben.
- `langhals.glb`: Meshy 7.5 (`latest`) + Meshy 7-textur, task `01a29090-9605-70a4-9117-41a496eb51a0`, ommeshad till ca 60 000 trianglar (task `01a29091-533a-75e1-8a26-a80856213557`). Det är den ommeshade som ligger här.
- Riggkollen sa ja direkt (task `01a29092-2e32-72af-92ab-1e38617419bd`, quadruped, inga anmärkningar).
- `langhals-rigg.glb`: Meshys fyrbenta rigg, task `01a29092-5619-7432-a505-5d63cc0af5f0`. **Fjärde namnsättningen, bara 18 ben:** framben `frontUpr.L/R` och bakben `rearLwr.L/R` går direkt till tån (`frontToe`, `rearToe`), **inga knän**. Lederna sitter redan ovanför benen (x ±0,19). Svansen `tail1`, `tail4`, `tail_03`. **Halsen har bara ett ben** (`neck1`, från halsroten upp till `neck2` vid huvudet).
- `langhals3-rigg.glb`: lagade benvikter, `python3 verktyg/meshy-fixa-rigg.py langhals-rigg.glb langhals3-rigg.glb`. Ny gren i det delade skriptet för benen utan knä (lederna står kvar, vikterna begränsas till benet).
- `langhals4-rigg.glb`: **halsen delad i fyra ben**, `python3 hals-ben.py langhals3-rigg.glb langhals4-rigg.glb 0.35`. Två nya ben, `neck1b` och `neck1c`, på 1/3 och 2/3 av vägen från `neck1` till `neck2`. All halsvikt (`neck1` + `neck2`) delas om mjukt över de fyra benen med gaussiska klockor kring lederna (sigma 0,35). Första versionen (linjära övergångar, bara `neck1`:s vikt) gav ett hack högst upp på halsen när den sänktes (Sanna 20/12: *"fix the crease"*). Det här är riggen provet använder (`?rigg`).
- `index.html`: three.js-provet, kopierat från triceratopsens, med mörkgrön kontur `#2f6e66`.
  - `halsBoj(v)`: böjen delas på halsbenen 0,6 / 0,22 / 0,1 / 0,08 (mest vid roten, annars rullar halsen ihop sig till en krok), och `neck1b`, `neck1c` och `neck2` vrids tillbaka 0,25 / 0,3 / 0,2 av böjen (`?mot`) så att huvudet bara lutar lite nedåt. All motvridning på `neck2` (0,8 rad i en led) vek huden högst upp på halsen även med mjuka vikter. v > 0 sänker halsen framåt och nedåt i en mjuk S-form, v < 0 lyfter den rakt upp. `?halsprov=v` visar en stillbild.
  - `?hund` spelar gången: Cow-Walk (`cow-walk.json`), 1,6 s per cykel, kroppen 0,2/s (de stående tårna trycker bakåt 0,19–0,22/s, mätt med `?hund&fotkoll&fart=0`). Halsen gungar lite i gången. Framme sänker hon halsen (`?sank`, 1,4), lyfter den högt (`?hog`, 0,55) och nickar en gång. `?titt` vrider också huvudet mot kameran, men då sticker bortre ögat ut över huvudets kant, så den är av.
- **2D-ansiktet** (Sanna 20/12: *"good"*, sedan *"polish eye placement"* och *"polish mouth"*): `?rigg&ogonstorlek=0.7&ogon=[[0.2688,0.5667]]&mun=[[1243,282],[1250,287],[1258,289],[1266,287],[1272,283]]&muntjock=1.25&kinder=[[1222,273,1.0]]&nos=[[1278,244,1.3]]&munfarg=2f5f58`. Ögat sitter en bit bakåt och högt på huvudets sida (längst fram låg det på kanten i profil). Munnen är ett litet jämnt U-leende, lite tjockare (`?muntjock=1.25`, Sanna 20/12: *"review mouth"*), en bit bakom nosspetsen, så att det syns både i trekvart och som en liten båge i profil; provet ritar bara den närmre sidan (`?munhel` ritar hela munnen, som blev en mörk knut runt den smala nosspetsen). Kinden sitter mellan ögat och munnen utan att röra ögat (annars färgas ögats underkant rött). I profil syns bara det närmre ögat. `stills/ansikte.jpg`: profil till vänster, trekvart till höger.
- `ansikte.json`: ansiktspunkterna för fframes (`?export` + frågan ovan): två ögon på `head`-benet, två kinder på `neck2` (huden där följer `neck2` mest efter de nya vikterna), 25 munpunkter (hela munnen, båda sidor, den godkända munnen från 20/12) och `muntjock` 1,25 (linjens tjocklek), `skala` 1,516.
- `langhals-cow-walk.glb`: Meshys Cow-Walk (action 1063, 3 krediter) på Meshy-riggen, task `01a2909c-5b70-75bd-bfec-d09fa0157e3d`, 1,25 s per varv. `python3 bake-gang.py langhals-cow-walk.glb cow-walk.json` (triceratopsens skript med långhalsens benrötter).
- Film: `da1-langhals-gang-snabb.mp4` (`--snabb`, 16 s, inte i git): `bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/meshy-prov/da1-langhals --snabb --ut produktion/meshy-prov/da1-langhals/da1-langhals-gang-snabb.mp4 --fraga 'rigg&hund&' + ansiktet ovan`.
- `stills/` (inte i git): `node produktion/three-rum/render.mjs produktion/meshy-prov/da1-langhals 0 1 --fraga '<frågan>'`.

Kvar:
- Bortre ögat när huvudet vrids mot kameran (`?titt`).
- Gången är lång (9 s fram till stoppet, 0,2/s); i avsnitten syns hon ändå bara fot först och sedan halsen upp, så storleken mot dinon och utsnittet bestäms i scenen.
- Konturens färg och tjocklek mot lerstranden.

Krediter: 30 (modell) + 5 (ommesh) + 1 (koll) + 5 (rigg) + 3 (Cow-Walk) = 44.

## Gången putsad (Sanna 20/12: *"polish the walk"*, *"face looks turned away from viewer"*)
- Benen har inga knän, så kons fotvinklar (tåbenen) böjde benen som spagetti och låren svingade fötterna högt bakåt. Nu dämpas låren till 0,6 (`?hoft`) och tåbenen till 0,3 (`?ta`): pelarben som svingar lugnt med låga steg.
- Farten är 0,15 m/s (de stående tårna trycker bakåt 0,13–0,21 m/s, `?fotkoll`), och hon går 1,2 m (`?stracka`), framme efter ca 8 s.
- Huvudet är vänt 0,3 rad mot kameran hela tiden (`?vrid`), så att ansiktet inte tittar bort från tittaren.

## Näsborrar och rena ansiktslinjer (Sanna 20/12, alla fem DA-1-figurer: *"all should have nose and clean face lines"*)
- Två små näsborrar högt fram på nosen (`?nos=[[1278,244,1.3]]`), i munnens färg (`#2f5f58`). De sitter på nosens framsida, så de syns i trekvart och när huvudet är vänt mot kameran i gången, men inte i ren profil (då ligger de på kanten; längre ut på sidan blev de en avklippt flisa i konturen).
- Munnen har runda ändar (små klot i mungiporna); röret slutade förut rakt avskuret. I profil och med sänkt hals blir den ett litet rent leende.
- `ansikte.json` exporterad igen: två ögon, två kinder, två näsborrar (`nos`), 25 munpunkter och `muntjock` 1,25. `stills/ansikte.jpg`: profil, trekvart och gången.

## Mjuk skugga under ögonen (Sanna 20/12, samma för alla DA-1-figurer; sedan *"make shadows more tonal and avoid them being clipped"*)
- En kraftigt suddig oval under varje öga: 1,3 × ögats bredd, 0,5 × dess höjd, mitten 0,7 × ögats höjd under ögats mitt.
- Tonal: huden i skugga, inte munnens färg. Huden vid ögat mäts till `#7dbbb4` (vy 1); skuggan är samma ton med ca 20 % lägre ljushet och lite mer mättnad, `#51a99e` (`?skuggfarg`), opacitet 0,45 (`?ogonskugga`, 0 stänger av).
- Aldrig avklippt: den dras fram i djup (polygonOffset) så att den runda huden inte skär in i den, ritas efter huvudet, och ritas bara där kroppen syns (stencil: kroppen skriver 1, skuggan ritas bara på 1), så den rinner aldrig ut över konturen. Kontrollerad i trekvart, profil, sänkt hals och gång.
- Den är hud: den ligger i ögats grupp men utanför `blinka()`, så den stannar när ögat blinkar eller blir en glad båge, och den döljs med ögat när huvudet vänds bort. Ögat ligger alltid ovanpå.
- `ansikte.json` har värdena under `ogonskugga` (bredd, höjd, ner, opacitet, färg), i ögats mått.

## Mindre ögon (Sanna 20/12: *"smaller eyes"*)
- `ogonstorlek` 0,8 → 0,7. Skuggan följer med, eftersom den mäts i ögats storlek. `stills/ansikte.jpg`: trekvart, profil, sänkt hals och gång.
