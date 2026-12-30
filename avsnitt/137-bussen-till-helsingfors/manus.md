# Avsnitt 137 – Bussen till Helsingfors

Stadsresa i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [132 Bussen till Kapstaden](../132-bussen-till-kapstaden/manus.md): nallen åker buss genom Helsingfors en ljus sommarkväll och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 25.

## LÄGE 2026-12-30

**Sannas tre anteckningar rättade, ny förhandsvisning under Att granska:**
- *"almost not vsable, make rygg more visable"*: ryggen låg bakom fönstrets hörn. Klippan och uttern ligger nu 190 px längre åt vänster, ryggen är helt i bild i öppet vatten. Uttern lutar framåt med huvudet under ytan, så att bara den runda, bruna ryggen syns, och sedan kommer huvudet upp. Stenarna är flyttade ur vägen (`UTTERN`, `SIM` och `RYGGEN` i `helsingfors.rs`).
- *"polish nalle transition"*: Nallen vänder sig vidare i ett drag. Förut svängde den snabbt fram mot oss när bussen tutade, stod stilla 1,3 s och svängde tillbaka åt samma håll med armarna ut. Nu tittar den på djuret och vänder sig därifrån mjukt mot fönstret, vid alla fyra stoppen (`titta_vidare` i `lagg-pa.py`).
- *"dont comment nallen dricker varm mjök"*: rad 27 är borta och pausen är 1,5 s kortare. Gäller hela serien från och med nu (`format/kritans-resa.md`).

## LÄGE 2026-12-29

**29/12, Sannas två anteckningar rättade, ny förhandsvisning uppe:**
- *"a bit more contrast overall"*: mellantonerna är djupare i resans egna bilder (hus, kyrka, klippor, vatten, himmel, träd). Allt styrs av `KONTRAST`, `KLIPPOR`, `HIMMEL` och `HAV` i `produktion/kritans-resa/stopp/klipp-helsingfors.py`. Originalen i `lager/` är orörda, och djuren, fikasakerna och det serien delar är som förut.
- *"polish eye placement of utter"*: ögat sitter lägre och lite längre bak, precis ovanför den ljusa nosen (`oga` i `dockor/bygg.py`). Ljudet är identiskt med förra filmen.

**Förhandsvisning med Malins röst, 5 min 5 s, ligger under Att granska sedan 29/12** (`film/avsnitt-137-forhandsvisning.mp4`, halv storlek). Helsingfors med Malins röst och den nya melodin (Stockholms). Nya bilder: bastun och bryggan i fikapausen och återblicken (Sanna har sett stillbilderna, inte filmen). Också nytt och inte sett: staden syns bakom vattnet i återblicken och vid slutet, och huset i första bilden har vanliga fönster i stället för bakverk utan försäljare. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

Nya fikasaker, godkända av Sanna 28/12: bastun (33, 34, 54) i stället för björken; bryggan är kvar men ritas om. `rost-*.txt` är redan ändrade (1992 tecken) och gäller före äldre text i manuset, `langder.py` och koden.

**29/12:** Sanna 29/12: *"Bilderna i 135 Rom, 136 Oslo och 137 Helsingfors är godkända, spela in Malins röst till dem och dela tagningarna"*. Filmen hon såg hade björken i fikapausen. Nytt sedan dess, som hon inte har sett:
- **Bastun** i fikapausen och återblicken i stället för björken, och **bryggan** omritad. Båda är nya bilder i Flow (Nano Banana 2.1).
- **Krav 2:** pirogerna låg i ett fönster utan person i första bilden. Fönstret är nu ett vanligt fönster (`hus()` i `lager/klipp.py`).
- **Krav 3:** återblicken och slutplatsen hade nästan ingen stad. Nu ligger två husrader på en kaj på andra sidan vattnet, utan avbrott (`staden()` i `slut_helsingfors.rs`).

## LÄGE 2026-12-27 (för en ny session)

**28/12: Sannas 13 bildpunkter är rättade, ny förhandsvisning med text ligger för granskning** (`film/avsnitt-137-forhandsvisning-text.mp4`, `--snabb`, 4:52). Inte committat.
- **Ny rad:** 07 *Två ungar simmar bredvid!* (`07-ungar-simmar-bredvid` i `rost-2.txt`). Ungarna ritas av `ungar()` i `helsingfors.rs`, inte på mammans rygg.
- **Staden vid kajen** är samma lista utifrån och inifrån: `vagen(Dopping)`, räknad om i `ute_saker()` i `helsingfors_vag.rs`. Ändra bara listan, annars rör sig landskapet i glidet igen.
- **Isbrytaren utifrån** är samma landskap som i fönstret, och kameran åker i sidled med `ute_glid()`. Röken är `roken()`.
- **Kiosken** i återblicken är 126:s hus och kafékvinna (`i_fonstret_med` i `kopenhamn.rs`, kräver `KVINNA=1`, som `rendera-helsingfors.sh` sätter) med pirogen på disken.
- Rusttesterna i filerna är inte körda (bygget går bara genom `bygg-resor.sh`).

**Manuset är skrivet. Ingen har godkänt det än.** Det byggs utan delgodkännanden fram till en förhandsvisning med Malins rader som text, enligt uppdraget från huvudsessionen. Ingen röst är beställd eller inspelad: `rost-*.txt` ligger klara med en v4-tagg per replik. Inspelning och slutrendering kräver ett ja från Sanna.

**Variant `c` är uppsatt (huvudsessionen 27/12), inkopplingen får göras när koden är klar.** Upplägget står i `produktion/kritans-resa/stopp/README.md`, "Tre program, tre bildmappar":
- Bilderna läggs i `produktion/kritans-resa/stopp/media-c/` som riktiga filer med prefixet `helsingfors`, aldrig i `stopp/media/`. Resten av mappen är länkar som `media-b.sh c` bygger om.
- Före varje bygge: en rad till London (134), Rom (135), Oslo (136) och huvudsessionen, och vänta tills ingen har halvfärdiga filer i `stopp/src`.
- Bygg: `bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh c stopp fika intro` (`intro` när introts plats är ny).
- `koppla-in.py` lägger bara till 137:s egna rader. Rör inte `include_media_dir!`, `[features]` eller `[[bin]]`. Går bygget inte igenom på grund av 137:s kod: `koppla-in.py --ur` direkt, sedan rätta.

### Det jag ändrade mot planen

| Planen | Manuset | Varför |
|---|---|---|
| doppingen: ungarna på ryggen är nyheten | tofsen och de **randiga** ungarna bär stoppet, ungarna simmar bredvid mamman (07, 08; Sanna 28/12: *"have kids swim next to mama"*) | svanens ungar åker redan på ryggen i Köpenhamn (126). De två resorna ska inte ligga i samma mix |
| kyrkan: *"Så många trappsteg!"*, stjärnor på kupolen | *"På de små taken sitter det stjärnor av guld."* och *"Domkyrkan har en jättestor trappa!"* | på foton sitter stjärnorna på de små kupolerna, den stora är slät och grön. Antalet trappsteg är osäkert och sägs inte |
| uttern: en rad om kanan | två rader: skakar av sig vattnet (20), åker kana (21) | en sak i taget, Malin efter handlingen |
| uttern syns vid bryggan | uttern syns i viken bredvid klippan, bryggan ligger längre bort | klippan behöver plats åt båda håll så att kanan går fritt ner i vattnet |
| isbrytaren: en lång rad om isen | delad i 43 och 43b | för lång för små barn |
| *"Båten säger hej!"* | samma, plus 45 *"Och bussen svarar."* | svaret är hela poängen med stoppet |
| pirogen: *"varm och mjuk"* | *"Den är full av varm, mjuk gröt!"* | *varm och mjuk* är redan croissanten (124) och ostbrödet (131). Finlands piroger har risgrynsgröt i |

**Andra val som Sanna inte har sagt något om:**
- **Isbrytaren har mörkblått skrov, varmt gul överbyggnad och gul skorsten**, som de äldre båtarna i Helsingfors. Färjan i Stockholm är vit, så båtarna förväxlas inte.
- **Kyrkan har guldkulor på taken**, inga kors och inga statyer.
- **Inte Stockholm en gång till:** ingen kaj och ingen färja. Runda grå klippor, björkar och den vita kyrkan bär bilden, i kvällsljus med persikofärgad himmel nere vid horisonten.
- **Bussen är framme vid isbrytaren**, samma båt som i introts ikon.
- **Doppingen** är en skäggdopping. Malin säger bara *dopping*.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | skrivet 2026-12-27, inte godkänt | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | klart 27/12: alla bilder gjorda i Flow (modell 2.1), klippta och inmätta, doppingen med ungarna och uttern byggda som dockor, [`kontaktark.jpg`](kontaktark.jpg). Inte granskat av Sanna | [`bildlista.md`](bildlista.md) |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | **inspelad, delad och kontrollerad av maskin 29/12:** 62 av 62 repliker, −3 dBFS. *"Mm!"* låg i raden före och är flyttat till 27. Ingen människa har lyssnat. Omtagningar kräver ett nytt ja | `rost-*.txt`, `assets/ljud/roster/bussen-till-helsingfors/` |
| 5 · Ljud | klara i [`ljud/`](ljud/README.md), ingen har lyssnat. Doppingens läte är tills vidare ett eget ljud, ett riktigt söks på Openverse från 28/12 | |
| 6 · Förhandsvisning | utan röst uppe för granskning 28/12, 4 min 52 s. QA flaggar bara stilla bild i 3 s vid 1:03: kupolen under Malins fråga, där bara en liten glimt på kulan rör sig. Ingen har lyssnat på ljudet | [`film/avsnitt-137-forhandsvisning-text.mp4`](film/avsnitt-137-forhandsvisning-text.mp4) |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Helsingfors (avsnitt 137) |
| **YouTube-titel (förslag)** | *Bussen till Helsingfors \| Dopping, utter och isbrytare i Finland \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | uttern stor på sin klippa, nallen i bussfönstret, *Helsingfors* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på strandvägen, och hamnen) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | doppingen, kyrkan, uttern, isbrytaren |
| **Fikapausens saker (3)** | pirogen (hur det känns), bastun (en stuga som är varm inuti, Sanna 28/12), bryggan (var djuren är) |
| **Stora ögonblicket** | ett jättestort fartyg tutar djupt, och den lilla bussen svarar |
| **Kärna** | Stora och små kan säga hej till varandra |
| **Barnet övar på** | fyra nya ord, randig, rund och grön, stor och liten |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan den nordiska melodin (Stockholms), se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 5 min med prenumerera-kortet (se Delarna) |

## Avsteg från `format/regler.md` och receptet

Samma som i 124 och 132: ingen sång, fler än 6 utsnitt, fler än 2 nya saker, introt utan titelkort, två stopp är saker, ingen härmning, och stopp 2 och 4 klipper till utsidan mitt i stoppet.

## Delarna i filmen

Skattade mot 124:s och 132:s tider, med replikernas längd räknad ur stavelserna. Räknas om med `langder.py` när scenerna byggs.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, doppingen | 0:27 | 30 s |
| Stopp 2, kyrkan | 0:57 | 31 s |
| Stopp 3, uttern | 1:28 | 33 s |
| Fikapausen | 2:01 | 79 s |
| Stopp 4, isbrytaren | 3:20 | 46 s |
| Återblick och hej då | 4:06 | 46 s |
| Prenumerera-kortet | 4:52 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 132:s på samma platser.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Finland, **isbrytaren** poppar på ta-da:t med brickan *Helsingfors*. Kritövergången i havsblått. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en slät, ljusgrå klippstrand, björkar, låga hus i ljusgult och vitt, blått vatten med låga öar långt bort. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2`, vågor (lågt) |
| vägen syns helt | 01 *Titta! Bussen har kommit till Helsingfors.* | |
| samma bild | 01b *Helsingfors är en stor stad i Finland!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Helsingfors?* | svagt swoosh |
| bussen startar, husen längs kajen glider förbi | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, ingen kupol, ingen skorsten och inget fartyg. Björkarna glider förbi utan namn. Inga piroger i fönstret: maten syns bara där någon säljer den (Sannas krav 2, ändrat 29/12).

### Stopp 1, doppingen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en vik med tät vass mellan runda klippor. **En svart och rödbrun fjädertofs sticker upp bakom vassen.** Bussen bromsar | – | |
| klipp: detalj på tofsen, som vickar till | 05 *Oj, en fin tofs! Vem är det där?* | |
| gisspaus 3 s: doppingen simmar sakta fram ur vassen åt vänster, och två små ungar simmar efter | – | vatten (lågt) |
| doppingen poppar | 06 *En dopping!* | `pop`, doppingens läte |
| klipp: halvbild. **Ungarna simmar bredvid mamman**, den ena sträcker på halsen | 0,6 s in: 07 *Två ungar simmar bredvid!* | `fagelunge-pip`, sedan `nalle-fniss-4` (−2,7) |
| klipp: närbild på ungarna. Ränder på huvudet och ryggen | 08 *Ungarna har ränder, som små pyjamasar!* | `nalle-ooo-2` (−16,3) |
| klipp: helbild. Doppingen reser tofsen och skakar lite på huvudet | 10 *Hej då, doppingen!* | läte, `nalle-hejda-1` (−6,3) |
| tut, vassen glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Nummer 09 är tomt, som i 124.

### Stopp 2, kyrkan, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en rad låga hus i ljusgult och vitt. **En stor, rund, grön kupol sticker upp över hustaken.** Bussen bromsar | – | |
| klipp: detalj på kupolen, som står still | 12 *Hm … ett runt, grönt tak! Vad är det där?* | |
| gisspaus 3 s: bussen kryper några meter till, husen tar slut och hela kyrkan syns | – | bussen, lågt |
| kyrkan poppar | 13 *En stor, vit kyrka!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp: närbild på en av de små kupolerna. **Solen blänker till i guldstjärnorna**, en i taget | 0,6 s in: 14 *På de små taken sitter det stjärnor av guld.* | `pling` (lågt) |
| klipp till utsidan, helbild: kyrkan högst upp på trappan, bussen liten nedanför | 15 *Domkyrkan har en jättestor trappa!* | `nalle-ooo-2` (−16,3) före raden |
| klipp: helbild i bussen | 16 *Hej då, kyrkan!* | `nalle-hejda-2` (−5,2) |
| tut, husen glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Trappan är tom, inga människor. Kyrkan står på land med hus på båda sidor och aldrig framför vattnet.

### Stopp 3, uttern, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en vik med en slät, rundad klippa, björkar bredvid och en brygga längre bort. **En blank brun rygg syns helt i öppet vatten till höger om klippan.** Bussen bromsar | – | |
| klipp: detalj på ryggen, med ringar runt | 18 *Oj, en brun rygg i vattnet! Vem är det där?* | vatten (lågt) |
| gisspaus 3 s: huvudet kommer upp, uttern simmar fram till klippan och kliver upp på den, vänd åt vänster | – | `simma` (lågt) |
| uttern poppar | 19 *En utter!* | `pop`, ett litet pip |
| klipp: halvbild. **Uttern skakar pälsen så att det stänker** | 0,6 s in: 20 *Uttern skakar av sig vattnet.* | `skaka-vatten-1`, `nalle-fniss-4` (−2,7) |
| klipp: helbild. **Uttern lägger sig på magen, glider nerför klippans vänstra sida och ner i vattnet** | när den glider: 21 *Oj! Den åker kana på magen!* | `plask`, `nalle-wow-2` (−8,6) efter raden |
| huvudet kommer upp igen, ringar på vattnet | 22 *Hej då, uttern!* | pipet, `nalle-hejda-3` (−8,4) |
| tut, klippan glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Uttern ligger på klippan hela vägen ner, aldrig inne i den, och är alltid vänd åt vänster.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Helsingfors, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen** | – (rad 27 togs bort 30/12) | `slurp-5` på klunken, `nalle-mums-1` (−12,7) 1,75 s senare |
| **havsblå rullgardin**, kritan ritar pirogen på ett fat: oval, med veckad kant | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| pirogen fylls i | 30 *En pirog!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| lite ånga stiger från gröten | 0,6 s in: 31 *Den är full av varm, mjuk gröt!* | `nalle-fniss-4` (−2,7) |
| **persikofärgad rullgardin**, kritan ritar bastun, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| bastun fylls i | 33 *En bastu!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| röken stiger ur skorstenen och det lyser varmt i fönstret | 34 *Där är det varmt och skönt.* | `nalle-wow-2` (−8,6) |
| **ljusgrön rullgardin**, kritan ritar bryggan, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| bryggan fylls i | 36 *En brygga!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **den lilla uttern ligger hoprullad på bryggan** och blundar | 37 *Här vilar uttern.* | pipet (lågt) |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Fartyget varken syns eller nämns i pausen. Ingen gul rullgardin.

### Stopp 4, isbrytaren, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: hus i ljusgult och vitt vid hamnen. **En hög, gul skorsten sticker upp över hustaken.** Bussen bromsar. Nallen lutar sig fram mot rutan | – | `nalle-ooo-3` (−11,7) |
| klipp: detalj på skorstenen, som står still | 40 *Oj, en hög, gul skorsten! Vad är det där?* | |
| gisspaus 3 s, helbild: bussen rullar sakta, husen tar slut och en hög mörkblå båtsida fyller rutan | – | bussen, lågt |
| båten poppar | 41 *En jättestor båt!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp till utsidan, helbild: ett jättestort fartyg i vattnet bakom strandkanten, bussen liten framför | 42 *Det är en isbrytare.* | |
| samma bild | 43 *På vintern kör den sönder isen.* | |
| samma bild | 43b *Då kommer andra båtar fram.* | |
| samma bild, 1,5 s utan ord. **Fartyget tutar, djupt och långsamt**, en liten vit rökpuff ur skorstenen | efter tutet: 44 *Oj! Båten säger hej!* | djupt tut ur `mistlur` |
| **bussen svarar** med sitt lilla tut och ett litet skutt | efter tutet: 45 *Och bussen svarar.* | `leksakstut-2`, `nalle-fniss-4` (−2,7) efter raden |
| klipp: helbild i bussen, båtsidan i rutan, nallen ler | 46 *Hej då, isbrytaren!* | `nalle-hejda-1` (−6,3) |
| tut, husen glider | 47 *Snart är vi framme!* | `leksakstut-2` |

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

48 *Oj, vad mycket vi har sett!* · 49 *Doppingen.* · 50 *Kyrkan.* · 51 *Uttern.* · 52 *Isbrytaren.* · 53 *Pirogen.* · 54 *Bastun.* · 55 *Och bryggan.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar vid hamnen med **isbrytaren** bakom, samma båt som i introt | 56 *Nu är bussen framme, vid isbrytaren!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Doppingen med ungarna i vattnet, uttern på sin klippa, kyrkan och båten. Doppingen reser tofsen, uttern lyfter huvudet, båten puffar en liten rökpuff | 60 *Hej då, Helsingfors!* | läte, pip, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-helsingfors/`. 61 rader (rad 27 togs bort 30/12, filen ligger kvar oanvänd).

Lyssna särskilt på *Helsingfors* (betoning på *fors*), *dopping* (inte *doping*), *isbrytare* och *pirog* (betoning på *rog*).

## De sanna sakerna

Källkollade 2026-12-27 av en egen faktakoll. Kyrkans stjärnor och båtarnas färger är kollade mot foton på Wikimedia Commons.

| Rad | Påstående | Källa |
|---|---|---|
| 01b | Helsingfors är en stor stad i Finland | Wikipedia: 694 392 invånare 31/12 2025 |
| 05–07 | skäggdoppingen har tofs, häckar mitt i Helsingfors (Tölöviken). De minsta ungarna åker ofta på ryggen, men de simmar också själva bredvid | finska Wikipedia, RSPB |
| 08 | ungarna är randiga | Wikipedia: svartvitrandiga huvuden. Att ryggen är randig fanns inte på de lästa sidorna, så ränderna är tydligast på huvudet |
| 12–15 | domkyrkan är vit med gröna kupoler och en stor trappa, stjärnorna sitter på de små kupolerna | Wikipedia, tre foton |
| 18, 19 | uttern finns i Helsingfors, men är ovanlig | MyHelsinki (Gammelstadsforsen) |
| 20, 21 | uttern skakar pälsen efter badet och kanar på magen | Mammalian Species, Högholmens djurpark. Källorna säger snöbackar, här är det en klippa |
| 40–43b | isbrytarna ligger i Helsingfors på sommaren och bryter is åt andra fartyg på vintern | Karavan, Wikipedia, tre foton |
| 31 | karelska piroger har tunt rågskal och risgrynsgröt och äts varma | svenska Wikipedia |
| 34 | i Finland badar man bastu, och bastun är varm inuti | allmänt känt, inte slaget upp |

## Att göra

1. Bilderna och dockorna, se [`bildlista.md`](bildlista.md).
2. `lager/klipp.py`, `dockor/bygg.py`, `lager/matt.json` och `stopp/helsingfors-detaljer.json`, som mäts på bilderna.
3. Koppla in, bygg, rendera med `snabb`, sätt ihop utan röst, QA, kort på feedbacksidan (`pagar`).
4. Sannas svar på manuset och rösten.

## Regelkoll (manuset)

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Mjölken direkt efter fikafrågan och utan replik, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Fartyget syns bara i introt, vid stopp 4 och i slutet. ✅
- Doppingen och uttern har inte varit med i någon tidigare resa. ✅
- Fikapausens saker: pirogen, bastun och bryggan syns först i fikapausen och sedan i återblicken, pirogen i kiosken med kafékvinnan. ✅
- Inga människor, inga flaggor, ingen text på hus eller båt. Pirogerna ligger på fat. ✅
- Malin efter handlingen: 07, 14, 20, 21, 31, 44 och 45. ✅
- Sover liggande: uttern på bryggan. ✅
- **Inte kollat än:** allt i bild.
