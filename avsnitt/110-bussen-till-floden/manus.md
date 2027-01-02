# Avsnitt 110 – Bussen till floden

Femte avsnittet i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)): nallen åker buss längs floden och tittar ut genom fönstret. Fyra djur vid stoppen, tre saker i fikapausen, ingen sång.

Sanna valde floden 2026-12-23 (*"Floden"*) ur [planen för nästa resor](../../format/kritans-resa-plan.md). Berättelsen och raderna är Claudes förslag.


**28/12, fikapausens teckningar (Sanna: "Ja, rita om dem"):** Leran har fått stenar, en grästuva och bubblor, i bilden och i kritans teckning (`nalle-flow/fika/data/`, `stopp/media/`). Renderat 28/12 med Malins röst, teckningen och bilden stämmer överens.

## LÄGE 2026-12-29, Sannas tio noter

Allt som Sanna skrev på feedbacksidan 29/12 är inbyggt: träden står på sand i vägen in, strutsens knän har ingen skarv, den har ett nytt läte och springer bredvid bussen (står därför vänd åt höger), närbilderna där nallen skakar och kliar sig är borta, nallen säger wow åt noshörningen och gäspar efter krokodilen, en motorbåt åker förbi i fikapausen och kritan ritar en motorbåt i stället för ön. Bilderna byggs av `lager/klipp-2912.py`, ljuden av `ljud-2912.py`. Raderna 14, 23, 37, 38 och 56 är nya, 08 är borttagen.

Förhandsvisningen är 4:59, −14,3 LUFS, QA utan anmärkningar, och ligger under Att granska. Ingen människa har lyssnat än.

## LÄGE 2026-12-29, natten

**Förhandsvisning med Malins röst, 5.02, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-110-forhandsvisning.mp4`, halv storlek). Pilen dyker inte upp längre: den står på samma plats bakom bussen, i fönstret när kameran glider in och när bussen börjar rulla. Bara vägen in är ändrad. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-23 (*"Approve script"*) | den här filen, `rost-1.txt` … `rost-5.txt` |
| 1b · Rättat efter reglerna 23/12 | 2026-12-24, väntar på Sannas ok i slutkollen: mjölken direkt efter fikafrågan (28b, 39 borttagen), `nalle-glad-1` i stället för `nalle-ja-3` vid 28, lila rullgardin i stället för gul, två nya faktarader (06b, 12b) | den här filen |
| 2 · Lager och djur | krokodilen ✅ godkänd av Sanna 23/12, lagren klara 24/12 (Flow, 0 krediter), väntar på Sannas ok i slutkollen | [`krokodil-prov.jpg`](krokodil-prov.jpg), [`lager-prov.jpg`](lager-prov.jpg), [`bildlista.md`](bildlista.md) |
| 3 · Flow-klippet | ✅ klart, Sannas klipp 24/12 (nallen kliar sig på magen), inlagt i stopp 2 med rad 14 | [`bildlista.md`](bildlista.md) |
| 4 · Röst | ✅ inspelad 28/12 kl. 16.48 genom kön: Malin, v4, 64 repliker, fem tagningar (en per del), inga omtagningar. Delad till `assets/ljud/roster/bussen-till-floden/`, kontrollerad med whisper och mätning (inga klippta början eller slut, *vass* har kort a och långt s). Raderna skiljde 9 LU i styrka och jämnas ut i `ljud/bygg-flod.py` (`jamn`). *"Mm!"* hamnade först i slutet av 28, snittet är flyttat till 28b. Inte lyssnad på av någon än. 06b och 12b är med men inte godkända av Sanna: de går att klippa bort | `rost-*.txt`, `produktion/ljud-original/roster/bussen-till-floden/`, `langder.py` |
| 5 · Ljud | klart 24/12 (melodin sänks 9 dB medan bubblan vilar), inte lyssnat på av någon än | listan under **Ljud** |
| 6 · Stillbilder, sedan förhandsvisning | väntar på Sanna | **Version 5, 28/12: Malins röst**, `film/avsnitt-110-forhandsvisning.mp4`, 5:02. Alla delar omräknade efter hennes längder (`FIKA` 79,5 s) och omrenderade, med den nya leran i fikapausen, −14,3 LUFS, QA utan anmärkningar, uppladdad under Att granska. Den förra med datorröst: `film/aldre/avsnitt-110-forhandsvisning-v4-datorrost.mp4`. Tidigare: **Version 4 uppladdad 24/12 kl. 21:28** (alla sju delar omrenderade med de nya flodväxterna, QA utan anmärkningar, −14,6 LUFS; klipp: `film/110-v4-vagen-in-klipp.mp4`, `film/110-v4-noshorningen-klipp.mp4`). Datorröst (Alva) i stället för Malin. QA utan anmärkningar, −14,6 LUFS. Rättat efter huvudsessionens granskning: trädet bakom nallens huvud, noshörningen kommer först i hejdå-bilden, flodhästen i vattnet ([före och efter](fore-efter-granskning.jpg)). **Version 4, 24/12, efter Sannas två noter vid 4:11 och hennes ja till hela filmen** (*"Ja, hela filmen"*): i slutet är djuren 30 % mindre (strutsen når till bussens tak, de andra till fönstren). I hela filmen (vägen in, fönsterbilderna, fikan och slutet): mjuka skuggor på marken under djur, träd, buskar, vass och stenar, kvällsljus målat i träd- och buskbilderna (`lager/klipp.py`), träd, buskar och vass vajar i vinden, molnen driver för sig (himmel utan moln `floden-himmel.jpg` ur `lager/bakgrund.py` + `flod-moln.png`, sex olika moln över två bildbredder ur `lager/moln.py`, efter Sannas not 24/12 om att molnen speglades kring skarven: ingen del visar längre `floden.jpg` med inbakade moln) och ljusa vågstreck tänds och glider i floden. **Nya flodväxter** (Sanna 24/12: träd och buskar ska vara finare och mer flod, valde *"Flodträdet (A)"*): flodträdet med hängande krona och flodbusken med långa blad i stället för det runda trädet och den blanka busken, papyrus och näckrosor som dekor (`lager/ny/`, `bildlista.md` rad 3b). Vid noshörningen står två flodbuskar som en dunge (gömmer djuret, hornen sticker upp) och trädets fot står längre in under djuret, så att rumpan når den lutande stammen. Trädet står fritt till höger om nallens huvud när strutsens del börjar. Koden är gemensam: `liv_bak` och `liv_sak` i `stopp/src/floden.rs`, inkopplade med `Land::liv` (de andra resorna har `liv: None` och är oförändrade) |

## Kort

| | |
|---|---|
| **Titel** | Bussen till floden (avsnitt 110) |
| **YouTube-titel (förslag)** | *Bussen till floden \| Struts, noshörning, krokodil och flodhäst \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | flodhästen stor med en bubbla, nallen i bussfönstret, slät bakgrund, *floden* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på vägen längs floden) och bussen (fönsterbilden, även fikapausen) |
| **Djuren (4)** | strutsen, noshörningen, krokodilen, flodhästen |
| **Fikapausens saker (3)** | leran (hur det känns), vassen (vad som växer), motorbåten (vad som åker på floden) |
| **Stora ögonblicket** | flodhästens bubbla blir jättestor, svävar till rutan och spricker |
| **Kärna** | Vid floden är inte allt vad det ser ut att vara: stocken blinkar och bubblan bara växer |
| **Barnet övar på** | fyra djur, tre nya ord (lera, vass, motorbåt) |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan savannens melodi A, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Längd** | ca 4:30–4:45, uppskattad från 104, 106 och 108. Räknas ur rösten när den är inspelad |

**Var:** en flod i södra Afrika, med Zambezi som förebild. Namnet sägs aldrig, Malin säger *floden*.

**Det som skiljer den från savannen:** brungrönt vatten i hela bilden, hög vass och kvällsgul himmel, inga akacior.

## Avsteg från `format/regler.md`

Samma som i 104, 106 och 108: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort.

## Raderna

⚓ = samma i varje avsnitt. Numren följer filmens ordning. Nallens ljud är valda ur [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md).

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen, **ett knippe hög vass** poppar på ta-da:t med brickan *floden*. Kritövergången i varmt gulgrönt. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: den breda, lugna floden, vass och buskar. Bussen rullar in och stannar, tut | – | bussen, `leksakstut-2` |
| landskapet syns helt | 01 *Titta! Bussen har kommit till floden.* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` |
| kameran har glidit in genom fönstret | 03 *Vem bor vid floden?* | |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

### Stopp 1, strutsen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **ett litet rosa huvud sticker upp över den höga vassen.** Bussen bromsar | – | |
| klipp: detalj på huvudet, som blinkar | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: strutsen kliver fram ur vassen och står still | – | `prassel-gras` |
| strutsen poppar | 06 *En struts!* | `pop`, strutsen |
| klipp: närbild på de långa benen, som trampar på stället. Klipp tillbaka till helbild | 06b *Strutsen har långa ben. Den springer fort!* | |
| **strutsen skakar på kroppen**, tofsen vippar och två fjädrar dalar | 0,6 s in: 07 *Strutsen skakar på fjädrarna.* | fjäderprassel |
| strutsen nickar | 09 *Hej då, strutsen!* | `nalle-hejda` |
| tut. **Strutsen springer bredvid bussen** och sedan ifrån den, ut till höger | 10 *Vi åker vidare!* | `leksakstut-2`, `struts-steg` |

### Stopp 2, noshörningen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **ett runt horn sticker upp bakom en buske.** Bussen bromsar | – | |
| klipp: detalj på hornet, som vickar | 11 *Hm … ett horn! Vem är det där?* | |
| gisspaus 3 s: noshörningen kliver fram, med trädet strax bakom sig, och står still | – | tunga, mjuka steg |
| noshörningen poppar | 12 *En noshörning!* | `pop`, noshörningen |
| klipp: närbild på de två hornen, som vickar. Klipp tillbaka till helbild | 12b *Den har två horn, ett stort och ett litet.* | |
| **noshörningen backar ett litet steg och kliar rumpan mot trädet**, fram och tillbaka. Kronan vajar och tre löv dalar | 0,6 s in: 13 *Noshörningen kliar sig mot trädet.* | mjukt skrap, `prassel-lov` |
| nallen blir häpen i helbilden, sedan Malin | 14 *Ja, den är jättestor! Ett av de största djuren på land.* | `nalle-wow-1` |
| ett löv landar på noshörningens nos, den nickar och lövet trillar av | 15 *Hej då, noshörningen!* | `nalle-hejda` |
| tut, landskapet glider | 16 *Bussen rullar igen!* | `leksakstut-2` |

### Stopp 3, krokodilen, `rost-4`

En liten ö och en lerpöl glider förbi före stoppet utan att Malin säger vad de är.

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **något långt och brungrönt flyter i vattnet**, helt stilla. Bussen bromsar | 17 *Titta, en stock i vattnet.* | |
| klipp: detalj. **Ett öga öppnas och blinkar.** Paus 0,6 s | 18 *Oj! Stocken blinkar!* | `glimt`, `nalle-oj` |
| | 19 *Vem är det där?* | |
| gisspaus 3 s: huvudet lyfts lite ur vattnet, står still | – | `blubb-3` |
| krokodilen poppar | 20 *En krokodil!* | `pop`, mjukt brum |
| **krokodilen går lugnt upp på stranden och lägger sig** | när magen landat: 21 *Krokodilen lägger sig i solen.* | `plask` (litet) |
| ögat sluts, svansspetsen lägger sig till ro | 22 *Nu blundar krokodilen.* | |
| klipp: närbild på nallen, som gäspar | 23 *Blev du också trött, nallen?* | `nalle-gasp-3` |
| klipp: helbild. Krokodilen öppnar ett öga och blinkar | 24 *Hej då, krokodilen!* | `nalle-hejda` |
| tut, landskapet glider | 25 *Då åker vi lite till!* | `leksakstut-2` |

Krokodilen har alltid stängd mun och inga tänder. Den är sömnig, aldrig smygande.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, **en orange motorbåt åker förbi på floden** (nämns inte), nallen vänder sig mot oss | 26 *Nu tar bussen en paus.* | bussen tystnar, `bat-forbi-1` svagt |
| | 27 *Vill du fika och lära dig mer om floden, nallen?* | |
| nallen blir glad och svarar | 28 *Ja, vad kul!* | `nalle-glad-1` |
| nallen dricker ur den gula muggen | – (ingen replik om mjölken, Sanna 30/12; rad 28b finns inspelad men sägs inte sedan 2/1) | `slurp-5` |
| **korallröd rullgardin**, kritan ritar lerpölen | 29 *Kritan ritar …* | `prassel-tyg`, `krita-ritar` |
| kritan väntar, gisspaus 3 s | 30 *Hm … vad blir det?* | |
| leran fylls i | 31 *Lera!* | `pling`, `pop` |
| leran dallrar mjukt och ett fotspår trycks ner. Nallen fnissar | 32 *Leran är mjuk och kladdig.* | `lera`, `nalle-fniss` |
| mjukt färgbyte: **ljusblå rullgardin**, kritan ritar vassen, gisspaus 3 s | 33 *Vad blir det nu?* | `krita-ritar` |
| vassen fylls i | 34 *Vass!* | `pling`, `pop` |
| vatten stiger runt stråna och vassen vajar. Nallen tittar upp mot topparna | 35 *Vassen växer i vattnet.* | `prassel-gras` |
| mjukt färgbyte: **lila rullgardin** (inte gul, då syns inte den gula konturen), kritan ritar motorbåten, gisspaus 3 s | 36 *Och vad blir det nu?* | `krita-ritar` |
| båten fylls i | 37 *En motorbåt!* | `pling`, `pop` |
| vattnet stiger, båten guppar och kör, motorn puttrar små puffar | 38 *Motorn låter putt, putt, putt!* | `bat-motor-1` |
| | 40 *Tack, kritan!* | |
| rullgardinen upp, bussen kör | 41 *Nu åker vi!* | `leksakstut-2` |

Flodhästen och bubblor nämns eller syns inte i pausen, de är hemliga till stopp 4.

### Stopp 4, flodhästen, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **två små öron sticker upp ur vattnet** och vickar. Bussen bromsar | – | |
| klipp: detalj på öronen | 42 *Oj, två små öron! Vem är det där?* | |
| gisspaus 3 s: det stora huvudet och ryggen stiger lugnt upp, står still | – | `blubb-3` |
| flodhästen poppar | 43 *En flodhäst!* | `pop`, `gissa-flodhast-1` |
| **flodhästen sänker nosen i vattnet, tre små bubblor stiger** | 0,6 s in: 44 *Flodhästen blåser bubblor.* | `blubb-4` |
| **en bubbla växer och växer på nosen**, släpper och svävar sakta mot bussen. Nallen följer den med blicken | när den är som störst: 45 *Oj, vilken stor bubbla!* | svagt, stigande svisch |
| klipp: närbild. Bubblan lägger sig mjukt **mot utsidan av rutan**, framför nallens nos. Allt står still i 1,5 s | – | tyst, melodin sänks |
| *plopp!* Bubblan blir en ring av små krit-gnistor. Nallen hoppar till, stora ögon. Paus 1 s | – | `plopp-1`, `nalle-oj` |
| nallen skrattar | 46 *Nu skrattar nallen!* | `nalle-fniss` |
| klipp: helbild. Flodhästen nickar och en liten bubbla till stiger | 47 *Hej då, flodhästen!* | `nalle-hejda` |
| tut, landskapet glider | 48 *Snart är vi framme!* | `leksakstut-2` |

Bubblan går aldrig in genom rutan, och rutan blir inte blöt (det är savannens ögonblick).

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

| Bild | Malin | Ljud |
|---|---|---|
| bussen åker | 49 *Oj, vad mycket vi har sett!* | |
| strutsen vid vassen | 50 *Strutsen.* | strutsen, kort |
| noshörningen vid trädet | 51 *Noshörningen.* | noshörningen, kort |
| krokodilen på stranden | 52 *Krokodilen.* | mjukt brum |
| flodhästen i vattnet | 53 *Flodhästen.* | `blubb-4` |
| lerpölen vid vägen | 54 *Leran.* | `glimt` |
| vassen i vattenkanten | 55 *Vassen.* | `glimt` |
| motorbåten ute på floden | 56 *Och motorbåten.* | `bat-motor-1` |

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| samma tagning: bussen stannar vid **det höga vassknippet**, samma som i introt och som kritan ritade | 57 *Nu är bussen framme, vid den höga vassen!* | `pschhh` |
| bussen tutar tillbaka | 58 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 59 *Åh, vilken fin resa!* | `nalle-nojd` |
| | 60 *Då säger vi hej då.* | |
| klipp: helbild. Strutsen och noshörningen står vid vassen, krokodilen ligger på stranden och flodhästen tittar upp ur vattnet. Alla svarar | 61 *Hej då, floden!* | |
| klipp: närbild på nallen, som vinkar | 62 *Och hej då, nallen! Vi ses!* | `nalle-hejda` |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f` |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. Hela blocket i en tagning, dela vid pauserna. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Lyssna särskilt på *vass* (får inte låta som *vas*). Rad 14, 23, 37, 38 och 56 är från en sjätte tagning 29/12 (`tagning-6-2912.mp3`).

## Ljud

- **Finns:** `blubb-3` och `-4` (CC0, använd inte `-1` och `-2`), `plopp-1`, `plask`, `lera`, `prassel-gras`, `prassel-lov`, `gissa-flodhast-1` och alla nalleljud.
- **Nya 29/12** (ElevenLabs Sound Effects, byggda med `ljud-2912.py`): `struts-hoo` (ersätter `struts-bo`), `struts-steg`, `bat-motor` och `bat-forbi`.
- **Nya 24/12** (CC0, Freesound, byggda med `djurljud.py`, källorna i `assets/ljud/effekter/README.md`): `struts-bo` (en sänkt duva och en riktig emu, ingen mjuk strutsinspelning fanns), `noshorning-puff`, `krokodil-brum` (ett sänkt kattspinn), `fjader-prassel` och `skrap-bark`.

## Öppet

1. **Leran** behålls: teckningen går att läsa i stillbilderna 24/12. Säger Sanna annat byts den mot en näckros: *"En näckros! Näckrosen flyter på vattnet."*
2. **Shorten:** stopp 4, den stora bubblan (förslag).

## När Malins röst kommer

1. **Rösten:** hela tagningar till `assets/ljud/roster/bussen-till-floden/`, en fil per rad med samma namn som i `skissrost/`. Kör `python3 avsnitt/110-bussen-till-floden/langder.py`, som mäter filerna och skriver `stopp/src/flod_rader.rs`. Bygg om `kresa-stopp` och `kresa-fika`, sätt `FIKA` i `stopp/src/flod.rs` till det fikabinären skriver ut.
2. Från `produktion/kritans-resa/nalle-flow/`, genom `verktyg/rendera-plats.sh`: `rendera-flod.sh`, `rendera-nalle-flod.sh <delarna>`, `bygg-gard.py` med `AVSNITT=floden`, `satt-ihop-flod.sh`.
