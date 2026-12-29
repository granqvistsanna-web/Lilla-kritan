---
name: miniatyrer
description: YouTube-miniatyrer för Lilla Kritan och Tiny Crayon TV i husets stil, "färgstrimman" – en sned kritstrimma i avsnittets färg till vänster med titeln i Fredoka, en stor gul cirkel med videons ungefärliga längd ("4 min", "25 min") som klipps av hörnet, och en nära hjältebild med ett glatt ansikte till höger. Svensk och engelsk bild ur samma data, B-bilder för A/B-test för hand (Test & Compare fungerar inte för barnvideor), granskning i mobilstorlek med tidsbrickan, render till PNG under 2 MB. Use when the user says "miniatyr", "thumbnail", "miniatyrbild", "ny thumbnail", "thumbnail för avsnitt", "färgstrimman", or an episode or mix is ready for YouTube and has no thumbnail.
---

# Miniatyrer – färgstrimman

Alla miniatyrer ser likadana ut, så att en förälder känner igen kanalen i flödet och ett barn hittar en glad figur att peka på.
Stilen bestämdes 2026-11-07 (skisser i tre rundor, Sanna valde): **sned strimma, ingen glans, Fredoka, inget kanalnamn**.

```
┌──────────┬─────────────────────────┐
│ (4 min) ╱                          │  cirkeln: stor, gul, klipps av hörnet
│        ╱      ☺  hjälten           │
│ Gröna ╱       nära, glad,          │  titeln: färgordet stort, resten mindre, lutad som kanten
│ sången╱       ansiktet stort       │
│      ╱                     [3:37]  │  högra nedre hörnet: YouTubes tidsbricka, inget viktigt där
└─────╱────────────────────────────┘
  strimman i avsnittets färg, vit klistermärkeskant, mjuk skugga
```

## Delarna

| Fil | Vad |
|---|---|
| `verktyg/miniatyr.js` | Strimman, titeln och cirkeln (`miniatyr.strimma(parent, { farg, titel, cirkel, kanal })`; granskningssidan fyller cirkeln med längden). Mått i en 1280×720-ruta. Ljusa färger (gul, vit, ljusrosa) får mörk text och vit cirkel av sig själv. |
| `verktyg/miniatyr-textur.png` | Strimmans kritstruktur: en lugn gråskaletextur ur OpenArt ("Drag 1", vald 2026-11-07) som läggs över färgen med soft-light, så att samma fil fungerar för alla färger. Byt den bara mot en lika lugn. |
| `verktyg/miniatyr.html` | Listan `MINIATYRER` (en rad per bild) och granskningen: alla stort, i mobilstorlek (168 px) och på datorns startsida, med tidsbricka och YouTube-titel. Tangenter: `e` engelska, `d` mörkt flöde, `k` kanalnamn på/av. `?id=014&en` visar en bild ensam (för render). |
| `verktyg/miniatyr-dinoland.html` | Dinolands egen miniatyr, se Regler. |
| `verktyg/miniatyr-render.mjs` | `node verktyg/miniatyr-render.mjs 014` → `miniatyr-strimma.png` och `miniatyr-strimma-en.png` (1280×720) i avsnittets `thumbnail/`. `014-b` ger B-bilden. Utan id: alla. |
| `produktion/youtube/miniatyr-test.md` | Loggen för A/B-testen. |
| `avsnitt/NNN/thumbnail/miniatyr-utan-text.png` | Hjältebilden, 1280×720, utan text. |

## Steg för en ny miniatyr

1. **Hjältebilden.** Bäst är en egen bild ur avsnittets kodscener, poserad för miniatyren. Mall: `avsnitt/014-grona-traktorn/thumbnail/hjalte/`
   (kit-scenen med vägen, inga träd eller moln, traktorn med Lova, `kit.kor(() => b.pose(pose), 4)` och render vid 3 s, eftersom poserna glider in):
   `node ../scener/render.mjs hjalte 3` i `thumbnail/`, sedan `ffmpeg -i hjalte/stills/3.jpg -vf scale=1280:720 miniatyr-utan-text.png`.
   Går det inte, ta en bild ur filmen (`ffmpeg -ss <s> -i film/… -frames:v 1`) eller en äldre `miniatyr-utan-text.png`.
   - **En hjälte med ansikte, kameran nära.** Ansiktet ska synas i 168 px: sikta på att ansiktet är minst en femtedel av bildens höjd.
     Glad: skrattar, armarna ut eller upp, står upp i fordonet så att kroppen syns.
   - Hjälten står i den högra delen, med ansiktet kring x 800–950 av 1280. Vänstra tredjedelen täcks av strimman, så lämna den tom (himmel, vägg).
   - Högst tre figurer, inget annat i avsnittets färg än hjältens sak, inga träd och moln som skräpar ner. Bara sådant som finns i avsnittet.
   - Figurer vänds aldrig runt (2D-urklipp), de speglas högst.
2. **En rad i `MINIATYRER`** i `verktyg/miniatyr.html`: `id`, `bild`, `farg`, och `sv` och `en` med `tid` (filmens längd, `ffprobe -v error -show_entries format=duration -of csv=p=0 film/…`), `titel` och `yt` (YouTube-titeln ur `youtube.md`). En gammal bild med hjälten för långt bort zoomas med `hjalte: [skala, x, y]` (hjältens nederkant mitt; den hamnar vid 870, 705). Mixar får `ut:` (mappen bilderna sparas i).
3. **Granska** från repots rot: `python3 -m http.server`, öppna `/verktyg/miniatyr.html`. Titta på mobilraden först: syns ansiktet, går titeln att läsa, skiljer sig bilden från de andra? Kolla engelska (`e`) och mörkt flöde (`d`).
4. **Rendera:** `node verktyg/miniatyr-render.mjs <id>`. Kontrollera PNG:erna (under 2 MB).

## Regler

- **Färgen:** färgsånger tar sin färg (`farg`). Andra avsnitt tar huvudsakens eller platsens färg; den får gärna vara samma som hjälten, den vita kanten håller isär dem.
- **Titeln:** två rader, färgordet eller huvudordet först och störst. Högst tre ord. Engelska kortas: "Green Song", inte "The Green Song".
- **Kritans musik** (081, 082, 083 och framåt; Sanna 2026-12-14 *"A, note sticker"*): `sang: 1` på raden ger en not som klistermärke under titeln, så att det syns att det är en sång. Röd på ljus strimma, gul på mörk. Färgsångerna och andra redan publicerade sånger lämnas som de är.
- **Vad man lär sig** (Sanna 2026-12-17: *"thumbnails med lär presterar bättre"*): `lar: 'Lär dig räkna'` under `sv` (och `lar: 'Learn …'` under `en`) ger en gul etikett som i Kritans bok, överst till höger om cirkeln. Den går fram till x ca 700, så hjältens huvud ska stå till höger om det eller under y 120. Kort och sant mot filmen, högst ca 16 tecken (längre text krymper och går inte att läsa i 168 px): "Lär dig räkna" (084), "Lär dig odla" (081), "Lär dig formerna" (085), "Lär dig färgerna"/"Learn Colors" (färgsångerna), "Lär dig ABC"/"Learn the ABCs" (Kritans ABC). Bara där filmen lär ut något man kan räkna som kunskap (färger, bokstäver, siffror, former). **Kritans ord** (103 och framåt) får "Lär dig 10 verb" (antalet ord i filmen) i bokmallen (Sanna 2026-12-22, ordförråd räknas; *"förtydliga badge om att det är 10 verb"*). **Kritans resa** (104 och framåt) får "Lär dig ord" i stället för "Lär dig djuren" (vald av Sanna 2026-12-23; "Utveckla ordförrådet" blir för litet att läsa i mobilen). Inte på vardagsberättelserna (borsta, tvätta, städa, klä på sig, pottan, tandläkaren, doktorn: Sanna 17/12 *"inte riktigt utbildande moment"*), inte heller på julluckor, Gissa, tittut, bad, lek eller läggdags.
- **Kritans resa** (104 och framåt; Sanna 2026-12-22 *"savannen in a badge that can be swapped out for different videos"*): titeln är alltid `['Resa','till']` och platsen står i ett märke under: `plats: '#D42A20'` på raden (märkets färg) och `plats: 'savannen'` under `sv` (ordet). Platsens djur är hjältarna, stora i förgrunden, och nallen är liten i bussens fönster (*"more focus on savanna animals and small teddy"*). Lugna färger i **hjältebilden** men inte urblekta: `mattnad: .74` på raden. Grafiken (strimman `#4F9A3A`, märket `#D42A20`, etiketten) behåller sina klara färger (Sanna 2026-12-22: *"the savanna thumbnail is too saturated"*, sedan bara hjältebilden, inte grafiken; den första Flow-bilden var tvärtom *"washed out"*). Marken mörkare än djuren. Mall: `104-el`.
  **Ett djur per bild** (Sanna valde 2026-12-22, efter att tre djur blev *"a bit too cluttered"*; ersätter de tre djuren ovan): ett djur stort och nära med ansiktet mot oss, nallen liten i bussfönstret med öppna ögon, slät bakgrund utan växter och moln. Djuret sitter i förgrunden och beskärs av nederkanten. **Bussen står mindre i bakgrunden till höger, aldrig framför djuret** (Sanna 2026-12-22: *"keep bus in bg as djungel or savannen"*). Görs med ElevenLabs: `produktion/youtube/kritans-resa-hjaltar-elevenlabs/` (`jobb.py`, `gen.py`, `spara.py`), raderna `104-el`, `106`, `107`, `108`.
- **Mättnad i Flow-hjältar:** skriv inte "saturated" eller "deeper" i prompten. Be om samma mjuka färger som i referensbilden och justera hellre efteråt (`mattnad` på raden, 1 = som bilden är).
- **Dinoland** (Sanna 2026-12-22 *"these need their own type of thumbnails"*, *"sketch unique thumbnails template for dinoland videos"*): egen mall, aldrig färgstrimman eller minutcirkeln. `verktyg/miniatyr-dinoland.html` (en rad per avsnitt i `DINO`: `titel`, `farg`, `ljus`, `tagg`, `kontur`, `bild`, `ut`) och `node verktyg/miniatyr-dinoland-render.mjs [id]` → `thumbnail/miniatyr-dinoland.png`.
  Mallen är **ryggtaggarna** (Sanna valde B och godkände den färdiga 2026-12-22, före titeln i himlen och stenen): vänstra fältet är dinons rygg med runda taggar mot bilden. **Färger och bokstäver som i filmen** (*"match colours and font more to style of video"*): fältet i introhimlens rosa `#F6BCD3`, taggarna och den korniga kritkonturen i figurens färger (`#C83B65`, `#6E2245`), inga vita klistermärkeskanter. "Dino / land" som introts titel (Fredoka, `#C8364A`, gräddvit kant, på en våg), avsnittets titel under som "Avsnitt 1" i introt (gräddvit med tunn kant), släta bokstäver. **Luft** (*"looks a bit cramped"*): bara de två titlarna i fältet, inget fotspår och inget nummer (det står i YouTube-titeln), minst 50 px marginal. Titeln högst två rader, ca 11 tecken per rad, och säger vem som gör eller vill vad ("Dinon vill ha frukt"; "Stenar till frukten" var för stelt). Fält, taggar och kontur byts med avsnittets färger ur filmen, inget viktigt nere till höger.
  Hjälten görs i Flow (Sanna: *"create flow hero"*), Nano Banana 2.1, med två stillbilder ur filmen som referens: båda dinorna stora i högra halvan (x över 640 av 1280), ansiktena mot tittaren, öppna ögon och glada munnar, vänstra 45 % bara himmel och gräs, filmens mjuka färger, och sakerna i filmens färger (stenarna grå, Sanna 22/12 *"stone should be gray"*: Flow gjorde den stora blå). Förlaga: `produktion/da2/stenar-till-frukten/thumbnail/flow/flow-original.jpeg`.
- **Kritans ABC** (Sanna 2026-11-26): seriens märke är bokstavsklossen (`abc: { bokstav: 'F' }` på raden), en träkloss med bokstaven, och titeln `['Kritans','ABC']` under. Strimman i bokstavens färg (`A_ROD` i filmens `index.html`), cirkeln med längden står kvar. Hjälten är kompisens jubelnärbild ca 2:30, `node produktion/youtube/alfabet/miniatyr-hjalte.mjs <scenmapp> <t>` (hörnmärket gömt, spegelvänd; ett tredje argument gömmer saker som sticker fram vid strimman, t.ex. `'#saker > g:nth-child(2)'` för dörren i D). Kompisen zoomas `hjalte:[1.12, mitten-x, fötter-y]` så att alla är lika stora med mitten vid x 870 och luft ovanför; högre figurer (elefanten) lite mindre. Titeln: "Kritans" litet, "ABC" stort. Mall: raderna `abc-a-r3` … `abc-e-r3`.
  **Nya hjältar (Sanna godkände alla 31 den 2026-12-22):** figuren stor och skrattande med en sak ur berättelsen mot en lugn färgad vägg, i stället för filmens stillbild. Görs med ElevenLabs API (Nano Banana 2, ca 250 krediter per bild, fråga före krediter): `produktion/youtube/alfabet/hjaltar-elevenlabs/` (`jobb.py` har promptmallen, `gen.py` hämtar bilden, `passa-in.py` flyttar en hjälte rätt). Kör `jobb.py && gen.py`, så att gamla prompter aldrig skickas. Raderna `abc-*-r3-flow`, filerna i bokstavens `thumbnail/flow/`.
- **ABC väska** (recept 4; Sanna godkände A 2026-12-29): som Kritans ABC, med bokstavsklossen, strimman i bokstavens färg och "Lär dig ABC", men titeln `['ABC','väska']`. Hjälten är älgen i filmens plagg med kritans sak, ur filmen (`abc_vaska_<b> frame <s>s`), flyttad åt höger så att den går fri från strimman (`hjalte:` på raden kan inte flytta så långt). Mall: raden `abc-vaska-a` och `produktion/youtube/alfabet/abc-vaska-a/thumbnail/hjalte.sh`.
- **Inga djurnamn** i titeln, som i allt som sägs (CLAUDE.md). "Rosa sången", aldrig figurens namn.
- **Cirkeln visar videons längd, ungefär:** hela minuter, avrundat (3:05 → "3 min", 3:34 → "4 min", mixen 25:10 → "25 min"). Sanna 2026-11-07: föräldern ser direkt hur lång stund det är. Längden tas ur respektive språks film (`ffprobe`) och står som `tid` under `sv` och `en`, eftersom klippen är olika långa (Rosa sången 3:05, The Pink Song 3:34). Ändras filmen, ändra `tid` och rendera om.
- **Kritans bok** (Sanna 2026-11-28, skiss E3 "just the season" vald för alla årstider; serien får flera avsnitt per årstid): egen mall, inte strimman.
  `verktyg/miniatyr-bok.html` (årstiderna i `ARSTID`, avsnitten i `BOK`) och `node verktyg/miniatyr-bok-render.mjs [id]` → `thumbnail/miniatyr-bok.png`.
  Årstidens himmel och mark, årstidens märke uppe till vänster (solen med ansikte, lönnlövet, snöflingan, tulpanen), en gul etikett överst som säger vad man lär sig, **"Lär dig årstiderna"**, och **årstiden stort** ("Sommar", "Höst", "Vinter", "Vår"). Etiketten ersatte "Kritans bok" (Sanna 2026-12-01: tydligare, vad lär man sig?). Den går aldrig över hjälten, och titeln står på himlen, aldrig på snön. `lar:` på raden byter etikettens text (066 "Lär dig om vintern"), hjälten stor och glad till höger.
  Hjälten klipps ur figurens `uttryck.html` med `node verktyg/figur-klipp.mjs <karaktärsmapp> avsnitt/NNN/thumbnail/hjalte-klipp.png jatteglad <pose>`. Varje avsnitt får en egen pose (Sanna 28/11 "change up poses"): 062 `vanster` (håller glassen), 063 `magen`, 064 `hurra`, 065 `lutaV`, 066 med en vante på och den bara tassen mot vanten på grenen (`thumbnail/hjalte-letar.mjs`, titeln "Hitta vanten", inget märke, 12/12, eftersom 064 redan är kaninen i vintern, Sanna 30/11). **Ingen längd** (*"4 min dont need to be included for these short ones"*).
  Ett nytt avsnitt i en årstid får en ny rad i `BOK` med sin egen hjälte, pose och **avsnittets sak** (`sak:` på raden, t.ex. glassen i 062, helst framför eller i handen på hjälten, aldrig över titeln); årstiden och titeln är desamma, så att serien känns igen. Undantag: samma figur i samma årstid får avsnittets sak som titel och märke (`ord`, `marke`, `vrid` på raden; 068 "Moroten"). `?exempel` visar 062 bredvid två påhittade sommaravsnitt (grisen med sandslottet, ankan med badringen). Skisserna (A–C, B2–B5, E1–E3): `avsnitt/062-sommaren-i-boken/thumbnail/skiss/`.
- **Bondgårdsböckerna** (075–077, 080; Sanna 2026-12-13 *"a bit more farm themed"*): `gard: 1` på raden ger filmens kullar och grusväg (`gard: 'jord'` ger ett land), gården i `sak` (ladan, staketet, djuren), leoparden i hatt och snickarbyxor. Bilden visar det titeln säger (kon i "Mjölka kon"). Pose per avsnitt och djuren: `node verktyg/miniatyr-bondgard.mjs`. Inget viktigt nere till höger (tidsbrickan).
- **Inget kanalnamn i bilden.** YouTube visar namn och profilbild under miniatyren, och i 168 px går texten inte att läsa. Igenkänningen kommer från strimman. (`--kanal` finns om det behövs i ett särskilt fall.)
- **Ingen glans**, inga gradienter, inga pilar, ingen text som skriker. Inget läskigt, inga överraskningsansikten och inget som inte händer i filmen: YouTube straffar vilseledande och "sensationella" barnminiatyrer.
- **Inga kända serier, figurer eller varumärken** (CLAUDE.md).
- Rör inte en publicerad miniatyr (`miniatyr.png`). Strimman sparas bredvid som `miniatyr-strimma*.png`, och Sanna byter själv i YouTube Studio.

## A/B-test

YouTubes **Test & Compare fungerar inte för videor gjorda för barn** (hjälpsidan: *"You cannot use this feature on videos that are made for kids"*, kollat 2026-11-07).
Därför testar vi för hand, med en växling vecka för vecka. Det är svagare än ett riktigt A/B-test, så följ upplägget noga.

**Göra B-bilden.** Lägg `b: { …, test: 'vad som prövas' }` på raden i `MINIATYRER`. B blir en kopia av A med bara det som står i `b` ändrat:
**en sak i taget** (hjältens utsnitt eller pose, titelns ord, cirkeln med eller utan, färgen). Granskningssidan visar B direkt efter A.
`node verktyg/miniatyr-render.mjs 014-b` ger `miniatyr-strimma-b.png` och `-b-en.png`. Exempel: 014-b, ansiktet närmare (`hjalte: [1.3, 800, 531]`).

**Köra testet** (en video som är minst två veckor gammal, så att premiärtoppen är över):
1. Fyra veckor, byt bild samma veckodag varje gång. **Svenska kanalen A, B, A, B. Engelska kanalen B, A, B, A** (omvänd ordning tar bort veckans slump: lov, helger, algoritmen).
2. Efter varje vecka: Studio → videon → Analys → Räckvidd, välj veckan, skriv in **visningar av miniatyren (impressions)**, **klickfrekvens (CTR)** och **genomsnittlig visningstid** i loggen.
3. Mindre än ca 1 000 visningar av miniatyren per vecka: förläng med två veckor till (A, B) innan du drar slutsatser.
4. **B vinner** bara om B:s CTR är högre i alla B-veckor än i veckorna bredvid, och minst ca 15 % högre totalt, utan att visningstiden sjunker.
   Annars **behåll A** (husstilen). Lika = A.
5. En vinst som gäller stilen (t.ex. närmare ansikten) förs in under Regler ovan, med datum och testets rad i loggen.

**Loggen:** `produktion/youtube/miniatyr-test.md`, en rad per vecka och kanal, och en slutsats per test.

## Varför stilen ser ut så här

- Barnet pekar, föräldern väljer. Bilden ska vara lätt att peka på (ett stort glatt ansikte) och kännas lugn och trygg för en förälder.
- Föräldern läser, barnet gör det inte: därför bara två–tre ord, och samma ram varje gång så att kanalen känns igen.
- En studie av ca 38 600 lärande barnvideor fann att miniatyrer med saker drog fler visningar än med människor; fordon och djur passar kanalen.
- Bilden bedöms i 168 px (mobil, nästa video), inte i full storlek. Där syns ett ansikte och en färg, sällan mer.
