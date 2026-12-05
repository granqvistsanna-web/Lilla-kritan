# QA – 056 engelska (Good Night!), `film/avsnitt-056-en.mp4`

Granskad 2026-12-05 (bara granskning, inget ändrat). Filmen: 4:10,8 (250,8 s), 1920×1080, 30 fps, 48 kHz stereo.

**Klar att ladda upp: ja (fixad 2026-12-05 09:44)** – båda sakerna under "Måste fixas" är lagade, se "Fixat 5/12" sist. Väntar på Sannas granskning (feedbacksidan, 056-en-1205-0944).

| Tid | Vad | Allvarlighet |
|---|---|---|
| 3:13 (193,5 s) | **Repliken stämmer inte med bilden.** Shanny säger *"Yes, there! Under the blanket!"* men nallen sitter på golvet **under sängen** (kameran tittar under sängkanten 3:04–3:18). Den svenska filmen säger rätt: *"Ja, där! Ja, under sängen!"* (`37-ja-dar-under-sangen`). Förslag: *"Yes, there! Under the bed!"*, ny tagning av bara rad 37 (filnamnet kan ligga kvar). | ✅ fixad 5/12 |
| 3:18,2–3:19,2 (198,2–199,2 s) | **Nallen går in i täcket och försvinner.** När nallen hoppar upp från golvet klipps den mitt på täckets framsida (3:18,4: bara benen syns, överkroppen avskuren av en rak linje), sedan är den borta i ca 0,7 s och dyker upp bredvid räven 3:19,2. I den svenska filmen (2:36,2) hoppar nallen hela vägen upp framför täcket utan avbrott, så felet är nytt i den engelska renderingen. Koden: rad 23 i `index.html` (l. 312–317, `nklipp`/`nalleSyns` och hoppet `s23 … s23 + 0.7`). Rendera om bara den biten och titta på bilderna 10/s. | ✅ fixad 5/12 |
| 0:00–0:05 | Introt *Little Animal Stories!* med räven i fönstret, Shanny säger titeln, boken slår upp till krämsidan. Rätt. | notering |
| 0:18,5–0:19,5 | Övergången från nallen på papperet till sovrummet går via en helvit bild (ca 0,2 s) innan rummet tonar fram. Som i den svenska. | notering |
| 0:33–0:36 | Stjärnorna: fönstret har månen bakom ett moln, sju–åtta stjärnor och lugnt regn samtidigt; tapeten har små stjärnor. Ser rätt ut och syns på *"Ooh, stars! It's nighttime."* Regn och stjärnor på en gång kan kännas motsägelsefullt för en vuxen, men det är samma himmel som i svenska. | notering |
| 1:52–2:00 | Den stora lampan står framför huvudgaveln och täcker en del av den (lampan är närmast kameran, ingen genomgång). Avsiktligt "för stor". | notering |
| 2:33–2:50 | Skuggan på väggen: stor räv 2:39 (täcker fönstret), liten räv 2:44 uppe till höger. Syns tydligt i helbild. | notering |
| 3:46–4:03 | Sovbilden: räven ligger på sidan med huvudet på kudden och blundar, nallen bredvid, zzz. Rätt. Kritirisen 4:01–4:03. | notering |
| 4:03,5–4:10,8 | Svart 0,7 s, engelska prenumerera-kortet (*Subscribe*, fjärilen, klockan), kritiris och svart 0,7 s på slutet. Rätt ordning, kortet ligger sist. | notering |
| 0:22,6, 3:51,3 | Rävens engelska *"Hi!"* och *"Bye-bye!"* (`rav-gullig-en`), som det ska. Inga svenska ord hörs i filmen. | notering |

## 1. `qa-film.sh`

```
avsnitt-056-en längd 250.800000   I: -14.4 LUFS  Peak: -1.5 dBFS
 svart: black_start:243.466667 black_end:244.2;black_start:250.066667 black_end:250.733333;
 fryst >3s:
 tyst >3s:
 färgomfång:
```

Svart 4:03,5–4:04,2 och 4:10,1–4:10,7 är de avsiktliga svarta bitarna runt prenumerera-kortet. Inget fryst, inget tyst, färgomfånget rent.

`qa-scen.py`:

```
 boil kod (1 filer):
 krita kod:
 röst rader scener/sovrummet/rader.json:
 röst filer scener/sovrummet/rader.json:
 boil film (median 1.0 px/s, gräns 4.0):
 röst tvärt vid klipp (21 klipp): 50.59s
```

Line boil i kod och film och krit-koden är rena. Röstraderna läser bara den svenska `rader.json` (Shanny är kollad med whisper nedan). **"Röst tvärt vid klipp 50.59s" är ett falsklarm:** det är rävens korta mjuka hoppljud (`hopp-mjuk`, 0,1 s med toning) som ligger exakt på klippet till rad 4 (0:50,5), ingen röst. Shannys "Of course!" slutar 0:48,4.

## 2. Röst (whisper large-v3-turbo, `-l en`)

Alla 44 repliker i `en/rost.txt` finns, i rätt ordning och med rätt ord, utom rad 37 där **texten** är fel (se tabellen). Whisper kontrollerade också varje fil för sig: 20, 21, 23, 24, 26 och 37 är hela och börjar och slutar inte mitt i ett ord. "Hmm/Mmm" i 02, 12 och 18 hörs. Inga "Hee-hee" eller "…"-avklipp (01 är 054:s godkända tagning).

Whisper hittade tre saker som inte är fel: dubbla "A lamp!" och "Erase, erase!" (whisper upprepar, filerna innehåller det bara en gång) och "Thank you"/"All right" i två tysta pauser 3:07 och 3:57 (−46 dB, bara rumsljud och regn).

## 3. Tempo

Pausen mellan Shannys repliker (mätt ur `rader-en.json` och filernas längd): **minst 0,8 s** (20 → 21 "A lamp!" → "Click…", 1:42), sedan 0,9 s (26 → 27 "Just right!" → "Here you go", 2:15), resten 1,1–6,3 s, oftast 2,2–3 s. Ingen replik följer på mindre än 0,4 s. Inga överlapp.

## 4. Bild

Översikt 1 bild/s över hela filmen, och 6 bilder/s (10/s på hoppet) runt: introt och bokens uppslag, ritintrot, klippet till rummet, räven som går in och hoppar upp i sängen, lampan som släcks, de tre lamporna (ritas, tänds, suddas), den lilla lampan till sängstolpen, skuggorna, nallens fall och kikandet under sängen, nallens hopp upp, den lilla lampan till nallen, gäspningen, vinkningen, sovbilden och kritirisen, och prenumerera-kortet.

- Inget annat går genom något: räven hoppar över huvudgaveln, lamporna står på golvet, den lilla lampan sitter ovanpå sängstolpen, kritan suddar framför lampan.
- Ingen figur snurrar, inget svart/grått eller fryst utöver det avsiktliga.
- Vita kanter jämna och tunna på räven, nallen, sängen och lamporna.
- Line boil svag: `qa-scen.py` mäter median 1,0 px/s mot gränsen 4,0.

## 5. Ljud

- −14,4 LUFS integrerat, peak −1,5 dBFS. Inom målet.
- Ingen musik under scenen (bilderbok); rumsljud, regn och effekter ligger lågt. Shanny ligger i median ca 17 dB över pauserna (röst ca −18 dB RMS, pauser ca −36 dB). De högsta pauserna (−23 dB) är rävens egna ljud, inte bakgrunden.
- Jingeln i introt och kortets ljud finns. Inga tysta hål över 3 s.

## Att göra före uppladdning

1. Ny Shanny-tagning av rad 37: *"Yes, there! Under the bed!"*, byt texten i `en/rost.txt` och `rader-en.json` (Sanna godkänner ordet: ett ändrat ord nollställer manusgodkännandet).
2. Laga nallens hopp på rad 23 så att den hoppar hela vägen upp framför täcket som i svenska.
3. Rendera om bara rad 22–23 (ca 3:13–3:20), sätt ihop med `film/satt-ihop.sh --en` och kör `qa-film.sh` igen.

## Fixat 5/12

1. **Rad 37:** ny Shanny-tagning *"[happy] Yes, there! Under the bed!"* (eleven-repliker.py, eleven_v4, stability 0,5, similarity 0,75, samma som resten), 2,67 s (förut 2,82). Texten ändrad i `en/rost.txt`, `rader-en.json` och `storyboard/rostdata-en.mjs` (längden 2,82 står kvar där, så att tiderna inte flyttas). Kapitlet 3:14 i `en/youtube.md` heter nu *There! Under the bed*. Gamla filen och den andra tagningen i `produktion/ljud-original/roster/raven-gar-och-lagger-sig/aldre-en-1205/`. Whisper i filmen: *"Yes, there, under the bed."* Den svenska filmen säger rätt (*"Ja, där! Ja, under sängen!"*), men `manus.md` (rad 22) och `rost.txt` har kvar den gamla texten *"Ja, där! Under täcket!"* (inte ändrat).
2. **Nallens hopp:** felet låg inte i hoppet utan i `verktyg/kant.js`. Där räknas kantfiltrets ruta bara om när bboxens storlek ändras. Molnbiten som började mitt i rad 22 fick rutan satt kring nallen på golvet, och när nallen hoppade upp (samma storlek, ny plats) klipptes allt ovanför fötterna bort tills nästa bit började (194,4 s). Fix i scenen: en osynlig ruta över nallens hela väg i lagret `patacke` (`index.html`, efter `nalle(np, …)`). Delade `kant.js` är inte ändrad.
3. Bara scenbiten 192,0–195,0 s renderades om (full upplösning, 90 bildrutor) och skarvades in i `sovrummet-en.mp4` (7166 bildrutor som förut), effekterna gjordes om med `--bara-ljud --en`, sedan `film/satt-ihop.sh --en`. Gamla filerna ligger i `scener/sovrummet/aldre/*-fore-1205.*` och `film/aldre/avsnitt-056-en-fore-1205.mp4`.
4. `qa-film.sh`: 4:10,8, −14,4 LUFS, peak −1,4 dBFS, svart bara runt prenumerera-kortet, inget fryst eller tyst, färgomfånget rent, boil- och krit-raderna tomma, samma falsklarm 50,59 s (hoppljudet). Täta bilder 6/s 3:10–3:25: nallen sitter hel på golvet, hoppar upp framför täcket och landar bredvid räven. Inget går igenom något och inget försvinner.
