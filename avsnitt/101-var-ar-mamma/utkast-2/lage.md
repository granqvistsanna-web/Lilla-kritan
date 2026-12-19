# 101 Var är mamma? – utkast 2: läget (pausat 2026-12-19)

Utkast 2 är samma berättelse, repliker, tider och ljud som utkast 1 (`../storyboard/rader.mjs`, läses bara). Bara bilden är ny.
Stilen heter **Dis och motljus** och står i [`format/dinoaventyr-bildstil.md`](../../../format/dinoaventyr-bildstil.md).

## Det som är gjort

- **Skissen** `skiss/index.html`: tre riktningar med tre nyckelbilder var, utkast 1 bredvid. Sanna valde **3 Dis och motljus** (19/12).
- **Världen** `varld.js`: himmel med sol till vänster och tre stora moln, kullar, ängen i lager med gläntor, solstrålar, ljusfläckar, frön, skuggor, oskarpa blad i förgrunden och utsikten från stenen. Riktning c är standard.
- **Träden** är mycket högre (Sanna: *"make trees much higher"*): lång stam, kronan ryms i helbilden.
- **Vattenfallet** är putsat (Sanna: *"polish waterfall"*): två steg med klipphylla, tre vita band, strimmor som faller, skum, ringar i dammen, glitter, en glänta framför fallet och en bäck ner mot ängen.
- **Figurerna** `scen.js` (`RITARE`, `iBild`): alla figurer går samma väg. Tunn pappersvit kant med kritkorn (Sanna: *"reduce the sticker effect"*), ljuskant mot solen, svalare skuggsida, svagt sken bakom och svag line boil (2,5 px, ny brusbild 6 gånger/s).
- **Hjälten** ritas ur den delade riggen, som i utkast 1 sedan 19/12 (sitter i rad 25–27, framvy när den vänder sig). Familjen och triceratopsen är kvar i den färgade kopian `../utkast-1/dino-docka.js`.
- **Stildokumentet** `format/dinoaventyr-bildstil.md` (158 rader), länkat från `format/README.md` och `format/kritans-dinoaventyr.md`.
- **Rad 41–42** (ropet vid vattenfallet) har en långsam inåkning mot berget (`KAM41`).

## Det som inte är gjort

1. **Kamerapasset.** Alla rader utom 41–42 har utkast 1:s kamera. Planen står nedan.
2. **Filmen.** Ingen film är renderad, bara stillbilder (`stillbilder/`).
3. **QA.** `qa-film.sh` är inte körd. Ingen kontroll av att inget går genom något (täta bilder, 6 per sekund, runt varje beröring).
4. **Kontaktark** bredvid utkast 1.
5. **Små saker:** några stenar i ängen saknas. Trollsländans vingglimt finns men är inte granskad i rörelse. Line boilen är bara sedd i stillbilder.
6. **Inget är committat.** `utkast-2/`, `format/dinoaventyr-bildstil.md` och de två länkraderna ligger ocommittade.

## Kända frågor

- **Stenarna** (`ritaSten`) har sin gamla inbakade kant och ingen line boil. De går inte genom `iBild`.
- **Kartans dino** (`DINO_DATA`) ritas med den gamla dockan, inte hjälteriggen.
- **Närbilder** förstorar grästuvorna 3–4 gånger. Kontrollera att de inte ser suddiga ut.
- **Öppningen** har mamma på 48 % av bildhöjden vid zoom 1 (regeln säger 40 % ± 5). Familjen är olika stor, så en av dem hamnar alltid utanför.
- **Hjälten och syskonen** har olika ögon (hjälteriggen har blanka ögon, kopian enkla). Det är samma i utkast 1.

## Kameraplanen (inte inlagd i koden)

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

1. Lägg in kameraplanen i `ROW` i `scen.js` och planera rad 27–32 och 36–40.
2. Rendera en stillbild mitt i varje rad och titta på alla 43 i ett ark. Rätta de som är fel.
3. Rendera hela filmen: `bash verktyg/rendera-plats.sh node avsnitt/101-var-ar-mamma/utkast-2/bygg.mjs --snabb`
4. Kör `bash verktyg/qa-film.sh avsnitt/101-var-ar-mamma/utkast-2/film/utkast-2.mp4` och titta på täta bilder runt varje beröring (stenarna, bladet, hoppet upp på stenen).
5. Visa filmen och kontaktarket bredvid utkast 1 för Sanna.
6. Slutrendering i molnet först när Sanna har godkänt.

## Så körs det

```bash
node avsnitt/101-var-ar-mamma/utkast-2/bygg.mjs --stillbilder 02+3.4,41+3.7,34+1.0 --r c
```

`41+3.7` betyder 3,7 s in i rad 41. `--r a|b|c` väljer riktning (c är standard). Bilderna hamnar i `stillbilder/`.
