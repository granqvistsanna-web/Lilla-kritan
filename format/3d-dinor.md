# Recept: 3D-dinor (DA-1 och DA-2)

**Nytt Dinoland-avsnitt?** Börja i [dinoland.md](dinoland.md) (berättelse, repliker, arbetssätt, checklista). Här står tekniken.

Så görs en dino i 3D för Kritans dinoäventyr, som den rosa dinon (`produktion/meshy-prov/da1-dino/`) och mamman (`produktion/meshy-prov/da1-mamma/`). Kroppen är en Meshy-modell med toonljus och kritkontur. Ansiktet ritas i 2D ovanpå, så att det kan röra sig. Filmen byggs i fframes (Rust).

Gjorda hittills, var och en i en egen mapp i `produktion/meshy-prov/` med en `README.md` (task-id, fråga-strängen för ansiktet, krediter, det som är kvar): `da1-dino` (hjälten), `da1-mamma`, `da1-triceratops`, `da1-stegosaurus`, `da1-langhals`, `da1-flygodla`, `da1-syskon-gul`, `da1-syskon-bla`, `da1-skoldpadda` (19–20/12). Läs den figur som liknar den nya mest innan du börjar. Lärdomarna från de sex sista står i avsnitten nedan och i *Vanliga fel* sist.

Provfilmer: `da1-dino/da1-dino-gang.mp4` (gång, titt och nick, åtta uttryck) och `da1-dino/mat-i-tradet.mp4` (en hel liten berättelse, 34 s).

## 1. Referensbild i Flow

En ansiktslös leksak, Nano Banana 2.1, figurens teckning som referens. Kärnan i prompten:

```prompt
A smooth matte vinyl toy version of the [color] long-necked dinosaur in the reference image, clean side view turned slightly toward the camera (three-quarter side), standing on all four legs on a plain white background. Same shape and proportions as the reference. Four short sturdy legs clearly apart from each other with small gaps between them. The head is completely blank and smooth: no eyes, no mouth, no nostrils, no facial features at all. Flat colours, soft even studio light, no strong shadows, no props, no text, whole toy in frame.
```

- **Inget ansikte.** Meshy skulpterar ögon och mun som bulor som inte kan röra sig.
- **Trekvart, inte rak profil.** Då ser Meshy alla fyra benen och hur bred kroppen är.
- **Benen isär med glipor.** Annars kan riggen inte skilja dem åt. Men inte långa: triceratopsen med längre ben kasserades (Sanna 19/12: *"legs are way too long"*). Korta, tydligt åtskilda ben.
- Slät vinyl, inte tyg: texturen blir ren.
- **Figurens egen bild som enda referens.** Mammans leksaksbild som andra referens (för materialet) gjorde det blå syskonet för likt mamman i form och svans; tagningarna med bara figurens bild blev bäst. Beskriv materialet med ord i prompten i stället.
- **Fyra tagningar, Sanna väljer** i en jämförelsebild (`jamforelse.jpg`) innan några Meshy-krediter går åt. Hon väljer oftast den med tydligast glipor mellan benen.
- **Kolla ansiktet i tagningen.** Flow lägger ibland dit ett munstreck eller näsborrar trots *"no mouth, no nostrils"* (flygödlan, alla fyra tagningarna), och ett svagt leende fick två av stegosaurusens tagningar att väljas bort. Måla bort det lokalt innanför siluetten (OpenCV inpaint) före Meshy, annars skulpterar Meshy det.
- **Flygödlor och andra flygare:** vingarna rakt ut som en T-pose, benen isär, trekvart lite uppifrån.

## 2. Meshy (41 krediter, fråga före)

1. `image_to_3d`: geometri Meshy 7.5 (`latest`), textur Meshy 7. 30 krediter. Visa miniatyren för Sanna.
2. `remesh_model` till ca 60 000 trianglar. 5 krediter.
3. `check_rigging`, sedan `rig_model` som fyrbent (quadruped). 1 + 5 krediter.
4. Ladda ned GLB:n (fråga först). Skriv task-id:n i mappens `README.md`.

Meshys fyrbenta rigg har 32 ben utan vilorotationer. X-vridning nickar huvudet och svingar benen, Y vrider och dinon går mot +Z. three.js tar bort punkterna i bennamn (`frontLegR_01`), så slå upp båda stavningarna.

Det här har hänt på de sex senaste figurerna:

- **Kolla texturen också.** Meshy målade ett öga (en grå ring) på flygödlans näbb trots den ansiktslösa bilden. Måla bort det i texturen (`flygodla-tex.png`), som dinons `dino-tex-utan-ogon.jpg`.
- **Riggkollens nej är inte alltid ett nej.** `limbs_not_separated` fick triceratopsen och det blå syskonet, men `rig_model` via API:t riggade båda bra ändå (5 krediter). Prova riggen innan du gör om bilden. Benen isär i Flow-bilden gav ja direkt för stegosaurusen, långhalsen och det gula syskonet.
- **Skelett utan namn (sköldpaddan 20/12):** riggen kan komma som `purebind_armature` med `joint_01`–`joint_23`. Döp om benen först (`da1-skoldpadda/byt-bennamn.py`, lederna mätta ur positionerna), så fungerar `meshy-fixa-rigg.py` och provsidan. En hård sköld eller ett skal lagas på texturens färg (`da1-skoldpadda/laga-skal.py`).
- **Runt huvud, bortre ögat utanför konturen (sköldpaddan 20/12):** den platta ögonskivan sticker ut över kanten när huvudet vrids. `tonaVidKant()` i `da1-skoldpadda/index.html` tonar ögon, kinder och näsborrar efter vinkeln mot kameran (`?ogontona=0.12,0.3`).
- **`unsupported_body_type` (flygödlan):** Meshy riggar inte flygare. Lägg inga fler krediter på rigg; bygg riggen i three.js (se *Flygare* nedan).
- **Bennamnen är olika i varje modell.** Sex namnsättningar hittills (`clavicle`/`frontUpr`/`rearLeg`/`rearUpr`/`rearLwr` som benrot, med eller utan knä). Lista benen först. `verktyg/meshy-fixa-rigg.py` har en gren per namnsättning, och **ordningen spelar roll**: en tidigare gren kan ta ett ben mitt i kroppen (`clavicle.R`) som framben. Lägg den nya grenen före den som tar fel, och kolla mittlinjen (x) och var lederna sitter (andel 1,0 när de redan sitter ovanför benen).
- **Ben utan knän** (långhalsen, bara 18 ben): skriptet låter lederna stå och begränsar bara vikterna. I gången: dämpa låren (`hoft` 0,6) och tåbenen (`ta` 0,3), annars böjer sig benen som spagetti.
- **Halsen i ett enda ben** (långhalsen): `da1-langhals/hals-ben.py` delar den i fyra ben med mjuka vikter (gaussiska klockor kring lederna, sigma 0,35). Böj mest vid roten (0,6 / 0,22 / 0,1 / 0,08) och sprid huvudets motvridning över de tre översta benen (0,25 / 0,3 / 0,2). All motvridning i ett ben gav ett veck högst upp på halsen.
- **Magen gungar i gången** (stegosaurusen, Sanna: *"the belly moves a lot"*): Meshy gav magens undersida till underbenen. `da1-stegosaurus/laga-mage.py` flyttar vikten för hörn utanför benens pelare till ryggraden, mjukt över 5 cm.
- **Huvudets hud följer ofta ett halsben mer än `head`** (mamman `neck_05` 0,77, stegosaurusen och blå syskonet `neck2`, gula syskonet `neck1`). Mät vikten runt ögat. Sätt ansiktet på det benet och vrid och nicka med det (`vridben` i `ansikte.json`); vrids `head` glider ögonen in i huden.
- **Storleken:** Meshy gör alla modeller 1,9 långa. Mät höjden och sätt skalan per figur i scenen: gula syskonet 0,9 (Sanna 20/12, lite mindre än hjälten), blå syskonet 1,0 (samma höjd), mamman 2,57, triceratopsen ca 1,35 × hjältens höjd. `da1-syskon-gul/storlek/` ställer dem i rad.
- **Krediter:** 30 + 5 + 1 + 5 = 41 per figur, plus 3 per Meshy-gång som provas. Flow 0.

## 3. Ansiktspunkter i three.js

Kopiera `da1-dino/index.html`. Placera ögon, kinder, mun och näsborrar i texturens bildpunkter (`?ogon=…&mun=…&kinder=…&nos=…&prickar=…`). Kör med `?export` så skrivs punkterna i benens eget rum till `ansikte.json` (fråga-strängen står i dinons commit-historik).

- **Ögonens plats följer figurens referens.** Hjälten har ögonen fram nära nosen och nära varandra (Sannas referens 19/12). Gästerna och syskonen fick dem flyttade ut på huvudets sidor, en bit bakåt och högt (stegosaurusen, långhalsen, syskonen, Sanna 20/12: *"eyes should sit more like this, side of head"*), så att ögat syns i profil. Längst fram hamnar ögat på kanten i profil.
- **Börja med små ögon och liten mun.** *"Smaller eyes"* och *"smaller mouth"* var den vanligaste feedbacken. Ögonstorlek mot hjälten: mamman 0,75 (i fframes 0,75 av ansikte.json-storleken, `ogon_storlek` i `mat-i-tradet/mamma-ansikte.json`, sedan 20/12: *"moms eye look too large"*), blå syskonet 0,8, gula 0,85 (en bebis), stegosaurusen 0,9, långhalsen 0,7, flygödlan 0,62.
- **Alla har näsborrar** (Sanna 20/12: *"all should have nose and clean face lines"*): två små ovaler i munnens färg, högt fram på nosen, isärdragna ±0,03 från mittpunkten. På sidan av nosen blir de en flisa i konturen.
- I ren profil syns munnen och ofta ögonen inte, eftersom de sitter fram på ansiktet. Visa figuren i trekvart eller vrid huvudet lite mot kameran (långhalsen 0,3 rad hela gången, Sanna: *"face looks turned away"*).
- Fråga-strängen för det godkända ansiktet skrivs i README och i `ansikte.json` (`fraga`), så att stillbilder och filmer kan göras om.

### Rena ansiktslinjer i three.js-provet

- **Platta skivor sjunker in i det runda huvudet** och klipps i kanten (hjältens öga klipptes nedtill på 6 mm). Avstånd från huden: ögon 12 mm, kinder 8 mm (5 mm klipptes), näsborrar 3 mm (längre ut svävar de), med polygonOffset. På smala eller mycket runda huvuden är dekaler projicerade på huden bättre (`DecalGeometry`, flygödlan), också för munnen.
- **Munnen:** minst fyra punkter (tre gav ett hack i mitten). Pressa kurvan mot huden i ca 40 punkter, jämna den (tre pass [1 2 1]), jämntjock eller smalare mot ändarna, med runda ändar. `munkort` 0,75 tar bort kroken vid nosspetsen. En båge runt en smal nos blir en mörk knut: rita ett leende per sida (flygödlan, `mun_speglad`) eller bara den närmre sidan.
- **Göm det som vänds bort:** ögon, mun, kinder och näsborrar tonas bort när de vänder sig från kameran (normal mot kameran ca 0,12–0,32), och ett öga som skyms av pannan eller nosen döljs med en stråle från kameran. Annars syns det bortre ögat som en svart skära vid kanten.
- **Kinden** rör inte ögat, annars färgas ögats underkant.

### Skugga under ögonen (alla DA-1-figurer, Sanna 20/12)

En kraftigt suddig oval under varje öga: 1,3 × ögats bredd, 0,5 × dess höjd, mitten 0,7 × ögats höjd under ögats mitt.

- **Tonal** (*"make shadows more tonal"*): hudens egen färg vid ögat (läs den ur texturen eller bilden), samma kulör med ca 20 % lägre ljushet och lite mer mättnad, opacitet 0,4–0,5. Inte munnens färg: den blev en grå eller brunaktig fläck. Bli inte för mättad: på den röda stegosaurusen såg det ut som rouge, så den har bara lägre ljushet.
- **Aldrig avklippt** (*"avoid them being clipped"*): lika långt ut som ögat, ritad efter huvudet, och bara inuti figuren (stencil, eller prova några punkter med strålar varje bildruta). Där suddet skulle gå ut över konturen tonas skuggan ut i stället för att skäras av.
- **Den är hud:** den står kvar när ögat blinkar eller blir en glad båge, och tonas bort med ögat när huvudet vänds bort. Ögat ligger alltid ovanpå.
- I `ansikte.json` under `ogonskugga` (mått, opacitet, färg). fframes-cratena läser den därifrån.

## 4. fframes-craten

Kopiera `da1-dino/fframes/` (Cargo.toml med `fframes_three_d`-patchen från `produktion/fframes-bok/vendor`). Bygget går till `target-rust/` i repots rot, så kör alltid `cargo run --release -- frame|strip|render`. `svgr!` tål inga HTML-kommentarer.

### Utseende

- **Två renderingar per bildruta:** texturen oupplyst, och en vit ljusmask som går genom `#toon` (tre steg) med `mix-blend-mode:multiply`.
- **Ljuset som i ängen:** solen lågt från vänster, `Light::directional(WHITE, 2.4, vec3(-3.2, 2.6, -1.5))`, omgivning 0,45. Varma ljusa steg och sval lila skugga: R `0.8 0.9 1 1`, G `0.76 0.865 0.985 0.985`, B `0.86 0.91 0.95 0.95`, och efter stegen `feGaussianBlur 3.2` så skuggkanten blir mjuk.
- **Kontur:** inverterat skal, skinnat, BackSide, tjocklek 0,011 med lätt darr, normalerna utjämnade över svetsade punkter. Färgen är en mörk ton av figurens egen färg: rosa `#B23A62`, lila `#5e3a86`, triceratopsen `#2c5a86`, stegosaurusen `#8a2a2e`, långhalsen `#2f6e66`, flygödlan `#9a4a2a`, gula syskonet `#b5651d`, blå syskonet `#2a6f74`. Munnen och näsborrarna i en ännu mörkare ton av samma färg.
- **Kritan sitter i texturen:** krit- och papperskornet bakas in i UV-texturen med Python (numpy, PIL), svagt. Ett lager ovanpå bilden ser ut som en hinna som inte följer kroppen.
- **Prickarna målas i texturen** på rätt UV (närmaste vertex till varje prick, storlek ur UV-tätheten). Prickar i SVG syns genom halsen, och 3D-skivor sjunker under huden när benen rör sig.
- Skuggor: en mjuk ellips under kroppen (0,28) och en per tå, svagare ju högre foten är.

### Ansiktet i 2D

SVG ovanpå 3D-bilden, ritat inuti dinons siluett (`<mask>` med maskbilden), punkterna projicerade från benen varje bildruta.

- Ögonen är varmt nästan svarta med två högdagrar. Det bortre ögat knuffas lite inåt så kanten inte klipper det.
- Munnen skalas 0,72 mot sin mitt och jämnas (tre pass [1 2 1], 21 punkter jämnt fördelade), sedan mjuka kurvor genom mittpunkterna. Öppen mun: underläpp och tunga. Gropar i mungiporna när dinon är glad.
- Ledsen: mitten av munnen lyfts och ögonbrynets inre ände (närmast näsborren) lyfts.
- Åtta uttryck finns i `posera()`: glad, skrattar, förvånad, nyfiken, ledsen, pratar, gäspar, sömnig.

### Fler uttryck och spelade stunder (hjälten, 20/12)

Provet och tabellen ligger i `meshy-prov/da1-dino/prov-uttryck/` (`src/uttryck.rs`, fristående, kan läsas in med `#[path]`). Det som gäller alla figurer:

- **Uttrycken ska agera, inte bara bytas** (Sanna: *"personality and charming and anticipation and drama"*). Ansiktet leder, huvud och hals följer 0,08 s senare med en liten ansats och översväng (back-ease ca 8 %); ögonen flyttas först (0,12–0,15 s), huvudet efter. Frysningar och dubbeltagningar går på 0,1–0,15 s utan blink, sedan håll minst 1 s.
- **Glada bågar, blundande och knipta ögon blandas aldrig** med öppna ögon: de byter mitt i en blinkning.
- **Ritade lock är tillåtna** (Sanna 20/12: *"Ja, behåll locken"*, *"half-closed lids are ok for nöjd and ledsen"*): ett övre lock som klipper ögonovalen med en linje längs kanten (nöjd, ledsen med lutande lock). Det är en hållen form, inte en halv blandning av två ögon, så ingen mörk skugga.
- **Appeal:** i vila lite snett leende, huvudet lite på sned, blicken inte i mitten.
- **Blick:** ovalen flyttas 0,24 × ögats höjd i bild, glansen hälften så mycket; mindre på det bortre, smala ögat.
- **Bortre ögonbrynet** får en minsta bredd i bild (0,75 × ögats höjd) i stället för att tonas bort med det smala ögat (*"right eyebrow is often not visible"*).
- **Näsborrarna rör sig** (*"maybe nostrils move too"*): vidgas i vädrandet, när figuren kämpar eller ropar, fladdrar före en nysning.
- Ur Sannas referensark: kinder som trycker upp ögat i ett leende med öppna ögon, avslappnat blundande (båge nedåt), blinkning med ett öga, darrig mun (orolig), putmun och spetsad mun.
- **Stora ögon tål mindre lock:** på syskonens större ögon läste nöjd (tungt halvlock och snett leende) som slugt. Där blir locket lätt och nästan rakt, aldrig lutat inåt, och leendet runt och jämnt (`nojd-mjuk`).
- **Kinder på kall hud** (turkos, blå, grön) behöver en varm rosa med mer mättnad och täckning, annars blir de grå (det blå syskonet: `rgba(255,100,150,0.78)`).
- Hjältens hals och huvud hålls inom riggtestets vinklar (`prov-rigg/README.md`); bröstet högst ±5 %.

### Laga Meshys benrigg först

Meshys fyrbenta rigg har två fel på benen (granskat 19/12):
- **Benens övre leder sitter mitt i kroppen** (x ≈ 0), inte där benen börjar, så benen svänger från kroppens mittlinje.
- **Vikterna läcker:** varje övre benben drar hud långt upp i kroppen och på andra sidan, så magen gungar när benet rör sig.

Kör `python3 verktyg/meshy-fixa-rigg.py x-rigg.glb x3-rigg.glb`. Skriptet flyttar de fyra lederna rakt upp ovanför knät (framben 55 %, bakben 82 % av vägen upp mot den gamla leden). Det låter bara benets egen sida och delen nedanför leden följa benet, med en mjuk övergång över 0,2 och 0,12 åt sidan, och lägger resten på bröstet eller höften. En kort övergång ger veck där konturen syns.

### Gången

- **Fötterna står kvar** (`fotter()`): varje fot sätts ned på ett ställe och står där medan kroppen går över den, och lyfts sedan i en låg båge (0,035) till nästa ställe. Benvinklarna räknas ur var foten ska vara, med IK för två leder i benets plan. Foten hålls platt.
- Fyrbent skritt i ordningen vänster bak, vänster fram, höger bak, höger fram. Varje fot står 55 % av steget.
- `STEG 0.78`, `FART 0.3`, står 55 %, lyft 0,035: lugna leksakssteg. Snabbare gång på så korta ben ser ut som tripp. Steglängden blir FART·STEG, så fötterna glider aldrig.
- Med lagad rigg behövs inga gränser i IK:n. Sänk inte kroppen mer än 0,006: benen är nästan raka i vila, och en sänkning på 3 cm vek knäna 60°.
- En liten svikt för varje fot som sätts ned (0,003).
- Sist lyfts eller sänks kroppen så att den lägsta tån står på marken (eller på en sten, som i Mat i trädet).
- **Titta och nicka:** mitt i gången vrids hals och huvud mot kameran (−0,55 och −0,85), dinon blir glad och nickar två gånger.
- Huvudet vrids 0,12 mot kameran i närbilder.
- **Kameran står still i gången** när bakgrunden är en stillbild. En kamera som följer dinon får fötterna att glida över gräset.
- **Ingen line boil** på 3D-dinorna (Sanna 19/12): den fick munnen och konturen att darra. Undantag från seriens regel.
- **Gången är Meshys färdiga hundgång** (Sanna 19/12, valdes före den egna IK-gången): `animate_model` med Dog-Walk (action 1107, 3 krediter) på Meshy-riggens task, sedan `meshy-gang/bake.py`, som bakar rotationerna per ben och bildruta och tar bort hundens medelhållning (rot, höft, bröst, hals, huvud, svans; benens rötter får tillbaka förfädernas medel så de står som förut). Spelas på den **lagade** riggen (mindre veck än på Meshys egen), 1,3 s per cykel, kroppen går 0,52/s så fötterna står still (fötterna trycker bakåt 0,8/s vid 0,85 s per cykel). Den går fortare än den egna gången, så den går samma sträcka och stannar tidigare; titt och nick sker stående. Den egna IK-gången finns kvar med `DINO_EGEN=1`.
- **Munnen är liten:** `MUN_STORLEK` 0,46 (Sanna 19/12, minskad två gånger), och öppningen krymper i samma takt.
- **Munnen är en ren båge:** munpunkterna anpassas till u(1−u) plus en sned del mellan mungiporna, annars ger nätets ojämna punkter bulor. Bortre mungipan kortas med en mellanpunkt när huvudet vrids, inte en punkt i taget.

### Välja gång

Meshys färdiga gångar kostar 3 krediter var (`animate_model` på Meshy-riggens task), bakas med `bake-gang.py` (kopiera triceratopsens och byt benrötterna) och spelas på den lagade riggen. Den egna IK-gången kostar inget.

| Figur | Gång | Varför |
|---|---|---|
| Hjälten, mamman | Dog-Walk | valda 19/12 |
| Triceratopsen, stegosaurusen | Cat-Walk, 1,6 s per cykel | låga, smygande steg på korta ben; valdes bland fem (dog, cow, horse, cat, turtle) |
| Långhalsen | Cow-Walk, 1,6 s, 0,15 m/s | tunga pelarben; låren och tåbenen dämpade |
| Syskonen | egen IK-gång | Dog-Walk blev ett hopp på de korta benen: bakfötterna 19 cm upp, framfötterna nådde aldrig marken |

- **Mät farten så att fötterna står still:** `?hund&fotkoll&fart=0` visar hur fort de stående tårna trycker bakåt; sätt kroppens fart till det.
- Hästgången håller benen under kroppen bäst, katten går hukad och fort, sköldpaddan rör knappt benen.

### Flygare (flygödlan)

Meshy riggar dem inte, så riggen byggs i three.js (`da1-flygodla/index.html`): nio ben (`kropp`, `huvud`, `axelV/H`, `handV/H`, `benV/H`, `fotV/H`, `svans`) med vikter räknade ur var punkten sitter. Vingarna slår runt kroppens längdaxel och handen släpar efter axeln. Rätta huvudet när modellen laddas om Meshy vred det, annars går ansiktet inte att spegla. Riggen exporteras i `ansikte.json` (`rigg`). Att gå på alla fyra med vingarna utsträckta i modellen ger stora veck; det kräver en andra modell med hopvikta vingar (ca 41 krediter, fråga först).

### Poser och spelade stunder (hjälten, `prov-poser/`, 20/12)

- **Kroppen på marken:** räkna huden på CPU:n (var 5:e punkt, ledmatris × invers bindmatris, viktat) och sätt den lägsta punkten på marken varje bildruta. Då går kroppen aldrig genom marken när den sitter, ligger eller rullar, och kontaktskuggorna läggs där huden når marken.
- **Fötter som står kvar:** vrid kroppen kring tårna som bär (framtårna när den sätter sig, baktårna när den sträcker sig) och flytta tillbaka tårnas medelpunkt i x och z.
- **Sova på sidan:** rulla kroppen (z −0,95, inte mer), böj halsen fram mot marken och rulla tillbaka huvudet upprätt med både `neck1` (z 20°) och `head` (z 25°), annars blir 2D-munnen lodrät. Benen löst ut som i riggtestets ligga på sidan.
- **Håll benen inom riggens gränser:** `prov-poser` klämmer varje ben till tabellen nedan varje bildruta (`VILD=1` stänger av), och `VINKLAR=1 cargo run --release` listar det som går utanför per rörelse. Utanför gränserna syns det i närbild: veck i låret när den sitter, magkanten spricker vid bröstet och en stump när frambenet lyfts högt. Sitta = riggtestets sitt-läge till 75 %; vinka med underbenet (överbenet högst 45° fram). Att ligga som en sfinx går inte inom gränserna (hasen behöver 126°): det blir en låg huka, så lägg dig på sidan i stället.
- **Sprickan vid bröstet:** när ett framben lyfts ensamt (stampa, tassa, på sidan) spricker magkanten vid bröstet. Det kräver båda lagningarna ur riggtestet, `dino4-rigg.glb` (nu `dino5-rigg.glb`, som också har mjuka knän och är hjältens rigg sedan 20/12) och konturdjupet 0,03; bara konturdjupet gör den tydligare (`prov-poser`, 20/12).
- **Spela, inte bara röra sig:** blicken först, sedan kroppen. Håll 0,5–0,8 s före varje reaktion, en liten förväntan (huvudet dippar, kroppen trycks ihop) före hopp, och låt huvudet, kammen och svansen klinga av (en dämpad svängning, ca 1,3 Hz) efter att kroppen stannat. Längre scener görs med reaktioner och pauser (dubbeltitt, tvekan, hoppfull paus, stolt stund), inte med segare rörelser. Hoppen högst 6–14 cm.
- **Rekvisita i 2D:** blommor, fjärilar och blad ritas i 2D ur 3D-punkter efter dinon. Mät var munnen är i den pose där nosen ska nå fram och sätt saken där, så att den alltid når.

### Riggens gränser (hjältens riggtest, 20/12)

`da1-dino/prov-rigg/` svepte varje ben från vila till stora vinklar i profil, trekvart och framifrån (kontaktark, mätvärden och tabellen i `README.md`). För poser och animationer på Meshys fyrbenta rigg:

- **Säkra vinklar (hjälten, grader):** `neck1` X ±30, Y ±40, Z ±20. `head` X −30 … +40, Y ±60, Z ±25. Svansen ±20 åt sidan och −10 … +20 upp per ben när alla fyra vrids. Framben övre X −45 (fram) … +20 (bak), ut 15, in 10. Bakben övre X ±30. Knän ±45. `chest` och `hips` ±10. Squash ±10 %, andning ±5 %. Axlar och tecken står i README.
- **`head` är hela halsen**, med roten vid bröstet, liksom `neck1`. Skallen (`head_02`) kan nicka −20 … +25 bara om ansiktet sitter på `head_02`; annars glider munnen och ögonen av. `head_01`, `head_03` och tårna tar nästan ingen hud, och det finns inget eget ben för kammen.
- **Bröstet och höften bär benen:** böjs de lyfter fötterna. Vrid tillbaka benen lika mycket, eller luta hela figuren i stället.
- **Konturen spricker fram i vecken** utan konturdjup (bakbenet bakåt redan vid 10°). Skjut skalet 0,03 bakåt längs synlinjen, som i mammans provsida; då håller bakbenet till 45°.
- **`meshy-fixa-rigg.py` delar magens mittlinje 0,5/0,5 mellan benen**, så magen följer med när ett ben rörs ensamt (6–11 cm vid 30°). I gången tar benen ut varandra och felet syns inte. Kör `da1-stegosaurus/laga-mage.py` efteråt (hjältens `prov-rigg/dino4-rigg.glb`: 0 mm).

## 2D-look på 3D-rigg (DA-2, Rosie, Sanna 20/12)

Rosie i `produktion/da2/enkel-scen/` ser ut som en 2D-animation men rör sig med 3D-riggen (Sanna: *"like its a 2d aimation with 3d rig?"*, *"Yes, 2D default"*). Standard sedan 20/12; `?stil=krita` ger den gamla kritlooken.

- **Inget ljus:** `MeshBasicMaterial` med texturen, ingen toon och inga ljussteg.
- **Platta färgfält:** texturen görs om en gång när sidan laddas (`plattTextur`). Den suddas genom att skalas ned 12 gånger och upp igen (canvas-filtret `blur` fungerar inte i renderns webbläsare), och varje pixel får närmaste av fyra färger, hittade med k-medel på texturen själv (fast frö, så att alla renderbitar blir lika): kroppsrosa, mage, mörkrosa och ett mellanrosa.
- **Inga prickar:** mörka fält som är mindre än 9 000 pixlar (i 2048²) blir kroppsrosa, så de målade prickarna försvinner men kammens stora fält blir kvar. Inga prickskivor på ryggen.
- **Jämn tuschlinje:** konturskalet är jämnt tjockt (0,013, inget kritbrus) och lite mörkare (`#9c2f55`), och skjuts 0,05 bakåt i stället för 0,03, så att den inte spricker fram i vecken på benen.
- **Ansiktet** är oförändrat: 2D ovanpå, ansikte B (DA-1-filmens ögon och mun), och munnen och näsborrarna tonas bort när ansiktet vänds bort från kameran.
- **Scenen:** platt teal mark med fläckarna målade i markens egen bild (aldrig egna plattor 1 mm ovanför, då flimrar de), dämpad rosa och persika himmel, mjuk övergång vid horisonten, riktig skugga från solen plus en mjuk fläck under henne.
- **Riggtest:** `?gang=rigg&text` (36 s): huvud, svans, varje ben, bröstet, gå och springa över marken, hopp och fyra uttryck (glad, förvånad, ledsen, sömnig).

### DA-2-filmen: Stenar till frukten (20–21/12)

Förlagan är konceptvideon `produktion/da2/stenar-till-frukten/` (`index.html`, `README.md`, `plan.md`, `manus-lang.md`). Rosie når inte frukten i palmen, kritan ritar tre stenar som blir en trappa, Malin berättar. Börja nästa DA-2-film från en kopia av den sidan. Kommandona står i mappens `README.md`.

**Sakerna är Flow-kort.** Palmen, stenarna och frukten är Flow-bilder (Nano Banana 2.1) i `flow/`, inte 3D-modeller (Sanna 20/12: *"flat 2d look and use tree from flow and stones from flow"*).
- `flow/matt.py` friläggar bilden (ingen vit kant, glipor mellan bladen genomskinliga) och mäter i `flow/matt.json` var klasen, stammens fot och horisonten sitter.
- I scenen är varje sak en platt bildskiva som vänder sig mot kameran och ligger bakom Rosie, som pappersfigurer i lager. Mjuka skuggor under stenarna och stammen.
- Frukt som ska ätas är ett eget kort på klasens plats, i två lägen: hel och efter bettet (`flow/klase.py`). Biten ritas i munnen tills hon stänger den.
- Stammen står still när dinon puttar på palmen, bara klasen gungar (Sanna 21/12).
- Sakerna i 3D (Sculta) finns kvar bakom `?saker=3d`.

**Bakgrunden följer kameran** (Sanna 20/12: *"the bg dont follow so it looks like the assets … glide around"*). Flow-bakgrunden delas vid horisonten. Himlen och kullarna är en fond oändligt långt bort, med nederkanten i ögonhöjd. Ängen är en riktig mark i ängens färger med få runda platta fläckar, och dimman i ängens färg möter fonden. Kameran står nästan i ögonhöjd (`kamy` 0,03), så horisonten ligger nära mitten.

**Kritan ritar saker i scenen** med `verktyg/kritan-ritar.js` (skillen `kritan-ritar`): kontur och glansfläckar i ett `ritBana`-drag (första stenen 3,2 s, sedan 2,6 s), fyllning inifrån med gnistor, kritan flyger ut uppe till höger, sedan blir saken riktig med en liten studs och får sin skugga. Konturerna görs med `verktyg/kontur.py flow/stenN.png … --krymp 14 --mitt`. Stenarna färgas rött, gult och blått i kod, utan ny bild (`flow/farga-stenar.py`). Medan kritan ritar klipper kameran rakt till ett utsnitt där dinon och hela den nya saken syns, och klipper tillbaka efteråt (förut en glidning, Sanna 21/12: *"less zooms and more cuts"*).

**Siffror som klistermärken.** När Malin räknar (*"En."*, *"Två."*, *"Tre!"*) kommer siffran som klistermärke (`verktyg/klistermarke.js`) i bildens övre vänstra hörn, 190 px, lätt lutad, och sitter kvar tills nästa hopp (Sanna 21/12: *"make sticker sit in top corner of video"*). Kritan kommer in uppe till höger, så de krockar inte.

**Introt i Kritans musiks stil** (Sanna 20/12): 4,2 s i himlen ovanför bilden, titeln bokstav för bokstav mitt i bild med pop (en färg ur filmen, vit kant, Fredoka), sedan åker titeln ut uppåt och kameran tippar ner till dinon som springer in. Ljud: ängen, fåglar, dinobädden tonar in, svisch. `&utanintro` ger filmen utan intro.

### Rörelse (DA-2)

- **Hopp på takten som en sammanhängande rörelse** (Sanna 21/12: *"the jumping on beat in intro looks odd"*): huk före avstampet, en båge i luften och en svikt efter landningen, alla som mjuka klockkurvor (cosinus) som går in i varandra, så att inget rycker mellan hoppen. Landningen på slaget (mät basslagen i musiken, i introt var 0,68 s). Hoppen olika höga, det sista högst på slutackordet. Ett hopp upp på en sten tar 1,25 s.
- **Kameran följer nivån hon står på** (marken eller en sten, mjukt mellan nivåerna under hoppet), aldrig kroppens gungning i springet och hoppen (Sanna 20/12: *"intro run is a bit not smooth"*).
- **Blicken pekar på saken:** `sikta(mål, w)` vrider halsen och huvudet så att linjen ögon → nos pekar på målet, flyttat lite mot kameran så att ansiktet syns.
- **Tid för reaktioner:** dinon reagerar först (läte, ansikte), Malin kommer 1–1,5 s efter. Kritan ritar ca 1,8 s innan Malin säger *"Kritan ritar något"*. Sträckningen mot frukten ca 4 s.
- **Ätandet:** munnen öppnas mot klasen (mörk inuti, tunga, två vita tänder), hon nappar, sänker huvudet, tuggar fem gånger med putande kinder och glada ögon, sväljer och fnissar.
- **En andra figur i liten skala:** trollsländan (3D från 101, `produktion/sculta/da1-trollslanda`) i skala 0,85 (Sanna 21/12: *"make trollslända more small"*).

### Bildutsnitt som berättar (Sanna 21/12)

*"consider camera movements and angles we can use to improve storytelling"*, och samma kväll *"less zooms and more cuts and intentional camera angles"*.
- **Raka klipp mellan bildutsnitt, aldrig glidningar eller zoomar.** Varje utsnitt står still eller följer figuren lugnt. Jämna bara ut följningens små ryck, och bara inom samma utsnitt: `kamGlatt()` räknar inte prov där målet ligger mer än 0,25 m bort, bildhöjden skiljer mer än 10 % eller riktningen mer än 6° (Stenar till frukten). En utjämning över ±0,7 s gjorde varje klipp till en zoom på ca 1 s, och den avvisades.
- **Varje händelse sitt utsnitt:** inte en lång följning genom en hel akt. Akt 2 i Stenar till frukten fick per sten: stenen landar (lågt vid marken, på dunsen) · reaktionen i närbild · hoppet (följningen) · når inte: grodperspektiv bakom henne upp mot frukten, sedan närbild.
- **Ingen vy ovanifrån och ingen kamera som passerar en figur.** Kameran gled genom Rosies kropp på väg till en *Rosies blick*-vy ovanifrån, och bilden blev röd i en halv sekund; ovanifrån blev ängens fläckar dessutom stora mörka skuggor. Håll kameran i ögonhöjd eller lägre.
- **Närbilden räknas med huvudet:** när figuren lyfter huvudet åker det ut ur bilden. Sikta på huvudets högsta läge i utsnittet (lilla dinon: mål 0,92 m och bredd 1,7, inte 0,7 / 1,4).
- **Grodperspektiv** bakom och under dinon, upp mot det som är högt (frukten): då känns den hög.
- **Närbild på ansiktet** när hon blir ledsen (efter försöket, efter hoppen som inte når).
- **En ny figur får sina klipp:** trollsländan halvnära i kronan som följer den ner, närbild med båda medan den svävar, tillbaka till helbild när den flyger bort.
- **Blick in i kameran** ibland, ca 1,5 s, för kontakt med tittaren (`KAMBLICK`: efter första stenen, efter trollsländan, på sista steget).
- **Vid bild i slutet:** ett rakt klipp till hela trappan med dinon överst, lite ovanför ögonhöjd (inte en zoom ut, och inte rakt ovanifrån).
- **Inte rakt upp i närbild:** när figuren tittar rakt upp syns hakan och munnen ser sur ut. Lägg det hon tittar på i ögonhöjd i närbilden, eller klipp till en vidare bild. Låt inte heller frukten hänga rakt ovanför huvudet; den hänger snett framåt-uppåt (Sanna 20/12: *"dont stand with head directly under fruit"*).

### Kritlooken (`&kritig`, Sanna 21/12)

Mjuk vaxkrita på hela bilden. Bilderna ligger i `kritig/` och byggs med `python3 kritig/bygg.py` ur Flow-bilderna `bakgrund-flow.jpg` och `palm-flow.jpg`; skriptet friläggar, mäter horisonten (den mörkaste raden mellan 35 och 65 % av höjden) och ängens färger och skriver allt i `kritig/matt.json`. En ny bakgrund är alltså: ny Flow-bild med den gamla som förlaga (samma kamerahöjd och raka horisont), spara den gamla som `-forra`, kör `bygg.py`, kolla `horisont` i `matt.json` och stillbilder ur hela filmen.
- Kroppen: `kritKropp()` (snedstreck i kroppens färg på undersidan, ljus kant), mjuk volym (`kritvolym`), konturen `#8e2f52` 0,011 med papperets tänder. Kritpapper över hela bilden, fast (inte per sak).
- **Bakgrunden: förhistorisk äng utan moln** (*"no clouds"*): stor olivgrön äng, mörkgröna kullar och ett lugnt band av ormbunksträd, kottepalmer och palmer längs hela horisonten, slät rosa–persika himmel. Promptens kärna: *"keep exactly its soft wax crayon style … its camera height and the straight horizon line … The sky is a smooth soft pink to warm peach gradient with no clouds at all. No animals, no rocks, no trees in the foreground, nothing in the middle of the field."*
- **Delar att animera:** frukt som ska plockas isär görs som ett Flow-ark (hela klasen som förlaga): en hel klase, en bar stjälk, små klasar och lösa druvor, åtskilda på vitt. `kritig/frukt.py` klipper ut varje del (alfa ur avståndet till papperets färg, färgen räknad tillbaka från papperet så ingen ljus kant). Välj den variant vars kritkant liknar den befintliga klasen.

### Lång version i tre akter (`?film=hel&lang`)

Ca 2:30–3:00 (`manus-lang.md`, `rost-lang.txt`, 24 repliker). Den korta versionen (ca 80 s med introt) är ett kort försök och sedan akt 2.
1. **Problemet:** dinon ser frukten, sträcker sig, når inte, ledsen. Två hopp, för högt.
2. **Försöken:** hon puttar på palmen med pannan (klasen gungar, löv dalar), en trollslända kommer ur bladen, ingen frukt.
3. **Kritan hjälper:** tre stenar, en färg och en siffra var, hon når, äter, *"Tack, kritan!"*.
4. **Dela med en kompis (akt 3, gjord 21/12):** lilla dinon kommer, når inte, Rosie bär ner en klase, de drar i den tills den går av, blir sura och vänder ryggen åt varandra, trollsländan landar på en druva, de fnissar och blir sams, ger varandra druvor, äter, räknar stenarna igen och vinkar. Ingen dans (borttagen). Ett bråk gör den långa versionen längre utan fler lärmoment, och löses av sig självt (inga vuxna, inget straff).

**Visa inte en figur i smyg innan den kommer in.** Lilla dinons svans som viftade bakom en sten i akt 2 togs bort (Sanna 21/12); den nya figuren syns första gången när hon kommer in i akt 3.

**Malins tagning:** hela `rost-lang.txt` i en tagning med `python3 verktyg/eleven-tagning.py rost-lang.txt ljud/tagning.mp3` (v4, Malin), delad med `python3 verktyg/dela-tagning.py ljud/tagning.mp3 rost-lang.txt assets/ljud/roster/<film>/`. En rad per replik: `filnamn  [tagg] Text`. Tiderna räknas ur filmens segment, inte tvärtom.

## 5. Kontroll

- `cargo run --release -- strip 0.2s..5s -n 12` för gången: fötterna står still i marken och glider inte.
- Täta bildrutor runt ansiktsvridningar: båda ögonen syns, och inget öga klistras mot kanten.
- Rendera genom `bash verktyg/rendera-plats.sh`.
- Närbilder av ansiktet i trekvart, profil, mot kameran, i gången och mitt i en blinkning: inget klipps, inget svävar utanför konturen, linjerna är hela och jämna. Visa Sanna en närbild innan ansiktet räknas som klart.
- Stillbilder: `node produktion/three-rum/render.mjs <mapp> 0 1 --fraga '<ansiktsfrågan>'` (0 = profil, 1 = trekvart). `stills/` och förhandsfilmerna ligger inte i git.

## 6. Arbetssätt

- **En session per figur** går bra (sex samtidigt 19–20/12). Alla delar Flows kö, så tagningarna kommer en i taget, och Sanna ska inte generera i Flow samtidigt.
- **Delade filer** (`verktyg/meshy-fixa-rigg.py`, fframes-cratens `delat.rs`): flera sessioner ändrar dem. Committa bara dina egna rader och skriv aldrig över en annan sessions ändring; kolla `git diff` före commit.
- Fråga Sanna före varje Meshy-kostnad utöver de planerade 41 krediterna och före varje nedladdning.
- Ändringar som gäller alla figurer (näsborrar, ögonskugga) skickas till alla med samma mått, så att de ser likadana ut; varje figur provar dem i sina egna vyer.

## Vanliga fel

| Fel | Rättning |
|---|---|
| Ansikte i Flow-bilden eller ett målat öga i Meshys textur | måla bort lokalt före Meshy / i texturen |
| Riggkollen säger `limbs_not_separated` | prova `rig_model` ändå innan du gör en ny bild |
| `meshy-fixa-rigg.py` tar ett ben mitt i kroppen som ben | ny gren för namnsättningen, före den som tar fel |
| Ögonen glider in i huden när huvudet vrids | sätt ansiktet på halsbenet som huden följer, vrid med det |
| Veck högst upp på halsen | dela halsen i fyra ben, sprid motvridningen |
| Magen gungar med benen | flytta magens vikt till ryggraden (`laga-mage.py`) |
| Ögat eller kinden klipps nedtill | längre ut från huden, polygonOffset, eller dekal |
| Munnen får en knut eller krok vid nosspetsen | `munkort` 0,75, ett leende per sida på smala nosar |
| Bortre ögat syns som en skära vid kanten | tona bort efter normalen, dölj med stråle |
| Ögonskuggan grå eller avskuren | hudens egen färg, tonas ut mot konturen |
| Fötterna glider i gången | mät tårna med `fotkoll&fart=0` och sätt farten efter dem |
| Trav som blir ett hopp på korta ben | Cat-Walk eller egen IK-gång |
| Konturen spricker fram i ett veck (låret mot svansen) | skalet 0,03 bakåt längs synlinjen (konturdjup) |
| Magen följer ett ben som rörs ensamt | `laga-mage.py` efter `meshy-fixa-rigg.py` |
| Munnen glider av när skallen nickar | vrid `neck1`/`head`, eller sätt ansiktet på `head_02` |
| Konturskalet syns som tunna mörka streck i vecken under gången (flanken, höften, kragen) | skjut skalet bort från kameran längs synlinjen (`?konturdjup` 3 cm, `da1-mamma/index.html`), i fframes genom att lägga skalet på en kopia av skelettet som skalas kring kameran (`da1-syskon-bla/fframes`, `konturdjup`); tunna inte konturen överallt, och rita den inte i 2D ur en ID-bild (pixligt, avvisat 20/12) |
| Svart ritas in vid UV-sömmarna (magkanten, knäna) på avstånd och i mipmaps | kantutfyllnad: fyll allt utanför UV-öarna med närmaste öns färg (`da1-dino/textur/bake-krita.py`, gör det i bakskriptet så att det överlever nästa bakning). Hjälten hade 12 px och 15 % svart; flygödlans och mammans texturer har ca 25 % svart och hälften av kanten under 16 px. Tunna mörka streck i vecken nära kameran är oftast konturskalet, inte sömmarna: prova `DJUP=0` innan texturen görs om |
| Något går genom kroppen i liggande lägen (en ljus oval på flanken, svansen genom en fot) | felsök med `NOLL=ben,…` (de benen i vila) tills det försvinner; en klo från ett framknä vikt 85° bakåt sticker ut genom flanken, så vik frambenet fram under bröstet i stället. Titta på 6 bilder/s genom att lägga sig och resa sig |
| Munnen står lodrätt och bortre ögat blir ett streck när figuren ligger på sidan | mindre rullning (−0,75, inte −1,0) och vrid huvudet mot kameran (Y −1,1), så att det vilar på axeln |
| Stående fötter glider när kroppen vrids eller går i ett läge (inte gången) | sätt fötterna med mål i världen och räkna benen ur dem (`prov-poser`: `Stall::fot`, `fotter()`, övre leden i X och Z); mät med `GLID=1` |
| Ena tån böjer sig knappt (Meshy gav `frontToe.R` 57 % av vänster tås vikt) | spegla vikten från andra sidan (`prov-rigg/spegla-ta.py`); jämför gången och vikningen innan riggen byts |
| Ansiktet syns på bakhuvudet (ett öga och munnen på andra sidan) | tona bort hela ansiktet efter nosens riktning mot kameran (ögonmitt → näsborrar), inte en stråle mot huden: strålen gömde ögonen när figuren ropade uppåt (101 `Ansikte::fram`, `SKANNA=1` listar alla stunder) |
| Kontaktskuggan bredvid foten, figuren svävar 1–3 cm | sätt kroppen på marken med hudens lägsta punkt och lägg skuggorna där huden når marken, inte ur tårnas leder (101 `huden()`) |
| Triceratopsens krage blir en skiva och hornen ligger på varandra | vrid aldrig huvudet i profil: högst 0,85 rad från kameran; trekvart läser ändå som att den tittar åt rätt håll |
| Figuren sjunker in i en sten den kliver upp på | låt stenen bära: höjdkarta ur stenens hörn, ingen hudpunkt under ytan (101 `Hojd`); en tabell med lyfthöjder kommer alltid för sent |
| Rött eller en mörk rand över hela bilden en kort stund | kameran åker genom en figur på väg mellan två vyer: ta bort vyn eller klipp rakt till den |
| Kameraåkningar ser hackiga ut i förhandsvisningen | `--snabb` är 15 bilder/s; rendera en kort bit i 30 bilder/s innan kameran ändras |
| Den breda bakgrundens suddiga kanter och kamstrimmor syns | håll kameran inne i den skarpa målningen och gör om marken under den (101 `MARK_SLUT`, `laga-platta.py`) |
| Uttryckets nick ovanpå en pose som redan lyfter huvudet tar ögonen över skallen | nolla uttryckets nick och hals där scenen själv rör huvudet (101 rad 11) |
