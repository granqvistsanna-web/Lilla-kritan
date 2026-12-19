# 101 Var är mamma? – utkast 2: läget (uppdaterat 2026-12-19, kameran inlagd)

Utkast 2 är samma berättelse, repliker, tider och ljud som utkast 1 (`../storyboard/rader.mjs`, läses bara). Bara bilden är ny.
Stilen heter **Dis och motljus** och står i [`format/dinoaventyr-bildstil.md`](../../../format/dinoaventyr-bildstil.md).

## Det som är gjort

- **Skissen** `skiss/index.html`: tre riktningar med tre nyckelbilder var, utkast 1 bredvid. Sanna valde **3 Dis och motljus** (19/12).
- **Världen** `varld.js`: himmel med sol till vänster och tre stora moln, kullar, ängen i lager med gläntor, solstrålar, ljusfläckar, frön, skuggor, oskarpa blad i förgrunden och utsikten från stenen. Riktning c är standard.
- **Träden** är mycket högre (Sanna: *"make trees much higher"*): lång stam, kronan ryms i helbilden.
- **Vattenfallet** är putsat (Sanna: *"polish waterfall"*): två steg med klipphylla, tre vita band, strimmor som faller, skum, ringar i dammen, glitter, en glänta framför fallet och en bäck ner mot ängen.
- **Figurerna** `scen.js` (`RITARE`, `iBild`): alla figurer går samma väg. Tunn pappersvit kant med kritkorn (Sanna: *"reduce the sticker effect"*), ljuskant mot solen, svalare skuggsida, svagt sken bakom och svag line boil (2,5 px, ny brusbild 6 gånger/s).
- **Hjälten** ritas ur den delade riggen, som i utkast 1 sedan 19/12 (sitter i rad 25–27, framvy när den vänder sig). **Familjen** går sedan 19/12 genom samma rigg med egna lager och mått (`lager2/figurer/<id>/matt.json`): mamma, s1 = syskon-1 (gul, rund), s3 = syskon-2 (blå, smal). Två syskon, lika stora som hjälten (Sanna 19/12: *"lets just keep 2 siblings"*, *"same size as pink dino"*); det tredje syskonet (s2) är borttaget. Alla får samma ögon, mun, näsborrar och kinder ur riggen (munnen kortad och lyft till hjältens storlek, `munform` i `figurer/klipp.py`). Den gula har nacken nerdragen bakom kroppen (`fyll`), annars syntes en glipa. Familjen står på x 330/620/900/1230, och närbilderna i rad 04–07 är omräknade så att hjälten är kvar i bild. **Vridna huvuden** (Sanna 19/12, *"Rigga in dem i familjen"*): varje figur har ett tomt huvud vridet tre kvart åt vänster (`figurer/<id>/huvud-vriden.png`, ur `huvud-vriden-sanna*.jpg`; blå tagning 1, längre nos som sidohuvudet). Sedan Sannas *"use the turned heads as the default heads … all the time"* (19/12) har familjen alltid det vridna huvudet: en sluten form skild från halsen, som hjältens. Sidohuvudet ligger kvar som reserv. Ansiktet har egna mått (`VRID` i `matt.json`). Mamma har inga rosa kinder (`utanKind`). Kontaktark: `kontaktark-familj.jpg`.
- **Triceratopsen** ritas ur sin egen rigg sedan 19/12: `assets/karaktarer/triceratopsen/tri-docka.js` är `gang.html`:s rigg i canvas (samma delar, ansikte och gång). Gången räknas ur sträckan hon gått (`pose.wx`), så fötterna som bär står still på marken även när farten ändras; hon går baklänges i rad 27. Radernas pose-fält: `huvud` (minus = huvudet ner mot marken som i ätandet, −14 = hela vägen), `nick`, `skaka`, `skutt`, `lut`, `svans`, `blick`, `mun`, `tugg`, `blad` (ett blad hänger ur munnen) och `horn` (rad 21: pannhornen vickar för 1 och 2, nosen lyfts för 3). Rad 21:s glimtar ligger på hornen (`Tri.HORN`) och räknas om med kamerans läge när bilden ritas (`glimtVarld`; förut räknades de med förra bildrutans kamera). Höjden `H.tri` 430 är kvar (huvudets topp till fötterna, 1,3 gånger hjälten). Ansiktet putsat 19/12 som hjältens: lite mindre varmt mörkbruna ögon med två glansprickar, en mun som smalnar mot mungiporna och en liten öppen mun med tunga när hon är glad (`mun: 'glad'`). Kontaktark rad 18–40: `kontaktark-tri.jpg`. Snabbfilmen 19/12: QA ren. Täta bilder (6/s) i rad 18, 19, 22, 27, 37 och 38: inget går genom något. **Att titta på:** i rad 37 går hjälten tätt framför triceratopsens bröst (hon är bredare än den gamla dockan), och syskon-2 (s3) är också blått, så två blå dinor står i samma bilder.
- **Stildokumentet** `format/dinoaventyr-bildstil.md` (158 rader), länkat från `format/README.md` och `format/kritans-dinoaventyr.md`.
- **Rad 41–42** (ropet vid vattenfallet) har en långsam inåkning mot berget (`KAM41`).

## Det som inte är gjort

1. ~~Kamerapasset~~ **inlagt 19/12** (planen nedan; avvikelserna står under rubriken). Inga figurer står längre halvt i bild i mittbilderna.
2. **Filmen** renderas med `--snabb` (`film/utkast-2.mp4`), inte granskad av Sanna.
3. **QA** körd 19/12 på `--snabb`-filmen: inga fel (line boil mäts bara i 30 fps). Täta bilder (6/s) i rad 22, 28, 29, 32 och 37: inget går genom något. **Att titta på:** i rad 28 är den lilla stenen så liten att hjältens fötter ser ut att sväva ovanför den när den står på den. Kontaktark mitt i varje rad: `kontaktark-mitt.jpg`.
5. **Små saker:** några stenar i ängen saknas. Trollsländans vingglimt finns men är inte granskad i rörelse. Line boilen är bara sedd i stillbilder.

## Kända frågor

- **Stenarna** (`ritaSten`) har sin gamla inbakade kant och ingen line boil. De går inte genom `iBild`.
- **Kartans dino** (`DINO_DATA`) ritas med den gamla dockan, inte hjälteriggen.
- **Närbilder** förstorar grästuvorna 3–4 gånger. Kontrollera att de inte ser suddiga ut.
- **Öppningen** har mamma på 48 % av bildhöjden vid zoom 1 (regeln säger 40 % ± 5). Familjen är olika stor, så en av dem hamnar alltid utanför.
- ~~Hjälten och syskonen har olika ögon~~ löst 19/12: hela familjen ritas ur riggen. Utkast 1 har kvar de gamla.
- **Familjen sitter inte** i någon rad. Riggens sittande lår (`LAR0`) har hjältens mått: på familjen syns låret som en boll (provarket). Rättas när en rad behöver det.
- **Den blå** har en liten ljus skarv där hjältens lånade svans möter kroppen.
- **Triceratopsen i rad 20–21:** detaljbilden (zoom 2,7) skär av pannhornens spetsar, så glimtarna för 1 och 2 sitter på hornens nedre del. Vill Sanna se hela hornen när de räknas behöver kameran i rad 20–21 gå lite längre ut eller högre upp.
- **Triceratopsen är himmelsblå** sedan 19/12 (Sanna valde blå bland fyra förslag). Delarna i `cut/` är omfärgade och har 4 px vit kant i riggen (förut 10), ungefär lika tunn som hjältens.

## Kameraplanen (inlagd 19/12)

Avvikelser från planen: rad 04 och 06 närbild på x 290, y 650 (annars syns ett syskons svans i hörnet). Rad 07 är hela familjen som rad 05 (x 852, y 589, zoom 1,22), trollsländan flyger in till hjälten. Rad 18 detalj på x 1010, y 520 (vid x 1040/500 syntes hjältens halva huvud). Rad 25 åker in långsamt till 1,42 mellan 1,0 och 3,4 s, rad 26 står kvar där. Rad 27 åker ut till tvåbilden med stenarna (x 800, y 660, zoom 1,2) medan triceratopsen går undan, rad 28–31 står där, rad 32 lyfter till x 840, y 600, zoom 1,3 i hoppet, rad 36 fortsätter därifrån. Rad 37–40 är oförändrade (såg bra ut).

Mått för hjälten (höjd 330): helbild zoom 1,31 och kamera-y 620, halvnära 1,96 och 652, närbild 3,76 och 696. Räkna med `verktyg/utsnitt.js`.
Ingen figur får stå halvt i bild. Syskonen står så tätt att en bild antingen har bara hjälten (närbild) eller hela familjen (zoom högst 1,25).

| Rad | I dag | Plan |
|---|---|---|
| 01–02 | helbild, zoom 1 | behåll; svag inåkning 1 → 1,05 i rad 02 |
| 03 | åker in till 1,35, hjälten halvt i bild | hela familjen: x 850, zoom 1 → 1,22, långsammare |
| 04, 06 | halvnära med syskon halvt i bild | närbild på hjälten (x ca 300, y 690) |
| 05 | zoom 1,15 | ropet: hela familjen, x 852, y 589, långsam inåkning 1,14 → 1,22 |
| 07 | zoom 1,8, syskon halvt i bild | hela familjen eller bara hjälten; prova |
| 08 | helbild, glider | behåll |
| 09 | zoom 1,7 | halvnära, hjälten på 60 % (tittar åt vänster): x 182, y 652 |
| 10 | åker in 1,35 → 1,75 | helbild med svag inåkning 1,31 → 1,45 |
| 11 | zoom 1,75 | ropet: halvnära, x 378, inåkning 1,87 → 2,0 |
| 12 | utsikten, åker in | behåll |
| 13–14 | zoom 1,75 | halvnära (x 378, y 652); rad 14 lyfter 500 px mot himlen för kartan |
| 15 | följer, zoom 1,5 | helbild som följer (zoom 1,31, y 620) |
| 16 | zoom 1,5 | halvnära, x 538 |
| 17, 19, 22–24 | zoom 1,2–1,3 | tvåbild: x 720–756, y 594–606, zoom 1,2–1,25 |
| 18 | samma som 17 | detalj på hornen över gräset: x 1040, y 500, zoom 2,5 → 2,7 |
| 20–21 | zoom 2,5, hjälten halvt i bild | detalj på triceratopsens huvud: x 1010, y 640, zoom 2,7 |
| 25–26 | åker in till 2,1 | långsam inåkning till x 650, y 642, zoom 1,42 (triceratopsen hel i bild) |
| 27–32 | zoom 1,3–1,4 | inte planerat: stenarna står på x 640 och 840 |
| 33–35 | utsikten | behåll |
| 36–40 | zoom 1,15–1,3 | inte planerat |
| 41–42 | klart | hjälten till vänster, berget till höger, inåkning 1,27 → 1,36 |

## Nästa steg, i ordning

1. ~~Kameraplanen~~ klar. ~~Stillbild mitt i varje rad~~ klar.
3. Rendera hela filmen: `bash verktyg/rendera-plats.sh node avsnitt/101-var-ar-mamma/utkast-2/bygg.mjs --snabb`
4. Kör `bash verktyg/qa-film.sh avsnitt/101-var-ar-mamma/utkast-2/film/utkast-2.mp4` och titta på täta bilder runt varje beröring (stenarna, bladet, hoppet upp på stenen).
5. Visa filmen och kontaktarket bredvid utkast 1 för Sanna.
6. Slutrendering i molnet först när Sanna har godkänt.

## Så körs det

```bash
node avsnitt/101-var-ar-mamma/utkast-2/bygg.mjs --stillbilder 02+3.4,41+3.7,34+1.0 --r c
```

`41+3.7` betyder 3,7 s in i rad 41. `--r a|b|c` väljer riktning (c är standard). Bilderna hamnar i `stillbilder/`.

## Triceratopsens huvudvinklar (19/12)
- Sannas Flow-ark `assets/karaktarer/triceratopsen/huvuden/ark.jpg` klipps med `huvuden/bygg.py` (mått i `huvuden/vyer-spec.json`) till `cut/vy-{tre,profil,ner}-{huvud,krage,horn}.png` och `vyer.json` (ögon, mun, kinder per vinkel). Kragen i kragens mörkare blå, framför kroppen och bakom huvudet; pannhornen eget lager ovanpå huvudet.
- `pose.vy` väljer vinkel, byts bara vid klipp (ingen övertoning): rad 22 och 38–39 `ner` (äter), rad 37 `profil` (går). Övriga rader har framhuvudet.
- Arket har också framifrån-vinklar (bit 8–11) som inte används.
- Hjältens framvy är avstängd (Sanna 19/12: övergången till framifrån såg inte bra ut).
