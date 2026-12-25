# Avsnitt 108 – Bussen till bondgården

Fjärde avsnittet i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)): nallen åker buss till bondgården och tittar ut genom fönstret. Fyra djur vid stoppen, tre saker i fikapausen, ingen sång.

Sanna valde bondgården 2026-12-22 (*"The farm"*), som nästa resa efter isen. Samma dag valde hon i en annan session att börja med djungeln (*"Start with djungeln"*), som redan är [107](../107-bussen-till-djungeln/manus.md). **Bondgården görs först** (Sanna 2026-12-22: *"Farm first"*), numren behålls. Berättelsen och raderna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-22 (*"farm script approved"*), med lammet som åker med och djurens ansikten mot oss | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Rekvisita | bakgrunden, lagren, höstacken och ladan gjorda i ElevenLabs 2026-12-22 (Sanna: *"use elevenlabs to make images"*), väntar på Sannas ok | [`bildlista.md`](bildlista.md) |
| 3 · Röst | inspelad och delad, 72 repliker (tio fakta till 2026-12-24). Lyssna på *kon* i 06, 07 och 09: whisper hörde "korn" | `assets/ljud/roster/bussen-till-bondgarden/` |
| 4 · Ljud | mixen byggs ur scenernas tider. Melodin är savannens, samma i alla resor (Sanna 2026-12-23), inlagd 2026-12-24 | `nalle-flow/ljud/bygg-gard.py` |
| 5 · Stillbilder ur scenen | gjorda 2026-12-23, väntar på Sannas ok | [`stillbilder-prov.jpg`](stillbilder-prov.jpg) |
| 6 · Förhandsvisning | klar 2026-12-24, 5:14, med de tio nya faktaraderna och resans melodi, QA utan anmärkning, godkänd av Sanna 2026-12-25 (*"Ja, bygg mixen"*), YouTube 30 januari 2027 kl. 12:00. Byggs om med `nalle-flow/bygg-108.sh` | `film/avsnitt-108-forhandsvisning.mp4` |
| 6b · Sannas feedback | 2026-12-24, väntar på Sanna: *"add more facts to these sections"* vid 2:22 (moroten i fikapausen). Tio nya rader: fem i fikapausen (23b, 26b, 26c, 28b, 30b) och fem vid djuren (06b, 12b, 34b, 36b, 42b). Melodin är inlagd (saknades förut), och de omrenderade delarna har gul kritkontur i stället för gnistor | `rost-6-fakta.txt` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till bondgården (avsnitt 108) |
| **YouTube-titel (förslag)** | *Bussen till bondgården \| Ko, gris, höna och lamm \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | klar, vald av Sanna 2026-12-22: `thumbnail/elevenlabs/miniatyr-strimma.png` (kon stor, nallen i bussfönstret, "Resa till" med *bondgården* i märket). Kolla längden i cirkeln när filmen är klar |
| **Resenären** | nallen ur Flow, med ögonbryn |
| **Platser (2)** | utsidan (bussen på grusvägen) och bussen (fönsterbilden, även fikapausen) |
| **Djuren (4)** | kon, grisen, hönan (med en kyckling), lammet |
| **Fikapausens saker (3)** | höstacken (hur det känns), moroten (vad som växer), ladan (var djuren är) |
| **Stora ögonblicket** | lammet står mitt på vägen och får åka med, bredvid nallen (tutet som får svar är djungelns ögonblick, i 107) |
| **Kärna** | På bondgården känner barnet igen alla. Djuren låter innan de syns, så barnet kan svara före Malin |
| **Barnet övar på** | djuren och deras läten, tre nya ord (höstack, morot, lada), att härma (tugga, hoppa, nicka) |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet. Under filmen seriens fasta melodi, savannens (Sanna 2026-12-23): `assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a`, −13,9 dB |
| **Ordet markeras** | gul kritkontur runt djuret eller saken (Sanna 2026-12-23), samma kod som i 106 (`stopp/src/gulkrita.rs`), inga gnistor |
| **Längd** | 5:14 (4:28 före faktaraderna 2026-12-24) |

**Det som skiljer den från savannen och isen:** barnet kan redan djuren. Därför hörs **lätet först**, i gisspausen, och Malin svarar efter barnet. Allt är sommargrönt, med en röd lada, gula fält och en grusväg.

## Djuren

Alla fyra dockor finns (`ko-fyra`, `gris-fyra`, `hona-fyra`, `lamm-fyra`), och kycklingen (`kyckling-tre`). De har kroppen från sidan och **ansiktet mot oss**, medan djuren i 104 och 106 är i ren profil. De används som de är (godkänt med manuset 22/12). Sanna har godkänt kon och grisen i Kritans bok, barnen känner igen dem, och ansiktet mot oss passar när djuren ska svara.

## Avsteg från `format/regler.md`

Samma som i 104 och 106: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Stopp 4 börjar **utifrån**, för lammet står framför bussen och syns inte genom sidofönstret. Och lammet åker med, trots att resorna annars inte har någon påstigning: vi visar inte när det kliver på, vi klipper till lammet bredvid nallen.

## Raderna

⚓ = samma i varje avsnitt.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen, **den röda ladan** poppar på ta-da:t. Kritövergången i gräsgrönt. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: gröna kullar, gula fält, staket. Bussen rullar in och stannar, tut | – | bussen, `leksakstut` |
| landskapet syns helt | 01 *Titta! Bussen har kommit till bondgården.* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` |
| kameran glider in genom fönstret | 03 *Vem bor på bondgården?* | |
| bussen startar | 04 *Nu åker vi!* | `leksakstut` |

### Stopp 1, kon, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **en svans med tofs svänger bakom en buske.** Bussen bromsar | – | |
| klipp: detalj på svansen | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: *Mu!* hörs, sedan kliver kon fram och står still | – | `mu` |
| kon poppar | 06 *En ko!* | `pop`, `glimt` |
| klipp: närbild på kons huvud. Hornen vaggar, sedan vippar öronen. Klipp tillbaka till helbild | 06b *Den har två horn, och stora mjuka öron.* | |
| **kon böjer sig ner, tar en tuss gräs och tuggar** | 0,6 s in: 07 *Kon tuggar på gräset.* | tuggljud |
| klipp: närbild på nallen, munnen och kinderna tuggar i samma takt | 08 *Nallen tuggar också!* | `nalle-mums` |
| klipp: helbild. Kon nickar | 09 *Hej då, kon!* | `brum-gullig-8` |
| tut, landskapet glider | 10 *Nu åker vi!* | `leksakstut` |

### Stopp 2, grisen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **en rosa knorr sticker upp bakom staketet.** Bussen bromsar | – | |
| klipp: detalj på knorren, som vickar | 11 *Hm … vem är det där?* | |
| gisspaus 3 s: *Nöff!* hörs, grisen kliver fram vid lerpölen och står still | – | `noff-gullig` |
| grisen poppar | 12 *En gris!* | `pop`, `glimt` |
| klipp: närbild på trynet. Grisen sniffar i luften. Klipp tillbaka till helbild | 12b *Grisen har ett runt tryne. Det luktar den med!* | `nos-2` |
| **grisen hoppar i lerpölen**, leran skvätter åt sidorna och grisen får en prick på nosen | 0,6 s in: 13 *Oj! Grisen hoppar i leran.* | `lera`, `plask` (litet) |
| klipp: närbild på nallen, som gör ett litet hopp och fnissar | 14 *Nallen hoppar också!* | `nalle-fniss` |
| klipp: helbild. Grisen nickar | 15 *Hej då, grisen!* | `brum-gullig-8` |
| tut, landskapet glider | 16 *Nu åker vi!* | `leksakstut` |

### Stopp 3, hönan, `rost-4`

En höstack glider förbi före stoppet utan att Malin säger vad det är.

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **en röd kam rör sig bakom en korg.** Bussen bromsar | – | |
| klipp: detalj på kammen, som åker upp och ner | 33 *Vem är det där?* | |
| gisspaus 3 s: *Kluck, kluck!* hörs, hönan kliver fram och står still | – | `kluck` |
| hönan poppar | 34 *En höna!* | `pop`, `glimt` |
| klipp: närbild på kammen, som gungar. Klipp tillbaka till helbild | 34b *Hönan har en röd kam på huvudet.* | |
| **hönan pickar i gruset**, tre gånger | 0,6 s in: 35 *Hönan pickar i gruset.* | `pick` |
| **en gul kyckling tittar fram bakom hönan** och ställer sig bredvid. Paus 1 s | 36 *Oj, och en liten kyckling!* | `pip`, `pop` |
| klipp: hönan och kycklingen nära. Hönan lutar huvudet mot kycklingen, som skuttar | 36b *Hönan är kycklingens mamma.* | `pip` (lågt) |
| klipp: helbild (närbilden med *Nallen nickar med!* är borttagen, Sanna 2026-12-23). Hönan och kycklingen nickar | 38 *Hej då, hönan!* | `brum-gullig-8` |
| tut, landskapet glider | 39 *Nu åker vi!* | `leksakstut` |

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 17 *Nu tar bussen en paus.* | bussen tystnar |
| | 18 *Vill du fika och lära dig mer om bondgården, nallen?* | |
| nallen blir glad och svarar | 19 *Ja, vad kul!* | `nalle-glad-1` |
| **blå rullgardin**, kritan ritar höstacken | 20 *Kritan ritar …* | `prassel-tyg`, `krita-ritar` |
| kritan väntar, gisspaus 3 s | 21 *Hm … vad blir det?* | |
| höstacken fylls i | 22 *En höstack!* | `pling`, `pop` |
| nallen lutar huvudet mot höet och blundar | 23 *Höet är mjukt.* | `nalle-nojd` |
| kon går fram till höstacken, sänker huvudet och tuggar hö. Nallen tittar på | 23b *Hö är torkat gräs. Det äter kon!* | `prassel-ho`, tuggljud |
| rakt byte: **grön rullgardin**, kritan ritar moroten med blasten uppåt, gisspaus 3 s | 24 *Vad blir det nu?* | `krita-ritar` |
| moroten fylls i | 25 *En morot!* | `pling`, `pop` |
| moroten sjunker ner i jorden, så att bara blasten syns | 26 *Moroten växer i jorden.* | `glimt` |
| blasten vajar ovanför jorden | 26b *Bara den gröna blasten syns.* | `prassel-lov` (lågt) |
| moroten dras upp ur jorden, som sjunker undan | 26c *Moroten är en rot, som man kan äta!* | `plopp`, `nalle-mums` |
| rakt byte: **turkos rullgardin** (inte gul, då syns inte den gula konturen), kritan ritar ladan, gisspaus 3 s | 27 *Och vad blir det nu?* | `krita-ritar` |
| ladan fylls i | 28 *En lada!* | `pling`, `pop` |
| kon går fram och ställer sig i ladans dörr | 28b *Dörren är stor, så att kon får plats.* | |
| kycklingen tultar fram till ladan, lägger sig och blundar | 29 *Här sover djuren.* | `pip` (lågt) |
| nallen dricker ur den gula muggen | 30 *Och nallen dricker varm mjölk!* | `slurp-5` |
| kon i ladans dörr får gul kritkontur, nickar och svarar | 30b *Mjölken kommer från kon!* | `mu` (lågt) |
| | 31 *Tack, kritan!* | |
| rullgardinen upp, bussen kör | 32 *Nu åker vi!* | `leksakstut` |

### Stopp 4, lammet, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| bussen, helbild: bussen bromsar mjukt, nallen blir förvånad och tittar framåt | 40 *Oj! Nu stannar bussen.* | bussen bromsar |
| klipp: utsidan, detalj: **en ullig rumpa med en liten svans sticker ut ur busken vid vägen** | 41 *Vem är det där?* | |
| gisspaus 3 s: *Bä!* hörs, lammet kliver ut framför bussen, som står helt stilla | – | `ba-gullig` |
| lammet poppar | 42 *Ett lamm!* | `pop`, `glimt` |
| klipp: närbild på lammet, som skakar på ullen och sedan blundar | 42b *Lammet har krullig ull. Den är varm och mjuk!* | |
| utsidan, helbild: bussen och lammet mitt emot varandra. Paus 1 s | 43 *Oj, mitt på vägen!* | |
| lammet tittar upp mot bussen och svarar på frågan med ett skutt | 44 *Vill lammet åka med?* | sedan `ba-gullig` |
| **klipp: fönsterbilden. Lammet sitter bredvid nallen** och tittar ut. Paus 1 s | 45 *Nu sitter lammet bredvid nallen.* | `pop`, `ba-fniss` |
| klipp: närbild på nallen, som tittar på lammet och ler stort | 46 *Nallen blir glad!* | `nalle-nojd` |
| klipp: helbild, båda gungar mjukt med bussen | 47 *De åker tillsammans.* | |
| | 48 *Nu åker vi!* | `leksakstut` |

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

| Bild | Malin | Ljud |
|---|---|---|
| bussen åker | 49 *Oj, vad mycket vi har sett!* | |
| kon vid busken | 50 *Kon.* | `mu`, kort |
| grisen i leran | 51 *Grisen.* | `noff`, kort |
| hönan och kycklingen | 52 *Hönan.* | `kluck`, kort |
| lammet i bussfönstret, bredvid nallen | 53 *Lammet.* | `ba`, kort |
| höstacken | 54 *Höstacken.* | `glimt` |
| moroten i landet | 55 *Moroten.* | `glimt` |
| ladan långt bort, dit bussen är på väg | 56 *Och ladan.* | `glimt` |

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| samma tagning: bussen stannar vid **den röda ladan**, samma som i introt och som kritan ritade | 57 *Nu är bussen framme, vid den röda ladan!* | `pschhh` |
| bussen tutar tillbaka | 58 *Tack, bussen!* | `leksakstut` |
| klipp närmare: nallen i fönstret ler | 59 *Åh, vilken fin resa!* | `nalle-nojd` |
| | 60 *Då säger vi hej då.* | |
| klipp: helbild, djuren har samlats vid ladan, även lammet, och svarar | 61 *Hej då, bondgården!* | |
| klipp: närbild på nallen | 62 *Och hej då, nallen! Vi ses!* | `brum-gullig-8` |
| kritirisen, resans eget prenumerera-kort (`nalle-flow/kort/`) | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Tio rader till 2026-12-24 i `rost-6-fakta.txt` (`tagning-6-fakta.mp3`; 06b i `tagning-7-kon-horn.mp3`, för i den första tagningen blev *kon* en glasskon). Resten: fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. Hela blocket i en tagning och dela vid pauserna. `rost-4` har stopp 3 och 4, `rost-3-fika` ligger mellan dem i filmen.

## Öppet

1. **Lammet bredvid nallen** är nytt för serien. Prova i två stillbilder först: lammet framför bussen, och lammet i fönsterbilden.
2. **Tuggandet** är Flow-klippet `tuggar` (huvudet vickar) med munnen och kinderna i kod, ✅ godkänt av Sanna 2026-12-23 (*"Approve chew"*). Hela filmen är inte hopsatt med det än, den väntar på hoppet vid grisen.
3. **Shorten:** stopp 4, lammet som får åka med (förslag).
4. **Ordningen på 47 och 48:** i filmen säger Malin *Nu åker vi!* före *De åker tillsammans.*, så att orden passar bilden (bussen kör när hon säger det).
