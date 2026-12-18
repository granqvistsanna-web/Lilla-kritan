# Avsnitt 093 – God natt, bondgården (plan)

## Omtaget 2026-12-17 (gäller före allt nedanför)

Sanna om grind 6b: *"this video needs a rethink, lets remove the visable book and have full scene so each can have better space. improve sundown look and light start light on sundown. slight motion to animals so it looks more real"*, *"overall its a bit too boring with long pauses"*, *"never say ladugård say lada"*, *"malin say en stjärna för var och en som sover men vi har bara nattat 3 djur och en traktor"*.

| | Nu |
|---|---|
| **Scenen** | `scener/garden/`: hela gården utan bok. Från vänster traktorn vid trädet, lammets hage, kon i halmen, ladan, grisen vid tråget. Den gamla bokscenen ligger kvar i `scener/boken/` tills den nya är godkänd |
| **Öppningen** | Titeln *God natt, bondgården* i solnedgångshimlen, kameran åker ner till gården. *"En bok!"* är borta. Slutet är kritringen runt kon |
| **Ljuset** | Sex steg från ljus, gyllene solnedgång med solen i bild via rosa och lila till blå natt. Lyktorna lyser starkare ju mörkare det blir |
| **Djuren** | Levande riggar (`djuren.js`): andas, vänder på huvudet, rycker på öronen, svänger svansen, kon tuggar, grisen viftar på knorren. Lägger sig mjukt |
| **Längden** | 2:55 plus prenumerera (förut 5:09). Vilorna är 2,6–4,4 s (förut 15–25 s) och i varje vila händer något: traktorn puffar en sista gång, en eldfluga landar på kons nos, grisen får en snarkbubbla, lammet lutar sig mot kon, ett stjärnfall vid månen |
| **Stjärnorna** | ~~Fyra~~ **åtta** (se *Hönan*): traktorn, kon, grisen, lammet, hönan och tre kycklingar. När ladan släcks lyser månen upp i stället |
| **Rösten** | 21, 23, 24, 25 och 26 ur en ny hel tagning (v4, 2026-12-17): *"Nu är det bara ladan kvar."*, *"God natt, ladan."*, *"Titta, stjärnorna lyser."*, *"En, två, tre, fyra. Fyra stjärnor!"*, *"En stjärna för var och en som sover."* Resten som förut |
| **Tiderna** | `scener/garden/rader.mjs` (inte längre `storyboard/rader.mjs`) |
| **Hönan (kväll 2026-12-17)** | Sanna: *"no moon here"* (0:16) och *"add another animal a höna with chicks and more stars to count"* (2:19). Månen kommer upp först när det mörknar (efter kons stjärna). Nytt stopp mellan lammet och ladan: hönan vid hönshuset (`hona-fyra`) pickar, tre kycklingar (`kyckling-tre`) piper, hönan lägger sig och lyfter vingen och kycklingarna kryper in under den. Lyktan släcks, fyra stjärnor (hönan och de tre kycklingarna, de tre mindre). **Åtta stjärnor** totalt, månen till höger om dem |
| **Ny röst (v4, 2026-12-17 kväll)** | en tagning i `produktion/ljud-original/roster/god-natt-bondgarden-i-boken/honan/`: 41 *"Och där är hönan. Hej, hönan."*, 42 *"Och där är kycklingarna. Pip, pip!"*, 43 *"Kycklingarna kryper in under hönans vinge. Så varmt."*, 44 *"God natt, hönan. God natt, kycklingarna."*, 25 *"En, två, tre, fyra, fem, sex, sju, åtta. Åtta stjärnor!"* |

Raderna, uppslaget och rörelserna nedanför är den första versionen i boken. Timmesversionen (grind 7) planeras om när filmen är godkänd.

En godnattbok i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)) på gården ur [075](../075-leoparden-matar-djuren-i-boken/manus.md). **Ingen huvudfigur och ingen sång.** Kritan säger god natt till en sak eller ett djur i taget och släcker deras ljus, och Malin berättar lugnt. Först en film på ca 10 min, sedan en timmesversion med nattljud (se *Timmesversionen*).

Idé 4 i [`usa-research-2026-12-17.md`](../../produktion/youtube/kanal-en/usa-research-2026-12-17.md) del 2. Formen är lånad från amerikanska "Goodnight …"-sagor och "non-stimulating bedtime stories" (30 min till 12 h): ett lugnt "god natt" i taget, långa tysta pauser och nattljud. Bara formen är lånad, inga figurer, sånger eller utseenden. Sanna valde **variant A, Kritan målar natten**, 2026-12-17 (de andra varianterna var fyra uppslag med fordon och djur varvat, och månens sken med ljudet först).

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-17 (*"Ja, grind 2"*) | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ 2026-12-17 (*"Ja, lykta 1 och A"*): lyktan tagning 1, sovläge A | [`bildlista.md`](bildlista.md), `grind2/` |
| 3 · Röst | ✅ godkänd av Sanna 2026-12-17 (*"Ja, grind 4"*): tagning 1 (Eleven v4, Malin, hela manuset i ett, 75 s), 23 och 29 ur tagning 2 (lugnare, *"gården"* tydligare). 30 filer, 69 s röst, −18 LUFS | [`ljud/provlyssna-093-rost.m4a`](ljud/provlyssna-093-rost.m4a), `assets/ljud/roster/god-natt-bondgarden-i-boken/`, tagningarna och `normalisera.py` i `produktion/ljud-original/roster/god-natt-bondgarden-i-boken/` |
| 4 · Ljud | förslag 2026-12-17: allt ur ljudbanken utom nattmattan (två Openverse-kandidater, inte nedladdade) | [`ljud-effekter.md`](ljud-effekter.md), [`ljud/provlyssna-093-ljud.m4a`](ljud/provlyssna-093-ljud.m4a) |
| 5 · Animatik | ✅ godkänd av Sanna 2026-12-17 (*"Ja, grind 6"*): 48 stillbilder, 5:09 med rösten och ljuden, vilor 15–20 s, glidningar 4 s | [storyboard/animatik.mp4](storyboard/animatik.mp4), [kontaktark](storyboard/kontaktark.jpg), [storyboard.md](storyboard/storyboard.md) |
| 6 · Scenen | 6b omtagen 2026-12-17 (se *Omtaget*); QA-fixar 2026-12-18: kycklingarna under hönans vinge (vingen breder ut sig, de sjunker ner i höet), natten mörknar i stället för att ljusna sist, inget ladtak i stjärnbilderna, hönans z ovanför kammen, kon sover vidare när lammet kommer, och vid ladan bara klicket (Malins "Kritan släcker den sista lampan. Klick." borta, 3:24). 2026-12-18 em: inget klick alls (Sanna: *"remove klick"* vid 0:34): Malin säger bara "Kritan släcker lampan." (`08-kritan-slacker-lampan.m4a`), inget klickljud vid lamporna; hönans lampa lyser upp hönan och kycklingarna med ett varmt punktljus (*"a bit dark, the light should light up more"*, 2:07). Förhandsvisning `--snabb` ⏳ väntar på Sanna | [film/avsnitt-093.mp4](film/avsnitt-093.mp4), [scener/garden/garden.js](scener/garden/garden.js) |
| 7 · Timmesversionen | inte börjad | *Timmesversionen* nedan |

## Kort

| | |
|---|---|
| **Titel** | God natt, bondgården i boken (avsnitt 93) |
| **Pärm och siluett** | **nattblå** pärm (förslag `#2F3A6B`, inte 079:s lila eller 073:s mörkblå), siluetten är **månen** |
| **Figurer (3, statister)** | **kon**, **grisen** och **lammet**, alla ur 075. Ingen leopard, ingen riggad figur |
| **Saker** | **traktorn** ([`traktor-gron-v2`](../../rekvisita/traktor-gron-v2.md)), **ladugården** (075), **månen** (`manen` ur 073) |
| **Plats (1)** | bondgården i boken på kvällen, **ett uppslag**, ingen sidvändning. Kameran glider mellan fem stopp |
| **Kritan** | ritar inget nytt, utan **färgar varje varmt sken nattblått** (lampan släcks) och sätter en stjärna på himlen |
| **Kärna** | Solen går ner och alla på gården ska sova. Fem god natt, ett i taget: traktorn kör hem, kon lägger sig, grisen rullar ihop sig, lammet lägger sig bredvid kon, och sist ladugårdens fönster. Varje gång släcker kritan ett ljus och tänder en stjärna. Till sist räknas de fem stjärnorna och månen lyser |
| **Känslan** | Lugnt och mysigt, ingen spänning, inga frågor att svara på. Allt blir långsamt mörkare, aldrig svart |
| **Musik** | ingen ny. Bokens E (`kritans-bok.m4a`) i intro och slut, nattljud under resten |

## Så skiljer den sig

| Avsnitt | Det som fanns där | Här |
|---|---|---|
| 079 (pausad) | leoparden bär en lykta till hönan, grisen och lammet, en kyckling i hatten, en pinne som knäcker | ingen huvudfigur, ingen lykta, inga överraskningar. Kritan släcker ljusen. **Likt:** grisen och lammet sover, *"God natt, …"* |
| 026, 040, 056 | en figur gör sig i ordning, sedan släcks lampan på *"natt"* | fem som somnar, en lampa per god natt |
| 075–077 | ljudet först, gissa vem det är | ingen gissning. Ljudet först finns kvar, men Malin säger direkt vem det är |
| 073 | kritan ritar månen och ett täcke | månen finns redan, kritan tänder stjärnor |

## Varje stopp

Alla fem stopp har samma form, så att barnet känner igen den och kan slappna av. Rörelsen kommer alltid först och Malins replik efteråt.

1. Kameran glider fram till stoppet, 5–6 s med bara nattljud.
2. Djurets eller sakens ljud hörs lågt **först**, sedan säger Malin hej.
3. Djuret gäspar eller gör sin rörelse **först**, sedan repliken.
4. Djuret lägger sig, **liggande** på sidan med slutna ögon, sedan repliken.
5. Kritan kommer in uppe till höger och färgar skenet nattblått inifrån och ut (`lampa-klick`), sedan *"Kritan släcker lampan. Klick."*
6. En stjärna tänds ovanför (`tindra`) och himlen blir ett steg mörkare, sedan *"God natt, …"*.
7. **Vila 15–20 s:** djuret andas, zzz flyter upp, nattljud, kameran står nästan still. Ingen replik.

Varje stopp har sin egen lilla vändning, så att filmen inte blir en mall: traktorns lampor och motorn som tystnar, kons gäspning, grisen som blir en boll, lammet som går till kon, och ladugårdens fönster som är det sista ljuset.

## Uppslaget – korten

Allt på ett uppslag, bakifrån och fram. Kameran visar ett stopp i taget i halvbild och glider mellan dem.

| Kort | Bild | Finns? |
|---|---|---|
| Himlen | rosa vid horisonten → blå → nattblå i fem steg (en per god natt), aldrig svart | kod |
| Månen | `manen` ur 073, uppe till vänster, syns från början och lyser starkare för varje steg | finns |
| Stjärnorna | fem stjärnor som klistermärken, en per god natt. Platserna är bestämda så att de bildar en båge över gården | kod (som 073:s) |
| Kullarna, solen | 075:s. Solen sjunker bakom kullen på rad 03 | finns |
| Ladugården | 075:s, med **ett fönster** som lyser varmt gult | finns. Fönstrets sken i kod |
| Staketet, höstacken, tråget | 075:s | finns |
| Traktorn | `traktor-gron-v2` i delar som i 082 (kaross, hjul). **Två strålkastare** med sken i kod | finns |
| Kon, grisen, lammet | 075:s kort, plus **sovande lägen** (liggande, ögonen slutna) | finns, sovlägena är nya (prov P1) |
| Stallampan, lyktan vid staketet, lampan över tråget | små hängande lampor, en per djurstopp, med varmt sken | **ny** (en lampa i Flow, används tre gånger) |
| Halmbädden | av 075:s `hotuss` och `hostack` (som i 079) | finns, byggs ihop |

## Så rör det sig

| Rörelse | Hur |
|---|---|
| Kvällen | Solen sjunker bakom kullen på rad 03. Himlen blir ett steg mörkare vid varje god natt. Alla kort ska gå att läsa även när den sista lampan är släckt |
| Kameran | lugna glidningar (`glid`, 4–6 s) mellan stoppen, aldrig klipp. I vilan driver den några pixlar (`settle`) |
| Kritan släcker | kritan kommer in uppe till höger, färgar skenet nattblått inifrån och ut med vaxkorn på 1,5 s, svajar och flyger ut. Allt via `verktyg/kritan-ritar.js` |
| Stjärnan | poppar upp mjukt på 0,4 s, glimtar en gång och står sedan och tindrar långsamt |
| Traktorn | kör in från vänster längs kullen i gångfart, hjulen rullar, stannar framför ladugården. Motorljudet tystnar, traktorn sjunker 2 px som när den vilar |
| Kon | gäspar (stor O-mun), lägger sig långsamt på sidan i halmen, ögonen sluts |
| Grisen | lägger sig i höet och drar ihop sig till en rund form, svansen sist. Snarkar lågt i vilan |
| Lammet | går från staketet till kon i små steg, inga hopp, lägger sig tätt intill kon. Kon öppnar ena ögat och blundar igen |
| Ladugården | fönstret lyser som det sista ljuset. Kritan färgar det nattblått, och då är bara månen kvar som lyser |
| Alla sover | **liggande**, aldrig stående, andas långsamt (period 4 s), zzz flyter upp var 6:e s |
| Räkningen | kameran glider ut till helbild, och stjärnorna glimtar en i taget på *"En, två, tre, fyra, fem"* med ett klistermärke var |

**Prov i grind 2:** P1 kon, grisen och lammet liggande (riggarna eller Flow-bilder) · P2 kvällsljuset i alla fem steg, så att inget blir för mörkt · P3 kritan som färgar ett sken nattblått.

## Rader

| # | Bild (en rörelse) | Malin säger | Ljud |
|---|---|---|---|
| **Öppningen** | | | |
| 01 | Skrivbordet, den stängda nattblå boken med månen i siluett | En bok! | musik E |
| 02 | Pärmen slås upp, korten fälls upp i varmt kvällsljus. Repliken när allt står uppe | Titta, solen går ner på bondgården. *(ny tagning 2026-12-17)* | `prassel-tyg`, `pop` |
| 03 | Solen sjunker bakom kullen **först** | Nu ska alla på gården sova. *(klippt ur förra tagningen)* | fågelkvitter tonar ut, `syrsor-slinga` tonar in |
| 04 | Kritan flyger in, svajar mitt i uppslaget och flyger ut | Kritan hjälper till att säga god natt. | `glimt` |
| **Stopp 1 · Traktorn** | | | |
| 05 | Kameran glider till vänster. Motorljud långt bort **först** | Hör du? Brum, brum … | traktormotor lågt |
| 06 | Traktorn kör in längs kullen, lamporna lyser | Där är traktorn. Traktorn kör hem. | traktormotor |
| 07 | Traktorn stannar framför ladugården, motorn tystnar **först** | Traktorn stannar. Nu är motorn tyst. | motor stannar |
| 08 | Kritan färgar strålkastarna nattblå | Kritan släcker lampan. Klick. | `lampa-klick` |
| 09 | Stjärna 1 tänds, himlen steg 1 | God natt, traktorn. | `tindra` |
| – | Vila 15 s | – | `syrsor` |
| **Stopp 2 · Kon** | | | |
| 10 | Kameran glider till halmbädden under stallampan. Kon säger mu lågt **först** | Där är kon. Hej, kon. | `mu` lågt |
| 11 | Kon gäspar **först** | Oj, vad kon gäspar. Kon är trött. | `gaspning` |
| 12 | Kon lägger sig på sidan och blundar **först** | Kon lägger sig i halmen. | `prassel-tyg` lågt |
| 13a | Kritan färgar stallampans sken nattblått | – *(bara klicket, Sanna 2026-12-17)* | `lampa-klick` |
| 13 | Stjärna 2, himlen steg 2 | God natt, kon. Sov gott. | `tindra` |
| – | Vila 18 s, kon andas | – | `syrsor` |
| **Stopp 3 · Grisen** | | | |
| 14 | Kameran glider till höet vid tråget. Grisen nöffar lågt **först** | Och där är grisen. Hej, grisen. | `noff-sot` lågt |
| 15 | Grisen rullar ihop sig till en boll **först** | Grisen rullar ihop sig i höet. Som en liten boll. | `prassel-tyg` lågt |
| 16a | Kritan färgar lampan över tråget nattblå | – *(bara klicket)* | `lampa-klick` |
| 16 | Stjärna 3, himlen steg 3 | God natt, grisen. Sov gott. | `tindra` |
| – | Vila 18 s, grisen snarkar lågt | – | grissnark lågt, `syrsor` |
| **Stopp 4 · Lammet** | | | |
| 17 | Kameran glider till staketet och lyktan. Lammet bräker lågt **först** | Och där är lammet. Hej, lammet. | `ba-gullig` lågt |
| 18 | Lammet gäspar **först** | Lammet gäspar. Ett litet gäsp. | `gaspning` kort |
| 19 | Lammet går till kon och lägger sig tätt intill henne **först** | Lammet vill sova bredvid kon. Så mysigt. | små steg |
| 20a | Kritan färgar lyktans sken nattblått | – *(bara klicket)* | `lampa-klick` |
| 20 | Stjärna 4, himlen steg 4 | God natt, lammet. Sov gott. | `tindra` |
| – | Vila 18 s, kon och lammet andas | – | `syrsor`, `uggla` långt bort |
| **Stopp 5 · Ladugården** | | | |
| 21 | Kameran glider till ladugården, fönstret lyser | Nu är det bara ladan kvar. | – |
| 22 | Kritan färgar fönstret nattblått | Kritan släcker den sista lampan. Klick. | `lampa-klick` |
| 23 | Stjärna 5, himlen steg 5 (nattblå, inte svart) | God natt, ladan. | `tindra` |
| **Stjärnorna** | | | |
| 24 | Kameran glider ut till helbild, alla sover | Titta, stjärnorna lyser. | `syrsor` |
| 25 | Stjärnorna glimtar en i taget, ett klistermärke var | En, två, tre, fyra. Fyra stjärnor! | `glimt` × 5 |
| 26 | Samma, stjärnorna tindrar | En stjärna för var och en som sover. | – |
| 27 | Kameran glider långsamt över de sovande | Nu sover alla på gården. | – |
| 28 | Månen lyser upp lite **först** | Och månen lyser hela natten. | `tindra` |
| 29 | Helbild, stilla | God natt, gården. | – |
| 30 | Samma | Sov gott. | – |
| – | Vila 20 s, bara nattljud | – | `syrsor`, `uggla` |
| 31 | Kameran glider ut, korten fälls ner, pärmen stängs, kritirisen. Ingen figur skuttar ut | – | `prassel-tyg`, `landa-mjuk`, musik E |

## Gissa, lära, lugnt

- **Gissa:** ingen. Det är en godnattfilm, barnet ska bara titta och lyssna.
- **Lära:** solen går ner på kvällen, djuren sover liggande, räkna till fem **en** gång (*rakning-invavd*), traktorn vilar också.
- **Visa, vänta, säg:** ljudet före hej, gäspningen före *"trött"*, liggandet före *"lägger sig"*, kritan före *"Klick"*.
- **Upprepning:** *"Kritan släcker lampan. Klick."* fyra gånger, *"God natt, … Sov gott."* vid varje djur.
- **Lugnt:** `GLES` 1,7 s (som 075), vila 15–20 s efter varje god natt, inga plötsliga ljud, ingen [excited]. "Slow paced" och "low stimulation" stämmer för den här filmen.

## Malins repliker

30 repliker i [`rost.txt`](rost.txt), **Eleven v4** (`eleven_v4`, sv), stability 0,5, similarity 0,75, **en hel tagning** som delas vid pauserna. *"Kritan släcker lampan. Klick."* (08) spelas in en gång och används fyra gånger. Ingen viskning. *"En bok!"* finns redan i 075:s röstbank, men den spelas in igen i samma tagning så att rösten låter lika hela vägen.

## Nya saker (grind 2)

| Sak | Hur | Finns? |
|---|---|---|
| **Lyktan på stolpen** ([`lampa-stolpe`](../../rekvisita/lampa-stolpe.md), tagning 1) | Flow. Används tre gånger, en stolpe bredvid varje djur. Skenet och det släckta glaset i kod | ✅ klar |
| Sovande kon, grisen och lammet | riggarna i läge A: benen under kroppen, huvudet och öronen lite ner, ögonen slutna (`grind2/p1_sovande.py`) | ✅ valt |
| Fönstrets sken, strålkastarna, stjärnorna, himlen | kod | – |
| Ladugården, staketet, höstacken, tråget, halmen, kon, grisen, lammet | 075 | finns |
| Traktorn | `traktor-gron-v2` (082) | finns |
| Månen | `manen` (073) | finns |

## Ljud (grind 4)

| Ljud | Var | Finns? |
|---|---|---|
| **Nattmatta** 5–10 min (syrsor på en äng, mjuk vind) | under hela filmen och hela timmen | Openverse, CC0/BY. Tills dess `syrsor-1` (30 s) med överlappning |
| Traktormotor långt bort, och en motor som stannar | stopp 1 | Openverse. Annars 082:s traktorljud |
| Mjukt nattligt mu | stopp 2 | `mu` sänkt, eller Openverse |
| Grissnark, mjukt och kort | stopp 3 | samma som 079:s plan (Openverse) |
| `uggla-1–4`, `tindra`, `glimt`, `lampa-klick`, `gaspning`, `noff-sot`, `ba-gullig`, `prassel-tyg`, `pop`, `landa-mjuk` | – | finns |
| Musik | bokens E i intro och slut (`musik.sh`) | finns |

**Inget tickande** (*tick-lagt*). Nattmattan ligger lågt under Malin, ca 0,15.

## Timmesversionen (grind 7)

Den byggs utan att rendera en minut i taget:

1. **0–10 min:** filmen ovan, utan prenumerera-kortet.
2. **10–60 min, "Gården sover":** sex loopar på 60 s, en per sovande stopp plus en helbild med alla stjärnorna. De renderas en gång (6 min rendering totalt). Allt i en loop går jämnt upp i 60 s: andningen 4 s, zzz 6 s, stjärnorna 10 och 12 s, och kameran glider fram och tillbaka på exakt 60 s. Line boil hålls på 2,5 px, och brusbildens nummer räknas modulo 360 (6 per sekund), så att loopen inte hoppar.
3. Varje loop upprepas 8 gånger med `ffmpeg -stream_loop`, med en mjuk toning på 3 s mellan looparna. Ingen kritövergång, den är för livlig här.
4. **Ljudet** byggs av ett litet skript: nattmattan med överlappning plus glesa, slumpade ljud (ugglan var 2–4 min, ett sömnigt mu eller bä ibland), så att det inte låter loopat. Det sänks sakta och tonas ut de sista 5 min. Ingen röst och ingen musik efter 10 min.
5. Prenumerera-kortet bara i 10-minutersfilmen, inte i timmen (den ska sluta tyst).

## Längd, uppskattad

30 repliker ≈ 70 s röst + luft 1,7 s × 31 rader ≈ 53 s + fem viloavsnitt ≈ 90 s + glidningar och rörelser ca 3:30 + öppning och stängning ca 40 s ≈ **7:30**. För att nå **ca 10 min** blir vilorna längre (25–30 s) och glidningarna lugnare. Det bestäms i animatiken, så att det inte känns segt.

## Regelkoll

- [x] Tre statister (kon, grisen, lammet), en plats, en ny sak (lampan)
- [x] Inga djurnamn i repliker eller filnamn
- [x] Alla repliker har tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*
- [x] Räkning en gång, avslutas med antalet
- [x] Inget läskigt: kvällen är blå och mjuk, aldrig svart, inga plötsliga ljud
- [x] Sovande djur ligger ner
- [x] Ingen ny musik
- [ ] **Avsteg: ingen huvudfigur.** Kritan och Malin bär filmen, djuren är statister. Kritan har inget ansikte och pratar inte
- [ ] **Avsteg: *"God natt"* i stället för hej då** (som 079), och inget hej då-samtal med en figur. Boken stängs utan att någon skuttar ut
- [ ] **Avsteg: ca 10 min** i stället för 3:15–5:00, med långa vilor

## Öppet (förslag i parentes)

1. **Titeln:** *God natt, bondgården i boken* eller *God natt, gården!* (Den första, samma form som de andra böckerna.)
2. **Engelska först eller svenska först?** Idén kommer från den amerikanska researchen. (Svenska först, enligt *engelska-bara-godkanda*.)
3. **Vaggvisan** `godnatt-vaggvisa` (20 s) i början av timmesdelen? (Nej, bara nattljud. 20 s i loop blir tjatigt.)

## Titlar (förslag)

```
God natt, bondgården 🌙 | Godnattsaga för små barn | Lilla Kritan
Goodnight, Farm 🌙🚜 | Slow Paced Bedtime Story for Toddlers | Tiny Crayon TV
Goodnight, Farm 🌙 1 Hour of Sleepy Farm Night Sounds | Low Stimulation Bedtime for Toddlers | Tiny Crayon TV
```
