# 113 Borsta tänderna: visuell granskning (25/12)

Gjord av sessionen "Visuella förbättringar och animationer" på Sannas fråga (*"look for visual improvements, aim for stunning animation and visuals"*), på `113-forhandsvisning-tandkram.mp4` (960×540) och `fframes/src/video.rs`. Ljud och full upplösning är inte kontrollerade. **Alla tio punkter är gjorda i v3, se sist.**

## Rätta först
1. **Tittut-posen läses fel (2:22–2:34).** Zebrans armar försvinner mot den vita kroppen, så bara de svarta klövarna syns som ett mörkt V på mulen, som en sur mun. Lejonets korsade tassar ser ut som en mustasch. Bara alligatorn ser ut att hålla för munnen. Klövar och tassar ska ligga platt bredvid varandra under nosen, inte korsade.
2. **Väggen blir suddig i alla närbilder.** Bakgrunden är 1376×768 och förstoras 4–5 gånger, i de två tätaste bilderna 17 gånger (ca 105 av 166 s). Syns inte i halv storlek men i 1080p. Rita kakelväggen i kod med kritkorn, eller gör en större bakgrund i Flow.

## Störst lyft
3. **Visa stort att tänderna blir vita:** en närbild på munnen i varje omgång på *"Tand för tand blir ren och vit"*. I dag är tanden ca 50 px, tänderna ännu gula i alligatorns närbild (1:27), och lejonet och zebran har ingen närbild.
4. **Varje tand poppar när den blir vit:** en liten svällning på slaget och glans bara på vita tänder.
5. **Den som borstar rör sig mindre än de som tittar på** (0,8° mot 2° kropp, 1,4° huvud, 3° öron; ögonen följer borsten ca 3 px). Samma tyngd på slaget, huvud och öron följer efter, lite lutning mot borsten, ögonen följer mer. Flytande som 006, inte mer studs.
6. **Slutet är för långt bort (1:47–1:57):** använd den täta trebilden från *"Var är tänderna?"* på *"runt och runt"*.

## Puts
7. Fönsterljuset varmare, lite starkare och långsamt drivande, svag spegling under figurerna på golvet.
8. Zebrans munbilder (0:52–0:57, 1:02–1:12): centrera, eller låt handfatets kant komma in som hos lejonet.
9. Första fyra sekunderna: ankan är avskuren nertill. Visa den hel eller vänta till helbilden.
10. Alligatorn mot teal är svagast: ljusare sken på väggen bakom den i närbilderna.

**Behåll:** raka klipp, låst kamera, bubblorna, strålarna, tandraden och öppningen med tuben.

## Gjort 25/12 (v3)

Film: `film/113-forhandsvisning-v3-hel.mp4` (960×540, 2:53 med prenumerera-kortet; utan kortet `film/113-forhandsvisning-v3.mp4`, 2:46). Kortet på feedbacksidan heter `113-v3`; den gamla versionen ligger kvar på `113`. Sången och effekterna är orörda.

1. **Tittut:** tassarna och klövarna ligger bredvid varandra under nosen, inte korsade. Samma armbilder som förut, ritade framför kroppen med en svag skugga, så zebrans armar syns mot det vita.
2. **Väggen:** kakel och golv ritas i kod med kritkorn och är skarpa i alla utsnitt. `badrummet-v1.jpeg` används inte längre.
3. **Närbilder på tänderna** på *"Tand för tand"*: 0:32 lejonet, 1:02 zebran, 1:32 alligatorn, 2:02 zebran.
4. **Tanden sväller till** ungefär ett slag efter att den blivit vit (då har borsten lämnat den), med liten stjärna; glans bara på vita tänder. Borsten åker ner under läppen när raden är klar.
5. **Den som borstar** gungar 1,8°, huvud och öron följer efter, ögonen följer borsten upp till 9 px, lutar sig lite mot borsten. Mindre i tandnärbilderna.
6. **Slutet:** tät trebild 1:52–1:57 på *"runt och runt"*. Helbilden före är kvar.
7. **Ljuset:** varmare fönsterljus som driver ca 60 px under sången, ljusfläck på golvet, svag spegling under figurerna. **Fönsterljuset och ljusfläcken togs bort igen samma dag (v4, Sanna: *"remove the window sunlight on wall"*); speglingen är kvar.**
8. **Zebrans munbilder:** kameran flyttad så att handfatets kant och kranen kommer in till vänster.
9. **Ankan** syns först i helbilden (0:06), hel.
10. **Alligatorn:** ljusare sken på väggen bakom den i närbilderna.

**Val utöver punkterna:** alligatorns "hit och dit" (1:27) är nu ansiktet (zoom 3,5) i stället för munnen (zoom 13), eftersom den nya tandnärbilden kommer strax efter.

**Renderfel, hittat och åtgärdat:** alligatorns gula borste blev korall i en stillbildskörning, trots `OnePipeline`. fframes blandar ihop bilder med samma mått, och 34 riggbilder och tre borstar hade samma. `fframes/bygg-media.py` gör `media-matt/` där varje bild har ett eget mått; kör det när något i `media/` ändras.

**Kontrollerat:** stillbilder före/efter för alla punkter, 6 bilder/s kring tittut, borstarna och närbilderna, `qa-film.sh` tom, `qa-blixt.py` 0 rutor, `kolla-rutor.py --grans 25` 24 ställen som alla är snabba armar, stjärnor, blinkningar eller klipp. **Inte kontrollerat:** ljudet med öronen, och hela filmen i 1080p (bara stillbilder).

**Delad kod:** `produktion/fframes-bok/src/v2/delar.rs`, `tandmun`, har två valfria nycklar (`tandPop`, `tandGlans`). Utan dem används den gamla ritningen.
