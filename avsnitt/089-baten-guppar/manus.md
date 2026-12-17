# Avsnitt 089 – Båten guppar (Kritans musik)

Åttonde filmen i **Kritans musik**, efter receptet [`format/kritans-musik.md`](../../format/kritans-musik.md), sorten **vi åker**. Sanna valde båten med pandan och valen 2026-12-16. Pandan seglar ut från bryggan i en gul segelbåt, små fiskar hoppar, något stort och blått syns i vågorna, och upp kommer valen och sprutar en fontän. Sedan följer valen med hem till bryggan.

## Status

| Grind | Status |
|---|---|
| 0 · Sångtext och plan | ✅ Sanna 2026-12-16 (*"Ja, godkänd"*). Valens storlek avgjord 2026-12-16: 1,95 lång, från sidan |
| Sången | ✅ Sannas tagning 2026-12-16 (Suno-filen hette *Väx*), `sang.m4a` (original `sang-original.mp3`), 1:58, oförändrad. Hela texten sjungs i ordning. **89 slag per minut** (inte 100 som i stilen), jämn takt, en rad är fyra slag. 11,3 s musik före första ordet, 4,7 s musik efter refräng 1 (0:33–0:37), mellanspelet 10,8 s (1:11–1:22), *Alla nu* drar ut till 1:45 och sedan 12 s dansmusik som klingar ut till 1:57. Uppmätt i `storyboard/takt.mjs`. **Lyssna på** 1:03: whisper hör *dyken ner*, ska vara *dyker ner* |
| 1 · Körprov | ✅ Sanna 2026-12-16 (*"Ja, bygg vidare"*), med fyra ändringar: tydligare öar, pandan blåser på *blåsa* (andas in, runda kinder, puffar till seglet), flytande rörelse i takt (lk-figur 3c) och pandan en aning åt höger (x 660 i båtens ruta) |
| 2 · Förhandsvisning | ⏳ väntar på Sanna (2026-12-16): hela sången, `scener/havet/havet.mp4` (`--snabb`), på feedbacksidan som 089. Titeln i himlen och Fia, bryggan, hoppet i båten, seglet hissas, repet, fiskarna, plasket, ryggen under ytan och i vågorna, valen vinkar, dyker och sprutar, dropparna på nosen, valens fyra hopp i mellanspelet, refräng 3 med båda, hem till bryggan, vinka, kritringen. Valen är 0,5 hög (pandan 0,4), ca 1,25 gånger större |
| 2 · Omgång 2 (Sannas tio punkter 2026-12-16) | ⏳ förhandsvisningen väntar på Sanna: land vid båda bryggorna (gräsbacke, sandkant, kulle med rött hus och träd), två rader kullar längs hela horisonten, repet med ögla som dras in i båten på *tre*, armarna syns alltid (`armarna()` lägger om dem efter riggens `rita()`, som annars gömmer dem mellan 26 och 80°), ny dans på slaget även i musiken efter refräng 1 (`DANSER`, `dansen()`), skuggan simmar åt höger med huvudet först, och en kamera som i 087 (`SK` i `havet.js`) som alltid åker lite runt båten. Valen är ny, från sidan och 1,95 lång, alltså dubbelt så lång som båten (form B), se "Valen från sidan" |
| 2 · Omgång 3 (Sanna 2026-12-17) | ⏳ förhandsvisningen väntar på Sanna. *"Looks nicer overall but lets make it a bit more calm, and more minimal clean lines in bg. maybe wind is blowing sail not mouth"*, *"maybe water can be improved"*, *"i think bg hill should be a bit higher"*, *"look for issues"*, *"polish and improvements"*. **Bakgrunden:** två rena rader kullar i långa linjer (0,52 och 0,29 höga) i stället för öar och tre lager med korsande vita kanter, ett träd vid huset, tre moln och solen som driver ihop. **Vattnet** (gjort om tre gånger under dagen: *"make water a bit more calm lines"*, *"less lines too"*, *"a bit too much going on"*, *"water can be curved but less small curves waves"*): ljusare bort mot horisonten och djupare nära, fyra breda ljusa stråk i långa kurvor, bara fyra långa flacka vågstreck per ruta, och vågkammarna är långa mjuka dyningar (två vågor per ruta, förut tio små uddiga bågar), den i förgrunden ton i ton utan kantlinje. **Vinden:** två vita kritstreck med lock blåser in bakom seglet på varje *blåsa*, pandan blåser inte längre utan tittar upp på seglet. **Lugnare:** tre bilder per refräng i stället för fyra (*blåsa … fort, fort, fort* är en enda glidning in), alla varv runt båten 65 % (`LUGN`), mindre gung i båten och dansen, två valhopp i mellanspelet i stället för tre. **Fel som rättades:** fjärilen flög framför titelns bokstäver (0:04), ett moln låg över solen från 1:00, valen stack in som en strimma i kanten på *blåsa* i refräng 3, bryggans hörn i slutbilden, vågkammen stod tvärs över sanden, fjärilen var ute ur bild när pandan vinkade till den |
| 3 · Slutrendering | – |

## Kort

| | |
|---|---|
| **Sort** | vi åker: havet rullar åt vänster och båten står nästan still i bild. Kopiera från 082/083 |
| **Figur** | pandan ([`pandan-pim`](../../karaktarer/pandan-pim.md), riggen i `cut-tunn/`), sittande i båten |
| **Vän** | valen ([`valen-vilma`](../../karaktarer/valen-vilma.md), riggen finns), som kommer halvvägs |
| **Saken** | [`segelbat-gul`](../../rekvisita/segelbat-gul.md): gult skrov, brun mast, rött segel, delad i tre delar. Sanna valde tagning 2 2026-12-16. Masten och seglet flyttas ca 200 px framåt så att pandan får plats akter om masten (provbild `provbild/pandan-i-baten.jpg`). Pandan i den större storleken, 900 px hög i båtens 2048-ruta, masten och seglet 250 px framåt (Sanna 2026-12-16: först *"Den mindre"*, sedan *"den större"*) |
| **Plats** | havet, med bryggan ([`bryggan-v2`](../../rekvisita/bryggan-v2.md)) i början och slutet. Himlen och sjön ur [`sjon-v2`](../../bakgrunder/sjon-v2.md) i Kritans musiks dagsljus |
| **Refrängens krok** | *Guppa, guppa* |
| **Det som förändras** | refräng 1 är pandan ensam ute på havet, i refräng 2 syns valens rygg i vågorna bakom båten (barnet ser den, pandan ser den inte), och i refräng 3 simmar valen bredvid och gör samma koreografi |
| **Mellanspelet** | valen hoppar i en båge över vågorna på basens slag och pandan dansar i båten |
| **Stora ögonblicket** | valen sprutar en hög fontän på *sprutar* och dropparna landar på pandans nos på *blöt om nosen* |
| **Intro** | titeln **Båten guppar** i himlen. Fia fjäril (ur `cut-slat/`) leder kameran ner till bryggan där pandan står |
| **Titelns färg** | gul `#F5B82E`, som skrovet *(förslag)* |
| **Nytt att göra** | 1) ✅ segelbåten (2026-12-16), 2) havet som rullar och fontänen i kod |

## Refrängens koreografi

Samma varje gång, och den går att göra sittande.

| Rad | Pandan | Barnet |
|---|---|---|
| *Guppa, guppa, upp och ner* | guppar en gång på varje *guppa*, sträcker sig upp på *upp* och hukar på *ner* | studsar i soffan |
| *vågor, vågor, fler och fler* | armen går som en våg framför magen, en våg på varje *vågor* | gör vågor med handen |
| *Blåsa, blåsa, segel stort* | vinden blåser: två vita vindstreck kommer bakifrån in i seglet, som buktar ut på varje *blåsa*. Pandan tittar upp på seglet och öronen blåser framåt (Sanna 2026-12-17: *"wind is blowing sail not mouth"*) | blåser |
| *båten seglar fort, fort, fort!* | lutar sig framåt tre gånger, en på varje *fort* | klappar knäna tre gånger |

Båten guppar med på varje *guppa*. I refräng 3 gör valen samma sak med fenorna.

## Sångtexten

Egen text och egen melodi. Det är äkta rim på varje radpar (*hopp/topp*, *tre/se*, *ner/fler*, *stort/fort*, *två/blå*, *där/här*, *vän/igen*, *hurra/bra*, *in/fin*, *du/nu*), och ingen rad slutar på *så*.

```
[Intro]

[Verse]
Hoppa ner i båten, hopp!
Hissa seglet högt i topp!
Knyt upp repet, ett, två, tre,
ut på havet, kom och se!

[Chorus]
Guppa, guppa, upp och ner,
vågor, vågor, fler och fler!
Blåsa, blåsa, segel stort,
båten seglar fort, fort, fort!

[Verse]
Små, små fiskar, en och två,
hoppar över vågen blå!
Plötsligt plask! Vad var det där?
Något stort och blått är här!

[Chorus]
Guppa, guppa, upp och ner,
vågor, vågor, fler och fler!
Blåsa, blåsa, segel stort,
båten seglar fort, fort, fort!

[Bridge]
Upp kom valen, hej, min vän!
Dyker ner och upp igen!
Vattnet sprutar högt, hurra!
Blöt om nosen, det var bra!

[Instrumental Break]

[Final Chorus]
Guppa, guppa, upp och ner,
vågor, vågor, fler och fler!
Blåsa, blåsa, segel stort,
båten seglar fort, fort, fort!

[Outro]
Hem till bryggan, segla in,
båten guppar, gul och fin!
Valen vinkar: hej då, du!
Vinka med oss, alla nu!

[End]
```

## Stilen

Samma sångerska som 084–088, men med havskänsla: steeltrummor och ukulele *(förslag)*.

```
Swedish children's song with a sunny, lilting calypso-pop groove, 100 BPM, 4/4, gentle rocking bounce like a boat on small waves, soft steel drums, plucked ukulele, round warm bass, light shaker and congas, snappy light drums and handclaps. Short instrumental intro of about ten seconds. One female vocalist only, solo lead from start to finish, warm, smiling and playful, very clear Swedish diction, simple melody without long runs, no choir, no backing singers, no children's voices. Same catchy melody in every chorus and the same melody in every verse, easy for toddlers to sing along. The instrumental break is about 15 seconds, a danceable groove without singing. Same steady tempo all the way, full band through the whole song without sudden stops, warm ending where the last chord rings out.
```

## Bild för bild

Sångens tider står i `storyboard/takt.mjs` (`DELAR`, `ORD`): vers 1 0:11, refräng 1 0:22, vers 2 0:37, refräng 2 0:48, bryggan 1:00, mellanspelet 1:11, refräng 3 1:22, slutet 1:33, utklang 1:45.

| Del | Sången | Bilden |
|---|---|---|
| Intro | musik | Himlen och titeln. Fia fjäril flyger ovanför titeln och leder kameran ner till bryggan där pandan står bredvid den gula båten |
| Vers 1 | Hoppa ner i båten, hopp! | Pandan skuttar ner i båten på *hopp*. Båten gungar till och sätter sig |
| | Hissa seglet högt i topp! | Seglet åker upp längs masten och kameran följer det till *topp* |
| | Knyt upp repet, ett, två, tre | Närbild på pålen: pandan drar i repet på *ett, två, tre* och det släpper |
| | ut på havet, kom och se! | Helbild: båten glider ut och bryggan går ut ur bild åt vänster. Havet börjar rulla |
| **Refräng 1** | Guppa, guppa … | Koreografin, ensam på öppet hav. Tre bilder, klipp på radens början: nära pandan (*guppa*), högt över vågorna (*vågor*), och en lång glidning in mot pandan, vinden och seglet (*blåsa … fort, fort, fort*) |
| Vers 2 | Små, små fiskar, en och två | En fisk hoppar över vågen på *en* och en till på *två* ([`fisk-orange-v2`](../../rekvisita/fisk-orange-v2.md)) |
| | hoppar över vågen blå! | Båda fiskarna i en båge framför båten och ner i vattnet |
| | Plötsligt plask! Vad var det där? | Ett plask bakom båten på *plask*. Pandan vänder huvudet dit och tittar nyfiket, men där syns bara ringar på vattnet |
| | Något stort och blått är här! | En stor blå rygg glider förbi under ytan. Pandan blir förvånad |
| **Refräng 2** | Guppa, guppa … | Samma koreografi. Valens rygg syns i vågorna bakom båten på *fler och fler*, men pandan tittar åt andra hållet |
| **Bryggan** | Upp kom valen, hej, min vän! | Valen kommer upp bredvid båten på *upp* och vinkar med fenan på *hej* |
| | Dyker ner och upp igen! | Valen dyker på *ner* och kommer upp på andra sidan på *upp* |
| | Vattnet sprutar högt, hurra! | **Stora ögonblicket:** en hög fontän ur blåshålet på *sprutar*. Kameran följer fontänen upp och sedan ner igen. Pandan jublar med armarna uppe på *hurra* |
| | Blöt om nosen, det var bra! | Närbild: dropparna landar på pandans nos, pandan blinkar och skrattar. `jippi-4` efter *bra* |
| Mellanspel | musik | Valen hoppar i en båge över vågorna på basens tunga slag, med ett plask när hon landar, sedan dansar pandan i båten i närbild (armarna i tur och ordning, sedan båda uppe) medan valen är under vattnet, och det största hoppet ligger före refräng 3. Två hopp, inte tre (lugnare, 2026-12-17) |
| **Refräng 3** | Guppa, guppa … | Koreografin. Båda gör den, och valen sprutar en liten puff på varje *fort*. Båten är på väg hem |
| Slut | Hem till bryggan, segla in | Bryggan kommer in från höger och båten glider fram till den |
| | båten guppar, gul och fin! | Helbild på båten vid bryggan, där den guppar i takt |
| | Valen vinkar: hej då, du! | Valen vinkar med fenan till pandan |
| | Vinka med oss, alla nu! | Pandan och valen vinkar till barnet |
| Utklang | musik | Pandan dansar och gör ett sista skutt. Valen dyker ner. Ca 3 s vinkande och sedan kritringen runt pandans ansikte |

## Att se upp med

- **Valen i vattnet:** hon ligger i vattnet med en egen våg längs kroppen och simmar, dyker och hoppar alltid bakom båten, aldrig genom den.
- **Pandan sitter i båten:** båtkanten ligger framför pandans mage och bara överkroppen syns. Armarna hänger fritt, i en bit, och inget går genom relingen. När pandan skuttar ner i båten landar pandan i den, inte genom den.
- **Båten guppar och lutar lite** med vågorna men vänds aldrig. Vågorna rullar lika fort som båten seglar. Kullarna på horisonten går långsammare och himlen står nästan still (som 082:s land). Solen driver med molnen, så att inget moln glider in framför den.
- **Vitt mot vitt:** pandan har vit päls framför seglet. Därför ett rött segel i stället för ett vitt, så att pandans vita kant syns.
- **Rena linjer i bakgrunden** (Sanna 2026-12-17): två rader kullar, inga öar, inga kanter som korsar varandra. Vattnet får ha kurvor, men långa och stora: få vågstreck, breda stråk och långa dyningar, inga små krusningar eller uddiga små vågor.
- **Vattnet har kritstreck, himlen är slät** (087). Neutralt dagsljus (`DAGSLJUS`), ingen gul ton, inga gnistor.
- **Fontänen** är vatten i kod: en vit och ljusblå pelare och droppar. Ingen regnbåge, för den fanns redan i 087.
- **Inget klipp där någon har bytt plats:** valen syns i bild när hon dyker under båten och kommer upp på andra sidan, eller så gör kameran en glidning. Det blir aldrig ett klipp.
- **Studera förlagorna:** 006 Orangea sången v2 (båten, bryggan och sjön i v2) och 070 Turkosa ubåten (havet) innan något byggs.
- **Lyssna på tagningen:** *guppa* har vi inte prövat i Suno. Låter det fel byter jag till *Hoppa, hoppa*.

## Valen från sidan (B, Sanna 2026-12-16)

Sanna: *"whale should be huge"*, *"we need new whale a version from the side"*, och av tre former (A rund, B lång, C böjd) valde hon **B**. Valen är 1,95 enheter lång, ungefär dubbelt så lång som båten (pandan är 0,4 hög). Bilderna ligger i [`valen-vilma/sida/`](../../assets/karaktarer/valen-vilma/sida/). Den gamla valen framifrån är orörd men används inte här.

**Riggen** (`storyboard/valen-sida.js`): hela valen är en enda bild på ett nät som böjs längs en ryggrad. Inga lösa delar och inga skarvar. Rörelsen är liten i huvudet och störst i stjärtfenan, och den kommer dit lite senare. Fenan går fortare ner än upp, ett tag på två slag. `lage({ x, y, z, rot, flax, kraft, boj, sida })` ställer valen (`sida: -1` speglar henne), `ansikte(blink, glad)` ritar ögat, `blas()` ger blåshålets plats så att fontänen följer med.

**Hennes väg** (`valLage()` i `havet.js`), alltid bakom båten: skuggan i vers 2 har hennes form, ryggen syns bakom båten i refräng 2, upp till vänster på *upp kom valen*, nos och stjärt upp på *hej*, dyker och kommer upp till höger med nosen mot pandan, fontänen, två hopp över båten i mellanspelet (båten gungar till när hon landar), refräng 3 till vänster, stjärtfenan vinkar hej då, och ett sista dyk i utklangen. Hon vänds bara under vattnet.

## Ljud

Sången ska vara starkast. Svaga effekter: ett skvalp när pandan skuttar i båten, ett litet plask för varje fisk, ringar på vattnet efter *plask* (ordet sjungs, så det blir ingen plask-effekt där), ett pys och sedan ett regn av droppar vid fontänen, `jippi-4` efter *bra* och måsar långt bort i introt.
