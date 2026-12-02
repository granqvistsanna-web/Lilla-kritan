# Avsnitt 040 – Leoparden går och lägger sig (plan)

**Status:** ✅ grind 1 (manus) godkänd 2026-11-18 ("Ja, vidare till saker"). ✅ grind 2 (saker): pyjamasskjortan nr 4 och adventsstjärnan nr 3 valda 2026-11-18, urklippta (`rekvisita/pyjamasskjorta.md`, `rekvisita/adventsstjarna.md`). Skjortan i delar på riggen och rörelsetestet klara 2026-11-18 (se [Skjortan på riggen](#skjortan-på-riggen)), ✅ godkänt 2026-11-18. **Utökat 2026-11-18** (Sanna: fler reaktioner och mer berättande, *"En tand är inte blank"* var oviktig): tvätta tassarna, ärmarna, stjärnorna på skjortan, *"Mmm … gott!"*, snön, kramen med nallen och Malins små reaktioner. Den matta tanden är borta; tredje gången borstar barnet med. 50 repliker. **Sannas egen putsning 2026-11-18** (48 repliker, blocket nedan gäller): *"adventsstjärna"*, *"rent"* i stället för *"blank"*, borstningen avbryts (*"Är du redan klar? … där nere"*), *"Tycker du om stjärnor?"*, leoparden blåser ut ljusen, *"Tack, kritan!"* utan *"Ska vi säga tack?"*, god natt till lampan, nallen och snön, ingen blinklek. Uppslagstabellen stäms av mot blocket i animatiken (grind 5). **Julljusen är riktiga ljus** (Sanna 2026-11-18): en ljusstake med tre levande ljus i kod på nattduksbordet, som leoparden blåser ut på *"Fff …"* (lågorna lutar och slocknar en i taget, en liten rök-puff). ✅ grind 3 (rösten): tagningen delad i 48 filer 2026-11-18 (`assets/ljud/roster/leoparden-gar-och-lagger-sig/`, längder i `rost-langder.txt`), ✅ godkänd 2026-11-18 ("Alla är bra"). ✅ grind 4 (ljuden): leopardens känslor valda 2026-11-18, se [Leopardens röst](#leopardens-röst).  Grind 5 (animatiken): `storyboard/` byggd 2026-11-18, 48 bilder, 3:46 med introt (`storyboard/animatik.mp4`, `storyboard/index.html`), ✅ godkänd 2026-11-18 ("Yes, gate 5 ok"). Granskat av Kimi 2026-11-18: fem förslag infördes (julljusen i uppslag 21, frågan först när ansiktet är dolt, närbilden på *"borstar"*, kortare replik 17, längre blinklek). Julbilderbok i serien *Djuren hittar på!* enligt [`format/bilderbok.md`](../../format/bilderbok.md) och skillen `bilderbok`. Förlagor: [026 Zebran går och lägger sig](../026-zebran-gar-och-lagger-sig/manus.md) (sovrummet, "Gäsp … god natt!") och [039 Kaninen ska åka pulka](../039-kaninen-aker-pulka/manus.md) (plagg som glider på riggen, två platser). Sanna valde problemet 2026-11-18: **kritan ritar en adventsstjärna i fönstret.** Inget är byggt än, mappen har bara det här manuset. **Julkalendern:** lucka 3, feedback-id J03 (flyttad från 21 av kalendersessionen, commit 57cf67a1), hel video bakom luckan i `produktion/youtube/shorts/jul/21-leoparden-gar-och-lagger-sig/`. Filmen har inget eget intro, kalenderramen är introt (som 039). Sovrummet är **rosa sovrummet v2** (runt fönster med vit ram, Sanna 2026-11-18) i stället för julsovrummet. Julbäddningen ritas i kod: rött täcke med vita och rosa snöflingor och hjärtan över hela madrassen, vikt kant i rosa och rött, rosarutig kudde med röd snodd och ett hjärta. Sovbilden (uppslag 42) är en egen bild: leoparden nerbäddad i sängen med täcket, kudden och nallen, Flow tagning 2 (Sanna 2026-11-18), `assets/karaktarer/leoparden-lova/premium/cut-tunn/lova-sover-sangen-jul.png` (original i `premium/original/`).


**Feedback J03 (2026-11-19, runda 3):** handtvätten: leoparden glider fram till kranen, tassarna möts under strålen, skum, sköljning, kranen stängs (kranljudet kortare och lägre), högre utsnitt; eget vattenglas (mjölkglaset tomt, vatten i kod) i stället för tandborstmuggen; tandkräm: tuben flyger in, korken hoppar av, en rand kläms ut längs borsten; tänderna vita (större gap, nästan vita redan före) och tätare närbild på borstningen; borsten utan kvist och rosett (`saker/tandborste-jul-utan-kvist.png`); 006:s kritsvep i rosa till sovrummet; kudden mindre och platt; snön ur `produktion/rum/sno.js`; snöret ritas efter stjärnans kontur och är tvinnat rött och vitt med guldnål; mer glöd från stjärnan på natten; *"God natt, lampan"* borta ur replik 44; insomningen ca 5 s längre (öppna ögon i sängen, blinkar sakta, somnar).

**Feedback J03 (2026-11-26):** 0:51 *"polish the sink tap"*: urklippets kran var knölig i närbilden (2,2×). 040 använder en egen kopia av handfatet utan kran (`saker/handfatet-utan-kran.png`; det delade urklippet i `assets/rekvisita/handfatet/` är orört för 023, 025 och 055) och kranen ritas i kod på samma plats (`kranSvg` i `scener/kvall/index.html`): jämnt rör, rund båge, pipen med strålen där den var, två korallröda vred, vit kant och svagt kritkorn.

**Feedback J03 (2026-11-26, andra omgången):** 1:54 *"abrupt jump in leopard position, make all movement seamless"*: uttryck, lutning, vridning och armar byttes på en bildruta vid radbyten och på några ställen inne i raderna (rad 17→18: "nyfiken" lutade huvudet 5°; rad 18 när munnen öppnas). Nu glider leoparden de första 0,4 s av varje rad från förra radens sista pose (`lova`/`FORE` i `scener/kvall/index.html`, bara i samma rum), och övergångarna inne i raderna 1, 2, 3, 13, 14, 16, 18, 21, 24 och 25 är mjuka. I rad 26 står leoparden kvar på golvet (stod bakom sängen mellan två bilder där den står på golvet), rad 27 hoppar i samma storlek (0,5 → 0,58), och i rad 23 ställer tassen ner glaset i stället för att det försvinner. Mätt bild för bild: inga ryck kvar i bild. 2:07 *"drinking hand looks odd, wrong hand?"*: vänster tass i bild höll glaset på insidan. Nu tar den tag på glasets yttre sida och kanten når munnen.

**QA J03 (2026-11-27, Sanna "fix all"):** rapporten `produktion/youtube/shorts/jul/qa-2611/J03.md`. *Sova liggande:* leoparden hoppar upp mot kudden direkt efter *"Leoparden är så trött"* (rad 40), gäspar liggande med slutna ögon (rad 41, gäspningen ritad på sovbilden), öppnar ögonen mot stjärnan under *"God natt, leoparden"* och somnar (rad 42); rad 40–42 är 2,5 s kortare. *Tandkrämen* är redan på borsten när den lyfts ur muggen: ingen tub, ingen kork (rad 13, 2,6 s kortare, plopp och klistra borta). *Bildutsnitt:* närbilden (zoom 3,06, hela huvudet, ögonen ca 36 % ner) används för ansiktsbilderna och borstandet i badrummet, halvnära vid handfatet zoom 1,7 med öronen med, rad 26 halvnära med fötterna (zoom 1,51). Klippet mitt i *"där nere"* finns inte längre, närbilden är densamma före och efter. *Kritan* ritar via `verktyg/kritan-ritar.js` i ritintrot och i fönstret: konturen, en kort vila, fyra detaljstreck (de stora hålen i ringen) och i fönstret snöret; i fönstret ljus linje mot natthimlen. Ritintrot: frågan direkt när teckningen är klar (5,2 s), 4,5 s gisspaus. *Ljusen:* inga blåsstreck, lågorna fladdrar och slocknar med en liten rökslinga. *Natten:* mörkblå (multiply, svagast kring sängen) i stället för grålila, varmt sken från stjärnan och ett svagt efterglöd kring ljusstaken. Filmen ca 6 s kortare.

**Läget i julproduktionen:** bara 039 och J07 är igång just nu (två avsnitt åt gången). Det här manuset kan godkännas nu, men grind 2 och framåt börjar först när Sanna säger till.

**Enkel animation.** I badrummet kommer leoparden in på golvet och kliver sedan upp på pallen **bakom handfatet**, som björnen i 023 (Sanna 2026-11-18), och syns från magen och upp. Pyjamasskjortan glider från kroken ner över huvudet på ordet, som plaggen i 039. Julborsten sitter vid tassens spets, som tvålen i 020. I sovrummet hoppar leoparden upp och står **bakom sängen**, som zebran i 026. Till sist somnar den med riggens **Somnar C** och landar liggande på magen (`cut/lova-sover.png`). Den sover aldrig stående.

| | |
|---|---|
| **Titel** | Leoparden går och lägger sig (avsnitt 40). Julintrot *"Djuren hittar på!"* (`produktion/youtube/bilderbok-intro-jul/`), inget titelkort |
| **Figurer (1)** | **Leoparden Lova** (v2, riggad, `assets/karaktarer/leoparden-lova/premium/uttryck.html`). Riggen har redan tänder (`tander`, 8 st) och tandleendet `flinar`, sover med `sover`/`liggMage`/Somnar C |
| **Platser (2)** | **Badrummet** (`bakgrunder/badrummet.md`), julpyntat i kod. **Julsovrummet** (`produktion/rum/julsovrummet/`: rosa randig vägg, välvt fönster med snö och måne, lila gardiner, ljusslinga, nattduksbord med lampa, nallen med tomteluva). Byte med ett kritsvep. Se Avsteg |
| **Finns** | handfatet, tandborstmuggen, julborsten (`tandborste-jul`), julhandduken, tomtetavlan, julkulan, sängen, kudden, nallen v2 med tomteluva (i julsovrummet) |
| **Nya saker (grind 2)** | **pyjamasskjortan** (i delar som följer riggen, som 039:s overall) och **adventsstjärnan** (en pappersstjärna som hänger i fönstret; skenet i kod) |
| **Kritan ritar** | 0) i ritintrot: **adventsstjärnan** (Sanna 2026-11-18), 1) i sovrummet: **adventsstjärnan** igen, i fönstret (gåvan som löser problemet). Barnet känner igen den från introt |
| **I kod** | julpyntet i badrummet (tomtetavlan, `rekvisita/tavlan-tomte.md`, Sanna 2026-11-18: ingen grankvist), vattnet i muggen, tändernas matt/blank, skenet från lampan, ljusslingan och stjärnan, snön i fönstret, skimret, zzz |
| **Favoriter** | 🐆 leopard · ⭐ stjärna · 🧸 gosedjur (nallen) · ❄️ snö |
| **Kärna** | Det är kväll och snart jul. Leoparden gör sig i ordning: tvätta tassarna, pyjamasskjortan (tittut när den glider över huvudet), *"Borsta, borsta … blank!"* tre gånger, och tredje gången borstar barnet med. Lite vatten ur muggen. In i sovrummet och upp i sängen med nallen. Men när lampan ska släckas skakar leoparden på huvudet: den vill titta på julpyntet. Kritan ritar en adventsstjärna i fönstret, och den får lysa hela natten. "Varsågod!" – "Tack!" *"Gäsp … god natt!"* till lampan och ljusslingan, men stjärnan lyser kvar. Barnet blinkar med stjärnan, leoparden somnar. Hej då! |
| **Barnet övar på** | kvällsrutinen i ordning (tvätta, byta om, borsta, dricka, sova) · borsta med · räkna till tre · säga tack · blinka |
| **Leken** | tittut i pyjamasskjortan (uppslag 7–8), borsta med (uppslag 17–18), blinka som stjärnan (uppslag 39) |

Längd: ca 4:30–4:50 (Sanna 2026-11-18: längre, med fler reaktioner och mer berättande). Badrummet ca 2:30, sovrummet ca 2:10.

## Så rör det sig

| Rörelse | Hur |
|---|---|
| Kommer in | riggens gång, lugnt, med `tass` på stegen, in bakom handfatet från höger |
| Pyjamasskjortan | hänger på en krok bredvid julhandduken. På *"pyjamasen"* glider den i en båge till leoparden och ner över huvudet; ansiktet och öronen är dolda en stund (tittut), sedan glider den ner på plats och öronen ploppar upp. Ärmarna glider ner över armarna som i 039. Svansen syns nedanför |
| Gapar | munnen öppnas till tandmunnen med båda raderna synliga, närbild |
| Borsta | julborsten vid tassens spets (armen framför kroppen, `-fram`), borsten går fram och tillbaka tre små tag, sedan blir tänderna blanka på *"blank!"* (matt → blank, en liten glansprick, `glimt`) |
| Tvättar tassarna | tassarna framför kroppen (`-fram`) under kranen, en tunn vattenstråle och små stänk i kod, tassarna lyfts upp med en glimt |
| Borsta med | halvbild, leoparden vänd mot tittaren, borsten vid munnen går långsamt fram och tillbaka i takt under pausen, så barnet kan borsta med i luften |
| Stjärnorna på skjortan | tre av skjortans stjärnor glimmar en i taget (ett vitt sken i kod), inget rör sig |
| Kramar nallen | leoparden lutar sig 6° mot nallen och sluter ögonen, nallen lutar tillbaka lite |
| Dricker | muggen glider upp till munnen (tassen framför), två `klunk`, muggen glider tillbaka. En nöjd suck |
| Till sovrummet | leoparden går ut till höger, kritsvep, julsovrummet. Leoparden kommer in från vänster på golvet framför sängen |
| Upp i sängen | ett lugnt hopp (`hopp-mjuk`, `puff`) upp bakom madrassen. Nallen glider från golvet upp och sätter sig bredvid kudden |
| Skakar på huvudet | hela ägget lutar ±6° tre gånger, sedan riktningsposen mot ljusslingan, ögonen uppåt |
| Stjärnan ritas | kritan ritar konturen i fönstret (4 s), gisspaus 4 s, stjärnan fylls i (1,6 s) och tänds mjukt: ett varmt sken växer ut på 0,8 s |
| Gäspar | stor O-mun och ögonen kniper ihop på *"Gäsp"*. Lampan släcks på *"natt"* (sken bort på 0,4 s), ljusslingan släcks lampa för lampa på nästa *"natt"*. Rummet blir lite mörkare och varmt blått, aldrig svart. Stjärnan och snön syns tydligare |
| Stjärnan blinkar | skenet dämpas och växer två gånger (inte av och på), `tindra` |
| Leoparden blinkar | ögonen sluts och öppnas två gånger efter stjärnan |
| Vinkar | armen bakom kroppen, snett ut förbi kanten, långsamt och sömnigt |
| Somnar | Somnar C: sömnig, ett litet hopp, landar liggande på magen med huvudet på kudden, nallen bredvid. Täcket behövs inte (det är zebrans). Andas lugnt, zzz flyter upp, stjärnan lyser |

## INTRO

Julintrot *"Djuren hittar på!"* (ca 3,3 s), sedan papperet.

## KRITAN RITAR (~16 s) – papper

Kritan ritar **adventsstjärnan** (Sanna 2026-11-18): konturen i lugna drag (7 s), de åtta uddarna ett i taget och snöret sist, väntar, den riktiga stjärnan fylls i och tänds mjukt. Zoom in i teckningen, till badrummet, där leoparden går in. Leoparden ritas inte fram, som kaninen i 039.

## BADRUMMET

| # | Bild (en rörelse) | Malin säger | Leoparden svarar, ljud |
|---|---|---|---|
| 01 | Papperet: kritan ritar stjärnans kontur, den fylls i och lyser | Kritan ritar … *(paus)* Hm … vad blir det nu? *(paus)* Oj! En stjärna! | krita-ritar, `glimt` |
| 1 | Helbild, badrummet med julhandduken och tomtetavlan. Leoparden kommer in bakom handfatet och vinkar | Hej, leoparden! Hej, hej! *(spinn)* Leoparden säger hej! | `tass`, `spinn-gullig-1` (hej) |
| 2 | Halvbild, tomtetavlan på väggen glimmar | Det är kväll nu. Snart är det jul! Titta, julkulan glittrar. | `glimt`, `spinn-gullig-2` (förtjust) |
| 3 | Halvbild, leoparden nickar | Nu gör vi oss i ordning för natten. | nickar |
| 4 | Tassarna under kranen, vattnet rinner (i kod), små stänk | Först tvättar vi tassarna. Plask, plask! | `kran`, `plask` |
| 5 | Leoparden lyfter tassarna, en glimt på dem | Rena tassar! | `glimt`, `spinn-gullig-2` |
| 6 | **Närbild på pyjamasskjortan på kroken på *"pyjamasen"*** | Nu tar vi på pyjamasen. | `prassel-tyg` |
| 7 | Skjortan glider till leoparden och ner över huvudet. Frågan kommer först när ansiktet är helt dolt | Oj! Var är leoparden? *(paus 3 s)* | ett litet spinn under tyget |
| 8 | Leoparden hoppar ur skjortan: på väg upp sitter skjortan på, bålen snäpper på plats, öronen ploppar upp, landar mjukt | Tittut! | `spinn-fniss` |
| 9 | Halvbild, ärmarna glider ner över armarna, en i taget på orden | Ena armen … och andra armen! | `klad-sus` ×2 |
| 10 | Halvbild, leoparden i pyjamas, svansen vippar | Vilken fin pyjamas! | `spinn-gullig-4` (mysig suck) |
| 11 | **Närbild på bålen:** tre stjärnor på skjortan glimmar en i taget på *"En, två, tre!"* | Titta, stjärnor! En, två, tre! | `glimt` ×3 |
| 12 | Ansiktsbild, leoparden tittar ner på stjärnorna och fnissar | Leoparden tycker om stjärnor. | `spinn-fniss` |
| 13 | Julborsten glider från muggen till tassen. **Närbild på borsten på *"borstar"*** | Nu borstar vi tänderna. | `glimt` |
| 14 | Ansiktsbild, leoparden gapar | Leoparden gapar … | litet gap-ljud |
| 15 | Närbild på munnen, borsten uppe, tänderna uppe blir blanka på *"blank!"* | Borsta, borsta … blank! | `skrubb`, `glimt` |
| 16 | Samma, nere | Borsta, borsta … blank! | `skrubb`, `glimt` |
| 17 | Halvbild, leoparden vänd mot tittaren med borsten vid munnen, borstar långsamt i takt under pausen | Kan du borsta med leoparden? *(paus 4 s)* | `skrubb` lågt, i takt |
| 18 | Närbild på munnen, alla tänder blir blanka på *"blank!"*, en stor glimt | Ja! Borsta, borsta … blank! | `skrubb`, `tindra`, `spinn-gullig-2` |
| 19 | Ansiktsbild, tandleendet (`flinar`) | Vilka blanka tänder! | `spinn-fniss` |
| 20 | Muggen glider upp till munnen, två klunkar | Och sist lite vatten. | `klunk-1`, `klunk-2` |
| 21 | Halvbild, muggen tillbaka, leoparden sluter ögonen nöjt | Mmm … gott! | `spinn-gullig-4` |
| 22 | Halvbild, leoparden gäspar lite | Leoparden är trött nu. | `gaspning` |
| 23 | Leoparden går ut till höger | Nu går vi och lägger oss! | `tass` |

Kritsvep till julsovrummet.

## JULSOVRUMMET

| # | Bild (en rörelse) | Malin säger | Leoparden svarar, ljud |
|---|---|---|---|
| 24 | Helbild, julsovrummet i kvällsljus: lampan lyser, ljusslingan, snö i fönstret. Leoparden kommer in. **Närbild på nallen med tomteluvan på *"nallen"*** | Titta, nallen! Nallen har en tomteluva. | `spinn-gullig-2` |
| 25 | Halvbild, leoparden tittar mot fönstret, snön faller tätare en stund | Titta, det snöar ute. Så mycket snö! | `spinn-gullig-5` (nyfiken) |
| 26 | Leoparden hoppar upp i sängen, nallen glider upp bredvid kudden | Upp i sängen! | `hopp-mjuk`, `puff`, `nalle-hopp` |
| 27 | Halvbild, leoparden lutar sig mot nallen och sluter ögonen | Leoparden kramar nallen. Mysigt! | `spinn-gullig-4` |
| 28 | **Närbild på lampan på *"lampan"***, sedan halvbild | Nu släcker vi lampan. | – |
| 29 | Halvbild, leoparden skakar på huvudet | Oj då. Leoparden vill inte släcka julljusen. | `spinn-gullig-6` (trumpen) |
| 30 | Leoparden tittar upp mot ljusslingan, den glimmar | Julljusen är så fina. | `glimt` |
| 31 | Närbild, leoparden tittar ner, öronen faller | Hm … vad gör vi nu? | trumpet spinn |
| 32 | Kritan ritar en stjärna i fönstret: konturen (4 s), gisspaus 4 s, fylls i (1,6 s) | Titta! Kritan ritar något. *(gisspaus 4 s)* | krita-ritar |
| 33 | Stjärnan tänds mjukt. **Närbild på stjärnan på *"stjärna"*** | En stjärna! Den får lysa hela natten. | `glitter`, `pling` |
| 34 | Leoparden tittar på stjärnan, öronen reser sig (kawaii-ögon) | Leoparden blir så glad! Varsågod, leoparden. | `spinn-gullig-2` |
| 35 | Leoparden tittar på stjärnan | Ska vi säga tack? *(paus 2,5 s)* Tack! | `spinn-gullig-5`, sedan `spinn-gullig-2`, nickar |
| 36 | Leoparden gäspar på *"Gäsp"*, lampan släcks på *"natt"* | Först lampan. Gäsp … god natt! | `gaspning`, `lampa-klick` |
| 37 | **Närbild på ljusslingan på *"ljusen"***. Leoparden gäspar, slingan släcks lampa för lampa på *"natt"* | Och ljusen. Gäsp … god natt! | `gaspning`, små `glimt` |
| 38 | Halvbild, rummet är mörkblått, bara stjärnan lyser. Stjärnan blinkar två gånger | Men stjärnan lyser kvar. | `tindra` |
| 39 | Närbild på leoparden och stjärnan. Leoparden blinkar med stjärnan. Efter pausen blinkar stjärnan en gång till och leoparden hänger på | Kan du blinka som stjärnan? *(paus 4 s)* Blink, blink! Leoparden blinkar också. | `spinn-fniss` |
| 40 | Halvbild, leoparden gäspar och vinkar sömnigt (armen bakom kroppen) | Leoparden är så trött. Hej då, leoparden! Hej då, nallen! | `spinn-gullig-8c` (hej då) |
| 41 | Leoparden somnar (Somnar C): landar liggande med huvudet på kudden, i pyjamas, nallen bredvid, zzz | Hej då! Vi ses snart! | `snark-pip`, `godnatt-pling` |
| 42 | Kritirisen runt leoparden och stjärnan | – | – |

**Short:** uppslag 31–39 (stjärnan ritas, tack, god natt, blinka), ca 65 s.

## Skjortan på riggen

`klader.py` gör lagren i riggens 1024-ruta (`klader-lager/`), som 039:s overall: **bålen** (`skjorta-kropp.png`, urklippets egen framsida under halsen, samma stjärnor i samma storlek (skala 0,94), klippt med kroppens egen fyllning under halsringningen, `566 − 0,0011·(x − 512)²`, alltså under nosfläcken; ljusare mudd i halsen och nertill) och **ärmarna** (`skjorta-arm-l/r.png` och `-fram`, armens övre halva, ljus mudd vid armbågen, ingen kritkant vid roten). Bålen ligger efter `.mage` och före ansiktet; varje armbild blir en grupp med ärmen ovanpå, så motorn vrider och tonar dem ihop. [`provbild-klader.jpg`](provbild-klader.jpg) visar stående med armarna bakom och framför kroppen.

**Rörelsetestet** ([`rorelsetest/rorelsetest.mp4`](rorelsetest/rorelsetest.mp4), `--snabb`, 28 s): tittut, nicka, vinka, hoppa, gå, klappa, skaka på huvudet. Lärt:
- **Påtagningen** (Sanna 2026-11-18: snap, hopp, snabbare, gå igenom och förbättra): skjortan hänger på kroken och gungar lite. På *"pyjamasen"* lyfter den i en båge upp över leoparden, som sträcker upp armarna ("armarna upp!"). Den faller ner över leoparden, fortare och fortare, studsar lite när den landar och döljer leoparden; ser man bara öronen (uppslag 5). Medan barnet letar gungar den. På *"Tittut!"* hukar leoparden (0,1 s) och hoppar (0,4 s, ca 110 px). På väg upp byts urklippet mot lagren, så bytet syns inte; bålen snäpper ner på plats (0,2 s, litet överslag), armarna åker ner genom ärmarna, öronen ploppar upp förbi läget och tillbaka, och leoparden landar med en liten tryckning (0,35 s) (uppslag 6). Att låta bara bålen glida över huvudet såg ut som en skål, och att tona mellan urklippet och lagren såg genomskinligt ut.
- **Klappbilden** (bara tassen framför magen) får ingen ärm. Tassens rot tonar mot den blå bålen, så klappen syns lite avklippt; tandborstningen använder `-fram`-armen, som ser bra ut.
- **Sovbilden i pyjamas:** `lova-sover-pyjamas.png` (Flow, Nr 1 valt 2026-11-18, `cut` och `cut-tunn` i leopardens `premium/`), samma läge och storlek som den gamla sovbilden. Somnar C i rörelsetestet byter till den, så skjortan finns kvar när leoparden somnar.

## Malins repliker att klistra in (ElevenLabs)

Malin – Professional Swedish Narration, Eleven v3, stability 0,5, similarity 0,75. Filerna hamnar i `assets/ljud/roster/leoparden-gar-och-lagger-sig/`.

```
[warmly] Kritan ritar …
[curious] Hm … vad blir det nu?
[excited] Oj! En adventsstjärna!
[happy] Hej, leoparden! Hej, hej!
[happy] Leoparden säger hej!
[warmly] Det är kväll nu. Och snart är det jul!
[excited] Åh, vad kul det ska bli!
[cheerfully] Nu gör vi oss i ordning för att sova.
[cheerfully] Först tvättar vi tassarna. Plask, plask!
[happy] Rena tassar!
[warmly] Nu tar vi på pyjamasen.
[playfully] Oj! Var är leoparden?
[excited] Tittut! [giggles]
[cheerfully] Ena armen … och andra armen!
[happy] Vilken fin pyjamas!
[excited] Titta, stjärnor! En, två, tre!
[warmly] Tycker du om stjärnor?
[cheerfully] Nu borstar vi tänderna.
[softly] Leoparden gapar …
[playfully] Borsta, borsta … rent!
[playfully] Borsta, borsta …
[surprised] Är du redan klar?
[playfully] Nej, lite till. Du har inte borstat där nere.
[happy] Sådär, ja! Vad bra!
[laughs] Vilka rena tänder!
[warmly] Och sist lite vatten.
[happy sigh] Mmm … gott!
[softly] Är du trött nu?
[cheerfully] Då går vi och lägger oss!
[warmly] Titta, nallen! Nallen har en tomteluva. Vad fint!
[curious] Åh, det snöar ute. Så mycket snö!
[cheerfully] Upp i sängen!
[warmly] Leoparden kramar nallen. Mysigt!
[warmly] Nu släcker vi lampan.
[chuckles] Oj då. Leoparden vill inte släcka julljusen.
[warmly] Julljusen är så fina.
[curious] Hm … vad gör vi nu?
[excited] Titta! Kritan ritar något.
[happy] En stjärna! Den får lysa hela natten.
[happy] Leoparden blir så glad!
[warmly] Varsågod, leoparden.
[happy] Tack, kritan!
[playfully] Nu kan leoparden blåsa ut ljusen. Fff …
[warmly] God natt, lampan. God natt, nallen. God natt, snön.
[softly] Stjärnan lyser så fint.
[softly] Leoparden är så trött.
[happy] Hej då, leoparden! Hej då, nallen!
[warmly] Hej då! Vi ses snart! [giggles]
```

## Leopardens röst

Familjen finns: `spinn-gullig` 1–8 i receptets ordning (hej, förtjust, fniss, mysig suck, nyfiken, trumpen, pratar, hej då, med varianter `b`–`f`) och `spinn-fniss` 1–6. ✅ **Valt 2026-11-18** (`ljud/provlyssna-spinn.m4a`, "Nr 1 överallt"): hej `spinn-gullig-1c`, förtjust `spinn-gullig-2`, fniss `spinn-gullig-3`, mysig suck `spinn-gullig-4`, nyfiken `spinn-gullig-5`, trumpen `spinn-gullig-6`, hej då `spinn-gullig-8c`.

Övrigt finns: `tass`, `prassel-tyg`, `skrubb`, `glimt`, `tindra`, `klunk`, `gaspning`, `hopp-mjuk`, `puff`, `nalle-hopp`, `lampa-klick`, `pling`, `snark-pip`, `godnatt-pling`. Platsljud: julsovrummets egen loop (`julsovrummet-effekter.wav`). Badrummet: `hemmaljud` lågt. Gap-ljudet (uppslag 14) är `plopp-1`, den mjuka tecknade ploppen som redan finns, lågt (inget nytt hämtat). Ingen ny musik.

## Regelkoll

- [x] 1 figur, 2 nya saker (pyjamasskjortan, adventsstjärnan)
- [ ] **2 platser** (bilderboken har 1). Se Avsteg
- [x] Inga djurnamn: "leoparden", "nallen", "stjärnan"
- [x] Aldrig *"Vad kan det vara?"*, aldrig *"Vad säger man?"*, inget *"gapa stort"*
- [x] Fyra frågor till barnet med paus: var är leoparden (3 s), borsta med (4 s), tack (2,5 s), blinka (4 s)
- [x] *"Varsågod"* och *"Tack!"*
- [x] Samma fras tre gånger: *"Borsta, borsta … blank!"* (uppe, nere, och tredje gången borstar barnet med)
- [x] Bilden på orden: skjortan på *"pyjamasen"*, blank på *"blank!"*, lampan och slingan släcks på *"natt"*, närbilder på *"nallen"*, *"lampan"*, *"stjärna"*, *"ljusen"*
- [x] Tydligt hej och hej då, med vinkning
- [x] Somnar liggande på magen, aldrig stående
- [x] Inget läskigt: problemet är att leoparden inte vill släcka julljusen, inte att den är rädd för mörkret. Stjärnan blir julljuset som får lysa kvar, så lampan och slingan kan släckas. Rummet blir bara lite mörkare och stjärnan lyser hela tiden
- [ ] **Problemet kommer i mitten** (ca 2:20 in). Se Avsteg

## Avsteg

1. **Två platser och ett kritsvep inne i berättelsen.** `format/regler.md` tillåter två, och kvällsrutinen är badrum och sedan sovrum. **Alternativ med en plats:** allt i julsovrummet, med ett handfat i hörnet (inte så vanligt i ett sovrum) eller utan tänderna.
2. **Problemet och kritans hjälp kommer i mitten**, efter badrummet, som i 039. Början bärs av kvällsrutinen och tittut i skjortan.
3. **Ritintrot ritar adventsstjärnan, inte figuren** (Sanna 2026-11-18), som vantarna i 039. Samma stjärna ritas igen i fönstret i sovrummet.
4. **Två saker görs tre gånger efter varandra** är undvikna: *"Borsta, borsta … blank!"* är avsnittets trefas; *"Gäsp … god natt!"* sägs bara två gånger, och den tredje gången byts mot *"Men stjärnan lyser kvar"*.

## Öppet

1. **Julsovrummet används också av J07** (lammet och julkulan, 7 dec). Det går bra för ett eget avsnitt, men lägg dem inte nära varandra på kanalen. Annars `rosa-sovrummet` eller `roda-sovrummet`.
2. **Sängen** (`rekvisita/sangen.md`) ska in i julsovrummet. Rummets egen nalle sitter vid nattduksbordet och glider upp i sängen; kolla att sängen och bordet får plats bredvid varandra.
3. **Pyjamasskjortan** görs med Sanna (grind 2). Förslag: midnattsblå med små vita stjärnor eller snöflingor, så att den syns mot leopardens sandgula och inte krockar med prickarna eller den röd- och vitrandiga julborsten. I delar som 039:s overall (bål, två ärmar), och nedre kanten lägger sig bakom handfatet.
4. **Adventsstjärnan** görs med Sanna (grind 2). Förslag: en röd eller varmvit pappersstjärna med åtta uddar och små hål, som hänger i ett snöre mitt i det välvda fönstret. Skenet ritas i kod. Den ska kunna ritas som en kontur som går att gissa (uddarna och snöret som egna drag).
5. **Julpyntet i badrummet:** tomtetavlan på väggen (Sanna 2026-11-18: grankvisten såg konstig ut). Inget nytt urklipp om det går att göra med de saker som finns.
6. **Ligger nära 026 Zebran:** gäspningen och "god natt". Skillnaden är badrummet, tänderna, julen och stjärnan. Lägg dem inte efter varandra på kanalen.
7. **Täcke:** zebrans täcke finns, men det är zebrans färg. Leoparden somnar utan täcke, eller så görs ett julrött täcke i grind 2 om sovbilden ser naken ut.
