# Granskning: den långa dalen mot Dinoland 1

2026-12-24. Gäller `langa-dalen/hela.jpg` från 15:55 (den kuperade versionen). Utgångspunkt, Sanna: *"i think there are too many levels and miss the old horizon"*.
Mått i andel av bildhöjden uppifrån. "D1" är den färdiga filmen (`…-putsad.mp4`), inte bara fondbilden. L = ljushet 0–100, C = färgstyrka.

**Kort svar:** Sanna har rätt på båda punkterna. I D1 är marken **ett** fält från 0,45 och ner. I dalen börjar ängen först vid 0,75, och allt mellan 0,28 och 0,75 är kullar i nästan samma gröna ton. Dinorna går på en smal remsa framför en vägg av kullar.

## 1. Nivåerna

| Plats (läge i bredd) | Skikt, himlen inräknad | Antal |
|---|---|---|
| **Dinoland 1** | himmel, mörk kullrad, trädrad, äng. Kullar och träd läses som ett band | **4 (ser ut som 3)** |
| Skogen (0–0,25) | himmel, blå kulle, grön kulle, skog med palmrad, ljus glänta, främre kulle, äng | 7 |
| Palmen (0,3–0,5) | himmel, blå kulle, grön kulle, främre kulle, äng | 5 |
| Dammen (0,57–0,8) | himmel, blå kulle, grön kulle med stig, vass, främre kulle med damm, äng | 6 |
| Grottan (0,85–1) | himmel, grön kulle, främre kulle, grotta, äng | 5 |

- **Bort: de gröna kullarna, de främre kullarna och gläntan.** De är tre konturer till att läsa, och grön kulle (L 68), främre kulle (L 69) och äng (L 74) är nästan lika ljusa. Djupet blir ränder i stället för avstånd.
- **Kvar: en kullrad längst bort**, men i D1:s mörka ton. Dalens blå kullar är för bleka (L 80, C 11, mot D1:s L 57, C 21).

## 2. Horisonten i Dinoland 1
- **Rak, vågrät linje på 0,449.** Samma i alla 11 rutor jag mätte ur filmen, även när klippen byter avstånd (undantag: en låg vinkel vid palmen). Det är den fasta linjen Sanna saknar.
- **Lågt band:** kullkrönen ligger på 0,32–0,42, alltså 3–13 % över linjen. Träden är högst 10 % höga, **står med foten på linjen** och är mest framför kullarna. Bara några palmkronor når över krönet.
- **Tonen:** bandet är mörkt och dämpat (L 53–57) mellan ljus himmel (L 98) och ljus äng (L 71). Därför läses det på en blick. Ingen svart linje: ängens kant är bara en tonskillnad, ca 1 px.
- **Luften:** 0–0,32 är tom himmel, och ängen tar 55 % av bilden (dalen: 25 %). I dalen når träden upp till 0,20, grottan 0,06 och palmen 0,03.
- **Obs:** i `bakgrund-flow.jpg` ligger linjen på **0,50**. Filmen flyttar upp den. "Match the horizon" mot fondbilden ger alltså fel höjd: använd en stillbild ur filmen, t.ex. 0:20.
- I `lagen.json` är `hor` 0,44, men i målningen finns ingen horisont där. 3D-kameran och bilden säger olika saker, och det bidrar till att dinorna ser framställda ut.

## 3. För mycket, per plats

| Plats | Stannar | Tas bort |
|---|---|---|
| Skogen | en sammanhängande skogsmassa vid ena kanten, högst 25 % av utsnittet, 1–2 palmer | gläntan, kullen bakom, raden med fyra palmer (den sista står precis vid gula dinons nos) |
| Palmen | fruktpalmen, dalens landmärke | kullen under den. Ställ den på plan äng som egen sak (`palm.png`). Den målade är blekare (frukt L 36, C 46 mot D1:s L 46, C 71) |
| Dammen | vattnet, platt på ängen under horisonten | stigen, de ca 25 vasstråna (3–5 fräken vid *ena* kanten räcker), kullarna som skär av stranden |
| Grottan | låg, rund stenkulle med öppning, krön högst 0,30, en ormbunke | det hängande gräset, den andra ormbunken. Nu når den 0,06 och tar en tredjedel av utsnittet |
| Horisonten | trädgrupper i bandet | träd på krönen mot himlen: 7–15 % höga, på rad med jämna mellanrum, ser utställda ut |

Dalen är 3,9 bildbredder, Sanna bad om ungefär tre. Med en sak per bildbredd räcker skog, palm och damm; grottan kan bli en egen bild.

## 4. Smälter dinorna in?
- **Färgkontrasten håller:** huvud mot fond är lika stark som i D1 (färgavstånd ΔE 43–81 mot 43–73). Rosa mot äng är lika ljust i båda, kulören bär.
- **Oron bakom huvudet är felet.** Ljusheten varierar 5–14 bakom dalens huvuden, 1–2 i D1. Kullkonturer går in i rosa huvudet i ögonhöjd (still 0), vassen möter nosen (still 2), ormbunken munnen (still 3).
- **Skuggorna är för tunga:** 20–28 L mörkare än ängen (D1: 17), och ca 2,4 gånger så breda som fötterna. De ser ut som mörka pölar.
- **Blommorna krockar:** rosa står på en blomma i still 0, och i gångprovet passerar de fötterna. D1 har inga.
- **Konturerna:** kullar och träd är ca 3 px som i D1, men främre kullen är 4 px och nästan svart (L 27). Grästuvorna är också för mörka (L 35, D1 L 51). Dinornas egen kontur är bra.
- **Färgerna:** himlen är för lila upptill (C 36, D1 C 8–17) och för mörk nedtill (L 89, D1 L 98). Ängen stämmer.
- **Storleken:** rosa är 45 % av bildhöjden, i D1:s helbild 31 %. Med horisonten på 0,45 skär linjen då hjässan.

## 5. Ändringar, viktigast först
1. **En rak horisont på 0,45 genom hela dalen.** *"One perfectly straight horizontal line at 45 percent from the top, at the same height across the whole picture. Everything below it is one flat open meadow."* Sätt `hor` till 0,449.
2. **Ett enda band ovanför linjen.** *"Behind the line, one single low row of muted dark green hills (#779070), their tops between 32 and 42 percent from the top. The meadow meets them directly."* Inga gröna kullar emellan.
3. **Träden i bandet, inte på krönen.** *"Loose uneven clusters of small prehistoric trees with their feet on the horizon line, in front of the hills, at most 10 percent of the picture height, with gaps between the clusters."*
4. **Tom himmel över 0,32, i filmens ton.** *"Empty sky, soft pale pink (#edbfc4) at the top fading to very light cream (#fdfadb) at the horizon."* Referens: stillbild ur filmen, inte fondbilden.
5. **En sak per bildbredd, mittersta halvan tom.** Skog vid kanten, palm som eget lager, platt damm med 3–5 fräken. Bort: stigen, vassväggen, gläntan. Grottan låg eller i en egen bild.
6. **Mindre dinor i helbild:** `ppm` 300 → ca 210 (31 %). Högst ca 265 om hela huvudet ska vara under horisonten.
7. **Lättare skuggor i `prov.js`:** kärnan 0,62 → ca 0,42, mitten 0,42 → ca 0,25, och ellipsen ca hälften så bred (1,2 gånger fötterna).
8. **Blommor bara under 0,92 eller vid bildkanten**, högst en grupp per utsnitt, aldrig vid fotlinjen (0,86–0,87). Tuvor i mjuk oliv (L ca 50), inte nästan svart.

**Inte bedömt:** den nya versionen som målas parallellt, vinden och vattnet i rörelse (jag såg bara stillbilder ur gångprovet) och hur små barn läser bilden. Värdena i punkt 6–8 är räknade, inte provade.
