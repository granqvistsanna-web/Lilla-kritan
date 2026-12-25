# Avsnitt 100 – Kulan rullar i boken

En **kedjereaktion** i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)): en kula rullar genom pop-up-boken, välter saker och startar nästa, och på vägen räknar vi och visar färger. Bara saker, ingen figur. Formatet är lånat från de stora kedjereaktionsfilmerna på amerikansk barn-YouTube (`produktion/youtube/kanal-en/usa-research-2026-12-17.md`, idé 5), inga figurer, sånger eller utseende därifrån. Ingen gör det här i papper.

Idé: research 2026-12-17. Sanna valde variant A (*"Vi kör variant A, Kulan rullar i boken"*) bland tre banor, godkände 15 s-provet (*"Ja, bygg vidare"*). Raderna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 0 · Variant | ✅ Sanna 2026-12-17: variant A | sessionens förslag (A, B, C) |
| Prov · rörelsen | ✅ Sanna 2026-12-17 (*"Ja, bygg vidare"*): kulan, fem brickor, gungbrädan, handtajmat | `produktion/three-rum/popupbok/kedja-prov/` |
| 1 · Manus | ✅ Sanna 2026-12-17 (*"Ja, godkänt"*), med bron kvar | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ Sanna 2026-12-17 (*"Use 099's bridge"*): träbron `bro-tra` från 099, inget nytt. Kulans väg går över bågen (mäts ur urklippet i animatiken) | [`bildlista.md`](bildlista.md) |
| 3 · Röst | ⏳ inspelad 2026-12-17 (Eleven v4, Malin, hela manuset i en tagning, 61 s), delad i 32 filer. 06–08 omklippta samma dag: *"Wiii!"* låg i början av 08 och slutet av *"Putt!"* i början av 07. Whisper-koll: alla rader stämmer. Väntar på Sanna | `produktion/ljud-original/roster/kulan-rullar-i-boken/tagning-1.mp3`, [`ljud/provlyssna-100-rost.m4a`](ljud/provlyssna-100-rost.m4a) |
| 4 · Ljud | inte börjad (alla finns utom brickornas toner, se nedan) | – |
| 5 · Animatik | ⏳ 2026-12-17: 43 stillbilder i three.js-boken, 1:57 utan intro och outro, med rösten och manusets ljud. **Väntar på Sannas granskning:** Sanna bad att scenen (grind 6) påbörjas innan animatiken är formellt godkänd. Ett avsteg: den blå brickan vilar mot gungbrädan medan vi räknar och trycker ner den på rad 20 | [`storyboard/storyboard.md`](storyboard/storyboard.md), [kontaktark](storyboard/kontaktark.jpg), `storyboard/animatik.mp4`, feedbacksidan #100 |
| 6 · Scenen | ⏳ omgång 2, 2026-12-17 kväll, efter Sannas feedback (se *Feedback 2026-12-17* nedan): **ingen bok**, en hel scen som i Kritans musik (`scener/boken/landet.js`, samma värld som kedjeprovet), titeln i himlen, ny 3D-hink och ett nytt avslut med knapp och stor klocka (Sculta), kritringen runt kulan sist. Raderna i `scener/boken/rader.mjs`. `--kontroll`: inga fel. `--snabb` på feedbacksidan #100. Väntar på Sanna | `scener/boken/` (`boken.js`, `landet.js`, `rader.mjs`, `bana.mjs`), `produktion/sculta/hink/`, `produktion/sculta/klockstolpe/`, `film/satt-ihop.sh` |

**Läge 2026-12-25:** ny version med slät benvit bakgrund (`neutral`), tunnare vita kanter och målat trä, ihopsatt som förhandsvisning i `film/avsnitt-100-neutral.mp4` (scenen `--snabb`, 960×540). **Parkerad av Sanna 2026-12-25** (*"lets park this video in archive for now"*), i arkivet på feedbacksidan #100. `film/avsnitt-100.mp4` är den gamla gröna versionen och ska inte laddas upp. Om den tas upp igen: Sannas granskning, sedan slutrendering av scenen.

## Feedback 2026-12-17 (scenen, grind 6)

| Tid | Sanna | Gjort |
|---|---|---|
| 0:31 | *"lets not have a book here, just like a scene like kritans musik"* | Ingen bok, pärm eller bord. En sömlös värld som 093 och Kritans musik (`landet.js`): ren blå himmel, solen, få moln, två rader långa kullar, gräset ut ur bild, bäcken genom hela landskapet. Introt: titeln *Kulan rullar* bokstav för bokstav i himlen och kameran åker ner; *"En bok!"* (01) utgår. Slutet: kritringen runt kulan i stället för att boken stängs |
| 1:12 | *"set clock elsewhere, maybe another style of clock"* | Väckarklockan (045) borta. En **klockstolpe**: blå stolpe med arm, en stor gul klocka med kolv, och en röd knapp vid foten |
| 1:27 | *"generate new bucket in 3d too"* | Ny hink i 3D (Sculta, `produktion/sculta/hink/`), rosa så att den skiljer sig från den gula klockan och den blå bollen. Låg (0,1 m) så att bollen syns i den, handtaget fällt bakåt så att bollen faller rakt ner |
| 1:44 | *"maybe the clock should be big and center or change to a bell thats ringing trigger somehow on ball going in bucket, maybe ball press a button which trigger clock - idk"* | **Förslag:** hinken står på knappen. Bollen landar i hinken, hinken trycker ner knappen (klick) och den stora klockan svänger och ringer direkt, ett ding varje gång kolven slår. Klockan ringer *innan* Malin säger *"Hör du?"*, och i närbild på *"Klockan ringer! Ding, ding!"*. *"Plopp! Rakt i hinken."* (20) utgår, eftersom klockan ringer i samma ögonblick som bollen landar. *"Oj! Bollen flög!"* sägs medan bollen flyger |

## Feedback 2026-12-23 (scenen, grind 6, omgång 3)

| Sanna | Gjort |
|---|---|
| *"maybe we should try less white outline and no green nature bg, just a plain off white bg, something very neutral like beige horisont?"* | **Prov, väntar på Sanna.** Ingen grön dal: `landet(…, { neutral: true })` ger en ljus beige botten med svagt kritkorn som tonar bort i en benvit himmel (`#FAF6EC`). Inga kullar, träd, tulpaner, sol eller moln. Bäcken är kvar (den är kulans problem) men utan vit kant, bara den ljusblå stranden. De vita kanterna är halverade (`kant3d(DOF, 0.5)`, ringen runt kulan och bollen, brickornas ram), kulans radie mot banan (`RK`) och kritans kulbild följer den tunnare kanten. Skuggorna neutralt gråbruna, vinjetten grå och 0,08. `--kontroll`: inga fel. Den gröna dalen finns kvar i `landet.js` (`neutral: false`) |
| *"may draw a slight horisont hill beige element for some slight depth?"* | En lång, låg beige kulle vid horisonten (`landet.js`, neutral): ingen kant, krönet beige (`#E8DDC9`) och foten i disets färg, så att den stiger ur diset utan linje mot marken |
| *"polish textures of items"* | Sakerna är **målat trä** som träleksakerna i sandlådan (godkänt 2026-12-18): kritfärg med svag ådring (0,07), lagd från sidan (`traUv`), i stället för de randiga kritstrecken. Gäller rutschkanan, brickorna (framsida och kanter i samma skala), gungbrädan, hinken och klockstolpen (klockan och stolpen hade ingen yta alls). Klockans profil är rundad i Sculta (26 punkter i stället för 8, `klockstolpe.sculta`), så att konturen inte är kantig i närbild |

## Kort

| | |
|---|---|
| **Titel** | Kulan rullar i boken (avsnitt 100) |
| **Engelsk titel** | *Marble Chain Reaction in a Pop-Up Book! 🔴 Learn Colors and Count to 5 for Toddlers* |
| **Pärm och siluett** | **röd** pärm (`#E8483B`), siluetten är **kulan** (en rund cirkel med en rand) |
| **Figur** | **ingen.** Kritan är den som gör något: ritar kulan och bron och puttar kulan två gånger. *(Valfritt: musen tittar fram bakom klockan när den ringer och klappar, som befintlig statist. Inte med som standard.)* |
| **Plats (1)** | **gräsmattan vid kullarna**, ett uppslag: himlen, kullarna och två träd ur provet, en blå bäck tvärs över uppslaget, och banan från vänster till höger |
| **Sakerna, i ordning** | den röda **kulan** (kritan ritar den) → den gula **rutschkanan** → **bäcken** → **bron** (kritan ritar den) → fem **brickor** (röd, orange, gul, grön, blå) → **gungbrädan** → den blå **bollen** → den gula **hinken** → **ringklockan** |
| **Kritans teckningar (2)** | **kulan** högst upp på rutschkanan, och **bron** över bäcken |
| **Kärna** | Kritan ritar en kula och puttar den. Kulan rullar ner för rutschkanan men stannar vid bäcken. Kritan ritar en bro, och kulan rullar över. Brickorna välter en i taget, den sista slår ner gungbrädan, bollen flyger och landar i hinken, och hinken stöter till klockan, som ringer. Sedan en gång till, sakta, med färgerna. |
| **Känslan** | Barnet ser varje sak välta och hinner gissa vad som händer sedan. Lugnt, inga snabba klipp, ljudet berättar |
| **Musik** | ingen ny. Bokens E (`kritans-bok.m4a`) i intro och slut. Ingen musik under banan, så att ljuden bär |

## Så skiljer den sig

| Avsnitt | Det som fanns där | Här |
|---|---|---|
| 062–065 | ett djur i boken, problemet är djurets | ingen figur. Problemet (bäcken) är kulans, och hjälpen (bron) är kritans |
| 075 | äpplen faller, studsar och rullar (rotation = sträckan / radien) | samma rullning, men hela filmen är rörelsen |
| 099 Dinon och ägget | ägget rullar, kritan ritar en bro över sjön | **samma hjälp (en bro).** Se Öppet 1 |
| Gissa teckningen (rutschkana, gungbräda) | kritan ritar saken | sakerna står uppe från början och är banan |

## Uppslaget – korten

| Kort | Bild | Finns? |
|---|---|---|
| Himlen, kullarna, solen, molnen, två träd | `popupbok/bilder/` (som provet) | finns |
| Gräsmattan | `mark()` som provet | kod |
| **Bäcken** tvärs över uppslaget, mellan rutschkanan och brickorna | blå vattenremsa med ljusa glimtar, ligger platt på sidan | kod |
| **Kulan** | röd med gula ränder, vit kant (provet) | kod |
| **Rutschkanan**, längst till vänster | `rutschkana-gul` (Gissa teckningen) | finns |
| **Bron** över bäcken | träbron från 099 (låg båge, räcke), kritan ritar den | finns: `bro-tra` |
| **Fem brickor** | tjocka papperskort i fem färger med vit kant (provet) | kod |
| **Gungbrädan** | `gungbrada` (plankan och triangeln, provet) | finns |
| **Bollen** | blå med vit rand, vit kant (provet) | kod |
| **Hinken**, på knappen till höger om gungbrädan | rosa 3D-hink (Sculta, `produktion/sculta/hink/`) | ny 2026-12-17 |
| **Klockstolpen** med knappen och den stora klockan | 3D (Sculta, `produktion/sculta/klockstolpe/`, `rigg.json`) | ny 2026-12-17, väntar på Sanna |

## Så rör det sig

Allt är handtajmat som i provet (`kedja-prov/kedja.js`): inget går genom något, kontakten räknas varje bildruta.

| Rörelse | Hur |
|---|---|
| Kritan ritar kulan | högst upp på rutschkanans topp, konturen i ett drag, gisspaus 3 s, fylls i inifrån (`kritan-ritar.js`) |
| Kulan vickar | 0,6 s fram och tillbaka på stället (anticipation), kritan kommer in från höger |
| Kritan puttar | spetsen nuddar kulan lätt (0,3 s) och drar sig tillbaka. Kulan börjar rulla **efter** nudden |
| Ner för rutschkanan | kulan följer rännans kant i rutschkanans bild (mätt ur urklippet), fortare nedåt, svänger ut på gräset |
| Stannar vid bäcken | rullar allt långsammare, stannar 0,05 före vattnet, vickar en gång. Paus 1 s |
| Kritan ritar bron | över bäcken framför kulan, gisspaus 3 s, fylls i och fälls ner på plats (`pop`) |
| Kritan puttar igen | samma nudd. Kulan rullar upp på bron, över och ner |
| Brickorna | som provet: kulan slår till den röda brickan och studsar tillbaka en aning, brickorna välter en i taget ca 0,3 s isär och lutar sig mot varandra |
| Gungbrädan | den blå brickan slår ner plankans vänstra ände, plankan studsar lite |
| Bollen flyger | en båge med toppen inne i bild (provet), **landar i hinken**: ner bakom hinkens framkant, `plopp` |
| Hinken och klockan | hinken vickar till (±6°) och stöter i ringklockan, som skakar ±4° och ringer i 1,5 s (045). Ingen förflyttning |
| Räkningen i efterhand | kameran åker längs brickorna, en bricka i taget glimtar, och en siffra i krita (1–5) dyker upp ovanför den, med en stigande ton per tal |
| En gång till, sakta | allt nollställs med ett kritsvep över uppslaget, banan körs i halv fart, och kameran följer kulan lågt i sidled. Varje sak glimtar när Malin säger färgen |
| Hej då | varje sak glimtar på sitt ord, kulan sist, och boken stängs |

## Rader

| # | Bild (en rörelse) | Malin säger | Ljud |
|---|---|---|---|
| 01 | Den stängda röda boken med kulan i siluett på pärmen | En bok! | `glimt-1` |
| 02 | Pärmen slås upp, korten fälls upp. Kameran glider längs banan, från rutschkanan till klockan | Titta, en lång bana! | `prassel-tyg-1`, `pop-1` |
| 03 | Rutschkanans topp. Kritan ritar en cirkel. **Gisspaus 3 s** | Kritan ritar något runt. Vad blir det? | `krita-ritar-1` |
| 04 | Kulan fylls i, glimtar | En kula! En röd kula. | `glitter-1` |
| 05 | Kulan står stilla på toppen | Var ska kulan rulla? | – |
| 06 | Kulan vickar, kritan nuddar den **först** | Putt! | `knack-1` lågt |
| 07 | Kulan rullar ner för rutschkanan, kameran glider med | Ner för rutschkanan. Wiii! | `glid-1`, `rull-1` |
| 08 | Kulan rullar ut på gräset, saktar in och stannar vid bäcken. Vickar. **Paus 1 s** | Oj! Kulan stannade vid bäcken. | `porl` lågt |
| 09 | Kulan och vattnet, närbild | Hm … hur kommer kulan över? | – |
| 10 | Kritan kommer och ritar en planka över vattnet. **Gisspaus 3 s** | Titta! Kritan ritar något långt. | `krita-ritar-2` |
| 11 | Bron fylls i och fälls ner på plats | En bro! | `glitter-1`, `pop-1` |
| 12 | Kritan flyger ut uppe till höger | Tack, kritan! | – |
| 13 | Kritan kommer tillbaka och nuddar kulan **först** | Putt! *(06)* | `knack-1` lågt |
| 14 | Kulan rullar upp på bron, över och ner | Kulan rullar över bron. | `rull-1`, `tra-knarr-1` lågt |
| 15 | Kulan rullar mot brickorna. Kameran står still i halvbild. **Gisspaus 3 s** medan kulan närmar sig | Vad händer nu? | `rull-1` |
| 16 | Brickorna välter en i taget, ingen röst. **Paus 1 s** efter den sista | Oj! Alla ramlade! | `knack-1`–`3` |
| 17 | Kameran åker tillbaka till den röda brickan | Ska vi räkna? | – |
| 18 | Brickorna glimtar en i taget, siffran 1–5 ovanför | Ett, två, tre, fyra, fem! | xylofon C–G (Openverse) |
| 19 | Alla fem glimtar | Fem brickor! | `glitter-1` |
| 20 | Den blå brickan har slagit ner gungbrädan, bollen flyger i en båge. **Paus 1 s** efter landningen | Oj! Bollen flög! | `klonk-1`, `boing-1` |
| 21 | Bollen ner i hinken | Plopp! Rakt i hinken. | `plopp-1` |
| 22 | Hinken vickar till och stöter i klockan. Klockan ringer **först** | Hör du? | `ringklocka` |
| 23 | Klockan skakar och ringer, närbild | Klockan ringer! Ding, ding! | `ringklocka` |
| 24 | Kritsvep över uppslaget, allt står på sin plats igen | En gång till? Sakta … | `skrrrrt-kort-1` |
| 25 | Kulan rullar sakta ner för rutschkanan (halv fart), glimtar | Den röda kulan. | `rull-1` lågt |
| 26 | Rutschkanan glimtar när kulan lämnar den | Den gula rutschkanan. | – |
| 27 | Över bron, brickorna välter sakta, varje bricka glimtar på sin färg | Röd, orange, gul, grön … blå! | `knack-1`–`3` lågt |
| 28 | Bollen flyger sakta och landar i hinken | Och den blå bollen. | `boing-1`, `plopp-1` |
| 29 | Hela uppslaget, klockan ringer kort | Åh, vilken rolig bana! | `ringklocka` kort |
| 30 | Kameran lugnt ut till hela banan | Då säger vi hej då. | – |
| 31 | Brickorna glimtar | Hej då, brickorna! | `glimt-1` |
| 32 | Bollen glimtar i hinken | Hej då, bollen! | `glimt-1` |
| 33 | Kulan glimtar och vickar en gång | Och hej då, kulan! Vi ses! | `glimt-1` |
| 34 | Boken stängs (`SLUTET`) | – | `prassel-tyg-1`, `landa-mjuk-1` |

## Gissa, lära, lugnt

- **Gissa (tre gånger, 3 s):** kulan (rad 03), bron (rad 10) och vad som händer när kulan når brickorna (rad 15). Klockan hörs innan Malin säger det (rad 22). Aldrig *"Vad kan det vara?"*.
- **Lära:** räkna till fem **en** gång, i efterhand med en siffra per bricka (rad 18). Färgerna **en** gång, i omtagningen (rad 25–28), en sak i taget när den syns.
- **Visa, vänta, säg:** kritan nuddar före *"Putt!"*, kulan har stannat före *"stannade vid bäcken"*, brickorna välter utan ord, bollen har landat före *"Bollen flög"*, klockan ringer före *"Hör du?"*.
- **Lugnt:** `GLES` 1,1 s. Brickorna ca 0,3 s isär, kameran glider mellan närliggande vyer, omtagningen i halv fart. Mattan `skog-lugn` lågt.
- **Kompisar hjälper:** kritan ritar bron och puttar kulan.

## Malins repliker

32 repliker i [`rost.txt`](rost.txt), **Eleven v4** (`eleven_v4`, sv), stability 0,5, similarity 0,75, hela manuset i en tagning, delad vid pauserna. *"Putt!"* används två gånger.

## Ljud (grind 4)

Ur ljudbanken: `rull-1` (kulan), `glid-1` (rutschkanan), `porl` (bäcken), `knack-1`–`3` (brickorna), `klonk-1` (gungbrädan), `boing-1`, `studs`, `plopp-1`, `ringklocka`, `glitter-1`, `glimt-1`, `pop-1`, `krita-ritar`, `skrrrrt-kort-1`, mattan `skog-lugn-1`. **Nytt:** fem xylofontoner C–G till räkningen, `xylofon/xylofon-c` … `-g` (CC0, sgossner på Freesound via Openverse, 2026-12-17; d–f är c stämd upp).

## Längd, uppskattad

32 repliker ≈ 55 s röst + luft 1,1 s × 34 rader ≈ 37 s + gisspauser 3 × 3 = 9 s + pauser efter det oväntade 3 s + banan första gången ca 25 s + räkningen ca 6 s + omtagningen i halv fart ca 30 s + öppning och stängning 15 s ≈ **3:00**. Med feedback räkna med **3:30–4:00**.

## Regelkoll

- [x] Ingen figur, en plats. Saker är inte figurer
- [x] Inga djurnamn
- [x] Alla repliker har tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*, ingen tack-fråga, inga tomma medhåll, inga utdragna ord (*"Wiii!"* är kort)
- [x] Räkning en gång, i efterhand, avslutas med antalet (*"Fem brickor!"*)
- [x] Inget läskigt: inget går sönder, inget faller ner från boken
- [x] Inget går genom något: kontrollen i 3D (`--kontroll`) och täta bilder runt rutschkanans fot, bron, varje bricka, gungbrädan, hinken och klockan
- [ ] **Avsteg från `format/kritans-bok.md`:** ingen pratande figur, och hej då-steg 2 (frågan till djuret) utgår. Ingen *"Djuren hittar på"*-figur behövs

## Öppet (förslag i parentes)

1. ~~Bron finns också i 099.~~ Beslut: samma träbron i båda (Sanna 2026-12-17).
2. **Musen som tittar på**, bakom klockan när den ringer. (Nej, inte i första versionen.)
3. **Omtagningen i halv fart** gör filmen ca 30 s längre. (Behåll den: den bär färgerna och passar "slow paced".)
4. **Engelska:** EN-versionen kommer efter att den svenska är godkänd (*engelska-bara-godkanda*), med titeln ovan.
