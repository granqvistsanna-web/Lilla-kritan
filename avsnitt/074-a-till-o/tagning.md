# Tagningen – Avsnitt 074 A till Ö

**Tagningen (2026-12-05):** Sannas egen, `sang.m4a` (2:29,6, oklippt, från röstmemot i Downloads). Ingen ny sång ska göras (Sanna 2026-12-05). Texten i `sang.md`.

Orden med tider i `rader.txt` (whisper large-v3-turbo, ord för ord). **Grova tider:** whisper lägger bokstäverna jämnt, och första A:et börjar för tidigt (0,17). Mät slagen (librosa) innan scenerna tajmas.

Delarna ungefär (sångtid):

| Del | Tid |
|---|---|
| Vers 1–2, A–Ö | 0–36 |
| Refräng 1 | 36–53 |
| Mellanspel (16 slag) | 53–63 |
| Vers 3, A–Ö | 63,6–98 |
| Refräng 2 | 98–115,5 |
| "Å, ä, ö" ×2 | 116–124 |
| "Nu har vi sjungit från A till Ö!" | 125–134 |
| "Bra jobbat!" | 134–135 |
| Slut | till 149,6 |

Whisper hör "Å, ä, ö" som "o, r, ö" och "O-Ä-Ö"; det är samma ord.

## Takten (librosa, 2026-12-05)

107,7 bpm, ett slag var 0,557 s, första slaget 0,49 (alla slag: kör `beat_track` på `sang.m4a`). Varje bokstav sjungs vartannat slag (1,11 s); några hålls ett slag längre (G, I, R, U, Y, Å, Ä), och M–P går på varje slag (0,56 s).

Första varvet, bokstäverna på slagen (`scener/takt.js`, `VARV1`): A 1,60 · B 2,74 · C 3,85 · D 4,97 · E 6,06 · F 7,17 · G 8,29 · H 9,94 · I 11,05 · J 12,72 · K 13,86 · L 14,95 · M 16,04 · N 16,60 · O 17,16 · P 17,72 · Q 18,85 · R 19,95 · S 21,62 · T 22,73 · U 23,87 · V 25,52 · W 26,63 · X 27,75 · Y 28,84 · Z 30,51 · Å 31,63 · Ä 33,27 · Ö 34,95. Whispers tider flyttade till närmaste slag, A satt två slag före B. **Inte lyssnade**: rätta i `takt.js` om något märke landar fel.

## Provet

`scener/bokstaver/` (2026-12-05): första varvet A–Ö, 0–37 s. Varje bokstav landar stor mitt i bild (380 px) på sitt slag och flyger i en båge till sin plats i tre rader (A–J, K–T, U–Ö, 160 px) innan nästa faller in; snabba bokstäver ritas på 0,22 s. När Ö har landat glider raderna ner till mitten. Bokstäverna F–Ö finns nu i `verktyg/klistermarke.js` (prov, inte godkända). Förhandsvisning: `bokstaver.mp4` (--snabb) och feedbacksidan (074).

## Resten av sången (2026-12-06)

`scener/takt.js` har också `VARV2`, `REFRANG1`, `REFRANG2` och `SLUTET`. Andra varvet är första varvet + 62,05 s (korskorrelation över hela varvet; efter refräng 1 kommer ett mellanspel på 16 slag, så A sjungs igen först vid 63,65). Refräng 2 är refräng 1 + 61,98 s. **Inte lyssnade.** Osäkrast: första "A" i refrängen (37,66, kan vara 36,0), "kom", "hela", "alfabetet" och "från A till Ö" i slutet.

## Bokstäverna mätta i rösten (2026-12-06 kväll)

Sanna: "bokstäverna kommer före sången". Slagen räckte inte: Sanna sjunger fritt, och 18 bokstäver satt på fel slag (I, R, Y ca 0,4 s för tidigt; H, Q, V, Ä, Ö 0,5–1,2 s för sent). Rösten skildes från musiken med Demucs (`htdemucs --two-stems vocals`, modellen finns i ~/.cache), och varje bokstavs början lästes av i spektrogrammet mot texten. Nya tider i `scener/takt.js` (VARV1, VARV2); bilden kommer nu på bokstaven (FORE 0). "Vé" och "Å" sjungs på två toner, tiden är den första. A hörs knappt i rösten och är kvar som gissning.

## A–Q en bokstav för tidigt (2026-12-06 natt)

Sanna: "när H sjungs lyser I". Rösten börjar först 2,69 s; A på 1,6 var en gissning, så A–Q satt ett steg för tidigt i båda varven (R–Ö var rätt). Nya tider ur Demucs-rösten (ljudstyrkans början): varv 1 A 2,69 … P 18,15, Q 18,8; varv 2 A 64,79 … P 80,23, Q 80,9 (Q hörs svagt). Efter G kommer en paus på ca 1,7 s innan H (11,47).

## Q–Ö en bokstav för tidigt (2026-12-07)

Sanna: "still not matching" (färger). Ljudet i filmen ligger rätt mot sången (0,01 s); felet var bokstäverna. Räknade stavelser i Demucs-rösten (ljudstyrkans början): vers 1 har exakt 16 början, A–P (2,7–18,16), sedan en paus. Vers 2 börjar med "Ku" vid 20,38, och vid 18,8 sjungs ingenting, så Q–Ö visades en bokstav för tidigt. Raderna: Ku ärr ess té | U vé dub-bel-vé | Ex y sä-ta | Å ä ö. Nya tider varv 1: Q 20,38 · R 21,58 · S 22,68 · T 23,5 · U 24,92 · V 25,63 · W 26,94 · X 29,35 · Y 30,47 · Z 31,32 · Å 32,69 · Ä 33,78 · Ö 34,89; varv 2 samma mönster (Q 82,43 … Ö 96,9).

## Bilen, feedback 2026-12-07

Sannas elva punkter (0:04–2:13) i `scener/bilen/index.html`:
- **Väggen** går i markens fart som en lång sömlös bild (`vagg-somlos.py` → `vagg-somlos.png`, 1635 px som går ihop med sig själv).
- **Hjulen**: en eker, en gul prick och ett ljust streck, bara en gång runt hjulet. De tre ekrarna (60° symmetri) såg ut att stå still eller rulla baklänges genom M–P.
- **Kaninen** sitter lite längre åt höger i bilen och bilen står längre åt höger i varv 2 (1080).
- **Refrängerna**: kaninen dansar på kullen utan bil (riggens `dansa`), vinkar och hurrar som förut. Kullarna har väggens teal som himmel (`kullar-teal.py`).
- **Mellanspelet** (53,6–63,6): bilen står tom. Kaninen går in, skjuter vagnen fram till bilen, knyter ett rep till kroken, går fram och hoppar upp på sätet, och bilen rullar i gång vid 61,9. Hon går bakom vagnen och bilen. Vagnarna är större (0,155) och sitter ihop med rep i stället för stänger.
- **Inga bokstäver över varandra**: i varv 2 väntar bokstaven som ett kritstreck i luften över vagnen, fylls när den sjungs och hoppar ner. I varv 1 krymper bokstaven ihop på kanten när bilen kör ikapp.
- **Slutet**: kameran åker inte längs tåget. "Nu har vi sjungit från A till Ö" stannar i regnbågen med en lugn våg A → Ö. Vägen kommer tillbaka på "Bra jobbat!", och bilen kör upp för en stor backe och ut.

## Bilen, feedback 2026-12-08

Sannas fyra punkter (0:45–1:25) i `scener/bilen/index.html`:
- **Fia** (0:45) flyger in strax före "En bokstav i taget" i stället för på refrängens början, med 008:s ljusare huvud (`cut-slat/fia-body-ljus.png`) och bara 1 px `kant.js` ovanpå de släta urklippens egen kant (förut blev kanten dubbel och ojämn).
- **Gången i mellanspelet** (0:55): stegen följer vägen hon går (105 px per steg) i stället för en fast takt, farten är jämn med mjuk start och stopp, och gå, skjuta, knyta och huka tonas in i varandra. Delarna är omfördelade (in 53,8–55,4, skjut –56,8, gå –58,3, knyt –59,6, fram –60,6, hopp –61,3), så att hon aldrig rusar.
- **Kaninen i bilen** (1:03): armarna sänks längs kroppen och skjuts in bakom den (riggens lagga-pose), också när hon vänder sig mot oss; de kommer fram bara när hon vinkar eller hurrar. Inget ligger längre på bilens kant.
- **Fler backar och kameravinklar i varv 2** (1:25): tio backar i stället för fem. Kameran (`KAM2`) växlar mellan helbild, ett lugnt glid in till halvnära (1,3) på bilen och bokstaven i luften, och en närbild (2,2) på kaninen i varje paus utan bokstav (G–H, P–Q, W–X), när hon kör över en hög backe.

## Färger, feedback 2026-12-08

Sannas två punkter på färger-filmen från 6/12 23:43:
- **"Sing Q here" (0:21)**: rättat redan 7/12 (Q 20,38). Alla 29 bokstäverna i varv 1 är mätta igen mot Demucs-rösten (ljudstyrkans början): alla ligger på rösten, ingen avviker.
- **Introt (0:01)**: förspelet 0–2,69 var en tom krämvit bild. Nu fylls raden nederst med tomma platser i bokstävernas färger i en våg från första slaget (0,49–1,9), och skivan poppar fram på slaget 1,6, så att A:s färg klipper in runt en skiva som redan står där.
- **Animationen**: de tomma platserna står kvar hela sången (barnet ser vad som är kvar), varje ny bokstav poppar upp på sin plats i raden, och munnen är öppen så länge bokstaven sjungs (högst 0,6 s) i stället för en fast blinkning.

## Bilen, feedback 2026-12-08 (andra omgången)

Sannas fem punkter (0:20–0:55) i `scener/bilen/index.html`:
- **Kaninen klipptes av bilen** (0:20): när hon gungade åt höger sjönk kroppen in bakom bilens främre kant. Gunget åt höger är nu 40 % av gunget åt vänster (`HOGER_GUNG`).
- **Armarna saknades** (0:22): inskjutna bakom kroppen syntes de inte alls. Nu håller hon i bilens kant framför magen (klappens tassar framifrån, `HALL`, sänkta `HALL_NER` 110), och släpper när hon vinkar eller hurrar.
- **Kaninen ser Fia** (0:47): när Fia flyger in tittar hon mot henne och lutar huvudet, blir förvånad och sedan fnissig, och tittar på Fia tills alla hoppar på "Hela alfabetet".
- **Övergångarna** (0:36, 0:55): R1, V2 och R2 är kritövergångar (skillen kritovergang) i en iframe över scenen, med ljudet ur `skarv.sh` i `window.LJUD`. R1 gul klotter från höger, V2 röd klotter från vänster (kaninen kommer in från vänster), R2 orange snurra. Bytet under kritan tar 0,1 s (`TK`); slutets återkomst till vägen ("Bra jobbat!") har kvar sin toning.

## Färger, hela sången (2026-12-08)

Sanna: *"make full video of song"*, plus feedbacken på färger-filmen (08:21): *"more interesting intro, less abrupt"*, *"add lilla kritan intro too"*, 0:36 *"add outro"*. Färgversionen är nu ett helt avsnitt, `film/satt-ihop-farger.sh` → `film/avsnitt-074-farger-forhandsvisning.mp4` (sångtid + 16,3 s):
- **Sångintrot** `intro/` (kopia av `produktion/youtube/sang-intro`, titeln "A till Ö", `FARGER.abc` i A:s röda, rött kritsvep).
- **Kritan ritar** `scener/kritan-ritar/` (7,6 s, länk till `farger/index.html`): introts röda svep glider ut, kritan ritar skivans rand och A:s två drag, fylls inifrån med gnistor och pling, kritan flyger ut. Sista bilden är sångens första: skivan med A står där i förspelet, raden fylls och A:s röda flyter ut från skivans kant 0,3 s före A (i stället för ett klipp från en tom bild).
- **Sången** `scener/farger/` (0–136): varv 1 och 2 som förut. Refrängerna och mellanspelet: papperet växer ut ur skivan och alla 29 bokstäver flyger upp i en regnbåge (A–P ytterst, Q–Ö innerst); A och Ö växer på sina ord, alla vinkar på "kom", en våg A→Ö på "en bokstav i taget", alla hoppar på "hela alfabetet" (gnistor i refräng 2); i mellanspelet hoppar varannan bokstav i takt, sedan poppar de bort och varv 2:s tomma rad och skiva kommer. "Å, ä, ö" ×2 på en bred skiva i den sjungna bokstavens färg. "Nu har vi sjungit från A till Ö": regnbågen igen i en våg, A och Ö växer, "Bra jobbat!" alla hoppar med gnistor. Sist sluter sig en kritiris till svart.
- **Prenumerera-kortet** och **outrot** `scener/outro/` (6,9 s, sångtid 142,7–149,6, länk till `farger/index.html`): kritirisen öppnar sig på regnbågen, bokstäverna vinkar, LILLA KRITAN ritas i introts röda versaler inne i bågen, rött kritsvep.

## Bilen, feedback 2026-12-08 (tredje omgången)

Sanna (0:01, *"polish bunny arms in car"*) i `scener/bilen/index.html`: när hon håller i bilen syntes bara en tass, avskuren av bilens kant, den bortre armens kopia stack ut bakom kroppen (ca 1,0 s), och vänd mot oss låg tassarna i en klump. Nu: båda tassarna framifrån (`bada` 0 medan hon håller, så riktningsposen gömmer inte den bortre armen), isär (`HALL_ISAR` 110 i stället för klappens möte) och höjda (`HALL_NER` 70), så att hela tassen vilar på kanten. Vinkningen och hurrat som förut.

## Färger, feedback 2026-12-08 (andra omgången)

Sannas tre punkter på hela färgversionen (08:38):
- **"More colourful" (1:01 och 2:12)**: regnbågen i refrängerna, mellanspelet, slutet och outrot låg på krämvitt papper med två bleka band. Nu en mättad himmel (`HIMMEL`), en regnbåge i sju hela färger och vita moln vid fötterna. Bokstavsraderna åker på var sin ljus fil (`FIL`), så att ingen bokstav står på ett band i sin egen färg. Himlen tonas bort med banden när mellanspelet slutar.
- **"Time better to singing" (2:19)**: slutets tider var aldrig mätta. Rösten skild med Demucs och läst i ljudstyrka och tonhöjd: Å–ä–ö sjungs två gånger med samma melodi, 117,88 / 118,80 / 119,84 och 122,28 / 123,20 / 124,24 (förut 116,23 …, 1–1,6 s för tidigt); "Nu har vi sjungit" 126,62 (förut 125,06); "Från A till Ö" stämde; "Bra jobbat!" sjungs 136,75–137,6 (förut 133,85, då var det tyst). Tiderna gäller bara i `farger/index.html` (`Object.assign(SLUTET, …)`); bilen läser fortfarande takt.js:s gamla värden.
- Därför slutar sångscenen på 138,4 i stället för 136 (kritirisen efter "Bra jobbat!"), kortet går 138,4–145,1 och outrot är kortat till 4,5 s (145,1–149,6): LILLA KRITAN ritas från 1,3 s, svepet på 3,6.

## Bilen, slutets tider (2026-12-08)

Sanna: *"Yes, fix bilen"*, samma fel som färger-filmens 2:19. Slutets tider ligger nu mätta i `takt.js` (SLUTET, Demucs-rösten), som båda scenerna läser; färger har ingen egen överskrivning längre. I `scener/bilen/index.html`:
- Närbilden på "Å, ä, ö" går in 0,5 s före första Å (`NARA[0] = SLUTET.a1 - 0.5`, förut fast 115,7, 2,2 s för tidigt).
- "Bra jobbat!" sjungs 136,75 (förut 133,85, då var det tyst): vägen kommer tillbaka på orden och kaninen vinkar då. Tåget rullar i gång (`START_UT`), bilen är uppe på backen (`KRON`) och tåget kör ut (`UT`) räknat från "Bra jobbat!", alltså 2,9 s senare än förut. `UT_FART` 900 → 1240, så att sista vagnen lämnar bilden ca 149,0, före sångens slut.
- Bara 115,8–149,6 omrenderad (`--snabb`) och skarvad in i filmen; den förra ligger i `aldre/bilen-202612081815.mp4`.
