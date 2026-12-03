# 071 Silverracet – scenplan (förslag 2026-12-03, inte godkänd)

## Ny sång: "Supersnabba Silver Raket" (2026-12-03)

Sannas tagning av prompt v6 (`suno.md`), **2:54,0** (förut 3:07,4, alltså 13,4 s kortare), i `sang.m4a`, oklippt. Orden: `rader.txt` (±0,3 s, inte kontrollerade i örat). Silverracets sång och ord: `aldre/sang-silversangen.m4a`, `aldre/rader-silversangen.txt`. Avsnittstid = sångtid + 8,7, som förut. Tabellerna längre ner har Silverracets tider; scenerna görs om till de nya tiderna i `scener/ny-sang.js` eller i scenernas egna konstanter. Inget är renderat om: filmerna i `scener/*/` och grovklippet har de gamla tiderna tills scenerna renderas med `--snabb`.

**Texten är ny i stora delar:** samma vers ("Titta, en raket! En silver raket! Kom, nu åker vi! Tre, två, ett … Wiii!"), men refrängen är "Supersnabba silver raket! / Upp, upp, upp till månen! / Förbi månen, hej, hej, hej! / Till en silver planet!" (inget "glittrar så"), letarversen börjar med "Nu letar vi silver!" och svaren är **smycken, aliens och raketen** (förut sked, mynt, medalj), dansen vinkar "till vännerna" (förut "till månen"), listan är raket, smycken, aliens, supersnabba raket (ingen extra slinga), och slutet är "Hej då, silver planet! Nu åker vi hem igen!".

| Ny sångtid | Ord | Scen (ny tid) | Hur |
|---|---|---|---|
| 0–14,1 | förspel (14 s, förut 6) | `kritan-ritar/` 0–8,8 | samma fart; fyllningen 5,2 och skuttet blir kvar, scenen slutar 8,8 när kullens hål öppnar sig (glanssvepet på 11,1 utgår, ingen "silvrig" i förspelet) |
| 14,1 · 16,3 · 18,6 | Titta, en raket! · En silver raket! · Kom, nu åker vi! | `kullen/` DEL 1, 8,8–20,57 | hela den första kullen (gamla sångens 10,6–22,37, med "Titta" och kawaiiögonen på "silvrig" som Silverracet hoppade över) i normal fart, 1,8 s tidigare: versen har nästan samma tider som "Silver till månen". "Kom" sjungs ca 0,6 s efter skuttet |
| 20,8 · 21,4 · 22,0 | Tre · två · ett | `cockpit/` 20,57–22,3 | klistermärkena och knappen på de nya orden (0,6 s isär, förut 0,7–0,8) |
| 22,5 · 25,4 · 29,9 · 34,7 · 36,4 | Wiii! · Supersnabba silver raket! · Upp, upp, upp till månen! · (Förbi månen) hej! · Till en silver planet! | `resan/` 22,3–38,7 | KARTA i scen.js: lyftet (lite långsammare, 0,5×), kobolt på "Supersnabba", molnen på "Upp", vinken mot månen på första "hej", 04d på "Till en silver planet" |
| 38,7–65,3 | (Silver planet!) · Nu letar vi silver! · Kan du hitta silver? ×3 · smycken 47,8 · aliens 54,3 · raketen 60,6 | `racet-manen/` 38,7–65,3 | **Omskriven i den nya sångtiden** (Sanna 2026-12-03): landar på silverplaneten (silvergrå mark, månen i himlen) på ekot, katten letar (7b, halvnära på "Silver!" 43,5), glimt i kratern på frågan. **Smycken 47,8:** kistan reser sig, ett silverhalsband svävar upp, blänker på ekot 50,3 och flyger till kattens hals (50,6–51,1), närbild. **Aliens 54,3:** hålet bubblar på frågan (53,2), två rymdvarelser (mint och lila, silverkulor) kommer upp, vinkar med antennerna på ekot 55,9. **Raketen 60,6:** alla vänder sig mot raketen på frågan, raketen blänker på ordet och ekot, alla hoppar 63,4 · 64,4 |
| 65,3 · 69,8 · 74,8 · 76,5–80,7 | refräng 2 | `refrang2/` 65,3–80,7 | ny-sang.js: 9a/9b på "Supersnabba", 9c på "Upp", vinken (9d) på första "hej", 9e på "Till en silver planet", 0,6–0,9× fart |
| 80,7–89,6 | mellanspel, **8,9 s** utan sång | `racet-manen/mellan/` 80,7–89,6 | **Omskrivet** (Sanna 2026-12-03 "Rework the break"): katten och rymdvarelserna hoppar i takt (81,2 · 82,3), rymdvarelserna dyker ner i hålet (82,9), det bubblar (83,9), de kommer upp med en liten discokula mellan huvudena (84,5), katten jublar (halvnära 86,2), de knycker upp kulan (87,6), matchzoom in i kulan till discot (88,3–89,6). Inget mynt längre |
| 89,6 · 91,8 · 94,0–103,2 · 103,2–107,4 · 107,4–116,3 · 116,3–120,2 | Danspaus! (Danspaus!) · varv 1 · klapp-paus · varv 2 · mellanspel | `discot/` 89,6–120,2 | ny-sang.js: intro 0,75×, varv 1 i takt (1×) på orden, kattens och ugglans solon i klapp-pausen, båda klappar 107,4 och vinkar 109,4 på orden, sedan klipp tillbaka till varv 1:s gruppdans för "Klappa" 111,4, "Vinka en gång till" 113,9 och mellanspelet. Takten är densamma (107,7 slag/min) |
| 120,2–135,4 | sista refrängen | `slutet/` 120,2–158,8 | ny-sang.js: Silverracets refrängbild ca 1,6× fortare (den nya refrängen är 15 s, förut 21); silverplaneten i 09c |
| 135,8 · 138,0 · 140,9 · 143,9 | Silver raket! · Silver smycken! · Silver aliens! · Supersnabba silver raket! | `slutet/` | ett märke per ord: raket, halsbandet, de två rymdvarelserna, raket igen (lutar åt andra hållet), till 149,6 |
| 149,6 · 154,1 | Hej då, silver planet! · Hej då! | `slutet/` | klipp förbi tagningens extra slinga (finns inte längre) till hej då (silverplaneten), "Hej då!" på förra "(Hej då!)", nedfärden hem till 158,8 |
| 158,8–161,8 | Nu åker vi hem igen! | `racet-start/landning/` | **3 s** (Sanna: kortare slut): nedfärden 1,6 s, landar 160,4, katten vinkar i fönstret, ugglan med flaggan |
| 161,8–163,8 | instrumentalt | `kritiris/` | **2 s**: irisen runt kattens ansikte 1,2 s, 0,8 s svart |
| 163,8–169,9 | instrumentalt | prenumerera-kortet (6,1 s) | sången spelar under |
| 169,9–174,0 | tonar ut | `outro/` | **4,1 s**: irisen öppnar sig, katten och ugglan tittar upp och vinkar, LILLA KRITAN poppar fram, silversvepet 1,0 s till slutet. Raketen och lyftet är borta |
| 174,0 | slut | – | sången och filmen slutar (8,7 + 174,0 = 182,7 s) |

Längderna står i `film/satt-ihop.sh` (DELAR), summa 182,7 s.

### Passar inte längre (Sanna bestämmer)

1. ~~Letarversen~~ **löst 2026-12-03:** smycken (halsbandet ur kistan), aliens (två rymdvarelser ur hålet) och raketen, i den nya sångtiden. Halsbandet ersätter medaljen i alla scener (`kullen/saker.js` medaljSvg: silverpärlor och hänget).
2. ~~Silverplaneten~~ **löst:** planeten med ring (`varld.js` planet) i resan 04d, refräng 2 (9a, 9e), sista refrängen (09c), samlingen och hej då (09h); marken i `racet-manen/` (båda delarna) är silvergrå med månen i himlen.
3. ~~Mellanspelet~~ **löst:** omskrivet i den nya sångtiden, rymdvarelserna hämtar discokulan (matchklippet till discot), inget mynt.
4. ~~Samlingen~~ **löst:** raket · smycken · aliens · raket.
5. ~~Slutet~~ **löst ("kortare outro"):** landningen 3 s, kritirisen 2 s, kortet 163,8–169,9, outrot 4,1 s till 174,0, utan raketens lyft.
6. **Ritintrot:** förspelet är 14 s. Ritintrot går i samma fart och slutar 8,8 utan glanssvepet; "Titta, en raket!" sjungs nu över kullen (katten tittar upp på raketen), inte på fyllningen.
7. **Sista refrängen** går ca 1,6× fortare än förut, och `discot/` upprepar varv 1:s gruppdans för den sista raden och mellanspelet (ett klipp mitt i scenen, 110,7).


Ny sång: Sannas tagning av prompt v5 i `suno.md` (Downloads `d9e93766-…mp4`, 3:07,4). Ersätter "Silver till månen". Början och refrängen har samma text som förut, så de byggda scenerna för kullen, resan och slutet kan till stor del återanvändas med nya tider.

**Historien (ändrad 2026-12-03, Sanna: "one character mostly", "maybe just cat on the moon", "only cat gets medal"):** katten (silverraketen) och hunden (egen raket i stålsilver) tävlar till månen, ugglan startar dem med flaggan. Ledningen byter flera gånger (hunden drar ifrån i molnen, katten kommer ikapp med en extra låga), och katten vinner med en nos över mållinjen. Hunden vinkar och flyger hem. Katten landar ensam på månen, hittar skeden, skattkistan med silvermynt och får silvermedaljen. I mellanspelet hoppar katten av glädje, ett mynt rullar ner i ett hål och rymdvarelsen ger tillbaka det. Ärevarvet ensam (en loop till vänster om månen), dans i silverdiscot med hunden och ugglan, samlingen, hem till kullen där hunden och ugglan väntar. **Månen ligger alltid uppe till höger om raketen** (Sanna 2026-12-03). Bara katten har medalj.

**Figurer (4, undantag från regeln om högst 3, Sanna 2026-12-03):** katten, hunden, ugglan (stannar hemma, är med i discot) och rymdvarelsen (i kod, bara i mellanspelet). **Platser (2):** kullen och månen. Resan genom de tre himlarna är refrängplatsen, discot är det vanliga undantaget.

## Tider i tagningen (whisper ord för ord, ca ±0,3 s, inte kontrollerade i örat)

| Sångtid | Ord |
|---|---|
| 0–6,0 | förspel |
| 6,0 · 10,6 | Titta, en raket! · En silvrig raket! |
| 15,1 | Kom, nu åker vi! |
| 19,5 · 20,2 · 21,0 · 21,9 | Tre · två · ett · Wiii! |
| 23,0 · 27,5 · 32,5–36,3 | **Refräng 1:** Silver, silver, glittrar så! · Upp till månen, dit ska vi åka! · Hej, hej, månen! Här kommer vi! |
| 36,6 · 39,9 · 42,2 | Kan du hitta silver? · Titta, en sked! · (En silversked!) |
| 43,0 · 45,0 · 46,7 | Kan du hitta silver? · Titta, ett mynt! · (Ett silvermynt!) |
| 47,5 · 49,5 · 52,3 | Kan du hitta silver? · Titta, en medalj! · (En silvermedalj!) |
| 56,0 · 59,2 · 63,4–67,4 | **Refräng 2** |
| 67,4–86,0 | **mellanspel**, 18,6 s, utan sång |
| 86,0 · 88,0 | Danspaus! (Danspaus!) |
| 89,3–96,2 | dansen varv 1: klappa · vinka till månen · klappa · vinka en gång till (ca 1,7 s per rad) |
| 96,9–105,6 | dansen varv 2 |
| 106,0 · 113,2 · 120,1–125,3 | **Sista refrängen** (långsammare, ca 6 s per rad) |
| 126,0 · 128,9 · 131,4 · 133,9 | **Samlingen:** Silverraket! · Silversked! · Silvermynt! · Silvermedalj! |
| 137,0–141,2 | Silver, silver, glittrar så! (två gånger) |
| 141,7 · 144,0 · 145,8 | **Extra i tagningen:** Silvermynt! · Silvermynt! · Silvermedalj! (medalj, aj, aj) |
| 148,0–152,2 | Silver glittrar så! |
| 153,7 · 157,1 | Hej då, månen! · Hej då! |
| 159,0–160,9 | Nu åker vi hem igen! |
| 161–186,0 | instrumentalt slut (ett "mm-mm" ca 174,9), tyst till 187,4 |

Filmen: sångintro 8,7 s + sången 187,4 s = **3:16** (gräns 3:40). **Avsnittstid = sångtid + 8,7.** Ritintrot ligger på förspelet, som förut.

## Scenerna

| Sångtid | Del | Scen (mapp) | Bild |
|---|---|---|---|
| 0–13,0 | Ritintro | `kritan-ritar/` (finns, korta) | Kritan ritar silverraketen på förspelet: kontur ca 2,8 s, fönster och fenor, fyllningen klar på **"Titta, en raket!" 6,0**. Malins repliker utgår, sången säger det. "En silvrig raket!" 10,6: blänket sveper över raketen, sedan hålet i papperet in till kullen ca 12,5 |
| 13,0–21,9 | Starten | `kullen/` (finns, ändras) | Kullen: silverraketen och **hundens raket** bredvid, ugglan framför med **startflaggan**. "Kom, nu åker vi!" 15,1: katten och hunden går in bakom var sin raket och syns i fönstret. 3 · 2 · 1 som klistermärken på orden, ugglan höjer flaggan, och på "Wiii!" 21,9 sänker den den och båda raketerna lyfter |
| 21,9–36,3 | Refräng 1: racet (dramatik 2026-12-03) | `resan/` (finns, ny raket) | Båda raketerna sida vid sida genom de tre himlarna, en himmel per rad: kobolt ("glittrar så", glitterregnet), rosa ("Upp till månen"), rymden ("Hej, hej, månen!"). Ledningen byter: små byten på "glittrar så", i molnen drar hunden ifrån med en extra låga (kameran skakar lite) och katten blir förvånad; i kattens fönster (månen inte i bild) bestämmer den sig; hunden jublar i sitt fönster och ser katten komma; i en ny helbild (sångtid ca 31,4–32,5) kommer silverraketen ikapp med sin låga. **"Här kommer vi!": katten flyger över mållinjen en nos före.** Stjärnorna jublar |
| 36,3–56,0 | Vers 2: frågorna | `manen/` (finns, ändras) | Landningen 36,3–39,0: båda raketerna landar bredvid varandra, katten och hunden kliver ut i hjälm och tittar sig om på "Kan du hitta silver?". **Sked 39,9:** skeden i koppen på filten blänker (finns i koden). **Mynt 45,0:** **skattkistan** i kratern (i stället för ringasken) öppnar sig, mynten blänker och gnistrar. **Medalj 49,5:** en stjärna från mållinjen singlar ner med **två silvermedaljer** och hänger en på var och en, närbild på kattens medalj 52,3. Ringen och `ringTass` tas bort. Tyst takt efter frågorna: frågan över en vid bild, svaret på ett klipp till saken |
| 56,0–67,4 | Refräng 2: ärevarv | `refrang2/` (byggd 2026-12-03) | Kritövergång (silver) in. 9a båda lyfter från månen · 9b "glittrar så" 57,7: närbild på fönstren, medaljerna glittrar · 9c "Upp till månen" 58,85: ett varv runt månen, hunden efter på ett större varv · 9d "Hej, hej" 62,9: de vinkar till varandra (katten 63,4, hunden 64,3) · 9e "månen, här kommer vi!" 64,85: ner mot den skrattande månen. Kritövergång till mellanspelet på marken |
| 67,4–86,0 | Mellanspel: myntet | `racet-manen/mellan/` (byggd) | Katten och hunden hoppar av glädje (67,5), dunsen skakar kistan och ett mynt hoppar ur och rullar ner i hålet (68,2–70,4), båda ledsna, tittar ner i hålet. Hålet bubblar (76,3), antennerna tittar upp, rymdvarelsen reser sig med myntet på huvudet (77,0), hälsar med babbel (78,1), knyckar upp myntet i kistan (80,3), myntet blinkar tack (81,0), alla hoppar (82), den sjunker ner och vinkar med antennerna (83,7). Matchzoom in i myntet till discokulan på 86 |
| 86,0–106,0 | Danspaus och dansen | `discot/` (omtajmat 2026-12-03) | Matchklippet myntet → kulan 86,0, kameran drar ut på "Danspaus!", dans till 89,3. Varv 1 i grupp: klappa 89,3 · vinka upp mot kulan 91,4 · klappa 93,56 (lite närmare) · vinka 95,54. Varv 2 solon: katten klappar 96,7 · hunden vinkar 100,04 · ugglan klappar 102,54 · alla vinkar 104,83. "Klapp, klapp, klapp" är halvslag, mätta ur ljudet (90,30 · 94,77 · 99,25 · 104,00); takten 84,146 + n × 0,55928. Dansmärket byts på varje rad. Katten och hunden har medaljerna, bandet syns bakom halsen. Klipp till sista refrängen 106,0 |
| 106,0–126,6 | Sista refrängen | `slutet/` (omtajmat 2026-12-03) | Den gamla bilden mappad på nya tider. 09a halvbild med båda raketerna, närbild i fönstren 120,63, stjärnringen, båda flyger igenom, månen 09c (hunden till vänster). Medaljerna sitter på |
| 126,6–137,3 | Samlingen | `slutet/` | Fyra märken slås upp på sina ord och flyger till raden: **raket 127,21 · sked 129,45 · mynt 131,69 · medalj 133,92** (orden snäppta till takten). Kattens förvånade ansikte efter varje |
| 137,3–152,9 | Tagningens extra slinga | `slutet/` | Raden gungar på "glittrar så" (138,2 · 140,5), närbild på raden 141,6: **myntets märke studsar 141,75 och 143,99, medaljens 146,23**, "aj, aj" 148,46–149,9 får medaljmärket att vicka. Glitter längs raden 151,0, frysningen i det stora hoppet 152,2 |
| 152,9–161,0 | Hej då månen, hem | `slutet/` | Båda vinkar i fönstren (hunden speglar kattens vink), månen blinkar. "Nu åker vi hem igen!": nedfärden, ugglan väntar, silverspåret täcker 161,0 |
| 161,0–169,0 | Hemma | `racet-start/landning/` (byggd 2026-12-03, ../scen.js DEL 2) | Silverspåret öppnar sig över kullen 161,0, ugglan med flaggan tittar upp. Båda raketerna sjunker ner och landar mjukt (katten 163,2, hunden 163,45), ugglan viftar med flaggan. 163,9 båda fönstren: de vinkar med medaljerna på. 165,3 helbild: de går ut bakom var sin raket, 166,9 alla tre vinkar. 167,8 halvnära katten, medaljen glimtar 168,3. `kullen/landning/` (en raket) utgår |
| 169,0–172,5 | Kritirisen | `kritiris/` (omtajmad 2026-12-03, kullen ur ../racet-start/scen.js DEL 3) | Närbild på katten med medaljen, katten vänder sig mot tittaren 169,1–169,6, irisen 169,5–171,3 runt ansiktet med glimten, 1,2 s svart |
| 172,5–178,6 | Prenumerera | kortet (6,1 s, `produktion/youtube/prenumerera/`) | Sången spelar under. Kortet öppnar ur kritirisens svart och outrot öppnar med sin egen iris |
| 178,6–187,4 | Outro | `outro/` (omtajmat 2026-12-03, 8,8 s) | Som förut: irisen öppnar sig på papperet med ritintrots raket, alla tre tittar upp och vinkar 180,3 (katten och hunden med medaljerna), raketen lyfter, LILLA KRITAN poppar fram och gungar i den nya takten, silversvepet täcker till slutet 187,4 |

## Nytt som behövs

- **Hundens raket**: samma form som silverraketen, också i silver men i en annan ton (Sanna 2026-12-03): mörkare stålsilver med ljusa silverfenor och ljus nos, omvänt mot kattens. Turkos förut (`assets/rekvisita/hundraketen/aldre/raket-turkos.png`).
- **Startflaggan** till ugglan (i kod).
- **Mållinjen**: ett band av silverstjärnor (stjärnorna från `stjarndansen/` med ansikten i kod).
- **Skattkistan med silvermynt** (ersätter ringasken i kratern) och ett lösa mynt som rullar.
- **Rymdvarelsen** (i kod, `alienSvg` i `scener/racet-manen/scen.js`): mintgrön mask i tre ringar, runt huvud, två antenner med gula kulor, babblar med kaninens ordlösa babbel.
- **Silvermedaljen** med band, två stycken (katten och hunden), sitter kvar resten av filmen som ringen gjorde. Bandet är brett och går runt halsen: ändarna klipps vid kroppens siluett, ingen båge bakom halsen (Sanna 2026-12-03).
- **Märken**: mynt och medalj.
- Bort: ringen, `ringTass`, ringens märke, stjärndansen (koden finns kvar).

## Att kolla i örat

- Säger refrängen "månen" eller "molnen"? Whisper hörde "molnen" när den lyssnade på hela låten och "månen" i korta fönster.
- Den tysta takten efter "Kan du hitta silver?" är bara ca 1,5 s. Bilden klarar det med ett klipp.
- Första refrängen börjar 23,0 s in (receptet: högst 20 s). Det är bättre än förra tagningen (25,4), och nedräkningen är en lek.

## Ändringar 2026-12-03 (kväll)

- **Katten ensam efter racet** (`ENSAM` i `racet-manen/scen.js`, `refrang2/scen.js`, `slutet/scen.js`, `ENSAM2` i `racet-start/scen.js`): hundens raket syns liten och svänger iväg hem när katten landar på månen, katten är ensam på månen, i mellanspelet, i ärevarvet och i sista refrängen; i hemfärden och landningen väntar hunden på kullen med ugglan. Medaljen bara på katten (discot och outrot också).
- **Månen på en sida:** uppe till höger om raketen i racet, samlingen (flyttad), ärevarvet (en loop till vänster om månen i stället för ett varv runt den) och refrängen.
- **Månen och stjärnorna ljust smörgula** (filtret `#gulare` i `varld.js`).
- **Kattens svans i kod** (`KATT_SVANS` i `varld.js`), som 047:s kodsvans spegelvänd: jämn S-båge med rund gräddvit spets.

## Utan hund och utan andra raket (Sanna 2026-12-03, sent)

"Skip the dog and second rocket overall and go back to the first scenes we made with cat and then inside control room."

- **Början som förut:** ritintrot 0–12,4 · kullen DEL 1 12,4–19,27 (hålet, katten går in och tittar upp; på "Kom, nu åker vi!" glad och in bakom raketen, vinkar i fönstret; `G1` i `kullen/scen.js` gör om till gamla sångtiden) · cockpit 19,27–21,3 (3 · 2 · 1 på 19,5 / 20,2 / 21,0, knappen på "ett") · den ensamma resan 21,3–36,3 (incheckade versionen, `KARTA` ny → gammal; månen uppe till höger). `racet-start/` (starten med flaggan) är inte med i filmen längre.
- **Ingen hund någonstans:** ingen raket som svänger hem vid månen (`racet-manen`), discot med katten och ugglan (katten solo 96,7, ugglan solo 100,04, båda klappar 102,54 och vinkar 104,83), ugglan väntar ensam hemma i slutet och i landningen, outrot med katten och ugglan.
- Racets resa (två raketer, ledningsbyten) sparad i `scener/resan/aldre/scen-racet.js`; `racet-start/` har kvar starten med flaggan.
- Titeln tillbaka till **Silversången** (Sanna 2026-12-03), i introt, README och YouTube-titeln.
