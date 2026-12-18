# YouTube-uppdatering 18 dec 2026

Sanna 18/12: byt fler titlar med sökord, lägg in de nya miniatyrerna, ladda upp nya godkända videor, och kom igång på polska kanalen (miniatyrer + en startomgång videor och shorts). En subsession per kanal, så att de inte byter kanal under varandra i Studio.

## Regler för alla fyra

- **En kanal åt gången, i kö.** Läge 19/12: DE klar, LK titlar/miniatyrer klara, PL första tur klar. Nu EN (Color Songs) → LK (Jultittut grisen + 14 Gissa Maten, Sanna ja 19/12) → PL → EN (5 mixminiatyrer när Flow-bilderna är klara). Studio har en aktiv kanal för hela Chrome, och en annan kanals sidor ger "Hoppsan! Ett fel uppstod" eller "du har inte behörighet", också via `/channel/<id>/`. Sessionen vars tur det är byter kanal i kontomenyn. När den är klar i Studio skickar den "Studio ledigt" till nästa session och rör sedan inte Studio igen. Den som väntar förbereder texter och miniatyrer under tiden.
- Följ `memory/youtube-studio-automation.md` (spellistornas sena kryssrutor, en batch per video, schemaläggning med riktiga tangenttryck, daglig gräns ca 15 uppladdningar per kanal).
- Live-videor byts inte ut, bara titel, beskrivning och miniatyr får ändras.
- Inga djurnamn, aldrig "bebisar", aldrig "lugn" om sångerna, ingen "·".
- Efter varje video: uppdatera avsnittets `youtube.md` (länk, datum, status) och `python3 verktyg/feedback.py status schemalagd|live EP`.
- Committa bara egna filer.

## 1. Lilla Kritan (svenska) – session "LK"

**a. Titlar med sökord, de 22 bilderböckerna som är kvar** (förslagen i `titlar-sokord-forslag.md`, Sanna valde 18/12 att byta nu i stället för att vänta på testet):

| Avsnitt | Video |
|---|---|
| 022 | dPtPVL8wsD0 |
| 023 | oNqsUKwfdJM |
| 024 | dWbjucD0HxE |
| 026 | PLi6DDMyiGw |
| 027 | NT1lrXPVHWs |
| 029 | tIbOVrBrcok |
| 046 | kihH0sYVS30 |
| 049 | 5tLmreNCAJQ |
| 052 | 9yqc5y063wQ |
| 053 | zBMx7D2r3Jw |
| 054 | jqqfrSXKnsA |
| 055 | kTrM2mZHrkc |
| 056 | L_FBP0kAXxw |
| 057 | gkSWr9khcrA |
| 059 | XWoBAwtjtP8 |
| 060 | 1lJI3nMl3jk |
| 061 | 2dlHVMDoSPU |
| 062 | oJSPzaZp9DM |
| 063 | 8qcx9wdSv-M |
| 064 | 9p2nvHSxhh0 |
| 065 | xGBCGVc8wXA |
| 066 | dQPgd7YIdn4 |

034 och 035 finns inte som egna videor (035 är lucka 6). Läs titeln i Studio först och jämför med "Nu"-kolumnen; avviker den, skriv upp det och fråga. Uppdatera `## Titel` i varje `youtube.md` och läget överst i `titlar-sokord-forslag.md`.

**b. Nya Flow-miniatyrer** (`thumbnail/flow/miniatyr-strimma.png`, 18/12) på videor som redan ligger uppe: 003, 007, 013, 017, 019, 030, 031, 033, 052, 055 och mixarna mix-1, 3–10, tittut-mix, jul-mix, leka-mix. Bara de som finns på kanalen; kontrollera att filen är under 2 MB. Notera i `youtube.md` vilken miniatyr som ligger uppe.

**c. Nya godkända videor:** `uppladdning-2026-12-17.md` (avsnitt Lilla Kritan) plus status Klar i `videos.json` som saknar YouTube-länk. Jämför först med Studio, så att inget laddas upp två gånger. Fråga Sanna om tider som inte står i planen.

**Läge LK 2026-12-19 natt:**
- a. Klart: alla 22 titlar bytta och kontrollerade i Studio; alla hade "Nu"-titeln före bytet.
- b. Klart: Flow-miniatyren på 003, 007, 013, 017, 019, 030, 031, 033, 052, 055 och mix-3–10 samt jul-mix. Tittut-mixens Flow-bild såg konstig ut (Sanna), den har nu Sannas egen bild (lammet bakom trädet) i strimman. Mix-1 och leka-mix finns inte på kanalen. Flow-miniatyrer finns också för 004, 012, 014, 023 och 024, men de stod inte i listan och väntar på Sannas ja.
- c. Hela LK-delen av planen 17/12 låg redan uppe (081–085, 078, 087, 089, mix-9 och mix-10 schemalagda; 081 schemalagd 18/12). Klara utan länk: Jultittut grisen (planen: 21 dec 09:00, saknar `youtube.md`), 14 Gissa Maten 16:9 (planen: 28 dec–10 jan 09:00; sol saknar svensk text, fem av filerna ligger under frukt-och-gronsaker) och januari-shortsen (`shorts-plan-januari.md`, inte beslutad). Väntar på Sanna.
- c, 19/12 (Sanna "Ja, båda"): **Klart, 15 uppladdningar.** Jultittut grisen https://youtu.be/zRUt2O7ytgU (21 dec 09:00, Tittut + alla avsnitt). 14 Gissa 16:9 kl. 09:00: pizza 28/12, apelsin 29/12, spagetti 30/12, banan 31/12, hamburgare 1/1, melon 2/1, pumpa 3/1, potatis 4/1, lök 5/1, ärtskida 6/1, aubergine 7/1, rödbeta 8/1 (ny spellista `Gissa teckningen – Maten`), sol 9/1 och blomma 10/1 (Korta klipp). Länkar i `shorts/gissa/youtube-text.md`, status schemalagd i videos.json. Nio nya Gissa-miniatyrer (raderna gissa-lok … gissa-blomma i `verktyg/miniatyr.html`). Januari-shortsen är inte med. Studio lämnat till PL.

## 2. Tiny Crayon TV (engelska) – session "EN"

Kanal `UCCAv9FC6qpGIYhHSB6xFi6w`. Miniatyrerna `miniatyr-strimma-en.png` i `thumbnail/flow/` (003, 007, 031, 033, 052, 055, mix-10) på de videor som finns. Uppladdningar ur planen 17/12 (081-en, 082-en 9 jan) och övriga godkända `-en` som saknas.

## 3. Kleine Kreide (tyska) – session "DE"

Kanal `UCfMCEVQQx9KNGpcgjaOSPLw`. Miniatyrerna `miniatyr-strimma-de.png` (052, 055). Uppladdningar ur planen 17/12 (076-de 20 dec, 020/024/021/056/060/049-de) och godkända Rate mal-shorts. Tysk text genom skillen `tysk-putsning` innan den läggs upp.

## 4. Mała Kredka (polska) – session "PL"

Kanal `UCn-yaEQjr-ELkY5qx-bT2Fw`, anteckningar i `kanal-pl/kanal.md`. Kanalen är redo för miniatyrer (Sanna 18/12). Startomgång: videorna i planen 17/12 (077-pl 22 dec, sedan varannan dag) plus några shorts, miniatyrer till alla, spellistor och fliken Hem om de saknas. Miniatyr saknas för de flesta utom 065 och 077: gör dem med skillen `miniatyrer` (polsk text). Föreslå shortsen och tiderna för Sanna innan de laddas upp.
