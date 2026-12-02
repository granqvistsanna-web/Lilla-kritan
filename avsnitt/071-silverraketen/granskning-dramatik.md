# 071 Silversången – granskning av dramatik och mjukhet (2026-12-02)

Granskat: `film/avsnitt-071-grovklipp.mp4` (3:20,3, byggd 22:51). Förra granskningen (`granskning-grovklipp.md`) är genomförd utom färgerna (Sanna vill ha mörk rymd), så den upprepas inte här.

**Så mättes det:** `verktyg/mat-video.py --utan-tal`; klippgränser med ffmpeg (scendetektering) och skillnad bildruta för bildruta (för plötsliga hopp utan klipp); kontaktark 1 bild/s för hela filmen; täta bilder 10/s runt starten, snurran in till månen, kratern, starten från månen, missödet, matchklippet och discot, 5–7/s runt sista refrängen, samlingen, frysningen, hemresan och kritirisen; bildpar runt klistermärkena, hålet i papperet och kritirisen; `blackdetect` och `freezedetect` (rader ur `qa-film.sh`; själva skriptet kördes inte eftersom det skriver ett kontaktark bredvid filmen); ljudhändelser i varje `*-effekter.wav` (RMS per 0,1 s). Jämfört med kontaktark av 008 (`avsnitt-008-final.mp4`) och 013 (`avsnitt-013-final.mp4`) och förra granskningens mätningar av 012.

**Tider:** filmtid (m:ss,s) och **sångtid** (s…) – sångtid = filmtid − 8,7. Taktrutnätet är ungefärligt (ca 108,7 bpm, slag ≈ avsnittstid 8,88 + k × 0,552); kontrollera i örat.

**Tas hänsyn till:** 071-stjarnor lägger just nu till närbilder i stjärndansen. `stjarndansen-effekter.wav` renderades om 22:53, efter filmen. Punkterna om 07b–07e nedan gäller filmen som den är och ska stämmas av mot det nya.

## Vad som blivit bättre

- **Kameran står still 55 %** av tiden (förut 19 %); klippen 15,6/min, median 2,5 s. Det är nu receptets lugn.
- **Månen syns på "Upp till månen"** i refräng 1 (0:39,7 uppe till höger) och växer fram i sista refrängen (2:16,8–2:20,7). Det är en fin upptakt: en prick som blir stor.
- **Loven runt månen** (1:14,7–1:17,4) är nu stor nog att läsas, och närbilden 06b2 efter loven ger ett andetag.
- **Reaktionen efter ringen** (05r, 1:07,6–1:08,6): förvånad → glad på 1 s. Det är filmens bästa reaktionsslag.
- **Matchklippet** stämmer nu i läge och storlek (månen och kulan mitt i bild, samma radie).
- **Samlingen** har kattens ansikte i närbild efter skeden (2:25,7) och ringen (2:29,7), och klistermärkena är tydliga (ringen fyller märket).
- **Effekterna** är högre: lyftet −25 dB och silverspåret −29 dB (RMS) hörs. Topparna i spåren ligger på −19 till −23 dB.
- **Svart efter irisen** är 1,5 s (3:03,8–3:05,3), inom receptet.

## Dramatik – de bästa förbättringarna, rangordnade

### D1. Starten: raketen lyfter aldrig i bild
**Tid:** 0:32,6–0:34,3 (s23,9–25,6) · **storyboard 03e** · **ägare: 071-storyboard (`resan/`)**
- **Fel:** filmens största ögonblick saknar både upptakt och utlösning. I helbilden (1,7 s) stiger raketen bara några pixlar medan lågan växer, och sedan klipper det till refrängen. Den hukar inte, den skakar inte, och den lämnar aldrig marken så att barnet ser den åka. Cockpitbilden före är lika livlig som allt annat, så det finns ingen tystnad att bryta.
- **Rättning:**
  1. **Stilla före:** i cockpit efter "ett" (s23,7) står katten med tassen på knappen och kameran står helt still i 0,2 s.
  2. **Mullret:** i helbilden skakar raketen lätt s23,9–24,3, rök väller ut över gräset och ett lågt muller hörs.
  3. **Huk:** raketen hukar s24,3–24,55, med pschhh.
  4. **Utlösningen på "Wiii" (s24,8):** raketen accelererar uppåt (ease-in) och lämnar bildens överkant vid ca s25,3. Kameran står kvar, röken och lågans sken ligger kvar på kullen, och ett swoosh hörs när raketen försvinner.
  5. **Klippet** till 04a på slaget s25,58.

  Bilden blir ca 1,7 s, som nu.
- **008/013:** 008 visar rampen innan hunden hoppar (1:18,7 → hoppet), så barnet väntar på hoppet. 013:s brandbil laddar med en studs innan den åker.

### D2. Fyndet i kratern: bilden på "där!" är tom och står still
**Tid:** 1:00,7–1:07,6 (s52,0–58,9) · **storyboard 05c, 05c2, 05d** · **ägare: 071-kullen (`manen/`)**
- **Fel:**
  - **05c:** i helbilden står katten nästan still i 3,7 s. Att den pekar syns inte i telefonstorlek, och raketens fena är kapad vid vänsterkanten.
  - **05c2 (1:04,4–1:05,5):** halvnära kratern är **tom och fryst** (`freezedetect`: 1,07 s utan rörelse). Varken glittret eller asken som reser sig syns.
  - **05d:** detaljbilden börjar med asken redan uppe, och locket slås upp på 0,2 s (1:05,7). Glittret kommer först 1:07,3 (s58,6), efter "glittrar".
- **Rättning:**
  - **05c:** närmare utsnitt (katten 40 %, raketen helt utanför eller hel). På "Titta" (s55,1) vänder katten sig och pekar med armen ut mot kratern, tydligt.
  - **05c2:** två gnistor tindrar i kraterkanten från s55,1 med ett pling. Asken reser sig s55,7–56,2 med ease-out och en liten sättning, och kameran åker långsamt in (1,0 → 1,1).
  - **05d:** locket öppnas på "ring" (s56,6) under 0,4 s. Ringen reser sig 0,3 s, och en gnistskur med glitterljud kommer på "glittrar" (ca s57,6), inte en takt senare.
- **012/008:** 012 visar varje sak i en egen bild medan räven tittar. Förra granskningens punkt 2 är bara halvt gjord: reaktionen finns, upptäckten inte.

### D3. Missödet: tumlingen syns knappt och katten ser inte ledsen ut
**Tid:** 1:27,3–1:33,7 (s78,6–85,0) · **storyboard 07b–07e** · **ägare: 071-stjarnor**
- **Fel:**
  - **Tumlingen:** stjärnan lyfter ur raden på 0,2 s (1:28,8–1:29,0), och bilden klipper bort innan man ser vart den tar vägen.
  - **Katten:** i närbilden 1:29,0–1:30,0 tittar katten snett upp och ser inte ledsen ut.
  - **Månen:** i helbilden 1:30,0 ligger stjärnan redan vid månen. Själva fångsten, kompisen som löser problemet, syns inte.
  - **Ljudet:** det finns inget alls på tumlingen.
- **Rättning:**
  1. **Upptakt:** stjärnan vinglar i otakt s79,6–80,1.
  2. **Tumlingen:** stjärnan glider mjukt ut ur raden s80,1–80,9. Den tippar högst ±20° (ingen snurr) och hörs med ett fallande "plingeling".
  3. **Ledsen katt:** närbild s80,9–82,0 med öronen ner, en liten mun och ett "oj".
  4. **Fångsten:** helbild där stjärnan flyter mot månen och månen fångar den med en liten puff och ett ljud (ca s81,5).
  5. **Tack och glad katt:** stjärnan blinkar tack i närbild, och katten blir glad (som nu, 1:34,0).

  Stäm av mot de nya närbilderna som 071-stjarnor bygger nu.
- **Receptet:** reaktion → paus → kompis löser → glad; [[reaktionstid-for-sma-barn]].

### D4. Discot är filmens blekaste plats, fast det ska vara den livligaste
**Tid:** 1:35,9–2:08,1 (s87,2–119,4) · **storyboard 08a–08m** · **ägare: 071-discot**
- **Fel:** väggen och golvet är ljust gråviolett, ljuskäglorna syns knappt och figurerna är ca 30 % av höjden. Efter den mörka rymden blir discot en dimma i stället för en fest, och matchklippet blir filmens största ljushetshopp (scenpoäng 1,0). Efter matchklippet visas 1,3 s tom dimma (1:36,0–1:37,3) innan figurerna stiger upp från underkanten.
- **Rättning:** discot ligger inte i rymden, så Sannas beslut om mörk rymd gäller inte här, och minnet [[kraftiga-bakgrunder]] gäller.
  - **Rummet:** mörkt koboltblått rum, ett rutigt golv i silver och djup kobolt, och tydliga vita käglor och fläckar som 013:s röda disco. Silverkulan lyser då mot mörkret.
  - **Matchklippet:** blir mjukt, mörkt mot mörkt.
  - **Utdragningen:** börjar med figurerna redan i nedre delen av bilden, så att ingen bild är tom.
  - **Figurerna:** 40–45 % i helbild, som i 013.
- **013/008:** 013:s disco har ett mättat rött golv, starka strålar och figurer på ca 45 %. 008:s disco har mättat lila med strålar.

### D5. Sista refrängen växer inte: stjärnringen är en tunn ellips
**Tid:** 2:08,1–2:16,7 (s119,4–128,0) · **storyboard 09a–09b** · **ägare: 071-slutet**
- **Fel:**
  - **Utsnittet:** 09a har samma halvnära utsnitt som refräng 1.
  - **Ringen:** stjärnringen (2:12–2:15) är en tunn ellips runt raketen. Raketen är ca 25 % av höjden och stjärnorna ca 2 % var. Ringen plattas till ett streck och försvinner (2:15,15).
  - **Glitterregnet:** "det största glitterregnet" syns inte. Refräng 2:s lov är nu större än refräng 3, så refrängerna växer inte.
- **Rättning:**
  - **Ringen:** stjärnorna 8–10 % av höjden var. Ringen kommer långt ovanifrån på "Upp till månen" (s123,3) och växer. Raketen flyger igenom på "åka" (s125,2), och ringen passerar kameran s125,6–126,2: stjärnorna sveper ut förbi bildkanterna, så ingen försvinner i bild.
  - **Glitter och ljud:** tätt glitterregn s125,5–127,5 och ett skimmer som sväller s124,5–126,2.
  - **Utsnittet:** 09a börjar närmare än 04a (zoom ca 1,2).

### D6. Frysningen syns inte, och klistermärkena är kapade
**Tid:** 2:34,2–2:38,6 (s145,5–149,9) · **storyboard 09g** · **ägare: 071-slutet**
- **Fel:** närbilden på katten i fönstret visar de tre klistermärkena bara till hälften, ovanför överkanten. Katten är inte mitt i ett hopp, så frysningen på "glittrar så" ser ut som att inget händer (`freezedetect` hittar ingen frysning).
- **Rättning:**
  1. **Utsnittet:** halvnära, raketen till vänster och alla tre klistermärken hela i en rad ovanför (radie ca 12 % av höjden).
  2. **Hoppet:** på första "glittrar" (s146,8) gör raketen ett hopp.
  3. **Frysningen:** på "glittrar så" (s148,0) stannar allt mitt i luften i 1,0 s (s148,0–149,0): raketen, katten med kawaiiögon och glittret. Ett "ting" hörs, och sången går vidare.
  4. **Släppet:** en liten sättning s149,0–149,3.

  Det här är filmens tydligaste kontrast mellan stilla och livligt. Använd den.

### D7. "Hej då, månen!" utan måne
**Tid:** 2:38,6–2:41,7 (s149,9–153,0) · **storyboard 09h** · **ägare: 071-slutet**
- **Fel:** "Hej då, månen! Hej då!" (s149,75) sjungs över en närbild på katten i fönstret utan måne. Månen kommer först 2:41,7 ([[bilden-pa-orden]]).
- **Rättning:**
  1. **s149,75:** byt ordning. Helbilden med raketen och månen (bilden som nu kommer 2:41,7) kommer först.
  2. **Vinken:** katten vinkar med armen bakom kroppen ut över fönsterkanten ([[vinkande-arm-bakom-kroppen]]).
  3. **s151,5:** månen blinkar med båda ögonen.
  4. **Ca s153,3:** närbild på katten som vinkar, 1,2 s.
- **008:** hunden och kompisarna vinkar i bild när de säger hej då.

### D8. Hemresan: 6 s raket mot en platt grön bakgrund
**Tid:** 2:44,7–2:51,7 (s156,0–163,0) · **storyboard 10a** · **ägare: 071-slutet**
- **Fel:** raketen hänger mitt i bild medan bakgrunden går från rymd till grönt på 0,7 s (2:46,0–2:46,7). Sedan följer 4,5 s helt platt grönt utan träd, kulle eller vänner (`freezedetect`: 2:47,0–2:48,0 står still). Det finns ingen förväntan om att komma hem, och bilden ser ut som en tom skärm.
- **Rättning:**
  - **Nedfärden:** korta den platta delen till ca 2,5 s och låt bakgrunden glida mjukt (ease-in-out) från rymd till blått under hela tiden.
  - **Hemmet:** från ca s159 syns kullens trädtoppar nertill och hunden och ugglan små, tittande uppåt och vinkande. Barnet ser hemmet innan raketen är där.
  - **Silverspåret:** kommer sedan på s162,3 som nu.
  - **Ljudet:** ett fallande sus under klockorna.
- **008:** 008 åker hem på vägen med tulpanerna och kompisarna i bild (3:31–3:43).

### D9. Landningen på månen: raketen dyker upp vid kanten
**Tid:** 0:49,7–0:52,2 (s41,0–43,5) · **storyboard 04e–05a** · **ägare: 071-kullen (`manen/`)**
- **Fel:** när snurran öppnas står raketen redan halvt utanför vänsterkanten (0:50,5–0:50,7), och kameran panorerar fram till den. Man ser aldrig raketen komma ner, så månen, målet för hela refrängen, saknar en ankomst.
- **Rättning:**
  1. **Öppningen:** snurran öppnas mot en tom månyta, med raketens skugga som växer på marken.
  2. **Nedfärden:** raketen sjunker in uppifrån s41,6–43,0 till vänster om mitten, med ease-out och lågan som krymper.
  3. **Landningen:** dammpuff, puff-ljud och studs på fenorna på s43,0.

  Kameran står still.

### D10. Matchklippet: ingen upptakt och inget ljud
**Tid:** 1:34,8–1:36,6 (s86,1–87,9) · **storyboard 07e–08a** · **ägare: 071-stjarnor (07e), main session (ljudet i skarven)**
- **Fel:** närbilden på månen står still i 1,1 s, och klippet till kulan sker tyst.
- **Rättning:**
  - **Månen:** blinkar s86,6, och ett skimmer stiger s86,6–87,2.
  - **På klippet:** ett "pling", och kulans första blänk på s87,2.
  - **Månens snurr:** syns redan från s86,6 (40°/s, enligt anteckningen) så att kulan tar över en rörelse som redan pågår.

  Det blir filmens enda magiska förvandling, så den ska kännas.

### D11. Discots andra varv: 12 s i samma helbild
**Tid:** 1:56,0–2:08,1 (s107,3–119,4) · **storyboard 08h–08l** · **ägare: 071-discot**
- **Fel:**
  - **Andra varvet:** "Snurra runt!" (s110,4), "Stampa med foten!" (s112,0), "Hoppa högt!" (s115,0) och "Vinka till månen!" (s116,5) ligger i samma helbild utan klipp. Snurren på kulan och stjärnorna syns inte i figurstorlek 30 %.
  - **Ugglans solo** i varv 1 är bara 0,5 s (1:43,0–1:43,5), mot 2,2 s för katten och hunden.
- **Rättning:**
  - **Snurra runt:** klipp till kulan i närbild som snurrar, 1,1 s (s110,4).
  - **Stampa med foten:** klipp till halvnära på fötterna mot golvet med glitterdamm, ca 2 s (s112,0).
  - **Hoppa högt:** helbild där alla hoppar (s115,0).
  - **Vinka till månen:** vinken upp mot kulan (s116,5), där ytterarmen går bakom kroppen.
  - **Ugglan:** hoppar i helbilden i stället för i en solobild på 0,5 s, eller får hela "Hoppa högt" i 08g.
- **008:** 008 klipper till var och en (2:43–2:48) och visar sakerna stort mitt i discot (3:01–3:06).

### D12. Effekterna: de stora ögonblicken är fortfarande tysta
**Tid:** hela filmen · **ägare: varje scen för sina effekter, main session för nivån i `satt-ihop.sh`**
- **Fel:**
  - **Mätt:** lyftet (0:32,7, −25 dB) och silverspåret (2:51,3, −29 dB) hörs.
  - **Svaga:** klistermärkena i samlingen ligger på −48 dB och hörs inte under sången. Kritirisen ligger på −42 dB.
  - **Tysta:** det finns inget ljud på glittret i kratern (s55,1–55,7), tumlingen (s80), fångsten, matchklippet (s87,2), discot (en händelse på −42 dB) eller frysningen.
- **Rättning:** sikta på −22 till −28 dB RMS i spåret för huvudhändelserna:

  | Händelse | Sångtid | Ljud |
  |---|---|---|
  | Starten | s23,9 / s24,3 / s25,0 | muller / pschhh / swoosh |
  | Landningen på månen | s43,0 | puff |
  | Kratern | s55,1 / s57,6 | pling / glitter |
  | Missödet | s80,1 / s81,5 | plingeling / puff |
  | Matchklippet | s86,6–87,2 | skimmer och pling |
  | Klistermärkena | s135,45 / s139,95 / s143,15 | klistra |
  | Frysningen | s148,0 | ting |
  | Kritirisen | — | glimt |

  Discot har inga effekter på klappen: kören klappar.

## Mjukhet – ryck, hopp och skarvar

| # | Filmtid (sångtid) | Storyboard | Fel | Rättning | Ägare |
|---|---|---|---|---|---|
| M1 | 0:31,0–0:31,3 (s22,3–22,6) | 03d | Klistermärket **3** kapas av överkanten när det slås upp (förra p. 14 kvar). | Kolumnen 5–8 % ner, radie 100 px, inget utanför bilden. | 071-storyboard (`cockpit/`) |
| M2 | 0:17,3–0:18,3 (s8,6–9,6) | 01b–01c | Den ritade raketen står helt still i 1,0 s (`freezedetect`) före "Nu åker vi". | Låt raketen andas och glansen svepa, eller starta darret s9,2. | 071-storyboard (`kritan-ritar/`) |
| M3 | 0:50,5–0:51,2 (s41,8–42,5) | 05a | Raketen dyker upp halvt utanför vänsterkanten och kameran panorerar ikapp. | Se D9: raketen kommer uppifrån i en stilla bild. | 071-kullen (`manen/`) |
| M4 | 1:00,7–1:04,4 (s52,0–55,7) | 05c | Raketens fena syns som en kapad flik vid vänsterkanten (`bildutsnitt.md`: ingen figur halvt vid kanten). | Raketen hel i bild eller helt utanför. | 071-kullen (`manen/`) |
| M5 | 1:04,4–1:05,5 (s55,7–56,8) | 05c2 | Bilden är fryst och tom i 1,07 s. | Se D2. | 071-kullen (`manen/`) |
| M6 | 1:05,7 (s57,0) | 05d | Locket slås upp på 0,2 s, och asken har redan rest sig (inget i bild visar resningen). | Locket öppnas med ease 0,4 s på "ring". | 071-kullen (`manen/`) |
| M7 | 1:08,7–1:08,9 (s60,0–60,2) | 05r→05e | Katten sitter på filten i närbilden, och i nästa bild är fönstret tomt i en bildruta innan huvudet poppar in på 0,1 s. Det ser ut som att katten teleporteras. | Börja 05e med katten redan i fönstret, eller låt huvudet glida upp under 0,3 s med ease-out efter klippet. | 071-kullen (`manen/`) |
| M8 | 1:28,8–1:29,0 (s80,1–80,3) | 07b→07c | Klippet sker mitt i tumlingen, så rörelsen avbryts. | Klipp när stjärnan har landat i sin bana (se D3). | 071-stjarnor |
| M9 | 1:30,0–1:31,2 och 1:34,8–1:35,9 (s81,3–82,5, s86,1–87,2) | 07c, 07e | Raketens nos och fena kapas vid vänster underkant, också i närbilden på månen före matchklippet. Det stör matchklippets rena cirkel. | Raketen helt ur bild i 07e och hel i 07c. | 071-stjarnor |
| M10 | 1:35,9 (s87,2) | 07f | Läget och storleken stämmer, men ljusheten hoppar från marinblått till blekgrått (filmens största bildskillnad). | Mörkare disco (D4), eller ett ljussken på kulan de första 0,2 s. | 071-discot |
| M11 | 1:36,0–1:37,3 (s87,3–88,6) | 08a | Kulan drar sig undan i tom dimma i 1,3 s, sedan stiger figurerna in från underkanten. | Utdragningen 1 s med figurerna synliga från början, ease-in-out. | 071-discot |
| M12 | 1:43,0–1:43,5 (s94,3–94,8) | 08d | Ugglans solo är 0,5 s, filmens kortaste bild, och hoppar in och ut. | Se D11. | 071-discot |
| M13 | 2:08,1 (s119,4) | 08m→09a | Från discot klipper det till grön/turkos bakgrund nere vid kullen: resan börjar om från marken fast de nyss var i rymden. | Börja 09a högre upp i remsan (kobolt). Ingen grön himmel efter discot. | 071-slutet |
| M14 | 2:14,5–2:15,2 (s125,8–126,5) | 09b | Stjärnringen plattas till ett streck och försvinner i bild. | Ringen passerar kameran och lämnar via kanterna (D5). | 071-slutet |
| M15 | 2:24,0 / 2:28,5 / 2:31,7 (s135,3 / s139,8 / s143,0) | 09d–09f | Klistermärkena poppar in i full storlek på en bildruta (ingen fallrörelse). Raketmärket flyger över ringmärket på väg upp (2:31,7). | `klistermarke.js`: faller in 0,2 s, trycks ihop och sätter sig (013); banorna isär så att inga märken korsar varandra. | 071-slutet |
| M16 | 2:34,2–2:38,6 (s145,5–149,9) | 09g | Märkena är halvt utanför överkanten. | Se D6. | 071-slutet |
| M17 | 2:44,7 (s156,0) | 09h→10a | Hoppklipp: månen försvinner och raketen hoppar från vänster till mitten i samma storlek. | Antingen glider månen ut ur bild (kameran följer raketen 0,8 s) eller ett tydligt byte av utsnitt (närmare). | 071-slutet |
| M18 | 2:46,0–2:46,7 (s157,3–158,0) | 10a | Remsan rusar från marinblått till grönt på 0,7 s, sedan står den still i 4 s. | Jämn, mjuk nedfärd (D8). | 071-slutet |
| M19 | 3:02,7–3:02,9 (s174,0–174,2) | 10d | Kritirisen täcker bildens ytterdelar på 0,2 s, en hård start. | Ease-in: irisen börjar långsamt (0,4 s till halva vägen), sluter sig mjukt runt ansiktet. | 071-outro (`kritiris/`) |
| M20 | 3:11,2–3:12,1 (s182,5–183,4) | 11a→11b | 0,9 s svart mellan prenumerera-kortet och outrot. "Hej då, hej då" kommer s184,3, så det svarta är ett hål. | Låt outrot börja när kortets iris sluter sig (korta kortet 0,6 s i `satt-ihop.sh` eller överlappa). | main session |
| M21 | 1:09,3 (s60,6), 1:35,9 (s87,2), 0:52,2 (s43,5), 2:17,4 (s128,0), 2:59,7 (s171,0) | 05e, 07f, 05a, 09c, 10c2 | Klippen ligger ca 0,2–0,26 s från närmaste slag i rutnätet (storyboarden kallar s60,6 "på slaget"). Rutnätet är ungefärligt. | Mät slagen ur `sang.m4a` med en slagdetektor eller i örat, och flytta de stora klippen (s60,6 och s87,2 först) till slaget, högst ±0,05 s. | main session |
| M22 | 0:49,0–0:49,1 (s40,3–40,4) | 04e | Snurrans första kil syns direkt i full storlek på en bildruta. | Liten sak; låt spetsen börja mindre i `kritovergang` om det märks i örat-och-ögat-passet. | main session |

## Sammanfattning

**Topp 5 dramatik**
1. **Starten (D1):** muller, huk och raketen som lämnar bilden på "Wiii", s23,9–25,3.
2. **Fyndet i kratern (D2):** glitter på "Titta", asken som reser sig på "där", gnistor på "glittrar". Nu är bilden tom och fryst i 1 s.
3. **Missödet (D3):** se tumlingen, kattens ledsna närbild och månen som fångar stjärnan, med ljud.
4. **Discot i kraftiga färger (D4):** mörk kobolt och silver i stället för blek dimma. Det ger också ett mjukt matchklipp.
5. **Sista refrängen och frysningen (D5 + D6):** en stor stjärnring som raketen flyger igenom och en riktig frysning mitt i ett hopp.

**Topp 5 mjukhet**
1. **M7:** katten som teleporteras in i fönstret vid starten från månen (1:08,7).
2. **M17 + M18:** hoppklippet när månen försvinner (2:44,7) och den ryckiga nedfärden hem.
3. **M10 + M11:** ljushetshoppet i matchklippet och den tomma dimman efter.
4. **M15 + M16:** klistermärken som poppar in och kapas av överkanten.
5. **M4 + M9:** raketen kapad vid vänsterkanten (05c, 07c, 07e), och M1: trean kapas i cockpit.
