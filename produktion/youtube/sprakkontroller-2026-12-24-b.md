# Språkkontroller, spår B (24 december 2026)

**Ingen med tyska eller polska som modersmål har hört de här filmerna.** Kontrollerna är maskinella mätningar och min genomgång av larmen, och ersätter Sannas granskning (Sanna 24/12 kl. 20.05). Korten står på `pagar` tills filmen klarat mina kontroller, radjämförelsen och extrakontrollen utan flaggor, sedan sätts de till `klar` (Sanna 24/12, till huvudsessionen: *"Yes, set klar"*). Inget är uppladdat till YouTube. Titlarna är godkända av Sanna 24/12.

- **Ljudkoll** (`verktyg/qa-uttal.py` på filmen): uttal, betoning, klippta ord, och att varje replik hörs hel. Tyska enligt skillen `tysk-ljudkoll`.
- **Radjämförelse** (`verktyg/dela-tagning.py --kolla`): orden i varje röstfil mot manusraden, så att inget ord ligger i fel fil. **Inte gjord än i spår B**, körs i natt. Rösterna till 091, 099 och 103 delades 13.29, före rättningen av skriptet 14.45. En film räknas som godkänd först när kolumnen säger "utan fel".
- **qa-film** (`verktyg/qa-film.sh`), kontaktark och stillbilder.
- **Svenskan och de andra språken oförändrade:** md5 på filmer och data före och efter.

- **Extrakontroll:** en ny Claude-subagent som inte sett mitt arbete, enligt sista punkten i `dagsplan-2026-12-24.md`. Körs i natt, efter radjämförelsen. **Ingen film har gått igenom den än.** En film som klarar den utan flaggor skrivs som godkänd här och kortet sätts till `klar`. Med en flagga står det kvar på `pagar`.
- **YouTube-texter och miniatyrer:** görs av miniatyrsessionen (`de/youtube.md`, `pl/youtube.md`), inte av spår B. Finns de när extrakontrollen körs ingår de i punkt 3. Annars gäller punkt 3 bara titeln, och texterna och miniatyrerna kontrolleras före uppladdning. `klar` gäller alltså filmen.
- **Polska:** det finns ingen uttalskontroll som är prövad för polska. `qa-uttal.py --sprak pl` mäter klipp och hela repliker, men dess larm om uttal och betoning är för osäkra att lita på.

"Vanliga larm" är sådant som mätaren larmar för i film efter film: polska cz, ć, dż och w, korta hack vid p, t och k (14–18), och *Malstift*.

| Film | Språk | Kort | Fil | Längd | LUFS | Ljudkoll och qa-film | Radjämförelse | Extrakontroll | md5 | Lyssna på |
|---|---|---|---|---|---|---|---|---|---|---|
| 090 Leoparden städar stallet i boken | tyska | `090-de` | `avsnitt/090-leoparden-stadar-stallet-i-boken/film/avsnitt-090-de.mp4` | 210,1 s | −14,4 | 31 repliker hela. qa-film: bara det väntade svarta i slutet | väntar | väntar | lika | *Malstift* i rad 24 (−5,4), *Ja* i rad 32 (svag flagga) |
| 090 Leoparden städar stallet i boken | polska | `090-pl` | `avsnitt/090-leoparden-stadar-stallet-i-boken/film/avsnitt-090-pl.mp4` | 208,4 s | −14,4 | 31 repliker hela. 11 röda rader, vanliga larm. qa-film: bara det väntade svarta i slutet | väntar | väntar | lika | betoningen i *lamparciku*, *koniku*, *konika* och *podnosimy* (larmar, kan inte avgöras av maskin) |
| 091 Hunden bygger en lekplats | tyska | `091-de` | `avsnitt/091-leoparden-bygger-en-lekplats-i-boken/film/avsnitt-091-de.mp4` | 274,0 s | −14,5 | 37 repliker hela. qa-film: bara väntat svart | väntar | väntar | lika | rad 08 *Hörst du das?*, bytt mot samma replik ur 077 |
| 099 Dinon och ägget | polska | `099-pl` | `avsnitt/099-dinon-och-agget-i-boken/film/avsnitt-099-pl.mp4` | 310,8 s | −14,9 | 55 repliker hela. qa-film: bara väntat svart | väntar | väntar | lika | *robimy* i rad 29 |
| 103 Vad gör djuren? | polska | `103-pl` | `avsnitt/103-vad-gor-djuren-i-boken/film/avsnitt-103-pl.mp4` | 205,5 s | −15,0 (svenskan −14,9) | 58 repliker hela. qa-film: väntat svart, och "röst tvärt" vid 14,29 och 159,30 s där ingen replik ligger | väntar | väntar | lika | *zjeżdża na zjeżdżalni* i rad 30 |

## YouTube-text och miniatyr (miniatyrsessionen 24/12)

Textkontrollen: en ny Claude-subagent per språk har läst miniatyrtext, titel, beskrivning och kapitel mot svenskan och mot filmens manus. Det den flaggade som fel är rättat och läst igen. Ingen med språket som modersmål har läst. Rapporter: `textkontroll-de-2026-12-24.md` och `textkontroll-pl-2026-12-24.md`. Hela listan: `miniatyrer-de-pl-2026-12-24.md`. 104, 106 och Dinoland 1 är spår C:s filmer och står här för att allt ska finnas i en av de två listorna.

| Kort | Film | Språk | Miniatyr | YouTube-text | Textkontroll | Titel beslutad |
|---|---|---|---|---|---|---|
| `058-de` | 058 pandan leker ute | tyska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `078-de` | 078 raven och paraplyet i boken | tyska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `078-pl` | 078 raven och paraplyet i boken | polska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `090-de` | 090 leoparden stadar stallet i boken | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `090-pl` | 090 leoparden stadar stallet i boken | polska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `091-de` | 091 leoparden bygger en lekplats i boken | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `091-pl` | 091 leoparden bygger en lekplats i boken | polska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `092-de` | 092 kritan overraskar med farger | tyska | **saknas**, ingen bild att utgå från | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `092-pl` | 092 kritan overraskar med farger | polska | **saknas**, ingen bild att utgå från | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `093-de` | 093 god natt bondgarden i boken | tyska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `093-pl` | 093 god natt bondgarden i boken | polska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `098-de` | 098 traktorn drar loss vagnen i boken | tyska | **saknas**, ingen bild att utgå från | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `098-pl` | 098 traktorn drar loss vagnen i boken | polska | **saknas**, ingen bild att utgå från | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `099-de` | 099 dinon och agget i boken | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `099-pl` | 099 dinon och agget i boken | polska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `103-de` | 103 vad gor djuren i boken | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `103-pl` | 103 vad gor djuren i boken | polska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `104-de` | 104 bussen till savannen | tyska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `104-pl` | 104 bussen till savannen | polska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `106-de` | 106 bussen till isen | tyska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `106-pl` | 106 bussen till isen | polska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `dinoland-1-de` | Dinoland 1 | tyska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `dinoland-1-pl` | Dinoland 1 | polska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |

## Titelförslag (godkända av Sanna 24/12)

De fullständiga YouTube-titlarna, som är det Sanna godkände, står i varje `youtube.md`.

| Film | Tyska | Polska |
|---|---|---|
| 058 | *Der Panda spielt draußen* | (redan schemalagd) |
| 078 (ingen titel i bild) | *Der Fuchs und der Regenschirm* | *Lisek i parasol* |
| 090 (ingen titel i bild) | *Der Leopard macht den Stall sauber* | *Lamparcik sprząta stajnię* |
| 091 | *Der Hund baut einen Spielplatz* | *Piesek buduje plac zabaw* |
| 092 | *Farben lernen mit dem Malstift* | *Nauka kolorów z kredką* |
| 093 | *Gute Nacht, Bauernhof* | *Dobranoc, farmo* |
| 098 | *Der Traktor hilft dem Pferd* | *Traktor pomaga konikowi* |
| 099 | *Der Dino und das Ei* | *Dinozaur i jajko* |
| 103 | *Was machen die Tiere?* | *Co robią zwierzątka?* |

## Inte klara

- **093 tyska och polska:** renderas i molnet, monteras och kontrolleras i natt. Rösterna hörs hela i ljudspåret (kollat 09.30, före renderingen).
- **099 tyska och 103 tyska:** omtagningar den 28 december, inte renderade.
- **091 pl, 078 de och pl, 098 de och pl, 058 de, 092 de och pl:** väntar på röst den 28 december.
