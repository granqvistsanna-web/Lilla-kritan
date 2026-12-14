# Plan: polska versioner till Mała Kredka

Skriven 13 dec 2026. Sanna: vi går vidare utan polsktalande lyssnare, och fler manus skrivs i egna sessioner. Ord och regler: [`ordlista.md`](ordlista.md).

**Läge 13 dec:** manusen till 077 och 065 är skrivna och granskade av en fristående subagent (`pl/rost.txt`). Manusen till de andra åtta skrevs i fyra sessioner, granskades var för sig och är jämförda med varandra. Alla tio är alltså klara att spela in. Receptet är det tyska (`../kanal-de/plan.md`), rösten är Julia (`kanal.md`).

**Läge 14 dec:** 077 och 065 är inspelade med Julia (Sanna: *"Yes, record both"*), 3 752 tecken med omtagningar. Fem rader putsades först. Tagningarna ligger i `produktion/ljud-original/roster/<namn>-pl/`, replikerna i `assets/ljud/roster/<namn>-pl/` (−3 dBFS), lyssningsfilen är `pl/provlyssning.mp3`.

- **Omtagna:** 077 rad 19 och 45, 065 rad 53 och 62.
- **Klippta för hand i 065:** 17–20, 22–25, 36, 37, 63 och 64. `dela-tagning.py` klippte dem fel: kör inte om den utan att rätta dem.
- **Kvar i kollen:** *lamparciku* får låg betoning i alla tagningar, troligen mätningen. Ingen polsktalande har lyssnat.
- **Nästa:** polsk växel i koden (steg 5–7 under *Per avsnitt*).

## Urval

Samma elva bilderböcker som på Kleine Kreide. De valdes på svenska visningar 12–13 dec, är godkända på svenska och har redan en växel för ett tredje språk i koden, med strukna repliker och ordtider. Inga sånger (kräver ny musik), inga julluckor (säsongen är slut innan de hinner ut) och ingen ABC (orden börjar på fel bokstav).

Arbetstitlarna är förslag, ingen polsktalande har läst dem.

| Omgång | Avsnitt | Arbetstitel | Tecken (tyska, med taggar) | Behöver |
|---|---|---|---|---|
| 0 | 064 Vintern | Zima w książeczce | 1 597 (polska) | lyssning, slutrendering, miniatyr, YouTube-text |
| 1 | 077 Leoparden mjölkar kon | Doimy krówkę | 1 800 | inget intro |
| 1 | 065 Våren | Wiosna w książeczce | 1 649 | inget intro |
| 2 | 055 Räven borstar tänderna | Lisek myje ząbki | 1 543 | polskt intro |
| 2 | 052 Zebran klär på sig | Zebra się ubiera | 1 591 | polskt intro |
| 2 | 054 Lammet badar | Baranek się kąpie | 1 762 | polskt intro |
| 2 | 057 Katten tvättar händerna | Kotek myje łapki | 1 662 | polskt intro |
| 3 | 062 Sommaren | Lato w książeczce | 1 943 | inget intro |
| 3 | 063 Hösten | Jesień w książeczce | 2 137 | inget intro, längst av alla |
| 3 | 061 Tvättbjörnen i sanden | Szop bawi się w piasku | 1 784 | polskt intro |
| 3 | 023 Björnen tvättar händerna | Miś myje łapki | 1 259 | polskt intro |

**Varför den ordningen:** 077 och 065 går samma väg som 064 och behöver inget intro, så de visar om receptet håller innan introt byggs. 065 hade bäst takt på svenska och ska ut i slutet av februari. 2D-böckerna tas sedan i en omgång, så att introt, miniatyrmallen och hälsningarna görs en gång.

**Reserver:** 059 Räven plockar blåbär och 069 Räven och äpplena. 069 väntar på Sannas godkännande på svenska.

## Omgång 0: gemensamt först

1. ~~En polsktalande lyssnar på 064~~ Struket (Sanna 13 dec). I stället: ordlistan, en fristående granskning av varje manus och ljudkollen. Det som bara en polsktalande kan avgöra står under *Osäkert* nedan.
2. **Ljudkoll på polska:** klar. `uv run verktyg/qa-uttal.py avsnitt/NNN-namn [film] --sprak pl`. Uttal och betoning kommer ur espeak. Prov: fyra avklippta filer och ett fel ord hittades alla. Betoningen jämförs bara med en röst (Macens Zosia) och blir därför aldrig röd, bara gul. Läs klipp-fynden först.
3. **Klippta ordslut:** rättat i `dela-tagning.py`. Whispers ordtider låg 0,4 s fel när två repliker läses i ett andetag. Hela 064-tagningen delas nu rätt, även 44 och 45, som var klippta.
4. **Små språkval i verktygen:** `pl` i `rost-en.py`, `miniatyr.html`, `miniatyr-bok.html` och de två renderskripten för miniatyrer. Prenumerera-kortet finns (`prenumerera-pl.mp4`).
5. **Ordlista:** klar, `ordlista.md`. En egen skill skrivs först om samma fel kommer tillbaka.
6. **Kanalen:** telefonverifiering (Sanna, krävs för egna miniatyrer), spellistor och fliken Hem.
7. **064 klar:** rättningar, slutrendering i molnet, miniatyr, `pl/youtube.md`.

## Omgång 4–5: åtta manus till (14 dec 2026)

Sanna: *"do a bunch in subsessions"*, *"use kimi for the polish youtube texts too"*. Kimis månadskvot och Geminis krediter var slut den 14 dec, så Claude skrev allt. Manusen är granskade av fristående subagenter. Ingen polsktalande har läst dem. Inget är inspelat.

| Avsnitt | Arbetstitel | Repliker | Tecken (med taggar) |
|---|---|---|---|
| 059 Räven plockar blåbär | Lisek zbiera jagody | 43 | 1 561 |
| 056 Räven går och lägger sig | Dobranoc, lisku! | 44 | 1 389 |
| 060 Kaninen går på pottan | Króliczek siada na nocniczek | 45 | 1 621 |
| 022 Kaninen äter frukost | Króliczek je śniadanko | 29 | 908 |
| 053 Leoparden städar | Lamparcik sprząta klocki | 45 | 1 396 |
| 029 Leoparden plockar äpplen | Lamparcik zbiera jabłka | 35 | 1 107 |
| 067 Grodan och badbollen | Piłka plażowa w książeczce | 53 | 1 746 |
| 068 Musen och moroten | Marchewka w książeczce | 53 | 1 894 |
| **Summa** | | 347 | **11 622** |

**Skiljer sig från de första elva:** de här har ingen tysk version. Radnamnen följer `en/rost.txt`, och koden har bara den engelska växeln, så `?pl`/`--pl` och ordtiderna är mer jobb per film. 2D-böckerna behöver polskt intro, 067 och 068 inget. 068: den svenska filmen tog bort hejdå till kritan (rad 44), stryk den troligen på polska också.

**YouTube-texter:** utkast finns för alla 19 (`avsnitt/*/pl/youtube.md`). Kapitlen har `[rad NN]` i stället för tid tills filmen finns, utom 064.

## Osäkert (avgörs bara av en polsktalande)

- *No to robimy pa, pa!* som berättarens avslutning (redan inspelat i 064).
- *Lamparcik* eller *leopard*: vilket ord kan små barn bäst?
- *Kotek* för katten i 077, eller *kotka* om hon uppfattas som kattungarnas mamma.
- *Ciurk, ciurk* för mjölkstrålen.
- *Szopik* för tvättbjörnen, och ljudorden *myju, myju* och *szoru, szoru*.
- Serietitel till introt i 2D-böckerna, förslag *Historyjki o zwierzątkach!*.

## Per avsnitt

1. **Manus** `pl/rost.txt` med samma nummer som `de/rost.txt`. Skrivs om från det svenska och engelska till naturlig småbarnspolska, inte översatt från tyskan. Samma repliker stryks som på tyska.
2. **Granskning** av en fristående Claude-subagent, rättningar, hela manuset till Sanna i chatten.
3. **Inspelning** efter Sannas ja: Julia, eleven_v4, en tagning per avsnitt, delad i pauserna. 0,6 s paus och reaktionsslag läggs i klippet.
4. **Ljudkoll** på röstfilerna. Repliker som troligen är fel spelas in igen.
5. **Djurljud:** hälsning och hej då lyssnas igenom med whisper. Nya tagningar bara där ljudet säger något på svenska, engelska eller tyska.
6. **Kod:** `?pl`/`--pl` efter mönstret i 064. Ordtiderna (räkning, plask, klick) mäts om.
7. **Förhandsvisning** `--snabb`, `qa-film.sh`, ljudkoll på filmen, upp på feedbacksidan som `NNN-pl`.
8. **På Sannas ja:** slutrendering i molnet, miniatyr, `pl/youtube.md`, uppladdning i Chrome.

Manus och granskning stannar på Claude. Rendering, klippning, ljudnivåer och YouTube-filer går till en Sonnet-subagent. Högst två tunga jobb åt gången på datorn (`verktyg/rendera-plats.sh`).

## Publicering (förslag)

| När | Film |
|---|---|
| första veckan i januari, senast slutet av januari | 064 |
| januari | 077 |
| slutet av januari till mitten av februari, två i veckan | 055, 052, 054, 057 |
| 28 februari | 065 |
| mars, en i veckan | 023, 061 |
| slutet av maj | 062 |
| slutet av augusti | 063 |

023 och 057 handlar båda om att tvätta tassarna och hålls minst två veckor isär. På tyska gick 062 och 063 ut direkt. Vill Sanna göra likadant här fyller de ut februari.

När de fyra årstiderna finns kan de bli en mix utan nya inspelningar.

## Kostnad

De tio manusen efter 064 är **15 502 tecken** med taggar. Med omtagningar: räkna med 16 000–20 000 i ElevenLabs, plus korta djurljud och en introreplik.

| Omgång | Tecken utan omtagningar |
|---|---|
| 1 (077, 065) | 3 093 |
| 2 (055, 052, 054, 057) | 6 020 |
| 3 (062, 063, 061, 023) | 6 389 |

Sanna säger ja före varje omgångs inspelning.

## Beslut för Sanna

1. ~~Inspelning av omgång 1 (077 och 065)~~ Ja, inspelat 14 dec.
2. Ska 062 och 063 vänta på sin årstid eller ut direkt som på tyska?
