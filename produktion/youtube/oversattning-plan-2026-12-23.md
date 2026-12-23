# Översättningsplan 23 dec 2026: de senaste filmerna

**Förslag, inte beslutat.** Inget är skrivet, inspelat eller renderat. Status är läst ur `videos.json` (grenen `data`) 23 dec. Bara filmer som är godkända på svenska är med. Recepten finns redan: `kanal-en/plan-alla-avsnitt.md`, `kanal-de/plan.md`, `kanal-pl/plan.md`.

**Tecken** = replikerna i `rost.txt` med taggar, utan filnamn. Lägg på ungefär en fjärdedel för omtagningar (uppskattning).

## Läget

- Till och med 077 har alla godkända bilderböcker i Kritans bok en engelsk film.
- 080 finns på tyska och polska men inte på engelska. Det engelska manuset är skrivet.
- 078 och allt från 090 saknar alla tre språken.

## Ordning, engelska först

| Omgång | Film | Tecken | Kod | Varför här |
|---|---|---|---|---|
| **1** | 080 Leoparden odlar morötter | 1 955 (engelska) | three.js, växel för tyska och polska finns | manuset finns, minst jobb |
| 1 | 090 Leoparden städar stallet | 1 225 | three.js, växel saknas | känt recept, samma gård som 075–080 |
| 1 | 093 God natt, bondgården | 1 257 | three.js, växel saknas | "Goodnight …" är ett starkt tema i USA-researchen |
| 1 | 100 Kulan rullar | 908 | three.js, växel saknas | kortast, kedjereaktion är också ett starkt tema |
| **2** | 103 Vad gör djuren? | 1 448 | fframes | pilot för språkväxel i fframes, tio verb |
| 2 | 099 Dinon och ägget | 2 181 | fframes | efter piloten |
| 2 | 091 Hunden bygger en lekplats | 1 402 | fframes | efter piloten, svenska filmen saknar kort och rätt ljudnivå |
| **3** | 098 Traktorn drar loss vagnen | 990 | three.js | svenska filmen är inte slutrenderad |
| 3 | 104 Bussen till savannen | 1 611 | fframes och Python | växeln kan återanvändas i 106 och 108, vänta tills de är godkända |
| 3 | Dinoland 1: Dinon vill ha frukt | inte räknat | egen scen | replikerna ligger i flera tagningsfiler och måste samlas först |
| 3 | 078 Räven och paraplyet | 2 238 | three.js | höstbok, ingen brådska i januari |

Omgång 1 är **5 345 tecken**, omgång 2 **5 031**. Omgång 3 är 4 839 plus Dinoland.

## Tyska och polska

En omgång efter engelskan, med samma filmer och samma växel i koden. 080 är redan klar på båda. Manus skrivs om från svenskan och engelskan, inte ord för ord.

- **Tyska:** Mama, `tysk-putsning` före inspelning, `tysk-ljudkoll` på filerna och filmen.
- **Polska:** Julia, `kanal-pl/ordlista.md`, fristående granskning, `qa-uttal.py --sprak pl`.
- **Äldre att ta igen:** 066 har tyskt manus och inspelad röst men ingen film. På polska finns manus utan film till 022, 023, 029, 052–057, 059–063, 067 och 068. De är billigare att börja med än nya manus.

**Engelska titlar:** valda av Sanna 23 dec: 099 *The Dino and the Egg*, 091 *The Puppy Builds a Playground*, miniatyren till 103 *Learn 10 Action Words*. Förslag i förhandsvisningarna, inte godkända än: 093 *Good Night, Farm*, 100 *The Rolling Ball*.

**Uppdelning 23 dec:** de äldre luckorna (polska 022–068 och 046, tyska 066 och 022–059) görs i sessionen *Translated video versions workflow*. Filmerna i tabellen ovan görs härifrån. Delade filer får bara små tillägg och läses precis före ändring.

## Väntar

| Film | Varför |
|---|---|
| 092, 106, 108 | under granskning på svenska |
| 096, 102, 109 | inte klara. 102:s animatik är godkänd, inte filmen |
| 097 Motsatser 2 | godkänd, men görs ihop med 096 |
| 083, 084, 085, 087, 089, 094, 105 | sånger. Kräver en ny sjungen tagning per språk, och ny musik görs bara när Sanna ber om det |
| Kritans ABC Q–Ö | egen plan i `kanal-en/abc-en.md`, orden måste börja på rätt bokstav |

## Per film

1. Manus `en/rost.txt` enligt `kanal-en/engelska-manus.md`. Hela manuset till Sanna. **Ingen inspelning före hennes ja.**
2. Röst: Shanny, eleven_v4, en fil per replik. Djurens "hej" och "hej då" byts mot `-en`-ljuden.
3. Språkväxel, ordtider mätta på de nya filerna, längre pauser. Den svenska filmen rörs inte.
4. Förhandsvisning och `qa-film.sh`, upp under Att granska som `NNN-en`.
5. Efter ja: slutrendering i molnet, prenumerera-kort, miniatyr, `en/youtube.md`.

## Att lösa i manusen

- **103:** ett verb per bild (*Hoppar!* blir *Hopping!*). Tyskan får *versteckt sich* för gömmer sig: mät ordtiderna.
- **100:** räkningen till fem och de fem färgerna styr bilden, så ordtiderna mäts om.
- **099:** *lila dinon* blir *the purple dino*.
- **093:** *lada* är *barn*. Godnattorden ska vara korta, utan långa pauser.
- **104:** fyra *Nu åker vi!* varieras, som Sanna bad om i 106.

## Publicering (förslag)

Tiny Crayon TV är full till 9 jan och har mixen On the Farm föreslagen 10 jan. Omgång 1 därefter: 080 den 12, 090 den 15, 100 den 18 och 093 den 21 januari, alltid efter den svenska premiären.
