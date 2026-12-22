# Avsnitt 104 – Bussen till savannen

Det första avsnittet i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)): nallen åker buss till savannen och tittar ut genom fönstret. Fyra djur vid stoppen, tre saker i fikapausen, ingen sång. Byggt på provet [`produktion/kritans-resa/savann-prov/`](../../produktion/kritans-resa/savann-prov/README.md) och introt [`produktion/kritans-resa/intro/`](../../produktion/kritans-resa/intro/README.md).

Sanna 21/12: receptet med alla förslag (*"Take all your recommendations"*), resenären är **nallen** (*"kör på nallen"*), skriv hela manuset med zebran och elefanten i stopp 3–4. Raderna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-21 (*"Approve the script"*), förslagen under Öppet gäller tills annat sägs | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Rekvisita | inte börjad | [`bildlista.md`](bildlista.md) |
| 3 · Röst | inspelad 2026-12-21 (Eleven v4, Malin, stability 0,5, fem tagningar med `verktyg/eleven-tagning.py`, 8–24 s var), delad i 55 filer i `assets/ljud/roster/bussen-till-savannen/` (84 s tal), toppen −3 dBFS. Whisper: alla rader stämmer (*gäspar* hörs som "jäspar", det är rätt uttal), inga filer börjar eller slutar mitt i ett ord. 17 och 18 delades om för hand: *"Hm"* hamnade i slutet av 17 och ligger nu i början av 18 (de första filerna i `produktion/ljud-original/roster/bussen-till-savannen/forsta-delningen/`). ✅ godkänd av Sanna 2026-12-21 (*"Approve the voice"*) | `produktion/ljud-original/roster/bussen-till-savannen/tagning-1.mp3` … `-5.mp3`, [`ljud/provlyssna-104-rost.m4a`](ljud/provlyssna-104-rost.m4a) (alla rader i ordning, 0,7 s emellan, 2:03) |
| 4 · Ljud | föreslaget i kolumnen *Ljud* nedan, nästan allt finns i ljudbanken | – |
| 5 · Stillbilder ur scenen | hela avsnittet byggt 2026-12-22 (stopp 1–4, formleken, slutet) | `produktion/kritans-resa/stopp/film/stopp-1-utsnitt.jpg` … `stopp-4-utsnitt.jpg` |
| 6 · Förhandsvisning | **Flow-nallen, fikapausen och glidet in genom fönstret (0:19,8–0:21,0, Sanna: *"Glide through window"*):** 4:28, `produktion/kritans-resa/nalle-flow/film/avsnitt-104-flow-nalle.mp4`, **godkänd av Sanna 2026-12-22**, även versionen med fikapausen efter zebran (1:54) och varm mjölk (*"Approve and commit"*). Före den: hela avsnittet, 4:06, `film/avsnitt-104.mp4` (`film/satt-ihop.sh`), på feedbacksidan 2026-12-22, väntar på Sanna. Återblicken 3:18, framme 3:36, hej då 3:49 | [`produktion/kritans-resa/stopp/`](../../produktion/kritans-resa/stopp/README.md) |

## Kort

| | |
|---|---|
| **Titel** | Bussen till savannen (avsnitt 104) |
| **YouTube-titel** | *Bussen till savannen 🚌🦁 \| Lär dig djuren \| Tecknat för barn på svenska \| Lilla Kritan*. Hela texten: [`youtube.md`](youtube.md) |
| **Miniatyr** | [`thumbnail/flow/miniatyr-strimma.png`](thumbnail/flow/miniatyr-strimma.png): Flow-hjälten (giraffen, lejonet och elefanten stora, nallen liten i bussfönstret), "Resa till" med *savannen* i ett märke som byts per resa, "Lär dig djuren" (godkänd av Sanna 2026-12-22, sedan nedtonad: *"too saturated"*, `mattnad: .74`). Förlagan: `STOPP=mini` i `produktion/kritans-resa/stopp`, raden `104` i `verktyg/miniatyr.html` |
| **Resenären** | **nallen** ([`produktion/meshy-prov/nalle/`](../../produktion/meshy-prov/nalle/README.md)), 3D, platt med vit kant, lite rörelse (`RORELSE` 0,3), **ingen vinkning** (Sanna 21/12: *"minimal movement, no wave"*). Nallen reagerar med ansiktet, klappar (Sitting Clap, `nalle-sitt.json`) och svarar med brum |
| **Platser (2)** | utsidan (bussen på savannen) och bussen (fönsterbilden). Planeten är introt, fikapausen är kvar i bussen |
| **Djuren vid stoppen (4)** | giraffen, lejonet, zebran, elefanten: dockor i profil ([`djurdocka-profil.md`](../../format/djurdocka-profil.md)), klistermärken i fönstret, inte figurer |
| **Fikapausens saker (3)** | solen, trädet med platt topp (akacian), vattnet (vattenhålet) |
| **Stora ögonblicket** | elefanten sprutar vatten på rutan |
| **Kärna** | Nallen åker buss över savannen, ser fyra djur och gör som de, kritan ritar tre saker som hör till savannen, och bussen kommer fram till trädet med platt topp, samma träd som poppade på planeten i introt |
| **Barnet övar på** | orden (fyra djur, tre saker, *randig*, *snabel* syns), att gissa, att härma (sträcka på sig, gäspa, klappa) |
| **Vardag och tack** | *"Tack, bussen!"* när bussen är framme |
| **Musik** | ingen ny. Jingeln `resa-jingel-c` i introt, `savannljud` under hela filmen (lågt) |
| **Längd** | 4:28 med fikapausen och glidet genom fönstret (4:06 med den gamla formleken) |
| **Kapitel** | 0:00 introt · 0:10 bussen kommer · 0:25 giraffen · 0:54 lejonet · 1:24 zebran · 1:54 fikapausen (solen 2:08, trädet 2:25, vattnet 2:40) · 3:07 elefanten · 3:40 återblicken · 3:59 framme · 4:12 hej då · 4:22 prenumerera |

## Avsteg från `format/regler.md`

- Ingen sång (som bilderböckerna); Shorten blir ett stopp, t.ex. elefanten (ca 30 s).
- Fler än 6 utsnitt (helbild, detalj, närbild per stopp, utsidan, formleken), men samma få utsnitt upprepas.
- Fler än 2 nya saker: djuren och formlekens saker är klistermärken och dockor, inte rekvisita som figuren använder.
- Introt är planeten utan titelkort och text (godkänt 21/12).

## Raderna

Filmtid enligt planen (de verkliga kapiteltiderna står under *Kapitel*; bara fikapausen har filmens egna tider i tabellen). **Malin** är filnamnen i `rost-N.txt`. Nallens ljud står under *Ljud*. ⚓ = samma i varje avsnitt.

### Intro ⚓ (0–10)

| Tid | Bild | Malin | Ljud |
|---|---|---|---|
| 0–10 | planeten: träbussen landar, kritan ritar vägen, akacian poppar på ta-da:t, kameran går in, kritövergången (snurran) | – | `resa-jingel-c` |

### Vägen in ⚓ (10–22), `rost-1`

| Tid | Bild | Malin | Ljud |
|---|---|---|---|
| 10,0 | **utsidan, helbild:** savannens lager står still, träbussen rullar in från vänster | – | `buss-brum`, `savannljud` |
| 11,8 | bussen stannar med en liten gungning, tut | – | `buss-broms`, `leksakstut` |
| 12,4 | | 01 *Titta! Bussen har kommit till savannen.* | |
| 14,6 | kameran går in mot bussens fönster (1,5 s), nallen syns i rutan och ler | – | |
| 16,3 | | 02 *Och där är nallen! Hej, nallen!* | |
| 17,8 | nallen klappar en gång, glad blink | – | `brum-gullig-1` (inte 1c–1f, de säger "hej") |
| 18,6 | **rakt klipp: fönstret, helbild.** Nallen vänder huvudet mot rutan | 03 *Vem bor på savannen?* | |
| 20,6 | bussen startar, landskapet börjar glida | 04 *Nu åker vi!* | `leksakstut`, `buss-brum` |

### Stopp 1, giraffen (22–52), `rost-2`

| Tid | Bild | Malin | Ljud |
|---|---|---|---|
| 22–27 | helbild: landskapet glider, **halsen syns över akacian**. Nallen rycker till bakåt, lutar sig fram. Bussen bromsar | – | `buss-broms` |
| 27 | klipp: **detalj** på halsen | 05 *Oj! Vem är det där?* | |
| 28–31 | gisspaus 3 s: huvudet vickar, bussen kryper sista biten, giraffen syns hel och står still | – | `prassel-lov` |
| 31,5 | giraffen poppar, gnistor | 06 *En giraff!* | `pop`, `glimt` |
| 33–36,5 | giraffen böjer halsen och äter ur akacian | 0,6 s in: 07 *Giraffen äter blad.* | `prassel-lov` (giraffen tuggar tyst) |
| 36,5–40 | klipp: **närbild på nallen.** Nallen sträcker på sig och tittar upp (liten rörelse). Paus ca 1 s | 08 *Nallen sträcker på halsen!* | `brum-gullig-3` (fniss) |
| 40–45 | klipp: helbild. Giraffen nickar, nallen blir glad (inga klistermärken på ramen, Sanna 21/12) | 09 *Hej då, giraffen!* | `brum-gullig-8` |
| 45–52 | tut, landskapet glider, en fågel flyger förbi och nallen följer den med blicken | 10 *Nu åker vi!* | `leksakstut`, `fagel-pip` |

### Stopp 2, lejonet (52–82), `rost-2`

| Tid | Bild | Malin | Ljud |
|---|---|---|---|
| 52–57 | helbild: **manen syns i det höga gräset.** Ett mjukt muller. Nallen spetsar öronen. Bussen bromsar | – | `buss-broms` |
| 57 | klipp: detalj på manen | 11 *Hm … vem är det där?* | |
| 58–61 | gisspaus 3 s: manen vickar, bussen kryper, lejonet syns helt och står still | – | `prassel-gras` |
| 61,5 | lejonet poppar | 12 *Ett lejon!* | `pop`, `glimt` |
| 63–66,5 | lejonet gapar och **gäspar** | 0,6 s in: 13 *Oj! Lejonet gäspar.* | `ryt-gasp` (gäspningen, inget rytande) |
| 66,5–70 | klipp: närbild på nallen, som gäspar också (mun O, ögonen ihop). Paus 1 s | 14 *Nu gäspar nallen också!* | `gaspning` |
| 70–75 | klipp: helbild. Klistermärket till ramen. Lejonet lägger sig i gräset | 15 *Hej då, lejonet!* | `pop`, `brum-gullig-8` |
| 75–82 | tut, landskapet glider. **Kritövergång** (snurran) | 16 *Nu åker vi!* | `leksakstut` |

### Stopp 3, zebran (122–152), `rost-4`

| Tid | Bild | Malin | Ljud |
|---|---|---|---|
| 122–124 | helbild: akacian glider förbi i fönstret | 28 *Titta! Där är trädet med platt topp!* | |
| 124–127 | **randiga ränder syns bakom en buske.** Nallen lutar sig fram. Bussen bromsar | – | `buss-broms` |
| 127 | klipp: detalj på ränderna | 29 *Oj, randigt! Vem är det där?* | |
| 128–131 | gisspaus 3 s: ränderna rör sig, zebran kliver fram och står still | – | `prassel-buske` |
| 131,5 | zebran poppar | 30 *En zebra!* | `pop`, `gnagg-gullig-2` |
| 133–136,5 | bussen rullar sakta igen och **zebran travar bredvid** i samma fart (landskapet glider, zebran står kvar i rutan) | 0,6 s in: 31 *Zebran springer med bussen!* | `trav`, `buss-brum` lågt |
| 136,5–140 | klipp: närbild på nallen, som **klappar i takt med hovarna** | 32 *Nallen klappar med!* | `klapp` på travets slag |
| 140–145 | klipp: helbild. Bussen stannar, zebran stannar och skakar på huvudet, klistermärket till ramen | 33 *Hej då, zebran!* | `pop`, `gnagg-gullig-8` (inte 8c–8f, de säger "hej då") |
| 145–152 | tut, landskapet glider | 34 *Nu åker vi!* | `leksakstut` |

### Fikapausen ⚓ (114,3–187,1), `rost-3-fika`

**Byggd 2026-12-22** (Sanna: *"Yes, build it"*) i stället för formleken på ren botten: bussen tar en paus, en rullgardin rullas ner i fönstret bakom nallen, och kritan ritar samma tre saker på den. Scenen ligger i `produktion/kritans-resa/nalle-flow/fika/`. Tiderna är filmens egna. Rösten är en ny tagning, så de gamla 17–27 används inte. Raka byten, ingen kritövergång. Pausen låg först mellan lejonet och zebran och flyttades till efter zebran (Sanna 22/12: *"have pause come a bit later in video"*); kakaon blev varm mjölk (Sanna 22/12: *"instead of kakao say varm mjölk"*), i repliken och i muggen.

| Tid | Bild | Malin | Ljud |
|---|---|---|---|
| 1:54,3–1:56,7 | bussen bromsar och stannar, nallen vänder sig mot oss | – | bussen, motorn sjunker undan |
| 1:57,2 | | 17a *Nu tar bussen en paus.* | |
| 1:59,5 | | 17b *Vill du fika och lära dig mer om savannen, nallen?* | |
| 2:02,4 | nallen blir glad och svarar | – | `brum-gullig-2` |
| 2:04,5 | | 17c *Ja, vad kul!* | |
| 2:06,1–2:07,6 | **orange rullgardin** rullas ner bakom nallen, som vänder sig dit | – | `prassel-tyg` |
| 2:07,8–2:12,3 | kritan flyger in och ritar solen | 17 *Kritan ritar …* (2:08,2) | `krita-ritar` |
| 2:12,7 | kritan väntar, sedan gisspaus 3 s | 18 *Hm … vad blir det?* | |
| 2:17,5 | solen fylls i, kritan flyger ut | 19 *En sol!* (2:18,9) | `pling`, `pop`, `glimt` |
| 2:20,9 | varma ringar, nallen blundar och njuter | 20 *Solen är varm på savannen.* | |
| 2:24,6 | **rakt byte: grön rullgardin**, kritan ritar trädet | 21 *Vad blir det nu?* (2:29,7), 3 s | `krita-ritar` |
| 2:33,6 | trädet fylls i | 22 *Ett träd!* (2:35,1) | `pling`, `pop` |
| 2:36,4 | nallen tittar upp mot kronan, som gungar | 23 *Trädet har en platt topp.* (2:37,0) | `prassel-lov` |
| 2:39,8 | **rakt byte: blå rullgardin**, kritan ritar vattnet | 24 *Och vad blir det nu?* (2:44,8), 3 s | `krita-ritar` |
| 2:49,0 | vattnet fylls i | 25 *Vatten!* (2:50,5) | `pling`, `pop`, `blubb` |
| 2:51,8 | den lilla fågeln landar och dricker | 26 *Här dricker djuren.* (2:54,0) | `fagel-pip`, `slurp`, `blubb` |
| 2:54,3–3:01,2 | nallen tar fram en gul mugg och dricker varm mjölk, efter fågeln (klunken 2:56,8–2:58,5), glada ögon, ånga över ansiktet | 26b *Och nallen dricker varm mjölk!* (2:57,4) | `slurp-5` (lågt) |
| 3:01,0 | | 27a *Tack, kritan!* | |
| 3:02,4–3:03,7 | rullgardinen rullas upp, savannen är tillbaka | – | `prassel-tyg` |
| 3:04,1 | | 27 *Nu åker vi!* | |
| 3:05,1–3:07,2 | tut, bussen kör, nallen vänder sig mot fönstret | – | `leksakstut` |

### Stopp 4, elefanten, det stora ögonblicket (152–182), `rost-4`

| Tid | Bild | Malin | Ljud |
|---|---|---|---|
| 152–154 | helbild: landskapet glider, **ett trumpetande hörs**, inget syns än. Nallen spetsar öronen och tittar ut | – | `elefant-trut` |
| 154,5 | bussen bromsar vid vattnet | 35 *Hör du?* | `buss-broms` |
| 156 | trumpetandet igen, **snabeln sticker upp bakom en sten** | – | `elefant-trut` |
| 157 | klipp: detalj på snabeln | 36 *Vem är det där?* | |
| 158–161 | gisspaus 3 s: snabeln svänger, elefanten kliver fram och står still | – | `steg-stor` |
| 161,5 | elefanten poppar | 37 *En elefant!* | `pop`, `glimt` |
| 163–165 | elefanten doppar snabeln i vattnet och suger upp | – | `slurp` |
| 165,2 | **elefanten sprutar vatten på rutan.** Droppar rinner nerför glaset. Nallen rycker bakåt, stora ögon. **Paus 1,2 s** | – | `slang-spruta`, `plask-stor` |
| 166,6 | klipp: närbild på nallen, som börjar fnissa | 38 *Oj! Elefanten sprutar vatten!* | `brum-fniss` |
| 169 | nallen klappar | 39 *Nu är rutan alldeles blöt!* | `klapp` |
| 172–177 | klipp: helbild, dropparna på rutan. Klistermärket till ramen. Elefanten lyfter snabeln | 40 *Hej då, elefanten!* | `pop`, `elefant-trut` (kort) |
| 177–182 | tut, landskapet glider | 41 *Nu åker vi!* | `leksakstut` |

### Återblick ⚓ (182–202), `rost-5`

**Ändrad 2026-12-22** (inga klistermärken på ramen, Sanna 21/12): i stället för raden på ramen åker bussen, sedd utifrån, förbi de fyra djuren, solen tänds på himlen, och bussen stannar under trädet vid vattnet. Samma repliker, samma ordning. Återblicken och *framme* är en enda tagning, så klippet vid 202 finns inte. Tabellen är den gamla planen.

| Tid | Bild | Malin | Ljud |
|---|---|---|---|
| 182 | klipp: detalj på ramens nedre kant, sju klistermärken i rad | 42 *Oj, vad mycket vi har sett!* | |
| 184,5 | giraffen studsar | 43 *Giraffen.* | `pop` |
| 186,5 | lejonet studsar | 44 *Lejonet.* | `pop`, `ryt-gasp` (kort) |
| 188,5 | zebran studsar | 45 *Zebran.* | `pop`, `trav` (kort) |
| 190,5 | elefanten studsar | 46 *Elefanten.* | `pop`, `elefant-trut` (kort) |
| 192,5 | solen studsar | 47 *Solen.* | `glimt` |
| 194,5 | trädet studsar | 48 *Trädet.* | `glimt` |
| 196,5 | vattnet studsar | 49 *Och vattnet.* | `blubb` |
| 198–202 | klipp: närbild på nallen, som klappar | – | `klapp`, `brum-gullig-2` |

### Framme och hej då ⚓ (202–230), `rost-5`

**Byggt 2026-12-22:** på *"Hej då, savannen!"* har de fyra djuren samlats vid trädet och vattnet och svarar med en liten rörelse. Nallen klappar inte och vinkar inte, den blir glad. Inget eget outro: prenumerera-kortet avslutar, som i 103.

| Tid | Bild | Malin | Ljud |
|---|---|---|---|
| 202 | **utsidan, helbild:** bussen rullar in under trädet med platt topp och stannar | – | `buss-brum`, `buss-broms` |
| 203,5 | dörren *pschhh* | 50 *Nu är bussen framme, vid trädet med platt topp!* | `pschhh` |
| 207 | bussen tutar | 51 *Tack, bussen!* | `leksakstut` (svaret) |
| 209,5 | klipp närmare: nallen i fönstret ler | 52 *Åh, vilken fin resa!* | `brum-gullig-4` (mysig suck) |
| 212 | | 53 *Då säger vi hej då.* | |
| 214 | klipp: helbild, savannen med trädet | 54 *Hej då, savannen!* | |
| 216,5 | klipp: närbild på nallen i fönstret | 55 *Och hej då, nallen! Vi ses!* | `brum-gullig-8` |
| 219–222 | nallen klappar och blinkar glatt (ingen vinkning) | – | |
| 222–225 | kritirisen runt nallens ansikte, till svart | – | |
| 225–245 | prenumerera-kortet, outrot | – | |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin (`zyfJspwEDo0sxPeFmtsn`), `language_code: "sv"`. Hela blocket i en tagning och dela vid pauserna (`verktyg/dela-tagning.py`), till `assets/ljud/roster/bussen-till-savannen/`. Varje *"Nu åker vi!"* spelas in där den står, så att tonen följer stoppet.

```
[happy] Titta! Bussen har kommit till savannen.
[warm] Och där är nallen! Hej, nallen!
[curious] Vem bor på savannen?
[cheerful] Nu åker vi!
```

```
[curious] Oj! Vem är det där?
[happy] En giraff!
[warm] Giraffen äter blad.
[laughs] Nallen sträcker på halsen!
[happy] Hej då, giraffen!
[cheerful] Nu åker vi!

[curious] Hm … vem är det där?
[happy] Ett lejon!
[surprised] Oj! Lejonet gäspar.
[laughs] Nu gäspar nallen också!
[happy] Hej då, lejonet!
[cheerful] Nu åker vi!
```

```
[warm] Kritan ritar …
[curious] Hm … vad blir det?
[happy] En sol!
[warm] Solen är varm på savannen.
[curious] Vad blir det nu?
[happy] Ett träd!
[warm] Trädet har en platt topp.
[curious] Och vad blir det nu?
[happy] Vatten!
[warm] Här dricker djuren.
[cheerful] Nu åker vi!
```

(Blocket ovan är den gamla formleken. Fikapausens tagning: [`rost-3-fika.txt`](rost-3-fika.txt), filerna i `assets/ljud/roster/bussen-till-savannen-fika/`.)

```
[happy] Titta! Där är trädet med platt topp!
[curious] Oj, randigt! Vem är det där?
[happy] En zebra!
[happy] Zebran springer med bussen!
[laughs] Nallen klappar med!
[happy] Hej då, zebran!
[cheerful] Nu åker vi!

[curious] Hör du?
[curious] Vem är det där?
[happy] En elefant!
[laughs] Oj! Elefanten sprutar vatten!
[chuckles] Nu är rutan alldeles blöt!
[happy] Hej då, elefanten!
[cheerful] Nu åker vi!
```

```
[happy] Oj, vad mycket vi har sett!
[happy] Giraffen.
[happy] Lejonet.
[happy] Zebran.
[happy] Elefanten.
[warm] Solen.
[warm] Trädet.
[warm] Och vattnet.

[happy] Nu är bussen framme, vid trädet med platt topp!
[warm] Tack, bussen!
[happy] Åh, vilken fin resa!
[warm] Då säger vi hej då.
[happy] Hej då, savannen!
[happy] Och hej då, nallen! Vi ses!
```

## Regelkoll

- Inga djurnamn: bara *giraffen, lejonet, zebran, elefanten, nallen*. ✅
- Aldrig *"Vad kan det vara?"*, inga stödrepliker under handlingen (Malin säger efter), inget *"du"* om nallens handling. *"Hör du?"* och *"Vem bor …?"* är frågor till barnet. ✅
- Malin efter handlingen: djurets handling börjar 0,6 s före repliken, chockpausen 1,2 s före *"Oj! Elefanten sprutar vatten!"*. ✅
- Djuret står helt och stilla minst 0,4 s före namnet; frågan kommer när delen står still. ✅
- Namnet högst fyra gånger per djur (fråga-svar, handling, hej då, återblick). ✅
- Inget läskigt: lejonet gäspar och mullrar, rytande finns inte; vattnet hamnar på rutan, inte på nallen. ✅
- Taggar: inga `[excited]`, `[softly]` eller `[gently]`. ✅
- Ett tack (*"Tack, bussen!"*). Inget varsågod; bussen svarar med tutan.
- Inget går genom något: dropparna ligger på glaset, nallens tassar på rutans kant, klistermärkenas väg till ramen går framför rutan.

## Öppet

1. **Nallens härmning är liten** (`RORELSE` 0,3): räcker sträcka på sig, gäspa och klappa som reaktioner, eller behövs en tydligare rörelse i närbilden?
2. **Zebran och giraffen** finns inte som dockor än (se `bildlista.md`); giraffen i provet är ett platt klistermärke.
3. **Shorten:** stopp 4, elefanten (ca 30 s), förslag.
