# Språkkontroller, spår B (24 december 2026)

<!-- nattrapport -->
## Nattrapporten, spår B (25 december 2026)

**Ingen med tyska eller polska som modersmål har hört de här filmerna.** De är kollade av maskin och av Claude. Inget är uppladdat till YouTube, inget är inspelat och inga krediter är använda i natt.

### Godkända filmer (kortet är `klar`)

| Kort | Film | Kontrollerna |
|---|---|---|
| `090-de` | Der Leopard macht den Stall sauber | 31 repliker hela, rätt ord i rätt fil, extrakontrollen utan flaggor |
| `090-pl` | Lamparcik sprząta stajnię | 31 repliker hela, rätt ord i rätt fil, extrakontrollen utan flaggor |
| `091-de` | Der Hund baut einen Spielplatz | 37 repliker hela, extrakontrollen utan flaggor i filmen, 28 rutor sedda utan fel, tre kapiteltider rättade |
| `093-de` | Gute Nacht, Bauernhof | 32 repliker hela, rätt ord i rätt fil, extrakontrollen utan flaggor |
| `093-pl` | Dobranoc, farmo | 32 repliker hela, rätt ord i rätt fil, extrakontrollen utan flaggor |
| `103-pl` | Co robią zwierzątka? | 58 repliker hela, extrakontrollen utan flaggor i filmen, 97 rutor sedda utan fel, ett komma i YouTube-texten rättat |

### Filmen med en flagga kvar (kortet står på `pagar`)

`099-pl` Dinozaur i jajko, 1:22: *Hmm. Troszkę za blisko* betyder "Hmm. Lite för nära" och sägs om det korta skuttet. Det är inte fel, men vid vattnet kan det höras som "du står för nära". Raden görs om den 28 december till *Hmm. To jeszcze za mało*, "Hmm. Det räcker inte än". Resten är utan flaggor. Ljudet vid 4:18 är omgjort: ett tuggljud täckte *listki* ("bladen"), och bilden är oförändrad.

### Val gjorda åt Sanna, inte sedda av henne

1. **099 polska:** den nya raden ovan (93 tecken för tre tagningar), och två tuggljud ändrade på polska: ett tyst, ett lägre.
2. **Ordningen den 28 december:** omtagningarna först, sedan böckerna i planens ordning. 19 658 av 19 900 tecken. **098 polska ryms inte.** Se `inspelning-2026-12-28/README.md`.
3. **Åtta engelska titlar** (godkända av Sanna 25/12: *"approve the eight English titles in the morning report"*):
   - 078 The Fox and the Umbrella
   - 080 The Leopard Grows Carrots
   - 090 The Leopard Cleans the Stable
   - 091 The Puppy Builds a Playground
   - 093 Good Night, Farm
   - 098 Tractor Pulls the Stuck Wagon
   - 099 The Dino and the Egg
   - 103 What Are the Animals Doing?
4. **Manus på tre språk till 096 och 097** (Motsatser i boken 1 och 2). Utkast med svensk betydelse på varje rad i `avsnitt/096-…/sprakutkast.md` och `avsnitt/097-…/sprakutkast.md`. De spelas inte in före Sannas ja.
5. **Koden i 091, 092, 099 och 103:** den säkrare grafikinställningen (`OnePipeline`), så att nästa rendering inte får enstaka felritade rutor.

### Engelska 103 (kortet står på `granska`)

En ruta vid 2:48,90 visade fel djur. Rutan är utbytt i filmen. Ljudet och alla andra bilder är oförändrade. Scenfilmen `boken-en.mp4` har kvar den gamla rutan och renderas om först om filmen ska sättas ihop på nytt. Orsaken är rättad i koden, så tyska 103 får inte samma fel. Den publicerade svenska filmen har en svag variant i en enda ruta vid 2:49,40 (lammet syns kvar i kanten) och är inte ändrad.

### HELD, väntar på Sanna

- Får taket för böckerna den 28 december höjas från 19 900 till 20 700 tecken, så att 098 polska kommer med? De godkända 45 000 räcker.
- Är de åtta engelska titlarna bra?
- Är manusen till 096 och 097 godkända?
- Uppladdning till YouTube, för alla filmer.

Nattens filer är committade och pushade (i den samlade committen 9c83fb870 kl. 06.05 och tidigare 0d37266a4). Filmerna ligger lokalt och på feedbacksidan.

### Inte gjort

- **Väntar på röst den 28 december:** 058 tyska, 078 tyska och polska, 091 polska, 092 engelska, tyska och polska, 098 tyska och polska.
- **Väntar på omtagna rader den 28 december:** 099 tyska (2 rader), 103 tyska (3 rader), 099 polska (1 rad).
- **Miniatyrer saknas** för 092 och 098. De görs av miniatyrsessionen när det finns bilder.
- **Uttalet på polska** kan ingen av kontrollerna avgöra. Mest osäkert: betoningen i *lamparciku, koniku, konika, podnosimy* (090), *robimy* (099) och *zjeżdża na zjeżdżalni* (103). På tyska: *Hau ruck* (090, 14) och *Hörst du das?* (091, 08).

<!-- /nattrapport -->

**Ingen med tyska eller polska som modersmål har hört de här filmerna.** Kontrollerna är maskinella mätningar och min genomgång av larmen, och ersätter Sannas granskning (Sanna 24/12 kl. 20.05). Korten står på `pagar` tills filmen klarat mina kontroller, radjämförelsen och extrakontrollen utan flaggor, sedan sätts de till `klar` (Sanna 24/12, till huvudsessionen: *"Yes, set klar"*). Inget är uppladdat till YouTube. Titlarna är godkända av Sanna 24/12.

- **Ljudkoll** (`verktyg/qa-uttal.py` på filmen): uttal, betoning, klippta ord, och att varje replik hörs hel. Tyska enligt skillen `tysk-ljudkoll`.
- **Radjämförelse** (`verktyg/dela-tagning.py --kolla`): orden i varje röstfil mot manusraden, så att inget ord ligger i fel fil. **Gjord för alla inspelade röster i spår B natten 25/12**, inga ord i fel fil. Rösterna till 091, 099 och 103 delades 13.29, före rättningen av skriptet 14.45. En film räknas som godkänd först när kolumnen säger "utan fel".
- **qa-film** (`verktyg/qa-film.sh`), kontaktark och stillbilder.
- **Svenskan och de andra språken oförändrade:** md5 på filmer och data före och efter.

- **Extrakontroll:** en ny Claude-subagent som inte sett mitt arbete, enligt sista punkten i `dagsplan-2026-12-24.md`. Gjord natten 25/12 för alla sju filmerna. En film som klarar den utan flaggor skrivs som godkänd här och kortet sätts till `klar`. Med en flagga står det kvar på `pagar`.
- **Rutkontroll (femte punkten, bara fframes-filmerna 091, 092, 099 och 103):** `kolla-rutor.py --grans 25` letar enstaka felritade rutor, ett renderfel som 113 hittade 24/12. Varje flaggad ruta tittas på bredvid sina grannar. Ingen fframes-film går till `klar` utan den. 078, 090, 093 och 098 är three.js och berörs inte.
- **YouTube-texter och miniatyrer:** görs av miniatyrsessionen (`de/youtube.md`, `pl/youtube.md`), inte av spår B. Finns de när extrakontrollen körs ingår de i punkt 3. Annars gäller punkt 3 bara titeln, och texterna och miniatyrerna kontrolleras före uppladdning. `klar` gäller alltså filmen.
- **Polska:** det finns ingen uttalskontroll som är prövad för polska. `qa-uttal.py --sprak pl` mäter klipp och hela repliker, men dess larm om uttal och betoning är för osäkra att lita på.

"Vanliga larm" är sådant som mätaren larmar för i film efter film: polska cz, ć, dż och w, korta hack vid p, t och k (14–18), och *Malstift*.

| Film | Språk | Kort | Fil | Längd | LUFS | Ljudkoll och qa-film | Radjämförelse | Extrakontroll | md5 | Lyssna på |
|---|---|---|---|---|---|---|---|---|---|---|
| 090 Leoparden städar stallet i boken | tyska | `090-de` | `avsnitt/090-leoparden-stadar-stallet-i-boken/film/avsnitt-090-de.mp4` | 210,1 s | −14,4 | 31 repliker hela. qa-film: bara det väntade svarta i slutet | 31 av 31 filer utan fel | **godkänd 25/12 kl. 00.42**, inga flaggor. Kortet `klar` | lika | *Malstift* i rad 24 (−5,4), *Ja* i rad 32 (svag flagga), vokalen i *Hau ruck* i rad 14 (maskinen hörde *Rock* i tre av fyra korta utklipp) |
| 090 Leoparden städar stallet i boken | polska | `090-pl` | `avsnitt/090-leoparden-stadar-stallet-i-boken/film/avsnitt-090-pl.mp4` | 208,4 s | −14,4 | 31 repliker hela. 11 röda rader, vanliga larm. qa-film: bara det väntade svarta i slutet | 31 av 31 filer utan fel | **godkänd 25/12 kl. 00.05**, inga flaggor. Kortet `klar` | lika | betoningen i *lamparciku*, *koniku*, *konika* och *podnosimy* (larmar, kan inte avgöras av maskin) |
| 093 God natt, bondgården | tyska | `093-de` | `avsnitt/093-god-natt-bondgarden-i-boken/film/avsnitt-093-de.mp4` | 212,7 s | −14,9 | 32 repliker hela. En flagga (hack 17 i rad 05) är B:et i *Brumm* efter en paus, inget fel. qa-film: bara väntat svart | 32 av 32 filer utan fel | **godkänd 25/12 kl. 02.00**, inga flaggor. Kortet är `klar` | lika | – |
| 093 God natt, bondgården | polska | `093-pl` | `avsnitt/093-god-natt-bondgarden-i-boken/film/avsnitt-093-pl.mp4` | 210,7 s | −15,3 | qa-film: bara väntat svart. Kontaktarket ser rätt ut | 32 av 32 filer utan fel (05 *Słyszysz?*, "hör du?", hördes fel av en modell, rätt av två andra) | **godkänd 25/12 kl. 04.56**, inga flaggor. Kortet är `klar` | lika | – |
| 091 Hunden bygger en lekplats | tyska | `091-de` | `avsnitt/091-leoparden-bygger-en-lekplats-i-boken/film/avsnitt-091-de.mp4` | 274,0 s | −14,5 | 37 repliker hela. qa-film: bara väntat svart | 37 av 37 filer utan fel | **godkänd 25/12 kl. 01.34**. Inga flaggor i filmen eller talet. Tre kapiteltider i YouTube-texten var fel och är rättade. Rutkontrollen: 28 flaggade rutor sedda, alla vanlig rörelse. Kortet `klar` | lika | rad 08 *Hörst du das?*, bytt mot samma replik ur 077 |
| 099 Dinon och ägget | polska | `099-pl` | `avsnitt/099-dinon-och-agget-i-boken/film/avsnitt-099-pl.mp4` | 310,8 s | −14,9 | 55 repliker hela. qa-film: bara väntat svart | 54 av 55 filer utan fel. I 25c hör maskinen inte skrattet *Ha, ha!*, men ljudet finns i filen före pausen | 04.00, inga säkra fel. 05a *Szu, szu* prövad och godkänd (ordboksord för prassel). Rutkontrollen ren. Ett tuggljud täckte *listki* ("bladen") i 26j, tystat på polska och hörs nu rätt. **Kvar: 10d *Troszkę za blisko* ("lite för nära" om det korta skuttet) kan missförstås som "för nära vattnet", görs om den 28 december till *To jeszcze za mało* ("det räcker inte än")** | lika | *robimy* i rad 29 |
| 103 Vad gör djuren? | polska | `103-pl` | `avsnitt/103-vad-gor-djuren-i-boken/film/avsnitt-103-pl.mp4` | 205,5 s | −15,0 (svenskan −14,9) | 58 repliker hela. qa-film: väntat svart, och "röst tvärt" vid 14,29 och 159,30 s där ingen replik ligger | 58 av 58 filer utan fel | **godkänd 25/12 kl. 04.39**, inga flaggor i filmen. Rutkontrollen ren (97 ställen tittade på). Ett komma i YouTube-texten rättat. Kortet är `klar` | lika | *zjeżdża na zjeżdżalni* i rad 30 |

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

- **099 tyska och 103 tyska:** omtagningar den 28 december, inte renderade. Radjämförelsen är gjord: 55 av 55 och 58 av 58 rader hela.
- **091 pl, 078 de och pl, 098 de och pl, 058 de, 092 de och pl:** väntar på röst den 28 december.
