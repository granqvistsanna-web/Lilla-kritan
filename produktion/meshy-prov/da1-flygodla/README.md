# DA-1 flygödlan i 3D (Meshy, 2026-12-19/20)

Gästen i avsnitt 7 *Uppför berget*, som visar vägen uppifrån (`format/kritans-dinoaventyr.md`). Gjord efter `format/3d-dinor.md` som triceratopsen: en ansiktslös leksaksbild i Flow → Meshy → ommeshad. **Meshy riggar inte flygödlor**, så riggen byggs i three.js. Ansiktet ritas i 2D ovanpå.

- `sanna-referens.jpg`: Sannas klistermärke (persikoorange, kam, lång näbb, gräddvit mage och vingar).
- `original/scene-01-v1…v4.jpeg`, `original/jamforelse.jpg`: Flow, Nano Banana 2.1, 0 krediter, Sannas bild som referens. Vingarna rakt ut som en T-pose, benen isär, framifrån i trekvart lite uppifrån. Sanna valde **tagning 3**.
- `flygodla-referens.png` (= `original/scene-01-v3-slat-lokal.png`): tagning 3 med munstrecket och näsborregropen bortmålade lokalt (OpenCV inpaint, bara innanför siluetten). Flow lade dit dem trots *"no mouth, no nostrils"* i prompten, på alla fyra tagningarna.
- `flygodla.glb`: Meshy 7.5 (`latest`) + Meshy 7-textur, task `01a29095-0375-7220-9305-b5118b511a91`, ommeshad till ca 60 000 trianglar, task `01a29096-1364-766c-88c6-fdfdc999745b` (filen är den ommeshade). Upprätt i filen: huvudet +y, magen +z, vingarna ±x, 1,9 m vingbredd, 1,17 m hög.
- **Riggkollen sa nej**, task `01a29097-0ba2-7684-b908-322307b7fee9`: `unsupported_body_type` (varken två- eller fyrbent). Inga fler krediter lades på rigg.
- `flygodla-tex.png`: Meshys textur med ett målat öga bortmålat (en grå ring på näbbens vänstra sida, trots den ansiktslösa bilden). `?meshytex` visar originalet.

## Riggen i koden (`index.html`)

Nio ben byggda i sidan, vikterna räknade ur var punkten sitter (mjuka övergångar, `vikter()`):
`kropp` (rot), `huvud` (halsen, y 0,06), `axelV/H` (|x| 0,22), `handV/H` (|x| 0,48, där klorna sitter), `benV/H`, `fotV/H` (fotleden vid y −0,53, tassen under kan vinklas), `svans`. Lederna står i `RIGG` och exporteras i `ansikte.json`.

- **Huvudet rätas** när modellen laddas: Meshy vred det ca 20° åt −x (som i Flow-bilden). Det vrids 0,36 rad runt halsen med huvudvikten (`?rak`), så näbben pekar rakt fram och ansiktet kan speglas.
- Vingarna slår runt kroppens längdaxel (y i modellen). Upp = mot ryggen (−z). Handen släpar efter axeln 0,8 rad.
- **Flyghållningen:** kroppen lutas 0,9 rad framåt (`?luta`), huvudet böjs tillbaka −0,6 (`?nick`), hela figuren vrids −0,6 (`?vrid`). Vald 20/12 bland fyra vinklar. Flygvyn (vy 1) ser henne **lite underifrån, som dinon ser henne**; ovanifrån skymmer det stora leksakshuvudet kroppen och vingarna syns från kanten.
- `?flyg`: 8 s loop. Två lugna vingslag (2 s per slag, `?slag`, utslag 0,42 `?amp`), glid 4–7 s med lite krängning och en titt nedåt mot den som går där nere, ett slag till. Kroppen gungar med slagen, benen och svansen följer efter, två blinkningar. Ingen line boil (som de andra 3D-dinorna).
- `?kam=x,y,z` sätter kameran fritt (felsökning).

## 2D-ansiktet (förslag, inte godkänt)

`?ogon=[[1000,395]]&mun=[[955,438],[970,460],[1000,477],[1045,489],[1090,497],[1130,503],[1150,507]]&kinder=[[955,448]]&nos=[[1100,462]]` (pixlar i vy 0, 1920×1080).
Ögat strax ovanför näbbroten som på klistermärket, en rosa kind, ett leende längs näbben i mörkbrunt (`?munfarg`, standard `5a2a1a`) som böjer uppåt mot kinden.

**Inget klipps** (Sanna 20/12: *"mouth dont show fully"*, *"eyes clipped too"*):
- Ögonen är dekaler projicerade på huvudets yta (`DecalGeometry`, ögat ritat i en canvas), inte platta skivor. En platt skiva på det runda huvudet sjönk in i huden i kanterna. Blinkningen byter canvas.
- Ett öga som vänder sig bort från kameran döljs (`?ogongrans`, 0,2), annars syns en flisa av det bortre ögat i huvudets kant i flygvyn.
- **Munnen är en dekal på huden**, som ögonen (Sanna 20/12: *"munnen försvinner fortfarande mot mitten"*): ett rör ovanpå huden tunnades ut i mitten där huden buktar mot kameran, mest i 960 px-förhandsvisningarna. Kurvan läggs på huden punkt för punkt, jämnas ut och ritas som ett streck i en canvas i dekalens plan, smalare mot ändarna med runda ändar. Hel i alla bildrutor var 0,5 s i båda filmerna.
- Munnen är **kortare** (Sanna 20/12: *"shorter mouth"*, framänden 1046 i stället för 1064) och ett tecknat streck: utjämnad (tre pass [1 2 1]), smalnar av mot ändarna och slutar runt, inte fyrkantigt avklippt.
- Munnen samplas i 41 punkter, och varje punkt läggs på huden med en stråle längs ytans normal och sedan 0,006 ut (`?munut`). Kurvan mellan kontrollpunkterna skar förut in under kinden, så munnen syntes i bitar.
- I fframes gäller samma sak: rita ansiktet i 2D ovanpå bilden (som dinon), inte som 3D-skivor. **Ett leende per sida** (näbben är för smal för en båge runt spetsen), så `ansikte.json` har `mun` (nära sidan) och `mun_speglad`. Ögonen är 0,62 av dinons storlek (`?ogonstorlek` skalar). Konturen är rostbrun `#9a4a2a` (`?konturfarg`), 0,009 tjock (`?tjock`).

- `ansikte.json`: `?export` med frågan ovan. Två ögon, två kinder, två näsborrar, ögonskuggan, 2 × 25 munpunkter i `huvud`-benets rum (punkterna efter att huvudet rätats), riggen (`rigg`, `foralder`, `rak`), `skala` 1,17 (modellens höjd).
- `stills/` (inte i git): `ansikte.jpg` (vy 0 och flygvyn), `ansikte-0.jpg`, `ansikte-flyg.jpg`.
- `da1-flygodla-flyg-snabb.mp4` (`--snabb`, inte i git): flygloopen.

## Munnen som i referensen (Sanna 20/12: *"review ref and mouth"*, *"place mouth more at tip of mouth"*)

I Sannas referens är munnen en lång linje längs näbben nästan ut till spetsen, som böjer upp i ett leende vid kinden under ögat, och näsborren sitter mitt på näbbens ovansida. Nu likadant (frågan ovan). Vald bland tre längder: hela vägen ut, lite kortare, bara till mitten. Uttrycken följer med: skrattet öppnar hela linjen, den förvånade runda munnen sitter mitt på den.

## Näsborrar och rena linjer (Sanna 20/12: *"all should have nose and clean face lines"*)

- **Näsborrar** (`?nos`): två små mörka ovaler på näbbens ovansida, i munnens färg, som stegosaurusens. I `ansikte.json` som `nos`.
- **Kinderna är dekaler** på huden, som ögonen, munnen och näsborrarna (förut platta skivor, som sjönk in i den runda kinden i kanten).
- **Munnen, kinderna och näsborrarna tonas bort** när de vänder sig från kameran (normal mot kameran 0,12–0,32), som ögonen. Annars syns den bortre munhalvan som en flisa i huvudets kant när hon vänder ansiktet mot kameran.

## Skugga under ögonen (alla DA-1-figurer, 20/12)

En mjuk, kraftigt suddig oval under varje öga: 1,3 × ögats bredd, 0,5 × höjden, mitten 0,7 × ögats höjd under ögats mitt.

- **Tonad** (Sanna: *"make shadows more tonal"*): hudens egen färg vid ögat, läst ur texturen (`#e28e6a`), samma kulör med 20 % lägre ljushet och 10 % mer mättnad (`#df602a`), opacitet 0,45 (`?skugga`). Inte munnens färg: den gav en grå, smutsig fläck.
- **Klipps aldrig** (Sanna: *"avoid them being clipped"*): egen dekal på huden (renderas efter huvudet, under ögat), rutan 3 × ögonrutan så hela suddet ryms. Skuggans material tonar ut den där huden vänder sig från kameran (normal mot kameran 0,08–0,4), så att den bleknar mot huvudets kontur i stället för att skäras av.
- Ligger kvar när ögat blinkar eller blir en båge, döljs med ögat när huvudet vänds bort. Kollat i vy 0, flygvyn, flygloopen, landad och uttrycken (mot kameran). `stills/ansikte.jpg`.
- I `ansikte.json` som `ogonskugga` (mått, opacitet, `hud`, `farg`).

## Uttryck (`?uttryck`, 9 s, Sanna 20/12: *"try animate expressions"*)

Hon står (markposen efter landningen, vänd lite mot kameran) och byter min lugnt: glad (0–1,6 s) → jätteglad med glada ögon, huvudet på sned (2,2 s) → skrattar med öppen mun och små skrattstötar (3,9 s) → förvånad med liten rund mun och lite större ögon (5,4 s) → glad igen (7,4 s). Blinkar vid 1,0 och 8,2 s.

- Munnen ritas om i sin canvas varje bildruta: `ritaMun(m, {le, oppen, o})`. `le` lyfter mungipan vid kinden, `oppen` öppnar munnen nedåt (mörk fyllning, rosa tunga), `o` krymper strecket till en liten rund mun.
- Ögonen: `blinka(d, b, glad, stor)`. Glada ögon är en båge uppåt, förvånade 12 % större.
- Tidslinjen är tabellen `UTTR` ([tid, le, öppen, o, glada ögon, stora ögon, nick, lutning]), mjuka övergångar mellan raderna.
- `da1-flygodla-uttryck-snabb.mp4` (`--snabb`, inte i git).

## Landningen (`?landa`, 7 s, Sanna 20/12)

Hon glider in snett uppifrån med ett lugnt vingslag (0–2,2 s), bromsar: kroppen reser sig från 0,9 till 0,22 rad, vingarna slår högt och framåt och benen sträcks fram (2,2–3,4 s), fötterna tar mark vid 3,4 s med en liten svikt, sedan fälls vingarna (3,6–5 s) och hon vänder sig 0,3 rad mot kameran, tittar och andas. Huvudet håller näbben vågrät medan kroppen reser sig. Marken är y 0: kroppens höjd när fötterna nuddar räknas ur de skinnade fotpunkterna i markposen (`MARK_Y`). En mjuk skugga växer och mörknar när hon kommer ned.

- **Fötterna står på marken** (Sanna 20/12: *"kan fötterna stå på marken"*): tassarna hängde med tårna nedåt som i flykten. Nu vinklas de fram inför landningen (`fotV/H` −1,1 rad, `?fot`) och står platta med tårna framåt; benen vrids tillbaka lika mycket som kroppen lutar, så de står raka under kroppen. Marken räknas ur tassarnas skinnade punkter. En tät skugga under varje tass när den står på marken, och den stora skuggan flyttas in under fötterna när hon landat.
- **Vikta vingar på marken:** `?vik=0.5,0.9,0.45,0.8` (slag, hand, fällning nedåt, handens fällning). Böjda i armbågen som en fågel som just landat; fällningen minskad från 0,6 till 0,45 så att vänster vingspets inte når marken bakom foten. Mer fällda vingar (0,9 nedåt) hängde som en mantel med spetsarna vid fötterna.
- Kameran står still, (0,5, 0,7, 5,2) mot (0,55, 0,7, −0,8). Hon är liten i bild i slutet; i ett avsnitt sätts utsnittet per scen.
- `da1-flygodla-landa-snabb.mp4` (`--snabb`, inte i git), `stills/landad.jpg`.

## Kvar

- Sannas godkännande av ansiktet och flygningen.
- **Gång på alla fyra på marken** (efter landningen) (serien: *"gick på alla fyra på marken"*). Vingarna är utsträckta i modellen; att vika dem i riggen ger stora veck. Enklast är en andra Meshy-modell med hopvikta vingar, stående på fyra (som `assets/karaktarer/flygodlan/original/hopvikt-flow-*.jpg`), riggad som fyrbent om riggkollen säger ja (36 krediter + 5 för rigg). Fråga Sanna först.
- fframes: riggen finns bara i `index.html`; fframes-craten behöver samma ben och vikter (eller en GLB med riggen bakad).

Krediter: 30 (modell) + 5 (ommesh) + 1 (riggkoll) = **36**. Flow 0.
