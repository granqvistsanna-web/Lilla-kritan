# QA – avsnitt-046-en.mp4 (Doctor Visit, engelska)

Granskat 2026-12-05. Filmen från 2026-12-05 13:51 granskades. Två för korta pauser rättades, och filmen mastrades om samma kväll (se Fix).

**Ladda upp på nytt: ja.** Den schemalagda videon (6 dec 17:00, https://youtu.be/2t_pGhvv33g) har den gamla filen. YouTube kan inte byta fil, så videon måste tas bort och laddas upp igen (ny länk). Den gamla filen ligger i `film/aldre/avsnitt-046-en-fore-paus.mp4`.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 2:13,6–2:14,0 | Shannys "Ooh! A little cold?" (61) följdes av "And it tickles!" (62) efter bara 0,36 s tal till tal. Det är under 0,6 s. | **fixat** (62 +0,35 s) |
| 2:23,8–2:24,3 | Shannys "There! The doctor heard your tummy." (19) följdes av "You did so well, bunny!" (63) efter 0,50 s. | **fixat** (63 +0,12 s) |
| 0:16,0–0:20,6 | Kritan har ritat konturen av stetoskopet och väntar 4,6 s i tystnad innan det fylls i. Det är samma "döda ögonblick" som i 057, men kritan står inte framför någon figur. | notering |
| 4:26,6–4:31,2 | Bilden står still i 4,6 s (pallen i närbild, bara gnistor) medan barnet letar efter leoparden. Pausen är avsiktlig, och leoparden tittar fram 4:31. | notering |
| 5:39,8–5:45,6 | Tyst 5,8 s efter "See you soon!", före kritirisen och prenumerera-kortet. Det är slutet, så det är OK, men det är långt. | notering |
| 3:11,9 | Kaninens "ooo" efter "all good!" (whisper hörde det som ord i den långa transkriptionen, men i ett kortklipp hörs inget tal). | ok |
| – | Titeln "Doctor time today, bunny?" (06) är lite ovanlig engelska, men den är begriplig och fungerar för små barn. | notering |

## Fix

- `scener/mottagningen/rader-en.json` (bara EN): rad 13, replik 62 offset 10,0 → 10,35. Rad 14, replik 63 offset 3,38 → 3,5. Kaninens fnissande i rad 13 börjar på replik 62, så det flyttas med 0,35 s.
- Renderat om bara scentid 128,5–137,0 s med `render.mjs --en --fran --till` i full kvalitet och lagt in den biten i `mottagningen-en.mp4`. Effekt-wav:en skrevs om med `--bara-ljud --en`, och filmen sattes ihop med `bash film/satt-ihop.sh --en`. Allt kördes genom `rendera-plats.sh`.
- Längden är oförändrad, så kapitlen i `en/youtube.md` gäller fortfarande.
- Gamla filer: `film/aldre/avsnitt-046-en-fore-paus.mp4` och `scener/mottagningen/aldre/mottagningen-en-fore-paus.mp4`.

## 1. qa-film.sh

- Längd 352,0 s (5:52), I −14,3 LUFS, true peak −1,6 dBFS.
- svart: 5:43,9–5:45,4 (kritirisen före prenumerera-kortet) och 5:51,2–5:51,9 (slutet). Båda är avsiktliga.
- fryst >3s: 4:26,6 i 4,6 s (letpausen, se tabellen).
- tyst >3s: 20 ställen, de längsta 0:16,0 (4,6 s), 0:22,9 (5,2 s, kritsvepet och kaninen som går in) och 5:39,8 (5,8 s, slutet). Resten är 3,0–4,2 s och kommer från EN-pauserna, reaktionsslagen och barnets tittpauser.
- färgomfång, boil kod och boil film (median 2,0 px/s, gräns 4,0): tomma. Röst tvärt vid klipp (32 klipp): tomt.
- krita kod: "egen krita". Det är väntat, eftersom avsnittet är äldre än 052 (regeln gäller från 052, och äldre avsnitt rättas när de renderas om).
- röst filer: "14-nallen-ar-med slutar tvärt". Det är den svenska röstfilen (`rader.json`) och gäller inte EN.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 51 repliker i `en/rost.txt` finns, i rätt ordning och med rätt text. Inga saknas och inga är extra.
- Whisper fastnade i en loop efter 4:47 i den långa transkriptionen. Jag gjorde om slutet (4:43–5:52) på ett utklipp, och där finns allt från "Look! The crayon is drawing again." till "See you soon!".
- Inga svenska ord: kaninens hej och hej då är de engelska ljuden ("Hi there", "Bye-bye"), och doktorn säger "Mm-hmm" och "Hmm".
- Inga ord är avklippta. Skrattet i 62 ("Ha-ha!") och [chuckles] i 45 och 48 hörs.

## 3. Tempo

- Efter fixen är kortaste pausen tal till tal 0,62 s (19 → 63) och 0,71 s (61 → 62). Alla andra pauser är över 0,6 s.
- Reaktionsslagen finns: doktorns "Mm-hmm", kaninens fniss, brr och jippi kommer mellan replikerna.
- Shanny kommer efter handlingen: hoppet före "Hop… and hop!", örat som ramlar före "Whoa!", stjärnan som ritas före "A star!".

## 4. Bild (1 bild/s hela filmen, 6 bilder/s runt 0:22, 1:39, 1:56, 3:59, 4:04, 4:28 och 4:56)

- Introt *Little Animal Stories!* (boken med kaninen i fönstret) är rätt och slutar 5,2 s.
- Ritintrot (stetoskopet) zoomar in till vitt och klipper till mottagningen.
- Kaninen hoppar upp på britsen (1:39–1:44). Doktorn står framför, och inget går genom något.
- Leoparden ramlar (4:04–4:10) framför doktorns ben ner på golvet. Det klipper sedan till bakom pallen.
- Stjärnorna (4:46–5:05): kaninens stjärna hamnar på bröstet och leopardens på huvudet.
- Kaninen öppnar munnen på "Open wide…" (3:37) och på sina egna ljud.
- Det engelska prenumerera-kortet är sist, efter svart.
- Inga tjocka vita kanter och ingen figur som snurrar.

## 5. Ljud

- Loudness: I −14,3 LUFS, true peak −1,6 dBFS. OK.
- Klick: inga hörbara klick. Jag kollade sampelhopp över hela den nya mixen (se nedan).
- Musiken dränker inte rösten: whisper får ut varje replik ur hela mixen.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig, enkel amerikansk engelska för små barn: "Up on the table! Hop… and hop!", "Open wide… aaah!", "Whoa! The ear flopped down!". Det är inte en rak översättning.
- Inga djurnamn i det som sägs: "the bunny", "the leopard", "the doctor".
- Inget "What can it be?". "Hmm… what's it going to be?" (02) och "Hmm… what can we do?" (09) är andra repliker.
- Inget "babies" i titel, beskrivning eller taggar.
- Titeln "Doctor Visit with the Bunny" stämmer med miniatyren ("Doctor Visit", "6 min"). Filmen är 5:52.
- Kapitlen (0:00–5:02) stämmer med whispers tider. Fixen ändrar inte längden.

**Klar att ladda upp: ja** (den nya filen).
