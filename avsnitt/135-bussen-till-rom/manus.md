# Avsnitt 135 – Bussen till Rom

Tionde **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [132 Bussen till Kapstaden](../132-bussen-till-kapstaden/manus.md): nallen åker buss genom Rom och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-27: *"börja bygga fler videor"*, och valet *fyra nya bussresor* (134–137). Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 23. Hon har sagt *"Don't ask for approval, just go"*: manus, lager och dockor byggs utan delgodkännanden och visas samlat.

## LÄGE 2026-12-29, Sannas två anteckningar

- **1:21 "better fontän sound":** det gamla ljudet var en trädgårdsslang och lät som brus. Nu är det två riktiga fontäner från Freesound (CC0): porlet ner i skålen och plasken från en springbrunn, se [`ljud/README.md`](ljud/README.md). Ljudet tonar in när strålarna syns över muren, blir starkare när mittstrålen stiger och tonar ut när fontänen glider bort.
- **2:43 "säg att den heter gelato i italien":** ny rad 31b *I Italien heter den gelato!* efter 31. Glassen vickar till på fatet, och nallen tittar upp. Allt efter raden i filmen kommer 2,9 s senare. Filmen är nu 5 min 5 s. `qa-film.sh` är körd utan anmärkningar. Ingen människa har lyssnat på det nya.

## LÄGE 2026-12-29

**Förhandsvisning med Malins röst, 5 min 2 s, ligger under Att granska sedan 29/12** (`film/avsnitt-135-forhandsvisning.mp4`, halv storlek). Rom med Malins röst. Bilden är den Sanna godkände, bara tiderna är omräknade efter rösten. Mixad om 29/12 med Paris-melodin. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

## LÄGE 2026-12-29, natten

**Förhandsvisning utan röst, 4.55, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-135-forhandsvisning-text.mp4`, halv storlek). Texten på skärmen visar Malins repliker, rösten är inspelad 29/12 men inte inlagd i filmen än. Bilden är godkänd (Sanna 29/12: *"Bilderna i 135 Rom, 136 Oslo och 137 Helsingfors är godkända, spela in Malins röst till dem och dela tagningarna"*). Alla nio anteckningarna är åtgärdade: starkare kontraster, en hel husrad med kupoler på två djup i alla bilder, svalan sitter i boet, större träd, samma stad inifrån och utifrån bussen och mjuka övergångar vid fontänen. Himlen är blå på morgonen och går mot gyllene kväll i slutet, ett medvetet val. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

Nya fikasaker, godkända av Sanna 28/12: skotern (33, 34, 54) och pelaren (36, 37, 55) i stället för apelsinen och taket. `rost-*.txt` är redan ändrade (1956 tecken) och gäller före äldre text i manuset, `langder.py` och koden.

## LÄGE 2026-12-27 (för en ny session)

Manuset är skrivet. Alla lager och de två dockorna är klara (`kontaktark.jpg`), och koden ligger i egna filer (`rom*.rs`, `slut_rom.rs`, fikans `rom.rs`). **Förhandsvisningen utan röst är renderad och ihopsatt 27/12** (`film/avsnitt-135-forhandsvisning-text.mp4`, 4 min 53 s). `koppla-in.py` lägger in raderna i de delade filerna, `--ur` tar ut dem. Resan byggs i `kresa-stopp-c` och `kresa-fika-c` (bilder i `stopp/media-c/`, högst ca 90 MB avkodat). Ingen röst är inspelad, och kortet på feedbacksidan står som `granska` sedan 27/12, utan röst, eftersom Sanna vill granska bussresorna redan nu.

**Ändrat mot planens tabell, och varför:**
- **Svalan flyger ut till vänster och kommer tillbaka in från höger**, med en lerklump i näbben. Planens båge ut och tillbaka hade krävt att figuren vändes, och det görs aldrig.
- **Stjärten sticker upp ur boet**, inte bara ut under takkanten, så att boet syns redan från början. Malin säger *"en stjärt med två spetsar"*, för *kluven* är ett svårt ord.
- **Fontänen fick en rad om regnbågen.** Den är stoppets sanna sak, och den går att se.
- **Hägerns ben sticker ner under en hängande platangren** vid floden, inte vid själva bron. Bron ligger i bakgrunden. Ur ett brovalv hade hägern fått gå genom en pelare för att komma fram.
- **Fågelflocken fick två rader** (44 och 45): först dansar den, sedan blir den ett moln.

**Mina val, som Sanna inte har sagt något om:**
- **Svalan är ritad efter husvalan:** mörkblå rygg, vit mage, kort kluven stjärt och ingen röd haka. Det är den som bygger utanpå husen, under takkanten. Malin säger bara *svala*.
- **Colosseum kallas *ett runt hus*.** I verkligheten är det ovalt.
- **Svalorna är i Rom på sommaren och de stora flockarna på vintern.** Filmen säger ingen årstid, så inget som sägs är fel, men båda syns samma dag.
- **Flocken går emot regeln *inga fåglar på himlen*** (22/12). Den är hela stoppets händelse, inte något som råkar flyga förbi, och den finns bara i stopp 4 och lågt i slutbilden.

**Frågor till Sanna:** inga just nu.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | skrivet 27/12, visas samlat med förhandsvisningen | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | klart 27/12, 64 MB avkodat, visas samlat | `kontaktark.jpg`, `bildlista.md` |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | **inspelad, delad och kontrollerad av maskin 29/12:** 61 av 61 repliker, −3 dBFS. *"Mm!"* låg i raden före och är flyttat till 27. Ingen människa har lyssnat. Omtagningar kräver ett nytt ja | `rost-*.txt`, `assets/ljud/roster/bussen-till-rom/` |
| 5 · Ljud | byggda ur eget bibliotek, inte lyssnade på. Riktigt svalläte väntar på Openverse | `ljud/README.md` |
| 6 · Förhandsvisning | klar 27/12 utan röst (textrader), väntar på Malins röst | `film/avsnitt-135-forhandsvisning-text.mp4` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Rom (avsnitt 135) |
| **YouTube-titel (förslag)** | *Bussen till Rom \| Svala, häger och Colosseum i Italien \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | hägern stor i floden, nallen i bussfönstret, *Rom* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på gatan, torget och Colosseum) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | svalan, fontänen, hägern, Colosseum |
| **Fikapausens saker (3)** | glassen (hur det känns), skotern (hur den låter), pelaren (hur gammal den är, och svalan högst upp) |
| **Stora ögonblicket** | en stor flock småfåglar rör sig på kvällshimlen över Colosseum, som ett moln som byter form |
| **Kärna** | Många små blir något stort tillsammans |
| **Barnet övar på** | fyra nya ord, två spetsar, långa ben, stilla, runt, och kall och god |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan Paris melodi, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 4:55 med prenumerera-kortet, skattad mot 124 och 132 (se Delarna) |

**Det som skiljer den från de andra:** ljuset ändras under resan. Himlen är klarblå fram till fikapausen och blir varm och gul vid stopp 4. Färgerna är ockra, terrakotta, mörkgröna träd med platt krona och ljus sten.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: två stopp är saker, ingen härmning, och stopp 4 klipper till utsidan mitt i stoppet. Fåglarna på himlen i stopp 4, se ovan.

## Delarna i filmen

Skattade mot 124:s och 132:s tider, med replikernas längd räknad ur stavelserna. Räknas om med `langder.py` när scenerna byggs.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, svalan | 0:27 | 31 s |
| Stopp 2, fontänen | 0:58 | 31 s |
| Stopp 3, hägern | 1:29 | 32 s |
| Fikapausen | 2:01 | 77 s |
| Stopp 4, Colosseum | 3:18 | 45 s |
| Återblick och hej då | 4:03 | 45 s |
| Prenumerera-kortet | 4:48 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 132:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Italien, **Colosseum** poppar på ta-da:t med brickan *Rom*. Kritövergången i orange. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en gata med hus i ockra och terrakotta, höga träd med platt krona, klarblå himmel. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| gatan syns helt | 01 *Titta! Bussen har kommit till Rom.* | |
| samma bild | 01b *Rom är en stor stad i Italien!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Rom?* | svagt swoosh |
| bussen startar och husraden glider sakta förbi | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur, ingen fontän och inget Colosseum syns här. Apelsinträden glider förbi utan namn, framför en sammanhängande rad av stadens hus och en kupol långt bort. Glasskiosken kommer först efter hägern.

### Stopp 1, svalan, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en vägg i ockra med ett tegeltak som sticker ut. Under takkanten sitter ett litet bo av lera. Svalan sitter hela tiden **nere i** boet, bakom dess främre kant, och **en mörk stjärt med två spetsar sticker upp ur boet.** Bussen bromsar | – | |
| klipp: detalj på stjärten | 05 *Oj, en stjärt med två spetsar! Vem är det där?* | |
| gisspaus 3 s: stjärten vickar, och svalan kliver upp på boets kant, vänd åt vänster. Den står still minst 0,4 s | – | svalans kvitter (lågt) |
| svalan poppar | 06 *En svala!* | `pop`, kvitter |
| klipp: halvbild. **Svalan fäller ut vingarna och flyger ut åt vänster i en båge**, ut ur bild | 0,6 s in: 07 *Svalan flyger iväg och hämtar lera.* | ett mjukt vingslag |
| samma bild, boet tomt en kort stund. Svalan seglar in från höger med en liten klump lera i näbben, fäller ihop vingarna och landar på boets kant | – | vingslag, `nalle-ooo-2` (−16,3) |
| klipp: närbild på boet. Svalan trycker fast klumpen på kanten, två små tryck | efter första trycket: 08 *Den bygger sitt bo av lera!* | två små dova klapp |
| klipp: helbild. Svalan sitter på kanten och vickar på stjärten | 10 *Hej då, svalan!* | kvitter, `nalle-hejda-1` (−6,3) |
| tut, huset glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Svalan vänds aldrig: den flyger alltid åt vänster. Den passerar framför väggen, aldrig genom takkanten eller boet. Nummer 09 är tomt, som i 124.

### Stopp 2, fontänen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en låg ockramur. **Glittrande vattenstrålar syns ovanför muren.** Bussen bromsar | – | `fontan` (−19), tonar in |
| klipp: detalj på strålarnas toppar över murens kant | 12 *Hm … det glittrar bakom muren! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till, muren glider undan och hela fontänen syns: två runda skålar av ljus sten | – | bussen, lågt |
| fontänen poppar | 13 *En fontän!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp: närbild på mittstrålen, som **stiger och blir dubbelt så hög** | 0,6 s in: 14 *Vattnet sprutar högt upp!* | `fontan-hog` (−12) ovanpå |
| klipp till utsidan, helbild: torget med fontänen, bussen liten bredvid. **En regnbåge växer fram i stänket** när Malin säger ordet | 15 *Solen lyser i vattnet. Då kommer en liten regnbåge!* | `pling` (lågt), `nalle-ooo-2` (−16,3) |
| klipp: helbild i bussen. Fontänen porlar | 16 *Hej då, fontänen!* | `nalle-hejda-2` (−5,2) |
| tut, torget glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Vattnet faller alltid ner i skålarna, aldrig utanför. Inga mynt och inga statyer.

### Stopp 3, hägern, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en grön flod med en stenbro längre bort, höga träd vid kanten. **Under en hängande gren står två långa, smala ben i vattnet.** Bussen bromsar | – | vatten (lågt) |
| klipp: detalj på benen, som står still | 18 *Oj, två långa ben! Vem är det där?* | |
| gisspaus 3 s: ett ben lyfts, och hägern kliver fram åt vänster med två långa, sakta steg. Små ringar i vattnet | – | två mjuka plask |
| hägern poppar | 19 *En häger!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp: halvbild. **Hägern står alldeles stilla**, bara vattnet rör sig | 0,6 s in: 20 *Hägern står alldeles stilla och väntar.* | – |
| 1,2 s tystnad. En liten skugga glider fram i vattnet. **Hägern sträcker ut halsen och doppar näbben, snabbt**, och lyfter huvudet med en liten fisk | 0,6 s efter: 21 *Den fångade en fisk!* | `plask` (kort), `nalle-wow-2` (−8,6) efter raden |
| klipp: helbild. Fisken är uppäten. Hägern nickar | 22 *Hej då, hägern!* | `nalle-hejda-3` (−8,4) |
| tut, floden glider. En glasskiosk kommer in, och glassförsäljaren vinkar en gång. Bussen stannar där till fikapausen | 23 *Då åker vi lite till!* | `leksakstut-2` |

Hugget tar 0,15 s ner och 0,5 s upp. Fisken är en enkel silverform utan ansikte. Benen går ner i vattnet hela tiden, med en ring runt varje.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Rom, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | – (ingen replik om mjölken, Sanna 30/12; rad 27 finns inspelad men sägs inte sedan 2/1) | `slurp-5`, `nalle-mums-1` (−12,7) |
| **turkos rullgardin**, kritan ritar glassen: tre runda kulor i en bägare på ett fat | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| glassen fylls i, rosa, gräddvit och ljusgrön | 30 *En glass!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| en droppe rinner ner längs bägaren och landar på fatet. Nallen blundar | efter droppen: 31 *Glassen är kall och god.* | `droppar` |
| **glassen vickar till på fatet**, fram och tillbaka tills den står still. Nallen tittar upp och ler | 0,45 s in: 31b *I Italien heter den gelato!* | `nalle-fniss-4` (−2,7) efter raden |
| **orange rullgardin**, kritan ritar skotern: hjulen, skölden, sadeln och korgen, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| skotern fylls i, mintgrön | 33 *En skoter!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| skotern skakar lite och puffar små moln | 34 *Brum, säger skotern.* | `buss-brum` (lågt), `nalle-wow-2` (−8,6) |
| **ljusblå rullgardin**, kritan ritar pelaren: foten, räfflorna och de två snurrorna högst upp, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| pelaren fylls i, varm sandsten | 36 *En gammal pelare!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **den lilla svalan seglar in från höger** och landar högst upp på pelaren | när den landat: 37 *Högst upp sitter svalan.* | kvitter (lågt) |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Colosseum varken syns eller nämns i pausen. Ingen gul rullgardin.

### Stopp 4, Colosseum, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: höga träd med platt krona, tätt. Himlen har blivit varm och ljusgul. **Över kronorna går en rad bågar av sten.** Bussen bromsar. Nallen lutar sig fram mot rutan | – | `nalle-ooo-3` (−11,7) |
| klipp: detalj på bågarna mot himlen, som står still | 40 *Oj, en massa bågar! Vad är det där?* | |
| gisspaus 3 s, helbild: bussen rullar sakta och stannar. Träden tar slut, och en hög, rund vägg med bågar i rader syns | – | bussen, lågt |
| Colosseum poppar | 41 *Ett jättestort, runt hus!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp till utsidan, helbild: hela Colosseum i kvällsljus, bussen liten nedanför | 42 *Det heter Colosseum.* | |
| samma bild | 43 *Det är byggt av sten, och det är jättegammalt.* | |
| samma bild. **Ett fyrtiotal små fåglar kommer över kanten och samlas** | 1,0 s in: 44 *Titta, fåglarna dansar på himlen!* | mjukt vingsus (lågt) |
| samma bild, ca 5 s i allt: flocken rör sig sakta som en enda form, lång, smal i mitten och sedan rund | – | melodin ensam |
| samma bild. Flocken har dragit ihop sig till en rund, mjuk form | 45 *Alla tillsammans, som ett stort moln.* | `nalle-wow-2` (−8,6) efter raden |
| klipp: helbild i bussen. Colosseum i rutan, nallen ler | 46 *Hej då, Colosseum!* | `nalle-hejda-1` (−6,3) |
| tut, träden glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Colosseum står still. Fåglarna håller sig på himlen, bakom och ovanför kanten, och flyger aldrig genom en båge. En lugn rörelse, inget som rusar mot kameran.

### Återblick ⚓, `rost-5`

Utsidan i kvällsljus: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden. Colosseum kommer sist av stoppen och syns inte bakom de andra. Glassen står i sin bägare på fatet, på disken i glasskiosken. Bakom allt går stadens husrad med kupolen.

48 *Oj, vad mycket vi har sett!* · 49 *Svalan.* · 50 *Fontänen.* · 51 *Hägern.* · 52 *Colosseum.* · 53 *Glassen.* · 54 *Skotern.* · 55 *Och pelaren.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar med **Colosseum** bakom, samma hus som i introt | 56 *Nu är bussen framme, vid Colosseum!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Svalan högst upp på pelaren, hägern vid fontänen och Colosseum bakom. Svalan vickar på stjärten, hägern nickar och vattnet sprutar | 60 *Hej då, Rom!* | kvitter, vatten, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. Rad 31b är inspelad för sig 29/12, i en tagning med raderna runt om (30–32). `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-rom/`. 62 rader. **Inspelat och delat 29/12.** *Gelato* är kontrollerat av en ljudmodell: dʒelaːto, som den italienska systemrösten. Ingen människa har lyssnat.

Lyssna särskilt på *Colosseum* (betoning på *se*), *fontänen* (betoning på *tä*) och *häger*.

## De sanna sakerna

Kollade 2026-12-27. *Läst* = sidan öppnad och läst. *Sökträff* = bara läst som sammanfattning i sökresultatet.

| Rad | Påstående | Källa |
|---|---|---|
| 01b | Rom är en stor stad i Italien | Wikipedia (läst): ca 2,7 miljoner invånare, huvudstad |
| 07, 08 | svalan hämtar lera i näbben och bygger boet av den | Wikipedia om husvala och ladusvala (läst) |
| 05 | husvalan har kluven stjärt och bygger utanpå hus, under takkanten, också i Rom | boet: Wikipedia (läst). Stjärten, och att Rom skyddar bona: sökträffar (BTO m.fl., greenMe) |
| 13 | Rom har över 2 000 fontäner | Wikipedia, *Fountains of Rome* (läst) |
| 15 | sol i vattenstänk ger en regnbåge | allmänt känt, ingen källa öppnad |
| 20, 21 | hägern står stilla på grunt vatten och hugger mycket snabbt | Wikipedia om gråhäger (läst) |
| 19 | hägrar syns längs Tibern i Rom | sökträff: Bruno Cignini, *Il Tevere a Roma* |
| 31b | glass heter *gelato* på italienska | allmänt känt, ingen källa öppnad |
| 36 | gamla stenpelare står kvar på många platser i Rom | allmänt känt, ingen källa öppnad |
| 41, 43 | Colosseum är av sten, ovalt (189 × 156 m), 48 m högt och nästan 2 000 år gammalt | Wikipedia (läst) |
| 44, 45 | stora flockar starar formar moln över Rom före solnedgången, november till februari | sökträffar: Euronews, NPR, The Local. Att de syns just över Colosseum är inte belagt |

## Att göra

1. **Bilder:** `bildlista.md`, lagren, svalan och hägern, kontaktark.
2. **Bygget:** `rom.rs`, `rom_vag.rs`, `slut_rom.rs`, fikans `rom.rs`, introts plats och `koppla-in.py` med `--ur`. Flocken och svalans flykt provas först som korta bitar, för de är nya i serien.
3. **Ljud:** svalans kvitter och vingsuset på Openverse (CC0 eller BY).
4. ~~**Röst**~~ Klar 29/12. Kvar: lägg in den i filmen.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild på nallen utanför fikapausen och slutet, och ingen härmning. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- Colosseum avslöjas inte före stopp 4. Det syns i introt, vid stopp 4 och i slutet. ✅
- Svalan och hägern har inte varit med i någon tidigare resa eller plan. Fontänen på Vita husets gräs i 130 nämns inte där. ✅
- Fikapausens saker har glidit förbi utan namn: glassen i kiosken efter hägern. Skotern och pelaren syns först i fikapausen. ✅
- Glassförsäljaren i kiosken är den enda människan. Inga flaggor, bilar, statyer eller text på husen. ✅
- Malin efter handlingen: 07, 14 och 20 kommer 0,6 s in, 08 efter första trycket, 21 efter hugget, 31 efter droppen, 31b när glassen har börjat vicka, 44 en sekund in. ✅
- Namnen: svalan fem gånger med fikapausen (06, 07, 10, 37, 49), Colosseum fyra (42, 46, 52, 56). ✅
- **Inte kollat än:** allt i bild. Särskilt svalan mot takkanten och boet, hägern mot grenen, näbben i vattnet och flocken mot Colosseums kant.
