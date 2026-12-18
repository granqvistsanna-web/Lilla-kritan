# Avsnitt 091 – Hunden bygger en lekplats

Piloten för **Kritans fordon** ([`format/kritans-fordon.md`](../../format/kritans-fordon.md)), en bok i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)). Ett uppslag, hunden och fyra fordon som statister (till 18/12 leoparden och tre fordon). Ingen sång.

Idé: Sanna 2026-12-17 (*"kan man komma på ett nytt recept som är typ om fordon där man kan lära sig om olika fordon"*, *"Ja, skriv receptet"*, *"Ja, skriv manuset"*). Raderna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt 2026-12-17 (*"Godkänn, bygg scenen"*) | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ godkänt 2026-12-17: fordonen (tagning 3), riggade, stillbilderna P1–P3 | [bildlista.md](bildlista.md), `grind2/rorelseprov.mp4`, `grind2/stillbilder.jpg` |
| 3 · Röst | ✅ godkänt 2026-12-17: hela manuset i en tagning (Eleven v4, 80 s), delad i 37 filer | [`ljud/provlyssna-091-rost.m4a`](ljud/provlyssna-091-rost.m4a), `assets/ljud/roster/leoparden-bygger-en-lekplats-i-boken/`, tagningen i `produktion/ljud-original/roster/leoparden-bygger-en-lekplats-i-boken/` |
| 4 · Ljud | ✅ godkänt 2026-12-17: inga nya ljud, allt ur ljudbanken; motorerna ur bussen, brandbilen och brum | [`ljud/provlyssna-091-ljud.m4a`](ljud/provlyssna-091-ljud.m4a) + `.txt` |
| 5 · Animatik | ✅ godkänd 2026-12-17: 44 bilder, 3:15.5, med rösten och ljuden från grind 3–4 | [storyboard/animatik.mp4](storyboard/animatik.mp4), [kontaktark](storyboard/kontaktark.jpg) |
| 6 · Scenen | förhandsvisning 3 2026-12-18 efter feedbacken: hunden, gaffeltrucken med sandlådans ram, lastbilen, backpip, två träd färre (6a påbörjad 17/12). **Byggd om i fframes (Rust)** 2026-12-18 (Sanna: *"rebuild video in rust"*), fast `format/fframes.md` säger att avsnitt som påbörjats i three.js görs klart där | `scener/boken/boken.mp4`, [stillbilder-6a.jpg](stillbilder-6a.jpg) |

**Feedback 18/12 kväll (förhandsvisning 3, 4:20):** telefonen läggs bakom ryggen efter varje samtal och tas fram därifrån (tonas medan den glider in, den är större än kroppen); Malin frågar *"Vem har …?"* först när fordonet stannat vid kanten och visar sin del (1,5 s senare i 09, g2, 17, 25); glittret i trädkronorna borta; ingen jordklump på hjälmen (rad 14: han ser på sista taget och blir glad); hjulen klipps till en cirkel och har fem muttrar som snurrar (förut snurrade bara urklippets flikar); **kranen bär in rutschkanan** i kroken (25–26) och sänker ner den på gräset, där Malin säger *"Rutschkanan är så tung"* (rad 23 flyttad efter 26), sedan lyft som förut; räkningen (36) är klistermärken 1–4 (`kritan::klistermarke` har fått fyran). **Hjälmen ur Flow** (Sannas egen tagning, Nano Banana 2.1, `assets/karaktarer/hunden-hugo/premium/original/hugo-hjalm-flow.jpg`): hunden står i riggens px, så hjälmen är klippt där den sitter till `fframes/media/hugo-hjalm.png` (vit kant bara mot bakgrunden) och ersätter kodhjälmen i `hund.rs`. Förhandsvisning 4: `fframes/film/091-1218-v4.mp4`.

**Rendering (fframes):** världen (uppslaget utan bok, fordonens kort, ramen, gropar) är three.js-scenen sparad som GLB. Exportera den igen efter ändringar i `storyboard/uppslaget.js` eller `scener/boken/boken.js`: `node produktion/fframes-bok/exportera-scen.mjs avsnitt/091-leoparden-bygger-en-lekplats-i-boken/scener/boken avsnitt/091-leoparden-bygger-en-lekplats-i-boken/fframes/data --bort "tuss,sandstrale,hunden"`, och raderna och teckningarna med `node avsnitt/091-…/fframes/facit091.mjs data`. Hunden, fordonens rörelser, ramens fyllning, sanden, kameran, kritan och ljudet står i `fframes/src/` (`tider.rs` är boken.js tider, `fordon.rs` riggarna, `hund.rs` hunden, `video.rs` bilden). Film: i `fframes/`, `bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../scener/boken/boken.mp4`. Facit att jämföra med: `node fframes/facit091.mjs bilder <mapp> 12.5 40 …`. three.js-scenen finns kvar och ger samma bild. **Sedan 2026-12-18 (feedback på förhandsvisning 2) gäller bara fframes-versionen:** raderna skrivs av `node avsnitt/091-…/fframes/rader-v2.mjs` (ur `data/rader-v1.json`, kör inte `facit091.mjs data` igen, den skriver över `rader.json`), och drömbubblan, telefonen, de nya entréerna, grävningen och slutet finns bara i Rust (`drom.rs`, `tider.rs`, `hund.rs`). three.js-scenen ger alltså inte längre samma bild.

## Kort

| | |
|---|---|
| **Titel** | Hunden bygger en lekplats (avsnitt 91). Bytt från *Leoparden bygger en lekplats i boken* 2026-12-18 (Sanna: byggdjuret är hunden). Mappen heter kvar `091-leoparden-bygger-en-lekplats-i-boken` |
| **Pärm och siluett** | **gul** pärm (förslag `#E3A92B`, grävskopegul), siluetten är **rutschkanan** |
| **Figur (1)** | **Hunden** ([`hunden-hugo`](../../karaktarer/hunden-hugo.md)), v2-riggen med en gul bygghjälm i kod (Sanna 2026-12-18 *"maybe a dog with building hat?"*). Förut leoparden i hängselbyxor och halmhatt |
| **Statister (4 fordon)** | **grävskopan**, **gaffeltrucken** (ny 2026-12-18), **lastbilen** (tippbilens rigg) och **kranen**. Fordon som inte pratar är statister (`regler.md`). Ögon och glad mun i kod, munnen pratar aldrig |
| **Plats (1)** | **gräsplätten vid kullarna**, ett uppslag med bondgårdsljuset `BONDGARD` utan ladugård: himlen, kullarna, staketet. En bred gräsplätt i mitten där lekplatsen ska bli. Dag hela tiden |
| **Kritans teckning** | **ritningen**: en sandlåda och en rutschkana i ljus krita på gräset. Den ligger kvar som kontur och fylls i del för del när fordonen har gjort sitt jobb |
| **Kärna** | Hunden vill bygga en lekplats. Kritan ritar ritningen. Grävskopan gräver en grop, gaffeltrucken lägger sandlådans ram runt gropen, lastbilen tippar sand i ramen, och kranen lyfter rutschkanan på plats. Lekplatsen är klar, och hunden åker rutschkana ner i sanden. |
| **Känslan** | Barnet hör varje fordon innan det syns och hinner säga namnet. Lekplatsen växer fram del för del |
| **Musik** | ingen ny. Bokens E i intro och slut |

## Så skiljer den sig

| Avsnitt | Det som fanns där | Här |
|---|---|---|
| 090 | leoparden kör traktorn och lastar hö, *"Lyft, lyft … i släpet!"* | leoparden kör inte. Hon vinkar in fordonen och visar var de ska jobba. Tre fordon, tre olika jobb |
| 075 | djuren gissas på läten | fordonen gissas på ljudet, sedan på delen som sticker fram |
| 082 | traktorn kör i en musikvideo | fordonen står still och jobbar. Namnet och jobbet är det barnet lär sig |
| Gissa teckningen (rutschkana) | kritan ritar rutschkanan | rutschkanan är kranens last och det stora ögonblicket |

## Uppslaget – korten

| Kort | Bild | Finns? |
|---|---|---|
| Himlen, kullarna, solen och molnen | 075:s uppslag 1, utan ladugård | finns |
| **Gräsplätten** i mitten, slät och ljusgrön | kod | kod |
| Staketet längst bak | `staket.png` (075) | finns |
| **Ritningen** på gräset: sandlådans fyrkant till vänster, rutschkanans form till höger | kritan-ritar.js, konturer ur sandlådan och rutschkanan | kod |
| **Gropen** som grävs, och jordhögen bredvid | kod | kod |
| **Sandlådan**: sanden i gropen, plankorna som fälls upp när den är full | `sandlada` | finns |
| **Rutschkanan** | `rutschkana-gul` | finns |
| **Grävskopan** (kaross, larvband eller hjul, arm och skopa som egna kort) | Flow | **ny** |
| **Tippbilen** (kaross, hjul, flaket som tippar kring bakkanten) | Flow | **ny** |
| **Kranen** (kaross, hjul, armen, vajern och kroken) | Flow | **ny** |

Tre fordon och en lekplats på ett uppslag är trångt. **Förslag:** fordonen kommer in från vänster kant, gör sitt jobb i mitten och kör sedan bakåt till en plats längs staketet, där de står kvar mindre i bild. Kranen jobbar från höger.

## Så rör det sig

| Rörelse | Hur |
|---|---|
| Ljudet först | Motorn och fordonets eget ljud hörs från kanten. Leoparden spetsar öronen och tittar åt hållet. Kameran glider långsamt mot kanten |
| Delen sticker fram | Skopan nickar fram bakom kullen, flaket syns bakom staketet, kranarmen svänger in över kullen. Bara delen syns, och den rör sig lite under gisspausen |
| Köra in | Fordonet rullar in från vänster (kranen från höger), stannar mjukt med en liten gungning framåt och bakåt och tutar en gång. Hjulen rullar (rotation = sträckan / radien) |
| Vinka in | Leoparden vinkar fordonet till rätt ställe och pekar på ritningen. Hon är byggledaren |
| Gräva (utan ord) | Skopan går ner i gräset (ansats: armen lyfts först), kommer upp full med jord och tömmer på högen bredvid. Gropen blir djupare för varje gång. Tre gånger |
| Jorden stänker | Tredje gången faller en liten jordklump på leopardens hatt. Chock och paus, sedan fnissar hon och skakar av den |
| Backa och tippa (utan ord) | Tippbilen backar mot gropen med backpip, leoparden vinkar *"kom, kom"*. Flaket lyfts sakta, sanden rinner ner i gropen och lägger sig. Plankorna i ritningen fylls i: sandlådan är klar |
| Lyfta (utan ord) | Kranen sänker kroken, leoparden hakar fast rutschkanan (tassarna på kroken, inte inne i den). Rutschkanan lyfts upp, svänger lite för långt, leoparden pekar *"lite till"*, och den sänks ner på ritningen |
| Åka rutschkana | Leoparden klättrar upp på stegen, sätter sig, ansats, åker ner och landar i sanden. Sanden stänker upp |
| Tutet | Fordonen tutar en gång var vid staketet, i samma ordning som de kom, och kameran åker förbi dem |

**Prov i grind 2 (stillbilder):** P1 de tre fordonen var för sig med bara delen synlig (steg 2) och helt i bild · P2 hela uppslaget med lekplatsen färdig och fordonen vid staketet, så att det inte blir för trångt · P3 ritningen som ljus kontur på gräset.

## Rader

Feedbacken 18/12 (förhandsvisning 2): **hunden** med bygghjälm i stället för leoparden, han går in i bild och står i luckan mellan sandlådan och rutschkanan; **gaffeltrucken** bär in sandlådans ram och sätter den runt gropen (g1–g6), **lastbilen** (förut tippbilen) backar med backpip och tippar sanden i ramen; fyra fordon räknas och får hej då. Raderna är `storyboard/rader.mjs` (utskrivna därifrån 2026-12-18). ✱ = figuren svarar i pausen.

| # | Bild (en rörelse) | Malin säger | Ljud |
|---|---|---|---|
| 01 | Titeln kommer bokstav för bokstav i himlen över kullarna | – | glimt, fagelkvitter, musik E |
| 02 | Kameran åker ner från himlen till gräsmattan: kullarna, staketet, den tomma gräsplätten | Titta, en stor gräsmatta! | swoosh |
| 03 | Hunden i bygghjälm går in från höger, stannar och vinkar **först** | Hej, hunden! | prassel-gras, vov-hej |
| 04 | ✱ Hunden pratar **först** och pekar ut över gräset. *Pausen:* nick och "ja" | Vad sa du? Ska du bygga något här? | vov-babbel, vov-ja |
| 05 | En tankebubbla växer fram över hunden. I den tecknas en fyrkant och en böjd linje med stege. **Gisspaus 3 s** | Hunden tänker på något. Vad är det? | pop × 3 |
| 06 | Teckningarna i bubblan blir sandlådan på "sandlåda" och rutschkanan på "rutschkana". Hunden skuttar till | En lekplats! En sandlåda och en rutschkana. | pop × 2, vov-pip |
| 07 | Bubblan krymper bort. Hunden tittar på tassarna, lutar huvudet | Men hur ska hunden bygga allt det här? | pop, vov-gullig-5 |
| t1 | Kritan kommer in och ritar en telefon bredvid hunden. Hunden tittar på | Titta, kritan ritar något till hunden! | krita-ritar |
| t2 | Telefonen fylls i och glimtar till. Hunden sträcker sig, telefonen hoppar till tassen | En telefon! Tack, kritan! | tindra-3, vov-pip, hopp-mjuk |
| t3 | Hunden håller telefonen mot örat. Knapptryck, ringsignal, ringbågar från telefonen | Hunden ringer efter hjälp. | telefon-knapp, telefon-ton |
| **Grävskopan** | | | |
| 08 | Kameran glider mot vänster kant. Bakom kanten hörs motorn och ett skrammel **först**. Hunden spetsar öronen | Hör du? | motor (buss-brum-2), grav |
| 09 | Skopan nickar fram vid kanten. **Gisspaus 4 s**, skopan nickar | Vem har en stor skopa? | grav × 2 |
| 10 | Grävskopan kör in och stannar mjukt bredvid fyrkanten, tutar. Står still 0,4 s **först** | En grävskopa! | motor, leksakstut-1 |
| 11 | Hunden pekar på sandlådans fyrkant: där ska gropen vara | Hej, grävskopan! Sandlådan behöver en grop. Kan du gräva här? | vov-pip |
| 12 | Grävskopan nickar med skopan och tutar | – | leksakstut-1 |
| 13 | **Utan ord:** armen lyfts, skopan sjunker ner i gräset, kommer upp full med jord och tömmer på högen bakom. Hunden tittar på | – | gravskopa-grav, gravskopa-tom |
| 13b | **Utan ord:** andra gången, gropen djupare | – | gravskopa-grav, gravskopa-tom |
| 14 | **Utan ord:** tredje gången. En jordklump faller på hundens hjälm. Stora ögon, paus 1 s, sedan fniss och han skakar av den | – | grav, duns-1, vov-pip, vov-fniss |
| 15 | Gropen är klar. Grävskopan tutar och backar till staketet | Grävskopan gräver. Bra, grävskopan! | leksakstut-1, motor |
| r2 | Hunden ringer igen (likadant före lastbilen, r3, och kranen, r4) | – | telefon-knapp, telefon-ton, vov-ja |
| **Gaffeltrucken** | | | |
| g1 | Stilla. Bakom kanten hörs en motor och ett klonk **först**. Hunden spetsar öronen | Hör du? | motor (brum-4), klonk |
| g2 | Gafflarna sticker fram vid kanten med en träram på. **Gisspaus 4 s**, gafflarna hissas upp och ner | Vem har två långa gafflar? | klonk |
| g3 | Gaffeltrucken kör in med ramen och stannar framför gropen, tutar. Står still 0,4 s **först** | En gaffeltruck! | motor, leksakstut-4 |
| g4 | Hunden pekar på gropen | Hej, gaffeltrucken! Kan du lägga ramen runt gropen? | vov-ja |
| g5 | Gafflarna sänks sakta, ramen landar runt gropen. **Utan ord** | – | gaffeltruck-lyft, duns-2 |
| g6 | Gaffeltrucken tutar, drar ut gafflarna och backar ut till vänster | Gaffeltrucken bär. Bra, gaffeltrucken! | leksakstut-4, motor, backpip |
| **Lastbilen** | | | |
| 16 | Kameran glider mot höger kant. Bakom kanten hörs motorn och ett backpip **först**. Hunden går åt sidan och tittar dit | Hör du? Vem piper så? | motor (brandbil-motor-1), backpip × 2 |
| 17 | Flaket syns vid kanten, fullt med sand. **Gisspaus 4 s**, flaket gungar | Vem har ett stort flak med sand? | backpip × 2 |
| 18 | Lastbilen backar in och stannar, tutar. Står still 0,4 s **först** | En lastbil! | motor, backpip, leksakstut-2 |
| 19 | Hunden vinkar *"kom, kom"* medan lastbilen backar fram till ramen, backpip. **Utan ord** | – | backpip × 4 |
| 20 | Flaket lyfts, sanden syns på flaket och rinner ner i ramen och fyller den. **Utan ord** | – | lastbil-tipp, sand-1, sand-2 |
| 21 | Sandlådan är klar, hunden skuttar till | Titta! En sandlåda! | glitter, pop, vov-pip |
| 22 | Flaket sänks, lastbilen tutar och kör till staketet | Lastbilen tippar. Bra, lastbilen! | leksakstut-2, motor |
| **Kranen** | | | |
| 23 | Hunden tittar på rutschkanans ritning. Den riktiga rutschkanan ligger på gräset till höger, för tung | Rutschkanan är så tung. | vov-gullig-5 |
| 24 | Kameran glider mot höger kant. Därifrån hörs motorn och ett klirr av kättingen **först** | Hör du? | motor (brum-2), kran |
| 25 | Kranarmen svänger in högt vid kanten, kroken dinglar. **Gisspaus 4 s** | Vem har en lång arm och en krok? | kran |
| 26 | Kranen kör in, förbi rutschkanan, och stannar, tutar. Står still 0,4 s **först** | En kran! | motor, leksakstut-3 |
| 27 | Bommen svänger bakåt över flaket, kroken sänks. Hunden hakar fast rutschkanan | Hej, kranen! Kan du lyfta rutschkanan? | kran |
| 28 | **Utan ord:** rutschkanan lyfts sakta. Hunden tittar upp | – | kran-vinsch |
| 29 | **Utan ord:** den svänger lite för långt, förbi ritningen. Hunden går åt sidan och pekar tillbaka, kranen backar lite | – | motor, vov-pip |
| 30 | Den sänks ner på ritningen och landar mjukt. **Utan ord** | – | duns-2, glitter |
| 31 | Kranen lyfter kroken, tutar och kör till staketet | Kranen lyfter. Bra, kranen! | leksakstut-3, motor |
| **Lekplatsen** | | | |
| 32 | Sandlådan och rutschkanan står där ritningen var. Kameran glider ut till hela lekplatsen | Lekplatsen är klar! | tindra-3 |
| 33 | Hunden klättrar upp på stegen och hoppar över räcket upp på plattformen | Ska hunden åka? | vov-ja |
| 34 | **Utan ord:** ansats, han hoppar ner i rännan, åker bakåtlutad, flyger ett skutt från kanans slut och landar i sandlådan, bakom kanten. Sanden stänker | – | wiii-1, sand-3, duns |
| 35 | Paus 1 s. Hunden fnissar och viftar med tassarna i sanden | – | vov-fniss |
| 36 | Fordonen vid staketet tutar en gång var. Varje fordon studsar på sitt tal, siffrorna 1–4 | En, två, tre, fyra! Grävskopan, gaffeltrucken, lastbilen och kranen! | leksakstut × 4 |
| 37 | Allt i solen | Åh, vilken rolig dag! | – |
| 38 | ✱ Hunden pratar **först** och pekar på stegen. *Pausen:* nick och "ja" | Vad sa du, hunden? Ska du åka en gång till? | vov-babbel, vov-ja |
| 39 | Hunden skuttar mot stegen | Ja, vad kul! | vov-pip, hopp-mjuk |
| 40 | Hela uppslaget | Då säger vi hej då. | – |
| 41 | Grävskopan nickar med skopan, gaffeltrucken hissar gafflarna, lastbilen lyfter flaket lite, kranen svänger kroken. Ett fordon i taget | Hej då, grävskopan! Hej då, gaffeltrucken! Hej då, lastbilen! Hej då, kranen! | leksakstut × 4 |
| 42 | Hunden vinkar från toppen av rutschkanan | Och hej då, hunden! Vi ses! | vov-hejda |
| 43 | Hunden åker en gång till och landar i sanden. Han vinkar därifrån medan kritringen sluter sig mjukt runt honom, till svart | – | wiii-1, sand-3, vov-fniss, glimt, musik E |

## Gissa, lära, lugnt

- **Gissa (fem gånger):** ritningen (3 s), grävskopan, gaffeltrucken, lastbilen och kranen (4 s var, eftersom barnet ska hinna säga ett nytt ord).
- **Lära:** fyra fordon, och för varje fordon **namnet, ljudet och ett jobb**: grävskopan *gräver*, gaffeltrucken *bär*, lastbilen *tippar*, kranen *lyfter*. Namnet sägs fyra gånger per fordon: svaret, berömmet, räkningen och hej då. Räkna till fyra **en** gång.
- **Visa, vänta, säg:** ljudet före *"Hör du?"*, delen före frågan, fordonet står still före namnet, jordklumpen utan ord, rutschkanan som svänger för långt utan ord, hunden landar före *"i sanden"*.
- **Upprepning:** samma steg för varje fordon: hunden ringer, ljudet, delen, namnet, jobbet. Grävtaget tre gånger, det tredje avbrutet av jordklumpen.
- **Inga stödrepliker (Sanna 2026-12-18):** Malin hejar inte på jobbet (*"Gräv, gräv … töm!"*, *"Ner, ner … där!"*, *"Upp, upp …"*). Jobbet hörs i fordonets egna ljud, och Malin säger jobbet efteråt: *"Grävskopan gräver. Bra, grävskopan!"*
- **Lugnt:** `GLES` 1,1 s. Fordonen kör sakta och stannar mjukt. Motorn låg under Malin.
- **Kompisar hjälper:** kritan ritar en telefon till hunden, hunden ringer, och fordonen bygger.

## Malins repliker

41 repliker i [`rost.txt`](rost.txt), **Eleven v4** (`eleven_v4`, sv), tagningen 2026-12-18 i `assets/ljud/roster/hunden-bygger-en-lekplats/` (hunden, gaffeltrucken och lastbilen). 08 och 13 används igen. Leopardens tagning (2026-12-17) ligger kvar i `assets/ljud/roster/leoparden-bygger-en-lekplats-i-boken/`.

## Nya saker (grind 2)

1. **Grävskopan**: Flow, gul. Kaross, larvband eller hjul, armen och skopan som egna kort med vridpunkter.
2. **Tippbilen**: Flow, röd eller orange mot den gula sanden. Kaross, hjul, flaket som eget kort som tippar kring bakkanten.
3. **Kranen**: Flow, blå eller grön. Kaross, hjul, armen, vajern och kroken som egna kort.

Alla tre i samma stil och storlek (`format/bildutsnitt.md`, alla lika stora), sedda från sidan med fronten åt höger (kranen speglas). Rekvisita görs tillsammans med Sanna.

Allt annat finns: leoparden, staketet, sandlådan, rutschkanan och himlen.

## Ljud (grind 4)

Ur ljudbanken: `grav-1`, `kran-1`, `pip-1`, `sand-1`–`4`, `wiii-1`, `tuta-tut-1`–`3` (en tuta per fordon, samma i hela serien). **Nytt:** ett lugnt motorbrum per fordon, sökt på Openverse först. Fordonsljuden samlas i `assets/ljud/effekter/fordon/` (receptet).

## Längd, uppskattad

37 repliker ≈ 75 s röst + två återanvända 3 s + luft 1,1 s × 48 rader ≈ 53 s + gisspauser 3 + 3 × 4 = 15 s + svarspauser 3 s + rörelser ca 70 s (tre fordon in och ut, gräva, tippa, lyfta, åka) + öppning och stängning 15 s ≈ **3:55** före prenumerera-kortet. Med feedback räkna med **ca 4:15–4:45**.

## Regelkoll

- [x] En riggad figur, fyra statister (fordon som inte pratar), en plats
- [x] Inga djurnamn i repliker eller filnamn
- [x] Alla repliker har tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*, inga tomma medhåll, inga utdragna ord
- [x] Inte *"du"* i berättelsen (*"Grävskopan gräver"*), frågor till fordonen och hunden går bra
- [x] Räkning en gång, avslutas med namnen
- [x] Hej då i receptets ordning
- [x] Inget läskigt: ingen krasch, ingen fart, jordklumpen är en lek
- [x] Inget går genom något: skopan i gropen och inte genom gräset bredvid, sanden ner i gropen och inte genom kanten, tassarna på kroken, rutschkanan ovanpå sanden, ramen på gafflarna och sedan på gräset runt gropen, sanden innanför ramen

## Öppet (förslag i parentes)

1. **En teckning av kritan, inte två:** Kritans bok har annars två teckningar. Här är fordonen hjälpen, så kritan ritar bara ritningen. (En teckning räcker, annars blir det fem gissningar.)
2. **Tippbil eller lastbil:** den bruna lastbilen (`lastbil-brun`) har inget flak som tippar, så en ny tippbil behövs. Ordet *tippbil* är lite svårare än *lastbil*. **Beslut 18/12:** *lastbilen* (tippbilens rigg).
3. **Byggledarens hjälm:** ska leoparden ha en gul bygghjälm i stället för halmhatten? Det är kläder och ändrar inte den låsta figuren, men fråga först. **Beslut 18/12:** hunden med gul bygghjälm i kod, jordklumpen landar på hjälmen.
4. **Pärmens färg:** gul, eftersom 090 är röd. (Gul.)
5. **Grävskopans hjul eller larvband:** larvband är riktigare men svårare att animera. (Hjul.)
