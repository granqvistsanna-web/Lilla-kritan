# Språkkontroller, spår A (24–25 december 2026)

**Ingen med tyska eller polska som modersmål har hört de här filmerna.** Kontrollerna nedan är maskinella mätningar och min genomgång av larmen, och ersätter Sannas granskning (Sanna 24/12 kl. 20.05). Korten har status `pagar` på feedbacksidan tills filmen klarat extrakontrollen utan flaggor, då sätts `klar` (Sanna till huvudsessionen 24/12 ca kl. 20.50: *"Yes, set klar"*). Inget är uppladdat till YouTube.

Varje film här har gått igenom:

- **Ljudkoll på filmen** (`verktyg/qa-uttal.py`): uttal, betoning, klippta ord, och att varje replik hörs hel.
- **Radjämförelse** (`verktyg/dela-tagning.py --kolla`): orden i varje röstfil mot manuset, så att inget ord ligger i fel fil.
- **qa-film** (`verktyg/qa-film.sh`) och kontaktark.
- **Svenskan oförändrad:** md5 före och efter klippningen, utom för två filmer. 029 på polska har ingen sparad svensk jämförelse, och 053 på tyska är bara jämförd på storlek och datum. De andra språkens färdiga filmer har jag bara jämfört på datum, inte md5, och inte alls för 029 och 046.

"Vanliga larm" betyder sådant som mätaren larmar för utan att något är fel: p-, t- och k-ljudens tysta ögonblick som ser ut som hack, polska "cz" och "w", och betoningen på "Leopard", "Malstift" och "Banane". Skratt och gäspningar skrivs inte ut av whisper.

| Film | Språk | Kort | Fil | Längd | LUFS | Kontrollernas utfall | Lyssna på |
|---|---|---|---|---|---|---|---|
| 022 Kaninen äter frukost | tyska | `022-de` | `avsnitt/022-kaninen-ater-frukost/film/avsnitt-022-de.mp4` | 202,2 s | −14,2 | 29 repliker hela. Radjämförelse utan fel. qa-film flaggar avsnittets gamla kod (boil, egen krita), som i svenskan. Svensk md5 lika. | betoningen på "Malstift" och "Banane" |
| 026 Zebran går och lägger sig | tyska | `026-de` | `avsnitt/026-zebran-gar-och-lagger-sig/film/avsnitt-026-de.mp4` | 275,9 s | −14,3 | Alla använda repliker hela; larmet för rad 21–23 är falskt, de är utbytta mot 34–38 på alla språk. Radjämförelse utan fel. Svensk md5 lika. | – |
| 027 Zebran plockar undan | tyska | `027-de` | `avsnitt/027-zebran-plockar-undan/film/avsnitt-027-de.mp4` | 275,6 s | −15,2 | Alla använda repliker hela; rad 18 används inte på något språk. Radjämförelse utan fel. Samma ljudnivå som svenskan. Svensk md5 lika. | "Juhu!" (rad 12, omtagen 24/12) |
| 029 Leoparden plockar äpplen | polska | `029-pl` | `avsnitt/029-leoparden-plockar-applen/film/avsnitt-029-pl.mp4` | 264,3 s | −15,1 | Repliker hela; flaggan vid 242,9 s är pausen i "Pa, pa". Radjämförelse: bara skrattet i rad 14, som hörs i filen. | – |
| 052 Zebran klär på sig | polska | `052-pl` | `avsnitt/052-zebran-klar-pa-sig/film/avsnitt-052-pl.mp4` | 256,5 s | −14,9 | Repliker hela; rad 10 ligger i två filer (10a, 10b). Radjämförelse utan fel. 11 vanliga larm. Svensk md5 lika. | – |
| 053 Leoparden städar | tyska | `053-de` | `avsnitt/053-leoparden-stadar/film/avsnitt-053-de.mp4` | 249,5 s | −14,4 | 45 repliker hela. Radjämförelse utan fel. Svenskan: md5 före klippningen gick inte att läsa (iCloud), men storlek och datum är oförändrade sedan 6/12. | **leopardintrot** (första tyska filmen med det), betoningen på "Bauklötze" i rad 05 och 17 (larmar, men Bau- är starkast när jag mäter) |
| 053 Leoparden städar | polska | `053-pl` | `avsnitt/053-leoparden-stadar/film/avsnitt-053-pl.mp4` | 232,1 s | −14,6 | 45 repliker hela. Radjämförelse utan fel. Tre flaggor "tvärt vid klipp" är en paus inne i "trójkąt" och leopardens läten. Svensk md5 lika. | – |
| 059 Räven plockar blåbär | tyska | `059-de` | `avsnitt/059-raven-plockar-blabar/film/avsnitt-059-de.mp4` | 248,2 s | −14,3 | 43 repliker hela, qa-film utan flaggor, radjämförelse utan fel. Svensk md5 lika. | svagt läppsmack före "was" i rad 02 |
| 059 Räven plockar blåbär | polska | `059-pl` | `avsnitt/059-raven-plockar-blabar/film/avsnitt-059-pl.mp4` | 236,4 s | −14,7 | 43 repliker hela, qa-film utan flaggor, radjämförelse utan fel. 11 vanliga larm. Svensk md5 lika. | – |
| 060 Kaninen går på pottan | polska | `060-pl` | `avsnitt/060-kaninen-gar-pa-pottan/film/avsnitt-060-pl.mp4` | 274,1 s | −14,4 | 45 repliker hela. Radjämförelse utan fel. "Tvärt" vid 174,7 och 220,6 s är ett klickljud som finns på alla språk. 7 vanliga larm. Svensk md5 lika. | – |
| 046 Kaninen går till doktorn | polska | `046-pl` | `avsnitt/046-kaninen-gar-till-doktorn/film/avsnitt-046-pl.mp4` | 333,5 s | −14,3 | 51 repliker hela. Radjämförelse utan fel (whisper hoppar över skrattet i rad 62). Fryst 4,6 s vid 251 s är gisspausen där gosedjuret göms bakom pallen. 21 tysta partier på 3–6 s mellan replikerna, på samma ställen som i den engelska filmen; svenskan har inga så långa. 9 vanliga larm. Svensk md5 lika. | "łaskocze" i rad 62; om de tysta partierna känns långa |

## YouTube-text och miniatyr (miniatyrsessionen 24/12)

Textkontrollen: en ny Claude-subagent per språk har läst miniatyrtext, titel, beskrivning och kapitel mot svenskan och mot filmens manus. Det den flaggade som fel är rättat och läst igen. Ingen med språket som modersmål har läst. Rapporter: `textkontroll-de-2026-12-24.md` och `textkontroll-pl-2026-12-24.md`. Hela listan: `miniatyrer-de-pl-2026-12-24.md`. `023-pl` och `054-pl` till `057-pl` är från natten, inte spår A:s egna.

| Kort | Film | Språk | Miniatyr | YouTube-text | Textkontroll | Titel beslutad |
|---|---|---|---|---|---|---|
| `022-de` | 022 kaninen ater frukost | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `022-pl` | 022 kaninen ater frukost | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `023-pl` | 023 bjornen tvattar handerna | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `026-de` | 026 zebran gar och lagger sig | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `027-de` | 027 zebran plockar undan | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `028-de` | 028 leoparden bygger i sanden | tyska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `029-de` | 029 leoparden plockar applen | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `029-pl` | 029 leoparden plockar applen | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `046-de` | 046 kaninen gar till doktorn | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `046-pl` | 046 kaninen gar till doktorn | polska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `052-pl` | 052 zebran klar pa sig | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `053-de` | 053 leoparden stadar | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `053-pl` | 053 leoparden stadar | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `054-pl` | 054 lammet badar | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `055-pl` | 055 raven borstar tanderna | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `056-pl` | 056 raven gar och lagger sig | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `057-pl` | 057 katten tvattar handerna | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `059-de` | 059 raven plockar blabar | tyska | finns | skriven i kväll | klarad | ja, Sanna 24/12 |
| `059-pl` | 059 raven plockar blabar | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `060-pl` | 060 kaninen gar pa pottan | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `061-pl` | 061 tvattbjornen bygger i sanden | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `062-pl` | 062 sommaren i boken | polska | finns | fanns, miniatyrrad ifyllda, `[rad NN]` kvar i kapitlen | klarad | fanns sedan förut |
| `063-pl` | 063 hosten i boken | polska | finns | fanns, miniatyrrad ifyllda, `[rad NN]` kvar i kapitlen | klarad | fanns sedan förut |
| `066-de` | 066 kaninen och vanten i boken | tyska | finns | skriven i kväll, `[rad NN]` kvar i kapitlen | klarad | ja, Sanna 24/12 |
| `067-pl` | 067 grodan och badbollen i boken | polska | finns | fanns, miniatyrrad ifyllda, `[rad NN]` kvar i kapitlen | klarad | fanns sedan förut |
| `068-pl` | 068 musen och moroten i boken | polska | finns | fanns, miniatyrrad ifyllda, `[rad NN]` kvar i kapitlen | klarad | fanns sedan förut |

## Extrakontrollen

En ny Claude-subagent som inte sett arbetet går igenom varje film: hört mot skrivet, betydelse, det tittaren läser, uttal. Rutinen står sist i `dagsplan-2026-12-24.md`. En film utan flaggor sätts till `klar`. Med minsta flagga står den kvar som `pagar` tills felet är rättat och kontrollen gjord om. **Ingen film är kontrollerad än** (väntar på "night go").

Filmer som tas här: de elva i tabellen ovan, de nio som återstår i spåret och `022-pl` från natten. `023-pl` och `054-pl` till `057-pl` är inte spår A:s avsnitt och tas inte här.

**Känd lucka i det tittaren läser:** YouTube-text på språket saknas för 022, 026, 027, 028, 029, 046, 053, 059 och 066 på tyska och för 046 på polska. Miniatyrsessionen skriver dem i kväll, och miniatyrtexten i alla filerna. Spår A rör inte `youtube.md`. Punkt 3 görs när filmens fil finns med miniatyrtext. **Miniatyrer:** ingen av de 21 filmerna har en miniatyrbild på sitt språk än. Miniatyrsessionen gör dem på båda språken. Extrakontrollen granskar texten i `youtube.md`, och bilden om den är klar. Att bilden saknas står på filmens rad och måste lösas före uppladdningen, men hindrar inte `klar` för filmen.

| Kort | 1 Hört mot skrivet | 2 Betydelse | 3 Det tittaren läser | 4 Uttal | Utfall |
|---|---|---|---|---|---|

## Val gjorda åt Sanna, inte sedda av henne

- **059 polska, rad 12 och 28:** längre paus efter "Oj, nie." ("Oj, nej."). Med kort paus kan raderna höras som "inte för många blåbär" och "inte för högt". Ingen ny inspelning.
- **063 polska, rad 21c:** 1,4 s gisspaus efter "Kto lubi żołędzie?" ("Vem tycker om ekollon?"), samma som i den tyska filmen.
- **Smakförslag från extrakontrollen räknas inte som flaggor.** De gäller rader som går att säga men där något annat vore lite bättre. De står här nedanför med svensk betydelse, och filmen kan ändå bli `klar`.
