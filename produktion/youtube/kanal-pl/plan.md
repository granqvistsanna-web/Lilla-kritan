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

## Omgång 6–7: femton manus till (plan 15 dec 2026)

Sanna: *"plan more polish translations"*, *"work in subsessions"*. Bara bilderböcker som är godkända på svenska (live/schemalagd i `videos.json`), inga sånger, inga julluckor, ingen ABC. Samma steg 1–2 som under *Per avsnitt*: manus `pl/rost.txt` och utkast till `pl/youtube.md`, fristående granskning, ingen inspelning. Tecknen nedan är den tyska eller engelska förlagan med taggar, polskan blir ungefär lika lång.

| Omgång | Session | Avsnitt | Förlaga | Tecken (förlaga) | Varför |
|---|---|---|---|---|---|
| 6 | A | 072 Kaninen och isen, 073 Kaninen och stjärnorna | `de/` | 5 555 | vinter, i säsong, tysk växel finns. **Skrivna och granskade 15 dec:** 072 *Lód w książeczce* 43 repliker, 1 654 tecken; 073 *Gwiazdki w książeczce* 46 repliker, 1 800 tecken (med taggar). Utkast till `pl/youtube.md` finns. **Inspelade 15 dec** (Sanna: *"Yes, record both"*): Julia, en tagning per avsnitt, **3 992 tecken** med omtagningar (1 738 + 1 890, omtagningar 2 × 90 + 2 × 92). Omtagna: 072 rad 29 och 34b (hack i vågen), 073 rad 13 (*króliczku* klippt, gick ihop med 14) och 28e (hack). Klippta för hand i 072: 41/42 (slutet av *stawku* låg i 42). Djurljud: kaninens *hej då* (`kanin-hejda-2`, svenska) byts mot *Pa, pa!* bakom `PL` i rader.mjs; *Hej!* är kvar. `pl/provlyssning.mp3` (2:01 och 2:14), `pl/granskning.html` ur qa-uttal. Polsk växel `?pl`/`--pl` i rader.mjs (ORD_PL mätta) och satt-ihop.sh. **Förhandsvisningar 16 dec** (`--snabb`): `film/avsnitt-072-pl.mp4` 3:45 och `film/avsnitt-073-pl.mp4` 4:33, båda −14,3 LUFS, `qa-film.sh` utan anmärkningar (073: boil-flaggan vid 99 s är bildklippet till månen), på feedbacksidan som `072-pl` och `073-pl`. 073:s satt-ihop.sh skrev alla språk till `-en.mp4` och skrev över den engelska filmen: rättat, och `avsnitt-073-en.mp4` byggd om ur källorna från 13 dec (samma längd, ljudnivå och bilder som förut). Kvar: små hack (14–18) i några repliker och fonemmodellens gissningar på *śnieg*, *rozgrzać*, *prowadzą*, inget whisper hör; en polsktalande avgör |
| 6 | B | 066 Kaninen och vanten, 069 Räven och äpplena | `de/` | 6 771 | tysk växel finns. **Skrivna och granskade 15 dec:** 066 *Rękawiczka w książeczce* 72 repliker, 2 445 tecken; 069 *Jabłka w książeczce* 48 repliker, 1 752 tecken (med taggar). `pl/youtube.md` utkast med `[rad NN]`. **Inspelade 15 dec** (Sanna: *"review all, then record"*), Julia, en tagning per avsnitt: 2 471 + 1 734 tecken, plus omtagning av 066 rad 62 (*Pyszne* hördes som *Tyszne*), 3 × 95 = 285, alltså **4 490 tecken**. Rävens "Pa, pa!" ny i `rav-gullig-pl/` (SFX, 6 tagningar). Klippta för hand i 066: 13–16, 41–42, 70–71 och 72 (*ptaszku* tappade *-ku*). 069 delades rätt, inga omtagningar. Repliker −3 dBFS, `pl/provlyssning.mp3`, ljudkoll i `pl/granskning.html`. `?pl`/`--pl` i koden (rader.mjs, satt-ihop.sh, PL_FIL i uppslag.js), ordtiderna mätta. **Förhandsvisningar** `--snabb` på feedbacksidan som `066-pl` (5:14) och `069-pl` (4:21), 16 dec; qa-film utan fynd, ljudkollen hittar alla repliker i filmerna. Ingen polsktalande har lyssnat |
| 6 | C | 075 Leoparden matar djuren, 076 Leoparden hälsar på djuren, 080 Leoparden odlar morötter | `en/` | 10 170 | Kritans bok, inget intro. **Manus klara 15 dec**, granskade av fristående subagent, **inspelade 15 dec** med Julia (en tagning per avsnitt, 2 595 + 2 302 + 1 826 = **6 723 tecken**, inga omtagningar, inga snitt för hand): 075 *Lamparcik karmi zwierzątka* 76 repliker / 2 445 tecken, 076 *Lamparcik odwiedza zwierzątka* 67 / 2 170, 080 *Lamparcik i marchewki* 46 / 1 736; summa 189 / 6 351 (med taggar). Radnamn som `en/`. YouTube-utkast i `pl/youtube.md`. Tagningar i `produktion/ljud-original/roster/<namn>-pl/`, repliker i `assets/ljud/roster/<namn>-pl/` (−3 dBFS), lyssningsfil `pl/provlyssning.mp3`, ljudkoll `pl/granskning.html`. Whisper hörde alla repliker rätt, *Ihaha* och *Io, io* (hörs *ijo*) också. `qa-uttal` gav 20/9/5 röda i 075/076/080: klipp-larmen är falska (alla filer tonar ut till under −67 dB), uttal-larmen är polska *cz/ć/dź* som modellen hör som *t/z*, samma som i 077. En polsktalande bör lyssna på 075:74 *Kurczaczek*, 075:75–76 *Jeszcze jeden* och *lamparciku*. **Förhandsvisningar 16 dec** (`--snabb`, polsk växel `?pl`/`--pl` i `rader.mjs` och `satt-ihop.sh`, ordtider för räkningen mätta om) på feedbacksidan som `075-pl`, `076-pl` och `080-pl`. 080: leopardens hej då-spinn (`spinn-gullig-8c`) sa *Hej då!*, i PL byttes mot `spinn-gullig-7`. 076: åsnan behåller `i-a` i PL (inte den engelska). Ingen `--kontroll` körd (datorn full) |
| 6 | D | 020 Grisen badar, 021 Hunden leker, 024 Lammet klär på sig, 049 Kaninen hos tandläkaren | `en/` | 8 264 | 2D, samma polska intro som omgång 2. **Klart 15 dec:** manus och youtube-utkast skrivna och granskade (fristående subagent, 14 rättningar). 020 *Świnka się kąpie* 34 repliker, 1 167 tecken; 021 *Piesek się bawi* 31, 977; 024 *Baranek się ubiera* 28, 932; 049 *Króliczek u dentysty* 49, 1 867. Summa 142 repliker, **4 943 tecken** med taggar. Nya ord: *świnka*, *piesek*, *pani dentystka* (tilltal *pani doktor*). Introt står i `pl/youtube.md`, inte i `rost.txt` (`eleven-tagning.py` läser varje rad). **Inspelat 15 dec** (Sanna: *"Yes, record them"*), Julia, en tagning per avsnitt, **5 594 tecken** med omtagningar (5 219 + 375). Omtaget: 020 rad 24 (*pyk* hördes *tyk*) och 35 (*niju*), tagning 2 av 3 (`julia-omtag-2.mp3`). Klippt för hand: 049 rad 50/51 (skrattet efter *Do zobaczenia* låg i 51). Hack i ljudkollen är mest klusiler, som i 064–077, inte omtagna. `pl/provlyssning.mp3` finns. **Förhandsvisningar 16 dec** (`--snabb`, utan intro, prenumerera-pl sist): 020 4:25, 021 3:40, 024 2:58, 049 5:05, på feedbacksidan som `020-pl`, `021-pl`, `024-pl`, `049-pl`. Växeln `?pl`/`--pl`/`PL=1` i rader.mjs, scenen, render.mjs och `satt-ihop.sh --pl [--snabb]`. Djurljud som säger ord bytta bara på polska: hundens *hej då* och *ja*, tandläkarens *hej då* och *bra* (ordlösa *mhm*), kaninens hej då (`kanin-gullig-pl`). Ingen polsktalande har lyssnat |
| 7 | – | 026 Zebran lägger sig, 027 Zebran plockar undan, 028 Leoparden i sanden, 058 Pandan leker ute | `en/` | 9 998 | **Skrivna och granskade 16 dec** (Sanna: *"write more translations in polish"*), två Claude-agenter och en fristående granskare (3 rättningar): 026 *Zebra idzie spać* 38 repliker, 1 236 tecken; 027 *Zebra sprząta zabawki* 37, 1 305; 028 *Lamparcik buduje w piasku* 34, 1 173; 058 *Panda bawi się na dworze* 68, 2 347. Summa 177 repliker, **6 061 tecken** med taggar. Radnamn som `en/`, inga strukna. Utkast till `pl/youtube.md` med `[rad NN]`. 058 rad 30 och 38 används inte i scenen (ca 90 tecken). Lyssna extra på *Ziew…* (gäsp, 026) och *buju, buju* (gunga, 058). **Inspelade 16 dec** (Sanna: *"Ja, spela in 026, 027, 028 och 058 med Julia"*), en tagning per avsnitt, **6 126 tecken** plus omtagningar 3 × 47 + 3 × 23 = 210, alltså **6 336 tecken**. Omtagna (hack i vågen ≥ 20): 026 rad 19 (`julia-omtag-19-2.mp3`) och 028 rad 03 (`julia-omtag-03-1.mp3`). `dela-tagning.py` delade alla fyra utan snitt för hand, whisper hör alla repliker. Julia läser *Ziew* som en gäsp (whisper hör inget ord, fonemmodellen hör *h*), avsiktligt. *zebro* hörs som *zebra* av whisper. Övriga flaggor i `pl/granskning.html` är de kända (*cz/ć* som *t*, hack 14–18 från klusiler). Repliker −3 dBFS i `assets/ljud/roster/<namn>-pl/`, tagningar i `produktion/ljud-original/roster/<namn>-pl/`, `pl/provlyssning.mp3` (1:36, 1:33, 1:27, 2:50). **Förhandsvisningar 16 dec** (`--snabb`, utan intro, prenumerera-pl sist): 026 4:21, 027 4:24, 028 4:06, 058 5:38, på feedbacksidan som `026-pl`, `027-pl`, `028-pl`, `058-pl`. Växeln `?pl`/`--pl`/`PL=1` i rader.mjs (polska ordtider mätta), scenen, render.mjs och `satt-ihop.sh --pl [--snabb]`; 027 har också `ljud/radio-musik-pl.m4a`, 058 `bygg.mjs` → `rader-pl.json` och en egen `rostdata-pl.mjs` (rostdata.mjs klarar inte namnen som saknas på svenska). Djurljud som säger ord bytta bara på polska: zebrans *hej då* och trumpna läte (026), zebrans *hej då* (027), leopardens *hej*/*hej då* (028), pandans *hej* och fniss (058). 058:s EN-rader kraschade på `34b` sedan v2-tagningarna, rättat i samma ändring (EN laddar, inte omrenderad). QA: röst-vid-klipp-flaggorna kollade, falsklarm. Ingen polsktalande har lyssnat |

Väntar på godkännande på svenska: 078, 079, 081, 082, 086, 088. 040–051 (julen) väntar till nästa jul.

**Flaskhalsen är inte manus** (läget 15 dec): 16 av de 19 skrivna manusen är inte inspelade. Varje inspelning är ett ja från Sanna (ca 1 500–2 000 tecken per film).

## Osäkert (avgörs bara av en polsktalande)

- *No to robimy pa, pa!* som berättarens avslutning (redan inspelat i 064).
- *Lamparcik* eller *leopard*: vilket ord kan små barn bäst?
- *Kotek* för katten i 077, eller *kotka* om hon uppfattas som kattungarnas mamma.
- *Ciurk, ciurk* för mjölkstrålen.
- *Szopik* för tvättbjörnen, och ljudorden *myju, myju* och *szoru, szoru*.
- ~~Serietitel till introt i 2D-böckerna~~ *Bajki o zwierzątkach!*, godkänd av Sanna 2026-12-22. Introt finns för elva djur (`../bilderbok-intro/intro-pl-<djur>.mp4`), och används bara i nya filmer (Sanna 2026-12-22): 020, 021, 024, 026, 027, 028, 049 och 058 släpps utan intro.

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

## QA-omgång 16 dec: de 16 godkända polska videorna

Sanna 16 dec: *"gör bara en ytterligare qa av alla polska godkända videor"*, *"lyssna noga som en polsk mamma"*, sedan *"Yes, fix the lines"*. Manusen lästes av tre fristående Claude-granskare som en polsk mamma; rösten mättes med `qa-uttal.py --sprak pl` (film och filer), whisper och vågformen. Ingen polsktalande har lyssnat.

**Inga grammatikfel och inga trasiga röstfiler.** Larmen på *cz, ść, ś, dzi* och prepositionen *w* kommer i alla filmer och är verktygets (espeak/fonemmodellen), inte Julias. "Hacken" är klusiler efter en paus. 073:13 börjar på Julias andning (första samplet i `julia-omtag-2`), inte på en annan replik.

**Rättade rader (omtagna med Julia, v4, 1 140 tecken, två tagningar per avsnitt, bästa vald; −3 dBFS).** Tagningarna: `produktion/ljud-original/roster/<namn>-pl/julia-rattning-2026-12-16.mp3`, de gamla filerna i `fore-2026-12-16/` bredvid.

| Avsnitt | Rad | Förut | Nu |
|---|---|---|---|
| 049 | 08 | Trochę się wstydzisz? | Nie chcesz usiąść? |
| 049 | 21 | … och! To trąba! | … och! Jaka długa trąba! |
| 049 | 22 | Patrz, jak szeroko króliczek otwiera buzię! | Szeroko, szeroko… (24 sa samma sak) |
| 049 | 47 | Kiwa głową! | Pani doktor też kiwa głową! |
| 065 | 55 | I najmniejszy też. Mniam! | I najmniejszy też dostał. Mniam! |
| 066 | 17 | Hura, króliczku! | Brawo, króliczku! |
| 069 | 48 | … dzień! No to robimy pa, pa! | … dzień! (efter alla hej då) |
| 073 | 29 | Śnieg jest za zimny do spania. | Na śniegu jest za zimno, żeby spać. |
| 075 | 50 | Wróciliśmy na farmę! | Wracamy do zwierzątek! |
| 076 | 76 | Ale fajnie było odwiedzić zwierzątka! | Jak miło było odwiedzić zwierzątka! (077 säger *Ale fajnie było…* direkt efter i mixen) |
| 077 | 29, 30, 44 | Małe kotki / maluszki | Kociątka (som i 076) |
| 077 | 41 | No to robimy pa, pa! | Pora powiedzieć pa, pa! |
| 080 | 09 | Tak! Konewką! | Już wiem! Konewką! (*Tak* var svenskans *Ja!*) |
| 080 | 38 | No to robimy pa, pa! | Pomachajmy: pa, pa! |

**Så byggdes filmerna om.** 065, 066, 069, 073, 075, 076 och 077: bara ljudet (`render.mjs … --pl --bara-ljud`, sedan `satt-ihop.sh --pl`), bilden orörd. De nya replikerna ryms i de gamla tiderna (nästa replik kommer 2–5 s senare), så `rostdata-pl.mjs` / `rost-pl.mjs` har **kvar de gamla längderna och texterna** för de raderna. Kör `rostdata.mjs --sprak pl` först vid slutrenderingen, så följer bilden de nya längderna. 049 och 080 är tajmade om (`rostdata-pl.mjs` mätt om; 049:s ordtider oj21 3,55 och gapa22 0,10; 049:s scen läser `scener/mottagningen/rader-pl.json`, så `PL=1 node storyboard/bygg.mjs` måste köras efter `rostdata.mjs`) och renderade om med `--snabb` (049 5:05→5:07, +2,5 s; 080 4:56→4:57, +1 s), på feedbacksidan 16/12 18:12 med status klar. `qa-film` på 080 flaggar ett ljud som slutar vid klippet 4:15,8: inget tal, och det ligger likadant i den gamla filmen (allt efter rad 09 flyttades lika mycket): 049:21 blev 1,7 s längre, och i 080:09 började leopardens spinn mitt i *Konewką*.

**Inte ändrat (smak):** *górka liści* (069), *Puścisz bańkę* (020), *grzebień*, *To kura!* (pusslen), 080:35. **Lyssna:** 049 3:56 *i hop!* under stolens ljud, 064:20 *uszko* (whisper hör *łóżko*), 076:69 och 85 *Ihaha* och *Io*.
