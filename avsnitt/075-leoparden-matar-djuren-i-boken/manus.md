# Avsnitt 075 – Leoparden matar djuren i boken (plan)

En bondgårdsbok i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)), temat *djur på en plats* ur temabladet. Ingen sång. Malin pratar med leoparden, och leoparden svarar med sitt spinn, öronen och små skutt. Barnet lär sig vad djuren säger: varje djur ligger platt i gräset, låter först, Malin frågar *"Vem säger mu?"*, och efter pausen fälls djurets kort upp. Sedan ger leoparden djuret mat.

Idé: Sanna 2026-12-06 (*"Bondgården i boken … but bunny is always for winter so maybe another animal, like leo and then maybe leo ska mata djuren"*).

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ **godkänd av Sanna 2026-12-06** (*"Yes, gate 2"*), fyra djur | den här filen |
| 2 · Rekvisita | ✅ **godkänd av Sanna 2026-12-06** (*"Yes, suggestions"*): ladugården 2, kläderna 2, staketet 1, höstacken 1, tråget 3, hötussen 3, urklippta och inlagda | [`bildlista.md`](bildlista.md), [`grind2/landskapskort.jpg`](grind2/landskapskort.jpg) |
| 3 · Röst | ✅ 2026-12-06 *"Yes, gate 4"* | Tagning 1 (Eleven v4, Malin, 78,1 s, `produktion/ljud-original/roster/075/`), delad i 38 filer i `assets/ljud/roster/leoparden-matar-djuren-i-boken/`, topp −3 dB. 12 och 13 delade om för hand (12 slutade mitt i "hungrig"). Lyssna på 32 (whisper hörde "Oj, kon!"). Längder i `langder.txt` |
| 4 · Ljud | ✅ 2026-12-06 *"Yes, gate 5"* | Inga nya ljud, förslag och val i [`ljud-effekter.md`](ljud-effekter.md), provlyssna `ljud/provlyssna-075.m4a` |
| 5 · Animatik | ✅ 2026-12-06 *"Yes, gate 6"* | 49 stillbilder i sex uppslag med fem sidvändningar, 3:21.6, [`storyboard/animatik.mp4`](storyboard/animatik.mp4), [`storyboard/kontaktark.jpg`](storyboard/kontaktark.jpg). Kvar till grind 6: sidvändningen i rörelse, bokens kant syns i helbilderna på uppslag 6 (35, 36) och bordet till höger i 37, 38, 43 |
| 6 · Förhandsvisning | fix 21 byggd, `film/forhandsvisning-075-fix21.mp4` väntar på Sanna | **Fix 21 byggd 2026-12-12:** Sannas fem punkter på fix 20, se *Fix 21 – byggt* nedan. **Fix 19 byggd 2026-12-10:** kameran följer leoparden i v1, solen utan ansikte, se *Fix 19 – byggt* nedan. **Fix 18 byggd 2026-12-10:** Sannas fyra punkter på fix 17, se *Fix 18 – byggt* nedan. **Fix 17 byggd 2026-12-10:** Sannas nio punkter på fix 16, se *Fix 17 – byggt* nedan. **Fix 16 byggd 2026-12-09:** Sannas 26 punkter på fix 15 och punkt 27 (alla utom 11, svansen; 16 delvis), se *Fix 16 – byggt* nedan. **Fix 8 byggd 2026-12-08:** sidvändningen 1,8 s som i en riktig popupbok, ett äpple och skrutt, lammet vill ha morot (repliker 85–87), hönan hackar, se *Fix 8 – byggt* nedan. **Fix 7 byggd 2026-12-07 natt:** Sannas 19 punkter, se *Fix 7 – byggt* nedan. **Fix 6 byggd 2026-12-07 kväll:** Sannas 19 punkter och förbättring 2, 3, 4, 7, se *Fix 6 – byggt* nedan. **Fix 5 byggd 2026-12-07 kväll:** se *Fix 5 – byggt* nedan, `film/forhandsvisning-075-fix5.mp4` (snabb). **Fix 5 2026-12-07 kväll** (Sanna, feedbacksidan: *"improve intro, something like en bok. titta en bondgård!"*, *"maybe make an extended fun scene where pig want lots of apples"*, *"polish sheet ears please"*, *"maybe longer scene with counting eggs … three eggs, and then bigger anticipation when chicks show up"*): lammets öron lagda om i `assets/rekvisita/lamm-fyra/docka-spec.json` (roten in bakom huvudet så stjälken inte syns, lite hängande som i Flow-tagningen, fylligare; förra i `lamm-fyra/aldre/fore-oron/`, före och efter i `scener/boken/stills/lamm-oron-fore-efter.jpg`). Introt, grisens äpplen och hönans ägg: byggda, se *Fix 5 – byggt* nedan. **Runda kon och grisen 2026-12-07** (godkända av Sanna, `verktyg/djur_rund.py`, gamla delar i `aldre/fore-rund/`): kinder i kod ur riggens `kinder`/`kind_farg`, grisen lägre än kon (h 0,21, förut 0,25; Sanna *"make pig smaller than cow"*). `film/forhandsvisning-075-rund.mp4`. **Fix 4 2026-12-07** (Sanna via 074: sidvändningen ur `popupbok/vand-prov` och 062:s slut `?slut=ut`, ingen spegling i lerpölen): korten fälls ner framifrån, bladet lyfts från främre högra hörnet och böjer sig med de nedfällda korten tryckta på sig, det nya uppslaget ligger tryckt och fälls upp bakifrån (`VANDT` ner/vand/paus/upp, ca 3,25 s); slutet: pärmen slår igen, kameran sänks till bordet, leoparden skuttar in framför boken i tre hopp, vinkar och kritirisen sluter sig runt henne (`UT_T`, rad 44 är 7,75 s). Kopiorna ligger 1 cm över bladet, annars stack hönshuset igenom himlen. `film/forhandsvisning-075-fix4b.mp4` (med mjölkkannan, solrosorna och *"Titta, en stor hage!"*). **Putsning 2026-12-07** (Sanna: *"work more on each scene … consider creating more assets"*): fler kort ur förrådet på varje uppslag (`storyboard/uppslaget.js`, sist i UPP-listorna): buskar (`blabarsbuske`) längs kullens fot på alla uppslag, hinken (`hink-bla`) vid ladugården, tråget och hönshuset, hö i tråget, nedfallna äpplen, stubben och svampen vid leran, tulpaner och smultron på ängen, ett bo med halm och en liten höstack vid hönshuset. Stillbilder i `scener/boken/stills/sheet.jpg` (förra i `stills/fore-polish/`). Flow-förslag i `grind2/polish-jamforelse.jpg`. Sanna 7/12: *"höbalar"* (halmbalen, tagning 1, `popupbok/bilder/halmbal.png`), *"äppelskott instead of nedfallna äpplen"* (`assets/rekvisita/appelskrutt/`, tagning 1) och *"make haga look more like hage, the flowers dont fit"*: uppslag 4 är en hage med staket och grind (`popupbok/bilder/grind.png`, tagning 1), lammet gömmer sig bakom en buske, inga blommor. Mjölkkannan (tagning 2, `popupbok/bilder/mjolkkanna.png`) vid tråget hos kon och solrosorna (tagning 1, `popupbok/bilder/solrosor.png`) till vänster om hönshuset (Sanna 7/12). Malins replik 48 är nu *"Titta, en stor hage!"* (Sanna 7/12, ElevenLabs v4, `48-en-stor-hage`). `film/forhandsvisning-075-fix3.mp4` (snabb, ca 4:45). Fix 3 (Sanna 2026-12-07, feedbacksidan): Malins tagning 3 (`rost-3.txt`, 11 repliker): *"Här kommer leoparden med maten!"*, *"Är du också hungrig, grisen/lammet?"*, *"Är du hungrig, hönan?"* (djuret svarar med sitt ljud och ett hopp, leoparden nickar), *"Oj, du var hungrig!"*, *"Titta, grisen är glad!"*, *"Nu är lammet mätt."*, och före varje sidvändning *"Kom, vi går till nästa djur!"*, *"Vem ska få mat nu?"*, *"Vidare till nästa djur!"*, *"Nu har alla djuren fått mat!"*; det nya uppslagets kort fälls upp när bladet har passerat (äpplena poppar upp när trädet står); grisen bakom äppelträdet syns bara till vänster om stammen; grisens öron med långa rötter (förra i `gris-fyra/cut/v1/`); kycklingarna gulare med vit kant (förra i `kyckling-tre/cut/v1/`); kameran följer räkningen från kon till hönan och ut på *"Fyra djur!"*. Fix 2: `film/forhandsvisning-075-fix2.mp4`. Sannas feedback 2026-12-06 (*"polish this in detail … hat looks clipped, slower walk in entrance, clarify att leo ska mata djuren, skottkärra still flicker, more muu, improve mums, improve turning pages, maybe malin comment on new scene, pig flickery on entrance, lower tree, apple gets bits, more anticipation, counting to 4 feels off with the chickens"*): hattens brätte helt igen (`klader/lova-klader-lager.png`, förra i `-fore-hatt.png`), entrén 3 s, rad 08 blir *"Ska du mata djuren på bondgården, leoparden?"* och v1 *"Nu ska leoparden mata djuren. Kom!"*, Malin säger vad som finns på varje nytt uppslag (tagning 2, `rost-2.txt`), sidan lyfts lite och vänds med böj och pappersbaksida, äppelträdet längre fram och lägre (grisen stod på stammens djup och flimrade), maten i kärran utan skugga och följer gungningen, tre bett med bettmärken och smulor, `nom-2` + `knaper-morot` i stället för den tysta `nom-1`, *"Mm-mm!"* (`mums-8`), fler *mu*, ansats före djurens kliv och matningen, `GLES` 1,7, kycklingarna kommer först efter räkningen |

## Kort

| | |
|---|---|
| **Titel** | Leoparden matar djuren i boken (avsnitt 75) |
| **Pärm och siluett** | **grön** pärm (förslag `#5DA34E`), siluetten är **ladugården** |
| **Figurer (1)** | **Leoparden** ([`leoparden-lova`](../../karaktarer/leoparden-lova.md), ✅ referensark klart, rörs inte), v2-riggen, **i bondgårdskläder** (Sanna 2026-12-06: *"maybe leo should have some form clothes"*): hängselbyxor och en liten halmhatt, urklipp lagda ovanpå riggen i kod, figuren själv ändras inte. Ljuden: hennes `spinn-gullig`-familj ur 053 |
| **Statister (4, en ny)** | **kon** ([`kon-kajsa`](../../karaktarer/kon-kajsa.md)), **grisen** ([`grisen-greta`](../../karaktarer/grisen-greta.md)), **lammet** ([`lammet-ludde`](../../karaktarer/lammet-ludde.md)), alla tre ✅ och v2, som platta kort med ansiktet i kod, och **hönan** ([`honan-hedda`](../../karaktarer/honan-hedda.md), ny tvåbent v2-höna, Sanna 2026-12-06), som platta kort med ansiktet i kod. Ett ljud och en rörelse var (låter och nickar, äter). Befintliga statister får vara med fritt, hönan är den enda nya (`format/regler.md`) |
| **Plats (1)** | **sommar i Kritans bok** (Sanna 2026-12-06: *"use kritans bok"*, *"lets set this in spring or summer time"*, *"dont use farm bg"*): 062:s och 065:s luftiga sommaruppslag med himlen, kullarna, solen, molnen och två–tre träd ute vid kanterna, plus nya bondgårdskort: **ladugården** i mitten bak, **staket** längs kullen, en **höstack** och ett **tråg**. Inte bakgrunden `bakgrunder/bondgarden`. Inget platsbyte |
| **Kritans två teckningar** | 1) **ladugården** (det som saknas, pärmens siluett) · 2) **skottkärran full med mat** (hö, äpplen, morötter), när leoparden vill ge djuren mat men inte har någon |
| **Nya saker** | ladugården, staketet, höstacken, tråget, hötussen och leopardens kläder (Flow i grind 2, [`bildlista.md`](bildlista.md)). Skottkärran (069), äpplet (`applet-rott`) och moroten (`morot`) finns |
| **I kod** | kornen som hönan pickar, ägget, höet i munnen, djurens kort som vickar i gräset innan de låter, skimret, siffrorna när vi räknar, bokens öppning och stängning |
| **Musik** | ingen ny. Bokens E i intro och slut, en lugn sommarmatta (062:s) lågt |
| **Kärna** | Boken öppnas, det är bondgård i boken, men ladugården saknas. Kritan ritar en röd ladugård. Leoparden kommer upp och ska hjälpa till på bondgården. Något i gräset vickar och säger *mu*: *"Vem säger mu?"* Kon fälls upp, och hon är hungrig. Leoparden har ingen mat, så kritan ritar en skottkärra full med mat. Leoparden ger kon hö: *"Mumsa, mumsa …"* *mu!* Samma med grisen (äpplet) och lammet (moroten). Sist säger något *kluck-kluck*: hönan. Skottkärran är tom, men leoparden skakar den och korn faller ut. Hönan pickar, och plopp: ett ägg! Vi räknar djuren, leoparden får äta själv, hej då, och boken stängs |
| **Barnet** | gissar sex gånger (ladugården, skottkärran och fyra djur på ljudet), lär sig vad djuren säger och vad de äter, räknar till fyra |
| **Favoriter** | 🐆 leopard · 🐄 ko · 🐷 gris · 🐑 lamm · 🐔 höna |

**Så skiljer den sig från 062–073:** första boken om djur på en plats, och den första där djuren är det barnet gissar. Ljudet kommer alltid före bilden.

## Uppslaget – korten

**Omtag 2026-12-06:** boken vänds en sida per djur, sex uppslag. Vilket kort som står på vilket uppslag står i [`omtag-uppslag.md`](omtag-uppslag.md); tabellen nedan är alla kort i boken.

Bakifrån och fram.

| Kort | Bild | Finns? |
|---|---|---|
| Himlen, molnen, solen | `himmel.png`, `moln-*.png`, `sol-bok.png` (ansiktet i kod) | finns |
| Kullarna | `kulle-bak.png`, `kulle-fram.png` | finns |
| **Ladugården**, mitt bak (teckning 1, pärmens siluett) | röd ladugård med vita knutar, en stor dubbeldörr med vitt kryss, mörkt tak. Platsen är tom tills kritan ritar den | **ny** |
| **Staketet** längs kullen | lågt trästaket i honungsbrunt, en del på var sida om ladugården | **ny** |
| **Höstacken**, vänster bak | rund kupa av hö | **ny** |
| **Tråget**, höger | lågt trätråg på fyra ben, tomt | **ny** |
| Träden, ute vid kanterna | `trad-var-1..3.png` | finns |
| **Djurens kort** i gräset, utspridda i en båge | kon (vänster), grisen, lammet, hönan (höger), alla **liggande platt** när boken öppnas. Vart och ett fälls upp på sitt ord | finns |
| **Skottkärran** (teckning 2) | 069:s blå skottkärra med kontur (`assets/rekvisita/skottkarra`), fylld med hötussar, röda äpplen och morötter som egna urklipp ovanpå | finns + **hötussen ny** |
| **Lerpölen** (uppslag 3) | `lerpol.png` | ✅ ny |
| **Hönshuset** (uppslag 5) | `honshus.png` | ✅ ny |
| Kornen, ägget | kod | kod |
| Leoparden | v2-riggen, sist upp av de stående, mitt fram | finns |

## Så rör det sig

| Rörelse | Hur |
|---|---|
| Ladugården ritas | kritan ritar konturen (väggar, tak), sedan dörrens kryss och taknocken som detaljstreck, fyllningen inifrån |
| Ett djur låter | **örat först** (Sanna 2026-12-06: *"att man hör ljud, så blir det lite fokus på att höra"*): Malin säger *"Hör du?"*, 0,6 s tyst, och ljudet kommer två gånger med 0,8 s mellan. Kortet ligger **stilla** och kameran står still, bara små ljudkrumelurer i krita stiger ur gräset på varje ljud (kod). Sedan *"Vem säger …?"* och **gisspausen 3 s**, fortfarande stilla |
| Djuret fälls upp | kortet reser sig med ett mjukt `pop` på Malins svar (*"En ko!"*). Djuret blinkar och nickar en gång |
| Hungrig | djuret tittar på leoparden och öppnar munnen, ett litet ljud, **före** Malins replik |
| Leoparden ger mat | ansats: leoparden tittar ner i skottkärran, lutar sig dit och tar saken (tassen framför saken, huvudet lutar in), går med riktningsposen till djuret och håller fram den. Djuret tuggar två gånger (munnen i kod), och saken blir mindre på varje tugg. Malin säger *"Mumsa, mumsa …"*, och djuret svarar med sitt glada ljud i pausen. Sist, efter ljudet, säger Malin vad djuret äter |
| Skottkärran töms | leoparden lyfter handtagen, skakar kärran två gånger (anticipation: hukar först), korn rinner ut på marken som små gula prickar. Hönan går fram med sina ben och pickar tre gånger |
| Ägget | hönan sätter sig, **paus 1 s utan ord**, `plopp`, och hönan reser sig: ett vitt ägg ligger under henne. Leoparden stora ögon, sedan Malin |
| Vi räknar | helbild, djuren studsar ett i taget med en siffra i krita bredvid (1–4) |
| Leoparden äter | det sista äpplet ligger kvar i kärran. Leoparden tar det och tuggar, öronen vickar, spinn |

## Uppslagen

| # | Bild (en rörelse) | Malin säger | Svar, ljud |
|---|---|---|---|
| 01 | Helbild, skrivbordet: den stängda gröna boken med ladugården i siluett | Titta! En bok. | matta lågt, `glimt`, musik E |
| 02 | Pärmen slås upp, korten fälls upp. Djurens kort ligger platt i gräset. Kameran glider in | Oj! Det är bondgård i boken. | `prassel-tyg` |
| 03 | Kameran glider till den tomma platsen mellan staketen | Men var är ladugården? | – |
| 04 | Kritan kommer in och ritar en stor kontur: väggar och tak. Repliken 0,5 s in | Titta, kritan ritar något stort. | `krita-ritar` |
| 05 | Dörrens kryss och taknocken. Kritan svajar. **Gisspaus 3 s** | Vad blir det nu? | `krita-ritar` |
| 06 | Ladugården fylls i rött | En röd ladugård! | `glitter` |
| 07 | Leopardens kort fälls upp framför ladugården, hon vinkar | Titta, där är leoparden! Hej, leoparden! Hej, hej! | `pop`, `spinn-gullig-2` |
| 08 ✱ | Halvbild, leoparden tittar ut över gården **först**. *Pausen:* nick, spinn | Ska du hjälpa till på bondgården, leoparden? | `spinn-gullig` |
| 09 | Halvbild mot gräset där kons kort ligger platt och **stilla**. Malin frågar, sedan 0,6 s tyst, sedan *mu* två gånger med 0,8 s mellan, och små ljudkrumelurer i krita stiger ur gräset på varje *mu*. Inget rör sig, så örat får ledtråden, inte ögat | Hör du? | `mu` × 2 |
| 10 | Samma, stilla. **Gisspaus 3 s** | Vem säger mu? | – |
| 11 | Kortet fälls upp, kon blinkar och nickar | En ko! Hej, kon! | `pop`, `mu` |
| 12 | Kon tittar på leoparden och öppnar munnen **först**, ett litet *mu* | Kon är hungrig. | `mu` mjukt |
| 13 | Leoparden tittar sig omkring med tomma tassar, armarna ut | Men leoparden har ingen mat. | `spinn-gullig-3` |
| 14 | Kritan ritar en kontur med ett hjul och två handtag bredvid leoparden, sedan höstrån och tre runda äpplen som detaljstreck. **Gisspaus 3 s** | Kritan ritar något med ett hjul. Vad blir det? | `krita-ritar` |
| 15 | Skottkärran fylls i | En skottkärra full med mat! Varsågod, leoparden. | `glitter`, `pop` |
| 16 | Närbild, leoparden nickar | Tack, kritan! | `spinn-gullig-2b` |
| 17 | Leoparden tar en tuss hö ur kärran och håller fram den till kon. Kon tuggar två gånger | Mumsa, mumsa … | `mu` glatt |
| 18 | Närbild på kon som tuggar klart | Kon äter hö. | `mums` |
| 19 | Som 09, mot grisens kort: *nöff* två gånger, krumelurer | Hör du? *(rad 09:s tagning)* | `noff` × 2 |
| 20 | Samma. **Gisspaus 3 s** | Vem säger nöff? | – |
| 21 | Kortet fälls upp, grisen blinkar och nickar | En gris! Hej, grisen! | `pop`, `noff-glad` |
| 22 | Leoparden tar ett äpple ur kärran och håller fram det. Grisen tuggar två gånger | Mumsa, mumsa … | `noff-mums` |
| 23 | Närbild på grisen | Grisen äter ett äpple. | `noff-fniss` |
| 24 | Som 09, mot lammets kort: *bä* två gånger, krumelurer | Hör du? *(rad 09:s tagning)* | `ba-gullig` × 2 |
| 25 | Samma. **Gisspaus 3 s** | Vem säger bä? | – |
| 26 | Kortet fälls upp, lammet blinkar och nickar | Ett lamm! Hej, lammet! | `pop`, `lamm-ja` |
| 27 | Leoparden tar en morot ur kärran och håller fram den. Lammet tuggar två gånger | Mumsa, mumsa … | `ba-gullig` |
| 28 | Närbild på lammet | Lammet äter en morot. | `lamm-hihi` |
| 29 | Som 09, mot hönans kort: *kluck-kluck* två gånger, krumelurer | Hör du? *(rad 09:s tagning)* | `kluck` × 2 |
| 30 | Samma. **Gisspaus 3 s** | Vem säger kluck-kluck? | – |
| 31 | Kortet fälls upp, hönan blinkar | En höna! Hej, hönan! | `pop`, `kluck` |
| 32 | Leoparden tittar ner i kärran: bara ett äpple kvar. Hon lyfter handtagen, hukar och skakar kärran två gånger, och korn rinner ut | Oj! Korn! | `prassel`, `spinn-gullig-4` |
| 33 | Hönan går fram och pickar tre gånger | Hönan äter korn. | `kluck` × 2 |
| 34 | Hönan sätter sig. **Paus 1 s.** `plopp`, hon reser sig, ett ägg ligger under henne. Leoparden stora ögon | Oj! Ett ägg! | `plopp`, `kluck` |
| 35 | Helbild: alla fyra djuren. Ett i taget hoppar med sitt ljud (fix 6: ingen räkning, äggen är filmens räkning) | Titta, alla djuren! | `mu`, `noff`, `bää`, `kluck` |
| 36 | Helbild, alla djuren och leoparden, solen och ladugården | Åh, vilken fin dag på bondgården! | – |
| 37 ✱ | Halvbild: leoparden tittar på det sista äpplet. *Pausen:* nick, spinn | Vad sa du, leoparden? Ska du också äta nu? | `spinn-gullig-5b` |
| 38 | Leoparden tar äpplet och tuggar, öronen vickar | Ja, smaklig måltid! | `mums`, `spinn-fniss` |
| 39 | Kameran glider ut till hela uppslaget | Då säger vi hej då. | – |
| 40 | Ladugården, glimt | Hej då, ladugården! | `glimt` |
| 41 | Kon och grisen, var sin nick | Hej då, kon! Hej då, grisen! | `mu`, `noff` |
| 42 | Lammet och hönan, var sin nick | Hej då, lammet! Hej då, hönan! | `ba-gullig`, `kluck` |
| 43 | Halvbild, leoparden vinkar | Och hej då, leoparden! Vi ses! | `spinn-gullig-7` |
| 44 | Kameran glider ut, korten fälls ner, leoparden först, pärmen slås igen (`SLUTET`) | – | `prassel-tyg`, `landa-mjuk`, musik E |

## Fix 21 – byggt 2026-12-12

Sannas punkter på fix 20 (feedbacksidan). `film/forhandsvisning-075-fix21.mp4` (snabb). 0:58 (kameran följer leoparden) och 1:16 (solen utan ansikte) var redan gjorda i fix 19 och syns i fix 20.

- **1:17 kameran lite upp:** gömbilderna (`gom`, `gomNara`) skar toppen av höstacken, trädet, busken och hönshusets tak. `gom` 0,02 högre, åkningen `gomNara` 0,06. Gäller alla fyra gömställena (rad 09, 19, 24, 29).
- **1:36 zooma ut lite:** `hoNara` (kon äter höet) 0,7 bort i stället för 0,5, kon och leoparden hela i bild.
- **1:44 visa leoparden på *"Kom, vi går till nästa djur!"*:** ny vy `leoKom` (leoparden och kärran) från radens början i v2–v4, sedan helbilden när hon går ut som förut. Förut stod närbilden på djuret kvar under repliken.
- **4:52 hönan klipptes:** hon klipptes vid hönshusets kant (`HUSKANT`) hela avsnittet, och efter tredje ägget går hon 0,28 åt höger förbi kanten. Nu klipps hon bara medan hon kliver fram bakom huset.
- **5:20 kycklingarna syns mer:** de står 0,008 högre i skalet (`SIDA + 0,036`) och hatten ligger 0,003 högre (0,013 under hjässan).

## Fix 19 – byggt 2026-12-10

Sannas två punkter på fix 18 (feedbacksidan). `film/forhandsvisning-075-fix19.mp4` (snabb).

- **0:58 kameran följer leoparden:** i v1 stod närbilden på ladan tom ca 1 s medan hon gick till kärran. Nu glider kameran med henne till kärran (ny vy `karraLeo`, kärran och hon vid handtagen, 0,3–1,75 s in) och glider ut till helbilden när hon börjar skjuta (1,1 s), i stället för klippet 2,13 s in.
- **1:16 solen utan ansikte:** solen är bara `sol-bok.png` (`utanAnsikte` i `storyboard/uppslaget.js`; det glada ansiktet från 6/12 borta). Hela scenen renderades om, solen syns i alla helbilder.

## Fix 18 – byggt 2026-12-10

Sannas fyra punkter på fix 17 (feedbacksidan). `film/forhandsvisning-075-fix18.mp4` (snabb). Koden före i sessionens scratchpad (`fore-fix18/`). Filmen är ca 7,7 s längre (äpplena +2,0 s, v5 +5,7 s).

- **1:25 kons mu:** de nya `mu-5`–`mu-10` ligger på 290–460 Hz (en röst som härmar en ko); det gamla `mu-1` på 111 Hz. Rad 12 och 39 har nu `mu-1`, och de nya är sänkta till ca 150 Hz som `mu-11`–`mu-16` (5→11, 6→12, 7→13, 8→14, 9→15, 10→16, samma längd, −28 LUFS) och används i stället för originalen. Originalen ligger kvar.
- **2:27 grisen räknar äpplen:** när äpplena har landat räknar Malin dem med ett klistermärke på varje ord: *"Ett äpple!"* (ny 90, rad 23c) och *"Ett, två! Två äpplen!"* (ny 91, rad 23d), sedan *"Vad många äpplen!"* på det tredje. Ett, två, många. Kameran klipper till närbilden på grisen när äpplena landat; märket försvinner när grisen tar första biten av sitt äpple. Bitarna 0,5 s (23c) och 1,5 s (23d) senare (`RAKNAA` i `rader.mjs`).
- **5:26 kycklingarna:** *"Ett, två,"* (88) var avklippt efter *"två"*. Ny hel replik 92 *"Ett, två, tre! Tre små kycklingar!"* i stället för 88 + 77, märkena på orden ur whisper.
- **5:33 "Bra jobbat, leoparden!":** efter *"Nu har alla djuren fått mat!"* närbild på leoparden (`leoReak`), hon tittar mot oss och nickar, Malin säger *"Bra jobbat, leoparden!"* (ny 93), hon blir jätteglad med ett litet hopp; sedan går hon runt kärran som förut (`V5` i `rader.mjs`).

Malins tagning 8 (`rost-8.txt`, ElevenLabs v4, hel tagning, take b; take a hördes som *"Ett äckle!"*), −19 LUFS, topp −3,5 dBTP:

```
90-ett-apple  [happy] Ett äpple!
91-tva-applen  [happy] Ett, två! Två äpplen!
92-tre-kycklingar  [happy] Ett, två, tre! Tre små kycklingar!
93-bra-jobbat  [warm] Bra jobbat, leoparden!
```

**QA:** bara de ändrade bitarna renderades (23c–23d och 34i–v5, 260 + 364 bildrutor) och skarvades in vid klippen i fix 17:s scenfilm (5790 bildrutor, förra i `scener/boken/aldre/boken-fix18-fore.mp4`); effekt-wav:en hel. `qa-film.sh` tom efter varje kolon (replik 51 med flit 0,2 s in i matraden). 6:32,7, −14,6 LUFS, topp −2,1 dBFS. Whisper hör de fyra nya replikerna rätt i filmen. Täta bilder (6/s) vid äpplena och när leoparden går ut i v5: inget går genom något; efter att hon gått ut ur närbilden står bilden tom ca 1,3 s före vändningen (som v2–v4). **3D-kontrollen** (`--kontroll`, ny 10/12) körd på hela filmen för både fix 17 (126 tider) och fix 18 (138): samma sorters träffar i båda, flyttade i tid (skrutten och äpplena på marken mot grisens kort och ett namnlöst kort vid x 0, z 0, kycklingarnas skal, korten under sidvändningarna, figurer som står still). Inget nytt från fix 18:s ändringar. 075:s kort hade inga namn, så listan sa inte vem.

**3D-kontrollen genomgången (fix 18b, 2026-12-10):** korten har nu namn (texturerna får filnamnet i `uppslaget.js` `ladN`, figurerna, kycklingarna, hjulet, äpplena, skrutten och maten i tassen i `boken.js`, sidan heter `sidan`); det stora namnlösa kortet "vid x 0, z 0" var själva sidan. 127 träffar, sorterade:
- **Rättat: leoparden stod helt still 2–3 s** på sex ställen (0:31 rad 08, 0:44 kritan ritar kärran, 1:26 kon, 2:08 och 2:21 grisen, 3:32 lammet nosar på höet, där också höet i tassen stod still). Där lutar hon sig nu lugnt mot det hon tittar på och tillbaka (`LIV`, högst 4°, en båge per fönster; `luta > 0` är åt vänster). Bara de sex bitarna renderades om (2,5–4 s var) och skarvades in; kontrollen är tom i fönstren.
- **Ofarligt, kvar:** `hjulet / sidan` (31, hjulet står på marken; den runda vita kanten går ca 1 mm under sidan, regeln om kortets fot gäller räta nederkanter), äpplena och skrutten som rullar eller ligger snett i leran (några mm under ytan, ser ut som att de ligger i leran), kycklingarna på uppslag 6 när de skuttar (fötterna), korten som viks ner och upp under sidvändningarna (en bildruta var, 1:03, 1:47, 3:00, 3:53, 5:42) och äggen som "står still" (de räknas som levande för att bilden ändras när de spricker).

## Fix 17 – byggt 2026-12-10

Sannas nio nya punkter på fix 16 (feedbacksidan; de andra tolv i blocket var gamla punkter på fix 13, byggda i fix 15 och bockade av). `film/forhandsvisning-075-fix17.mp4` (snabb). Koden före i sessionens scratchpad (`fore-fix17/`).

- **0:34 ingen glidning:** halvbilden på leoparden står still genom rad 08 och 13 (förut en glidning `halv1` → `halv1B` över båda raderna).
- **0:40 "Men var är maten?":** ny replik 89 (`rost-7.txt`, ElevenLabs v4, [curious], −19 LUFS) i stället för *"Men leoparden har ingen mat."* i rad 13.
- **0:40 fröpåsen** mitt i kärran (`PASEK` dx 0,04 → −0,02, lite bakom äpplena); förut stack den upp vid handtagen.
- **1:07 tråget är tomt:** `trag` i stället för `tragho` på uppslag 2 (höjden 0,102, så att tråget är lika brett), med en egen kopia `popupbok/bilder/trag-kant.png` (kant 8 px). Tomt i stället för vatten: ingen ny bild behövs, och ett tomt tråg visar varför kon är hungrig.
- **1:12 mjölkkannan med vit kant:** `popupbok/bilder/mjolkkanna-kant.png`, 30 px luft runt och kanten 26 px (förut 6 px i en bild på 1681 px, ca 0,5 px i filmen; tråget har ca 2 px). 076 använder fortfarande originalet.
- **1:21 hackigt klipp:** när djuret kommer fram (rad 11, 21, 26, 31) glider kameran in på 0,9 s från närbilden på gömstället i stället för att klippa till en nästan likadan bild och skjuta in direkt; zoomen på *"En ko! Hej, kon!"* börjar efter glidningen (1,0 s in).
- **1:37 fler *mu*:** `mu-1`–`mu-4` var samma fil. Sex nya i ElevenLabs SFX (`mu-5`–`mu-10`, svensk form, inga ord, whisper hör inga ord, −28 LUFS), utspridda över kons alla ljud: gisset (8, 6, 5), *"En ko!"* (7), hungrig (5), glad efter höet (9), närbilden (10) och slutet (7, 6, 8, 5).
- **1:39 mums-ljudet borta:** `mums-8` i rad 18 låg 0,25 s före Malins *"Oj, du var hungrig!"*; nu bara Malin och sedan *mu*.
- **1:41 leoparden och kärran:** vid varje sidvändning står förra bilden kvar tills hon har gått runt kärran och tagit handtagen, så att man inte ser henne gå över kärran: v2–v5 klipper efter Malins första replik (+0,15 s), v1 i pausen före *"Kom!"* (2,13 s in, närbilden på ladan är tom då). På väg in går hon runt den längre fram (`RUNT` 0,12 → 0,18).

**QA:** `qa-film.sh` tom efter varje kolon (replik 51 går med flit 0,2 s in i matraden, som i fix 16). 6:25,1, −14,5 LUFS, topp −2,1 dBFS. Det första klippet vid v1 (1,93 s in) låg 0,1 s från ett tvärt klusilljud i Malins replik 45 och flaggades; det flyttades in i pausen. Sidvändningarnas fem bitar renderades om för sig och skarvades in (5676 bildrutor som förut), förra scenfilmen i `scener/boken/aldre/boken-fix17-fore-klipp.mp4`. Filmen på feedbacksidan (#075), de nio punkterna avbockade.

## Fix 16 – byggt 2026-12-09

Sannas 26 punkter på fix 15 (A–F) och punkt 27 (äppelskruttet, Sanna via huvudsessionen). `film/forhandsvisning-075-fix16.mp4` (snabb, 6:25,2, −14,5 LUFS, topp −2,1 dBFS). Koden före i sessionens scratchpad (`fore-fix16/`), Malins röstfiler före i `assets/ljud/roster/leoparden-matar-djuren-i-boken/fore-fix16/`, förra scenfilmen i `scener/boken/aldre/`. Tiderna nedan är i den nya filmen.

- **1 (4:46–4:51) äggen och märkena hela:** efter tredje ägget går hönan 0,28 åt höger, och rad 34b–34c2 har en egen bild (`aggRad`) med hönan, alla tre äggen och märkena hela.
- **2 (4:29) hönans huvud vid ägget:** ny bild `honaAgg` mot hönan och där ägget landar, ingen zoom mot solrosorna.
- **3 (3:56–4:02) hönshuset:** hönan tittar fram i dörröppningen på varje kluck (huvudet klipps vid dörrens kant, `DORR`). Hon är större än dörren, så hon kommer ut bakom huset som förut (genom dörren och ner för stegen gick inte utan att något går igenom något).
- **4 (5:39–6:08) uppslag 6:** djuren jämnt fördelade, traktorn bakom kon, kärran bakom leoparden till höger; `alla`, `raknaV/H`, `hej-ko-gris`, `hej-lamm-hona` och `leo6nara` så att alla fem, kycklingarna och kärran är hela, bokens framkant utanför. Ingen zoom på rad 36.
- **5 ögonen:** leoparden blundar bara i korta bågar (högst 0,9 s, på reaktionerna); annars ler hon med öppna ögon.
- **6 (5:21–5:29) räkningen:** kycklingarna ställer sig på rad framför skalen, fria från hönan, skakar av hattarna innan Malin räknar, ett märke ovanför var och en; nära bilder med tele (`kyckUt`, `kyckRakna`) så att hönan och leoparden bakom inte syns.
- **7 (2:47) den mätta grisen:** kameran högre (öronen hela), skruttet utspritt åt sidorna.
- **8 (6:08) slutet:** kameran glider ut till hela boken (1,2 s), korten fälls ner (2,2 s in) och pärmen stängs lugnt (2,95–4,5 s); vid bordet en högre kamera, så att pärmen med ladugården syns bakom leoparden när hon vinkar.
- **9 utgångarna:** leoparden skjuter ut kärran i jämn fart på ca 3,2 s (som entrén), stegen efter sträckan; kameran glider ut först när hon är utanför bild.
- **10 kon och grisen äter:** munnen öppnas stort på varje bett och mulen tuggar i sidled; tassen dras undan direkt efter sista bettet; maten hålls med kanten vid munnen. Grisen: större äpple, leoparden 0,03 längre bort, närbild som kons (`appleNara`).
- **11 svansen:** HOPPAD. Leopardens svans är målad i kroppsbilden (riggen har bara armar och ben), så den kan inte läggas ner utan att ändra den låsta figuren. Närbilden på kon flyttad 0,06 åt höger; i närbilderna på höet och äpplet syns svansen fortfarande bredvid maten.
- **12 leoparden under äggen:** två reaktionsbilder (`leoReak`): stora ögon efter första ägget (4:35) och glad med ett hopp när kycklingen kläcks (5:10).
- **13 (3:41) lammet mätt:** glada ögon (bågar, under 1 s), öronen upp och ett högre skutt på lamm-hihi.
- **14 hattarna:** ligger på huvudet (0,016 under hjässan), var kyckling med sin lutning och sin vickning.
- **15 (3:05) lammets tittut:** lammet tittar fram 0,23 (förut 0,14), örat och ullen syns.
- **16 (0:31–0:41) ingen mat:** DELVIS. Leoparden håller ut de tomma tassarna och sjunker ihop lite efter nicken (rad 08) och i rad 13. Blicken nedåt, de hängande öronen och ett mindre leende syns knappt i riggens ansikte; tydligare kräver ett nytt ansiktsuttryck (ledsen) i den låsta figuren.
- **17 figurer vid bildkanten:** `karra1` med hela leoparden, `mata` vidare, halvbilden står kvar medan hon hämtar maten, `grisAt` vid trädet, `naraKo` utan svansen, rad 40 i helbilden (närbilden på ladan skar kon och leoparden).
- **18 (2:31–2:47) trädet:** klipp in på grisen (`grisAt`) när den äter i 23d och 23e.
- **19 "Här kommer leoparden med maten!":** på repliken går hon till kärran, tar maten och kommer med den (första varvet börjar 1,5–1,65 s före matraden); kameran klipper in först när hon står vid djuret.
- **20 sidvändningarna:** kameran glider ut så fort leoparden och kärran är ute ur den vida bilden; ca 0,7 s tom bild före vändningen (förut ca 1 s). Kortare går inte: glider kameran ut tidigare syns hon gå ut i bilden av hela boken.
- **21 röstnivåerna:** alla 84 filer normaliserade till −19 LUFS med limiter (nu −21,9 till −18,8 LUFS, topp högst −3,4 dBTP, förut −24,4 till −14,8 och +0,6). Fil 45 klipptes inte på riktigt (flat factor 0, toppen var avkodningens överslag); den nya kopian har topp −3,6.
- **22 tuggljuden:** knaper sänks till 0,5 och nom till 0,3 när de hörs samtidigt som Malin; *"Kon äter hö."* börjar 0,5 s efter *"Mumsa, mumsa"*.
- **23 pop:** på varje nytt uppslag 0,4 s före Malins replik.
- **24 platsljudet:** `skog-lugn-3` 0,3 (förut 0,2).
- **25 whisper:** 1:04 maskerades av pop (punkt 23), 4:02 (replik 79) var för tyst (punkt 21); de andra tre maskerades inte av något ljud utan var nivåproblem (punkt 21).
- **26 `rader.json`:** skriven om ur `rader.mjs` (63 rader, inga 37/38).
- **27 (1:41–2:52) äppelskruttet vid trädet:** borta ur uppslag 3:s startlayout (`uppslag-layout.json`, `skruttligg` vid stammen), så att de enda skrutten är de som grisen och leoparden lämnar; de ligger kvar som förut.

**QA:** `qa-film.sh` tom efter varje kolon (repliken 51 går med flit 0,2 s in i matraden). −14,5 LUFS, topp −2,1 dBFS. Whisper hör de fem replikerna som missades i fix 15. Täta bilder (6/s) vid matningen, utgångarna, hönan i dörren, kycklingarna och stängningen: inget går genom något, figurerna är hela eller helt ute när kameran står still, ögonen är bara slutna i korta bågar. Röstklippet vid 2:15,7 flyttat efter repliken (bara 4 s omrenderade); punkt 27 omrenderad 1:40–3:04. Filmen på feedbacksidan (#075).

## Fix 15 – byggt 2026-12-08 kväll

Sannas tolv punkter på fix 13/14 (feedbacksidan). `film/forhandsvisning-075-fix15.mp4` (snabb). Koden före i sessionens scratchpad, förra scenfilmen i `scener/boken/aldre/boken-fix13.mp4`.

- **0:49 mindre glitter:** kritans gnistor när kärran fylls 26 px (förut 44), en liten glimt på kärran och ingen på varje sak.
- **1:29 ögonskuggan:** glad-bågen tonades halvvägs (jatteglad × 0,6) och pupillerna syntes som mörka skuggor. Nu är leopardens ögon antingen öppna eller bågar.
- **1:34 "Kon äter hö." medan hon äter, in på höet:** kon tar fem bett (0,75 s mellan), kameran glider in på höet vid munnen (`hoNara`), och Malin säger *"Kon äter hö."* medan höet syns. Närbilden efteråt har bara *"Oj, du var hungrig!"*.
- **1:41 kons mun** 18 px lägre (`MUNFIX`).
- **2:33 äpplet rullar:** vrids som en riktig rullning (sträckan / radien), trycks ihop när det slår i marken och gungar när det stannar.
- **2:46 leopardens fniss** (`spinn-fniss-2`) bytt mot `spinn-gullig-4b`.
- **2:55 proppmätt gris:** glada stängda ögon (bågar), stort leende, puffad mage, lutar sig bakåt och andas djupt; kameran in på grisen (`grisMatt`), raden 1 s längre.
- **4:40 hönans ansats:** skakar hela kroppen allt starkare, vingarna fladdrar, stjärten vippar, små hopp på stället; kameran skjuter in medan hon skakar (förut först på ägget).
- **5:32 kycklingarna räknas:** *"Ett, två,"* (klippt ur replik 83 före "tre", ingen ny röst, `88-ett-tva`) och *"Tre små kycklingar!"*, ett klistermärke 1, 2, 3 över varje kyckling och ett skutt på sitt tal.
- **6:06 leoparden äter inte äpplet:** rad 37 och 38 borta.
- **6:11 djuren rör sig i slutet:** alla andas tydligare, hönan pickar i gräset, lammet tar några steg och betar, kon säger mu och grisen nöff och skuttar i helbilden (rad 39 är 2 s längre).

## Fix 8 – byggt 2026-12-08

Sannas fyra nya punkter på Fix 7 (feedbacksidan). `film/forhandsvisning-075-fix8.mp4` (snabb). Koden före fix 8 i sessionens scratchpad.

- **1:52 sidvändningen snabbare och mer som en bok** (*"everything do need to go down before turning page?"*): nej. Som i en riktig popupbok viks varje kort ner precis innan bladet under det lyfts (`lyftT`, från höger), och det nya uppslagets kort reser sig så fort bladet har passerat dem (`friT`, framifrån), medan bladet ännu vänds. Ingen paus. `VANDT` ner 0,35 / vand 1,0, hela vändningen 1,8 s (förut 3,25).
- **2:32 ett äpple och äppelskrutt:** leoparden ger grisen ett äpple, tre bett, kvar blir skruttet (`appelskrutt`) i tassen; hon håller upp det, fnissar och släpper det på marken, där det ligger kvar. Fler äpplen ligger kvar i kärran (`lada`).
- **3:46 lammet, mer tid och tydligare:** *"Här får du lite hö, lammet."* (85) när hon håller fram höet, lammet nosar och skakar på huvudet, leoparden förvånad, *"Vad vill du ha då?"* (86), kameran glider ut så att kärran syns, lammet tittar mot moroten (som vickar och glimtar) och bräker, *"Har du en morot, leoparden?"* (87), hon nickar, lammet skuttar. Rad 27 är 19,4 s (förut 11,8). Replik 80 används inte längre.
- **4:41 hönan äter från marken:** sex riktiga hack (`HACK`): ansats, snabbt ner med kroppen lutad framåt och näbben i kornen, upp med en sväljnick, trampar på stället; fyra korn försvinner på varje hack, `pick`-ljud. Kornen ligger lite närmare hönan.

**Malins nya repliker (tagning 7, `rost-6.txt`, ElevenLabs v4):**

```
[warm] Här får du lite hö, lammet.
[curious] Vad vill du ha då?
[curious] Har du en morot, leoparden?
```

## Fix 7 – byggt 2026-12-07 natt

Sannas feedback på fix 6 (feedbacksidan, 19 punkter). `film/forhandsvisning-075-fix7.mp4` (snabb). Säkerhetskopior av koden före fix 7 i sessionens scratchpad.

- **Sidvändningarna:** kameran glider lite närmare och följer bladet åt vänster under vändningen (`vandB`); de nedfällda kortens baksida visar mer av bilden (inget vitt streck).
- **0:50 maten flimrade:** sakerna i kärran låg på samma djup; nu har varje sak sitt eget (`dz` i `ILADAN`).
- **1:07, 3:06 kärran framför leoparden:** kärran ritas speglad (`scener/boken/karra-spegel.png` och `-kontur.json`, hjulet åt höger) och leoparden skjuter den framför sig med tassarna på handtagen. Handtagen lyfts och kärran lutar kring hjulet, som är ett eget kort och rullar. På varje uppslag går hon runt kärran (framför den) mellan handtagen och sin plats. Uppslag 6: hon skjuter in kärran över gården och ställer sig bredvid den.
- **1:10 mu före "Hör du?":** ett *mu* först, sedan Malin (`hor(…, fore)`).
- **1:25 kons gång:** benen svänger fram och tillbaka, kroppen gungar och huvudet nickar med stegen (alla djur).
- **1:31, 2:16 matningen:** i varv (`VARV` i `rader.mjs`): leoparden går till kärran, lutar sig in och tar maten, går till djuret och håller fram den. Grisen får tre äpplen, ett i taget; Malin säger *"Grisen äter ett äpple."* under det första och *"Mumsa, mumsa …"* under det andra (närbilden 23 är borta).
- **1:55 äpplena i trädet:** de fem hängande äpplena låg över trädets egna på samma djup; nu flyttade och på egna djup.
- **2:56, 2:59:** ingen närbild i 23d–23f; *"Nu är grisen proppmätt!"* i trädets bild, *"Titta, grisen är glad!"* och fnisset borta.
- **3:34 lammet:** leoparden ger höet först, lammet nosar och skakar på huvudet (*bää*), Malin: *"Inte hö? Vill du ha en morot?"* (ny 80), leoparden byter i kärran. *"Lammet äter en morot."* sägs medan lammet äter; närbilden säger bara *"Nu är lammet mätt."*
- **4:14:** Malin frågar *"Vem säger ba-ba-ba?"* (ny 79).
- **4:22 fröpåsen:** ligger i kärran från början, leoparden går dit, lyfter upp den, häller och lägger tillbaka den.
- **4:31 ägget:** hönan tittar sig omkring och fluffar upp sig, Malin *"Oj, vad händer?"* (81), *"Titta!"* (82), sedan ploppet.
- **4:38 klistermärkena:** borta från äggen och kycklingarna. Ny rad 34c2: Malin räknar om *"Ett, två, tre ägg! Ja!"* (83) med ett märke per ord, äggen skuttar till.
- **5:11:** *"Åh, vad söta!"* (84) efter *"Och en till!"*.
- **5:53 äpplet:** leoparden går till kärran, tar äpplet och håller det i tassen vid munnen, tre bett.
- **6:15 bordet:** `vik()` skrev över höjden, så leoparden stod i bokens höjd; nu står hon på bordet.

**Malins nya repliker (tagning 6, `rost-5.txt`, ElevenLabs v4):**

```
[curious] Vem säger ba-ba-ba?
[curious] Inte hö? Vill du ha en morot?
[curious] Oj, vad händer?
[happy] Titta!
[happy] Ett, två, tre ägg! Ja!
[warm] Åh, vad söta!
```

## Fix 6 – byggt 2026-12-07

Sannas feedback 7/12 (feedbacksidan, 19 punkter) och förbättring 2, 3, 4 och 7 ur den djupa QA:n nedan. `film/forhandsvisning-075-fix6.mp4` (snabb). Säkerhetskopior av koden före fix 6: `rader-fore-fix6.mjs` och `boken-fore-fix6.js` i sessionens scratchpad (inte i repot).

**Sannas punkter:**
- **0:25 långsammare in:** leoparden går in på 4,0 s (förut 3,0) och vinkar när hon står still.
- **0:49 kärran fylls tydligare, zooma in:** kameran glider in till kärran (`karraNara`), maten poppar upp en sak i taget (0,24 s isär, `FYLL`) med ett litet glitter per sak.
- **1:19 kon bakom höet:** kon kliver först ut åt vänster tills hela kroppen är fri från höstacken och går sedan fram (förut gick hon fram genom höstackens kant). Hon går strax framför mjölkkannan, så kannan skymmer aldrig benen. Lammet gör likadant vid busken.
- **1:21 kons mun:** munnen sitter mitt på mulen och högre (`MUNFIX`) och öppnar sig på *mu*-ljudet. Alla djur rör nu munnen (hönan näbben) i takt med sina ljud, ur ljudens styrkekurva (`scener/boken/munljud.json`).
- **1:40 närbilden:** ny vy `naraKo`, lite längre ut, med hela huvudet och tråget.
- **1:43 och 1:51 långsammare ut, bättre dragning:** utgångarna tar längre tid (`V1_TAG` 1,6 s, utgången börjar 0,3 s in), leoparden lutar sig framåt och ser stolt ut när hon drar, kärran tippar mot handtagen och hjulen skumpar i takt med stegen. Kärran skakas inte längre.
- **1:47 sidvändningen:** de nya korten fälls upp först när bladet har lagt sig (inga spökkort under bladet), bladets baksida tonas ut sist. Pausen före vändningen är 1,8 s (`UTG`), efter 3,2 s (`ING`).
- **2:06 lerstänk:** bruna droppar stänker när grisen kliver i leran och när hon landar efter hoppet (`plask`).
- **2:44 fler närbilder:** ny vy `grisNara`, klipp mellan grisen och trädet i 23c–23e.
- **2:47 trädet vickar mer och längre:** större utslag för varje knuff (0,06 → 0,11) och längre efterdallring, löv faller.
- **2:49 äpplen i trädet från början:** fem äpplen hänger i kronan från sidvändningen och följer trädets vickning tills de lossnar.
- **3:13 ett bättre bää:** `ba-gullig-5b` (rad 24, 0,4) och `ba/ba-8`, `ba/ba-7` i stället för det gamla.
- **4:13 fler sorters kluck:** fem nya varianter `kluck-2..6` (`assets/ljud/effekter/kluck/`, gjorda ur `kluck-1`: andra delar, högre och lägre, snabbare), en annan på varje rad.
- **4:24 kornen:** leoparden tar en fröpåse ur kärran, vänder den upp och ner och skakar, kornen rinner ut i en stråle och sprids på marken framför hönan (80 korn som kommer ett i taget). Förbättring 3 är därmed löst: kornen kommer från leoparden.
- **4:27 och 3:47 ägget:** hönan tittar bakåt, sätter sig, vickar, krystar två gånger och fluffar vingarna innan ägget kommer. Ägget plumsar ut bakom henne, studsar lite på marken och glider på plats. Hönan hoppar glatt och tittar ner på ägget.
- **5:12 räkning med klistermärken:** siffrorna 1, 2, 3 kommer som klistermärken framför äggen och kycklingarna (på marken, så de aldrig täcker ansikten), numrerade från vänster till höger.
- **6:03 leoparden:** större i slutet (ny vy `leo6nara` på rad 43 och kameran närmare i slutet, hatten syns hela), mjukare med gungning i kroppen när hon vinkar.

**Förbättringarna ur den djupa QA:n:**
- **2 · En räkning:** slutet räknar inte längre djuren. Malin säger *"Titta, alla djuren!"* (ny replik 78) och djuren hoppar ett i taget med sitt ljud. Äggen är filmens räkning.
- **3 · Kornen:** se 4:24 ovan.
- **4 · Hattarna:** varje kyckling skakar av sig skalhatten med ett litet hopp när den kommer fram till hönan, och hatten ligger kvar på marken.
- **7 · Grisens fniss:** fnisset (`noff-fniss-3`) slutar innan bladet vänds (raden är längre).

**QA:** 6:25,9 med prenumerera-kortet (scenen 379,2 s; fix 5 var 6:12,9, längre pauser vid sidvändningarna och långsammare gång enligt Sanna), −14,6 LUFS, topp −2,0 dBFS. `qa-film.sh` utan anmärkningar (flaggan för fnisset vid sidvändningen är borta). Whisper hör alla repliker i ordning, också 78. Täta bilder (6/s) vid fröpåsen, äggen, klistermärkena och hattarna: inget går genom något.

**Malins nya replik (tagning 5, `rost-4.txt`, ElevenLabs v4):**

```
[happy] Titta, alla djuren!
```

## Fix 5 – byggt 2026-12-07

Förslaget nedan är byggt i scenkoden med Malins tagning 4 (`rost-4.txt`, 62–77), `film/forhandsvisning-075-fix5.mp4` (snabb). Vyerna `trad` och `agg` i `storyboard/uppslaget.js`, kameran glider in i 23b/23c, klipper till 23f och 34d och glider ut i 34i.

- **Introt:** *"Titta, en bondgård!"* (63) kommer 3,55 s in, när uppslaget står uppe. Bokens musik slutar 9,05 s, före kritan (9,72 s). Ljudet på rad 02 (prassel och pop) låg inne i en kommentar i `rader.mjs` och hördes inte; nu är det rättat.
- **Grisens äpplen (23b–23f):** leoparden går bakom grisen till äppelträdet (en mellanpunkt, så hon aldrig går genom grisen), knuffar stammen tre gånger, och trädet vickar mer för varje knuff. Äpplena lossnar ur kronan, faller, studsar två gånger och rullar fram till grisens nos. Grisen äter med två bett per äpple (bettmärke, smulor) och lämnar ett skrutt. I 23e regnar det: ett äpple studsar på grisens rygg och grisen blinkar. Grisen blir rundare för varje äpple. Leoparden fnissar och går tillbaka. 23f är en närbild med tuggande och en nöjd suck. Äpplena som fallit från trädet är borta efter sidvändningen.
- **Hönans ägg (31–34i):** kycklingarna följer inte med hönan i 31. Hon lägger tre ägg (`VARP`), ett steg åt höger för varje ägg, med vickande stjärt som ansats före ägg två och tre. Äggen vickar på *knack* och *pip* (`KLACK`). De kläcks i ordningen mitten, vänster, höger: toppen av skalet lyfts som en hatt, kycklingen reser sig, blinkar och hoppar på sitt *pip*. I 34i hoppar kycklingarna ur skalen och trippar till hönan, som hoppar på sitt *kluck*. Kycklingarna är tre också på uppslag 6.

**Ändrat från förslaget:**
- Vyn `trad` tittar från höger, så att himlen täcker trädets högra kant (rakt framifrån syntes bokens kant och solen).
- Målpunkten för `agg` ligger högre, ovanför sidan.
- Äggen är större och rundare (h 0,095) och kycklingen mindre (h 0,06, förut 0,065), så att kycklingen gömmer sig helt bakom skalet tills den kläcks.
- Äppelträdet står vid x 0,64.
- Varje uppätet äpple lämnar ett skrutt (8 st), inte bara äpplena i 23e.
- Kycklingarna och hattarna kastar ingen skugga, eftersom skuggan blev grå fläckar på skalen.
- Hattens kant sitter ovanför kycklingens ögon och lutar mindre, så att ansiktet syns också när kycklingarna trippar till hönan.

**QA:** 6:12,9 med prenumerera-kortet, −14,5 LUFS, topp −1,9 dBFS. Whisper hör alla repliker i ordning. Efter *"Vem säger pip?"* är det ca 4,4 s tyst. `qa-film.sh` flaggar *röst tvärt vid klipp* vid 181,04 s: där spelar grisens fniss (`noff-fniss-1`, 2,8 s) över sidvändningen, ingen replik klipps. Filmen är 6:13, receptet siktar på 3:15–4:00.

### Djup QA av hela filmen (7/12 kväll)

Hela filmen genomgången: kontaktark var 2:a sekund, täta bilder (6/s) vid varje matning, utgång och kläckning, whisper mot `rost*.txt` och ljudstyrkan sekund för sekund.

**Rättat (bara de korta bitarna omrenderade):**
- **0:58** Leoparden gick ut åt höger före kärran, och kärran rullade efter av sig själv med handtagen ca 240 px från tassen. På uppslag 1 står kärran längre bort (Sannas läge). Nu går leoparden först till handtagen (kärran står kvar) och drar sedan ut kärran.
- **2:16** Grisen tog bett i äpplet på ca 200 px avstånd. Grisen står längre till höger i layouten (x 0,33 mot 0,24), så leoparden går nu lika mycket längre fram (`LEOFRAM_D`) och äpplet når grisens mun.
- **4:15** Malin säger *"Oj, korn!"* men kornen syntes inte: små gula prickar på den gula vägen. Nu är kornen större och har mörk kant.
- **5:08** Skalhattarna täckte kycklingarnas ansikten när de trippade till hönan. Nu sitter hattens kant ovanför ögonen.

**Förbättringsområden (förslag, viktigast först; ✅ = byggt i fix 6, resten öppet, Sanna bestämmer):**
1. **Längden, hela filmen.** 6:13, receptet siktar på 3:15–4:00. Jag skulle korta grisens scen till två knuffar (ta bort 23d, ca 8 s) och hönans till två värpningar plus ett ägg som vickar (ca 10 s).
2. ✅ **Två räkningar (4:24–5:12 och 5:21–5:28).** Äggen räknas *"Två ägg! Tre ägg!"* och sedan *"En, två, tre, fyra. Fyra djur!"*. Regeln från 6/12 är en räkning per film. Jag skulle låta slutet säga *"Alla djuren!"* utan att räkna, så att äggen blir filmens räkning.
3. ✅ **4:14 Kornen kommer inte ur kärran.** Leoparden skakar kärran längst till vänster, men kornen dyker upp till höger om henne, mellan henne och hönan. Jag skulle låta kornen rinna ut vid kärran och hönan gå dit, eller låta leoparden dra kärran fram till hönan först.
4. ✅ **5:12 Hattarna försvinner i sidvändningen.** I 34i går kycklingarna med skalhattar, men på uppslag 6 (5:21) har de inga. Jag skulle låta varje kyckling skaka av sig hatten med ett litet hopp när den kommer fram till hönan, så att hattarna ligger kvar vid skalen.
5. **2:51 Tuggandet i äppelregnet (23e) är det starkaste stället i filmen** (−7,6 LUFS kortvarigt, filmen −14,5). Fem `knaper-morot` och fem `nom-2` ligger tätt. Jag skulle sänka `knaper-morot` i 23e från 0,85 till 0,6.
6. **Malins nivåer skiljer sig mellan filerna.** *"Hej då kon/grisen"* (41) ligger på −22,4 LUFS och *"Vad blir det nu?"* (05) på −14,8, ca 7 dB isär. Fil 45 (*"Nu ska leoparden mata djuren. Kom!"*) toppar på +0,6 dBFS, alltså klipper den. Jag skulle normalisera röstbanken till samma ljudstyrka (t.ex. −18 LUFS, topp −3).
7. ✅ **3:01 Grisens fniss går in i sidvändningen** (`qa-film.sh`: *röst tvärt vid klipp* 181,04 s). Jag skulle lägga fnisset 0,8 s tidigare eller vända bladet 0,8 s senare.
8. **2:02 Äppelskrutt ligger vid trädet innan grisen har ätit.** Nu när grisen själv lämnar skrutt läses de som rester från förut. Jag skulle ta bort `appelskrutt` från uppslag 3 (Sanna valde in dem 7/12, så det är hennes beslut).
9. **2:06 Leoparden skärs av vid bildens vänsterkant** i halvbilden 21b (armen utanför). Jag skulle flytta kameran lite åt vänster i den vyn.

## Fix 5 – förslag (godkänt, byggt ovan)

Sannas feedback 2026-12-07 på `forhandsvisning-075-rund.mp4`.

### Introt (0:00–0:08)

| # | Bild | Malin säger (nu) | Malin säger (förslag) |
|---|---|---|---|
| 01 | Den stängda boken, kameran driver mot den | Titta! En bok. | **En bok!** |
| 02 | Pärmen slås upp, korten fälls upp. Repliken kommer när uppslaget står uppe, inte medan det fälls upp | Oj! Det är bondgård i boken. | **Titta, en bondgård!** |
| 03 | Den tomma platsen | Men var är ladan? | *(som nu)* |

### Grisen vill ha fler äpplen (efter rad 23, ca 2:28)

*"Titta, grisen är glad!"* flyttas från rad 23 till scenens slut. Äpplena kommer ur äppelträdet som redan står på uppslaget, så leopardens sista äpple ligger kvar i kärran till slutet.

| # | Bild (en rörelse) | Malin säger | Svar, ljud |
|---|---|---|---|
| 23 | Närbild, grisen tuggar klart | Grisen äter ett äpple. | `noff-fniss` |
| 23b | Grisen tittar på leoparden och skuttar till **först**, *nöff, nöff!* | Vill du ha ett äpple till, grisen? | `noff-glad`, nick |
| 23c | Leoparden tittar upp i äppelträdet **först**. Hon går dit, hukar och knuffar till stammen: trädets kort vickar, **ett** äpple faller och rullar till grisen. Grisen äter (två tugg) | Titta, äpplen i trädet! | `prassel-lov`, `apple-studs`, `knaper-morot` |
| 23d | Grisen: *nöff, nöff!* Leoparden knuffar igen, **två** äpplen faller. Grisen äter | Vill du ha fler? | `noff-glad`, `apple-studs` × 2, `knaper-morot` |
| 23e | Grisen skuttar: *nöff!* Leoparden hukar djupt (ansats) och knuffar: **många** äpplen regnar ner, ett studsar mjukt på grisens rygg. Grisen stora ögon, leoparden fnissar | Ännu fler? … Oj, oj, oj! Vad många äpplen! | `apple-studs` × 5, `spinn-fniss` |
| 23f | Närbild: grisen bland äppelskrutten (`appelskrutt`), tuggar klart, nöjd suck | Nu är grisen proppmätt! Titta, grisen är glad! *(55, finns)* | `noff-mums`, `noff-fniss` |

### Hönan: tre ägg och kycklingarna (rad 31–34, ca 3:35–4:00)

Kycklingarna kommer inte längre ut med hönan i rad 31. De kläcks ur äggen, och de är **tre** (förut fem, också på uppslag 6).

| # | Bild (en rörelse) | Malin säger | Svar, ljud |
|---|---|---|---|
| 31–33 | Som nu, men hönan kommer ensam ut och pickar ensam | *(som nu)* | *(som nu)* |
| 34 | Hönan sätter sig i boet. Paus 1 s. *plopp*, hon reser sig: ett ägg | Oj! Ett ägg! *(finns)* | `plopp`, `kluck` |
| 34b | Hon sätter sig igen, vickar på stjärten (ansats), *plopp* | Två ägg! | `plopp`, `kluck` |
| 34c | En gång till, längre ansats, *plopp*. Hönan kluckar stolt, leoparden stora ögon | Tre ägg! | `plopp`, `kluck` × 2 |
| 34d | Detaljbild på de tre äggen i boet. Stilla 1,5 s. Ett ägg vickar till, **sedan** repliken | Oj! Ägget rör sig! | `knack` (nytt, Openverse) |
| 34e | Samma. *"Hör du?"*, 0,6 s tyst, *pip* två gånger, krumelurer i krita stiger ur ägget | Hör du? *(09, finns)* | `pip` × 2 |
| 34f | Samma, äggen vickar lite. **Gisspaus 3 s** | Vem säger pip? | – |
| 34g | Skalet spricker (knak), toppen lyfts och en kyckling tittar upp med skalet som hatt, blinkar | En kyckling! Hej, kycklingen! | `knak`, `pip` |
| 34h | Ägg två: vickar, knak, upp. Ägg tre: vickar, stannar, vickar igen (längst väntan), knak, upp | En till! … Och en till! | `knak` × 2, `pip` × 2 |
| 34i | Halvbild: kycklingarna trippar till hönan, hönan kluckar, leoparden nickar | Tre små kycklingar! | `kluck`, `pip` × 3 |

### Malins tagning 4 att klistra in (ElevenLabs)

Malin, Eleven v4, en tagning, 16 repliker. *"Ännu fler?"* och *"Oj, oj, oj! …"* är två rader med grisens skutt och äppelregnet emellan.

```
[warmly] En bok!
[happy] Titta, en bondgård!
[curious] Vill du ha ett äpple till, grisen?
[happy] Titta, äpplen i trädet!
[playfully] Vill du ha fler?
[surprised] Ännu fler?
[happy] Oj, oj, oj! Vad många äpplen!
[cheerfully] Nu är grisen proppmätt!
[happy] Två ägg!
[happy] Tre ägg!
[surprised] Oj! Ägget rör sig!
[curious] Vem säger pip?
[happy] En kyckling! Hej, kycklingen!
[happy] En till!
[happy] Och en till!
[warmly] Tre små kycklingar!
```

### Att veta

- **Längden:** filmen är 4:58 nu. Grisens scen lägger till ca 35 s och hönans ca 40 s, alltså ca **6:10**. Receptet siktar på 3:15–4:00.
- **Räkningen:** äggen räknas när de kommer (*"Ett ägg! Två ägg! Tre ägg!"*), och slutet har kvar *"En, två, tre, fyra. Fyra djur!"*. Det blir två räkningar i filmen; regeln från 6/12 är en räkning ord för ord per film.
- **Sju gisspauser** i stället för sex (*"Vem säger pip?"*).
- **Nya ljud:** ett knack och ett knak för äggskalet (Openverse först). Allt annat finns.
- **Regelkoll:** inga djurnamn, alla repliker har tagg (ingen `[excited]`, `[softly]`, `[gently]`), frågor bara till djuret, Malin efter handlingen, inget snurrar, äpplena faller framför trädet och landar på marken.

## Gissa, lära, lugnt

- **Gissa:** sex gisspauser på 3 s: ladugården (*"något stort"*), skottkärran (*"något med ett hjul"*) och fyra djur på ljudet (*mu, nöff, bä, kluck-kluck*). **Höra först:** *"Hör du?"*, ljudet två gånger medan inget rör sig, och djuret syns först efter pausen. Inget är gömt: korten ligger synliga i gräset hela tiden.
- **Lära, en gång var:** att lyssna (*"Hör du?"*), vad djuren säger (09–31), vad de äter: hö, äpple, morot, korn (18, 23, 28, 33), att hönan värper ägg (34), räkna till fyra (35), röd (06).
- **Lugnt:** `GLES` 1,1 s. Djuren rör sig bara när de låter, fälls upp och äter. Leoparden går lugnt med skottkärran.
- **Visa, vänta, säg:** kortet vickar och låter före frågan, kon öppnar munnen före *"hungrig"*, djuret tuggar före *"äter hö"*, kärran skakas före *"Korn!"*, pausen före ägget.
- **Upprepning:** samma fyra steg för varje djur (låter, *"Vem säger …?"*, fälls upp, *"Mumsa, mumsa …"*), så barnet vet vad som kommer och kan säga ljudet själv.

## Malins repliker att klistra in (ElevenLabs)

Malin – Professional Swedish Narration, **Eleven v4** (`eleven_v4`, språk sv), stability 0,5, similarity 0,75. Ett block, en tagning. 38 repliker (rad 22 och 27 återanvänder rad 17:s *"Mumsa, mumsa …"*, rad 19, 24 och 29 rad 09:s *"Hör du?"*). Hej då-raderna (36–43) följer receptet från 2026-12-02.

```
[warmly] Titta! En bok.
[happy] Oj! Det är bondgård i boken.
[curious] Men var är ladugården?
[warmly] Titta, kritan ritar något stort.
[curious] Vad blir det nu?
[happy] En röd ladugård!
[happy] Titta, där är leoparden! Hej, leoparden! Hej, hej!
[curious] Ska du hjälpa till på bondgården, leoparden?
[curious] Hör du?
[curious] Vem säger mu?
[happy] En ko! Hej, kon!
[warmly] Kon är hungrig.
[curious] Men leoparden har ingen mat.
[curious] Kritan ritar något med ett hjul. Vad blir det?
[happy] En skottkärra full med mat! Varsågod, leoparden.
[happy] Tack, kritan!
[playfully] Mumsa, mumsa …
[warmly] Kon äter hö.
[curious] Vem säger nöff?
[happy] En gris! Hej, grisen!
[warmly] Grisen äter ett äpple.
[curious] Vem säger bä?
[happy] Ett lamm! Hej, lammet!
[warmly] Lammet äter en morot.
[curious] Vem säger kluck-kluck?
[happy] En höna! Hej, hönan!
[surprised] Oj! Korn!
[warmly] Hönan äter korn.
[surprised] Oj! Ett ägg!
[happy] Vi räknar djuren! En, två, tre, fyra. Fyra djur!
[warmly] Åh, vilken fin dag på bondgården!
[curious] Vad sa du, leoparden? Ska du också äta nu?
[cheerfully] Ja, smaklig måltid!
[warmly] Då säger vi hej då.
[warmly] Hej då, ladugården!
[warmly] Hej då, kon! Hej då, grisen!
[warmly] Hej då, lammet! Hej då, hönan!
[happy] Och hej då, leoparden! Vi ses!
```

Tagning 3 (2026-12-07, fix 3, `rost-3.txt`, delad i `assets/ljud/roster/leoparden-matar-djuren-i-boken/51–61`):

```
[happy] Här kommer leoparden med maten!
[curious] Är du också hungrig, grisen?
[curious] Är du också hungrig, lammet?
[happy] Oj, du var hungrig!
[happy] Titta, grisen är glad!
[warmly] Nu är lammet mätt.
[happy] Kom, vi går till nästa djur!
[curious] Vem ska få mat nu?
[happy] Vidare till nästa djur!
[happy] Nu har alla djuren fått mat!
[curious] Är du hungrig, hönan?
```

**Lyssna extra på:** *"nöff"*, *"bä"* och *"kluck-kluck"* (ska låta som ljuden, inte som ord), *"skottkärra"*. Om *"Mumsa, mumsa …"* låter likadant tre gånger i rad är det bra, det är upprepningen.

## Längd, uppskattad

38 repliker (ca 77 s röst) + luft 1,1 s × 44 rader (48 s) + sex gisspauser (18 s) + fyra djurljud före frågorna (ca 8 s) + rörelser, tuggande och reaktioner (ca 60 s) + öppning och stängning (ca 12 s) ≈ **3:40–4:00**, före prenumerera-kortet och outrot.

## Regelkoll

- [x] En riggad figur (låst, bara riggens poser), en plats
- [x] Kon, grisen och lammet finns, hönan är en ny statist (högst två nya)
- [x] Två kritteckningar, båda saker som löser något, aldrig en figur. Ladugården är både det som saknas och siluetten
- [x] Inga djurnamn i repliker eller filnamn: kon, grisen, lammet, hönan, leoparden
- [x] Alla 38 repliker har v4-tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*, *"Vad säger man?"*, *"Ska vi säga tack?"*. *"Varsågod"* och *"Tack, kritan!"* direkt
- [x] Inget gömt: djurens kort ligger synliga i gräset från början
- [x] Fras tre gånger: *"Mumsa, mumsa …"* (kon, grisen, lammet), hönan bryter mönstret med kornen och ägget
- [x] Räkning invävd, en gång, avslutas med antalet
- [x] Hej då i receptets ordning (2026-12-02)
- [x] Raka armar i ett stycke, ingen spegling, ingen snurr
- [ ] **Avsteg: fyra statister** på en gång (`format/regler.md` begränsar bara nya statister, men det är fler djur i bild än i någon bok hittills)
- [ ] **Avsteg: problemet** är djurens (de är hungriga), inte leopardens. Leoparden hjälper till, som kaninen i 073

## Öppet (förslag i parentes)

1. **Tre eller fyra djur?** Fyra gör avsnittet ca 25 s längre. (Fyra: hönan och ägget blir överraskningen i slutet, och räkningen till fyra.)
2. **Hönan:** ✅ beslutat 2026-12-06 (*"Yes, new hen"*): en ny tvåbent höna i v2-stil, framifrån som kon, grisen och lammet, i stället för `hona-brun`. Ny statist (en av högst två). Tagningarna i `grind2/hona-jamforelse.jpg`.
3. **Vad lammet äter:** morot (finns) eller gräs. (Morot: den är tydligare i bild och skiljer sig från höet.)
4. **Leopardens hej:** hon fälls upp utan gissning. En gissning till (*"en svans med prickar bakom staketet"*) går att lägga till, men det blir sju gisspauser. (Ingen gissning.)
5. **Ägget:** i kod eller som ett urklipp. (Kod: litet, vitt, enkelt.)

### Fix 22 (Sanna 2026-12-12, feedback på 075-en 2:43 *"only use numbers stickers when counting"*). Bara engelska

Inget klistermärke och inget pop på *"One apple!"* (hon räknar inte där). På *"One, two! Two apples!"* kommer 1 och 2 på orden och är borta när repliken är slut eller grisen biter (`MARKTA` i `rader.mjs`, `MARKEN` i `boken.js`). Äggen och kycklingarna räknas som förut. Den svenska filmen är godkänd och oförändrad (*"Ett äpple!"* har kvar sin etta). Bara 2:34–2:52 renderades om och skarvades in i `boken-en.mp4`.
