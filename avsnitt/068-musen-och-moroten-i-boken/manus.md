# Avsnitt 068 – Musen och moroten i boken (plan)

Vårens andra bok i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)), efter [065 Våren i boken](../065-varen-i-boken/manus.md). Samma grepp som [066](../066-kaninen-och-vanten-i-boken/manus.md): samma djur, samma bok, ny berättelse. Ingen sång. Scenen är byggd som förhandsvisning (grind 6b).

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ **godkänd av Sanna 2026-11-30** (*"Ja, grind 1"*). De fyra frågorna under *Öppet* besvarades inte var för sig, så förslagen där gäller tills Sanna säger annat | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ Bilderna och **lucka A** godkända (Sanna 2026-11-30), klossmodell i `prov/lucka/` | [`bildlista.md`](bildlista.md) |
| 3 · Röst | ✅ **godkänd av Sanna 2026-11-30** (*"Ja, grind 4"*), v4 via API | [`ljud/provlyssna-rost.m4a`](ljud/provlyssna-rost.m4a), 53 filer i `assets/ljud/roster/musen-och-moroten-i-boken/` (8 nya/omlästa för odlingslådan, spaden och den delade moroten) |
| 4 · Ljud | ✅ **godkänd av Sanna 2026-11-30** (*"Ja, A och hämta"*): mullvad A, morotsknaper hämtat (CC0) | [`ljud-effekter.md`](ljud-effekter.md), [`ljud/provlyssna-ljud.m4a`](ljud/provlyssna-ljud.m4a) |
| 5 · Animatik | ✅ **godkänd av Sanna 2026-11-30** (*"Ja, grind 6a"*): 48 bilder, **4:08** | [`storyboard/animatik.mp4`](storyboard/animatik.mp4), [`storyboard/kontaktark.jpg`](storyboard/kontaktark.jpg), [`storyboard/storyboard.md`](storyboard/storyboard.md) |
| 6a · Stillbilder | ✅ **godkänd av Sanna 2026-11-30** (*"Ja, grind 6b"*): `scener/stillbilder-6a.jpg`, en bild per rad (*Stillbilderna, grind 6a*) | – |
| 6b · Förhandsvisning | ✅ **godkänd av Sanna 2026-11-30** (*"Ja, godkänd"*), version 4: rot, soluppgång, klistermärken, mullvad utan ögon, `film/forhandsvisning-068.mp4`, 4:57 (*Förhandsvisningen, grind 6b*) | – |

## Kort

| | |
|---|---|
| **Titel** | Musen och moroten i boken (avsnitt 68) |
| **Pärm och siluett** | 065:s gröna pärm (`#4FA845`), siluetten är **moroten** (`assets/rekvisita/morot/`, ställd på högkant med spetsen ner). Pärmen följer årstiden, som i 066 och 067 |
| **Figurer (1)** | **Musen** ([`musen-mille`](../../karaktarer/musen-mille.md), ✅ referensark klart, rörs inte), v2-riggen som i 065 |
| **Statister (1)** | **Mullvaden**, ett vanligt litet djur (ny). Läten och en rörelse, inga ord |
| **Platser (1)** | våruppslaget med en **odlingslåda av trä** i stället för rabatten. Inget platsbyte |
| **Kritans två teckningar** | **fröpåsen** med en morot på, och **molnet** |
| **Musik** | ingen ny. `kritans-bok.m4a` i intro och slut |
| **Kärna** | Odlingslådan är tom. Kritan ritar en påse morotsfrön. Musen gräver tre hål med en spade (*"Gräv, gräv … ett hål!"*) och sår tre frön: *"Ett frö … plopp!"* Inget växer, för fröna är törstiga. Kritan ritar ett moln, och det regnar på jorden och på musens nos. En lucka i jorden öppnas: där ligger fröna och sover, och ett vaknar och får en rot. Musen sover medan solen går ner och upp, och då har blasten växt: liten, mellan, stor. *"Dra, dra … upp!"* En liten morot, en större, men den sista sitter fast och musen dimper ner på rumpan. Något gräver. Luckan öppnas igen: en mullvad, som knuffar underifrån. Upp kommer en stor, stor morot. Musen knäcker den i två bitar och ger mullvaden den ena. De knaprar, och boken stängs |
| **Barnet** | gissar tre gånger (påsen, molnet, vem som gräver), pekar ut den största blasten (4 s), och hör storlekarna liten, mellan och stor |
| **Favoriter** | 🐭 mus · 🥕 morot · 🌧️ regn |

**Så skiljer den sig från 065:** ingen vattenkanna, inga tulpaner, inga fåglar eller ägg, ingen fjäril. Vattnet kommer ur ett moln och gör något **under** jorden. **Och från sagan om rovan:** ingen gubbe eller gumma, ingen rad av hjälpare som drar i varandra, inget uppräknande av vilka som drar. Här finns tre morötter, en hjälpare, och hjälparen kommer underifrån och knuffar.

## Uppslaget – korten

Koordinater [x, z] i 065:s uppslag (`storyboard/uppslaget.js`, höjder över sidan). Utgångsläge för luckprovet, prövas i stillbild.

| Kort | Plats | Finns? |
|---|---|---|
| Himmel, två kullar | som 065 | finns |
| Solen (`sol-bok.png`, ansikte i kod) | högt till höger, som 065. Kan glida rakt ner **bakom** den bakre kullen och upp igen | finns |
| Molnen på himlen | bara `moln-mellan` och `moln-liten`, långt till vänster, så att mitten är fri för kritans moln | finns |
| Tre lövträd, en stor sten | som 065, trädet med boet borta | finns |
| **Odlingslådan** (plankor, stolpar med skruvar, kant; jord ovanpå): framsida, öppning, bakvägg, ovansida | x −0,62 … 0,78, z −0,24 … 0,12, höjd 0,19. Trä i kod, vit kant. Vald av Sanna 2026-11-30: A i [`prov/odling/a-odlingslada.jpg`](prov/odling/a-odlingslada.jpg) | **kod** |
| Jordbilden i öppningen (bakvägg) | z 0,0, alltså 0,12 bakom framsidan. Två bruna lager och några små stenar, inga djur | **kod** |
| **Luckan** i framsidan | x −0,06 … 0,72, höjd 0,16, gångjärn i nederkanten, z 0,124 | **kod** |
| Tre hål i ovansidan | x 0,06 · 0,33 · 0,60, z 0,05, bredd 0,06 · 0,07 · 0,09 | **kod** |
| Tre frön (0,022, med blundande ögon) och rötterna | i öppningen rakt under hålen, z 0,05 | **kod** |
| Tre morötter med blast: kropp 0,035 · 0,065 · 0,11, samma bild i tre storlekar | i hålen, z 0,05 | **ny:** Flow-edit av `morot.png`, stående med större blast (blasten i `morot.png` är bara 141 px, för liten i närbild) |
| Fröpåsen (0,13 hög), kritans teckning 1 | odlingslådans vänstra ände, [−0,54, −0,06], på ovansidan | **ny:** Flow, formen från [`fropase`](../../rekvisita/fropase.md) men en morot på och inga fågelfrön |
| Molnet, kritans teckning 2 | fritt i luften över odlingslådan [0,20, −0,05], 0,80 upp, bredd ca 0,5 | finns (`moln-stor.png`), kontur görs |
| **Spaden** (0,2 hög, rött blad, träskaft) | i jorden vid vänsterkanten [0,10, −0,16], efter grävandet vid högerkanten [0,705, −0,18] | **kod** |
| Regn, droppen på nosen, blöta fläckar i jorden | – | **kod** |
| Mullvaden (0,085): kropp, två armar med mjuk axel, nos, mun och kinder i kod (`mullvadsbild()`) | i öppningen under hål 3 | **ny:** Flow, inga ögon |
| Jordhögen mullvaden står på, jordklumpar, små jordpuffar | under och bredvid hål 3 | **kod** |
| Musen (0,28 hög) | på odlingslådans ovansida, z −0,08: **bakom** hålen. Platser x −0,30 (sover) · 0,06 · 0,33 · 0,60 · 0,36 (bredvid mullvaden) | finns |

Grunden framför odlingslådan (z 0,13–0,30) hålls fri: där landar luckan. Nya bilder: **fröpåsen, moroten, mullvaden.** Allt annat finns eller ritas i kod.

## Luckan i jorden (det nya)

**Problemet:** sidan är platt. Ett hål ner i boken skulle gå genom papperet, och en sak som växer upp genom en hel sida går genom den.

**Lösningen: jordlandet är en låda som står PÅ sidan**, som ett trappsteg i en pop-up-bok. "Under jorden" är insidan av lådan. Då ser barnet blasten ovanpå och roten rakt under i samma bild, och allt händer i riktig luft.

1. **Lådan:** framsida (ett kort med en rektangulär öppning), bakvägg 0,12 bakom med jordbilden, och en ovansida med tre riktiga hål (`ShapeGeometry` med hål). Frön, rötter, morötter och mullvaden är kort på z 0,05, mitt i mellanrummet (0,05 till bakväggen, 0,07 till framsidan), så att inget rör papper.
2. **Luckan** är ett eget kort i framsidan med **gångjärn i nederkanten**, på samma sätt som korten i `uppslag.js` fälls (`vik()`: står = stängd, fälls framåt = öppen). Den ligger 4 mm framför framsidan. Öppen ligger den platt på gräset, 4 mm över sidan. Baksidan är samma bruna jord i stället för vitt papper. Den tar 0,30 s ansats (gungar 4°), 0,9 s att falla och en liten efterstudsning, `prassel-tyg` mjukt.
3. **Saker genom hålen:** moroten glider rakt upp genom sitt hål, som är bredare än moroten (0,06 mot 0,02, 0,07 mot 0,035, 0,09 mot 0,05). Hålen finns i lådan från början men är täckta av ett lock av jordklumpar, som åker åt sidan när musen trycker ner tassen och tillbaka på *"Klapp, klapp"*. Små klumpar ligger runt hålen på ovansidan, framför och bakom, aldrig i hålet. Den del som är under ytan syns bara genom öppningen.
4. **Boken stängs:** musen, påsen, blasten och luckan först, sedan fälls lådan ihop som en parallellogram: fram- och baksidan lutar lika mycket framåt och ovansidan sjunker rakt med dem, alltid vågrät. Öppningens ordning baklänges. Pärmen slås igen först när lådan är platt.

**Stillbildsprov (grind 6a, före allt annat).** Bakom `?lucka=a|b|c`, samma sex ögonblick i varje: stängd helbild, halvöppen (45°), öppen med fröna, öppen med rötterna, mullvaden under moroten, moroten halvvägs upp. Fyra täta bilder av luckans väg och av lådan som fälls ihop.

| | Hur | Det jag tror |
|---|---|---|
| **A** (vald, Sanna 2026-11-30) | låda, luckan i framsidan fälls **ner** mot oss | tydligast, skymmer inget, musens plats är fri |
| **B** | låda, luckan lyfts **upp** kring överkanten | mer "lyfta på luckan", men öppen sticker den ut framför blasten och musens ben |
| **C** | platt mark utan låda. Luckan ligger på marken och reses kring sin bakkant till ett stående kort med jordbilden på baksidan | enklast att bygga och närmast "en lucka i marken", men under jorden visas då **ovanför** marken, och morötterna kan inte glida upp ur något |

Mullvaden, morötternas storlek och höjden på lådan (0,19) avgörs på samma ark. **Förslag:** gör A som en grå klossmodell redan i grind 2 (en stillbild), för mullvadens och morötternas bilder beror på lådans mått.

**Klossmodellen (2026-11-30, `prov/lucka/`, `bash prov.sh`):** [`ark-a.jpg`](prov/lucka/ark-a.jpg) (A med de riktiga bilderna), [`ark-abc.jpg`](prov/lucka/ark-abc.jpg) (A, B, C bredvid varandra), [`ark-tata.jpg`](prov/lucka/ark-tata.jpg) (luckans väg och lådan som fälls ihop, A).

- **A fungerar.** Luckan faller i fri luft, landar på tomt gräs och skymmer inget. Lådan fälls ihop som parallellogram, ovansidan vågrät hela vägen.
- **B** skymmer fröna och morotens spets när den är öppen, och skuggar insidan. **C** skymmer musens ansikte, och moroten har inget hål att komma upp ur.
- **Ändrade mått:** morötternas kroppar 0,04 · 0,065 · 0,10 (i stället för 0,035 · 0,065 · 0,11: den stora moroten gick ner över mullvadens ögon). Frön 0,04 (0,022 syntes inte). Hålen 0,06 · 0,076 · 0,104 breda. När mullvaden tittar upp står den på en hög som är 0,16.
- **Klumparna** ligger på sidorna och bakom hålen, inte framför: där skymmer de mullvaden. Locket av klumpar när hålen är täckta är inte byggt.
- **Kameran** behöver vara högre än i 065 (y 0,7–0,95), annars syns inte hålen. I helbilden är blasten liten, så *"liten, mellan, stor"* behöver en halvnära bild. Fröna och mullvaden behöver närbilder.
- **Musen är v2 (utan rosett)** och **basen är 065:s luftiga våruppslag** (Sanna 2026-11-30: *"wrong mouse"*, *"no apple tree in bg"*, *"look at spring scene in the first video and use that base"*): inga granar, inget äppelträd. 065:s träd med boet stod där lådan är, så ett `trad-var-2` står bakom lådan vid [−0,78, −0,40].
- Inte provat: musens grepp om blasten, famnen, molnet, rörelserna (grind 6a).

## Så rör det sig

Allt börjar 0,4–0,8 s före Malins replik eller har landat, utom frågorna. Armarna är riggens korta, raka armar i ett stycke.

| Rörelse | Hur |
|---|---|
| Boken öppnas | som 065. Lådan reser sig som parallellogrammen ovan, musen och påsen ligger nere. Kameran glider i ett svep till odlingslådan |
| Kritan ritar påsen | stående på odlingslådans vänstra ände: påsen som kontur, sedan den rullade kanten, moroten på etiketten och blasten som detaljstreck. Fylls klar 0,4 s innan Malin säger *"En morot!"* |
| Entrén | musen kikar upp **bakom** lådans bakkant (öronen först, paus, hela huvudet), tar sats och skuttar upp på ovansidan, ser oss, blir jätteglad, vinkar (armen bakom kroppen) |
| Musen får påsen | påsen flyter inte: kritan fyller i den där den står, musen skuttar dit, vänder sig (riktningsposen), sträcker fram armen, och påsen lyfter i handens spets, tassen framför påsens nederkant (043) |
| Gräv, gräv … ett hål | spaden står i jorden. Musen tar den i höger tass, skuttar till platsen, lyfter och sticker ner bladet två gånger. Jord sprutar lågt, hålet är öppet **på "hål"**. Efter tredje hålet sticks spaden ner i jorden till höger och står kvar hela filmen |
| Ett frö … plopp | påsen tippas 100° mot hålet. Fröet faller 0,5 s synligt och försvinner i hålet **på "plopp"**. Tredje gången kommer inget, musen tittar ner i påsen, skakar den ±6° två gånger, sedan ploppar fröet ut |
| Klapp, klapp | musen ställer ner påsen där den stod, går till hålen, böjer sig och klappar två gånger med båda armarna (klapparmarna): hålen täcks av klumpar på varje klapp |
| Inget växer | musen hukar, tittar ner, lägger huvudet på sned, väntar, skakar lugnt på huvudet. Jorden är ljus och torr |
| Molnet | kritan ritar på fri himmel, stående. Molnet fylls i, mörknar lite, guppar en gång (ansats) och glider fram över odlingslådan. Det håller sig helt i bild och över inget annat moln |
| Regnet | glest och lugnt (tätheten prövas i stillbild), rakt ner, landar **på** ovansidan som blöta mörka fläckar. Aldrig framför musens ansikte (räknat i bild mot musens ruta, så att det inte ser ut som tårar) |
| Droppen på nosen | **en** större droppe, synlig i bild minst 0,8 s. Musen följer den med blicken. Den landar **ovanpå** nosen, delar sig åt sidorna och är borta på 0,4 s. Stora ögon, paus 1 s, ett kort fniss (`mus-fniss-kort`) |
| Luckan och fröna | musen lutar sig fram över kanten, luckan fälls ner. Tre frön ligger på rad och andas (skala 1–1,03). Det blöta sjunker ner genom jordbilden, når det mittersta fröet, ögonen öppnas på **"vaknar"**, roten växer 1,2 s på **"rot"**, sedan de andra två tyst |
| Natten | luckan stängs först. Solen glider ner bakom kullen, himlen blir varm och sedan kvällsblå (inte mörk). Musen gäspar, hukar, gör det godkända lilla hoppet till sovbilden (`premium/cut/mille-sover.png`, ligger) vid x −0,30, andas. Molnet har glidit undan åt vänster |
| Morgonen | solen upp, himlen ljusnar, hoppet tillbaka, musen sträcker på sig |
| Blasten | tre små gröna spetsar kommer upp ur hålen en i taget och växer till liten, mellan och stor (0,5 s mellan). Musen ser varje |
| Dra, dra … upp | musen står **bakom** hålet, böjer sig, båda armarna framför magen om blastens fot. Två gungningar bakåt på **"dra, dra"**, hukar, litet skutt **på "upp"**: moroten följer med rakt upp genom hålet (armarna ändrar inte längd, hela musen lyfts 0,07), hålls snett framför magen. Musen lägger ner den bakom sig på ovansidan, med en böjning |
| Sitter fast | tre drag i stället för två, musen lutar sig längre och längre bakåt, tassarna glider av blasten, musen dimper ner på rumpan (posen `sitter`, 0,1 bakåt, rakt ner, landar **på** jorden). Stora ögon, paus 1 s. Blasten gungar |
| Det gräver | jordklumparna vid hål 3 rör sig, en liten jordpuff, luckan skakar till. `grav` mjukt. Musen tittar dit. Gisspaus 3 s |
| Mullvaden | luckan faller. Mullvaden gräver med turvisa tassar, vickar på nosen, vinkar med en rak arm (axeln sitter i kroppen) och ser upp på musen. Kinder, nos och mun rör sig tillsammans |
| Musen drar, mullvaden knuffar | på **"drar"** gungar musen, på **"knuffar"** sträcker mullvaden upp tassarna mot morotens spets. Två gånger i takt, moroten stiger 0,02 per gång. Ansats 1,2 s, sedan **på "upp"**: moroten rakt upp genom hålet (0,09 mot 0,05), musen skuttar bakåt med den, sitter ner, tung i famnen |
| Dela | musen knäcker den stora moroten tvärt av **på "Knäck!"** (två halvor ur samma bild). Mullvaden kliver upp på sin hög. Musen sträcker fram spetsbiten **på "till dig"**, mullvaden tar den med båda tassarna, nosar, blinkar och ser på musen (närbild 39b) |
| Knapra | musen med blastbiten, mullvaden med spetsbiten. En tugga borta **på varje "knapra"** hos båda, båda blundar på **"mums"** |
| Hej då | molnet guppar, solen blinkar, den mellersta moroten studsar, mullvaden sjunker ner på sin hög och luckan stängs, kritan svajar. En kort bild var, glimt på ordet |

**Inget går genom något:** luckan faller i fri luft och landar på tomt gräs. Moroten är smalare än sitt hål och rör sig rakt upp. Mullvaden rör sig bara i lådans mellanrum och i sitt hål. Påsen och morötterna ligger i handens spets, tassen framför. Musen landar på ovansidan. Dropparna slutar på ovansidan. Täta bilder (6/s) runt 02, 08, 10–13, 18, 20, 28, 30, 32–33, 35–40 och 47.

## Stillbilderna, grind 6a

Scenen är `scener/boken/boken.js`, samma uppslag och vyer som storyboarden (`storyboard/uppslaget.js`). `scener/stills.sh ut.jpg kolumner tid…` gör ark, `scener/tider.mjs` ger en tid per rad.

- **Greppet löst:** musen står precis bakom hålet (z 0,006), sjunker ihop och når blasten med båda tassarna framför magen. Blasten är förlängd i kod (1,9/1,75/1,6 ×, kroppen orörd) och morotskropparna är 0,05/0,07/0,1. I greppet ritas moroten i riggen mellan magen och tassarna, klippt vid hålets kant; det under jorden är kortet i lådan.
- **Ändrat mot manus:** hålet görs av ett skutt (musen landar där hålet ska vara och skuttar åt sidan), för tassen når inte ner till jorden medan den andra håller påsen. Den stora moroten ligger tvärs i famnen, så att blasten inte täcker ögonen. Den lilla moroten läggs till vänster om mullvaden.
- **Ändrat mot animatiken:** solen 0,12 åt vänster, vyerna `moln`, `molnmus`, `himmel`, `fron` och `hal` är lite snävare eller flyttade, så att bokens kant och halva musen inte syns. Rad 47 är `SLUTET.langd` (3,05 s), filmen 4:07.
- **Rättat efter täta bilder (6/s):** musens kort stack upp genom pärmen när boken stängdes, den lilla moroten hoppade från tassen till kanten (39), påsen kapades av kortets kant (12), kritan väntade ovanpå solen (15).
- **Kvar till 6b:** rörelsens puts, ljudnivåerna, påsen ställs ner i klippet mellan 12 och 13, läggningen av de två första morötterna sker i klipp, lockens jord glider inte (byter på klappen).

## Förhandsvisningen, grind 6b

**Version 4 (Sanna 2026-11-30):** fröet vaknar långsamt och får en pålrot med sidorötter, solen går upp långsamt i en egen vy och musen vaknar i närbild (kisar, blinkar, gäspar, sträcker på sig), klistermärkena 1, 2, 3 räknar hålen, moroten dras upp utan jord ovanpå, kameran åker nära mullvaden, **mullvaden har inga ögon** (*"a mullvad is blind"*).

**Version 3 (Sanna 2026-11-30, nio punkter):** Malin förklarar odlingslådan (02b), spaden klipps inte vid grävandet, hålen ligger längre in i jorden, kameran glider i stället för att klippa till sådden (10), fröna ligger rakt under hålen med en glidning närmare (20, 21), `ohoh-2` när moroten sitter fast (33), mullvadens ögon är större och mörka, *"Vad kul det var!"* före hej då (40b).

**Version 2 (Sanna 2026-11-30):** *"ska boxen se ut … som en odlingslåda"*, *"ska musen gräva med en spade"*, *"A, med spade och kanna"*, *"we might not need vattenkanna för vi hade ju regn"*, *"jag gillar molnet"*, *"rig mullvad better"*, *"share morot with mullvad"*.

- **Odlingslådan** av trä ersätter jordlandet, i bild och i repliken (03). **Spaden:** nya raderna g0–g4, musen gräver tre hål och sår sedan. Ingen vattenkanna; molnet och regnet är orörda.
- **Vid odlingslådans hörn** (Sanna 2026-11-30: *"less stones, maybe one big stone and some flowers"*, *"make it look intentional"*, *"white flower cluster"*): två grupper, vita blommor i klunga till vänster, en stor sten med vita blommor till höger, låga grästuvor (`FOTEN` i `uppslaget.js`, `vagen-saker/blomma-vit.png`). Luckans plats är fri.
- **Mullvaden** är omriggad: armarna sitter i axlarna och går framför kroppen, huvudet och nosen rör sig, munnen och ögonen har uttryck. Den gräver, vinkar, knuffar, håller och tuggar.
- **Den delade moroten:** 38b (*"Knäck! Två bitar."*), 39 (*"En bit till dig."*) och närbilden 39b. Den lilla moroten ligger kvar i lådan.
- `scener/boken` med `render-delat.mjs --snabb` (960 px, 15 b/s), bokens musik på, −14,9 LUFS. Vyerna `land`, `molnmus`, `mull` och `bit` justerade (bokens kant, öron). 102–114,8 och 200–227 s omrenderade; `boken.mp4` är från före dem. `qa-film.sh` utan anmärkning. På feedbacksidan (068).

**Från version 1, gäller fortfarande:**
- **Läggs i bild:** påsen i slutet av 12, lilla moroten i början av 30, den mellersta i början av 32. Jorden i hålen öppnas och täcks mjukt. Jordpuff i 34. Solen blinkar i 42.
- **Ljud:** musens läten 3 dB under Malin (LUFS per fil), tysta handlingsljud lyfta, fåglarna bara på dagen. Skuttens ljud ligger på skutten.
- **Granskat:** `qa-film.sh` utan anmärkning (boil mäts bara i 30 fps), täta bilder 6/s på 10–13, 18, 22b–24, 28–40, 42–44. Vyerna `mull`, `mullnara` och `himmel` justerade (öron kapade, bokens hörn syntes).
- **Kvar till slutrenderingen:** prenumerera-kort (`satt-ihop.sh`), undertexter, YouTube, favoritraden, commit och push före molnet.

## Lösningar från förlagorna

| Svårt | Kopiera från |
|---|---|
| Uppslaget, solen, himlen, musens vink, gång och skutt | 065 `uppslaget.js` och `boken.js`, `uppslag.js` (`vink`, `gaRikt`) |
| Solens uttryck (blinkar, ser ner) | 065 `solAnsikte()` |
| Påsen i handen, tippa, skaka, tom | 043 (`fropase.md`, manusets rörelsetabell) |
| Regnet och droppen på nosen | 063 rad r1–r9 |
| Somna med det lilla hoppet | `musen-mille/premium/uttryck.html` (`sovbild(ts)`) |
| En sak i famnen, bett ur en sak | 062:s glass, 066:s mugg |
| Bakre och främre halva runt ett djur | 063:s lövhög |
| Ansats, paus, vem som tittar vart | `kritans-bok.md`, *Visa, vänta, säg* |

## Gissa, lära, lugnt

- **Gissa, tre gånger, 3 s:** påsen (04), molnet (15) och vem som gräver (34, ljudet och jorden som rör sig innan man ser). Svaret kommer efter pausen. Inget är gömt i uppslaget utom det som ligger under jorden, och det är poängen med luckan.
- **Peka:** *"Vilken är störst?"* (25) med 4 s paus. Alla tre blasterna syns, den stora skimrar svagt efter 2,5 s.
- **Lära:** frö, rot, blast, morot, i den ordningen och på sina ord. Frön behöver vatten (14, 17). Under och ovanför. Liten, mellan, stor. Natt och morgon. Dra och knuffa. Att dela.
- **Lugnt:** en sak i taget, kameran glider, regnet glest, `[softly]` runt regnet, fröna och natten. Bara ett utrop, *"Oj!"* när den stora moroten kommer.

## BOKEN

Rad, start och längd i sekunder, ur `storyboard/rader.mjs` (uppmätt röst).

| # | Tid | s | Bild | Malin | Ljud |
|---|---|---|---|---|---|
| 01 | 0:00.0 | 2.4 | Den stängda gröna boken med moroten på pärmen, kameran driver mot den | Titta! En bok. | glimt, bokens musik |
| 02 | 0:02.4 | 3.3 | Pärmen upp, korten och odlingslådan reser sig, kameran glider in | Det är vår i boken. | prassel-tyg, pop |
| 02b | 0:05.8 | 5.7 | Kameran stannar på odlingslådan. Glimt på kanten på "odlingslåda" | Det här är en odlingslåda. I jorden kan man odla. | glimt |
| 03 | 0:11.4 | 5.9 | Kameran glider in mot den tomma, bruna jorden. Paus | Odlingslådan är tom. Vad ska växa här? | fågelkvitter lågt |
| 04 | 0:17.3 | 9.2 | Kritan ritar påsen i fyra drag. Gissning 1, 3 s, kritan svajar | Hm … vad blir det nu? | krita-ritar |
| 05 | 0:26.5 | 5.0 | Påsen fylls i inifrån, kortet står upp. Moroten på etiketten glimtar på "morot" | En morot! En påse med morotsfrön. | glitter, pop, glimt |
| 06 | 0:31.5 | 5.5 | Två öron sticker upp bakom lådan, paus, huvudet, sats och skutt upp. Musen vinkar | Hej, musen! Hej, hej! | pop, hopp, mus-hej |
| 07 | 0:37.0 | 4.2 | Musen tittar på påsen. Svar: nick och två små skutt | Ska du odla morötter? | mus-fortjust |
| 08 | 0:41.2 | 5.3 | Musen skuttar till påsen, sträcker fram armen, påsen i handen | Varsågod, musen. Här är fröna. | tass |
| 09 | 0:46.5 | 2.9 | Nick mot kritan, glatt pip | Tack, kritan! | mus-hej |
| g0 | 0:49.4 | 6.5 | Musen ställer ner påsen. Spaden står i jorden. Svar: nick | Titta, en spade! Ska du gräva? | glimt, mus-pratar |
| g1 | 0:55.9 | 5.9 | Musen skuttar till spaden, tar den och gräver två tag. Hålet på "hål" | Gräv, gräv … ett hål! | spaden i jorden |
| g2 | 1:01.7 | 4.9 | Samma igen | Gräv, gräv … två hål! | spaden i jorden |
| g3 | 1:06.6 | 6.0 | Samma igen. Musen sticker ner spaden i jorden till höger | Gräv, gräv … tre hål! | spaden i jorden, mus-fortjust |
| g4 | 1:12.7 | 3.4 | Musen skuttar tillbaka till påsen och tar den | – | tass, fröpåsen prasslar, pop ×3 |
| 10 | 1:16.1 | 4.9 | Musen skuttar till hål 1 med påsen, kameran följer med. Musen tippar påsen, fröet landar på "plopp" | Ett frö … plopp! | fro-prassel, plopp |
| 11 | 1:21.0 | 4.3 | Musen skuttar till hål 2. Samma igen | Ett frö … plopp! | plopp |
| 12 | 1:25.3 | 6.4 | Inget kommer ur påsen. Musen tittar i den, skakar. Fröet ploppar ut på "plopp" | Ett frö … plopp! | fro-prassel, plopp, kort fniss |
| 13 | 1:31.7 | 4.3 | Påsen ställs ner. Två klappar på orden, hålen täcks | Klapp, klapp. Nu ligger fröna i jorden. | klapp, sand |
| 14 | 1:36.0 | 6.2 | Musen hukar, tittar ner, väntar, skakar på huvudet. Reaktion: öronen sjunker | Inget växer än. Fröna är törstiga. | mus-nyfiken |
| 15 | 1:42.2 | 7.9 | Kritan kommer och ritar på himlen. Gissning 2, 3 s. (Påsen ställs undan till vänster medan bara himlen syns) | Titta. Kritan ritar igen. | krita-ritar |
| 16 | 1:50.1 | 3.2 | Molnet fylls i. Musen pekar upp med en arm | Ett moln! | glitter, mus förvånad |
| 17 | 1:53.3 | 6.8 | Molnet glider fram, regnet faller på ovansidan, fläckarna växer | Plipp, plipp. Regnet vattnar fröna. | regn-droppar lågt |
| 18 | 2:00.2 | 6.2 | En stor droppe faller, musen följer den med blicken, den landar på nosen. Paus 1 s, Malin, fniss | Nu blev nosen blöt! | droppe, kort fniss |
| 19 | 2:06.4 | 4.3 | Regnet slutar. Musen lutar sig fram över kanten och tittar ner. Svar: nick | Ska vi titta under jorden? | mus-nyfiken |
| 20 | 2:10.7 | 5.3 | Luckan gungar till och faller ner. Tre frön ligger och sover. Reaktion: musen tittar | Där ligger fröna och sover. | prassel-tyg mjukt |
| 21 | 2:16.0 | 9.0 | En vattendroppe når mittfröet, det rör på sig och vaknar långsamt. Roten växer ner på "rot" och får fyra små sidorötter | Ett frö vaknar. En liten rot växer. | droppe, glimt, tindra |
| 22 | 2:25.0 | 7.6 | Luckan stängs. Solen glider ner, himlen blir kvällsblå. Musen gäspar, hukar, det lilla hoppet till sovbilden | Solen går ner. God natt, musen. | syrsor svagt, gäspning |
| 22b | 2:32.7 | 3.2 | Musen sover och andas, tre z. Ingen replik | – | snark-pip mycket svagt |
| 23 | 2:35.9 | 11.1 | Solen stiger långsamt bakom kullen, ljuset blir varmt. Kameran till musen: den rör på sig, sätter sig upp, kisar, blinkar, gäspar och sträcker på sig | Solen går upp. God morgon, musen! | fågelkvitter, gäspning, mus-fortjust |
| 24 | 2:46.9 | 6.5 | Tre gröna spetsar upp ur hålen, växer till tre storlekar på "blast" | Titta, det växer! Grön blast. | pop ×3, mus-fortjust |
| 25 | 2:53.4 | 5.5 | Barnet tittar, 4 s. Den stora skimrar svagt efter 2,5 s | Vilken är störst? | tyst, glimt svagt |
| 26 | 2:58.9 | 4.9 | Den stora skimrar. En studs var på liten, mellan, stor | Ja, den! Liten, mellan, stor. | glimt, pop ×3 |
| 27 | 3:03.8 | 4.1 | Musen tittar på den lilla. Svar: nick | Ska du dra upp en morot? | mus-pratar |
| 28 | 3:07.9 | 4.3 | Musen griper den lilla blasten, gungar två gånger, upp på "upp" | Dra, dra … upp! | plupp |
| 29 | 3:12.2 | 5.0 | Närbild på den lilla moroten, musen ser på den och fnissar | En liten, liten morot. | kort fniss |
| 30 | 3:17.2 | 4.9 | Den lilla läggs undan. Samma grepp, den mellersta upp på "upp" | Dra, dra … upp! | tass, plupp |
| 31 | 3:22.0 | 3.7 | Musen håller upp den, stolt | En större morot! | mus-fortjust |
| 32 | 3:25.7 | 5.4 | Den sista: tre drag, musen lutar sig mer och mer, inget händer | Dra, dra … | – |
| 33 | 3:31.1 | 6.5 | Tassarna glider, musen dimper ner på rumpan. Paus 1 s, sedan Malin | Hoppsan! Moroten sitter fast. | duns mjukt, mus oj |
| 34 | 3:37.7 | 6.8 | Jordklumparna rör sig, en liten jordpuff, luckan skakar till. Musen tittar dit. Gissning 3, 3 s | Vem är det som gräver? | grav, mus-nyfiken |
| 35 | 3:44.4 | 7.7 | Luckan faller. Mullvaden står på en liten hög under moroten och vickar på nosen. Kameran åker nära. Musen ser den | En mullvad! Hej, mullvaden! | prassel-tyg, mullvaden nosar, mus-hej |
| 36 | 3:52.1 | 5.2 | På "drar" gungar musen, på "knuffar" sträcker mullvaden upp tassarna mot spetsen | Musen drar. Mullvaden knuffar. | – |
| 37 | 3:57.3 | 5.5 | Ansats, moroten stiger två steg och kommer på "upp" | Dra, dra … upp! | plupp större |
| 38 | 4:02.7 | 6.7 | Musen sitter med den stora i famnen. Paus 1,2 s före repliken | Oj! En stor, stor morot! | landa-mjuk, mus-fortjust |
| 38b | 4:09.5 | 4.4 | Moroten knäcks i två bitar på "knäck" | Knäck! Två bitar. | knäck, mus-fortjust |
| 39 | 4:13.9 | 4.5 | Mullvaden kliver upp på sin hög. Musen räcker fram spetsbiten på "till dig", mullvaden tar den med båda tassarna och nosar | Tack, mullvaden! En bit till dig. | mullvaden nosar |
| 39b | 4:18.4 | 2.4 | Mullvaden nosar på sin bit och vänder nosen mot musen | – | mullvaden nosar, mus-pratar |
| 40 | 4:20.8 | 5.7 | Båda knaprar på var sin bit, en tugga per "knapra", blundar på "mums" | Knapra, knapra … mums! | knaper ×2, mums |
| 40b | 4:26.5 | 3.6 | Musen sänker moroten i famnen och ser på mullvaden. Båda glada | Vad kul det var! | mus-fortjust |
| 41 | 4:30.1 | 3.8 | Musen tittar på oss | Det är dags att säga hej då. | mus-suck |
| 42 | 4:33.9 | 4.3 | Molnet guppar, kameran glider, solen blinkar | Hej då, molnet! Hej då, solen! | glimt |
| 43 | 4:38.2 | 4.8 | Den mellersta moroten studsar. Mullvaden vinkar med en tass, sjunker ner, luckan stängs | Hej då, moroten! Hej då, mullvaden! | mullvadens fnys, prassel-tyg |
| 44 | 4:43.0 | 4.2 | Kritan glider in och svajar, musen nickar | Hej då, kritan. Tack för hjälpen. | – |
| 45 | 4:47.2 | 3.1 | Musen vinkar (armen bakom kroppen) | Hej då, musen! | mus-hejda |
| 46 | 4:50.3 | 4.0 | Musen vinkar klart | Hej då! Vi ses snart! | mus-hejda |
| 47 | 4:54.2 | 3.0 | Kameran ut, musen först, lådan fälls ihop, pärmen slås igen | – | prassel-tyg, landa-mjuk |

**Vyer:** kameran glider inom odlingslådan (halvbild, nära, "under jorden" = lägre och rakt framifrån med både blast och öppning) och klipper bara till himlen och tillbaka. Lucköppningen visas i **samma** vy båda gångerna, så att barnet känner igen den.

**Short:** rad 27–38 (*"Ska du dra upp en morot?"* till den stora moroten), ca 60 s.

## Längd

**Version 4: 4:57** (57 rader, 53 repliker). **Version 3: 4:48** (57 rader, 53 repliker). **Version 2: 4:37** (55 rader, 51 repliker). **Version 1, uppmätt 2026-11-30:** Malins 46 filer är **92,2 s**, 23 s kortare än uppskattat. **Animatiken (grind 5): 4:08.** Uppskattningen utan ansatser gav 3:40; `rader.mjs` lägger på ansats före varje rörelse och ett reaktionsslag efter (tiderna där gäller, inte tabellen ovan). Farten på rösten ändras aldrig.

Tagning 1 (`produktion/ljud-original/roster/068/malin-tagning-1.mp3`, 811 krediter) är delad i 46 filer. 32, 39 och 44 är ur omtagningen `malin-tagning-2-32-39-44.mp3` (54 krediter; en tredje tagning, 54 krediter, används inte): 32 slutade tvärt, 39 och 44 var otydliga. Topp −3 dBFS. Version 2: `malin-tagning-4-spaden.mp3` (135 krediter) och `malin-tagning-5-delar.mp3` (35) ger 03, 10–12, 39 och 47–51; de gamla 03, 10–12 och 39 finns kvar i tagning 1 och 2. `ROST` i `rader.mjs` gäller.

`ROST`: 01 1,54 · 02 1,84 · 03 2,42 · 04 1,75 · 05 2,99 · 06 1,55 · 07 1,47 · 08 2,01 · 09 1,07 · 10 2,02 · 11 2,02 · 12 2,03 · 13 2,44 · 14 2,58 · 15 2,08 · 16 1,04 · 17 2,62 · 18 2,03 · 19 1,48 · 20 1,55 · 21 2,82 · 22 2,22 · 23 2,28 · 24 2,88 · 25 1,11 · 26 3,27 · 27 1,47 · 28 1,70 · 29 2,39 · 30 1,67 · 31 1,51 · 32 1,79 · 33 2,53 · 34 1,19 · 35 2,27 · 36 2,38 · 37 1,45 · 38 2,93 · 39 2,57 · 40 2,13 · 41 1,39 · 42 2,25 · 43 2,63 · 44 2,17 · 45 1,01 · 46 1,65 s

*Uppskattningen före inspelningen:*

Uppskattad ur raderna: röstlängden är räknad med en formel anpassad på 065:s 48 uppmätta filer (samma röst), rörelserna och pauserna står i tabellen, `GLES` 0,8 s på 44 rader. 065 hade 1,0 s, 066 0,55 s plus egna reaktionsslag.

| Del | s |
|---|---|
| Malins 46 repliker (uppskattat, inte uppmätt) | 115 |
| Rörelse före repliken, ritande, natten, öppning och stängning | 58 |
| Svar, gisspauser (3 × 3 s och 4 s), reaktioner | 34 |
| `GLES` 0,8 × 44 | 35 |
| **Boken** | **ca 243 s = 4:03** |

Med `GLES` 0,6 blir det 3:54, med 1,0 4:12. Prenumerera-kort och outro tillkommer. **Osäkert:** tidigare böcker blev längre än planen när ansatserna lades in (065 3:15 → 4:38). Här är ansatserna redan inräknade, men räkna med 4:00–4:20 tills rösten är uppmätt.

## Malins repliker att klistra in (ElevenLabs)

Malin – Professional Swedish Narration, **Eleven v4**, stability 0,5, similarity 0,75. Ett block, en tagning, naturligt tempo (pauserna läggs i klippet, rösten saktas aldrig ner). Filerna hamnar i `assets/ljud/roster/musen-och-moroten-i-boken/`.

```
[warmly] Titta! En bok.
[happy] Det är vår i boken.
[curious] Odlingslådan är tom. Vad ska växa här?
[curious] Hm … vad blir det nu?
[happy] En morot! En påse med morotsfrön.
[happy] Hej, musen! Hej, hej!
[curious] Ska du odla morötter?
[warmly] Varsågod, musen. Här är fröna.
[happy] Tack, kritan!
[playfully] Ett frö … plopp!
[playfully] Ett frö … plopp!
[playfully] Ett frö … plopp!
[warmly] Klapp, klapp. Nu ligger fröna i jorden.
[curious] Inget växer än. Fröna är törstiga.
[curious] Titta. Kritan ritar igen.
[happy] Ett moln!
[softly] Plipp, plipp. Regnet vattnar fröna.
[giggles] Nu blev nosen blöt!
[curious] Ska vi titta under jorden?
[softly] Där ligger fröna och sover.
[warmly] Ett frö vaknar. En liten rot växer.
[softly] Solen går ner. God natt, musen.
[happy] Solen går upp. God morgon, musen!
[happy] Titta, det växer! Grön blast.
[curious] Vilken är störst?
[warmly] Ja, den! Liten, mellan, stor.
[cheerfully] Ska du dra upp en morot?
[playfully] Dra, dra … upp!
[chuckles] En liten, liten morot.
[playfully] Dra, dra … upp!
[happy] En större morot!
[playfully] Dra, dra …
[chuckles] Hoppsan! Moroten sitter fast.
[curious] Vem är det som gräver?
[happy] En mullvad! Hej, mullvaden!
[warmly] Musen drar. Mullvaden knuffar.
[playfully] Dra, dra … upp!
[surprised] Oj! En stor, stor morot!
[warmly] Tack, mullvaden! En bit till dig.
[playfully] Knapra, knapra … mums!
[warmly] Det är dags att säga hej då.
[warmly] Hej då, molnet! Hej då, solen!
[warmly] Hej då, moroten! Hej då, mullvaden!
[softly] Hej då, kritan. Tack för hjälpen.
[warmly] Hej då, musen!
[happy] Hej då! Vi ses snart!
[happy] Titta, en spade! Ska du gräva?
[playfully] Gräv, gräv … ett hål!
[playfully] Gräv, gräv … två hål!
[happy] Gräv, gräv … tre hål!
[surprised] Knäck! Två bitar.
```

De fem sista hör till rad g0–g3 och 38b (nya nummer 47–51, egen tagning). *"Ett frö … plopp!"* och *"Dra, dra … upp!"* läses tre gånger var. *"Dra, dra …"* ensam (32) ska hänga i luften: ingen uppgång på slutet, så att den inte låter klar.

Ord som mäts per tagning med whisper: *frö*, *plopp* (10–12), *hål* (g1–g3), *knäck* (38b), *klapp* (13), *vaknar* och *rot* (21), *liten, mellan, stor* (26), *upp* (28, 30, 37), *drar* och *knuffar* (36), *knapra* och *mums* (40), varje namn i hej då.

## Ljuden (grind 4, befintliga först)

| Ljud | Finns? |
|---|---|
| Musens familj `mus-hej`, `-fortjust`, `-fniss-kort`, `-suck`, `-nyfiken`, `-pratar`, `-hejda` | ja |
| `krita-ritar`, `glitter`, `tindra`, `glimt`, `pop`, `prassel-tyg`, `landa-mjuk`, `tass` | ja |
| Fröna: `fro-prassel` (skakar), `plopp` (landar) | ja |
| Klappa jord, jordklumpar: `klapp` mjukt, `sand` | ja, prova |
| Regn: `regn-droppar` lågt, en `droppar` på nosen | ja |
| Natten: `syrsor` svagt, `snark-pip` mycket svagt | ja, prova |
| Mullvaden gräver: `grav-1` (en leksaksspade i sand), annars Openverse | ja, prova |
| Mullvadens läte (nyfiket snus, glatt) | **saknas troligen.** Prova `fnys-sot`, annars Openverse, sist två ElevenLabs-ljud (fråga om krediter) |
| Moroten upp, dunsen på rumpan: `plupp`, `duns` mjukt | ja |
| Knapra: `knaster` eller `nom` + `mums` | ja, prova |
| Mattan: `fagelkvitter` lågt, samma som 065, tystare under regnet och natten | ja |

## Regelkoll

- [x] 1 figur, 1 plats, inget platsbyte. 1 ny statist (max 2)
- [x] Inga djurnamn i repliker eller filnamn
- [x] Alla 53 repliker har en v4-tagg, ingen `[excited]`
- [x] Aldrig *"Vad kan det vara?"*, *"Vad säger man?"*, *"Ska vi säga tack?"*, inga utdragna ord, inga *"Kan du hoppa?"*
- [x] Två teckningar, första är en sak. *"Varsågod"* och *"Tack, kritan!"*
- [ ] 53 repliker (receptet 45–50)
- [x] Frågorna före, allt annat efter handlingen
- [x] Samma fras tre gånger, två gånger om (så och dra)
- [x] Inget läskigt: fröna är törstiga och sover, kvällen är blå och inte mörk, mullvaden är snäll och syns
- [x] Musen ligger när den sover, ingen speglas eller snurrar, raka korta armar
- [x] Ingen ny musik
- [ ] **Längden:** 4:57 med spaden och den delade moroten. Över receptets 3:15–4:00 och över `regler.md` (3–4 min)
- [ ] **`regler.md`, 3 nya saker:** fröpåsen, moroten (en ny bild av en befintlig sak) och spaden (kod, Sanna 2026-11-30). Mullvaden är statist. Odlingslådan och luckan är kulisser i kod, men de är det mesta arbetet
- [ ] **Siluetten** är moroten, men kritans första teckning är fröpåsen. Receptet säger att de ska vara samma sak. Påsen som siluett blir en klump, och moroten finns på påsen
- [ ] **Molnet får inget eget *"Varsågod"* eller *"Tack"*** (för att hålla nere längden). Tacket kommer i hej då: *"Tack för hjälpen."*
- [ ] **En droppe på nosen finns redan i 063** (och snö på nosen i 066). Repliken är ny, men skämtet är detsamma, och det är din önskan i beställningen
- [ ] **"Dra, dra …"** finns i 024, 039 och 051 (*"… på!"* när de klär på sig) och formen *"Vattna, vattna … upp!"* i 065
- [ ] **En natt räcker för att växa.** I verkligheten tar morötter månader. Det är bokens tid, men sagt utan att Malin låtsas något annat
- [ ] **Få samtal:** två frågor till musen (*"Ska du odla morötter?"*, *"Ska du dra upp en morot?"*) och en till barnet och musen (*"Ska vi titta under jorden?"*). Musen svarar med pip och nick, Malins nästa replik är reaktionen. Färre än i 065 och 066 med flit, för längdens skull
- [ ] **Avsteg som serien redan har:** ingen sång, boken som intro och slut, fler än 6 utsnitt
- [ ] **Ej provat:** luckan och lådan, musen som drar med korta armar och skutten på lådans ovansida. Musens blastgrepp och stora moroten i famnen kräver stillbilder

## Öppet (förslagen gäller sedan grind 1 tills Sanna säger annat)

1. ~~Luckan~~: **A** (låda, luckan faller ner mot oss), vald av Sanna 2026-11-30.
2. **Längden:** 4:57 i version 4. Först bort om den ska kortas: 14, 19 och 31 (ca 18 s).
3. ~~Vem får vilken morot~~: de delar den stora (Sanna 2026-11-30: *"share morot with mullvad"*).
4. **Molnets tack:** lägg till *"Tack för regnet, kritan!"* (ca 4 s) eller låt hej då räcka?

## Rad till `harriets-favoriter.md` (läggs in när manuset är godkänt, filen är inte rörd)

`| **51. Musen och moroten i boken** → 068 (✅ grind 1 godkänd 2026-11-30), se `avsnitt/068-musen-och-moroten-i-boken/manus.md`. Kritans bok på våren, andra boken: kritan ritar en påse morotsfrön och ett moln, "Gräv, gräv … ett hål!" med spaden i odlingslådan, "Ett frö … plopp!", en lucka i jorden visar fröna som sover och vaknar, liten, mellan och stor morot, "Dra, dra … upp!", och en mullvad som knuffar den sista och får halva. |`

Numret (51) kollas mot listan då: 067 planeras samtidigt. Lägg också till 068 på raden 🐭 Mus.
