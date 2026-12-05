# QA – avsnitt-057-en.mp4 (The Kitty Washes Her Paws, engelska)

Granskat 2026-12-05, filmen från 2026-12-04 21:55. Bara granskning: inget ändrat, renderat eller committat.

**Klar att ladda upp: ja.** Det finns inget som måste fixas. Två saker bör fixas, och båda finns redan i den svenska versionen som är publicerad.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 1:46,6–1:51,4 | Kritan har ritat konturen av tvålen och väntar sedan i ca 4,5 s **framför kattens ansikte**, över ögat och nosen, innan tvålen fylls i och kritan flyger ut. Väntplatsen (`T_TV.vanta`) ligger mitt på figuren. Samma sak finns i svenska 057 (1:27–1:31), men där är väntan kortare. | bör fixas |
| 1:46,8–1:50,2 | Samtidigt är det helt tyst i 3,4 s: kritljudet har slutat och tvålens glitter har inte kommit än. Det blir ett dött ögonblick, och det sammanfaller med kritan över ansiktet. | bör fixas (hör ihop med raden ovan) |
| 0:47,55 | Ett litet klick allra sist i röstfilen `08-har-du-malat` ("…kitty?"): −33 dB de sista 30 ms efter tystnad. Hörs knappt under musiken. | notering |
| 4:38,9–4:39,6 | Mjauet (`mjau-glad-2`) börjar 0,5 s innan Shannys "See you soon! [chuckles]" tar slut och överlappar skrattet. Orden hörs tydligt. | notering |
| 4:00,5–4:00,8 | Kritan ritar väggtavlans högra kant tätt intill kattens vänstra öra och går lite över örat ett par bildrutor. | notering |
| 3:27–3:36 | Bubblorna stiger tätt intill kattens högra öra och nuddar kanten i ett par rutor. De ligger bakom katten, inte framför. | notering |
| flera | Pauser över 3 s: 1:05,1 (4,0 s), 1:40,0 (3,8 s), 1:46,8 (3,4 s), 2:05,0 (3,1 s), 3:02,2 (3,6 s), 3:09,4 (3,0 s, barnets tittpaus efter "Can you see the blue spot?", avsiktlig), 3:56,4 (3,3 s). De kommer från de nya EN-pauserna plus reaktionsslagen. Inga är fel, men 1:46,8 (se ovan) och 1:05,1 känns långa. | notering |

## 1. qa-film.sh

- Längd 291,8 s, I −14,3 LUFS, true peak −1,6 dBFS.
- svart: 4:44,3–4:45,2 (scenens kritiris + svart före prenumerera-kortet) och 4:51,1–4:51,7 (slutet). Båda är avsiktliga.
- fryst >3s: tom.
- tyst >3s: se tabellen (pauserna).
- färgomfång: tom.
- boil kod: tom. krita kod: tom. röst filer: tom. boil film: tom (median 1,3 px/s, gräns 4,0). röst tvärt vid klipp (33 klipp): tom.
- röst rader: bara info om att 31-kan-du-hjalpa går över raden (19a +1,9 s). Det gäller svenska `rader.json`. I EN slutar #31 på 3:09,4 och rad 19b börjar på 3:07,6, men det finns inget klipp mitt i repliken och ingen krock (nästa replik kommer 3:14,4).

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 45 repliker i `en/rost.txt` finns, i rätt ordning och med rätt text. Inga saknas och inga är extra.
- Inga svenska ord slinker igenom: inget hej, ja, nej, tack eller svenska djurljud. Kattens "Hi!" (0:26,2) och "Bye-bye!" (4:34,5) är de engelska mjau-gullig-en-filerna.
- Inga ord är avklippta i början eller slutet. Jag kollade varje röstfils första och sista 30 ms: alla börjar och slutar i tystnad utom klicket i 08, se tabellen.
- Whisper hörde "Wash!" (2:08) och "Look! Look!" (1:43), men det var fel i den långa transkriptionen. Kortklipp bekräftar "Let's wash." och "Look, the crayon is drawing something."
- Det finns inga Hee-hee/…-avklipp. "[chuckles]" i #45 hörs som skratt.

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är 0,80 s (#16 "Aww, that's no fun." → #17 "Hmm… how can we get the paint off?", 1:36,3 → 1:37,1). Alla andra pauser är 1,6–5,0 s.
- Ingen replik följer på förra under 0,4 s, och inget mjau slutar mindre än 0,4 s före en replik.
- Det enda överlappet är mjauet i skrattet i slutet (notering).

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Introt *Little Animal Stories!* (bokomslaget med katten, kritan rör sig, boken öppnas) är rätt och slutar 5,2 s.
- Ritintrot (penseln) och kritsvepet in i badrummet ser bra ut.
- Katten går in (0:22–0:27): fotspåren landar på golvet och inget går genom något.
- Hoppet upp på pallen (1:10,1–1:11,1, 12 bilder/s): katten kliver på steget och hamnar bakom handfatet, inte genom det.
- Tassarna i vattnet, kranen och dropparna (1:15–1:30): inget går genom något.
- Tvålen (1:50–1:56): den hamnar på kanten. Problemet är att kritan står framför ansiktet, se tabellen.
- Skummet och skumskägget (2:12–2:23), röd och gul tass (2:33–2:44) och örat (3:20–3:24) ser bra ut.
- Bubblorna och ploppen (3:27–3:39): plopparna kommer i rätt ordning, röd, gul, blå.
- Handduken (3:39–3:44): den flyttas från kroken till tassarna i ett klipp, och inget går genom något.
- Väggtavlan (4:00–4:12): tassarna ritas röd, gul, blå på orden.
- Hej då och kritirisen (4:31–4:45) ser bra ut.
- Det engelska prenumerera-kortet ("Subscribe", klockan, fjärilen) är sist, efter svart. Bilderboken har inget outro (format/bilderbok.md).
- Inga tjocka vita kanter, ingen svart, grå eller fryst bild utöver iris och slut, ingen figur som snurrar.
- Munnen öppnas bara på mjauen.

## 5. Ljud

- Badrumsljudet är borta i EN: `index.html` hoppar över `badrumsljud` för `EN`, och det hörs inte i tystnaderna.
- Kranen (1:15–1:37), plask, droppar, skrubb, glitter, poppen och handduksgnuggel finns med på sina ställen.
- Musiken dränker inte rösten: whisper får ut varje replik ordagrant ur hela mixen.
- Loudness: I −14,3 LUFS (mål ca −14), true peak −1,6 dBFS (högst −1,5). OK.
