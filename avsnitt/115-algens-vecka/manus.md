# Avsnitt 115 – Älgens vecka

Piloten för **Veckodagarna** ([`format/veckodagar.md`](../../format/veckodagar.md)): älgen går längs sju väggar, en färg per dag, och gör det som hör dagen till: förskolan på måndagen, pannkakor på torsdagen, fredagsmys, bad på lördagen. Malin gissar vad älgen gör, ibland fel. Ingen bok. Veckosången ligger sist på arket (ny 2026-12-24, [`suno.md`](suno.md)). Formen är [109 Vad gör älgen?](../109-vad-gor-algen/manus.md).

Idé: Sanna 2026-12-24 (*"plan learning weekdays recept"*, *"lets have similar style to älgen gör saker but with new wall color for each weekday"*, om stillbilden: *"i like it"*, och efter det första manuset: *"maybe we can come up with things more typical for the weekdays also?"*, *"Skriv om manuset"*). Raderna och sysslorna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ **version 2 godkänd av Sanna 2026-12-24** (*"Godkänn version 2"*): den typiska veckan, med ordningsfrågan och arkets frågor. Förslagen under *Öppet* gäller tills Sanna säger annat. Version 1, med 109:s sysslor, godkändes samma dag (*"Godkänn manuset"*) och ligger i [`aldre/`](aldre/manus-1.md). Slingan, meningen, de fasta replikerna och arket är oförändrade; sysslorna, sakerna och 10 av de 53 replikerna är nya | den här filen, [`rost.txt`](rost.txt) |
| 2 · Stillbild och saker | 🟡 **visas för Sanna.** Väggarna: 2026-12-24 *"i like it"* (riktningen, version 1:s sysslor). Pannkakorna är klara (`rekvisita/pannkakor.md`). Kontaktarket visar version 2:s sysslor, märket mot sin egen vägg, väggens överkant, den blå filten mot den blå väggen och papperet med hjärtat (ett förslag ritat i kod, inte i `rekvisita/`) | [`produktion/veckodagar/stillbild/v2.jpg`](../../produktion/veckodagar/stillbild/v2.jpg) (`node produktion/veckodagar/stillbild/bygg.mjs --v2`) |
| 3 · Röst | 🟡 **inspelad 2026-12-28 och ligger i filmen, Sanna lyssnar.** Godkänd att spelas in (Sanna 2026-12-25: *"Yes, record 115"*), en tagning, **71 rader** (Sannas fredag 2026-12-28; 70 rader och 2 021 tecken före det) enligt `alla.py`, med berättelsens åtta repliker (godkända 2026-12-26: *"Godkänn replikerna"*), i kön `produktion/youtube/inspelning-2026-12-28/alla.py` | [`rost.txt`](rost.txt) |
| 4 · Ljud | 🟡 alla ljud ligger i förhandsvisningen. Penseln mot papperet kommer från Freesound (`assets/ljud/effekter/pensel/`, **CC BY 4.0**, ska stå i YouTube-texten: *Brush Strokes on a Canvas by ChamoneSteyn (freesound.org), CC BY 4.0*). Ingen har lyssnat för den här filmen | *Rader* nedan, `ljud()` i `fframes/src/veckan.rs` |
| 5 · Animatik | ✅ tiderna är räknade ur den inspelade rösten 2026-12-28. `node fframes/bygg-rader.mjs` tar de riktiga längderna när filerna ligger i `assets/ljud/roster/algens-vecka/` och `veckodagar/` | [`fframes/src/rader.json`](fframes/src/rader.json) |
| 6 · Scenen | 🟡 **tionde förhandsvisningen 2026-12-28, med Malins röst, väntar på Sanna** (`film/algens-vecka-snabb-10.mp4`, 5:27, kortet `115`). Före den, sjätte förhandsvisningen 2026-12-26: berättelsen (en mening i älgens svar varje dag, replikerna godkända) och **kaninen och lammet vid krokarna på måndagen**, se *Berättelsen 2026-12-26*, 5:21. Före den, femte förhandsvisningen samma dag: färgburken med penseln i (i stället för målarhinken), se *Feedback 2026-12-26*. Före den, fjärde förhandsvisningen samma dag: målarhinken, sandlådan på golvet och märkena med bara saken. Före den, tredje förhandsvisningen 2026-12-25 kväll: omarbetad efter *"polish this video and make it better. look at story and learning of weekdays. maybe walking sequence is too long? or it will be filled with talk?"* och *"the end song is boring and not very balanced composition"*, se *Omarbetningen 2026-12-25*. Utan röst (replikerna står som text), med sången och effekterna. Ligger under Att granska på feedbacksidan som 115. Ingen slutrendering | [`fframes/`](fframes/), `film/algens-vecka-snabb.mp4`, `film/algens-vecka-snabb-text.mp4` |

## Feedback 2026-12-28

| Tid (förhandsvisning 7) | Sanna | Ändrat |
|---|---|---|
| 2:07 | *"polish arm holding pannkaka"* | armen sitter fast i axeln och vrids bara; klöven tar pannkakan i änden närmast älgen, och pannkakan räcker själv till munnen. Mellan tuggorna ligger den framför magen i samma klöv |
| 2:44 | *"frdag kan också vara sätta på en radio och dansa"* | Sannas val samma dag: **först radio och dans, sedan filten**. Nya repliker 27t, 29, 30 och 30m i `rost.txt` (71 rader). Fredagens märke är radion överallt |
| 5:00 | *"polish gap between foam and bathtub in sticker lördag"* | skummet i märket ligger över karets kant. I lördagens scen fanns ingen glipa |
| 5:12 | *"maybe more animals in second verse to make it more fun"* | kaninen och lammet springer in på *"Sju små märken på en rad"* och dansar med. När veckan sjungs en gång till hoppar älgen måndag–onsdag, kaninen torsdag och fredag, lammet lördag och söndag. Fortfarande tre figurer. Sången är oförändrad |

## Kort

| | |
|---|---|
| **Titel** | Älgens vecka (avsnitt 115) |
| **YouTube-titel (förslag)** | *Veckans dagar för små barn \| Älgens vecka \| Lilla Kritan* |
| **Figurer (3)** | **älgen** ([`algen-ella`](../../karaktarer/algen-ella.md)) bär filmen, **kaninen** ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md)) gräver i sandlådan på onsdagen, och **kaninen och lammet** ([`lammet-ludde`](../../karaktarer/lammet-ludde.md)) står vid krokarna på måndagen (Sanna 2026-12-26) |
| **Plats (1)** | remsan med sju väggar och benvitt golv `#FAF8F2`. Papper utan vägg före måndagen och ovanför väggarna |
| **Dagarna (7)** | måndag går till förskolan, tisdag målar, onsdag gräver, torsdag äter pannkakor, fredag dansar (och myser sedan under filten), lördag badar, söndag vilar |
| **Meningen** | *"På [dag] [gör] älgen [saken]."*, samma form alla sju dagarna |
| **Felgissningar (2)** | *Målar älgen?* (gräver), *Äter älgen?* (badar). Båda felorden har filmen redan haft |
| **Klistermärken (7)** | **dagens sak, stor och ensam** på en rund platta i dagens väggfärg, utan älgen (Sanna 2026-12-26: *"no elk in every sticker, focus on thing"*): ryggsäcken, papperet med hjärtat och penseln, spaden i sandhögen, pannkakorna, radion (filten före 2026-12-28), badkaret med ankan, kudden. Förut älgen i dagens handling |
| **Musik** | `gissa-glad-plockig` på 0,2 som i 109, halverad på söndagen, tyst under sången. **Ny:** veckosången `det-blir-sju` (38 s, Sanna gjorde den i Suno 2026-12-24) sist på arket |
| **Längd** | 5:27 med Malins röst (2026-12-28); 5:26 med uppskattade tider; 5:21 i förhandsvisningen med berättelsen och kompisarna på måndagen (5:05 utan dem), varav sången 38 s, före prenumerera-kortet och outrot. 71 repliker (de sex upptäcktsreplikerna godkända 2026-12-25 kväll, berättelsens åtta 2026-12-26, varav söndagens ersätter rad 43). Räknas om ur röstfilerna |

## Varför de här sysslorna

| Dag | Syssla | Det som hör dagen till |
|---|---|---|
| måndag | går till förskolan | veckan börjar: ryggsäcken hängs på kroken |
| tisdag | målar | en vanlig dag med pyssel |
| onsdag | gräver med kaninen | mitt i veckan, leker med en kompis |
| torsdag | äter pannkakor | pannkakor på torsdagar |
| fredag | dansar till radion, myser sedan under filten | fredagsmys (Sanna 2026-12-28: *"frdag kan också vara sätta på en radio och dansa"*, hon valde först radio och dans, sedan filten) |
| lördag | badar | lördag kommer av *lögardag*, baddagen |
| söndag | vilar | vilodagen |

Lördagsgodis är valt bort: filmen är för barn på 1–4 år.

## Saker framför väggarna

| Dag | Vägg | Sak | Bild | Älgens rörelse |
|---|---|---|---|---|
| måndag | solgul `#F2B53A` | ryggsäcken på golvet, klädhängaren på väggen | `ryggsack` (grön) eller `ryggsack-brun`, väljs i grind 2; `kladhangare` | gången (109) med ryggsäcken i handen; **ny:** hänger upp den |
| tisdag | korall `#F07A5F` | ett vitt papper på väggen och, på golvet under det, **färgburken** med röd färg: en låg turkos plastburk som förskolans färgburkar, med penseln stående i (Sanna 2026-12-26: *"add paintbucket"*, *"put the brush in the bucket"*, *"bucket more like colouring tub for preschool paint"*) | `pensel` (röd färg); papperet, hjärtat och burken i kod (`burken()` i `video.rs`) | **ny:** målar (penseln i handen, tre drag) |
| onsdag | grön `#5DB85C` | den låga sandlådan, spaden, kaninen. Lådan ligger på golvet: bilden är hoptryckt på höjden så att sandens bakre kant ligger vid golvets kant mot väggen (`LADTOPP`, `LADHOJD`) | `sandlada-lag`, `spade` | `grava` (109) |
| torsdag | teal `#2A8C7A` | pallen med tallriken och pannkakorna | `pall`, `tallrik`; `pannkakor` (traven och den rullade i klöven, Sannas bilder 2026-12-24) | `apple` (109) med pannkakan i stället för äpplet |
| fredag | blå `#3F6EA6` | radion på pallen, yllefilten hopvikt på golvet bredvid | `radio` (027), `pall`, `yllefilt` | **ny:** vrider på ratten, dansar i takt till radion (`gunga()`), drar upp filten |
| lördag | lila `#8A6BBE` | badkaret med badankan | `badkar-bla-kran`, `badanka` (som 112) | `bada` och `skum` (finns i riggen); kliver i över kanten som i 112 |
| söndag | röd `#D9534A` | golvkudden | `rekvisita/golvkudde` | gäspar, lägger sig på sidan (109 rad 39–48) |

Namnet på väggen, väggens kant mot golvet och prickarna ton i ton ritas i kod. Tre nya små rörelser (hänger upp, målar, drar upp filten). Pannkakorna är klara (`rekvisita/pannkakor.md`).

## Rader

Slingan är receptets: älgen går in framför den nya väggen → dagens namn (skrivs på väggen) → älgen går fram till saken och börjar → frågan → **gisspaus 2,5 s** → Malins gissning → märket slås upp → meningen → älgens svar → hej då till dagen (måndag och tisdag) eller ordningsfrågan *"Efter onsdag kommer …"* (från onsdagen), och skarven glider genom bilden.

Handlingen kommer alltid före Malins replik. Namnet på väggen tonas bort när älgen går fram till saken.

| # | Bild | Malin säger | Ljud |
|---|---|---|---|
| – | Benvitt papper utan vägg. Titeln *Älgens vecka* står på papperet i 3 s och tonas bort | – | `glimt` |
| 01 | Älgen går in från vänster, stannar, vinkar (armen bakom kroppen) | Hej, älgen! | `steg`, `brum-glad-2` |
| 02 | Halvnära, älgen ser klurig ut och tittar åt höger | Vad gör älgen den här veckan? | – |
| | Älgen går åt höger. Den gula väggen glider in från höger | | `steg` |
| **Måndag · går till förskolan** | | | |
| 03 | Älgen stannar framför den gula väggen och ser sig om. *Måndag* skrivs på väggen | Måndag! | `krita-ritar` |
| 04 | Älgen ser ryggsäcken på golvet, tar den i klöven och går åt höger. Kameran följer, väggens prickar glider förbi. Gisspaus | Vad gör älgen på måndag? | `steg` |
| 05 | Helbild, älgen går med ryggsäcken. Märket *måndag* | Jag vet! Går! | `pop`, `steg` |
| 06 | Klädhängaren glider in. Älgen stannar, sträcker sig och hänger ryggsäcken på en knopp | På måndag går älgen till förskolan. | `landa-mjuk` |
| | Svar: älgen klappar ryggsäcken och nickar, mallig | | `brum-glad-4` |
| 06k **ny** | Helbild: älgen har hängt upp väskan. Kaninen och lammet springer in från höger, bromsar och tar två lugna glädjehopp var, älgen blir jätteglad (Sanna 2026-12-26: *"have friends run in and jump after hanging bag playful"*) | Helgen är slut. Nu får älgen träffa kompisarna! | – |
| 06h **ny** | Kaninen vinkar, sedan lammet, och älgen vinkar tillbaka (armen bakom kroppen) | Hej, kaninen! Hej, lammet! | `kanin-gullig-2`, `ba-gullig-1`, `brum-glad-2` |
| 07 | Älgen tittar åt höger och går förbi kompisarna, som vinkar hej då och står kvar. Skarven glider genom bilden, gult ut, korall in. Raden är 1 s längre, så att kompisarna ryms på måndagens vägg | Hej då, måndag! | `steg` |
| **Tisdag · målar** | | | |
| 08 | Älgen stannar framför korallväggen, förvånad. *Tisdag* skrivs på väggen | Tisdag! | `krita-ritar` |
| 09 | Älgen ser papperet på väggen och penseln i färgburken, tar penseln ur burken och målar ett drag, ett till. Gisspaus, ett rött hjärta börjar synas | Vad gör älgen på tisdag? | `steg`, penseln |
| 10 | Halvnära. Märket *tisdag* | Jag vet! Målar! | `pop` |
| 11 | Närbild penseln: sista draget, hjärtat är klart. Älgen tar ett steg bakåt och tittar | På tisdag målar älgen ett hjärta. | penseln |
| | Svar: älgen fnissar, den har en röd prick på mulen. Sedan torkar den bort pricken med den fria klöven, två tag, och ler (Sanna 2026-12-25: *"need to wipe off red dot"*; raden är 1,4 s längre) | | `brum-fniss-2`, `prassel-tyg` lågt |
| 12 | Älgen ställer tillbaka penseln i färgburken och går åt höger. Skarven: korall ut, grönt in | Hej då, tisdag! | `steg` |
| **Onsdag · gräver** | | | |
| 13 | Älgen stannar framför den gröna väggen. *Onsdag* skrivs på väggen | Onsdag! | `krita-ritar` |
| 14 | Älgen hör något och tittar åt höger. Sandlådan glider in, kaninen sitter i sanden och gräver. Kaninen tittar upp, båda vinkar | Titta, kaninen! Hej, kaninen! | `sand`, `kanin-gullig-2` |
| 15 | Älgen tar en spade, ställer sig bredvid lådan och gräver bakom en sandhög. Båda gräver. Gisspaus | Vad gör älgen på onsdag? | `grav`, `sand` |
| 16 | Älgen stannar med spaden i luften och tittar på tittaren | Målar älgen? | – |
| 17 | Älgen ser skeptisk ut och vaggar nej, kaninen ruskar på öronen | Nej! | `brum-fniss-1`, `kanin-gullig-3b` |
| 18 | Båda gräver vidare. Märket *onsdag* | Gräver! | `pop`, `grav` |
| 19 | Närbild spaden och sanden, sedan helbild | På onsdag gräver älgen i sanden. | `grav`, `sand` |
| | Svar: de tittar på varandra och ler | | `brum-gullig-2b` |
| 20 | Älgen ställer ner spaden och vinkar, kaninen vinkar och stannar kvar | Hej då, kaninen! | `kanin-gullig-2` |
| 21 | Älgen går åt höger. Nästa färg tittar fram i bildens högerkant. **Paus 2 s** | Efter onsdag kommer … | `steg` |
| **Torsdag · äter pannkakor** | | | |
| 22 | Skarven glider genom bilden, grönt ut, teal in, och svaret kommer med färgen. Älgen stannar framför tealväggen och nosar i luften. *Torsdag* skrivs på väggen | Torsdag! | `krita-ritar` |
| 23 | Älgen ser pallen med pannkakorna, går dit, tar en rullad pannkaka och tar en tugga. Gisspaus, en tugga till | Vad gör älgen på torsdag? | `steg`, `mums-6` |
| 24 | Halvnära. Märket *torsdag* | Jag vet! Äter! | `pop` |
| 25 | Närbild mulen, sista tuggan. Traven på tallriken har blivit lägre | På torsdag äter älgen pannkakor. | `mums-5` |
| | Svar: älgen klappar sig på magen | | `brum-gullig-4` |
| 26 | Älgen går åt höger. Nästa färg tittar fram i bildens högerkant. **Paus 2 s** | Efter torsdag kommer … | `steg` |
| **Fredag · dansar** | | | |
| 27 | Skarven glider genom bilden, teal ut, blått in, och svaret kommer med färgen. Älgen stannar framför den blå väggen. *Fredag* skrivs på väggen | Fredag! | `krita-ritar` |
| 27t **ny** | Älgen går mot radion, som står på en pall. Filten ligger hopvikt på golvet bredvid (inne i rad 28) | Titta, en radio! | `steg` |
| 28 | Älgen vrider på den röda ratten, radion spelar och noterna stiger. Hon tar tre danssteg åt vänster på slagen och dansar i takt. Gisspaus | Vad gör älgen på fredag? | `lampa-klick-2`, `stada-radion` ur radion (bädden är tyst så länge) |
| 29 **ny text** | Halvnära, älgen dansar. Märket *fredag* (radion) | Jag vet! Dansar! | `pop`, radion |
| 30 **ny text** | Helbild, dansen fortsätter, armarna är nere fyra slag och uppe fyra slag | På fredag dansar älgen till musiken. | radion |
| 30m **ny** | Klipp: älgen sitter och drar upp filten till hakan. Närbild ansiktet över filtkanten, hon blundar. Radion spelar lågt | Sedan myser älgen under filten. | `prassel-tyg`, `brum-gullig-2b` |
| 30s | Svar: älgen kryper ihop lite till, klövarna sticker fram under filten | Veckan på förskolan är slut. Nu är det helg! | `brum-gullig-4` |
| 31 | Älgen viker undan filten, reser sig och går åt höger. Nästa färg tittar fram i bildens högerkant. **Paus 2 s** | Efter fredag kommer … | `prassel-tyg`, `steg` |
| **Lördag · badar** | | | |
| 32 | Skarven glider genom bilden, blått ut, lila in, och svaret kommer med färgen. Älgen stannar framför den lila väggen. *Lördag* skrivs på väggen | Lördag! | `krita-ritar` |
| 33 | Älgen ser badkaret, går dit och kliver i över kanten. Skum, badankan guppar förbi, älgen plaskar lite. Gisspaus | Vad gör älgen på lördag? | `steg`, `plask`, `badanka-pip` |
| 34 | Älgen stannar med klövarna på kanten och tittar på tittaren | Äter älgen? | – |
| 35 | Älgen vaggar nej och fnissar, skum på hornet | Nej! | `brum-fniss-1` |
| 36 | Älgen plaskar igen. Helbild. Märket *lördag* | Badar! | `pop`, `plask` |
| 37 | Halvnära: älgen puttar på ankan, den guppar tillbaka | På lördag badar älgen med ankan. | `badanka-pip`, `plask` |
| | Svar: älgen kliver ur över kanten och ruskar av sig vattnet | | `skaka-vatten`, `brum-glad-2` |
| 38 | Älgen går åt höger, lite långsammare. Nästa färg tittar fram i bildens högerkant. **Paus 2 s** | Efter lördag kommer … | `steg` |
| **Söndag · vilar** | | | |
| 39 | Skarven glider genom bilden, lila ut, rött in, och svaret kommer med färgen. Älgen stannar framför den röda väggen och gäspar stort. *Söndag* skrivs på väggen | Söndag! | `gaspning-2`, `krita-ritar` |
| 40 | Älgen ser golvkudden, går dit, kliver upp, sätter sig och lägger sig på sidan med huvudet på armen. Den blundar. Gisspaus | Vad gör älgen på söndag? | `steg`, `lagga-sig` |
| 41 | Halvnära, älgen ligger stilla. Märket *söndag* faller in mjukt | Jag vet! Vilar. | `pop` |
| 42 | Närbild ansiktet, lugna andetag | På söndag vilar älgen. | `brum-gullig-4b` |
| 43 | Helbild, ett öra rycker till | Vila skönt, älgen. | – |
| **Klistermärkesarket** | | | |
| 44 | Kameran glider upp över väggens överkant till benvitt papper. Sju märken faller in, fyra över tre, i veckans ordning | En gång till! | `glimt`, `pop` |
| 45–51 | Ett märke i taget studsar till på sitt ord, ca 2,5 s var. De två sista lugnt | Måndag! Tisdag! Onsdag! Torsdag! Fredag! Lördag. Söndag. | handlingens ljud lågt |
| 52 | Alla sju märkena sitter stilla. **Gisspaus 2,5 s** | Vilken dag äter älgen pannkakor? | – |
| 53 | Torsdagens märke studsar till och glimtar | På torsdag! | `pop`, `mums-5` lågt |
| 54 | Alla märkena stilla igen. **Gisspaus 2,5 s** | Vilken dag badar älgen? | – |
| 55 | Lördagens märke studsar till och glimtar | På lördag! | `pop`, `plask` lågt |
| 56 | Alla sju märkena gungar till en gång tillsammans | En hel vecka! | `glimt` |
| – **ny** | **Sången på veckoremsan** (omgjord 2026-12-25 kväll, Sanna: *"the end song is boring and not very balanced composition"*; replikerna är orörda). Märkena lägger sig i en rad, och bakom dem rullas sju pappersremsor ner, en per dag i dagens färg, måndag till söndag, över hela bilden. Älgen går in från vänster och **hoppar från dag till dag**: hon landar i dagen på dess namn, märket växer, remsan lyser och namnet skrivs på remsan. Mellan hoppen gungar hon i takt, tittar upp på märket och pekar. *"det blir sju!"*: armarna upp och ett hopp, alla märken gungar. Vers 2: hon ser längs raden, gäspar på *"Söndag somnar"*, bilden blir lite mörkare (natten) och hon går ut till höger. På *"Måndag vaknar"* blir det ljust och hon kommer in från vänster till måndagen: **efter söndag kommer måndag**. Vers 3: en gång till genom veckan, armarna uppe | – (sången, tiderna i [`suno.md`](suno.md)) | `det-blir-sju` hel, en gång, bakgrundsmusiken tyst |
| **Hej då** | | | |
| 57 | Samma bild: älgen står i söndagen och vinkar, hela veckan står kvar med märken och namn | Hej då, älgen. Vi ses! | `brum-glad-2` |
| – | Prenumerera-kortet, outrot | – | – |

## Omarbetningen 2026-12-25 (kväll)

Sanna: *"polish this video and make it better. look at story and learning of weekdays. maybe walking sequence is too long? or it will be filled with talk?"* och *"the end song is boring and not very balanced composition"*.

**Det genomgången visade** (den förra förhandsvisningen, 5:17): älgen går i 82 s, 30 % av filmen före sången, och Malin pratar bara under 18 av dem (22 %). Efter varje dags namn var det tyst i 7–8 s (11 s på söndagen) medan älgen gick till namnet, stannade, gick till saken och plockade upp den. Gången fylls alltså inte av röst.

| Ändrat | Hur | Status |
|---|---|---|
| **Kortare väg till nästa dag** | älgen stannar framför dagens namn 2,0–3,4 s in i namnraden i stället för 4,5 (`ANK` i `veckan.rs`, `NAMN` i `bygg-rader.mjs`), så kort som går utan att nästa vägg syns i förväg (provet `nasta_vagg_gomd`). Nästa färg tittar fram redan medan Malin frågar *"Efter onsdag kommer …"*, och svaret kommer direkt efter pausen. Måndagen är orörd (väggen får inte synas bakom titeln). 12 s kortare, inga repliker rörda | byggt |
| **Namnet står kvar** tills älgen går mot saken (förut tonades det bort medan hon stod kvar) | `namnet()` | byggt |
| **En replik när älgen ser saken** | sex nya, korta rader i tystnaden på väg till saken, som onsdagens *"Titta, kaninen!"* redan gör: *Titta, en ryggsäck!* (rad 04), *Titta, en pensel!* (09), *Mmm, pannkakor!* (23), *Åh, en filt!* (28, sedan 2026-12-28 *Titta, en radio!*), *Titta, ett badkar!* (33), *Åh, en kudde.* (40). Saken får sitt ord, barnet får en ledtråd till gissningen och det längsta tysta stycket blir ca 3 s. De flyttar inga tider | **godkända av Sanna 2026-12-25 kväll** (*"Ja, spela in dem"*). De ligger i `rost.txt` (som `03t`, `08t`, `22t`, `27t`, `32t`, `39t`, efter dagens namn) och spelas in med resten 28/12 |
| **Sången på veckoremsan** | se raden *Sången* ovan. Dagarnas ordning syns som sju remsor bredvid varandra, älgen går åt höger genom veckan som i filmen, och efter söndagen kommer måndagen | byggt, `remsan()` i `veckan.rs` och `video.rs` |
| **Hej då med hela veckan i bild** | älgen vinkar från söndagen, märkena och namnen står kvar | byggt |

**Berättelsen:** filmen är en gissningslek som 109, inte en saga, och det är rätt form för åldern. Bågen finns: veckan börjar med ryggsäcken, går över lek och mat till fredagsmys, bad och vila, och sången visar att veckan börjar om. Svagast är måndagen, där handlingen är *går* i en film där älgen går hela tiden (punkt 2 under *Öppet*); med *"Titta, en ryggsäck!"* blir det tydligare vad hon gör.

**Inte ändrat:** ramsan på arket (Sanna valde 5:15 med ramsan samma dag), gisspauserna, de 57 godkända replikerna, sysslorna.

## Feedback 2026-12-26

Sannas tre anteckningar på tredje förhandsvisningen, och *"polish and look for improvement areas"*.

| Tid | Sanna | Ändrat |
|---|---|---|
| 0:57 | *"add paintbucket"* | en målarhink med röd färg står på golvet till höger om papperet, bakom älgens väg (`HINK` i `veckan.rs`, `hinken()` i `video.rs`). Ritad i kod som papperet och filten: Flow hade nått dagens gräns. **Sanna 2026-12-26: *"Behåll hinken"***, den byts inte mot en Flow-bild. Älgen doppar inte penseln |
| 1:21 | *"place sandbox better on floor, now it looks up on wall"* | sandlådan låg med hela sanden över golvets kant. Bilden är hoptryckt till ca 57 % på höjden och flyttad ner, de som gräver står 149 px lägre (`SANDY` 885), och helbilderna ligger lite högre så att lådans framkant ryms. En svag skugga under lådan |
| 4:42 | *"maybe item in same sticker will be easier to see"*, sedan *"no elk in every sticker, focus on thing"* | alla sju märkena visar bara dagens sak, i dagarna, på arket och i sången |
| putsen | | i sången står älgen 0,22 dag innanför mitten i måndagen och söndagen (`INAT`), förut gick armarna utanför bilden när hon pekade och vinkade. Natten över remsan är blåare och mindre grå |

**Efter fjärde förhandsvisningen (Sanna 2026-12-26):** *"Behåll hinken"* (ingen Flow-bild), sedan *"put the brush in the bucket"* och *"also bucket more like colouring tub for preschool paint"*. Hinken är omritad till en **färgburk**: låg, bred, turkos plast med tjock kant, röd färg i och en droppe över kanten, utan handtag (`burken()` i `video.rs`). Den står på golvet under papperet, inom räckhåll (`BURK` i `veckan.rs`), och penseln står i den med borsten nere i färgen (`PENSEL_BURK`). Älgen tar penseln ur burken, målar och ställer tillbaka den. Burkens framsida ritas framför borsten, också över älgen medan hon lyfter och ställer ner penseln (`burk_over`), och penseln vrids först när spetsen är uppe ur burken, så att inget går genom burkens kant. Penselns skaft går framför papperets nedre vänstra hörn; hjärtat är fritt.

**Sett i genomgången, inte ändrat** (förslag till Sanna): på arket fyller de sju märkena bara bildens mitt; fredagens filt, lördagens badkar och söndagens kudde är alla blå, så de tre sista märkena liknar varandra i färgen.

## Berättelsen 2026-12-26 (replikerna godkända)

Sanna efter femte förhandsvisningen: *"maybe a bit more story like måndag är tillbaka till förskolan efter helgen och får träffa alla kompisar. tisdag målar och leker osv"*.

Gissningsleken, meningen och de fasta replikerna är orörda. Varje dag får **en mening till, i älgens svar** (raderna `NNs`, som förut var utan röst), och söndagens sista rad får en mening till. Tillsammans berättar de veckan: helgen är slut och förskolan börjar, veckan på förskolan tar slut på fredagen, helgen är ledig, och efter söndagen kommer måndagen igen (det sången sedan visar).

| Rad | Bild (oförändrad) | Malin säger (ny) |
|---|---|---|
| 06k (ny rad) | kaninen och lammet springer in och hoppar, älgen ser dem | Helgen är slut. Nu får älgen träffa kompisarna! |
| 06h (ny rad) | kaninen vinkar, lammet vinkar, älgen vinkar tillbaka | Hej, kaninen! Hej, lammet! |
| 11s | älgen fnissar med en röd prick på mulen, sedan torkar den bort den | Oj! Färg på mulen! |
| 19s | älgen och kaninen ser på varandra och ler | Det är roligt att leka med en kompis. |
| 25s | älgen klappar sig på magen | Nu är älgen mätt i magen. |
| 30s | älgen kryper ihop under filten | Veckan på förskolan är slut. Nu är det helg! |
| 37s | älgen har klivit ur badet och skakat av sig vattnet | Det är helg. Ingen förskola i dag! |
| 43 | älgen sover på kudden | Vila skönt, älgen. **I morgon är det måndag igen.** |

- **Godkända av Sanna 2026-12-26** (*"Godkänn replikerna"*). De ligger i [`rost.txt`](rost.txt) (06k, 06h, 11s, 19s, 25s, 30s, 37s och den längre 43) och spelas in med resten 28/12; `rost-nya.txt` är borttagen. Bilden är inte godkänd än (sjätte förhandsvisningen).
- **Tiden:** meningen börjar efter älgens ljud (lördagen efter att vattnet är avskakat, tisdagen före torkningen). Fyra rader blev längre och måndagen fick två nya rader, filmen 5:21 (förut 5:05). Utom på måndagen är inga rörelser ändrade, älgen står kvar medan Malin talar.
- **Kompisarna på måndagen** (Sanna 2026-12-26: *"add the rabbit on monday"*, *"and add lamm"*): **kaninen och lammet** springer in till krokarna när väskan hänger (ändrat efter sjätte förhandsvisningen, se [`LAGE.md`](LAGE.md)) och står till höger om klädhängaren, strax bakom älgens väg (`KOMPIS` och `kompis()` i `veckan.rs`). De ser på älgen hela tiden, vinkar när Malin hälsar (kaninen med 112:s lägre vinkning, lammet med riggens) och vinkar hej då när älgen går förbi framför dem. Kaninen ritas som i sandlådan, lammet med `kritan::ludde` (bilderna ur `lammet-ludde/premium/cut-krita`, 62 % så att kroppen blir lika stor som kaninens). Älgen ser dem, blir jätteglad och vinkar (`halsar()`). Provet `kompisarna_pa_mandagens_vagg` håller dem på måndagens vägg när röstens tider byts. Tre figurer är formatets tak.
- **Inte gjort:** kompisarnas ryggsäckar på de andra knopparna (det finns bara en ryggsäcksbild), och tisdagens hjärta *till kompisarna*.

## Rösten

Malin, Eleven v4, en tagg per replik: `[happy]`, `[curious]`, `[warm]`, `[playful]`. Hela manuset i en tagning, delat vid pauserna.

**De fasta replikerna** används i alla veckofilmer och flyttas efter godkännandet till en egen mapp (`assets/ljud/roster/veckodagar/`): de sju namnen (03, 08, 13, 22, 27, 32, 39), de två hej då (07, 12), de fyra ordningsfrågorna (21, 26, 31, 38), arkets ramsa (45–51), *En gång till!* (44) och *En hel vecka!* (56). Nästa film spelar bara in sina egna 35 repliker.

## Skillnader mot receptet

- **Sysslorna hör dagen till**, i stället för 109:s lekplats. Det kostar tre nya små rörelser och en ny sak.
- **Måndagens handling är att gå**, och klädhängaren visar vart: älgen hänger upp ryggsäcken, som i förskolans hall. Förskolan syns inte på annat sätt.
- **Onsdagen frågar om älgen, inte om kaninen**, så att frågan och meningen har samma form alla sju dagarna.
- **Meningen får saken med** där det finns en: *till förskolan*, *ett hjärta*, *i sanden*, *pannkakor*, *under filten*, *med ankan* ([[tydliga-repliker]]). Söndagen har bara handlingen.
- **Ordningsfrågan och arkets frågor** är inlagda efter Sannas *"Lägg in båda"* (2026-12-24), se *Pedagogiska idéer* i receptet. Arkets fråga heter *"Vilken dag …?"* och inte *"När …?"*, så att barnet hör att svaret är en dag.
- **Filmen börjar på papper utan vägg**, som 109. Veckan börjar när den gula väggen glider in.
- **Väggen har en överkant**, så att kameran kan glida upp till papperet för arket.

## Längden

**Förhandsvisningen är 5:05** (förut 5:17), varav sången 38 s. Den blev längre än uppskattningen därför att gången mellan sakerna, gisspauserna och älgens svar har fått sin tid. Den 25/12 kortades gången till namnet med 12 s (*Omarbetningen 2026-12-25*).

Första uppskattningen, före scenen och sången, var ca 3:40 (220 s): början 12 s, måndag 25 s, tisdag 23 s, onsdag 30 s, torsdag 21 s, fredag 22 s, lördag 25 s, söndag 20 s, arket 36 s, hej då 6 s. Räknas om ur röstfilerna och igen när rörelserna har fått sin tid (109 växte 12 s där).

## Gissa, lära, lugnt

- **Gissa (sju gånger, 2,5 s):** frågan kommer medan handlingen pågår.
- **Ordningen (fyra gånger, 2 s):** *"Efter onsdag kommer …"* medan älgen går mot nästa vägg. Nästa färg tittar fram som ledtråd, och svaret är dagens namn när väggen glider in. Måndag och tisdag har *"Hej då"* i stället, så att barnet först får höra hur det går till.
- **Minnas (två gånger, 2,5 s):** på arket frågar Malin vilken dag älgen åt pannkakor och badade, och märket svarar.
- **Lära:** sju dagar, var och en fem gånger (namnet, frågan, meningen, hej då eller ordningsfrågan, arket; söndagen fyra), torsdag och lördag en gång till i arkets frågor. Varje dag har en syssla som barnet kan känna igen från sin egen vecka.
- **Visa, vänta, säg:** handlingen först, Malin efter.
- **Lugnt:** inget går genom något (älgen gräver bredvid en liten sandhög, kliver i och ur badet via kanten, pannkakan och penseln går framför kroppen), ingen figur vänds runt, klövarna syns alltid (också under filten och i badet, över kanten), inga stödrepliker, ingen rörelsefråga till barnet, söndagen slutar stilla.

## Avsteg i scenen

- **Rad 11:** älgen kliver inte bakåt för att titta på hjärtat, den lutar sig och ler. En figur som backar ser ut att glida.
- **Fredagen:** filten byts i två raka klipp, från hopvikt på golvet till över knäna och tillbaka. Den utbredda filten är ritad i kod med yllefiltens färger, så att den kan dras upp.
- **Klistermärkena** sätts ihop av sakernas egna bilder ur `assets/rekvisita/` (`fframes/marken.py`); papperet med hjärtat och badkarets skum ritas där. Före 2026-12-26 var de beskurna ur filmens bildrutor, med älgen.
- **Badet:** älgen tar två små skutt, upp på kanten och ner i vattnet, i stället för ett stort hopp. Samma väg ut.
- **Fredagen:** bara klövarna syns över filtens kant. Armarna framför filten såg ut att växa ur mulen.

**Val i natten till 2026-12-25, inte sedda av Sanna än:** badet i två skutt, klövarna över filten, detaljbilden på onsdagen utan ansikte (spaden och benen), ~~pricken på mulen som sitter kvar till klippet i sandlådan, örat som rycker varannan takt i sången~~ (ändrade 25/12 efter Sannas feedback: pricken torkas bort i närbilden, älgen dansar i sången), dagens namn som är borta innan älgen går vidare, kaninens närbild i början och slutet av onsdagen (så att älgen kan kliva i och ur lådan utom bild), söndagens älg som ligger åt höger, och tisdagen och söndagen 0,5 respektive 0,8 s längre.

## Öppet

1. **Sysslorna:** godkänn eller byt, dag för dag.
2. **Måndagen:** *går till förskolan* med ryggsäcken och klädhängaren (förslaget). Förskolan syns bara som kroken. Alternativ: tvättdag, älgen hänger tvätt på en lina.
3. **Tisdagen:** älgen målar ett rött hjärta, eftersom penseln som finns är doppad i rött. Annat motiv?
4. **Fredagen:** bara filten (förslaget), eller filten och nallen?
5. **Lördagen:** badet (förslaget) eller lördagsgodis?
6. **Söndagen:** *vilar* (förslaget) eller *sover*?
7. **Andra språk:** pannkakor på torsdagar och bad på lördagar är svenskt. Den engelska filmen behöver minst en egen torsdag, alltså en ny bild och inte bara en ny röst.
8. **Märket mot sin egen vägg** och den blå filten mot den blå väggen: visas i kontaktarket och i förhandsvisningen, Sanna väljer.
9. Receptets öppna punkter (väggfärgerna, prickarna, namnet på väggen, natten) gäller också här.
