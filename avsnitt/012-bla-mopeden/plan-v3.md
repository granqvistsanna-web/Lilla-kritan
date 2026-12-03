# 012 Blå sången – plan v3 (2026-11-30, Sanna valde tagning 1; kroken ändrad samma dag från "bubbligaste", som Sanna tyckte var komplicerat, till tittut i tunneln)

Ersätter planen i README.md, sang.md och suno.md (v2, 2026-11-05) om Sanna säger ja. Form: `format/fargsang-v2.md` (013, 011). Sången är vald och storyboarden är ett utkast; inga scener är gjorda.

## Ny sång (Sanna 2026-12-01)

`sang.m4a` är nu Sannas Suno-tagning "Blåa tåget" (2:46,8, 106,8 bpm), oklippt. Den förra (tagning 1) ligger i `sang-fore-ny.m4a`, dess tider i `rader-fore-ny.txt`, dess scenkod i `scener-fore-ny/` och förhandsvisningen i `film/avsnitt-012-forhandsvisning-forra.mp4`. **Text, tider, klipptabell och storyboard längre ner i planen gäller den förra sången.** Orden och tiderna för den nya: `rader.txt`.

Scenerna (sångtid): `ralsen` 0–88,9, `discot` 88,9–117,4, `slutet` 117,4–166,8 (ny, samma kod som ralsen: sista refrängen i tunneln och hejdå). Rälsens spel är kvar; `TID` i `ralsen/scen.js` räknar om sångtiden. `scener/forhandsvisning.sh` sätter ihop ritintrot, scenerna och sången.

- Frågan "Vad mer är blått?" finns inte i den nya texten. Tungan kommer på "blå på tungan! Oj!" i discot.
- Dansen: klappa, stampa, göm/tittut, hoppa, vinka, göm/tittut, hoppa (25 s).
- Första refrängen: "Blå" 19,6 s (gräns 20). Mellanspelet är 27 s (receptet 10–17) och sången slutar med 23 s instrumentalt, där tåget kör hem förbi tvättlinan och busken.
- Avsnittstid = sångtid + 17,9 (sångintrot 7,3 + ritintrot 10,6).

**Sannas ändringar 2026-12-01 (andra omgången):** kritan ritar ett vanligt ånglok (`taget-blatt/cut/lok-rit.png`), repliken "Något långt" är borta ur ritintrot, loket i filmen har fått hytt och tak (`cut/lok-tak-*.png`, `klipp-tak.py`), lugn platta utan moln (`ralsen-lugn.jpg`, `storyboard-v2/lager/platta-lugn.py`). Övergångar: ett kritsvep (36,7), moln in i och ut ur discot, kritirisen på slutet; resten raka klipp. Räven skuttar fram, hoppar in i hytten och landar mjukt (`ombord()` i ralsen). Discot dansar efter lk-figur 3c, alla tre i bild. Tunneln är 13 % högre så att taket går in.

**Valt 2026-12-01 (Sanna: "Ljusblå"):** ljusblå himmel i rälsen, `ralsen-ljusbla.jpg` (`platta-lugn.py bla`), strumpan mörkare blå, kullarna och kritsvepet gröna ("less orange"), tvättlinan glider in i bild från 05a (ingen rök där), två vantar i stället för rosa strumpan. Den orange finns kvar i `ralsen-lugn.jpg`. Avviker från "Inget annat blått i bakgrunderna" på Sannas begäran.

**Intro, slut och puts 2026-12-01 (Sanna: "gör sångintro, prenumerera-kort och outro och polish flow and animations overall"):** blått sångintro (`intro/`, svepet glider ut i ritscenen), `film/satt-ihop.sh` sätter ihop allt. Sångens instrumentala slut (143–166 s) bär nu hela avslutet: tåget åker iväg, kritirisen sluter sig runt räven (150,8–152,9), prenumerera-kortet (153,2–159,9) och outrot (`scener/outro`, 159,9–166,8: dagens teckning, figurerna vinkar, tåget rullar ut och lämnar LILLA KRITAN efter sig, blått kritsvep). Tvättlinan och busken på hemvägen (13d, 13e) är därför borta. Putsat: tvättbjörnen och pandan kliver på som räven, kameran glider längs tåget i 07a, 07f, 13b och 13c i stället för att skära av loket, rökpuffar på "Tut, tut", räven suckar i 07b, alla kikar upp och fnissar när de gömmer sig i discot, lugn inzoomning i långa bilder.

**Feedback på slutfilmen 2026-12-01 (16 punkter):** hela jingeln i introt (8,7 s, avsnittstid = sångtid + 19,3), lägre ljud i ritscenen (kritan 1,6 → 0,6, skogen 5 → 1,8), rävläten över "Tut, tut!" (3,95 och 4,5 s), räven 14 % större i hytten (`FSR` 0,5), 03a–03d och 04g med vidare utsnitt, kameran följer fågeln in (05a) och glider vidare till strumporna utan klipp (05c–05d), nytt par strumpor (`rekvisita/strumpor-bla.md`), bärbusken 6,5 s i stället för 3,7 (05e och 06a borttagna ur `ralsen`), 06e och 07a är samma tagning så att kullen står kvar, en sten på rälsen (hjulen rullar över den) får de översta bären att falla, dansmärket är en liten räv som gör rörelsen, jätteglad blundar bara en kort stund per åtta slag (`blundar` i `varld.js`).

## Vad som ändras mot v2-planen

| Förut | Nu | Varför |
|---|---|---|
| Kaninen på blå moped | **Räven kör blåa tåget** | Kaninen kör redan brandbilen i 013. Orange mot blått är den starkaste kontrasten. "Tåg" är ett ord små barn kan |
| Repliker vid äppelträdet, djurnamn | Berättaren i ritintrot, inga figurrepliker, inga namn | 013:s form |
| Klocka, boll, flagga, blåbär | **Fågel, strumpa, blåbär** + överraskningen **tungan** | Bilderna finns. En sak per fråga |
| Sjungna läten (plopp, ding, studs) | Kören upprepar orden, ljuden läggs i klippet | Regeln från 030 |
| Lång vers 2–3 om hinken | Två instrumentala mellanspel à 4 takter | 011 |

## Figurer, platser, saker

- **Figurer (3):** räven (kör), tvättbjörnen (plockar blåbär), pandan (åker med i sista vagnen). Alla har v2-rigg och ingen har varit med i en färgsång.
- **Platser (2):** Rälsen (ny platta: smörgul himmel, grön kulle, rälsen i kod, blåbärsbusken står här) och Tunneln (samma platta med tunnelkullen framför). Discot är undantaget, som i systersångerna.
- **Nya saker (2): tunneln** (en grön kulle med en rund öppning, i två lager så att tåget åker bakom framkanten och aldrig genom den) och **blåa tåget.** Lok och en lös vagn som kan kopieras. Öppna, så att figurerna syns från magen och upp. Utan ansikte.
- **Finns:** blå fågeln (`smafaglar`, vinge och näbb i 043:s `fagel.js`), blå strumpan (`strumpor`, ljus, mörkas lite), blåbärsbusken (059). **Lösa blåbär** ritas i kod, så att det bara blir två nya saker.
- **I kod:** räls, vita rökpuffar, blå tungor, blått disco.
- **Inget annat blått i bakgrunderna** utom den ljusblå himlen (Sanna 2026-12-01).

## Kroken: Tittut, blå!

Tåget åker in i tunneln och försvinner. *Var är tåget?* Barnet väntar, och så kommer det ut: *Tittut! Tittut, blå!* Samma lek varje gång, så barnet kan den i andra refrängen. Tungan på slutet är också ett tittut. Tunneln är kort och ljus, kameran stannar utanför och räven skrattar när han kommer ut.

## Bilden: tåget växer

Varje blå sak får en egen vagn när den sjungs om: först fågeln, sedan strumpan, sedan blåbären. Barnet ser hela raden i refräng 2, och i sista refrängen kommer vagnarna tillbaka en per rad som klistermärken.

| Del | Bild |
|---|---|
| Ritintro | Kritan ritar tåget (kontur och detaljer ur bilden). Malin: "Titta!" … "Ett tåg! Ett blått tåg!" … "Nu åker vi!" |
| Vers 1 | Räven kör längs rälsen. Små vita rökpuffar ur skorstenen |
| Refräng | Tåget kör in i tunneln, sista vagnen försvinner på "in, in, in". Tom räls på "Var är tåget?", bara en rökpuff över kullen. På "Tittut!" tittar räven ut, sedan kommer hela tåget |
| Vers 2 | Fågeln landar på vagn 1. Strumpan hänger på en lina och ramlar ner i vagn 2. Tåget stannar vid busken, tvättbjörnen häller blåbär i vagn 3 |
| Refräng 2 | Samma tunnel, nu kommer vagnarna ut en i taget: räven, fågeln, strumpan, blåbären, pandan |
| Mellanspel 1 | Tåget bromsar till, några blåbär rullar av över vagnens kant och ner på marken. Räven tittar efter dem |
| Mellanspel 2 | Fågeln hoppar efter och plockar upp dem. Räven säger tack med tassen. Alla äter, inne i munnen |
| Frågan | "Vad mer är blått?" Alla håller tassarna för munnen. Två takter paus. "Tittut!": tassarna bort och räven räcker ut tungan, den är blå. Alla tre räcker ut tungan |
| Discot | Räven, tvättbjörnen, pandan. Rulla armarna som hjul, gömma ögonen, tittut, hoppa |
| Sista refrängen | En blå sak per rad. Tåget kör in, hejdå, kritirisen |

Favoriter: strumpor, tvättbjörn, mun och tunga, äta.

**Ljud i klippet:** tut, rälsdunk, fågelpip. Rullande bär i mellanspel 1.

## Text och Suno

Planen var ca 2:20–2:30, tagning 1 blev 2:18. Egen text och melodi. Ekot är alltid samma ord.

```
Title: Blå sången
```

```
Style: playful bouncy toddler pop, steady 116 bpm, unhurried, train-like chugging rhythm from soft shaker and brushed snare, round plucky marimba, bright ukulele, warm upright bass, soft handclaps, glockenspiel on the chorus, very simple repetitive nursery melody, the same melody in every chorus, one warm friendly adult female singer, clear and smiling like a preschool teacher, she sings the echoes in parentheses herself as a soft harmony, the music gets small and sneaky on "Var är tåget?", one short hush, then a bright happy burst on "Tittut!", "blå" sung long as "blåå", clear Swedish diction, two short 4-bar instrumental breaks and one quiet 2-bar pause exactly where marked, dance part with clear space after each line, final chorus biggest and happiest, short ending. Sing only the lyrics given, word for word, in order, never add verses, never skip a section, same tempo throughout, about 2:25
```

```
Exclude: kids choir, children's voices, childlike vocals, high squeaky voice, male vocals, breathy, rock, heavy drums, loud drops, screaming, autotune, rap, reggae, country, funk, marching band, tempo changes, fast tempo, rushed vocals, long solo, long intro, spoken intro, real train sounds, sound effects, english pronunciation, ballad, extra verses, singing in the instrumental breaks
```

```
[Intro - 2 bars, chugging shaker and marimba]

[Verse 1 - playful, clear]
Här kommer tåget! (Här kommer tåget!)
Det blåa tåget! (Det blåa tåget!)
Rullar på rälsen! (Rullar, rullar!)
Kom, vi åker med! (Åker med!)

[Chorus - bouncy, hand claps]
Blå, blå, blå! (Blå, blå, blå!)
Blåa tåget kör! (Blåa tåget!)
In i tunneln! (In, in, in!)
Var är tåget? (Var är tåget?)
[one beat of silence]
Tittut! (Tittut!)
Tittut, blå! (Tittut, blå!)

[Verse 2 - question and answer, clear pauses]
Vad är blått? (Vad är blått?)
En fågel! (Blå fågel!)
Vad är blått? (Vad är blått?)
En strumpa! (Blå strumpa!)
Vad är blått? (Vad är blått?)
Blåbär! (Blåa bär!)

[Chorus - same melody, full band]
Blå, blå, blå! (Blå, blå, blå!)
Blåa tåget kör! (Blåa tåget!)
In i tunneln! (In, in, in!)
Var är tåget? (Var är tåget?)
[one beat of silence]
Tittut! (Tittut!)
Tittut, blå! (Tittut, blå!)

[Instrumental - 4 bars, same tempo, thin and a little puzzled, marimba and bass, no vocals]

[Instrumental - 4 bars, same tempo, full band back, happy and bouncy, no vocals]

[Question - soft, only ukulele]
Vad mer är blått?
Kan du se?
[Break - 2 bars, quiet held chord, no vocals]
Tittut! (Tittut!)
Tungan är blå! (Blå, blå tunga!)

[Dance - call and echo, same tempo, a short gap after each line]
Nu dansar vi! (Dansar vi!)
Rulla armar! (Rulla, rulla!)
Göm dina ögon! (Göm, göm!)
Tittut! (Tittut!)
Hoppa, hoppa! (Hoppa, hoppa!)
En gång till! (En gång till!)
Rulla armar! (Rulla, rulla!)
Göm dina ögon! (Göm, göm!)
Tittut! (Tittut!)
Hoppa, hoppa! (Hoppa, hoppa!)

[Final chorus - biggest and happiest, hand claps]
Blå fågel! (Blå fågel!)
Blå strumpa! (Blå strumpa!)
Blåa bär! (Blåa bär!)
Blå tunga! (Blå tunga!)
Blå, blå, blå! (Blå, blå, blå!)
Tittut! (Tittut!)
Tittut, blå! (Tittut, blå!)

[Outro - short and playful]
Hej då, tåget! (Hej då!)
Hej då, tåget! (Hej då!)

[End]
```

## Mot receptet (format/fargsang-v2.md, 30/11)

| Regel | Planen |
|---|---|
| Huvudfiguren har inte avsnittets färg | ja, orange räv |
| Motfärg bakom (förslag) | orange bakgrund skulle svälja räven, så **smörgul himmel och grön kulle** i stället för vägens gröna vägg (förslag) |
| En refrängplats, 3–5 handlingar | tunnelkullen, syns bara i refrängen: kör, in, leta, tittut |
| 4–6 saker, en per rad | fågel, strumpa, blåbär, tunga |
| Missöde utan ord, kompis löser | bären rullar av, fågeln hämtar |
| Högst ca 200 ord utan ekon | ja, texten har 110 (ekona räknas inte), 45 olika |
| Första refrängen inom 20 s | ja men precis: 19,8 s, och tiderna i `rader.txt` är ±0,5 s. **Mät ordet "Blå" i refrängen före scenerna.** Går det över 20 s är det Sannas beslut; sången klipps inte |
| Refräng 2 med nya utsnitt | närmare, vagnarna kommer ut en i taget |
| 8–14 hårda klipp per minut | 27 klipp i storyboarden = 11,7 per minut av sången (18–32 ryms), se nedan |
| Filmen högst ca 3:40 | ca 2:40–2:55: sången slutar 2:32.5, sedan svart, prenumerera-kort och outro |

Avviker från receptets andra mått, i den valda tagningen: dansen är ca 14 s (receptet 20–30). Förspelet är 7,1 s; det täcks av att tåget kommer in.

## Klippen (storyboard-v2, 30/11)

| Del | Sångtid | Klipp |
|---|---|---|
| Förspel och vers 1 | 0:00–0:20 | 4 |
| Refräng 1 | 0:20–0:36 | 3 |
| Vers 2 | 0:36–0:51 | 3 |
| Refräng 2 | 0:51–1:06 | 3 |
| Mellanspelet | 1:06–1:23 | 3 |
| Frågan | 1:23–1:36 | 3 |
| Discot | 1:36–1:52 | 2 |
| Samlingen | 1:52–2:11 | 4 |
| Hejdå | 2:11–2:18 | 2 |

Kritsvepen (fyra) och molnpassagen räknas inte. Kameran står still i bilden.

**Att ändra i storyboarden** *(förslag, två ställen ligger längre än receptets 8 s i samma läge)*:
- **04b–04d (9,1 s i samma helbild):** ett klipp till halvnära på kullen vid "Var är tåget?". Refräng 2 gör det redan (06c).
- **09a–09e (9,9 s):** ett klipp till tvättbjörnen på "Göm dina ögon!" och ett till alla på "En gång till!".

Då blir det 30 klipp, 13,0 per minut.

## Tagningarna (tider i rader-tagning1.txt och rader-tagning2.txt)

| | Receptet | Tagning 1 | Tagning 2 |
|---|---|---|---|
| Längd | | 2:18 | 2:05 |
| Förspel | kort | 7,1 s | 6,6 s |
| Första refrängen | högst 20 s | 19,8 s | 16,7 s |
| Mellanspel | 10–17 s | ca 16 s | ca 14 s |
| Dansen | 20–30 s, två varv | ca 14 s, göm/tittut med | ca 9 s, bara klapp och hopp |

**Vald: tagning 1 (Sanna 2026-11-30)**, `sang.m4a`. Storyboard: [storyboard-v2/storyboard.md](storyboard-v2/storyboard.md).

## Ordning

1. Sanna godkänner fordon och figurer (texten låstes med tagning 1).
2. ✅ Sången är vald, tagning 1. Tagningen klipps aldrig.
3. Tider: `rader.txt` finns (±0,5 s) och storyboarden är ett utkast. Kontrollera ordtiderna, rätta tabellen.
4. Flow: blåa tåget och tunneln.
5. Scenerna från 011 och 013, snabb förhandsvisning, feedback, slutrendering i molnet.

## Utanför reglerna

- Discot är en plats utöver två, som i 011 och 013.
- 009 Svarta sången är planerad med ett lok. Får 012 tåget behöver 009 ett annat fordon när den görs.
- Mappen byter namn till `012-bla-taget` när planen är godkänd.

**Feedback 1 december, omgång 2:** kameran står still i ritintrot, räven går bakom loket och poppar upp i hytten som ett tittut, inget kritsvep före fågeln (rakt klipp till helbild), danshjälpen är Röda sångens rörelsesymboler (tassar) i stället för en liten räv.
