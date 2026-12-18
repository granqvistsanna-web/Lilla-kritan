# Att göra: feedbackomgången 18/12

Sannas feedback från 18/12. Det som redan var klart är avbockat på feedbacksidan: alla 14 punkter för 099, plus fyra gamla KOLLA-påminnelser. Fyra sessioner började på resten. Tre av dem stoppades mitt i arbetet, och deras ändringar är committade som de var, så de är inte färdiga. Öppna punkter: `python3 verktyg/feedback.py lista`. Bocka av med `feedback.py fixad <id>`.

Gäller för alla: en session per avsnitt. Rendera förhandsvisningar med `--snabb` genom `bash verktyg/rendera-plats.sh`. Kör sedan `bash verktyg/qa-film.sh`, ladda upp med `python3 verktyg/feedback.py video <EP> <mp4> --not "…"` och avsluta med länken `https://granqvistsanna-web.github.io/Lilla-kritan/feedback/#<EP>`.

## 091 Hunden bygger en lekplats (klar, uppladdad 18/12 16:01)
Förhandsvisning 3 (091-1218-1601), byggd om i fframes (Rust) på Sannas begäran, med hunden, gaffeltrucken som bär ramen, sanden i ramen, backpip och två träd färre. QA ren. Rendering och export: `manus.md`, grind 6.

- [x] 0:12 `hw1blonsy0mxspw7ut` djuret går in i bild
- [x] 0:15 `cpikg0m25pmxsq1q2p` ett byggdjur i stället för bonden (hund med bygghjälm?)
- [x] 0:30 `gn538nnorxmxspxei8` mer plats mellan sandlådan och rutschkanan, djuret står inte i vägen (avståndet är påbörjat)
- [x] 0:41 `2br29lo9famxspxyoe` hackiga klipp, putsa
- [x] 0:54 `wkgvrjpqktmxsq0tb2` gaffeltrucken bär in sandlådans ram, lastbilen tippar sand i den (påbörjad)
- [x] 1:04 `6df8oijml5mxspyzfj` tydligare varför grävskopan gräver i sandlådan, bättre animation (jorden i skopan är påbörjad)
- [x] 1:22 `cd0rvrztd7mxspzmyc` inget fågelpip (backpipet är gjort, inte inlagt i filmen än)
- [x] 1:34 `cffj0kwvkgmxspzudn` bättre animation

## 097 Motsatser i boken 2: manus v5 18/12 kväll (klar, uppladdad 18/12 20:06, 097-1218-2006)
v5 i Rust: `fframes/rader-v5.py`, den stora rutschkanan och elefantens åk i `tider.rs`/`video.rs`. Nya repliker 27b–27g, 32, 36 (Malin, Eleven v4), nytt ljud `elefant-fniss`. QA ren.

- [x] elefanten åker också rutschkana: kritan ritar en stor rutschkana ("stor eller liten?"), elefanten åker långsamt, sedan åker de tillsammans
- [x] tydligare motsatser: en rad per par med båda i bild (27d, 27g, 18d, 20), hej då med stora och lilla rutschkanan
- [x] mer fniss från elefanten (03, 19, 27e, 27f, 27g, 31, 38)
- [x] inget "Titta, lekplatsen igen!" i början
- [x] sandlådan, bollen och spaden till vänster

## 097 Motsatser i boken 2: feedback 18/12 sent (klar, uppladdad 18/12 17:36, 097-1218-1736)
v4 i Rust: ny rad 24c i `fframes/rader-v3.py` med ny replik (Malin, Eleven v4), vyn `solen` i `video.rs`. QA ren.

- [x] 0:46 `dvpm7aogu6mxt771bo` ny scen: kycklingen springer snabbt (fyra rusningar), elefanten går långsamt (fyra kliv)
- [x] 2:33 `s0etyix55omxt764v5` övergången till solen: inget klipp, kameran tittar upp mot solen och ner igen (nu 2:41)

## 097 Motsatser i boken 2: feedback 18/12 kväll (klar, uppladdad 18/12 17:20, 097-1218-1720)
v3 i Rust: raderna flyttade med `fframes/rader-v3.py`. Två nya repliker från Malin (34b, 34c), nytt tut `elefant-trut-4`, parasollet är bokens paraply med rakt skaft.

- [x] 0:32 `fyzsn0lom3mxt621r6` himmelscenen borta, solen finns från början
- [x] 0:55 `qbxlokolnqmxt61v5x` glassen efter leken (rutschkanan och snabeln först)
- [x] 1:31 `j4izbv49udmxt62xua` mjukare elefanttut (trut-3 → trut-4)
- [x] 3:06 `97qva2nvswmxt64njk` kritan ritar ett parasoll, de sitter i skuggan under det

## 097 Motsatser i boken 2 (klar, uppladdad 18/12 16:01)
Ombyggd i Rust (fframes, `fframes/`) på Sannas begäran ("rebuild video in rust"), med fixarna ur `scener/boken/boken.js`. Jämförd mot three.js vid 20 tider (medelfel 2,4–4,7 av 255).

- [x] hela `szgvyagpfjmxsls57t` fler uttryck och reaktioner hos djuren, svag andning
- [x] 1:12 `rpxm3ok46hmxslpadf` höj kameran, putsa kameran när den står still
- [x] 1:39 `u4hbej42ivmxslqhh2` elefanten håller glassen
- [x] 2:00 `w7uwkip94omxslsfwi` höj kameran lite

## 098 Traktorn drar loss vagnen (klar, uppladdad 18/12 14:35)
Animatiken (01:46). Gjort i `manus.md`, `scener/hagen/hagen.js` och `storyboard/rader.mjs`: traktorn 1,15 × så att kaninen passar, mindre lera baktill, hästen går fram till vagnen och tar ett äpple med mulen, leksakstut i stället för tuta-tut. Sessionen "098 traktorn: feedback 18/12" väntade på renderingen. Kolla om filmen finns, annars rendera om, och gör sedan QA och uppladdning.

- [x] 0:46 `dv3b49y449mxslw1mh` traktorn lite mindre, kaninen passar
- [x] 1:21 `db9b8lj372mxslx63u` mindre lera, mest baktill
- [x] 1:22 `2dzjnarmj1mxslxsfa` hästen äter ur vagnen i stället för att sväva
- [x] 1:52 `7sypt3z6lbmxslyub4` putsa ljudanimationen i Lilla Kritans stil

## 093 God natt bondgården (klar)
- [x] Klicket vid ladan och ljuset vid 2:07 fixade (commit 13:52, "kritan släcker lampan"). Ny förhandsvisning uppladdad 18/12 kl. 14:37 (093-1218-1437), QA ren. Godkänd; slutrenderad i molnet 18/12 (film/avsnitt-093.mp4, 1920×1080, 30 fps).

## Shorts (påbörjade)
- [x] **JP-short-083-1-staende** 0:22 `hzig1aoqkgmxsun95x` "låter som i en burk". Hittat: sången ligger två gånger, 4,9 ms isär (kamfilter). Felet finns i 083:s förhandsvisningsljud, och därför också i **083-filmen och den liggande shorten**. Scenfilmen `spar.mp4` har sången bara en gång. Bygg ljudet ur `spar.mp4` för den stående shorten, den liggande och filmen. De andra stående sångshortsen 081–089 är kollade och har sången bara en gång. **Klart:** den stående var redan omgjord (ren), filmen ombyggd med `LJUD=…/spar.mp4 bash verktyg/satt-ihop-musik.sh avsnitt/083-taget-gar spar` och den liggande ur den; autokorrelationen vid 4,9 ms gick från 0,30 till −0,08. **083 är schemalagd på YouTube med det gamla ljudet: byt filen där.**
- [x] **JP-short-080-1** 0:21 `fyx0crmsilmxs5uop5` tätare stående utsnitt (mer inzoomat). Kolla de andra shortsen ur 075–089 (bondgårdsböckerna) på samma sätt. **Klart:** 080-1 och 080-2 stående ur boken (`python3 avsnitt/gor-shorts-ur-srt.py 080 --staende boken`, kameran i `kort`/`JAGA` i boken.js) → `NN-namn-staende.mp4`. **Kvar:** 075 (3), 076 (2), 077 (2) och 078 (2) är samma brevlåda (16:9 i mitten); samma kommando, men varje vy behöver kollas och kanske flyttas med `kort` i scenens kamera, som i 080.
- [x] **JP-short-085-1-staende** 0:16 `m7aqswtgqymxsuop1a` det som syns vid 0:16 passar inte i den stående bilden. **Klart:** vyn med raden fyrkant–trekant–cirkel (0:03 och 0:13–0:17) visade bara trekanten; nu alla tre (vidare fov i ?short, angen.js).

## 097 Motsatser i boken 2, v6 (klar, uppladdad 18/12 20:59, 097-1218-2059)
- [x] 0:29 frågan för tvär: stor/liten sägs i hejet (03, 04), elefanten sträcker på sig, kycklingen hukar; 23 med sammanhang
- [x] varför springer kycklingen snabbt: 24d, kycklingen hämtar elefanten (rusar dit och tillbaka), 25 elefanten kommer långsamt
- [x] 1:42 trasigt: elefanten sitter kvar vid landningen
- [x] 27f "Var det kul, elefanten?", kycklingen klappar händerna
- [x] gungorna borta, lilla rutschkanan 3/4, rutschkanorna i mitten
- [x] kycklingens gång (vaggar) och spring (lutar, studsar, flaxar)

## 097 Motsatser i boken 2, v7 (klar, uppladdad 18/12 21:23, 097-1218-2123)
- [x] 0:29 `60jerqpab3mxte71p2` `htehds6ejtmxte7lfm` `4uynfjfjjcmxte7vod` (v5-notiser): redan lösta i v6, stor/liten i hejet
- [x] 2:19 `rvygd71xxjmxtf2tqe` svettdroppar på båda under värmen (32 → 10)
- [x] 2:22 `qm6ghynglemxtf30zp` vindstreck från öronen vid varje öronslag (09), kycklingens tofs fladdrar
