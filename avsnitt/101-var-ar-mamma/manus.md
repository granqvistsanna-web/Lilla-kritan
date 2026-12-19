# Avsnitt 101 – Var är mamma?

Pilot och avsnitt 1 av **Kritans dinoäventyr** (internt **DA-1**) (*Dinon hittar hem*), seriebibeln [`format/kritans-dinoaventyr.md`](../../format/kritans-dinoaventyr.md). Ingen bok och ingen sång: Malin (BERÄTTAREN) pratar med dinon, som svarar med läten, nickar och kammen. Scenen byggs senare i fframes av en annan session, från 099:s `fframes/` (`dal.rs`, `rorelser.rs`, `mamma.rs`). Därför är kodmallen `avsnitt/_mall-kritans-bok/` inte kopierad hit; mappen har bara manus och röst tills grind 2.

Allt i bibeln är förslag från 2026-12-18. Manuset bygger på bibelns förslag: hjälten är en ung parasaurolophus, rosa (sedan 2026-12-18 kväll, förut gul), som kallas *dinon*; gästen är triceratopsen (rosa enligt [`karaktarer/triceratopsen.md`](../../karaktarer/triceratopsen.md), pannhornen en egen del som kan sticka upp, noshornet målat på huvudet).

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ Sanna 2026-12-18 (*"Approve, record voice"*). Öppna frågorna (arten sägs, triceratopsen som gäst, kartan efter ropet, *tre tår*, musiken) godkända som de står i manuset | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ⏳ Stenarna, fotspåret och kartan: Sannas egna Flow-bilder 2026-12-18, urklippta med 6 px kant och konturer för kritan (`rekvisita/stenar-dino.md`, `fotspar-dino.md`, `karta-dino.md`). Trollsländan: tagning 1 ur Flow (Sanna 2026-12-18), kropp och vinge urklippta (`rekvisita/trollslanda.md`). Alla fyra nya saker är klara; figurerna görs i andra sessioner. Prompter och läge i [`bildlista.md`](bildlista.md) | dinon, mamma, syskonen och triceratopsen görs i andra sessioner (`karaktarer/dinon-tuta.md`, `karaktarer/mamma-tuta.md`, `karaktarer/triceratopsen.md`, `rekvisita/dino-syskon.md`). Kvar: ormbunkarna, stenen, fotspåret, kartan, trollsländan. **Enkelt:** Sanna 18/12 om seriens Flow-bilder: *"overall a bit intricate and not minimal as lilla kritan often is with the subtle crayon feel"*. Få stora former och få detaljer, men med det mjuka kritdjupet lila dinon har, inte helt platt (Sanna om fyrbenta figurerna: *"no flat"*), vit kant bara runt ytterkonturen (`stil/art-direction-v2.md`). Ormbunkarna tas från världsprovet (`produktion/fframes-prov/dino-varld/`), inga nya |
| 3 · Röst | ✅ Sanna 2026-12-18 (*"Voice OK"*), också rad 15 och 17 som de är. Inspelad 2026-12-18: Eleven v4, Malin, hela manuset i **en** tagning (`tagning-1.mp3`, 92,8 s), delad i 40 filer, toppen −3 dBFS per fil, ca 95 s röst. Whisper hör alla rader. Att lyssna på: rad 15 (*"… vattenfallet, dinon?"*, 1,9 s) går fort, och whisper hör *dinon* som *"i någon"*. Rad 17 hörs som *"Hörru?"* (vardagligt uttal). | `produktion/ljud-original/roster/var-ar-mamma/tagning-1.mp3`, `assets/ljud/roster/var-ar-mamma/`, [`ljud/provlyssna-101-rost.m4a`](ljud/provlyssna-101-rost.m4a) |
| 4 · Ljud | ✅ Sanna 2026-12-18 (*"Sounds OK"*). 50 tagningar gjorda i ElevenLabs 2026-12-18 (Sanna: *"create elevenlabs"*). Valda av Claude samma dag (*"Pick the best for me"*) på mätning, inte på gehör, och inlagda i ljudbanken: `tut-dinon`, `tuuut-mamma` (+ `-langt` rad 11, `-narmare` rad 41), `dinon-hej/glad/undrar/oj/ledsen/fniss`, `triceratops-hej/svar/hm/fniss/puff/tugg/steg`, `trollslanda-surr`. Ur banken: `prassel-buske`, `hopp-mjuk`, `landa-mjuk`, `mums`, kritans ljud. | [`ljud/provlyssna-101-sfx-val.m4a`](ljud/provlyssna-101-sfx-val.m4a), [`ljud/provlyssna-101-sfx.md`](ljud/provlyssna-101-sfx.md) |
| 5 · Animatik | ⏳ 2026-12-18: 43 stillbilder i three.js i Ormbunksängen (`storyboard/angen.js`, nedbantad kopia av 099:s dal), 4:09 utan prenumerera och outro, med Malins tagning, ljuden från grind 4 och skogssus. Figurerna är platta urklipp utan poser (dinon urklippt ur `tuta-vald`; mamma görs om i en egen session och byts in när hon är klar). Kartan är Sannas papper med kritans prickade väg. **Väntar på Sannas granskning** | [`storyboard/storyboard.md`](storyboard/storyboard.md), [kontaktark](storyboard/kontaktark.jpg), `storyboard/animatik.mp4`, feedbacksidan #101 |
| 6 · Scenen | – | fframes |

## Kort

| | |
|---|---|
| **Titel** | Var är mamma? (avsnitt 101, *Dinon hittar hem* 1) |
| **Figurer (3)** | **dinon** (tvåbent, rosa), **mamma** (samma art på fyra ben, syns bara i början och hörs i slutet), **triceratopsen** (gästen) |
| **Statister (2 nya)** | **syskonen** (tre på fyra ben, en rigg), **trollsländan** (blå, i kod) |
| **Plats (1)** | **Ormbunksängen**: höga ormbunkar i ormbunksgrönt, några kottepalmer, Vattenfallsberget som en liten spets vid horisonten. Dag hela tiden |
| **Kritan ritar (3)** | 1. **kartan**: vägen från ängen till vattenfallet, och ett litet orange kammärke för mamma. 2. **stenen**: först för liten, sedan lagom. 3. **märket**: fotspåret med tre tår, som blir 3D och landar på kartan |
| **Kärna** | Dinon tittar på en trollslända, och familjen går lugnt vidare. Dinon tutar, mamma svarar långt borta vid vattenfallet. Ormbunkarna är för höga för att se vägen. Triceratopsen kommer, vi räknar dess tre horn, och den kan inte heller se över. Dinon blir lite ledsen, triceratopsen tröstar, och kritan ritar en sten: för liten, sedan lagom. Uppe på stenen hittar barnet mammas fotspår. Triceratopsen följer med en bit, och mamma svarar lite närmare. |
| **Känslan** | **ledsen**, kort: kammen hänger och dinon sätter sig (rad 25) |
| **Vi lär oss** | räkna tre horn (en räkning, ord för ord). Ordet **lagom**. Dinofaktan: *triceratopsen äter växter, precis som dinon* |
| **Gissa** | vem som kommer (hornen över ormbunkarna, 3,5 s), hur många horn (3 s), vad kritan ritar (3 s), och vändpunkten: *Ser du mammas fotspår?* (4,5 s) |
| **Tack** | *"Tack, kritan!"* och *"Tack för hjälpen!"* till triceratopsen |
| **Musik** | ingen ny. Se öppen fråga 4 |

## Så hänger berättelsen ihop

- **Ropet öppnar:** första ljudet efter titeln är dinons *tut*, och mamma svarar nära (rad 05). Barnet lär sig leken medan alla är tillsammans, så att svaret långt borta (rad 11) känns tryggt.
- **Avskedet är mjukt:** familjen går lugnt vidare i sin rad bakom ormbunkarna medan dinon leker med trollsländan (rad 08). Inget sägs om det. Barnet ser det hända.
- **Mammas svar hörs före allt annat:** dinon vänder sig, ser bara ormbunkar, tutar, och mamma svarar (rad 10–11). Först efter svaret säger Malin vart dinon ska (*"Ska du gå till mamma, dinon?"*, rad 13). Malin säger aldrig att dinon är ensam, borta eller vilse.
- **Hindret** är ormbunkarna: dinon ser inte vattenfallet. Två snälla missar (på tå, två hopp), sedan triceratopsen, som inte heller är hög nog (rad 15–24).
- **Barnet vänder berättelsen:** uppe på stenen ser man trampade ormbunkar och stora och små fotspår som går mot vattenfallet. *"Ser du mammas fotspår?"* Paus 4,5 s, och sedan glimtar spåren (rad 33–35).
- **Ropet stänger:** dinon går vidare, tutar, och mamma svarar lite närmare. *"Lite närmare mamma. Vi ses, dinon!"* (rad 41).

## Rader

✱ = någon svarar i pausen. **Bild** står i den ordning det händer: handlingen först, Malins replik 0,4–0,8 s efter att handlingen börjat eller landat, frågor före. **s** är radens längd räknad ur raderna (se *Längden*).

| # | s | Bild (handlingen först) | Malin säger | Ljud |
|---|---|---|---|---|
| **Himlen** | | | | |
| 01 | 9,0 | Titeln *Var är mamma?* kommer bokstav för bokstav i himlen, i ormbunksgrönt. Kameran åker ner ur himlen (**Ner ur himlen**) förbi Vattenfallsberget, en liten spets vid horisonten, och ner till ängen | – | vind, ormbunkar som prasslar |
| **Ängen och familjen** | | | | |
| 02 | 4,3 | **Genom bladen:** kameran glider mellan två stora ormbunksblad i förgrunden, som viker undan. Helbild över ormbunksängen. Mamma går lugnt genom ormbunkarna, huvudet och kammen syns över topparna. Bakom henne tre syskon på fyra ben i en rad, nosen i marken. Sist dinon på två ben, nosen i vädret. 1,5 s innan repliken | [happy] Titta! Högt, grönt gräs. | prassel |
| 03 | 5,4 | Kameran glider till mamma. Hon vänder huvudet, glatt ansikte. Syskonen tittar upp ett i taget mellan bladen | [warm] Där är mamma. Och de små syskonen. | små pip |
| 04 | 4,8 | Halvnära: dinon längst bak ser oss, ler och vinkar **först** | [happy] Och där är dinon! Hej, dinon! | dinon *hej* |
| 05 | 7,0 | Dinon stannar och lyfter huvudet, kammen darrar: ett kort, ljust *tut*. Mamma vänder sig och svarar nära, mjukt och mörkt: *tuuut*. Dinon skuttar till. Allt det **före** repliken | [warm] Dinon tutar med kammen. Och mamma svarar! | `tut-dinon`, `tuuut-mamma` (nära) |
| 06 | 4,2 | Närbild på dinon med kammen, stolt liten nick | [happy] Dinon är en parasaurolophus! | dinon *glad* |
| **Trollsländan** | | | | |
| 07 | 5,1 | En blå trollslända kommer och står still i luften framför dinons nos. Dinon ser den. Frågan när trollsländan står still, sedan 2 s där barnet tittar | [curious] Ser du trollsländan? | surr |
| 08 | 8,9 | Trollsländan guppar åt sidan. Dinon skuttar efter, två små hopp, sträcker sig, trollsländan viker undan. Dinon fnissar. **Samtidigt, i bakgrunden:** mamma och syskonen går lugnt vidare i sin rad, mot berget, och försvinner bakom ormbunkarna. Repliken efter hoppen. Ingen säger något om familjen | [playful] Dinon vill leka med trollsländan. | `hopp-mjuk-1`, `hopp-mjuk-2`, surr, dinon fniss |
| 09 | 4,1 | Trollsländan lyfter högt över ormbunkarna och flyger bort mot himlen. Dinon vinkar efter den **först** | [warm] Hej då, trollsländan! | surr som tonas bort |
| **Ropet** | | | | |
| 10 | 3,0 | Dinon vänder sig om. Bara höga ormbunkar runt omkring. **Trycket:** kameran glider långsamt in till halvnära. Dinon lutar huvudet, kammen lutar lite. Inga ord | – | vind |
| 11 | 7,3 | Dinon lyfter nosen och tutar: *tut*. Tyst 1,2 s, dinon lyssnar. Långt borta: *tuuut*, långt, mörkt, med eko. Kammen rakt upp, ett glatt litet skutt. Sedan repliken | [happy] Hör du? Mamma svarar! | `tut-dinon`, `tuuut-mamma` (långt borta, eko) |
| 12 | 5,3 | **Utsikten:** kameran glider åt ljudets håll, över ormbunkstopparna till horisonten: Vattenfallsberget, vattenfallet glimtar | [warm] Mamma är där borta. Vid vattenfallet. | `glimt-1` |
| 13 | 4,7 | ✱ Tillbaka till dinon, som tittar mot berget. *Pausen:* dinon nickar och tutar ett litet *tut* | [curious] Ska du gå till mamma, dinon? | `tut-dinon` (litet) |
| 13b | 3,2 | Dinon nickar en gång till. Kritan kommer in uppe till höger och svajar på sin väntplats | [happy] Ja! Kritan visar vägen. | kritan kommer |
| **Kartan** | | | | |
| 14 | 13,7 | **Kartan:** kameran lyfter rakt upp tills ängen ligger platt som kritans karta. Kritan ritar en prickig väg från ängen över kullarna till vattenfallet, 4 s. På *"dinon"* glimtar ett litet rosa märke i ängen, på *"mamma"* ritar kritan ett litet orange kammärke vid vattenfallet. Kameran sänker sig tillbaka ner i ängen | [warm] Här är dinon. Och där är mamma! | `krita-ritar-2`, `krita-ritar-3`, `glimt-1` |
| **Ormbunkarna** | | | | |
| 15 | 9,4 | ✱ **Följet:** dinon går några steg mot berget, ormbunkarna rullar förbi. Den stannar: ormbunkar åt alla håll. Frågan när dinon står still. *Pausen:* dinon ställer sig på tå och sträcker på halsen, ser bara bladtoppar. Två små hopp, ett blad i ansiktet. Skakar på huvudet | [curious] Kan du se vattenfallet, dinon? | `hopp-mjuk-1`, `hopp-mjuk-3`, prassel, dinon *undrar* |
| 16 | 3,1 | Dinon tittar upp på de höga bladen | [warm] Nej. Gräset är för högt. | – |
| **Vem kommer?** | | | | |
| 17 | 5,6 | Ljudet **först**: tunga, lugna steg, prassel och tugg till höger. Dinon spetsar kammen och tittar dit, ormbunkarna där gungar. Efter repliken: ljudet igen | [curious] Hör du? | `steg-stor-1`, prassel, tugg |
| 18 | 7,0 | De två pannhornen sticker upp över ormbunkstopparna och vickar, glider en bit, vickar igen. Frågan när hornen syns. **Gisspaus 3,5 s**, hornen vickar i pausen | [curious] Titta! Vem kommer där? | prassel |
| 19 | 7,0 | Ormbunkarna viker undan och triceratopsen kliver ut, stannar med en liten gungning. Stor krage, glatt ansikte. Står helt still 0,5 s **före** namnet. Dinon tittar upp med stora ögon. Efter repliken: triceratopsen nickar och säger ett lågt, vänligt *mmh* | [happy] En triceratops! Hej, triceratopsen! | `steg-stor-1`, triceratopsen *hej* |
| **Tre horn** | | | | |
| 20 | 5,9 | Klipp till närbild på triceratopsens huvud, som står still. Frågan **efter** klippet. **Gisspaus 3 s** | [curious] Hur många horn har triceratopsen? | – |
| 21 | 5,5 | Ett ord i sekunden. Varje horn studsar och glimtar på sitt ord: vänstra pannhornet, högra pannhornet, noshornet. Räknaren uppe till vänster (`rakna.md`) visar 1, 2, 3 och slås upp igen på *"Tre horn!"* | [happy] Ett. Två. Tre. Tre horn! | `pop-1` per tal, `glitter-1` |
| **Det sanna** | | | | |
| 22 | 6,8 | Triceratopsen böjer sig ner och biter av ett ormbunksblad, tuggar. Dinon tittar, biter också av ett blad och tuggar. Repliken när båda tuggar | [warm] Triceratopsen äter växter. Precis som dinon. | tugg, `mums-5` |
| **Försöket och känslan** | | | | |
| 23 | 6,0 | ✱ Dinon tittar på triceratopsen, sedan mot där berget ska vara. *Pausen:* triceratopsen lyfter huvudet så högt det går, men huvudet når inte över topparna. Den skakar på huvudet, kragen gungar | [curious] Kan du se vattenfallet, triceratopsen? | triceratopsen *hm* |
| 24 | 2,5 | Triceratopsen sänker huvudet | [warm] Nej. Inte triceratopsen heller. | – |
| 25 | 6,9 | Dinons kam hänger sakta ner, munnen går ner, blicken ner. Dinon sätter sig bland ormbunkarna. **Trycket** in till närbild, 2 s, står still. 1 s till **innan** repliken | [warm] Åh. Dinon blir lite ledsen. | dinon *ledsen* (litet) |
| 26 | 5,0 | Triceratopsen kommer nära och puffar mjukt på dinon med nosen (inte med hornen). Dinon tittar upp, kammen lyfts en liten bit | [warm] Triceratopsen tröstar dinon. | puff |
| **Kritan hjälper** | | | | |
| 27 | 10,7 | Kritan kommer och ritar en liten rund form på marken bredvid dinon. Frågan medan konturen ritas. **Gisspaus 3 s.** Formen fylls i inifrån: en grå sten | [curious] Kritan ritar något runt. Vad blir det? | `krita-ritar-2`, `glitter-1` |
| 28 | 4,9 | Stenen glimtar. Efter repliken: dinon tar sats och kliver upp. Stenen är pytteliten, dinon kommer bara lite högre och vinglar, bladtopparna är kvar framför nosen. Stora ögon, **paus 1 s** | [happy] En sten! | `glimt-1`, dinon *oj* |
| 29 | 2,5 | Dinon kliver ner. Triceratopsen fnissar | [playful] Oj! För liten! | triceratopsen fniss |
| 30 | 6,8 | Kritan ritar en mycket större rund form bredvid den lilla. Den fylls i: en stor, rund sten. Repliken när den glimtat | [happy] En stor sten! Varsågod, dinon. | `krita-ritar-3`, `glitter-1` |
| 31 | 2,1 | Dinon skuttar till av glädje | [happy] Tack, kritan! | dinon *glad* |
| 32 | 7,3 | Dinon tittar upp på stenen, tar sats (gungar i knäna två gånger) och hoppar upp. Landar, sträcker på halsen: nu är huvudet över ormbunkstopparna. Repliken när den står stadigt | [happy] Lagom! Nu ser dinon över gräset. | `hopp-mjuk-1`, `landa-mjuk-1` |
| **Barnet hittar** | | | | |
| 33 | 7,0 | **Utsikten:** kameran går en lugn båge (högst 10°) bakom dinon och visar ängen uppifrån: en trampad stig genom ormbunkarna med stora fotspår och små fotspår, som går hela vägen mot vattenfallet. Spåren syns hela tiden och står stilla. Frågan först. **Paus 4,5 s** | [curious] Ser du mammas fotspår? | – |
| 34 | 4,1 | Fotspåren glimtar ett i taget längs stigen, mot vattenfallet. Dinon pekar och skuttar till på stenen | [happy] Där! Mammas fotspår! | `glimt-1` i en rad |
| 35 | 4,6 | Kameran följer glimtarna längs stigen fram till vattenfallet | [warm] De går hela vägen till vattenfallet. | – |
| **Märket** | | | | |
| 36 | 11,0 | Kritan kommer och ritar ett fotspår med tre runda tår platt i luften. Det växer, vänder sig som ett kort och är en 3D-sak när det landar. **Kartan:** kameran lyfter, märket landar på kartan i ängen, på den prickiga vägen. Repliken när märket landat | [happy] Ett fotspår med tre tår. På kartan! | `krita-ritar-2`, `pop-1`, `glitter-1` |
| **Hej då och ropet** | | | | |
| 37 | 8,9 | Ner i ängen. Dinon tar sats och hoppar ner från stenen. **Följet:** dinon går längs fotspåren, triceratopsen går bredvid. Repliken när de gått några steg | [warm] Triceratopsen följer med en bit. | `landa-mjuk-1`, `steg-stor-1` |
| 38 | 5,1 | ✱ Kanten av ängen: ormbunkarna glesnar och berget syns. Triceratopsen stannar och nosar på en stor ormbunke. *Pausen:* triceratopsen nickar, säger *mmh* och tar ett bett | [curious] Ska du stanna här, triceratopsen? | triceratopsen *svar*, tugg |
| 39 | 3,8 | Triceratopsen tuggar nöjt | [happy] Ja, här finns mycket gott att äta! | `mums-6` |
| 40 | 4,8 | Dinon vinkar **först** (armen bakom kroppen men högt). Triceratopsen nickar och viftar med svansen | [warm] Hej då, triceratopsen! Tack för hjälpen! | triceratopsen *hej* |
| 41 | 12,3 | Dinon går några steg mot berget, stannar, lyfter nosen: *tut*. Tyst 1 s. *tuuut*, lite närmare och starkare än på rad 11. Kammen rakt upp, ett glatt skutt. Trollsländan surrar förbi runt kammen. Repliken, sedan **kritringen** runt dinons ansikte | [warm] Lite närmare mamma. Vi ses, dinon! | `tut-dinon`, `tuuut-mamma` (närmare), surr |
| – | | Prenumerera-kortet och det vanliga outrot | – | |

## Längden

Räknad ur raderna: varje replik med Malins takt i 099:s inspelningar (2,4 ord/s, mätt på 53 filer, 2026-12-18) plus handlingen före, pauserna och reaktionerna efter. 42 rader, 40 repliker med 193 ord.

| Del | Rader | s |
|---|---|---|
| Himlen | 01 | 9,0 |
| Ängen och familjen | 02–06 | 25,7 |
| Trollsländan | 07–09 | 18,1 |
| Ropet | 10–13b | 23,5 |
| Kartan | 14 | 13,7 |
| Ormbunkarna | 15–16 | 12,5 |
| Vem kommer? | 17–19 | 19,6 |
| Tre horn | 20–21 | 11,4 |
| Det sanna | 22 | 6,8 |
| Försöket och känslan | 23–26 | 20,4 |
| Kritan hjälper | 27–32 | 34,3 |
| Barnet hittar | 33–35 | 15,7 |
| Märket | 36 | 11,0 |
| Hej då och ropet | 37–41 | 34,9 |
| **Scenen** | | **256,6 s = 4:17** |

Med prenumerera-kortet (ca 6 s) och outrot (ca 10 s) blir filmen **ca 4:33**. Det ligger i bibelns 4:30–5:00, i den nedre änden. Erfarenheten från 075 och 099 är att reaktioner och ansatser i grind 6 lägger till 15–30 s, så filmen landar troligen nära 4:50. Rösten är ca 80 s av scenen; resten är handling, ljud och pauser.

## Regelkoll

- [x] Ropet öppnar (rad 05) och stänger (rad 41). Mammas svar (rad 11) hörs före repliken om vart dinon ska (rad 13)
- [x] Avskedet är mjukt: familjen går lugnt i sin rad (rad 08), ingen blir rädd, inget sägs om det
- [x] Aldrig *ensam*, *borta*, *vilse* eller *hittar inte hem*
- [x] Handlingen före repliken, frågor före (07, 13, 15, 18, 20, 23, 27, 33, 38)
- [x] Gisspaus 3,5 s när hornen sticker upp (rad 18)
- [x] En känsla med namn, **ledsen**, syns i kammen och ansiktet 3 s innan Malin säger den (rad 25), och triceratopsen tröstar
- [x] Barnets svar vänder berättelsen, paus 4,5 s (rad 33)
- [x] En räkning ord för ord, tre horn som syns i bild (rad 21). Tre kommer igen i förbifarten (*fotspår med tre tår*, rad 36), utan räkning
- [x] Dinofaktan en gång, medan bilden visar den (rad 22). Artens namn en gång (rad 06)
- [x] Hej då till gästen (rad 40) och den fasta slutrepliken (rad 41)
- [x] Inga djurnamn: *dinon, mamma, syskonen, triceratopsen, trollsländan*
- [x] Aldrig *"Vad kan det vara?"*, inga stödrepliker, inga tomma medhåll, inga utdragna ord, ropet härmas aldrig av Malin
- [x] Inte *du* i berättelsen. *Du* bara i frågor (*"Ser du …?"*, *"Hör du?"*, *"Ska du …?"*)
- [x] Taggar: `[happy]`, `[warm]`, `[curious]`, `[playful]`. Inga `[excited]`, `[softly]` eller `[gently]`. Lugnet kommer ur pauserna, inte ur en långsammare röst
- [x] Kritan ritar fel först, sedan rätt (*för liten*, *lagom*), och *"Tack, kritan!"* direkt efter *"Varsågod"*
- [x] Inget läskigt: triceratopsen puffar med nosen, aldrig med hornen; ingen köttätare, inget mörker

## Avsteg

**Från `format/regler.md`:**

1. **Längden** är ca 4:33 med kort och outro, inte 3–4 min (som bibeln och Kritans bok).
2. **Introt** är titeln i himlen, inte logotypen och titelkortet. Ingen zoom in eller ut, ingen kritiris: kameran åker ner ur himlen och slutar med kritringen runt dinon.
3. **Nya saker:** tre i stället för två (kartan, stenen, fotspårsmärket), plus ormbunkarna i en ny plats och fyra nya figurer (dinon, mamma, syskonen, triceratopsen). Bibeln säger att piloten får det, och att det sedan är en plats och en gäst per avsnitt.
4. **Övergångarna** *Genom bladen* (rad 02) och *Kartan* (rad 14, 36) är nya, utöver zoom, kritsvep, moln och kritiris.
5. **Fler än sex kamerainställningar** (helbild, halvnära, närbild, utsikten, kartan, trycket, följet).
6. **Fler än en fråga till tittaren:** fyra gisspauser och en vändpunktsfråga, som Kritans boks *Gissa, lära, lugnt*.
7. **Ingen lilla bilen.** Trollsländan tar dess plats, och den kommer tillbaka i sista bilden.

**Från bibeln:**

- **Kartan kommer efter ropet**, inte före. I piloten är familjen med i början, så kartan och *"Kritan visar vägen"* kommer först när mamma svarat (rad 13b–14). Från avsnitt 2 ligger kartan där bibeln säger.
- **Ropet hörs två gånger i början:** nära, medan familjen är ihop (rad 05), och långt borta (rad 11). Det är så barnet lär sig leken.

## Faktan i avsnittet

Källorna står i bibelns *Faktakoll*.

| Sägs eller syns | Källa |
|---|---|
| *"Triceratopsen äter växter. Precis som dinon."* | NHM: Triceratops "was a herbivore – a plant eater"; Parasaurolophus "lived on a diet of plants" |
| Tre horn (två pannhorn och ett noshorn), stor krage | NHM, Triceratops |
| Fotspåret med tre breda tår (en sådan som dinon) | NPS Denali: hadrosaurspår känns igen på tre breda tår |
| Ormbunkar, kottepalmer och trollsländor på dinosauriernas tid; inga gräsmattor | UCMP Berkeley (ormbunkar, kottepalmer, barrträd), Mueller m.fl. 2025 (en trollsländevinge från Dinosaur Park Formation, samma tid och plats som parasaurolophus), Nature News 2005 (gräs) |
| Dinon går på två ben | stil: parasaurolophus kunde gå på två ben men gick troligen mest på fyra (NHM). Sägs inte |
| Dinon tutar med kammen | berättelsen. Kammen var ihålig och kan ha gett ljud, men ingen vet säkert (NHM). Malin säger att *dinon* tutar, inte att arten gjorde det |
