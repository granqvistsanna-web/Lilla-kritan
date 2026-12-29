# Kritans resa på tyska och polska: nästa omgång

Skriven 30/12 2026 på Sannas ord: *"planera lite översättningar till kritans resa för polski + german"*. **Manusen är skrivna 30/12** ([granskningstabellen](../youtube/manus-granskning-2026-12-30-resa-de-pl.md)) och väntar på Sannas ja. De gäller före ordförslagen längst ner. Inget är inspelat eller byggt.

## Läget

| Resa | Svenska | Tyska | Polska |
|---|---|---|---|
| 104 Savannen | schemalagd | klar | klar |
| 106 Nordpolen | schemalagd | klar | klar |
| 107 Djungeln | schemalagd | klar, kortet visar en äldre version | klar, kortet visar en äldre version |
| **108 Bondgården** | live | saknas | saknas |
| **128 Berlin** | klar | saknas | saknas |
| **130 Washington** | klar | saknas | saknas |
| 110, 120, 122, 123, 124, 126, 127, 129, 131, 132, 134–137 | väntar på Sannas ja | vänta | vänta |

Bara godkända svenska filmer översätts. De 14 som väntar kommer med i en senare omgång när de fått ja.

## Omgången: sex filmer

| Ordning | Resa | Tysk titel (förslag) | Polsk titel (förslag) | Skylt i introt | Tecken på svenska |
|---|---|---|---|---|---|
| 1 | 128 Berlin | Mit dem Bus nach Berlin | Autobusem do Berlina | Berlin / Berlin | 1 771 |
| 2 | 130 Washington | Mit dem Bus nach Washington | Autobusem do Waszyngtonu | Washington / Waszyngton | 1 889 |
| 3 | 108 Bondgården | Mit dem Bus auf den Bauernhof | Autobusem na wieś | Bauernhof / Wieś | 2 044 |

Berlin först: en resa hem för de tyska barnen, och den är byggd på det nya sättet. Bondgården sist, eftersom den är byggd på ett eget sätt och kräver mest arbete i koden.

## Steg

1. **107 först:** lägg upp de slutliga tyska och polska filmerna på korten. Releasen `forhandsvisningar-3` är full (1 000 filer), så det behövs en ny.
2. **Manus:** `de/rost.txt` och `pl/rost.txt` för de tre resorna, samma radnamn som på svenska. Tyskan genom skillen `tysk-putsning`. Sanna får en tabell med svensk betydelse per rad.
3. **Koden (en gång, sedan återanvänds den):**
   - `en-karta.mjs` och `bygg-en.sh` kan bara 104, 106 och 107. Lägg till 128 och 130, med rad `01b`, vilan i vägen in och caféets kvinna (`KVINNA=1`).
   - Kartan läser den svenska ljudlistan (`ljud/<resa>-lista.txt`). Den finns för 108 (`gard-lista.txt`) men inte för 128 och 130: skriv ut den ur `bygg-gard.py`.
   - 108 har ett eget Rust-program (`nalle-flow/gard/`) som inte läser `EN_TID`. Koppla in `EnTid` som i de andra programmen, och lägg till 108 i kartan.
   - `target-rust` är borttagen, så programmen måste byggas om med `bygg-resor.sh` (a för 128, b för 130, plus intro) och `gard/bygg.sh` för 108. Allt genom `rendera-plats.sh`.
4. **Inspelning** (efter Sannas ja): Mama på tyska, Julia på polska, `eleven_v4`, hela tagningar som delas vid pauserna.
5. **Rendering** på dagtid, en film i taget. Svenska filmernas md5 före och efter ska vara lika.
6. **Kontroll:** `qa-film.sh`, `trasiga-rutor.py`, `tysk-ljudkoll` för tyskan, och extrakontrollen av en ny Claude-subagent. Utan flaggor: `klar`. Motsvarande uttalskoll saknas för polska.
7. **Miniatyrer och YouTube-texter** på båda språken, med uppmätta kapitel. Uppladdning först på Sannas ord.

## Kostnad

Tyskan i 104, 106 och 107 blev 0,96–1,20 gånger så lång som svenskan, polskan 0,88–1,06. Det ger ungefär 12 000 tecken för sex filmer. **Förslag på tak: 14 000 tecken med omtagningar.** På kontot fanns 452 636 av 600 000 kvar den 30/12.

## Rader att se upp med

| Resa | Svenska | Tyska | Polska |
|---|---|---|---|
| 128 | Berlin är en stor stad i Tyskland! | Onaturligt för tyska barn. Hellre *Berlin ist eine große Stadt!* | *Berlin to duże miasto w Niemczech!* |
| 128 | En munk! | *Ein Berliner!* I Berlin själv säger man *Pfannkuchen*, men det är pannkaka i resten av landet | *Pączek!* |
| 128 | En kringla! | *Eine Brezel!* | *Precel!* |
| 128 | Brandenburger Tor | *am Brandenburger Tor* | *przy Bramie Brandenburskiej* |
| 130 | Vita huset | *das Weiße Haus* | *Biały Dom* |
| 130 | En pannkaka! | *Pfannkuchen!* (bilden är en trave) | *Naleśnik* är tunn, bilden är en trave tjocka: pröva *Placuszki!* |
| 108 | En lada! | *Eine Scheune!* | *Stodoła!* |
| 108 | Här sover djuren | Som på svenska, även om djuren oftast sover i *Stall* | Samma sak med *obora* |

- Inga djurnamn. Nallen är *der Teddy* och *miś*, som i de färdiga filmerna.
- Skylten: polska namn med ż, ś och liknande kan mätas för smalt i introt (som Dżungla). Kontrollera *Wieś* i en stillbild.
- Polska prenumerera-kortet ska vara det rättade från 29/12.

## Sannas beslut

1. Ja till de sex filmerna och taket på 14 000 tecken?
2. Titlarna i tabellen. *Autobusem na wieś* betyder "Med buss ut på landet". Det är vanlig polska, medan den ordagranna översättningen av bondgård låter stelare.
