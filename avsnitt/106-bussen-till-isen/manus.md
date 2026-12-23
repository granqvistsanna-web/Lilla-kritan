# Avsnitt 106 – Bussen till Nordpolen

Andra avsnittet i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), byggt som [104 Bussen till savannen](../104-bussen-till-savannen/manus.md): nallen åker buss över isen och tittar ut genom fönstret. Fyra djur vid stoppen, tre saker i fikapausen, ingen sång.

Sanna valde isen 2026-12-22. Berättelsen och raderna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-22 (*"Godkänt"*), med den vita räven och isberget | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Rekvisita | djuren byggda 2026-12-22: sälen, vita räven, valen och isbjörnen godkända med riggtest. Effekterna (snöfall, imma, stråle, snöras) finns i `produktion/kritans-resa/stopp/src/is.rs`. Introt med isberget är renderat och väntar på Sanna. Bakgrunden är vald: A2 (Sanna 22/12). Övriga lager är gjorda och provade i `stopp-prov.jpg`, väntar på Sanna. Kvar: fikapausens konturer och nallens nya härmningar | [`bildlista.md`](bildlista.md) |
| 3 · Röst | **01, 03, 17b och 55 är inspelade om 2026-12-23** (`tagning-6-nordpolen.mp3`) och ligger i filmen, ✅ godkända av Sanna 2026-12-23 (*"Approve both"*): de säger *Nordpolen* i stället för *isen*, som namnmärket i introt. Filnamnen är kvar. Resten inspelad 2026-12-22 (Eleven v4, Malin, stability 0,5, fem tagningar), delad i 61 filer i `assets/ljud/roster/bussen-till-isen/`, toppen −3 dBFS. Whisper: alla rader stämmer. 11 och 12 delades om för hand (*"där"* låg i början av 12). ✅ godkänd av Sanna 2026-12-22 (*"Approve and commit"*) | `produktion/ljud-original/roster/bussen-till-isen/tagning-1.mp3` … `-5.mp3`, [`ljud/provlyssna-106-rost.m4a`](ljud/provlyssna-106-rost.m4a) (alla rader i ordning, 0,7 s emellan) |
| 4 · Ljud | föreslaget under *Ljud* i tabellerna | – |
| 5 · Stillbilder ur scenen | stopp 1–3 (sälen, räven, valen) byggda som klipp, ✅ godkända av Sanna 2026-12-22 (*"Approve all three"*); sälens läte (`sal`, CC0) är också godkänt, valens läte (`val`, CC0) likaså. Stopp 4 (isbjörnen) byggt som klipp samma dag, ✅ godkänt av Sanna 2026-12-22 (*"Approve stop 4"*) Nallens gung vid sälen är sedan 2026-12-23 ett eget Flow-klipp (`gungar`), ✅ godkänt av Sanna 2026-12-23 (*"Approve sway"*); hela filmen är inte hopsatt med det än, den väntar på hoppet vid räven. | `produktion/kritans-resa/stopp/src/`, `nalle-flow/film/stopp-is-1.mp4` … `-4.mp4`, `nalle-flow/isbjornen-stillbilder/` |
| 6 · Förhandsvisning | hela avsnittet hopsatt 2026-12-23 (4:43 med prenumerera-kortet). Landskapet fortsätter mellan stoppen och genom fikapausen. Slutet ✅ godkänt av Sanna 2026-12-23 (*"Approve the ending"*). Melodin är savannens, samma i alla resor (Sanna 2026-12-23: *"så att kritans resa alltid har samma"*, *"Savannens"*), `assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a`; ersätter isens melodi A. Nallens röst A (Sanna 2026-12-23: *"a a bit rounder but fix ja to sound more pitch as hej hej"*). Gul kritkontur på orden och resans eget prenumerera-kort. ✅ filmen från 14:49 godkänd av Sanna 2026-12-23 (*"approve"*), med konturen, nallens röst och kortet | `film/avsnitt-106-forhandsvisning.mp4`, `nalle-flow/satt-ihop-is.sh` |
| 6b · Sannas feedback | nio punkter 2026-12-23: 04 varmare, 08 ny (sälen), fakta om blåshålet, lägre rävsvans, blåshål på ryggen, finare vattendroppar, isbjörnen ur snön, mindre räv i återblicken. ✅ godkända 2026-12-23 | `rost-6-feedback.txt`, `tagning-7-feedback.mp3`, `film/avsnitt-106-forhandsvisning.mp4` |
| 6c · Efter godkännandet | 2026-12-23, väntar på Sanna: avfärdsreplikerna varierade (*"nu åker vi! is a bit repetative, maybe it could be phrased with some variation"*), valen fri från nallen (*"the whale is a bit hidden by nalle"*), kritan helt i bild i gisspauserna vid isberget och isflaket (QA), snöhögen bakom isbjörnens huvud flyttad. Filnamnen `…-nu-aker-vi-2`, `-3`, `-5`, `-6` är kvar, fast de säger något annat | `rost-7-vidare.txt`, `tagning-8-vidare.mp3` |
| 6d · Sannas fem noter | 2026-12-23 kväll, väntar på Sanna: närbilden på nallen vid sälen borttagen, fakta om räven (12b), nallens *ja* bytt mot `nalle-glad-1` (*"this ja sound effect sound very odd"*), mjölken direkt efter fikafrågan, räven mindre i återblicken (0,178 → 0,145) | `rost-8-raven-mjolk.txt`, `tagning-9-raven-mjolk.mp3` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Nordpolen (avsnitt 106; hette *Bussen till isen* till 2026-12-23, mappen och filnamnen är kvar) |
| **YouTube-titel (förslag)** | *Bussen till Nordpolen \| Säl, räv, val och isbjörn \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | klar, vald av Sanna 2026-12-22: `thumbnail/elevenlabs/miniatyr-strimma.png` (isbjörnen stor, nallen i bussfönstret, "Resa till" med *Nordpolen* i märket sedan 2026-12-23, 5 min i cirkeln för 4:35; ✅ godkänd av Sanna 2026-12-23) |
| **Resenären** | nallen ur Flow (2D, ansiktet i kod), `produktion/kritans-resa/nalle-flow/` |
| **Platser (2)** | utsidan (bussen på isen) och bussen (fönsterbilden, även fikapausen) |
| **Djuren (4)** | sälen, den vita räven, valen, isbjörnen: klistermärken i profil |
| **Fikapausens saker (3)** | snöflingan (hur det känns), isberget (hur det ser ut, för på isen växer inget), isflaket (var djuren är) |
| **Stora ögonblicket** | isbjörnen och nallen sätter nosen mot rutan från varsitt håll |
| **Kärna** | Nallen ser fyra djur på isen och gör som de. Det sista djuret är en björn, precis som nallen |
| **Barnet övar på** | orden (fyra djur, tre saker, *nos*), att gissa, att härma (gunga, hoppa, blåsa, nos mot nos) |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | jingeln `resa-jingel-f` i introt och slutet. Savannens melodi B under filmen, samma i alla resor |
| **Längd** | ca 4:30, uppskattad från 104 (4:28, nästan lika många repliker). Räknas ur rösten när den är inspelad |

**Platsen är havsisen i Arktis,** och allt ska höra hemma där: säl, vit räv (fjällräven går ut på isen), val och isbjörn. Inga pingviner, de bor på andra sidan jorden. Renen och blomman i första utkastet hör till tundran och byttes ut (Sanna 2026-12-22: *"these animals might not all belong at north pole"*).

## Avsteg från `format/regler.md`

Samma som i 104: ingen sång, fler än 6 utsnitt (men samma få upprepas), fler än 2 nya saker (djuren är klistermärken) och introt utan titelkort.

## Raderna

Tiderna är ungefärliga, efter 104:s färdiga film. ⚓ = samma i varje avsnitt.

### Intro ⚓ (0:00–0:10)

Planeten, bussen landar, kritan ritar vägen, **isberget** poppar på ta-da:t. Kritövergången i isblått. Ingen röst.

### Vägen in ⚓ (0:10–0:25), `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| **utsidan, helbild:** is, snökullar och öppet vatten. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut`, `vinterljud-2` |
| landskapet syns helt | 01 *Titta! Bussen har kommit till Nordpolen.* | |
| kameran går in mot fönstret, nallen ler och vinkar tillbaka | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-1` |
| kameran glider in genom fönstret, nallen vänder sig mot rutan | 03 *Vem bor på Nordpolen?* | |
| bussen startar | 04 *Nu åker vi!* | `leksakstut` |

### Stopp 1, sälen (0:25–0:54), `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: landskapet glider. **Ett runt huvud i profil med ett öga syns i ett hål i isen.** Bussen bromsar | – | `blubb` |
| klipp: detalj på huvudet, ögat blinkar | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: sälen kommer upp på isen, syns hel och ligger still | – | `plask` (litet) |
| sälen poppar | 06 *En säl!* | `pop`, `glimt`, `sal-1` |
| **sälen glider på magen** en bit över isen och stannar | 0,6 s in: 07 *Sälen glider på magen.* | `is-glid` |
| sälen tittar upp och viftar med fenan bredvid hålet | 08 *Åh, vad söt sälen är! Den kan vara både i vattnet och på land.* | |
| klipp: helbild. Sälen nickar | 09 *Hej då, sälen!* | `brum-gullig-8` |
| tut, landskapet glider | 10 *Vi åker vidare!* | `leksakstut` |

### Stopp 2, den vita räven (0:54–1:24), `rost-2`

Byggt som klipp, `nalle-flow/film/stopp-is-2.mp4`, godkänt av Sanna 2026-12-22 (*"Approve all three"*).

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **en yvig svans sticker upp bakom en snödriva.** Bussen bromsar | – | `knarr-sno` |
| klipp: detalj på svansen, som viftar | 11 *Hm … vem är det där?* | |
| gisspaus 3 s: räven kliver fram, syns hel och står still | – | `knarr-sno` |
| räven poppar | 12 *En vit räv!* | `pop`, `rav-gullig` |
| klipp: närbild på räven, svansen viftar och räven ruskar på pälsen. Klipp tillbaka till helbild | 12b *Räven fryser inte. Den har tjock, varm päls!* | |
| **räven hoppar högt och dyker med nosen före ner i drivan**, svansen sticker upp, sedan tittar huvudet fram med snö på nosen | 0,6 s in: 13 *Oj! Räven dyker ner i snön.* | `sno-dyk` |
| klipp: närbild på nallen, som gör ett litet hopp och fnissar | 14 *Nallen hoppar till!* | `nalle-hopp`, `nalle-fniss` |
| klipp: helbild. Räven nickar | 15 *Hej då, räven!* | `brum-gullig-8` |
| tut, landskapet glider | 16 *Bussen rullar igen!* | `leksakstut` |

### Stopp 3, valen (1:24–1:55), `rost-4`

**Valen ska vara enorm** (Sanna 2026-12-22: *"whale should be massive"*): den fyller nästan hela rutan till höger om nallen, mycket större än de andra djuren. Storleken är vald: B i [`val-prov.jpg`](val-prov.jpg), till höger, där stjärten går utanför rutan (Sanna 2026-12-22: *"Whale B"*). Stoppet är byggt som klipp, `nalle-flow/film/stopp-is-3.mp4`, godkänt av Sanna 2026-12-22 (*"Approve all three"*); nallen har mjuka ögonbryn, men bara när känslan är stark (Sanna 2026-12-22: *"soften eyebrows and only show on heightened emotions"*, `ogonbryn-prov.jpg`).

| Bild | Malin | Ljud |
|---|---|---|
| helbild: havet öppnar sig, ett isflak glider förbi (Malin säger inte vad det är, kritan ritar det i fikapausen) | 28 *Titta! Där är havet!* | |
| **vatten sprutar upp bakom isen.** Bussen bromsar | – | `slang-spruta` (mjukt) |
| klipp: detalj på strålen, som sjunker undan och kommer en gång till | 29 *Oj, vatten! Vem är det där?* | |
| gisspaus 3 s: valen kommer upp ur vattnet, huvudet och ryggen syns, ligger still | – | `plask-stor` (lågt) |
| valen poppar | 30 *En val!* | `pop`, `val-1` |
| **valen blåser** en hög stråle, dropparna faller i havet och inte på rutan | 0,6 s in: 31 *Oj, vad valen blåser! Valen andas genom ett litet hål, högst upp.* Blåshålet syns på ryggen, och en stråle till kommer på *hål* | `pschhh`, `droppar` |
| klipp: närbild på nallen, som blåser. **En rund imfläck växer på rutan** | 32 *Nu blåser nallen på rutan!* | `puff` |
| klipp: helbild. Valen dyker, stjärtfenan syns sist | 33 *Hej då, valen!* | `plask` |
| tut, landskapet glider, imman försvinner | 34 *Då åker vi lite till!* | `leksakstut` |

### Fikapausen ⚓ (1:55–3:07), `rost-3-fika`

Efter stopp 3 och med varm mjölk, som i 104 (Sanna 2026-12-22).

Byggt som klipp 2026-12-23, `produktion/kritans-resa/nalle-flow/film/fika-is.mp4` (73,9 s), godkänt av Sanna 2026-12-23 (*"Approve it"*). Stillbilderna godkända 2026-12-23. Kod: `nalle-flow/fika/src/isen.rs` (`PLATS=isen`), nallen `lagg-pa.py fika-is`, ljudet `ljud/bygg-is.py fika`. Börjar i valens sista ruta (havet syns) och slutar i isbjörnens första.

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 17a *Nu tar bussen en paus.* | bussen tystnar |
| | 17b *Vill du fika och lära dig mer om Nordpolen, nallen?* | |
| nallen blir glad | 17c *Ja, vad kul!* | `nalle-glad-1` (−10,1 dB) |
| nallen dricker ur den gula muggen, ånga | 26b *Mm! Nallen dricker varm mjölk.* | `slurp-5` |
| **blå rullgardin** rullas ner, kritan ritar snöflingan | 17 *Kritan ritar …* | `prassel-tyg`, `krita-ritar` |
| kritan väntar, gisspaus 3 s | 18 *Hm … vad blir det?* | |
| snöflingan fylls i | 19 *En snöflinga!* | `pling`, `pop` |
| flingan dalar ner mot nallen, som huttrar till | 20 *Snön är kall.* | `huttra` |
| rakt byte: **orange rullgardin**, kritan ritar isberget, gisspaus 3 s | 21 *Vad blir det nu?* | `krita-ritar` |
| isberget fylls i | 22 *Ett isberg!* | `pling`, `pop` |
| isberget växer lite uppåt och nallen tittar upp mot toppen | 23 *Isberget är jättestort.* | `glimt` |
| rakt byte: **korallröd rullgardin**, kritan ritar isflaket, gisspaus 3 s | 24 *Och vad blir det nu?* | `krita-ritar` |
| isflaket fylls i och guppar | 25 *Ett isflak!* | `pling`, `pop`, `blubb` |
| den lilla sälen hoppar upp, lägger sig och blundar | 26 *Här vilar sälen.* | `plask` (litet) |
| | 27a *Tack, kritan!* | |
| rullgardinen upp, bussen kör | 27 *Nu åker vi!* | `leksakstut` |

### Stopp 4, isbjörnen, det stora ögonblicket (3:07–3:42), `rost-4`

Byggt som klipp 2026-12-22, `nalle-flow/film/stopp-is-4.mp4` (35,2 s), godkänt av Sanna 2026-12-22 (*"Approve stop 4"*). Nosen och ögat syns genom en glugg i drivan. Vid rutan är isbjörnen 560 fönster-px hög och hela syns i rutan. Isbjörnens brum är `isbjorn-brum-1` (nallens brum 2, tre halvtoner lägre). `vinterljud-2` är inte med: inga vindar eller platsljud (Sanna i 104), och stopp 1–3 har inget heller.

| Bild | Malin | Ljud |
|---|---|---|
| helbild: stora snöflingor faller lugnt. Bussen bromsar vid en stor snödriva | 35 *Titta! Nu snöar det.* | `vinterljud-2` |
| klipp: detalj på drivan. **En svart nos och ett öga som blinkar syns i det vita** | 36 *En nos! Vem är det där?* | |
| gisspaus 4,5 s: drivan darrar, gluggen växer runt ansiktet, drivan sjunker ihop, isbjörnen skakar av sig snön, kliver fram och står still | – | `sno-duns` |
| isbjörnen poppar | 37 *En isbjörn!* | `pop`, `glimt` |
| nallen tittar på isbjörnen, isbjörnen på nallen. Paus 1 s | 38 *En björn, precis som nallen!* | `nalle-undrar` |
| **isbjörnen går lugnt fram och sätter nosen på rutan** | 0,6 s in: 39 *Isbjörnen sätter nosen på rutan.* | `knarr-sno`, `duns` (lågt) |
| klipp: närbild. Nallen lutar sig fram och sätter sin nos på samma ställe. Båda blundar till. **Paus 1,5 s** | 40 *Och nallen också! Nos mot nos!* | `nalle-nojd`, isbjörnens brum (nytt) |
| klipp: helbild. Isbjörnen backar ett steg och nickar. Ett litet nosavtryck av imma är kvar på rutan | 41 *Hej då, isbjörnen!* | `brum-gullig-8` |
| tut, landskapet glider | 42 *Snart är vi framme!* | `leksakstut` |

### Återblick ⚓ (3:42–4:01), `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

| Bild | Malin | Ljud |
|---|---|---|
| bussen åker | 43 *Oj, vad mycket vi har sett!* | |
| sälen på isen | 44 *Sälen.* | `sal-2` |
| räven vid drivan | 45 *Räven.* | `rav-gullig`, kort |
| valen i vattnet | 46 *Valen.* | `val-2` |
| isbjörnen vid drivan | 47 *Isbjörnen.* | brummet, kort |
| snöflingor faller | 48 *Snön.* | `glimt` |
| isberget långt bort, dit bussen är på väg | 49 *Isberget.* | `glimt` |
| isflaket guppar | 50 *Och isflaket.* | `blubb` |

### Framme och hej då ⚓ (4:01–4:30), `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| samma tagning: bussen stannar vid **det stora isberget**, samma som poppade på planeten i introt och som kritan ritade | 51 *Nu är bussen framme, vid det stora isberget!* | `pschhh` |
| bussen tutar tillbaka | 52 *Tack, bussen!* | `leksakstut` |
| klipp närmare: nallen i fönstret ler | 53 *Åh, vilken fin resa!* | `nalle-nojd` |
| | 54 *Då säger vi hej då.* | |
| klipp: helbild, de fyra djuren har samlats vid isberget (valen i vattnet) och svarar | 55 *Hej då, Nordpolen!* | |
| klipp: närbild på nallen, som vinkar (som i 104 och 108; godkänt av Sanna 2026-12-23) | 56 *Och hej då, nallen! Vi ses!* | `brum-gullig-8` |
| kritirisen runt nallens ansikte, prenumerera-kortet | – | `resa-jingel-f` |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5, som i 104. Hela blocket i en tagning och dela vid pauserna.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. *"Vill du fika …"* sägs till nallen. ✅
- Malin efter handlingen, och frågan kommer när delen står still. ✅
- Namnet högst fyra gånger per djur i stoppen och återblicken. Sälen får en femte i fikapausen (*"Här vilar sälen"*), med flit, eftersom den kommer tillbaka.
- Inget läskigt: isbjörnen är lugn och går sakta, valen sprutar inte på bussen, och ingen jagar någon. ✅
- Inget går genom något: nosarna ligger på varsin sida om glaset, dropparna faller i vattnet, sälen kommer upp genom hålet och inte genom isen. Kolla i täta bilder.

## Öppet

1. **Vitt på vitt:** räven får en svagt blågrå ton och isbjörnen en gräddvit, så att de syns mot snön och skiljer sig åt.
2. **Isbjörnen vid rutan** får inte bli för stor. Provad i stillbild 2026-12-22 (`nalle-flow/isbjornen-stillbilder/3.jpg`), klart: storleken godkänd med klippet (Sanna 2026-12-22: *"Approve stop 4"*).
3. **Shorten:** stopp 4, isbjörnen (förslag).
