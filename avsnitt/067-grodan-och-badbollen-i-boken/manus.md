# Avsnitt 067 – Grodan och badbollen i boken (plan)

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ **godkänd av Sanna 2026-11-30** (*"yes approved"*), med förslagen (se *Beslut*). Idén vald samma dag (*"Yes, summer first"*) | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ 2026-11-30 (Sanna: *"push on"*): badbollen, platt boll, smultronplantan, smultronet, ankungen i delar | [`bildlista.md`](bildlista.md), `grind2/konturer.jpg`, `prov/ankunge/` |
| 3 · Röst | ✅ inspelad 2026-11-30 (API, Sanna: *"Yes, generate"*, eleven_v4, sv, stability 0,5, similarity 0,75, ca 1 046 tecken). Tagningarna i `produktion/ljud-original/roster/067/`, delningen i [`rost.py`](rost.py). Whisper hör alla rätt utom 05 ("Rodan"); ingen har lyssnat än | `assets/ljud/roster/badbollen-i-boken/` |
| 4 · Ljud | inte börjad | *Ljuden* nedan |
| 5 · Storyboard | ✅ Godkänd 2026-11-30 (Sanna: "Yes, build the scene") | [`storyboard/animatik.mp4`](storyboard/animatik.mp4), [`storyboard/kontaktark.jpg`](storyboard/kontaktark.jpg), `storyboard/uppslaget.js` |
| 6 · Scenen | ✅ 2026-11-30: hela scenen byggd, stillbilderna godkända (Sanna: "Yes, preview") | [`scener/boken/boken.js`](scener/boken/boken.js), `scener/boken/ark-a.jpg` – `ark-d.jpg` |
| 6b · Förhandsvisning | ⏳ **2026-12-02: nytt hej då** efter det gemensamma receptet i `format/kritans-bok.md` (Sanna, mix 7): *"Åh, vilken fin sommardag!"*, grodan ska sova middag och svarar med ett lågt kväk och en nick, *"Ja, bra idé!"*, *"Då säger vi hej då."*, hej då till ankungen, badbollen och smultronen (saken skuttar/studsar/gungar på sitt ord), sist *"Och hej då, grodan! Vi ses!"*: grodan vinkar, lägger sig på sidan och sover, och boken stängs. Rösterna 46–53 är v4-tagningarna i `produktion/ljud-original/roster/slut-1202/` (67-slut-1–8), de gamla 46–50 borttagna. Bara slutet renderat om; bygger på den ostagade feedbacken från 1 december. ⏳ 2026-11-30 21:50: ny förhandsvisning efter de nio feedbackpunkterna. Grepp och plockning närmare händerna, bollen följer huvudet, tydligare hej, mindre stängd propp, strået fram till ankungen och mjukt ned på marken, fler ankreaktioner och lägre bakgrundsträd. Kontrollerad, väntar på Sannas granskning | `film/avsnitt-067-forhandsvisning.mp4`, [`kontroll`](prov/feedback-30/kontroll.md), [feedbacksidan](https://granqvistsanna-web.github.io/Lilla-kritan/feedback/#067) |

## Kort

| | |
|---|---|
| **Titel** | Grodan och badbollen i boken (avsnitt 67), sommarens andra bok efter [062](../062-sommaren-i-boken/manus.md). Samma grepp som [066](../066-kaninen-och-vanten-i-boken/manus.md): samma djur, samma bok, ny berättelse |
| **Pärm och siluett** | 062:s orange pärm (`#E8683A`), siluetten är **badbollen** |
| **Figurer (1)** | **Grodan** ([`grodan-gurra`](../../karaktarer/grodan-gurra.md)), v2-riggen oförändrad, som i 062 |
| **Statister (1)** | **Gula ankungen** (ny bild efter [`ankunge-gul`](../../rekvisita/ankunge-gul.md), Sanna 2026-11-30): från sidan, vänd åt höger. Näbben, vingen, benen och huvudet rör sig, ögat ritas i kod, se [`bildlista.md`](bildlista.md). Läten, inga ord |
| **Platser (1)** | 062:s luftiga sommaruppslag: samma damm, kullar, träd, sol (`sol-bok.png`), moln. Sandslottet, hinken och de fyra färgblommorna är **inte** med |
| **Kritans två teckningar** | **badbollen** (rund, vit, röd, gul och blå) och **strået** (ett enda streck) |
| **Nya saker** | badbollen och smultronplantan (Flow), strået i kod. Se *Uppslaget* |
| **Musik** | ingen ny. `kritans-bok.m4a` i intro och slut |
| **Kärna** | Grodan vill leka vid dammen. Kritan ritar en badboll, men den blir platt. Grodan blåser: *"Blås, blås … puh!"* Liten, större, stor! Men proppen är inte i, och bollen flyger iväg och landar platt på huvudet. En gång till, med proppen i. En ankunge kommer ur vassen, och de kastar: *"Ett, två, tre … kasta!" "Plask!"* Det tredje kastet går för långt, och där bollen landar växer smultron. De rullar ur handen, så kritan ritar ett enda streck: ett strå. Ett, två, tre smultron på strået. Ett till ankungen, ett till grodan, och det sista till barnet |
| **Barnet** | gissar tre gånger (bollen, vem som kommer i vassen, strecket), hittar bollen bland bladen, räknar smultronen och får det sista |
| **Favoriter** | 🐸 groda · 🏐 badboll · 🐥 ankunge · 🍓 smultron |

## Uppslaget – korten

Koordinater [x, z] i 062:s uppslag (dammens mitt −0,02/0,06, vattnet ± 0,585/± 0,248, kanten ± 0,64/± 0,31). Utgångsläge för grind 5, prövas i stillbild.

| Kort | Plats | Finns? |
|---|---|---|
| Himmel, sol, moln, kullar, två lövträd, stenar, grästuvor | som 062 | finns |
| Dammen med den upphöjda kanten, två näckrosblad | som 062, men bladen undan bollens väg (bakkanten) | finns |
| Vassen, framför dammens vänstra framkant | [−0,50, 0,30], **utanför kanten**, så att ankungen simmar fram bakom den | finns, flyttas |
| Blåsstenen (bollen vilar mot den) | [0,48, 0,44], höjd 0,10, på gräset till höger | finns (`sten.png`) |
| Grodan (0,36 hög) | hemmaplats [0,62, 0,42], på gräset utanför dammens kant | finns |
| Ankungen, i delar (ca 0,12 hög) | simmar in från [−0,46, 0,08], stannar vid [−0,20, 0,08], vänd åt höger mot grodan. **Speglas aldrig** | **ny** (Flow, ark C–D) |
| Smultronplantan, gröna blad med tre röda bär fria på egna kort | [−0,86, 0,50] till vänster, syns hela tiden men bären är små | **ny** (plantan och ett bär i Flow; tre kopior av bäret) |
| Badbollen, rund, i tre storlekar (0,07 / 0,115 / 0,16) | samma urklipp skalat | **ny** (Flow), kontur med `kontur.py`, ansikte: inget |
| Badbollen platt | samma färger, ihopsjunken i kod (urklippet trycks ihop, två veck), annars Flow-edit av samma boll | **ny**, prov |
| Munstycket och proppen | kort vitt rör och en liten röd propp i ett snöre | **kod** |
| Strået | grönt kritstreck 0,20 långt | **kod** |
| Siffrorna 1, 2, 3 | `verktyg/klistermarke.js` | finns |

**Ändrat i stillbilderna (grind 5, 2026-11-30), gäller före tabellen:** grodans hemmaplats [0,50, 0,46] och vid smultronen [−0,30, 0,56], plantan [−0,72, 0,50], bollen bland bladen [−0,65, 0,475] (annars syns bokens kant). Ingen blåssten: grodan är vänd åt vänster med båda armarna ut och bollen växer till vänster om ansiktet, sedan vilar den på händerna. Ett tredje träd längst till vänster täcker bokens kant. Ankungen tittar fram med näbben i vassen (stjärten syns inte därifrån).

## Så rör det sig

| Rörelse | Hur |
|---|---|
| Entrén | grodan kommer gående från höger på gräset (`gaRikt` ur `uppslag.js`), stannar, tittar sig om, ser oss, blir jätteglad, vinkar |
| Kritan ritar bollen | på gräset framför blåsstenen: cirkeln, sedan fyra fält som detaljstreck. Fylls rund. **Sedan** suckar bollen ihop till en platt pannkaka (0,8 s, efter *"Tack, kritan!"*): handlingen är klar innan Malin säger *"platt"* |
| **Blåsa** | Armarna når inte runt en boll framför munnen. Därför: **munstycket är en fast punkt vid munnen** (`HAND.mun` 514/392, ca 0,25 över marken), vänster hand lyfts mot det (som 062:s `smaka`, 62°), och bollen **växer bort från munnen, neråt åt vänster**, framför magen. Stor (0,16): mitten ca 0,05 till vänster och 0,06 under munstycket, underkanten ca 0,11, alltså ovanpå stenen (0,10). Ögonen är fria hela tiden. Ansats före varje blås: huvudet bakåt, axlarna upp, **kinderna växer** (scenens kod: större kinder, munnen ett litet "o"), sedan växer bollen **på "puh"** |
| Bollen flyger | grodan släpper munstycket för att klappa. Bollen darrar 0,4 s, åker iväg i två lugna öglor **över** dammen, under solen, hela vägen i bild (ca 3 s, krymper, roterar inte snabbt), och landar platt **ovanpå** huvudet. Paus 1,2 s, grodan tittar i kors upp, sedan Malin |
| Proppen | den syns dingla i sitt snöre när bollen ligger på huvudet. Grodan skakar av bollen till stenen, blåser i ett svep, vänster hand trycker proppen **mot** munstyckets ände, `pop` |
| Ankungen kommer | vassen prasslar och vajar, en gul stjärttofs syns bredvid vassen, gisspaus 3 s, sedan simmar den fram. Under vattenlinjen ritas inte (062:s bad 4), benen döljs, ringar följer. Grodan följer den med blicken |
| Kasta | bollen ligger på händerna **framför magen** (händerna ritas framför bollens kant). Ansats 1,2 s: tittar på målet, två gungningar i knäna på *"ett, två"*, hukar på *"tre"*, armarna upp 60° och bollen lämnar händerna **på "kasta"**. Båge ca 0,3 hög över vattnet. Ankungen tittar upp och följer bollen |
| Plask | bollen landar på vattnet **bredvid** ankungen (minst 0,06 lucka), flyter (nedersta 15 % döljs av vattenkanten), stänk och ringar, sedan *"Plask!"* |
| Puttar | ankungen simmar fram, näbben **mot** bollens kant, huvudet bakåt, putt: bollen glider över vattnet, gungar över kanten (upp och över, inte genom) och rullar till grodan |
| Det långa kastet | samma ansats men större. Bollen går över ankungen och vassen, landar i bladen till vänster, `prassel-buske`. Paus 1,0 s |
| Bollen bland bladen | ca 60 % av bollen syns hela tiden ovanför bladen: den är inte gömd. Hela uppslaget i bild, barnet tittar 3 s, sedan studsar bollen och glimtar |
| Grodan går dit | riktiga steg på gräset **framför** dammen (z ca 0,55), inte över vattnet. Ankungen simmar längs, kliver upp över kanten i ett litet skutt och tultar till [−0,60, 0,46] |
| Smultronen ur handen | höger hand mot bäret, bäret lossnar i en båge till handen, tre gånger utan ord. Handen tippar, bären rullar av **ovansidan** och stannar i gräset. Ansikte: stora ögon, 1 s paus |
| Strået | kritan ritar ett enda långsamt, mjukt streck (1,8 s) och väntar nöjt bredvid, som om den vore klar. Det är skämtet |
| På strået | vänster hand håller strået lodrätt. Ett bär i taget åker i båge till stråets **topp** och glider ner, toppen kommer fram ovanför bäret (strået bakom bäret, spetsen framför). *"Plopp"* när det stannar, siffran i krita bredvid |
| Till dig | grodan sträcker strået med det sista bäret **framåt** mot kameran (kortet en bit närmare, händer och bär större), ler, blinkar. Paus 1,5 s |

**Inget går genom något:** bollen passerar över dammkanten, vassen och ankungen, aldrig genom. Bollen ligger framför kroppen när den blåses upp och vilar ovanpå stenen. Ankungen simmar innanför kanten och går över den. Bladen, solen och molnen är fria från bollens bana. Täta bilder (6 per sekund) vid rad 12–22, 27–32, 36 och 40–45.

## Gissa, lära, lugnt

- **Gissa (3 s var, svaret efter):** bollen (kan också bli en sol), vem som kommer i vassen, vad strecket blir. Aldrig *"Vad kan det vara?"*.
- **Hitta:** badbollen, synlig bland bladen (rad 31).
- **Lära, en gång var:** platt – liten – större – stor, färgerna gul (ankungen), grön (bladen), röd (smultronen), räkna till tre (kastet och bären), luft och propp, dela.
- **Problemet är nytt:** luften åker ut, och bären rullar bort. Inget trots, ingen blir ledsen.
- **Lugnt:** rösten sänks aldrig i fart. Luften ligger i 0,6 s paus mellan replikerna och reaktionsslagen. En rörelse i taget.

## BOKEN

Film utan logotyp, ritintro eller *"Djuren hittar på!"*. Siffran i första kolumnen är raden, # i *Malin* är filen i `rost.txt`. ✱ = samtal.

| # | Bild | Malin | Ljud, reaktion |
|---|---|---|---|
| 01 | Skrivbordet, den orange boken med badbollen | 01 Titta! En bok. | musik, `glimt` |
| 02 | Pärmen upp, korten upp bakifrån, kameran glider in | 02 Det är sommar i boken. | `prassel-tyg`, `pop` |
| 03 | Kameran glider från solen ner till dammen, vattnet glittrar | – (replik 03 *"Solen skiner på dammen."* borttagen, Sanna 1/12) | `tindra` |
| 04 | Grodan går in från höger, ser oss, vinkar | 04 Hej, grodan! Hej, hej! | `groda-hej` |
| 05 ✱ | Halvbild. Svaret i pausen, två små skutt | 05 Vad vill du göra i dag, grodan? · 06 Jaså, du vill leka vid dammen. | `groda-fortjust` |
| 06 | Grodan tittar åt båda håll, tomma händer, *sedan* Malin | 07 Men du har inget att leka med. | `groda-nyfiken` |
| 07 | **Gissa 1.** Kritan ritar cirkeln och fälten, svajar | 08 Titta, kritan ritar något. · 09 Hm … vad blir det nu? *(3 s)* | `krita-ritar` |
| 08 | Bollen fylls, rund och fin. Stora ögon, sedan nick | 10 En badboll! Varsågod, grodan. · 11 Tack, kritan! | `glitter`, `groda-fortjust` |
| 09 | Bollen suckar ihop. Grodan lutar huvudet. Paus 1 s | 12 Titta, bollen blev alldeles platt. | `puff`, `groda-nyfiken` |
| 10 ✱ | Grodan lyfter munstycket mot munnen *före* frågan, nick i pausen | 13 Ska du blåsa upp badbollen? | `groda-prat` |
| 11 | Närbild. Kinderna fylls, bollen växer på *"puh"* | 14 Blås, blås … puh! · 15 Bollen är liten. | andas, `slag` 0,5 |
| 11b | Samma, rosigare kinder | 14 igen · 16 Nu är den lite större. | |
| 11c | Samma, högsta blåset, halvbild | 14 igen · 17 Nu är bollen stor! | `groda-fortjust` |
| 12 | Grodan släpper för att klappa. Darr, öglor över dammen | 18 Hoppsan! Där flög bollen! *(0,6 s in)* | luftljud (saknas), `wiii` svagt |
| 12b | Landar platt på huvudet. Tittar i kors upp. **Paus 1,2 s** | 19 Platt som en pannkaka … på huvudet! | `landa-mjuk`, `groda-fniss` |
| 13 | Närbild: proppen dinglar i snöret, grodan ser den | 20 Bollen behöver sin propp. | `groda-nyfiken` |
| 14 | Ett svep, bollen blir stor på *"puh"* | 21 En gång till. Blås, blås … puh! | |
| 14b | Handen trycker i proppen, klapp på bollen | 22 Och i med proppen. Så där. | `pop`, `groda-mysig-suck` |
| 15 | **Gissa 2.** Vassen vajar, en gul tofs syns | 23 Vem kommer där, i vassen? *(3 s)* | `prassel-gras`, `kvack` |
| 16 | Ankungen simmar fram, grodan vinkar | 24 En liten gul ankunge! Hej, ankungen! | `kvack-glad`, `groda-hej` |
| 17 ✱ | Ankungen svarar, vickar på stjärten, grodan skuttar | 25 Vill du också leka med bollen, ankungen? · 26 Då kan ni leka tillsammans. | `kvack-glad` |
| 18 | Ansats, kastet, landar | 27 Ett, två, tre … kasta! · 28 Plask! | `swoosh`, `plask` |
| 18b | Näbben mot bollen, den rullar tillbaka | 29 Ankungen puttar tillbaka bollen med näbben. | `kvack`, `plupp` |
| 19 | Ett kast till. Båda skrattar | 27 igen · 28 igen | `fniss-anka`, `groda-fniss` |
| 20 | Större ansats. Bollen går långt, **paus 1 s** | 27 igen · 30 Oj! Den flög långt! | `swoosh`, `prassel-buske` |
| 21 | Hela uppslaget, stilla. Båda letar med blicken | 31 Var är badbollen? *(3 s)* | tyst |
| 22 | Bollen studsar, glimtar | 32 Ja, där! Bland de gröna bladen. | `glimt` |
| 23 | Grodan går dit, rullar undan bollen, stannar, stora ögon. Ankungen tultar efter | 33 Grodan har hittat något rött. | `smasteg`, `groda-nyfiken` |
| 24 | Närbild: ett bär i taget glimtar | 34 Smultron! Små, röda smultron. | `glimt` ×3, `groda-fortjust` |
| 25 ✱ | Nick, plockar tre bär utan ord | 35 Ska du plocka smultron, grodan? | `groda-prat`, `pick` |
| 26 | Bären rullar ur handen. **Paus 1 s** | 36 Hoppsan! Smultronen rullade ur handen. | `plupp`, `groda-nyfiken` |
| 27 | **Gissa 3.** Kritan ritar ett enda streck och väntar nöjt | 37 Bara ett streck? Vad blir det? *(3 s)* | `krita-ritar` |
| 28 | Strecket blir grönt, vajar. Grodan tar det, nick | 38 Ett strå! Varsågod, grodan. · 39 Tack för strået, kritan! | `glitter`, `groda-fortjust` |
| 29 | Ett bär, siffran 1 | 40 Ett smultron … plopp! | `plopp` |
| 29b | Två, siffran 2 | 41 Två smultron … plopp! | `plopp` |
| 29c | Tre, siffran 3, grodan stolt | 42 Tre smultron … plopp! | `plopp`, `groda-fortjust` |
| 30 | Grodan böjer sig, ankungen tar ett bär med näbben, *sedan* Malin | 43 Ett smultron till ankungen. | `nom`, `kvack-glad` |
| 31 | Grodan äter ett, blundar. Bäret borta på *"Mums"* | 44 Och ett till grodan. Mums! | `mums`, `groda-mysig-suck` |
| 32 | Grodan sträcker strået mot oss, ler. **Paus 1,5 s** | 45 Och det sista smultronet … det är till dig! | `tindra`, `groda-fniss` |
| 33 | Kameran glider ut över hela uppslaget, dammen glittrar | 46 Åh, vilken fin sommardag! | `tindra` |
| 34 | Grodan lyssnar, svarar med ett lågt sömnigt kväk och nickar | 47 Vad sa du, grodan? Ska du sova middag nu? | `groda-mysig-suck` |
| 35 | Grodan ler, ankungen kvackar med | 48 Ja, bra idé! · 49 Då säger vi hej då. | `kvack-glad` |
| 36 | Ankungen skuttar och slår med vingen på sitt ord | 50 Hej då, ankungen! | `kvack-glad` |
| 36b | Bollen studsar och glimtar på sitt ord | 51 Hej då, badbollen! | `glimt` |
| 36c | Plantan gungar och glimtar på sitt ord | 52 Hej då, smultronen! | `glimt` |
| 37 | Grodan vinkar stort, sätter sig, blundar och lägger sig på sidan och sover | 53 Och hej då, grodan! Vi ses! | `groda-hejda`, `groda-mysig-suck` |
| 38 | Kameran ut, korten ner, pärmen stängs, kritiris | – | musik, `prassel-tyg`, `landa-mjuk` |

## Längden, räknad ur raderna

| Del | Sekunder |
|---|---|
| 55 uppspelade repliker (50 filer; 14 och 27 tre gånger, 28 två) × 1,75 s (snitt mellan 062:s 1,62 och 066:s 1,97) | 96 |
| Luft per replik 1,0 s (0,4 före + 0,6 efter) × 55 | 55 |
| Gisspauser 3 × 3 s + leta 3 s | 12 |
| Boken öppnas | 9 |
| Kritan ritar (4 + 1,8) och fyller (2 × 1,2) | 8 |
| Entrén 4 · bollen flyger 4,5 · ankungen simmar in 3 · kastens flykt 3 × 1,5 | 16 |
| Gå till bladen 4 · plocka 4 · rulla 1,5 · på strået 3 · äta 4 · till dig 2 | 18,5 |
| Reaktionsslag 14 × 0,8 | 11 |
| Boken stängs | 3 |
| **Summa** | **228,5 s = 3:49** |
| **Med 10 % marginal** (066 blev längre än sin budget) | **4:11** |

Prenumerera-kort och outro tillkommer. Blir det över 4:15 efter delningen kortas i den här ordningen: rad 19 (andra kastet), rad 03, rad 11b.

## Malins repliker att klistra in (ElevenLabs)

Malin, **Eleven v4**, en tagning, samma ordning som [`rost.txt`](rost.txt). Filerna till `assets/ljud/roster/badbollen-i-boken/`. Fil 14, 27 och 28 spelas flera gånger.

```
[warmly] Titta! En bok.
[happy] Det är sommar i boken.
[softly] Solen skiner på dammen.
[happy] Hej, grodan! Hej, hej!
[curious] Vad vill du göra i dag, grodan?
[happy] Jaså, du vill leka vid dammen.
[warmly] Men du har inget att leka med.
[warmly] Titta, kritan ritar något.
[curious] Hm … vad blir det nu?
[happy] En badboll! Varsågod, grodan.
[happy] Tack, kritan!
[gently] Titta, bollen blev alldeles platt.
[curious] Ska du blåsa upp badbollen?
[playfully] Blås, blås … puh!
[warmly] Bollen är liten.
[warmly] Nu är den lite större.
[happy] Nu är bollen stor!
[surprised] Hoppsan! Där flög bollen!
[giggles] Platt som en pannkaka … på huvudet!
[warmly] Bollen behöver sin propp.
[playfully] En gång till. Blås, blås … puh!
[softly] Och i med proppen. Så där.
[curious] Vem kommer där, i vassen?
[happy] En liten gul ankunge! Hej, ankungen!
[curious] Vill du också leka med bollen, ankungen?
[happy] Då kan ni leka tillsammans.
[playfully] Ett, två, tre … kasta!
[happy] Plask!
[warmly] Ankungen puttar tillbaka bollen med näbben.
[surprised] Oj! Den flög långt!
[curious] Var är badbollen?
[happy] Ja, där! Bland de gröna bladen.
[curious] Grodan har hittat något rött.
[happy] Smultron! Små, röda smultron.
[curious] Ska du plocka smultron, grodan?
[surprised] Hoppsan! Smultronen rullade ur handen.
[curious] Bara ett streck? Vad blir det?
[happy] Ett strå! Varsågod, grodan.
[happy] Tack för strået, kritan!
[playfully] Ett smultron … plopp!
[playfully] Två smultron … plopp!
[happy] Tre smultron … plopp!
[warmly] Ett smultron till ankungen.
[happy] Och ett till grodan. Mums!
[warmly] Och det sista smultronet … det är till dig!
[happy] Åh, vilken fin sommardag!
[curious] Vad sa du, grodan? Ska du sova middag nu?
[warm] Ja, bra idé!
[warmly] Då säger vi hej då.
[happy] Hej då, ankungen!
[playful] Hej då, badbollen!
[warm] Hej då, smultronen!
[warmly] Och hej då, grodan! Vi ses!
```

## Ljuden

| Ljud | Finns? |
|---|---|
| Grodan: `groda-hej`, `-fortjust`, `-fniss`, `-mysig-suck`, `-nyfiken`, `-prat`, `-hejda` (3 tagningar var) | finns |
| Ankungen: `kvack`, `kvack-glad` (4), `fniss-anka` (3) | finns |
| Ankungens hej då | **saknas** (`kanslor.md`: `kvack-hejda`), `kvack-glad` används |
| `krita-ritar`, `glitter`, `glimt`, `tindra`, `pop`, `puff`, `plupp`, `plask`, `swoosh`, `prassel-gras`, `prassel-buske`, `prassel-tyg`, `landa-mjuk`, `smasteg`, `pick`, `nom`, `mums`, `plopp`, `wiii` | finns |
| Matta: `skogsljud` lågt som 062 | finns |
| **Luften ur bollen** (ett mjukt, roligt "pfffft") | **saknas**, Openverse först. `pschhh` är bussdörren och för hård |
| **Grodan blåser** (en lugn utandning) | **saknas**, Openverse först. Malins *"puh"* bär annars ensam |

## Regelkoll

- [x] 1 figur, 1 statist, 1 plats, inget platsbyte
- [x] Inga djurnamn i repliker eller röstfilnamn
- [x] Varje replik har en tagg, ingen `[excited]`
- [x] Ingen *"Vad kan det vara?"*, *"Vad säger man?"*, tack-fråga, *"Kan du …?"* eller uppmaning till kroppen
- [x] *"Varsågod"* och *"Tack, kritan!"* båda gångerna, inga tomma medhåll
- [x] Handlingen före Malin, frågorna före; ansats och paus är utskrivna (09, 11, 12b, 18, 20, 26, 32)
- [x] Kritan ritar två saker, aldrig figuren. Inga ord dras ut, ingen ny musik
- [x] Luftigt uppslag: inga granar, inga extra buskar, molnen fasta och fria från solen
- [x] Längd inom 4:15 med marginal
- [ ] **Avsteg: tre nya saker** i stället för två (badbollen, smultronplantan, strået), och en ny bild av ankungen (en ny statist är tillåten). Strået är bara ett streck i kod
- [ ] **Avsteg: fler än en fråga till barnet** (tre gissningar och en leta), som i alla bokavsnitt
- [ ] **Avsteg: fler än 6 utsnitt**, som i alla bokavsnitt
- [ ] **Osäkert, stillbildsprov före rörelsen:** grodan med bollen vid munnen (liten, större, stor), de runda kinderna i kod, kastet med de korta armarna, strået i handen
- [ ] **Osäkert:** ankungens delar ur Flow (ark D). Rörelseprov före animatiken
- [ ] **Nära 062:** samma djur, damm och *"plask"*. Här badar grodan inte, bygger inget och äter ingen glass
- [ ] **Nära 059:** bär som plockas. Där är det blåbär i korg, här smultron på strå

**Rad till `harriets-favoriter.md`** (inte inlagd, delad fil): 🐸 Groda och ⚽ Boll får "067 (plan)".

## Beslut (Sanna 2026-11-30, *"yes approved"*)

Öppet-punkterna godkända som föreslagna: **smultron på strå**, det sista smultronet går **till barnet**, bollen landar **platt på huvudet**, och pärmen är **samma orange som 062**.
