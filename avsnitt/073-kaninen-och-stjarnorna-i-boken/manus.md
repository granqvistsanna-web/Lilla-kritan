# Avsnitt 073 – Kaninen och stjärnorna i boken (plan)

Den fjärde vinterboken i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)), och den första på kvällen. Ingen sång. Malin pratar med kaninen, och kaninen svarar med pip, öronen och små skutt. Samma kanin som 064, 066 och 072: vinterböckerna har alltid kaninen (Sanna 2026-12-04).

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ **godkänd av Sanna 2026-12-04** (*"Ja, båda"*, efter kaninen, ankungen och tredje teckningen). Sanna bad om *"2 new winter episodes"* och godkände idén med ugglan (*"Ja, båda"*), sedan: *"nej använd alltid kaninen för vinter"*. Omskrivet med kaninen. Ugglan är borta helt, också hoo-gissningen | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ godkänd av Sanna 2026-12-04: månen tagning 4, stjärnan och täcket fanns | [`bildlista.md`](bildlista.md) |
| 3 · Röst | ✅ godkänd av Sanna 2026-12-04 (*"yes approved"*). Malins tagning 1 gjord 2026-12-04 (Eleven **v4**, en tagning, 90,6 s), delad i 39 filer med `dela-tagning.py`, toppnormaliserad −3 dBFS, kontrollerad med whisper. Original, inspelningsskript och odelade i `produktion/ljud-original/roster/073/`. | `assets/ljud/roster/kaninen-och-stjarnorna-i-boken/` |
| 4 · Ljud | ✅ godkänd av Sanna 2026-12-04 (*"Ja, stjärnfall 2"*). Ett nytt ljud, `stjarnfall` 1–3 (CC0, Openverse 2026-12-04), resten finns (064:s kaninljud, `maansken`, `tindra`, `glimt`, `knarr-sno`). Matta `skog-lugn-1-sus` | [`ljud-effekter.md`](ljud-effekter.md), [`ljud/provlyssna-073.m4a`](ljud/provlyssna-073.m4a) |
| 5 · Animatik | ✅ godkänd av Sanna 2026-12-04 ("Ja, grind 6"). 41 bilder i three.js-boken, 3:10 (räknat ur röstlängderna, `GLES` 1,1, gisspauser 3 s). Sanna 2026-12-04 *"sleeping position looks odd … custom flow image with bunny + duvet"*: kaninen under täcket är en Flow-bild (tagning 1 av 4, ögonen i kod när den är vaken), liggande i snön samma Flow-bild utan täcket (`kanin-ligger.png`, samma läge före och efter täcket) | [`storyboard/`](storyboard/storyboard.md), `storyboard/animatik.mp4`, feedbacksidan #073 |
| 6 · Förhandsvisning | pågår (Sanna 2026-12-04 "Ja, grind 6"). Sanna 2026-12-04 *"match bunny laying down before and after cover, same position"*: liggande utan täcket är nu samma Flow-bild med täcket borttaget (tagning 3) ; djuren och månen fick ögon, fler små stjärnor, kritans vanliga linjefärg. Snabb förhandsvisning `film/forhandsvisning-073.mp4` (197 s) uppe på feedbacksidan 2026-12-04. Feedback 2026-12-05: stjärnfallet är nu den tredje stjärnan med svans och utan gnistor, månen reagerar (ny rad 18b, 2,4 s), kaninen tippar över med klipp i landningen; nya bitarna inklistrade i förhandsvisningen (fix 1). Sedan (Sanna 2026-12-05 *"use flow, create lines"*, *"Tagning 4"*): Malins tagning 2 (fem repliker, v4) och fågelboet (Flow, tagning 4) är inlagda: rad 28b–28e, ny rad 31. Kritans fyra teckningar är ett avsteg från receptets tre. **Fix 4 (Sanna 2026-12-05):** månen utan kraterringen, rad 12 bara *"Kritan ritar något. Vad blir det?"* (ordet klippt ur tagningen), ett ljus flyger från kaninens öron upp och blir stjärnan i det stora hoppet, mindre glitter, spåren lyser upp steg för steg och kameran följer dem till gömstället, längre gisspaus (3,6 s) där fågeln och ekorren kikar fram som ledtråd, fågeln kikar sakta fram bakom stenen. Ekorren är nu den riggade ekorren från sidan (`karaktarer/ekorren/premium`, ABC E, Sanna 2026-12-05 *"rig the existing premium squirrel"*): svansen svajar och viftar, tassar och fötter i hoppen, blinkar, huvudet kikar fram först bakom stammen, och huvudet i hålet är dess eget. **Putsning (2026-12-05):** kaninen göms i rad 22–25 (spåren, stenen, trädet), så att hennes tass inte längre sticker in i bildkanten; `film/forhandsvisning-073-polish.mp4`. **Fix 5 (Sanna 2026-12-05):** vinkningen i rad 08 är den stora (115° ± 18°) och jätteglads eget armlyft tas bort under den, så armen står högt bakom kroppen med tassen synlig (förut 140–170°, gömd bakom huvudet); ny rad 15b *"Kaninen, om du hoppar, kanske det kommer en stjärna till?"*; hoppens kamera (`hopp`) längre bak, så stjärnorna har luft över sig och kaninens fötter syns; ny rad 17b räknar stjärnorna igen med klistermärkena 1-2-3; `film/forhandsvisning-073-fix5.mp4`. **Fix 6 (2026-12-06, förbättringsomgång):** *Bild:* inga pärmkanter eller bord i `hopp`, `uppslag`, `statister`, `trad` och `bo` (vyerna räknade om, hoppen har kvar luften över stjärnorna och fötterna i bild); hela månen och kaninen med fötterna i rad 10, 11 och 13, hela månen bredvid stjärnan i rad 12 och 34, kaninens hela huvud i rad 21, kaninen under täcket hel i rad 30, rad 33 glider ut till hela uppslaget; spåren skarpa (dukarna ritas 3× tätare, avtryckens kant skarp, alla vallar först så att fågelns tår syns), `spar-kanin-nara` lite längre bort eftersom snön inte tål närmare; ekorren sitter i hålet: huvudet klippt till öppningen, hålets mörker över öronen, läppen framför, ögat och nosen syns; täcket ritas på fri snö till vänster om kaninen med vikkanten och fyra kviltlinjer (`tacket-kontur.json`, detaljer). *Tajming:* rad 29 landar, huttrar och säger brr 0,4 s efter, 0,8 s paus, sedan Malin (`BRR29`); rad 13 Malins *"En stjärna!"* 1,4 s in, fyllningen klar före; rad 15b–18 ansats i halvbild, kameran glider ut med hoppet och in igen efter stjärna 2 och jublet; öronspetsarna syns bakom stubben från rad 02 och vickar när månskenet sveper i rad 06 (rad 07:s vickning och gisspausen kvar). *Utseende* (gamla bakom `?prov=gammal`): mättad kvällshimmel ljusare mot horisonten, varmt sken runt månen, månen 1,3× större och aldrig avklippt i en stillastående vy (bara när kameran glider förbi), månljusa kullkanter, en ljuspöl på snön, blåare kullar och snö, blå kontaktskuggor; kritkornen i snön och det glesa glittret (Fix 4) är kvar som förut. Snödrivorna vid bildkanten valdes bort: förgrunden bär de tre spåren som gissningen bygger på, och drivor där skulle ligga på spåren eller dölja dem. *Pärmen:* färgbilden av månen (`fargbild: true`), inte den gula siluetten, som i miniatyrstorlek bara blir en gul skiva (provet bakom `?parm=guld`). *Kritans linje mot himlen:* samma linjefärg, men månen och stjärnan får ett ljust krämvitt underlag under linjen (nytt val `under` i `verktyg/kritan-ritar.js` och `bred` i popupbokens `teckning`, utan ändring för andra avsnitt); kontrasten mot himlen gick från ca 2,0:1 (linjen) till 5,5:1 (underlaget), mätt i `--krita`-arket. *Armprov* bakom `?prov=armar` (inte standard): viloposen med armarna 30° nedåt, stillbilder sida vid sida; **Sanna väljer.** Kön: alla renderingar gick genom `verktyg/rendera-plats.sh`. *Efter granskningen (2026-12-06):* rad 15 (och 03, 35, samma himmelsvy): kameran högre, så att kaninens örontoppar är helt under bilden och månen och stjärnan har kvar luften över; den sovande och den vakna ekorren i hålet: tassarna ligger på hålets kant under hakan, och huvudets vita klistermärkeskant tas bort i hålet (bara neutral vit nära kanten, nosen och ögats glans är kvar); rad 28: stillbilden i full kvalitet är lika skarp som fågelns och ekorrens spårnärbilder (snökornen och avtryckens kanter), mjukheten var förhandsvisningens 960 px, så vyn är oförändrad. Bara bitarna 7,4–12 s, 69,4–73,4 s och 172,4 s–slutet renderades om och lades in i scenfilmen. `film/forhandsvisning-073-fix6.mp4` | `scener/boken/`, feedbacksidan #073 |

## Kort

| | |
|---|---|
| **Titel** | Kaninen och stjärnorna i boken (avsnitt 73) |
| **Pärm och siluett** | **mörkblå** kvällspärm (förslag `#2E4A86`, ljusare än natt), siluetten är **månen** |
| **Figurer (1)** | **Kaninen** ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md), ✅ referensark klart, rörs inte), v2-riggen som i 064 och 066, med pannbandet från 064 |
| **Statister (2)** | en liten **röd fågel** (064:s `fagel.js`) och **ekorren** (063). Platta, ett ljud och en rörelse var. Båda finns |
| **Plats (1)** | vinteruppslaget från 064 på kvällen: mörkblå himmel i kod, snö på kullarna och marken, det kala trädet till höger, en sten till vänster och **stubben** (`assets/rekvisita/stubbe`) i mitten. Inget platsbyte |
| **Kritans tre teckningar** | 1) **månen** (rund, två små kratrar som detaljstreck) · 2) **en stjärna** (`assets/rekvisita/stjarna-gul`, fem uddar) · 3) **täcket** (`assets/rekvisita/tacket`), när snön är för kall att sova i. Alla tre löser ett problem (Sanna 2026-12-04: *"incl some kritan ritar to solve problems too"*) |
| **Nya saker (1)** | månen, Flow i grind 2. Allt annat finns (stjärnan, täcket) |
| **I kod** | kvällshimlen (mörkblå, mjuk, aldrig svart), månskenet som får snön att glittra, stjärnorna som tänds och blinkar, stjärnfallet, de tre spåren i snön (fågelns små pilar, ekorrens hopp-par, kaninens två långa och två små), andedräkten, skimret, bokens öppning och stängning |
| **Musik** | ingen ny. Bokens E i intro och slut, `skog-lugn-1` mycket lågt (ca 0,2) |
| **Kärna** | Boken öppnas och det är kväll i boken, men det är mörkt: månen saknas. Kritan ritar månen, och snön glittrar. Två långa öron sticker upp bakom stubben: kaninen. Himlen är tom, så kritan ritar en stjärna, och kaninen hoppar fram två till: *"Hopp, hopp … blink!"* Tredje gången faller en stjärna över himlen. I månskenet syns spår i snön, och barnet gissar vems: fågelns, ekorrens och sist kaninens egna. Kaninen lägger sig att sova, men snön är kall: brr. Kritan ritar ett täcke, och kaninen kryper in under det. Hej då, och boken stängs |
| **Barnet** | gissar sex gånger (månen, vems öronen är, stjärnan, två spår, täcket), lär sig att månen och stjärnorna lyser på kvällen, att djur lämnar spår, räknar stjärnorna och ser kaninens spår: två långa och två små |
| **Favoriter** | 🐰 kanin · 🌙 måne · ⭐ stjärnor · ❄️ snö |

**Så skiljer den sig från 064, 066 och 072:** kväll i stället för dag, ingen snölek, ingen is. Fåglarna i 064 sitter i trädet och säger färger, här lämnar en fågel spår. Ingen hjälpsak för kyla.

## Uppslaget – korten

| Kort | Bild | Finns? |
|---|---|---|
| Kvällshimlen | `himmel.png` färgad mörkblå i kod, ljusare mot horisonten. Inga moln, ingen sol | finns + kod |
| Månen (teckning 1, pärmens siluett) | högt upp till vänster, ritas av kritan på himlen | **ny** |
| Stjärnorna | `stjarna-gul` × 3 (den första ritas av kritan, två tänds), plus stjärnfallet i kod | finns + kod |
| Kullarna med snö | 064:s kod, månljus i kod | finns |
| Det kala trädet med snö, höger | `kaltTrad({ sno: 1 })` ur 064. Ekorren kikar fram bakom stammen | finns |
| Stenen, vänster | `sten.png` med snökudde i kod. Fågeln sitter bakom den | finns |
| **Stubben**, mitt | `assets/rekvisita/stubbe` med snö på kanterna. Kaninens kort fälls upp **bakom** stubben | finns |
| **Spåren** i snön | tre spår i kod, synliga från rad 21: små pilar till stenen, hopp-par till trädet, kaninens (två långa bak, två små fram) till stubben | kod |
| Kaninen | v2-riggen, sist upp | finns |
| Fågeln och ekorren | 064:s `fagel.js` (röd), 063:s ekorre | finns |

## Så rör det sig

Lugnast av vinterböckerna: kvällsljud, få rörelser, mjukt blinkande.

| Rörelse | Hur |
|---|---|
| Månen ritas | kritan ritar konturen och två kratrar, fyllningen inifrån. När den är klar **tänds månskenet**: snön glittrar från vänster till höger på 1,5 s, **före** Malins replik |
| Öronen bakom stubben | kaninens kort står lågt bakom stubben, bara öronspetsarna syns och vickar en gång. Efter gisspausen skuttar kaninen fram bredvid stubben |
| Hopp för stjärnorna | **Ansats:** kaninen tittar upp mot platsen där stjärnan kommer, hukar, gungar en gång. Sedan ett lugnt hopp, och i hoppets topp tänds stjärnan **på "blink"**. Landar mjukt, öronen svänger efter |
| Stjärna tänds | liten glimt, stjärnan poppar fram ur glimten och blinkar sedan lugnt (skala ± 4 %, en gång per 2 s) |
| Stjärnfallet | en stjärna lossnar, glider snett ner över himlen i 1,5 s med en svans av gnistor och försvinner bakom kullen. Synligt hela vägen. Kaninen följer den med blicken, stora ögon, **paus 1 s utan ord** |
| Fågeln | kikar fram bakom stenen, två små skutt, piper |
| Ekorren | kikar fram bakom stammen, svansen viftar en gång |
| Kaninens spår | kaninen tittar ner på spåren, sedan på sina fötter, lyfter ena foten. De långa och de små spåren glimtar var för sig |
| Somnar | rad 29: gäspar och lägger sig på sidan i snön bredvid stubben, hackar till två gånger (brr), öronen ihop. Kritan ritar täcket på snön bredvid, och täcket glider över kaninen (bild i kod, ligger **på** kroppen, aldrig in i den). Huvudet och öronen syns ovanför. Liggande resten av avsnittet: vinkar liggande i rad 37 och blundar när boken stängs (sova liggande) |

**Prov S1 (stillbild):** kaninen bakom och bredvid stubben, och mörkblå himmel med månsken. Kolla att kvällen är **mysig, inte läskig**: inga svarta ytor, varm gul måne, snön ljus.

## Uppslagen

| # | Bild (en rörelse) | Malin säger | Kaninen svarar, ljud |
|---|---|---|---|
| 01 | Helbild, skrivbordet: den stängda mörkblå boken med månen i siluett | Titta! En bok. | matta lågt, `glimt`, musik E |
| 02 | Pärmen slås upp, korten fälls upp i halvmörker, kameran glider in. Två öronspetsar reser sig bakom stubben med stubbens kort (Fix 6, förväntan) | Oj! Det är kväll i boken. | `prassel-tyg`, `pop` mjukt |
| 03 | Kameran glider över den mörka himlen, ingenting där | Men det är så mörkt. Var är månen? | – |
| 04 | Kritan kommer in och ritar en rund kontur högt uppe på himlen. Repliken 0,5 s in | Titta, kritan ritar något runt. | `krita-ritar` |
| 05 | Två små kratrar. Kritan svajar. **Gisspaus 3 s** | Vad blir det nu? | `krita-ritar` |
| 06 | Månen fylls i, månskenet tänds, snön glittrar **först**. Öronspetsarna bakom stubben vickar en gång när månskenet sveper över stubben (Fix 6) | Månen! Nu lyser snön. | `glitter` |
| 07 | Halvbild mot stubben: två öronspetsar sticker upp bakom den och vickar. **Gisspaus 3 s** | Titta, två långa öron. Vems öron är det? | – |
| 08 | Kaninen skuttar fram bredvid stubben och vinkar | En kanin! Hej, kaninen! Hej, hej! | `kanin-hej-4` |
| 09 ✱ | Halvbild: kaninen gäspar lite **först**. *Pausen:* nick, ett litet pip | Är du vaken så sent, kaninen? | `kanin-ny-ja-1` |
| 10 | Kaninen tittar upp mot månen, hela månen och hela kaninen med fötterna i bild (Fix 6) | På kvällen lyser månen. Och stjärnorna. | – |
| 11 | Kaninen letar med blicken över himlen **först**, sedan på oss (Fix 6: hela månen och kaninen i bild) | Men titta, himlen är tom. Var är stjärnorna? | `kanin-ny-fragande-1` |
| 12 | Kritan ritar fem uddar till höger om månen, hela månen i bild bredvid (Fix 6). **Gisspaus 3 s** | Kritan ritar något. Vad blir det? *(Fix 4)* | `krita-ritar` |
| 13 | Stjärnan fylls i och blinkar. Kaninen stora glada ögon. Malin 1,4 s in, 1 s efter fyllningen (Fix 6, regel 7) | En stjärna! Varsågod, kaninen. | `glitter`, `pop`, `kanin-ny-fortjust-1` |
| 14 | Närbild, kaninen nickar | Tack, kritan! | `kanin-tack-1` |
| 15 | Helbild på himlen, stjärnan blinkar. Klistermärket 1. Kaninens öron helt under bilden (Fix 6) | En stjärna. | `glimt` |
| 15b | Halvbild, kaninen tittar upp mot stjärnan, sedan på oss. *Pausen:* nick, ett litet pip (Fix 5, Sanna 2026-12-05 *"lägg till kanske"*). Fix 6: samma halvbild som ansatsen i rad 16, ansiktet syns | Kaninen, om du hoppar, kanske det kommer en stjärna till? *(tagning 3)* | `kanin-ny-ja-1` |
| 16 | Ansats i halvbild, kameran glider ut med hoppet (Fix 6), litet hopp, stort hopp med armarna upp: ett ljus flyger från öronen upp och blir en ny stjärna **på "blink"** (Fix 4). Klistermärket 2 | Hopp, hopp … blink! Två stjärnor. | `knarr-sno-1`, `glimt` |
| 17 | Samma, en tredje stjärna **på "blink"**. Klistermärket 3. Kameran glider in till jublet (Fix 6) | Hopp, hopp … blink! Tre stjärnor! | `knarr-sno-2`, `glimt`, `kanin-ny-jippi-1` |
| 17b | Månen och de tre stjärnorna. Vi räknar: klistermärkena 1, 2, 3 poppar fram igen, ett på varje tal, och stjärnan glimtar (Fix 5, *"räkna igen för repetition"*) | Vi räknar! En, två, tre. Tre stjärnor! *(tagning 3)* | `glimt` × 3 |
| 18 | Ansats i halvbild, ut med hoppet (Fix 6). Kaninen hoppar en gång till: **den tredje stjärnan** lossnar och glider snett ner över himlen bakom kullen, med en lång ljus svans, inga gnistor. Månen gör stora ögon. Kaninen följer den med blicken. **Paus 1 s** | Oj! En stjärna som faller! | `stjarnfall-2` svagt |
| 18b | Närbild på månen: stora ögon och rund mun, sedan ett stort leende och en liten gungning (Sanna 2026-12-05 *"add reaction from moon"*) | – | `glimt` svagt |
| 18c | Närbild: kaninen blundar med tassarna mot magen och önskar sig något (mmm), öppnar ögonen jätteglad, en glimt (Fix 8, Sanna 2026-12-06) | Då får du önska dig något, kaninen. | `kanin-ny-mmm-1`, `glimt` |
| 19 | Närbild, kaninen blinkar förtjust, öronen vippar | Vad fint! | `kanin-ny-fortjust-2` |
| 20 | Kameran glider ner till snön, månskenet över den | Titta, i snön. | – |
| 21 | Halvbild: de tre spåren syns tydligt i månljuset, alla på en gång. Kaninens hela huvud i bild, hon tittar ner på spåren (Fix 6) | Spår! Någon har gått här. | `glimt` |
| 22 | Närbild på de små pilarna, de lyser upp steg för steg; kameran följer dem till stenen. **Gisspaus 3,6 s**, fågelns huvud kikar fram och gömmer sig (Fix 4) | Små, små spår. Vems spår är det? | – |
| 23 | Den röda fågeln kikar sakta fram bakom stenen, piper, två skutt (Fix 4) | En fågel! Fågeln har gått här. | `fagel-pip-1` |
| 24 | Närbild på hopp-paren, de lyser upp steg för steg; kameran följer dem till trädet. **Gisspaus 3,6 s**, ekorrens huvud kikar fram och gömmer sig (Fix 4) | Hopp, hopp, hopp. Vems spår är det? | – |
| 25 | Huvudet kikar fram bakom stammen, svansen viftar, sedan två skutt ut (Fix 4) | En ekorre! Hej, ekorren! | `kanin-ny-hej-2` |
| 26 | Närbild på de sista spåren, de går rakt till stubben. Kaninen tittar ner, ser förvånad ut | Och de här spåren går till stubben. | `kanin-ny-fragande-2` |
| 27 | Kaninen tittar på sina fötter och lyfter ena foten. **Paus 1 s**, sedan Malin | Ha ha! Det är kaninens egna spår! | `kanin-ny-fniss-1` |
| 28 | Närbild på spåren, skarpa (Fix 6): de två långa glimtar, sedan de två små | Två långa och två små. | `glimt` × 2 |
| 28b | Halvbild: kaninen gäspar länge **först** (1,65 s, sträcker sig; Fix 2). *Pausen:* nick, ett litet pip | Ska du lägga dig och sova nu, kaninen? *(tagning 2)* | `gaspning-2`, `kanin-ny-ja-1` |
| 28c | Trädet. Kritan ritar ett litet bo av kvistar uppe på den högra grenen (Fix 2 *"fågelbo should be up in tree"* (kritans teckning 4, [`fagelbo`](../../rekvisita/fagelbo.md), ingen gisspaus) | Fågeln ska också sova. Kritan ritar ett litet bo av kvistar. | `krita-ritar` |
| 28d | Boet fylls i. Fågeln flyger in från vänster, landar i boet, sätter sig och blundar på *"God natt"* | Ett fågelbo! God natt, fågeln. | `glitter`, `vingflax-1`, `hopp-mjuk`, `fagel-pip-1` |
| 28e | Trädet: ekorren skuttar mot stammen och upp i hålet (i kod), kryper in. Huvudet sitter i hålet, klippt till öppningen, med ögat och nosen synliga (Fix 6). Huvudet tittar ut över hålets kant och blundar på *"God natt"* (Fix 2). Hålet syns hela avsnittet | Och ekorren sover i ett hål i trädet. God natt, ekorren. | `hopp-mjuk` × 3 |
| 29 | Halvbild: kaninen skuttar tillbaka till stubben, gäspar, hukar och tippar över på sidan. **Klipp** till liggande i landningen (Sanna 2026-12-05 *"improve transition to laying down"*). **Först** huttrar den: brr 0,4 s efter landningen, paus 0,8 s, **sedan** Malin (Fix 6, visa, vänta, säg) | Oj, snön är kall att sova i. | `knarr-sno-1`, `knarr-sno-2` i landningen, `kanin-ny-brr-1` |
| 29b | Kritan ritar täckets kontur, vikkanten och tre kviltlinjer på fri snö framför stubben (Fix 6, regel 4 och 8). **Gisspaus 3 s** | Kritan ritar något mjukt. Vad blir det? | `krita-ritar` |
| 29c | Täcket fylls i och glider över kaninen. Kaninen myser, öronen sjunker | Ett täcke! Varsågod, kaninen. | `glitter`, `prassel-tyg`, `kanin-ny-mmm-1` |
| 29d | Närbild, kaninen nickar under täcket | Tack, kritan! *(rad 14:s tagning)* | `kanin-tack-1` |
| 30 | Helbild: månen, de två stjärnorna och de små, fågeln och ekorren, kaninen under täcket hel i bild (Fix 6), allt blinkar lugnt | Åh, vilken mysig vinterkväll! | – |
| 31 ✱ | Halvbild: kaninen under täcket myser. *Pausen:* mmm och nick | Är det skönt under täcket, kaninen? *(tagning 2, ersätter "Ska du sova nu?")* | `kanin-ny-mmm-1` |
| 32 | Samma | Ja, vad skönt! | – |
| 33 | Kameran glider ut till hela uppslaget: månen, stjärnorna, kaninen under täcket och trädet (Fix 6) | Då säger vi hej då. | – |
| 34 | Månen och de två stjärnorna hela i bild (Fix 6), glimt | Hej då, månen! | `glimt` |
| 35 | Stjärnorna, var sin glimt | Hej då, stjärnorna! | `glimt` × 3 |
| 36 | Trädet: fågeln sover i boet, ekorren sover i hålet, var sin liten vickning. Ingen pärmkant, inget bord (Fix 6) | Hej då, fågeln! Hej då, ekorren! | `fagel-pip-2` |
| 37 | Halvbild, kaninen vinkar liggande under täcket, sedan blundar den | Och hej då, kaninen! Vi ses! | `kanin-hejda-2` |
| 38 | Kameran glider ut, korten fälls ner, kaninen först, pärmen slås igen (`SLUTET`, 3,05 s) | – | `prassel-tyg`, `landa-mjuk`, musik E |

## Gissa, lära, lugnt

- **Gissa:** sex gisspauser på 3 s: månen (*"något runt"*), vems öronen är, stjärnan (*"något spetsigt"*), fågelns spår, ekorrens spår och täcket (*"något mjukt"*). Kaninens egna spår är skämtet, ingen gissning.
- **Lära, en gång var:** månen och stjärnorna lyser på kvällen (10) · djur lämnar spår i snön (21) · räkna till tre (stjärnorna 15–17) · rund och spetsig (04, 12) · långa och små (28).
- **Lugnt:** `GLES` 1,1 s. Inga skutt utom kaninens hopp och fågelns. Andra halvan är tystast: mattan sänks från rad 30, och kaninen somnar.
- **Visa, vänta, säg:** snön glittrar före *"Nu lyser snön"*, gäspningen före frågan, ansats före varje hopp, stjärnfallet syns helt före *"Oj!"*, kaninen tittar på foten före *"egna spår"*.

## Malins repliker att klistra in (ElevenLabs)

Malin – Professional Swedish Narration, **Eleven v4** (`eleven_v4`, språk sv), stability 0,5, similarity 0,75. Ett block, en tagning. 39 repliker (29d återanvänder rad 14). Hej då-raderna (30–37) följer receptet från 2026-12-02.

```
[warmly] Titta! En bok.
[happy] Oj! Det är kväll i boken.
[curious] Men det är så mörkt. Var är månen?
[warmly] Titta, kritan ritar något runt.
[curious] Vad blir det nu?
[happy] Månen! Nu lyser snön.
[curious] Titta, två långa öron. Vems öron är det?
[happy] En kanin! Hej, kaninen! Hej, hej!
[curious] Är du vaken så sent, kaninen?
[warmly] På kvällen lyser månen. Och stjärnorna.
[curious] Men titta, himlen är tom. Var är stjärnorna?
[curious] Kritan ritar något. Vad blir det?
[happy] En stjärna! Varsågod, kaninen.
[happy] Tack, kritan!
[warmly] En stjärna.
[playfully] Hopp, hopp … blink! Två stjärnor.
[playfully] Hopp, hopp … blink! Tre stjärnor!
[surprised] Oj! En stjärna som faller!
[warmly] Då får du önska dig något, kaninen.
[warmly] Vad fint!
[curious] Titta, i snön.
[happy] Spår! Någon har gått här.
[curious] Små, små spår. Vems spår är det?
[happy] En fågel! Fågeln har gått här.
[curious] Hopp, hopp, hopp. Vems spår är det?
[happy] En ekorre! Hej, ekorren!
[curious] Och de här spåren går till stubben.
[chuckles] Ha ha! Det är kaninens egna spår!
[warmly] Två långa och två små.
[surprised] Oj, snön är kall att sova i.
[curious] Kritan ritar något mjukt. Vad blir det?
[happy] Ett täcke! Varsågod, kaninen.
[warmly] Åh, vilken mysig vinterkväll!
[curious] Vad sa du, kaninen? Ska du sova nu?
[cheerfully] Ja, vad skönt!
[warmly] Då säger vi hej då.
[warmly] Hej då, månen!
[warmly] Hej då, stjärnorna!
[warmly] Hej då, fågeln! Hej då, ekorren!
[happy] Och hej då, kaninen! Vi ses!
```

**Tagning 2 (2026-12-05, Eleven v4, en tagning, 16,4 s, `produktion/ljud-original/roster/073/malin-tagning-2.mp3`):**

```
[curious] Ska du lägga dig och sova nu, kaninen?
[warmly] Fågeln ska också sova. Kritan ritar ett litet bo av kvistar.
[happy] Ett fågelbo! God natt, fågeln.
[warmly] Och ekorren sover i ett hål i trädet. God natt, ekorren.
[curious] Är det skönt under täcket, kaninen?
```

**Tagning 3 (2026-12-05, Eleven v4, en tagning, `produktion/ljud-original/roster/073/malin-tagning-3.mp3`, Fix 5):**

```
[curious] Kaninen, om du hoppar, kanske det kommer en stjärna till?
[happy] Vi räknar! En, två, tre. Tre stjärnor!
```

**Lyssna extra på:** *"spetsigt"*, *"stubben"* och *"blink"*. Ord att mäta: *"blink"* (16, 17) och *"långa"*, *"små"* (28).

## Längd, uppskattad

39 repliker (ca 85 s röst) + luft 1,1 s × 39 + rörelser och reaktionsslag (ca 55 s) + sex gisspauser (18 s) + stängningen ≈ **3:30–3:55**, före prenumerera-kortet och outrot. Den kortaste av vinterböckerna, med flest gissningar.

## Regelkoll

- [x] En riggad figur (låst, bara riggens poser), två statister som redan finns, en plats
- [x] En ny sak (månen), stjärnan och täcket finns
- [x] Tre kritteckningar, alla saker som löser ett problem, aldrig figuren. Månen är både det som saknas och siluetten, som receptet vill
- [x] Inga djurnamn i repliker eller filnamn
- [x] Alla 39 repliker har v4-tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*, *"Vad säger man?"*, *"Ska vi säga tack?"*. *"Varsågod"* och *"Tack, kritan!"* direkt
- [x] Inget gömt: spåren syns hela tiden från rad 21, öronen syns ovanför stubben, statisterna kikar fram efter gissningen
- [x] Fras tre gånger: *"Hopp, hopp … blink!"* (två gånger med stjärna, tredje med stjärnfallet), räknat till tre
- [x] Hej då i receptets ordning (2026-12-02), kaninen sover liggande på slutet
- [x] Raka armar i ett stycke, ingen spegling, ingen snurr
- [x] Inget läskigt: kvällen är mörkblå och varm, månen gul, ingen skugga eller svart yta
- [ ] **Avsteg: problemet** är inte kaninens. Det är kvällens (månen och stjärnorna saknas). Kaninen hjälper till att tända stjärnorna
- [ ] **Kvällsbok:** första boken som inte är på dagen. Pärmen blir den enda mörka i raden

## Rad till `harriets-favoriter.md` (inlagd 2026-12-04)

`| **Kaninen och stjärnorna i boken** → 073 (plan, grind 1) | Kritans bok, vinterkvällen: kritan ritar månen och en stjärna, öronen bakom stubben, "Hopp, hopp … blink!", ett stjärnfall, tre spår i snön: fågelns, ekorrens och kaninens egna, täcket i snön. | Kanel | Vinteruppslaget på kvällen | – |`

## Öppet (förslag i parentes)

1. **Kaninens eget problem?** Ett alternativ: kaninen vill se stjärnorna men det är molnigt. (Behåll som det är: lugnare, och stjärnorna blir kaninens lek.)
2. **Hej då-frågan:** *"Ska du sova nu?"* (Ja: kaninen ligger redan under täcket, kvällsboken slutar med att den somnar.)
3. **Stjärnfallet:** kan bytas mot att alla stjärnor tänds på en gång. (Stjärnfallet: en överraskning med paus.)
