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
