# Kritans ABC B – recept 3: Björnen vill leka

**Läge (2026-11-30): omgjord efter det nya receptet** (F–I), som A. Berättelsen, orden och Malins repliker är kvar. Nytt: discot med danssången `hej-b.m4a` (oklippt), gul dans med B och b (versal och gemen), gungan, pyramiden, lila dans, och B och b på klossarna till sist med vinken på sångens sista ord. Den udda (kon) sitter nere till höger i muren (`UDDA = 1`), och björnens kloss slutar till höger i gömleken. Bollen får ränder och ballongen knut, glans, ansikte och snöre i skissen, märket tittar på den som säger något, och viskningen är i närbild. Scenen är sammanslagen ur B:s gamla och A:s. Gamla filmen: `aldre/abc-b-recept-3-fore-2026-11-30.mp4`.

**Ny danssång (30/11 kl. 19.30):** `hej-b-2.m4a` i stället för `hej-b.m4a` (som ligger kvar). 108 BPM, sången börjar 8,0 s; den gula dansen börjar i introt och slutar på *"Be! Be!"*.

**Olivia (2026-11-30, Sannas ok, v4 via API, stability 0,5, similarity 0,75):** `x-hejda` (hela 0–1,74 ur `olivia-hejda-2026-11-30.mp3`, `[cheerful] B! B!`, utan språkkod blir bokstavsnamnet rent (med `sv` blev *e* till *eä*)) hörs i hej då, och ljudningen är Olivia i stället för Malin: 1,70–3,39 (björn) och 3,56–5,04 (boll) ur `olivia-ljudning-2026-11-30.mp3` (texten *Be, be* med svensk språkkod). Originalen ligger i `produktion/ljud-original/roster/abc-b-recept-3/`, Malins klipp i röstmappens `malin-ljudning/`. Munnen och hoppen i hej då följer tonerna. Skissen vaggar svagt medan barnet gissar, så att bilden aldrig står helt still. **Nämn för Sanna:** B:ets ögon sitter vid övre hålet och kan se ut som solglasögon i de stora danserna; det är samma ansikte som i det godkända märket.

Gjord 2026-11-21 efter `format/abc-recept-3-kompisen-vill.md`, kopierad ur förlagan `../abc-e-recept-3/`. Den gamla B-filmen (recept 1) står kvar orörd i `../abc-b/` tills den här är godkänd.

**Läge (2026-11-21):** Sanna godkände replikerna (61 rader, `malin-b-recept-3.txt`). Scenen `index.html` är byggd och `abc-b-recept-3.mp4` är en snabb förhandsvisning (960 × 540) med **Malins tagning 2** (ElevenLabs v4, 2026-11-21, `produktion/ljud-original/roster/abc-b-recept-3/tagning-2.mp3`), delad till `assets/ljud/roster/alfabet/abc-b-recept-3/`. Åtta rader varierades lite så att B inte låter som E (rad 2, 3, 17, 43, 45, 59, 60, 61). Platshållarversionen ligger i `aldre/`. Stillbilder i `stills/`. Feedbacksidan: `ABC-b3`.

- Konturerna (nya, spårade med `kontur-bild.py`): `bulle-faceless-kontur.json`, `cut/bulle-mage-kontur.json`, `cut/bulle-nos-kontur.json` (björnen), `ko/cut/ko-hel-kontur.json`, `ballong-rod/cut/ballong-rod-kontur.json`. Bollens fanns redan.
- Vita kanter i scenen (regeln 3 px + 1 % av höjden): kon ca 4 px (regeln ca 7), bollen ca 5 (ca 7,5), ballongen ca 10 med `ballong-rod-tunn` (ca 10). Katten i E har ca 14. Kon och bollen har alltså tunnare kant än regeln; ändras inte här eftersom bilderna är delade.
- Tiderna i tabellen nedan är från datorrösten; scenen mäter replikernas längd själv, så filmen följer Malins tagning.

**Meningen:** Björnen vill leka men har inget att leka med. Malin ber kritan rita något, och det måste börja på B. Kritan ritar fel (kon, hej då!). Kritan ritar bollen: bollen studsar och björnen hoppar med. Björnen vill leka mer, och kritan ritar något som flyger: ballongen flyger upp och sjunker ner igen. Den udda i leken är hunden, som i E.

- Björnen är riggen `bjornen-bulle` (v2, ✅). Den udda i leken är kon igen, som bollen i C (Sanna 2026-11-26).
- Kon är `rekvisita/ko-abc` (ny 2026-11-21 efter Sannas feedback, Flow): en vanlig ko från sidan, ljust beige med stora svarta fläckar så att den syns mot väggen, benen fast i bilden (den vaggar ut). Kritan ritar konturen, två fläckar, mulen och ögonen. Gissa teckningens vita kritko (`rekvisita/ko`) används inte längre här.
- Bollen `boll-rod`, ballongen `ballong-rod` (med ansiktet från recept 1).

## Uppslagen

Tiderna fylls i ur förhandsvisningen. Rörelsen kommer först, Malin efteråt.

| Del | Bild (en rörelse) | Malin | Ljud |
|---|---|---|---|
| 1 | Klossen snurrar in, kritan börjar rita B:et på *"Titta"*, klossen snurrar ett varv | Hej hej! · Titta, kritan ritar en bokstav. · Det blev ett B! · Bokstaven B. | swoosh, pop, krita, pling |
| 1 | B-klossen får ögon och mun och svarar | Hej, B! · *(B: Hej! B! B!)* · Hur låter B? · *(B: b, b, B!)* | pop |
| 2 | Märket flyger till hörnet. Kritan ritar björnens kontur mitt i bild | Kritan ritar något på bokstaven B. · Hmm … · Vem är det? *(paus 4 s)* | krita |
| 2 | Bilden fylls i, björnen hoppar och kliver fram | Björn! · B, b, björn! · Ja! Björn börjar på bokstaven B. | pop, pling, brum, jippi |
| 2 | B-märket i hörnet växer och svarar | Hur låter B i björn? · *(B: b, b, björn!)* | pop |
| 2 | Björnen skuttar åt vänster och vinkar | Hej, björnen! | dunk, dunk |
| 3 | Närbild: björnen tittar ner (ledsen, blyg) | Björnen vill leka. · Men björnen har inget att leka med. | – |
| 3 | Hela bilden | Kritan! Kan du rita något att leka med? | – |
| 3 | Björnen lutar sig fram och "viskar", sedan nickar den: ja! | Vad sa du, björnen? · Måste det börja på bokstaven B? | brum |
| 3 | – | Kan du det, kritan? · Nu ritar kritan. | – |
| 4 | Kritan ritar kons kontur till höger | Hmm … · Vem är det? *(paus 4 s)* | krita |
| 4 | Bilden fylls i: en ko. Den hoppar till | Ko? · En ko! | pop, mu |
| 4 | Närbild: björnen blir förvånad, sedan skrattar den | Ha ha! Busiga kritan! · Ko börjar inte på B. | brum |
| 4 | Kon går ut åt höger, björnen vinkar | Hej då, kon! | steg |
| 5 | Kritan ritar bollens kontur, björnen tittar nyfiket | En gång till! · Något att leka med på bokstaven B, tack! · Hmm … · Vad blir det? *(paus 4 s)* | krita |
| 5 | Bilden fylls i: bollen. Björnen jublar | Boll! · B, b, boll! · Boll börjar också på B! | pop, studs, brum, jippi |
| 5 | B-märket svarar | Och i boll? · *(B: b, b, boll!)* | pop |
| 5 | Bollen rullar fram (ett halvt varv) bredvid björnen, björnen vinkar | Hej, bollen! · Vill du leka med björnen? | – |
| 5 | Bollen studsar (ja!), björnen hoppar likadant, sedan båda | Bollen studsar! · Björnen hoppar! · Hopp, hopp, hopp! | studs, dunk, jippi |
| 6 | Björnen tittar upp, nyfiken | Björnen vill leka mer. · Kritan, rita något som flyger! | – |
| 6 | Kritan ritar ballongens kontur till höger om bollen | Hmm … · Vad blir det? *(paus 4 s)* | krita |
| 6 | Bilden fylls i: ballongen. Björnen jublar | Ballong! · En ballong! · Ballong börjar också på B! · *(B: b, b, ballong!)* | pop, wiii, jippi |
| 6 | Ballongen svävar upp, björnen och bollen hoppar efter, ballongen sjunker ner igen | Titta! Ballongen flyger! · Upp, upp, upp! · Och ner igen. Vad roligt! | wiii, hopp |
| 6 | Närbild: björnen jublar (hurra) | – | brum |
| 7 | Tre bildklossar poppar fram och hoppar in på sina plattor, björnens kloss hoppar, alla vänder ryggen till och blandas lugnt (tre byten) | Nu leker vi! · Titta noga. | duns, klistra, swoosh |
| 7 | Paus 3,2 s med ledtrådar: björnen brummar inifrån sin kloss, klossen vickar till två gånger, kameran glider lite mot den | Var är björnen? | brum |
| 7 | Björnens kloss vänder sig och hoppar till, de andra vänder sig efter | Där är den! | swoosh, pling, brum |
| 7 | Muren. Kons kloss dunsar ner igen, björnen blir förvånad i närbild | Titta! En till. · Björn! · Boll! · Ballong! · Ko? · Vilken ska bort? · Vilken börjar inte på B? *(paus 4 s)* | mu, brum |
| 7 | Kon hoppar ner och går ut, björnen vinkar och jublar | En ko! · Ko börjar inte på B. · Hej då, kon! | mu, tassar, jippi |
| 8 | Klossarna på rad, var och en hoppar på sitt ord | Björn, boll, ballong. · Alla börjar på bokstaven B. | – |
| 8 | Discot: björnen hoppar ur klossen och dansar stor, de andra snurrar, pyramid | Nu dansar vi! · Björnen dansar! · Bollen snurrar! · Ballongen snurrar! | disco |
| 8 | Björnen vinkar | Det var allt för i dag. · Vad kul det var att leka! · Hej då! | – |
| 8 | Klossarna rullar ut, B-märket hoppar till mitten och står kvar | – | duns, pling |

## Avsteg från de fasta replikerna

Ord 2 är en sak (bollen), inte en kompis. Därför säger Malin *"något att leka med"* där E säger *"en kompis"*:

| E (fast replik) | B |
|---|---|
| Men elefanten har ingen kompis. | Men björnen har inget att leka med. |
| Kritan! Kan du rita en kompis? | Kritan! Kan du rita något att leka med? |
| Måste kompisen börja på bokstaven E? | Måste det börja på bokstaven B? |
| En kompis på bokstaven E, tack! | Något att leka med på bokstaven B, tack! |

Den lilla viljan i del 6 är *"Björnen vill leka mer."* / *"Kritan, rita något som flyger!"* (E: hungrig / något gott). Ledtråden "som flyger" gör ballongen lätt att gissa.

## Regelkoll

- Inga djurnamn, inga utdragna ord, ingen *"Lyssna!"*, inget *"Säg du"*, aldrig *"Vad kan det vara?"*.
- *"Vem är det?"* för björnen och kon, *"Vad blir det?"* för bollen och ballongen.
- *"Hej hej!"* i introt, en v3-tagg per rad, 61 rader.
- Björnen håller aldrig i ballongen (receptets *"aldrig hålla i något"*): den hoppar efter den.

## Feedback 2026-11-21 (ABC-b3, render 12:11)

- 0:04: B-klossen i introt är större (400 → 560) och står mitt i bild (y 420 → 500).
- 0:28: björnskissen får den mörka nosen, munnen, fyllda ögon och öronens ljusa insida, mätta i riggens delar.
- 0:49: kritan kommer in i bild när Malin pratar med den (*"Kritan! Kan du rita …"*, och *"Kritan, rita något som flyger!"*), nickar efter *"Klarar du det, kritan?"* och går därifrån direkt till att rita (`KVISA`, `KNICK`, `KFRAM`).
- 1:11: ny ko (se ovan), med fläckar och mule i skissen.

## C:s riktning (2026-11-23)

Förd in från ABC-c3 (Sanna 2026-11-22: *"i like this new direction"*, se receptets *C:s riktning*):
- Introt: *"Titta, kritan ritar en bokstav."* (C:s klipp), och kritan börjar rita på *"Titta"*. Sedan hälsar Malin på B och frågar hur det låter, och märket svarar (*"Hej! B! B!"*, *"b, b, B!"*).
- Efter björn och boll frågar Malin före märkets ljud (*"Hur låter B i björn?"*, *"Och i boll?"*), och märket svarar med ljudet och ordet. Efter ballong bara märket.
- Gömleken: klossarna vänder ryggen till, blandas lugnt (0,8 s, 1,1 s isär), *"Var är björnen?"*, 3,2 s paus med ledtrådar, björnens kloss vänder sig först. *"Titta noga. Var är björnen?"* är delad i `n-titta-noga-1` och `n-var-ar-bjornen`. Björnens och ballongens plattor vrids nu åt samma håll som `RY` (−0,08 och −0,06), så att en sida alltid syns.
- Skissen: öronens insida fylld och kinderna (mätta i riggens delar).
- Armarna: vinkningen 90° ± 6 i 1,3 gånger/s, `hurra` 64 (+ jätteglad 20 = 84°) bara i den här scenen (riggen har 105).
- Nya röster 2026-11-23 (Malin: `n-hej-b`, `n-hur-later`, `n-hur-bjorn`, `n-och-boll`; märket, Louise: `b-hej`, `b-bjorn`, `b-boll`, `b-ballong`). Original: `produktion/ljud-original/roster/abc-recept-3-adbe/malin-1.mp3` och `louise-1.mp3`.

## Feedback 2026-11-25 (ABC-b3, noter från render 21/11 20:34)

- 2:35 och 2:37, skuggorna: markskuggan ligger på golvet i scenens px sedan 21/11 och stannar där när saken hoppar eller ballongen flyger (den krymper och ljusnar). Nu också E:s mjukare skuggor: ca 60 % av förra styrkan, klossarnas skugga lite bredare.
- 2:45 och 3:47, klossar som överlappar: klossarna har fasta platser 350 px isär, och varje flytt sker i en båge (lyft, flytta, sätt ner), så att en kloss aldrig glider in i en granne (klosskrockar 2026-11-22). `node produktion/youtube/alfabet/krock.mjs produktion/youtube/alfabet/abc-b-recept-3` testar alla klossar mot varandra som lådor i 3D var 1/30 s: inga krockar.

## E:s riktning 2026-11-25 (Sanna: "Bring E's direction into abc-b-recept-3")

Efter receptets *E:s riktning* (`format/abc-recept-3-kompisen-vill.md`). Scenen före ändringen ligger i git, filmen i `aldre/abc-b-recept-3-fore-e-riktning.mp4`.

- **Introt är ett samtal:** *"Titta, kritan ritar en bokstav."* → *"Bokstaven B."* → B puffar upp (`x-glad`) → *"Hej, B!"* → `x-halsar` (B vickar) → *"Ska vi leka, B?"* → `x-ja` (två hopp) → *"Ja! Vad kul!"* → B flyger till hörnet medan Malin säger *"Vad ritar kritan nu?"*. *"Det blev ett B!"*, *"Hur låter B?"*, *"Hej! B! B!"* och *"b, b, B!"* går bort.
- **B säger bara B, i fem toner**, och tycker till före Malin: `x-ja` efter björnen, bollen och ballongen (märkets *"b, b, björn!"* och Malins *"Hur låter B i björn?"* / *"Och i boll?"* går bort), `x-undrar` + `x-nej` efter *"En ko!"*, `x-nej` efter den udda i muren, `x-ja` i slutet och `x-halsar` samtidigt som Malins *"Hej då! Vi ses!"*.
- **B:s ansikte är större:** `HUVUD` [-15, -150, 54, 68] (var [-15, -160, 30, 42]), rosa kinder, större mun.
- **Snabbare teckningar:** björnen `tempo` 0,4 (konturen 2,6 s), kon 0,42, ballongen 0,5. Gissningspausen 4 → 3,3 s, efter *"Hopp, hopp, hopp!"* 1,0 → 0,6 s.
- **Lugnare gömlek:** vändningen 0,9 s, varje byte 1,6 s med 0,7 s vila, båda klossarna snurrar ett varv medan de byter, pausen 2,8 s (`VANDSEK`, `BYTSEK`). `krock.mjs`: inga krockar.
- **Musiken** i introt och berättelsen 0,5 → 0,38.
- **Röster (inspelade 2026-11-25):** `produktion/ljud-original/roster/abc-b-intro-2026-11-25/`. B:s toner är **Olivia** (*Bright, Youthful and Engaging*, Eleven v3, svenska; samma röst som E), klippta efter tonhöjden: `x-glad` olivia-1 0,00–0,50 (fallande), `x-halsar` 1,48–2,56 (hög–fallande), `x-ja` 3,25–3,70 + 4,42–4,90 med 0,12 s emellan, `x-nej` 5,82–6,17 + 6,70–7,13 (lågt, fallande), `x-undrar` ur olivia-2 6,53–7,00 (stiger; olivia-1 saknade frågan). *"Ska vi leka, B?"* är Malin, `malin-1.mp3` (malin-2 sa "bi"). `n-ja-vad-kul` och `n-vad-ritar-nu` är E:s klipp. Platshållarna ligger kvar i `platshallare/`. Ingen har lyssnat på tonerna; whisper hör intot rätt (*"Hej B."*, *"Ska vi leka B?"*, *"Ja, vad kul!"*).

## Öppet

- Bollen och ballongen är båda röda. Plattorna har olika färg, men en blå boll skulle skilja dem bättre (det finns ingen `boll-bla` i dag).
- Ingen har lyssnat på B:s toner i blandningen (se E:s riktning ovan).
- Ballongen svävar bara upp till ca y 20 (överkanten); den kan få flyga högre, ut ur bild, om Sanna vill.
- `delEl` i scenen tar nu också delar med hela filnamnet (kons `ko-ben1`–`4`); förlagan klarar bara `…-body`. Kan föras in i E om fler bokstäver använder Gissa teckningens djur.

**Kritan svarar utan ord (Sanna 2026-11-26):** när Malin frågar eller säger något till kritan svarar den med kroppen och ett kort krit-ljud (`kSvar(t, typ)`, `KSVAR`): ett litet hopp på *"Kritan! Kan du rita …?"*, två nickar på *"Kan du det, kritan?"* och på bönen i del 6, och på *"Busiga kritan!"* tittar den in en kort stund (`KVISA` med [från, till]) och vickar blygt (A fnissar i stället, `KFNISS`).
