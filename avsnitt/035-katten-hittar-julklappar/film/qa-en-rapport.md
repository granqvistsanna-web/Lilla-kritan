# QA – avsnitt-035-en.mp4 (The kitty finds Christmas presents, engelska)

Granskat 2026-12-06, `--snabb`-förhandsvisningen från samma dag. Fixarna är gjorda och filmen är ihopsatt igen med `film/satt-ihop.sh --en` (den förra ligger i `film/avsnitt-035-en-forra.mp4`). Bilden är oförändrad. Bara ljudtider och en ny tagning är ändrade, så scenen behövde inte renderas om (`render.mjs snogarden --bara-ljud --en`). Den svenska versionen är orörd: `RADER` utan `EN` är byte för byte densamma som före fixarna.

**Klar för slutrendering i molnet: ja.** Allt som bör fixas är fixat. Resten är noteringar och två förslag.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 3:18,9 | "Look! The crayon is drawing again!" hördes som "the crayon is **drying** again" (whisper, två gånger, också i en ny tagning med samma text). **Fixat:** ny Shanny-tagning (ElevenLabs v4, `[happy] Look! The crayon is drawing again.`, punkt i stället för utropstecken). Whisper hör nu "drawing". 2,65 s, ryms i rad 23a. Filen: `assets/ljud/roster/katten-hittar-julklappar-en/27-kritan-ritar-igen.m4a`, texten i `en/rost.txt`. | bör fixas → fixat |
| 0:44,7 | Kattens oj-mjau (`mjau-oj-2`) låg mitt i Shannys "Brrrr!", och huttrandet låg under början av repliken. **Fixat:** repliken kommer 1,6 s in i rad 4 (förut 0,8) efter huttrandet (0,47 s luft), och mjauet kommer efter "A little chilly?" som kattens svar (5,3 s in). | bör fixas → fixat |
| 0:58,2 | Shannys "Uh-oh. Too cold to play?" började medan kattens brr fortfarande hördes (0,25 s överlapp). **Fixat:** repliken 1,6 s in i rad 6 (förut 0,9), 0,45 s efter brr. "Hmm… what can we do?" flyttad lika mycket (0,2 s), så pausen mellan dem är 0,68 s. | bör fixas → fixat |
| 3:11,8 | Kattens frågande mjau slutade bara 0,21 s före "Hmm… what can we do?". **Fixat:** repliken 0,4 s senare i rad 22, 0,61 s luft. | bör fixas → fixat |
| 4:01 | Fågelns pip låg över Shannys sista ord "…home!". **Fixat:** pipet kommer när fågeln sitter på paketen och lutar huvudet (`DRAR.dra + 3,7`), efter kattens mjau och 1,2 s före "Can you say Merry Christmas?". | bör fixas → fixat |
| 1:57 / 2:54 | Glimten (`glimt`, vol 2,0) ligger under "Hey, what's that? Something red in the snow!" och "There it is! Behind the kitty!". Det är samma som på svenska och whisper hör båda replikerna rätt. | notering |
| 2:14 / 2:26 / 3:02 | Grävpuffarna och plingen ligger under "Dig… dig… a present!", plingen på "present". Avsiktligt: paketet dyker upp när hon säger det. | notering |
| 3:44–3:54 | Dunsen när paketen landar ligger under "One present." m.fl. (0,2–0,3 s överlapp). Avsiktligt: talet kommer när paketet landat, som på svenska. | notering |
| 2:35 | "Where can it be?" är naturlig engelska, men nära den förbjudna "What can it be?". **Förslag:** "…one more present is hiding. Where is it?" om Sanna vill undvika den formen helt (kräver ny tagning). | förslag |
| `rostdata-en.mjs` | Längderna för 20, 21 och 25 (omtagna "Dig… dig…") och 27 stämmer inte längre med filerna (4,40/3,47/2,32/2,74 i stället för 4,56/3,97/2,48/2,65), och texten säger "Dig, dig…". Alla gap är mätta på de riktiga filerna och räcker. Jag körde inte om `verktyg/rostdata.mjs`, eftersom radernas längder och därmed hela bilden efter rad 16 skulle flyttas (några tiondelar). **Förslag:** kör om den före molnrenderingen om vi ändå renderar allt. Raderna 16, 17 och 21 får då 0,2–0,5 s mer luft efter "a present!". | förslag |
| 4:28 | I kritirisen blinkar katten, och en bildruta med halvstängda ögon ser sur ut. Samma som på svenska. | notering |

## 1. qa-film.sh (`SPRAK=en`)

- Längd 277,6 s (4:38), I −15,2 LUFS, true peak −1,6 dBFS. Något tystare än −14, eftersom limitern är 0,75 i `satt-ihop.sh --en` (oförändrat, som den svenska mixen).
- svart: 4:30,1–4:31,0 (kritirisen innan prenumerera-kortet) och 4:36,9–4:37,5 (slutet). Båda avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, röst tvärt vid klipp (24 klipp): tomma.
- boil film: median 0,2 px/s (förhandsvisning, 15 bilder/s), långt under gränsen.
- Raderna "röst rader" och "röst filer" saknas, eftersom avsnittet inte har någon `rader.json`. Röstfilerna är kollade för hand, se 2.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 36 Shanny-filer (`assets/ljud/roster/katten-hittar-julklappar-en/`) ger rätt text, utom 27 före fixen ("drying"). Läten (Brrrr, Mmm, Ha-ha) skrivs inte ut av whisper, men de finns i filerna.
- Hela filmen: ordningen och att ingen replik är klippt är kontrollerat i scenens ljudlista (`window.LJUD`, alla 36 filer med sina tider) och med `qa-film.sh` (röst tvärt vid klipp tom). "Hmm… what can we do?" används två gånger (rad 6 och 22) som det är tänkt. Ingen svensk fil finns i listan. **Ej gjort:** whisper på hela den nya filmen (datorn var full, avbrutet när användningsgränsen nåddes).
- Den svenska tack-frågan (13) finns inte på engelska: "Thank you, crayon!" sägs direkt, och i rad 9 hörs bara kattens frågande mjau.

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är 0,68 s (rad 6), annars minst 1,0 s. Mätt på röstfilernas tal (−40 dB) i scenens ljudlista.
- Djurljud före nästa replik: minst 0,45 s luft överallt efter fixarna (förut 0,21 s i rad 22 och överlapp i rad 4 och 6).
- Ingen tystnad över 3 s. De längsta pauserna utan replik är när kritan ritar luvan (9 s) och pulkan (9,4 s), gisspausen "Can you see the present?" (7 s) och när katten går eller bär (6–8 s). Allt har handling i bild och vintervind och tassar i ljudet.

## 4. Bild (6 bilder/s runt introt, ritintrot, luvan, grävandet, lastningen, dragningen och slutet)

- Introt *Little Animal Stories!* med katten i julboken är rätt och slutar 5,2 s. Ritintrot (paketet) börjar på tomt papper.
- Grävandet: spaden och paketen kommer upp ur snön, inget går genom något. Efter "a present!" klipper bilden till en närbild av den glada katten.
- Lastningen: katten går bakom pulkan och lägger paketen på sitsen. Siffrorna 1 2 3 kommer när paketen landar.
- Dragningen: fågeln flyger från holken ner på paketen. Den passerar framför kattens huvud i luften, men sitter inte i katten. Samma som på svenska.
- Det engelska prenumerera-kortet (Subscribe, klockan, fjärilen) är sist, efter kritirisen och svart.
- Det som sägs syns när det sägs: luvan, pulkan, rosetten bakom katten och de tre paketen.

## 5. Ljud

- Julkarolerna sänks under Shanny. Hon hörs tydligt över effekterna. Glimten (vol 2) är den starkaste effekten under en replik, men den täcker inga ord.
- Inga klick och inga tvärt avklippta effekter.

## 6. Språk (`en/rost.txt` mot `rost.txt`)

- Naturlig amerikansk engelska för små barn, inte rak översättning: "A little chilly?", "Too cold to play?", "Want to dig it out?", "Time to pull the presents home!".
- Inga djurnamn ("little kitty"), inget "What can it be?", ingen tack-fråga. Se förslaget om "Where can it be?" ovan.
- Replikerna stämmer med bilden. "Hmm… what can we do?" efter de tre paketen leder till pulkan, som på svenska ("Hm … vad gör vi nu?").
