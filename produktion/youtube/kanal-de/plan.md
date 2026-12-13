# Plan: tyska versioner till Kleine Kreide

Skriven 12 dec 2026 (Sanna: *"plan more german translation of best performing videos but not songs"*). Sanna sa ja till Mama och runda 1 den 12–13 dec; 064 och 065 är inspelade 13 dec och färdiga i full kvalitet med miniatyr och YouTube-text (`avsnitt/064-…/de/youtube.md`, `065-…`), inte uppladdade än. Receptet är det engelska (`../kanal-en/plan-alla-avsnitt.md`) plus lärdomarna från 077 på tyska.

Shorts: [`plan-shorts.md`](plan-shorts.md).

## Urval

Visningar på Lilla Kritan 12 dec, avlästa på kanalsidan. Per dag är ungefärligt (YouTube visar bara dagar eller veckor). Sånger, sångmixar, julluckor och pussel är borta. Alla i listan ligger ute på svenska och har en färdig engelsk film, så tajmningsväxel, ordtider och miniatyrmall finns.

| Avsnitt | Visningar | Ålder | Per dag | Typ | Tecken (EN) |
|---|---|---|---|---|---|
| 065 Våren i boken | 278 | 5 d | ca 55 | bok | 1 492 |
| 052 Zebran klär på sig | 248 | 9 d | ca 28 | 2D | 1 228 |
| 062 Sommaren i boken | 107 | 4 d | ca 27 | bok | 1 417 |
| 063 Hösten i boken | 151 | 6 d | ca 25 | bok | 1 684 |
| 055 Räven borstar tänderna | 224 | 12 d | ca 19 | 2D | 1 193 |
| 064 Vintern i boken | 185 | 10 d | ca 18 | bok | 1 340 |
| 057 Katten tvättar händerna | 182 | 10 d | ca 18 | 2D | 1 316 |
| 054 Lammet badar | 237 | 2 v | ca 17 | 2D | 1 409 |
| 059 Räven plockar blåbär | 155 | 12 d | ca 13 | 2D | 1 384 |
| 023 Björnen tvättar händerna | 325 | 1 mån | ca 10 | 2D | 908 |

Siffrorna är små, så ordningen är en fingervisning. 023 har flest visningar totalt av bilderböckerna.

**Bevakas, inte med än:** 061 Tvättbjörnen (58 på 2 d, för ny) och 069 Räven och äpplena (206 på ett dygn på Tiny Crayon TV, men inte ute på svenska än). Ta med dem om de håller i sig.

### ABC: bara B och E

ABC går bra (E 332, D 365, C 290, A 269, B 205 på drygt 2 veckor), men orden måste börja på bokstaven på tyska:

| | Tyska ord | Går det? |
|---|---|---|
| **E** | Elefant, Eichhörnchen, Eichel (ritas fel: Katze) | ja, alla |
| **B** | Bär, Ball, Ballon (ritas fel: Kuh) | ja, alla |
| A | Affe, Apfelsine, Ananas, men det som ritas fel är bilen = *Auto* | nej, ny felritad sak |
| D | Dino, men *Tür* och *Puppe* | nej, två nya ord |
| C | *Zitrone*, *Fahrrad*, *Kreis* | nej, ny film |

Filmerna har en danssång. Den byts mot instrumentalen som i engelska B och D, så ingen ny sång behövs. Bokstavsnamnen B och E låter nästan likadant på svenska och tyska: lyssna om Olivias toner kan ligga kvar.

## Ordning

| Omgång | Avsnitt | Arbetstitel | Varför |
|---|---|---|---|
| 0 | 077 + gemensamt | Wir melken die Kuh | klar som förhandsvisning, avgör röst och ton |
| 1 | 064, 065 | Winter im Buch, Frühling im Buch | vintern är i säsong nu, våren går bäst; böckerna behöver inget intro – inspelad 13 dec, förhandsvisning på feedbacksidan (`064-de`, `065-de`) |
| 2 | 052, 054, 055, 057 | Das Zebra zieht sich an, Das Lamm badet, Der Fuchs putzt Zähne, Die Katze wäscht sich die Pfoten | bäst av 2D-böckerna. Inspelade, introt klart, snabba förhandsvisningar på feedbacksidan 13/12 (052-de, 054-de, 055-de, 057-de); slutrendering, miniatyrer och YouTube-texter kvar |
| 3 | 023, 059, 063, 062 | Der Bär wäscht sich die Pfoten, Der Fuchs pflückt Blaubeeren, Herbst im Buch, Sommer im Buch | 059 och 063 återanvänder rävens ljud |
| 4 | ABC E, ABC B | | egen växel, görs sist |
| 5 | Mix av de färdiga böckerna | | den svenska sagomixen har 355 visningar, mixar drar mest |

Vintern bör ut före slutet av januari. Publicera 2–3 i veckan i stället för allt på en gång.

## Omgång 0: gemensamt först

1. **Rösten är avgjord:** Mama och tonen i [077-de](https://granqvistsanna-web.github.io/Lilla-kritan/feedback/#077-de) gäller alla avsnitt (Sanna 12 dec).
2. **Kod:** den tyska växeln för `render.mjs`, `uppslag.js` och `rostdata.mjs` är inlagd (13 dec). 077:s egna filer ligger kvar i `avsnitt/077-leoparden-mjolkar-kon-i-boken/de/tyska.patch` och måste läggas in för hand (`rader.mjs` har ändrats sedan dess). Mönstret för nya böcker: `DE`, `ORD_DE` och strukna repliker med längd 0, som i 064 (`rostdata-de.mjs`) och 065 (`rost-de.mjs`, `verktyg/rost-en.py … de`).
3. **Djurljud:** de engelska ljuden säger "Hi!" och "Bye-bye!". Gör "Hallo!" och "Tschüss!" för mus, kanin, zebra, lamm, räv, katt, björn och groda, i `<familj>-de/`. Grodans *ribbit* blir *quak*. Ordlösa ljud används som de är. Whisper-kolla varje tagning.
4. **Intro till 2D-böckerna:** samma bokomslag som *Little Animal Stories!*, med tysk titel. Förslag: *Kleine Tiergeschichten!* En rendering per djur (zebran, lammet, räven, katten, björnen) och en inspelad replik.
5. **Kanalen:** telefonverifiering (annars inga egna miniatyrer), spellistor och standardinställningar, se `kanal.md`. 077:s `de/youtube.md` säger *Tiny Crayon TV* och att tysk kanal saknas: byt till *Kleine Kreide*.

## Per avsnitt

1. **Manus** `de/rost.txt` med samma namn och nummer som `en/rost.txt`. Skrivs om till naturlig småbarnstyska, inte översatt. Granskas av en fristående Claude-subagent och Gemini, sedan av Sanna. I 077 skrevs 28 av 48 rader om efter granskningen.
2. **Röst:** Mama (`HSG0fTfxbcVZzohDGXwb`), eleven_v4, hela tagningen med `verktyg/eleven-tagning.py`, delad vid pauserna. Whisper på tyska.
3. **Tajmning:** `rostdata.mjs --sprak de`, sedan ordtiderna i `ORD` (räkning, klick, plask). Den engelska rytmen med pauser gäller.
4. **Förhandsvisning** `--snabb`, kollisionskontroll, `qa-film.sh`, upp på feedbacksidan som `NNN-de`.
5. **På Sannas ja:** slutrendering i molnet, *Abonnieren*-kortet (`prenumerera-de.mp4`) sist, tysk miniatyr och `de/youtube.md`.

### Fasta ord (från 077)

| Svenska | Tyska |
|---|---|
| kritan | der Malstift |
| Tack, kritan! | Danke, lieber Malstift! |
| Vad blir det? | Was wird das wohl? |
| Varsågod! | Bitte schön! |
| Titta! | Schau mal! |
| Hej då! | Tschüss! / Bis bald! |

Inga djurnamn: *der kleine Fuchs*, *das Lamm*, *die Katze*.

## Kostnad

De tio bilderböckerna är ca 13 400 tecken på engelska. Tyska är längre: räkna med ca 15 500, och ca 20 000 ElevenLabs-tecken med omtagningar. Djurljud, intro och ABC kommer till. Fråga Sanna före varje omgångs inspelning.

## Frågor till Sanna

1. ~~Är Mama och tonen i 077-de rätt?~~ Ja (Sanna 12 dec).
2. Är *Kleine Tiergeschichten!* bra som serietitel?
3. Ska ABC E och B med, när danssången byts mot instrumental?
