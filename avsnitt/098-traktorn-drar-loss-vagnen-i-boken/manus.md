# Avsnitt 098 – Traktorn drar loss vagnen (plan)

> **Utan bok (Sanna 2026-12-17):** *"no book same as kritans bok, polish scene make it more stunning"*, *"seamless scene no book"*, *"add fia somewhere for visual interest, maybe at the start"*. Filmen är nu en hel värld i Kritans boks papper och krita, som 093:s gård: äppelträden till vänster, vägen förbi hagen, stallet till höger. Den börjar med titeln i himlen och **Fia fjäril** som leder kameran ner. *"En bok!"* (rad 01) sägs inte längre, och slutet är kritringen i stället för att boken stängs. Det som står om bok, pärm och uppslag längre ner gäller inte.

> **Feedback på grind 6 (Sanna 2026-12-17):** Fia bara i öppningen (flyger iväg på rad 03), inga puffar bakom kullen, hästen lossar själv från vagnen och backar undan (inget klipp på rad 12), traktorn 1,3 × större och närmare vagnen (kortare rep), mer lera på traktorn efter *"loss!"*, ny replik på rad 25, kaninens hej då-ljud på rad 29.
>
> **Feedback på scenen (Sanna 2026-12-18):** traktorn lite mindre (1,15 ×) så att kaninen passar i den, mindre lera på traktorn (mest baktill), hästen äter ur vagnen i stället för att äpplet flyger genom luften, tutet visas med tre krit-bågar i Lilla Kritans stil och låter som en leksakstuta (`leksakstut-1`).
>
> **Feedback på scenen, omgång 2 (Sanna 2026-12-18):** titeln krymper bort bokstav för bokstav innan kameran glider ner (förut klipptes den av i bildkanten), kaninen 1,12 × större, kaninens hej på rad 11 är `kanin-hej-4` (inte "hello"), *"Åh, vilken rolig dag vid hagen!"* (rad 24) borttagen. Sanna vill göra filmen lite längre och valde *äpplet trillar av* (*"Ja, spela in"*): rad 19b–19e, ett äpple studsar ur vagnen, barnet letar, hästen lägger tillbaka det, ca 20 s till (filmen 2:22). Raderna ligger **efter** *"Bra, traktorn!"* och inte vid 0:11 som först föreslogs: där sitter hästen i selen och kan inte nå vagnen bakom sig. Repliker `04b`–`04e` (filnamnen), inspelade 2026-12-18 i en egen tagning (`tagning-2-applet.mp3`), whisper hör alla rätt. Hästens mule når inte ner i gräset, så den knuffar upp äpplet i en liten båge.

Piloten för **Fordon med ett uppdrag**, en gren av **Kritans fordon** ([`format/kritans-fordon.md`](../../format/kritans-fordon.md)) i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)). Ett fordon, ett uppdrag, ett verb (*drar*). Ingen sång.

Idé: USA-researchen 2026-12-17 (idé 6, [`produktion/youtube/kanal-en/usa-research-2026-12-17.md`](../../produktion/youtube/kanal-en/usa-research-2026-12-17.md)), formatet "fordon med uppdrag" utan andras figurer eller ansikten. Sanna 2026-12-17: *"traktor först"*, *"Ja, nästa lediga nr"*. Raderna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ Sanna 2026-12-17 (*"Godkänt, spela in"*), med rättelserna (fråga 12, verbet på jobbet, hej då-ordningen) och de tre öppna frågorna enligt förslagen | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | inget nytt behövs (se *Uppslaget*) | – |
| 3 · Röst | ✅ Sanna 2026-12-17 (*"Rösten OK"*). Inspelad 2026-12-17: hela manuset i en tagning (Eleven v4, Malin, 55 s), delad i 29 filer, toppen −3 dBFS, 53 s röst. Whisper-koll: alla rader stämmer, utom att 20 hörs som *"ett ättle"* (samma som i en tidigare godkänd tagning, troligen whisper) och 21 som *"Mooms"* (Sanna lyssnade, godkänd) | `produktion/ljud-original/roster/traktorn-drar-loss-vagnen-i-boken/tagning-1.mp3`, `assets/ljud/roster/traktorn-drar-loss-vagnen-i-boken/`, [`ljud/provlyssna-098-rost.m4a`](ljud/provlyssna-098-rost.m4a) |
| 4 · Ljud | ✅ Sanna 2026-12-17 (*"Välj du"*): Claude valde nr 18, 6 och 20 (`lera-1`–`3`) och 23 (`traktor-nara-1`) ur mätningarna, mjukast och mörkast. Provlyssningen 2026-12-17: allt finns i ljudbanken utom lerljuden och ett nära traktorbrum. 42 bitar ur sex lerljud (CC0) och fyra traktorljud (tre CC0, ett CC BY) från Openverse, plus bankens `tuff-tuff`, `brum`, `puff`, `plopp`, `plupp` och `plask`, i en provlyssning. Väntar på Sanna | [`ljud/provlyssna-098-ljud.m4a`](ljud/provlyssna-098-ljud.m4a), [`ljud/provlyssna-098-ljud.md`](ljud/provlyssna-098-ljud.md), original i `produktion/ljud-original/effekter/098-openverse/` |
| 5 · Animatik | ✅ Sanna 2026-12-17 (*"Godkänd, bygg scenen"*). Version 2 utan bok: en film på 2:03 där kameran glider genom hela världen i three.js (`storyboard/varlden.js`), med Malins röst, ljuden från grind 4 och gårdsljudet. Figurerna är platta kort som byter pose, riggarna kommer i grind 6 | [storyboard/animatik.mp4](storyboard/animatik.mp4), [kontaktark](storyboard/kontaktark.jpg), [storyboard.md](storyboard/storyboard.md) |
| 6 · Scenen | ⏳ 2026-12-17, förhandsvisning (`--snabb`, 960×540, 15 fps) av hela scenen med riktiga riggar: hästen ur 090 (`hasten.js`, kopia med selgjord och dragpunkt), kaninen v2 som i 082. Hjulen rullar lika långt som de flyttas, vagnen sjunker och lutar kring framhjulet, repet slakt/sträckt, puffar bakom traktorn, lera på nosen. Samma kamera, radtider och ljud som animatiken. **2026-12-18:** feedbacken fixad (traktorn 1,15 ×, mindre lera baktill, hästen tar ett äpple ur vagnen, leksakstut med gula krit-bågar ur tutan), ny förhandsvisning uppladdad. Väntar på Sanna | [`scener/hagen/`](scener/hagen/), förhandsvisningen på feedbacksidan (#098) |

## Kort

| | |
|---|---|
| **Titel** | Traktorn drar loss vagnen i boken (avsnitt 98) |
| **Engelsk titel** | *Tractor Pulls the Stuck Wagon! 🚜🍎 Slow Paced Story for Toddlers* |
| **Pärm och siluett** | **grön** pärm (traktorgrön), siluetten är traktorns stora bakhjul |
| **Figur (1)** | **Kaninen** ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md), låst), kör traktorn som i 082 |
| **Statister** | **Gröna traktorn** ([`traktor-gron-v2`](../../rekvisita/traktor-gron-v2.md)): ett fordon som någon kör och som inte pratar är en statist (`regler.md`). Inget ansikte. **Hästen** ([`hast-fyra`](../../rekvisita/hast-fyra.md), benen och travet i kod från 082) |
| **Plats (1)** | **vägen vid hagen**: ett uppslag med 082:s land (vägen, kullarna, staketet, hagen), dag. 082:s vattenpöl i kod blir en **lerpöl** (brun) |
| **Saker** | **vagnen** = röda släpet ([`slap-rott`](../../rekvisita/slap-rott.md), 082) med en dragstång framtill i kod, **äpplen** ([`applet-rott`](../../rekvisita/applet-rott.md)) i vagnen, **repet** i kod. Inget nytt |
| **Kärna** | Hästen drar en vagn full av äpplen. Hjulet fastnar i leran, och hästen drar och drar, men vagnen sitter fast. Traktorn hörs bakom kullen och gissas. Kaninen knyter repet: *"Dra, dra …"* tre gånger, och vagnen lossnar med ett plopp. Leran stänker på kaninens nos. Hästen får ett äpple, och traktorn drar hem vagnen. |
| **Känslan** | Ett litet problem för en kompis som löses med ett fordons kraft. Inget läskigt: ingen fara, hästen är bara lite fundersam |
| **Musik** | ingen ny. Bokens E (`kritans-bok.m4a`) i intro och slut |

## Så skiljer den sig

| Avsnitt | Det som fanns där | Här |
|---|---|---|
| 091 | tre fordon, ett projekt, tre namn | **ett** fordon, ett uppdrag, ett verb |
| 082 | kaninen kör traktorn med morötter i en musikvideo | samma traktor, släp och land, men en berättelse med Malin, och traktorn *drar* |
| 068 | en morot sitter fast i jorden, *"Dra, dra … upp!"*, hjälpen kommer underifrån | en **vagn** sitter fast i **leran**, och ett fordon drar |
| 013 | kaninen kör brandbilen i en färgsång | nästa uppdrag i serien kan bli brandbilen som vattnar blommorna |

## Uppslaget – korten

| Kort | Bild | Finns? |
|---|---|---|
| Himlen, kullarna, staketet, hagen | 082:s land (`scener/landet/landet.js`) | finns |
| Vägen och **lerpölen** | 082:s väg och vattenpöl, omfärgad brun | kod |
| **Vagnen** (släpet + dragstång) | `slap-rott` + kod | finns |
| Äpplen i vagnen | `applet-rott` | finns |
| **Repet** mellan traktorn och dragstången | kod (en böjd linje som sträcks) | kod |
| Lerklicken | kod | kod |
| Gröna traktorn | `traktor-gron-v2` (rigg med sits) | finns |
| Kaninen och hästen | riggarna från 082 | finns |

## Så rör det sig

| Rörelse | Hur |
|---|---|
| Hjulet fastnar | Vagnens bakhjul sjunker sakta ner i lerpölen och stannar. Vagnen lutar en aning |
| Hästen drar | Hästen lutar sig fram med huvudet lågt, hovarna glider lite i leran (hovarna står still på vägen, som i 082). Vagnen rör sig inte |
| Ljudet först | Motorn och tuff-tuff hörs bakom kullen. Hästen spetsar öronen och tittar åt hållet. Kameran glider långsamt mot kullen |
| Delen sticker fram | Vita avgaspuffar (082:s) stiger upp bakom kullen, en i taget. Under gisspausen kommer en puff till |
| Köra in | Traktorn rullar in och stannar mjukt med en gungning framåt och bakåt, tutar en gång. Hjulen rullar (rotation = sträckan / radien) |
| Knyta repet | Kaninen hoppar ner från sitsen och knyter repet från traktorns bakdel till vagnens stång, hoppar upp igen |
| **Dra, dra …** | Traktorn puffar, repet sträcks, vagnen rubbas och gungar tillbaka. Andra gången kommer hjulet halvvägs upp. Tredje gången: *plopp*, hjulet lossnar och vagnen rullar upp på vägen |
| Leran stänker | En lerklick flyger upp och landar på kaninens nos. Stora ögon, paus 1 s, sedan fniss |
| Äpplet | Hästen går fram till vagnen, sticker ner mulen bland äpplena, tar ett och knaprar |
| Hem | Traktorn drar vagnen längs vägen, hästen travar bredvid, kameran följer en bit |

**Prov i grind 2 (stillbilder):** P1 vagnen i lerpölen med hästen som drar · P2 traktorn med repet sträckt till vagnen · P3 kaninen med lera på nosen.

## Rader

✱ = figuren svarar i pausen. *(nr)* är repliken i `rost.txt` när den skiljer sig.

| # | Bild (en rörelse) | Malin säger | Ljud |
|---|---|---|---|
| 01 | Himlen. Titeln kommer bokstav för bokstav, Fia fjäril flyger in | – | `glimt`, `fagelkvitter`, `vingflax` |
| 02 | Kameran följer Fia ner: äppelträden, vägen, hagen, stallet. Hästen kommer med vagnen | Titta, en väg vid hagen! | `trav` |
| 03 | Hästen travar in med vagnen och nickar **först** | Hej, hästen! | `trav`, `hast-mhm` |
| 04 | Vagnen full med röda äpplen | Hästen drar en vagn med äpplen. | `trav` |
| 05 | Hjulet sjunker ner i leran, vagnen stannar | Oj! Hjulet fastnade i leran. | `plupp` |
| 06 | Hästen lutar sig fram och drar, hovarna glider lite | Hästen drar och drar … | `trav` |
| 07 | Vagnen står kvar. Hästen tittar bak, öronen ner | Vagnen sitter fast. | `hast-mhm` |
| 08 | Stilla. Bakom kullen hörs motorn och tuff-tuff **först**, hästen spetsar öronen | Hör du? | `brum`, `tuff-tuff` |
| 09 | Bara ljudet: tuff-tuff och puffar bakom kullen, ingen puff syns förrän traktorn är i bild (Sanna 2026-12-17). **Gisspaus 4 s** | Vem puffar så? | `tuff-tuff`, `puff` |
| 10 | Traktorn backar in från höger, stannar mjukt, tutar. Still 0,4 s **först** | En traktor! | `leksakstut` |
| 11 | Kaninen vinkar från sitsen | Och kaninen! Hej, kaninen! | `kanin-hej-4` |
| 12 | Hästen rycker i selen, draglinan lossnar (*plopp*) och faller, hästen backar bakom vagnen till gräset och pekar med mulen på vagnen (inget klipp, Sanna 2026-12-17). **Efter** frågan backar traktorn närmare vagnen, kaninen nickar och traktorn tutar | Traktorn, kan du dra loss vagnen? | `hast-mhm`, `leksakstut` |
| 13 | Kaninen hoppar ner och knyter repet | Fram med repet! | `prassel` |
| 14 | Repet sträcks, traktorn puffar, vagnen rubbas lite | Traktorn drar. Dra, dra … | `brum`, `tuff-tuff` |
| 15 | Vagnen gungar tillbaka. Kaninen tittar på hästen | Lite till? | – |
| 16 | Andra gången, hjulet kommer halvvägs upp | Dra, dra … | `brum`, `tuff-tuff` |
| 17 | Tredje gången: *plopp*, vagnen rullar upp på vägen | Dra, dra … loss! | `plopp` |
| 18 | **Utan ord först:** lerklicken på kaninens nos, stora ögon, paus 1 s, fniss | Oj! Kaninen fick lera på nosen! | `plask`, `kanin-gullig` |
| 19 | Traktorn tutar | Bra, traktorn! | `leksakstut` |
| 19b | Traktorn rycker till, vagnen skumpar **först**, ett äpple studsar ur vagnen, rullar över vägen och stannar bland blommorna vid vägkanten | Hoppsan! Ett äpple trillade av. | `plopp`, `rull` |
| 19c | Hästen tittar sig omkring, först åt fel håll. Äpplet skymtar röd bland blommorna. **Letpaus 3 s** | Var är äpplet? | `hast-mhm` |
| 19d | Äpplet gungar till bland blommorna **först**, hästen tittar dit | Där! Bland blommorna. | `glimt` |
| 19e | Hästen backar dit, knuffar upp äpplet i mulen (*plopp*), går fram bakom vagnen och lägger ner det (*plopp*), nickar. Repliken när det landar | Hästen lägger tillbaka äpplet. | `trav`, `plopp`, `hast-mhm` |
| 20 | Hästen går fram till vagnen och tar ett äpple med mulen (*plopp*) | Titta! Ett äpple till hästen. | `trav`, `plopp` |
| 21 | Hästen knaprar | Mums, mums! | `hast-ater` |
| 22 | Hästen backar ett steg från vagnen och nickar, kaninen vinkar | Tack, traktorn! Tack, kaninen! | – |
| 23 | Traktorn drar vagnen längs vägen, hästen travar bredvid | Brum, brum … hem till stallet! | `brum`, `trav` |
| 24 | Allt i solen, 2 s | – (borttagen 2026-12-18) | – |
| 25 | Kaninen sitter stolt med lera på nosen; efter repliken ett glatt pip och en nick | Vad bra att du kunde hjälpa till, kaninen! Tack! (Sanna 2026-12-17, i stället för tvätta nosen) | `kanin-gullig` |
| 26 | Kaninen skuttar glatt i sätet | – | `hopp-mjuk`, `kanin-gullig` |
| 27 | Hela uppslaget | Då säger vi hej då. | – |
| 28 | Traktorn tutar, hästen nickar och gnäggar mjukt | Hej då, traktorn! Hej då, hästen! | `leksakstut`, `hast-mhm` |
| 29 | Kaninen vinkar (armen bakom kroppen, högt) | Och hej då, kaninen! Vi ses! | `kanin-hejda-2` (kaninens hej då, Sanna 2026-12-17) |
| 30 | Kritringen sluter sig mjukt runt kaninen | – | `glimt` |

## Gissa, lära, lugnt

- **Gissa (en gång):** traktorn, 4 s, på ljudet och puffarna.
- **Lära:** ett fordon, **namnet, ljudet och ett jobb**: traktorn *drar*. Namnet sägs i svaret, frågan, jobbet (*"Traktorn drar"* medan repet sträcks, som *"Grävskopan gräver"* i receptet), berömmet, tacket och hej då. Verbet är *drar* varje gång.
- **Visa, vänta, säg:** hjulet sjunker före *"Oj!"*, ljudet före *"Hör du?"*, puffen före frågan, traktorn står still före namnet, leran på nosen utan ord före repliken.
- **Upprepning:** *"Dra, dra …"* tre gånger, den tredje med *loss!*
- **Lugnt:** `GLES` 1,1 s. Traktorn kör sakta och stannar mjukt. Motorn låg under Malin.
- **Kompisar hjälper:** traktorn och kaninen hjälper hästen.

## Malins repliker

29 repliker i [`rost.txt`](rost.txt), **Eleven v4** (`eleven_v4`, sv), stability 0,5, similarity 0,75, hela manuset i en tagning (tre olika *"Dra, dra …"*, inte samma fil tre gånger).

## Ljud (grind 4)

Valda 2026-12-17 (Sanna: *"Välj du"*):

| Var | Ljud |
|---|---|
| Hjulet sjunker (05) | `lera-1` |
| Hästen drar (06), hem (23) | `trav-3` (lugnare steg) |
| Traktorn bakom kullen (08–09) | `tuff-tuff`, svagt och långt bort |
| Avgaspuffarna (09, 14–17) | `puff` |
| Traktorn i bild, drar (10–17, 23) | `traktor-nara-1` i loop, lågt under Malin |
| Tutet (10, 19, 28) | `leksakstut` |
| Vagnen lossnar (17) | `lera-2` + `plopp-1` |
| Lerklicken på nosen (18) | `lera-3` |
| Äpplet rullar (20) | `plopp-1` |
| Hästen | `hast-mhm`, `hast-ater` |
| Kaninen | `kanin-gullig` (1 hej, 3 fniss, 7 frågande, 8 hej då) |
| Repet (13) | `prassel-tyg` |
| Boken | `glimt`, `prassel-tyg`, `pop`, `landa-mjuk` |

Inga sjungna eller sagda ljud. `brum` (bussens motor) används inte: Malins *"Brum, brum"* på rad 23 räcker.

## Längd, uppskattad

28 repliker ≈ 60 s röst + en återanvänd 2 s + luft 1,1 s × 30 rader ≈ 33 s + gisspaus 4 s + svarspaus 3 s + rörelser ca 55 s (hjulet fastnar, traktorn in, repet, tre drag, hem) + öppning och stängning 15 s ≈ **2:55** före prenumerera-kortet. Med feedback räkna med **ca 3:15–3:45**. Fyra uppdrag blir en mix på ca 15 min.

## Regelkoll

- [x] En riggad figur, två statister (traktorn och hästen), en plats
- [x] Inga djurnamn i repliker eller filnamn
- [x] Alla repliker har tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*, inga tomma medhåll, ingen tack-fråga
- [x] Inte *"du"* i berättelsen (*"Traktorn drar"*), frågor till kaninen och traktorn går bra
- [x] Hej då i receptets ordning: sakerna först, **figuren (kaninen) sist** (`kritans-bok.md`)
- [x] Inget läskigt: ingen fara, ingen fart, leran är en lek
- [x] Inget går genom något: hjulet sjunker i lerpölen och inte genom vägen, repet knyts runt stången och inte genom den, hästens mule går ner bakom vagnens kant, inte genom den

## Öppet (förslag i parentes)

1. **Hästen som statist eller figur:** hästen gör mer än en rörelse (drar, tar ett äpple ur vagnen, äter). Hon pratar inte, bara läten, som i 082. (Statist, som i 082; annars är det två figurer, vilket också går.)
2. **Fordonen utan ansikte:** `kritans-fordon.md` säger ögon och mun i kod. Här har traktorn en förare och inget ansikte, som i 014 och 082. (Inget ansikte i den här grenen.)
3. **Stallet i bild:** *"hem till stallet"* kan sluta med att kameran följer en bit och stallet (082) skymtar. (Bara skymtar, ingen ny plats.)
