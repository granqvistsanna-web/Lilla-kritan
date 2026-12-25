# Språkkontroller, spår A (24–25 december 2026)

## Slutrapport efter natten (25 december)

**Ingen som har tyska eller polska som modersmål har hört filmerna.** De är kontrollerade av mätningar och av Claude, som läser vad en maskin hört men inte kan lyssna. Inget är uppladdat till YouTube och inga ElevenLabs-tecken är använda.

**Godkända, 22 filmer** (alla rader hörs hela, texten betyder samma sak som svenskan, inget kvar att rätta):

- Tyska: `022-de`, `026-de`, `027-de`, `028-de`, `029-de`, `053-de`, `059-de`, `066-de`
- Polska: `022-pl`*, `023-pl`, `029-pl`, `046-pl`, `052-pl`, `053-pl`, `054-pl`, `055-pl`, `056-pl`, `057-pl`, `060-pl`, `061-pl`, `062-pl`, `067-pl`

*`022-pl` blev godkänd 24/12 kl. 23.51, men kortet ändrades till `pagar` 25/12 kl. 06.34 av någon annan än spår A. Orsaken är inte känd.

**Tas om den 28 december, tre filmer.** Ett ord i varje, allt annat är rätt:

| Kort | Tid | Ordet | Betyder | Lyssna efter |
|---|---|---|---|---|
| `046-de` | 1:48 | "die **Ärztin**" | doktorn | Ordet är svagt och knarrigt. Trycket ska ligga först, ÄRZ-tin. |
| `059-pl` | 0:37 | "**Pyk, pyk, pyk**" | plupp, plupp, plupp | Hörs det som *Tyk* (tick)? |
| `063-pl` | 3:05 | "**Grzybek!**" | en svamp! | Hörs det som *Grzydek*, med d i stället för b? |

**Beslut av Sanna 25/12** (via huvudsessionen): alla tre raderna tas om den 28 december (*"redo all three lines on the 28th"*). Stegen står i dagloggen.

**Inte klart:**

- `067-pl` (Grodan och badbollen): **klar** natten 25/12, extrakontrollen utan flaggor efter att kapiteltiderna fyllts i.
- `068-pl` (Musen och moroten): väntar på krediterna den 28 december, då fyra rader byter *krecik* mot *kret* (mullvad). Allt annat är förberett.

**Stoppat tills Sanna säger till:** uppladdning till YouTube och nya inspelningar.

**Frågor utan brådska:**

- Grodan i `062-pl` (och troligen `067-pl`) säger svenska *kvak*. Polska grodor säger *kum, kum* och ankor *kwa, kwa*, så lätet kan låta som en anka. Ska den bytas?
- Miniatyren till `061-pl` visar ett sandslott, men i filmen byggs en sjö.
- Det tyska introt skriver "kleine tiergeschichten!" med små bokstäver. På tyska skrivs *Tiergeschichten* med stort T.
- I `099-pl` (session B) kan "O nie. Za wysoko!" (Å nej. För högt!) ha samma för korta paus som rättades i 055 och 059.

**Ett misstag som är rättat:** den 24/12 mellan kl. 09.06 och 09.42 skrev ett av mina mätskript över 34 ljudfiler. Alla återställdes ur git och är kontrollerat identiska med originalen, och ingen film gjordes med de felaktiga filerna.

---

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
| 028 Leoparden bygger i sanden | tyska | `028-de` | `avsnitt/028-leoparden-bygger-i-sanden/film/avsnitt-028-de.mp4` | 257.9 s | -15.0 | 34 repliker hela. qa-film: "röst tvärt vid klipp" på fyra ställen (1:07, 2:06, 2:35, 3:56), alla kollade: talet fortsätter direkt, det är korta stopp inne i "Ein Eimer", "sie denn", "Drei Sandkuchen" och "Tschüss, Eimer". 1 larm, Juhu (känt mätfel). Svenskan orörd. | Juhu 1:16 |
| 029 Leoparden plockar äpplen | polska | `029-pl` | `avsnitt/029-leoparden-plockar-applen/film/avsnitt-029-pl.mp4` | 264,3 s | −15,1 | Repliker hela; flaggan vid 242,9 s är pausen i "Pa, pa". Radjämförelse: bara skrattet i rad 14, som hörs i filen. | – |
| 029 Leoparden plockar äpplen | tyska | `029-de` | `avsnitt/029-leoparden-plockar-applen/film/avsnitt-029-de.mp4` | 269.9 s | -14.9 | 35 repliker hela. qa-film: "röst tvärt vid klipp" på två ställen (1:09, 4:08), kollade: talet fortsätter direkt ("Ein Korb", "Tschüss, Korb"). 1 larm, Juhu (känt mätfel). Svenskan orörd. | Juhu 1:18 |
| 046 Kaninen går till doktorn | polska | `046-pl` | `avsnitt/046-kaninen-gar-till-doktorn/film/avsnitt-046-pl.mp4` | 333.5 s | -14.3 | Omrenderad 25/12: doktorn nickar nu när rösten säger det (5:03). 51 repliker hela (whisper hoppar över skrattet i rad 62). Fryst 4,6 s vid 251 s är gisspausen där gosedjuret göms bakom pallen. Tysta partier på 3–6 s är pauser som i den engelska filmen. "Egen krita" är gammal kod som i svenskan, och "14 slutar tvärt" gäller en svensk röstfil som inte används här. Svenskan orörd. Kapiteltiderna stämmer. | "Pani doktor też kiwa głową!" 5:03 (doktorn nickar också) |
| 046 Kaninen går till doktorn | tyska | `046-de` | `avsnitt/046-kaninen-gar-till-doktorn/film/avsnitt-046-de.mp4` | 340.7 s | -14.1 | 51 repliker, alla hörs hela. Doktorn nickar på "Nick, nick!" (5:12), mätt i filmen. Larmet om att 100 ms fattas i rad 18 är falskt (alla ord hörs). **Flagga:** "Ärztin" (doktorn) i rad 16, 1:48, är svagt och knarrigt sagt. Övriga betoningslarm är Leopard och Malstift (kända mätfel). Fryst 4,6 s vid 258 s är gisspausen, tysta partier är pauser som i den engelska filmen. Svenskan orörd. Kapiteltiderna stämmer. | "Damit horcht die Ärztin an deinem Bauch." (Med det lyssnar doktorn på din mage.) 1:45 |
| 052 Zebran klär på sig | polska | `052-pl` | `avsnitt/052-zebran-klar-pa-sig/film/avsnitt-052-pl.mp4` | 256,5 s | −14,9 | Repliker hela; rad 10 ligger i två filer (10a, 10b). Radjämförelse utan fel. 11 vanliga larm. Svensk md5 lika. | – |
| 053 Leoparden städar | polska | `053-pl` | `avsnitt/053-leoparden-stadar/film/avsnitt-053-pl.mp4` | 232,1 s | −14,6 | 45 repliker hela. Radjämförelse utan fel. Tre flaggor "tvärt vid klipp" är en paus inne i "trójkąt" och leopardens läten. Svensk md5 lika. | – |
| 053 Leoparden städar | tyska | `053-de` | `avsnitt/053-leoparden-stadar/film/avsnitt-053-de.mp4` | 249,5 s | −14,4 | 45 repliker hela. Radjämförelse utan fel. Svenskan: md5 före klippningen gick inte att läsa (iCloud), men storlek och datum är oförändrade sedan 6/12. | **leopardintrot** (första tyska filmen med det), betoningen på "Bauklötze" i rad 05 och 17 (larmar, men Bau- är starkast när jag mäter) |
| 055 Räven borstar tänderna | polska | `055-pl` | `avsnitt/055-raven-borstar-tanderna/film/avsnitt-055-pl.mp4` | 234.5 s | -14.6 | 42 repliker hela, qa-film utan flaggor. Omklippt 25/12: paus på 0,4 s efter "nie" i rad 15 ("Oj, nie. Za mała!"). 10 larm av de kända sorterna (cz i szczoteczka, w, nie, Oj, hack i t/d). Svenskan orörd. | – |
| 059 Räven plockar blåbär | polska | `059-pl` | `avsnitt/059-raven-plockar-blabar/film/avsnitt-059-pl.mp4` | 236.4 s | -14.7 | 43 repliker hela, qa-film utan flaggor. Omklippt 25/12: paus på 0,35 s efter "nie" i två rader ("Oj, nie. Za dużo jagód!", "Oj, nie. Za wysoko!"). 11 vanliga larm. Svenskan orörd. | – |
| 059 Räven plockar blåbär | tyska | `059-de` | `avsnitt/059-raven-plockar-blabar/film/avsnitt-059-de.mp4` | 248,2 s | −14,3 | 43 repliker hela, qa-film utan flaggor, radjämförelse utan fel. Svensk md5 lika. | svagt läppsmack före "was" i rad 02 |
| 060 Kaninen går på pottan | polska | `060-pl` | `avsnitt/060-kaninen-gar-pa-pottan/film/avsnitt-060-pl.mp4` | 274,1 s | −14,4 | 45 repliker hela. Radjämförelse utan fel. "Tvärt" vid 174,7 och 220,6 s är ett klickljud som finns på alla språk. 7 vanliga larm. Svensk md5 lika. | – |
| 061 Tvättbjörnen bygger i sanden | polska | `061-pl` | `avsnitt/061-tvattbjornen-bygger-i-sanden/film/avsnitt-061-pl.mp4` | 248.6 s | -14.6 | 45 repliker hela, qa-film utan flaggor. 10 larm av de kända sorterna (cz, w, tysta ögonblick i d/b/t/p/k). Svenskan orörd. | – |
| 062 Sommaren i boken | polska | `062-pl` | `avsnitt/062-sommaren-i-boken/film/avsnitt-062-pl.mp4` | 291.1 s | -14.5 | 61 repliker hela, qa-film utan flaggor. 14 larm av känd sort: cz-ljudet, småorden w/z och p/t/k som mäts som hack. Whisper hör "chlob" för "chlup" (plask). Svenskan orörd. Kapiteltiderna stämmer. | "Hop… chlup!" (Hopp… plask!) |
| 063 Hösten i boken | polska | `063-pl` | `avsnitt/063-hosten-i-boken/film/avsnitt-063-pl.mp4` | 336.2 s | -14.5 | 63 repliker hela, qa-film utan flaggor. 18 larm: cz/dz-ljud, småordet w och p/t/k som mäts som hack (kända), plus tre ord som extrakontrollen ska lyssna på: listek, żółtego, był. Svenskan orörd. Kapiteltiderna stämmer. | "Żółty listek" (gult löv), "coś żółtego" (något gult), "Ale to był…" (det var …) |
| 066 Kaninen och vanten i boken | tyska | `066-de` | `avsnitt/066-kaninen-och-vanten-i-boken/film/avsnitt-066-de.mp4` | 314.2 s | -14.2 | 72 repliker hela, qa-film utan flaggor. 1 larm: p-ljudet i "dampft" (ryker) hörs svagt, vanligt i snabbt tal (mpf). Svenskan orörd. | "dampft" 3:42 |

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
| `067-pl` | 067 grodan och badbollen i boken | polska | finns | fanns, miniatyrrad och kapiteltider ifyllda | klarad | fanns sedan förut |
| `068-pl` | 068 musen och moroten i boken | polska | finns | fanns, miniatyrrad ifyllda, `[rad NN]` kvar i kapitlen | klarad | fanns sedan förut |

## Extrakontrollen

En ny Claude-subagent som inte sett arbetet går igenom varje film: hört mot skrivet, betydelse, det tittaren läser, uttal. Rutinen står sist i `dagsplan-2026-12-24.md`. En film utan flaggor sätts till `klar`. Med minsta flagga står den kvar som `pagar` tills felet är rättat och kontrollen gjord om.

Filmer som tas här: de elva i tabellen ovan, de nio som återstår i spåret och `022-pl` från natten. Efter nattordern 23.15 tas också `023-pl` och `054-pl` till `057-pl` här, de stod som `pagar` och finns inte i session B:s lista.

"OK" betyder att granskaren inte hittade något fel. Granskaren har läst utskrifter och mätningar, inte lyssnat, och kan inte ersätta en modersmålstalare.

| Kort | 1 Hört mot skrivet | 2 Betydelse | 3 Det tittaren läser | 4 Uttal | Utfall |
|---|---|---|---|---|---|
| `022-de` | OK, 29 av 29 rader | OK. Smak: rad 05 "Dein Bauch knurrt" (det kurrar i magen), "Magen" är vanligare | OK | OK, larmen är kända mätfel (Malstift, Banane) | **klar** (23.51) |
| `022-pl` | OK, 29 av 29 rader | OK | OK | finns ingen för polska; ordkontroll per rad i stället | **klar** (23.51) |
| `026-de` | OK, 37 rader | OK. Smak: rad 06 "Na, ab ins Bett, kleines Zebra?" (i säng nu, lilla zebra?) låter lite ovant som fråga; rad 36 "er ist weg" (han är borta) om nallen som ligger synlig | OK | OK. Lyssna gärna på 3:19, "Gähn…" (gäsp) | **klar** (23.52) |
| `027-de` | OK, 34 rader | OK | OK | OK | **klar** (23.52) |
| `029-pl` | OK, 35 av 35 rader. Skrattet "Ha, ha!" (1:31) hör maskinen inte, men ljudet finns på plats | OK | OK. Smak: en sökordstagg är oböjd (syns inte för tittaren) | finns ingen för polska; ordkontroll per rad i stället | **klar** (01.39) |
| `052-pl` | OK, 49 av 49 rader | OK | OK på texten. Smak: strumpan i miniatyren är gul och röd, i filmen är den blå | finns ingen för polska; ordkontroll per rad i stället | **klar** (01.39) |
| `053-de` | OK, 45 av 45 rader | OK | OK. Miniatyrens korg är densamma som i den svenska bilden | OK. Lyssna gärna på "Bauklötze" (klossar) 0:47, 1:30 och 1:42; leopardens "Hej!" 0:25 är det svenska lätet, med flit | **klar** (01.39) |
| `053-pl` | OK, 45 av 45 rader | OK | OK | finns ingen för polska; ordkontroll per rad i stället | **klar** (02.05) |
| `059-de` | OK, 43 av 43 rader. Maskinen skriver ibland Bären (björnar) för Beeren (bär); uttalsmätningen godkänner ordet i alla rader | OK. Smak: rad 09 "Volle Pfoten!" (fulla tassar!), rad 11 ", was?" | OK. Smak: "die denn alle rein" i beskrivningen | OK. Lyssna gärna på Beeren 0:29 och 3:26 | **klar** (02.05) |
| `060-pl` | OK, 45 av 45 rader | OK. Smak: rad 34 säger inte vad som hälls ut | OK | finns ingen för polska; ordkontroll per rad i stället | **klar** (02.05) |
| `059-pl` | **FLAGGA, osäker:** rad 08 (0:37) "Pyk, pyk, pyk… prosto do łapek!" (plupp, plupp, plupp, rakt ner i tassarna) hörs av maskinen som "Tyk, tyk, tyk" (tick, tick, tick). Alla andra 42 rader OK | OK | OK | finns ingen för polska; ordkontroll per rad i stället. En egen mätning av p-ljudet gick inte att avgöra | **pågår**, väntar på Sannas öron (02.05) |
| `061-pl` | OK, 45 av 45 rader. "chlup" (plask) 2:30 och 2:40 täcks delvis av plaskljudet | OK. Smak: rad 42 "Fajna zabawa, szopiku?" (kul lek, tvättbjörnen?) låter lite avhugget | OK. Smak: miniatyren visar ett sandslott, men i filmen byggs en sjö | finns ingen för polska; ordkontroll per rad i stället | **klar** (04.37) |
| `062-pl` | OK, 61 av 61 rader. Notis: grodans läte är samma *kvak* som i svenskan. Polska grodor säger "kum, kum" och ankor "kwa, kwa", så lätet kan låta som en anka | OK | OK. Smak: beskrivningen frågar hur många torn slottet har; filmen räknar två, bilden visar tre | finns ingen för polska; ordkontroll per rad i stället | **klar** (04.37) |
| `028-de` | OK, 34 av 34 rader | OK. Smak: "im Sand bauen" (bygga i sanden), "Och." (åh nej) | OK | OK, larmet Juhu 1:16 är ett känt mätfel | **klar** (04.37) |
| `029-de` | OK, 35 av 35 rader. Slutkortet är samma ljud som i 028 (jämfört, 0,996), så texten maskinen hittar på där finns inte | OK. Smak: "Och." (åh nej) | OK | OK, larmet Juhu 1:18 är ett känt mätfel | **klar** (04.37) |
| `066-de` | OK, 72 av 72 rader | OK. Smak: vanten heter Fäustling (tumvante) i filmen, Handschuh är det vanligare ordet | OK | OK. Lyssna gärna på "Warmer Kakao!" (varm choklad) 4:07: trycket ska ligga på slutet, ka-KAO, och mätningen är osäker. Även "fertig" (färdiga) 1:04 och "dampft" (ryker) 3:42 | **klar** (04.37) |
| `023-pl` | OK, 33 av 33 rader | OK | OK | finns ingen för polska; ordkontroll per rad i stället | **klar** (04.45) |
| `054-pl` | OK, 47 repliker; rad 02 och 22 sägs två gånger med flit | OK | OK | finns ingen för polska; ordkontroll per rad i stället | **klar** (04.45) |
| `055-pl` | OK, 42 av 42 rader, även rad 15 med den nya pausen. OBS vid ombyggnad: storyboard/rader.mjs pekar på rävens svenska hej då för alla språk, mappen byts först när rader-pl.json skrivs. Filmen har rätt "Pa, pa!" | OK | OK | finns ingen för polska; ordkontroll per rad i stället | **klar** (04.45) |
| `056-pl` | OK, 44 av 44 rader. "Pluszowy miś!" (mjukisbjörn) 0:14 hördes en gång som "kluszowy", men rätt i tre omprovningar av samma ställe | OK | OK | finns ingen för polska; ordkontroll per rad i stället. Lyssna gärna på p-ljudet 0:14 | **klar** (04.45) |
| `057-pl` | OK, 45 av 45 rader. Kattens läte mjau-glad-2 (0:49, 2:15, 4:11) kan likna "hej"; maskinen hör inget ord där | OK | OK | finns ingen för polska; ordkontroll per rad i stället | **klar** (04.45) |
| `046-pl` | OK, 51 av 51 rader, doktorns nick på orden (5:03). Kaninens jubel 4:18 är ett läte, inget ord | OK | OK | finns ingen för polska; ordkontroll per rad i stället | **klar** (05.25) |
| `046-de` | OK, 51 av 51 rader. Rad 18 (2:01) hörs hel i två omprovningar, larmet är falskt | OK. Smak: "Och." (åh nej), "Damit horcht" (med det lyssnar) är lite ålderdomligt, "Nick, nick!" | OK | **FLAGGA, osäker:** rad 16 (1:48) "Damit horcht die Ärztin an deinem Bauch" (med det lyssnar doktorn på din mage). "Ärztin" (doktorn) är svagt och knarrigt sagt, och trycket mäts på slutet i stället för på början: ÄRZ-tin är rätt. Maskinen hör rätt ord | **pågår**, väntar på Sannas öron (05.25) |
| `063-pl` | **FLAGGA, svag:** rad 40 (3:05) "Grzybek!" (en svamp!) hörs av maskinen som "Grzydek", med d i stället för b, i 6 av 7 försök. Svampen syns i bild, och samma ord hörs rätt i rad 70. Alla andra 62 rader OK | OK. Smak: rad 28 (vad mer finns på hösten?) kan sägas lite enklare | OK, alla kapitel är nu minst 10 s | finns ingen för polska; ordkontroll per rad i stället | **pågår**, väntar på Sannas öron (05.26) |
| `067-pl` | OK, 52 av 52 rader (rad 03 sägs inte, inte heller på svenska). Lyssna gärna på "Chlup!" (plask) 2:09 och 2:21 och "pyk" (plopp) 3:31, låg misstanke. Grodans "hej" 0:14 och 1:55 är ett läte (samma ord på polska) | OK | OK efter rättelse: kapitlen saknade tider, ifyllda och kontrollerade igen | finns ingen för polska; loggens fynd genomgångna, betoningen obedömd | **klar** (25/12 22.12) |

**3D-larmen mot den godkända svenska filmen** (vad som rör vad, inte tiden):

- `062-pl`: samma larm som svenskan. Polska 333, svenska 315, inget nytt par och inget nytt kort som står stilla. Nästan alla är samma fasta par i dammen (05.00).
- `063-pl`: samma larm som svenskan. Polska 38, svenska 37, inget nytt. Räven i lövhögen och ett kort som står stilla (05.37).
- `068-pl` (bara koden, filmen görs 28/12): polska 41, svenska 45. Ett nytt vid 1:08: musen står still 2,4 s före det tredje hålet, gränsen är 2 s. Beror på den längre pausen före den polska repliken. Svenskan har längre stillastående på andra ställen, inget att åtgärda (06.35).
- `067-pl`: polska 131, svenska 132. Ett nytt i en enda mätpunkt vid 3:25,8 (rad 29c). Tittat på fyra stillbilder 3:25,4–3:26,0: grodan, strået, ankungen och jordgubbarna är hela och inget går igenom något. Larmet kommer när en jordgubbe börjar röra sig. Molnfilmen står kvar. Bild: anteckningsmappen, `spar-a-natt/067-pl-3.25-larm.jpg` (06.45).

**Renderfelet i fframes (enstaka felaktiga bildrutor):** ingen film i spåret renderas i fframes. Kollat 25/12 för 022, 023, 026–029, 046, 052–057, 059–063 och 066–068: ingen av dem har någon `fframes/`-mapp, alla renderas med `scener/render.mjs`. Bildrutekontrollen behövs alltså inte här.

## Val gjorda åt Sanna, inte sedda av henne

- **046 polska och tyska:** doktorns nick är flyttad så att den kommer när rösten säger det (5:03 och 5:12). Svenskan och engelskan är som förut.
- **055 polska, rad 15:** samma sak, "Oj, nie. Za mała!" ("Oj, nej. För liten!").
- **059 polska, rad 12 och 28:** längre paus efter "Oj, nie." ("Oj, nej."). Med kort paus kan raderna höras som "inte för många blåbär" och "inte för högt". Ingen ny inspelning.
- **063 polska, rad 21c:** 1,4 s gisspaus efter "Kto lubi żołędzie?" ("Vem tycker om ekollon?"), samma som i den tyska filmen.
- **Smakförslag från extrakontrollen räknas inte som flaggor.** De gäller rader som går att säga men där något annat vore lite bättre. De står i tabellen under Extrakontrollen med svensk betydelse, och filmen kan ändå bli `klar`.
| 067 Grodan och badbollen i boken | polska | `067-pl` | `avsnitt/067-grodan-och-badbollen-i-boken/film/avsnitt-067-pl.mp4` | 276.8 s | -14.4 | 52 repliker hela (rad 03 sägs inte i filmen, larmet om den är falskt), qa-film utan flaggor. Larm av kända sorter: cz i Jeszcze och czerwonego, hack i p, avklippt slut i Chlup och pyk. Extrakontrollen lyssnar på Dmuch, Chlup och poziomki. Svenskan orörd. Kapiteltiderna stämmer. | "Dmuch" (blås), "Chlup" (plask), "Pa, pa, poziomki" (hej då, smultronen) |
