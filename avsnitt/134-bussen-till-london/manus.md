# Avsnitt 134 – Bussen till London

Nionde **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [132 Bussen till Kapstaden](../132-bussen-till-kapstaden/manus.md) och [124 Bussen till Paris](../124-bussen-till-paris/manus.md): nallen åker buss genom London och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-27: *"börja bygga fler videor"*, och valet *fyra nya bussresor*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 22.

## LÄGE 2026-12-29, eftermiddagen

**Sannas fyra anteckningar på röstversionen är åtgärdade**, och det här gäller före lägena nedan:
- **1:30, husen:** *"looks a bit ordd that houses are very large and then small next to eachother"*. Den lilla husraden stod på samma marklinje som de stora husen och gled lika fort. Alla hus på gatan har nu en och samma storlek, och den andra raden är en blek stad vid horisonten, bakom träden längst bort, som glider lika sakta som himlen.
- **2:39, fisk och pommes:** *"polish drawing"*. Kritan ritar fisken först, sedan varje pommes, citronen och fatet, mätta ur bilden.
- **2:45:** *"kalla det fish and chips också"*. Ny rad 30b, *I London heter det fish and chips!* Fisken lyser till på *fish* och pommesen på *chips*. Resten av fikapausen är flyttad.
- **2:55, rosen:** *"improve drawing"*. Rosen har fått stjälk och två blad, och teckningen visar kronbladen i tre lager.

**30/12 kl. 13: den nya filmen (5:07) ligger på kortet `134` under Att granska**, de fyra anteckningarna är avbockade och `qa-film.sh` är utan anmärkning. Rad 30b är kontrollerad med whisper, men ingen människa har lyssnat på den.

## LÄGE 2026-12-29, natten

**Förhandsvisning med Malins röst, 5.02, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-134-forhandsvisning.mp4`, halv storlek). Malins röst är inlagd och de nio anteckningarna är åtgärdade: bakgrunden står stilla när kameran åker in, större rosenbuske, ett flygplan i himlen, fish and chips på fat, tydligare ros, röd telefonkiosk i stället för den varma stenen, lugnare övergångar, klocktornet står i staden vid floden, och caféet har en person och mat. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

## LÄGE 2026-12-27 (för en ny session)

Manuset är skrivet men **inte godkänt av Sanna**: det visas samlat med förhandsvisningen (*"don't ask for approval, just go"*). Filmen byggs fram till en förhandsvisning **utan röst**, med längderna skattade i [`langder.py`](langder.py). Ingen röst spelas in och inga krediter används.

**28/12, Sannas nio punkter på förhandsvisningen:** husen och kiosken är desamma utifrån och i fönstret, så inget byts när kameran glider in. Rosenbusken är större. Ett litet flygplan flyger långt bort på himlen. Smörgåsen är fisk och pommes, bänken är en röd telefonkiosk med pelikanen inne i. Rosen har fyra lager och slår ut mjukt. Big Ben står i en och samma stad i fönstret, utifrån och i slutet (`vid_floden` i `london.rs`), och klippen byter bara kameraläge. I återblicken står maten på disken i kiosken med kafékvinnan. Raderna 30, 31, 36, 37, 53 och 55 är nya, längderna är skattade.

**Mina val, som Sanna inte har sagt något om:**
- **Klockan heter Big Ben**, inte tornet. Big Ben är namnet på klockan som slår (tornet heter Elizabeth Tower), och på svenska betyder *klocka* både uret och den som slår. Planen hade *Det heter Big Ben*. I återblicken och på slutplatsen säger Malin *klocktornet*.
- **Inga fåglar lyfter från taket** vid klockslagen, som planen hade. Regeln från 22/12 är inga fåglar på himlen. I stället går en mjuk gul kritring ut från urtavlan för varje slag, så att ljudet syns.
- **Visaren har fått en egen rad** (43), och Malin säger *Tre slag! Klockan är tre.* efter det tredje slaget, i stället för *Hör! Klockan slår*, som hade legat ovanpå slagen.
- **Korpen har två rader om stenen:** den lyfter på den, och där låg ett bär. Klokheten hör ihop med bäret.
- **Pelikanens påse:** *Under näbben har den en stor påse!*, inte *Där lägger den fisken*. Pelikanen fångar fisken med påsen men förvarar den inte där.
- **Pommesen är varma och krispiga:** fikapausens första sak säger hur det känns. Fisken och pommesen ligger på ett blått fat överallt.
- **Den röda bussen kör åt vänster**, så vi ser dörrsidan (i England går man på från vänster). Den har inga skyltar, siffror eller märken.
- **Bussen är framme vid klocktornet**, samma som vid stopp 4 och i introts ikon.

**Inget flyter på vattnet:** husen, tornet, telefonkiosken och träden står på mark med strandkant och skugga. Bara bron har sina ben i floden. **Mat ligger på ett fat**, också i återblicken.

**Ingen vit kant inne i djuren.** Provbild per docka i `dockor/<djur>/prov.jpg`.

**Bilderna:** Google Flow, `model: "Nano Banana 2.1"` och `max_credits: 0` i varje jobb.

**Bygget hör till varianten `-c`** (134–137, bildmappen `stopp/media-c`). Koden ligger i egna filer och kopplas in med `koppla-in.py` när huvudsessionen säger till.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | skrivet 27/12, visas för Sanna med förhandsvisningen | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | klart 27/12, visas för Sanna med förhandsvisningen | [`bildlista.md`](bildlista.md), `kontaktark.jpg` |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | **inspelad, delad och kontrollerad 28/12:** 60 av 60 repliker, −3 dBFS, jämförda ord för ord med whisper och varje snitt mätt mot originaltagningen. *"Mm!"* låg i raden före (*"Ja, vad kul!"*) och är flyttat till rätt rad. Slutet av 43 *hoppar* låg i 44, rättat. Ingen har lyssnat på ljudet än. **Kvar:** `langder.py`, bygget, `FIKA` (båda talen, även sträckan) och förhandsvisningen med röst, när bilden är klar. Omtagningar kräver ett nytt ja | `assets/ljud/roster/bussen-till-london/`, `rost-*.txt` |
| 5 · Ljud | inlagt på rätt tider, inte lyssnat på. Korpens krax saknas | [`ljud/README.md`](ljud/README.md) |
| 6 · Förhandsvisning utan röst | omgjord 28/12 efter Sannas nio punkter, LÄNGD, under Att granska | `film/avsnitt-134-forhandsvisning-text.mp4` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till London (avsnitt 134) |
| **YouTube-titel (förslag)** | *Bussen till London \| Korp, pelikan och Big Ben i England \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | pelikanen stor vid dammen, nallen i bussfönstret, *London* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (gatan med tegelhusen, och klocktornet vid floden) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | korpen, den röda bussen, pelikanen, klocktornet |
| **Fikapausens saker (3)** | fisk och pommes (hur det känns), rosen (vad som växer), telefonkiosken (var djuren är) |
| **Stora ögonblicket** | ett högt torn med en stor klocka. Visaren hoppar fram, och klockan slår tre djupa, mjuka slag |
| **Kärna** | Klockan berättar hur mycket den är |
| **Barnet övar på** | sju nya ord, hög, lång och spetsig, två våningar, öppnas och stängs, varma och krispiga |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan stadsmelodin, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | 5:07 med prenumerera-kortet (se Delarna) |

**Det som skiljer den från de andra:** ljudet är händelsen. Vid det stora ögonblicket hör barnet något i stället för att se något växa eller ändra form. Färgerna är tegelrött och krämvitt, parkens gröna, en grå flod och vita moln.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra stadsresorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker, introt utan titelkort, två stopp är saker, ingen härmning, och stopp 4 klipper till utsidan mitt i stoppet.

## Delarna i filmen

Mätta i de färdiga delarna 29/12.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, korpen | 0:27 | 31 s |
| Stopp 2, den röda bussen | 0:58 | 34 s |
| Stopp 3, pelikanen | 1:32 | 34 s |
| Fikapausen | 2:06 | 88 s |
| Stopp 4, klocktornet | 3:34 | 43 s |
| Återblick och hej då | 4:17 | 43 s |
| Prenumerera-kortet | 5:01 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 124:s och 132:s på samma platser, ur [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md).

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till England, **klocktornet** poppar på ta-da:t med brickan *London*. Kritövergången i rött. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en gata med tegelröda och krämvita hus, gröna träd och en park. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| gatan syns helt | 01 *Titta! Bussen har kommit till London.* | |
| samma bild | 01b *London är en stor stad i England!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i London?* | svagt swoosh |
| bussen startar. Kiosken står till höger om bussen, aldrig bakom den, med fisk och pommes på ett fat, och kafékvinnan vinkar en gång, när korpens del börjar | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur, ingen röd buss och inget torn syns här: himlen ovanför hustaken är tom utom ett par vita moln. Fisken och pommesen glider förbi utan namn. Efter korpen glider parkens grind med rosorna och en stor rosenbuske förbi. Husen, kiosken och gatan är desamma utifrån och genom fönstret, så att inget byts när kameran glider in.

### Stopp 1, korpen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: parken med en låg, bred, grå stenmur. **En svart stjärt sticker upp bakom muren.** Bussen bromsar | – | |
| klipp: detalj på stjärten, som vickar till | 05 *Oj, en svart stjärt! Vem är det där?* | |
| gisspaus 3 s: korpen hoppar upp på muren och står vänd åt vänster, stor och blåsvart | – | ett dovt krax (lågt) |
| korpen poppar | 06 *En korp!* | `pop`, kraxet |
| klipp: halvbild. **Korpen böjer sig ner, tar tag i en liten flat sten med näbben och lyfter undan den** | 0,6 s in: 07 *Korpen lyfter på en sten.* | sten mot sten (lågt), sedan `nalle-ooo-2` (−16,3) |
| klipp: närbild. Under stenen ligger ett rött bär. Korpen lägger huvudet på sned | när bäret syns: 08 *Där låg ett bär! Korpen är en klok fågel.* | `nalle-wow-2` (−8,6) efter raden |
| klipp: helbild. Korpen har bäret i näbben och tittar upp mot bussen | 10 *Hej då, korpen!* | kraxet, `nalle-hejda-1` (−6,3) |
| tut, muren glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Korpen flyger inte. Den står på murens ovansida och aldrig i den. Näbben håller i stenens kant. Nummer 09 är tomt, som i 124.

### Stopp 2, den röda bussen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en gata med en låg tegelmur framför. **Ett högt, rött tak med en rad fönster under sticker upp över muren.** Bussen bromsar | – | |
| klipp: detalj på taket, som står still | 12 *Hm … ett högt, rött tak! Vad är det där?* | |
| gisspaus 3 s: den röda bussen rullar fram åt vänster, ut från muren, och stannar | – | en dovare buss, lågt, `pschhh` |
| bussen poppar | 13 *En buss!* | `pop`, `nalle-wow-1` (−15,9) |
| samma bild. Fönsterraderna blänker till, först den nedre och sedan den övre | 14 *En röd buss med två våningar.* | `glimt` × 2 (lågt) |
| klipp: halvbild på dörrarna. **De glider isär, står öppna 1 s och stängs igen** | när de har öppnats: 15 *Dörrarna öppnas. Och stängs igen!* | `pschhh` två gånger, mjukt, `nalle-fniss-4` (−2,7) |
| klipp: helbild. Den röda bussen tutar och rullar iväg åt vänster | 16 *Hej då, röda bussen!* | ett djupare tut, `nalle-hejda-2` (−5,2) |
| tut, gatan glider | 17 *Då åker vi lite till!* | `leksakstut-2` |

Rutorna speglar himlen, inga människor syns. Bussen är en egen bild, slätt röd, utan text, siffror eller märken. Den kör på gatan med hjulen på vägbanan.

### Stopp 3, pelikanen, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en rund damm i parken med hög vass. Ett litet flygplan flyger långt bort på himlen, från det att den röda bussen har åkt; Malin nämner det inte. **En lång, ljus näbb sticker fram ur vassen.** Bussen bromsar | – | |
| klipp: detalj på näbben | 18 *En lång, lång näbb! Vem är det där?* | |
| gisspaus 3 s: pelikanen kliver fram ur vassen åt vänster, till dammens kant | – | små plask (lågt) |
| pelikanen poppar | 19 *En pelikan!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp: halvbild. **Pelikanen doppar näbben i vattnet och kommer upp med en liten fisk** | när fisken syns: 20 *Pelikanen fångar en fisk.* | plask (lågt), `nalle-ooo-2` (−16,3) |
| klipp: närbild på näbben. Påsen under näbben buktar ut och guppar | 21 *Under näbben har den en stor påse!* | `nalle-fniss-4` (−2,7) efter raden |
| klipp: helbild. Pelikanen lyfter näbben och ruskar lite på vingen | 22 *Hej då, pelikanen!* | `nalle-hejda-3` (−8,4) |
| tut, dammen glider | 23 *Bussen rullar igen!* | `leksakstut-2` |

Den röda telefonkiosken glider förbi efteråt men nämns inte, den är fikapausens sak. Näbben går ner i vattnet, aldrig genom strandkanten. Pelikaner är nästan tysta, därför inget läte.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om London, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | 0,6 s in: 27 *Mm! Nallen dricker varm mjölk.* | `slurp-5`, `nalle-mums-1` (−12,7) |
| **turkos rullgardin**, kritan ritar fisken, sedan pommesen, en citronklyfta och fatet | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| fisken och pommesen fylls i | 30 *Fisk och pommes!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| fisken lyser till med gul kritkontur på *fish*, pommesen på *chips* | 30b *I London heter det fish and chips!* | |
| vit ånga stiger från pommesen. Nallen fnissar | 31 *Pommesen är varma och krispiga.* | `nalle-fniss-4` (−2,7) |
| **lila rullgardin**, kritan ritar rosen: blomman, kronbladen, stjälken och två blad, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| rosen fylls i, röd | 33 *En ros!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| rosen slår ut blad för blad, nallen blundar och luktar | 34 *Rosen luktar gott.* | `nalle-nojd-2` (−18,2) |
| **ljusblå rullgardin**, kritan ritar telefonkiosken, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| telefonkiosken fylls i, röd, utan text eller märken | 36 *En röd telefonkiosk!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **den lilla pelikanen sträcker på sig inne i kiosken** och syns genom rutorna, bakom spröjsen | 37 *Titta, pelikanen är där inne!* | |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Klocktornet varken syns eller nämns i pausen. Ingen gul rullgardin.

### Stopp 4, klocktornet, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en rad tegelhus, tätt. **En hög, spetsig topp sticker upp över hustaken.** Bussen bromsar. Nallen lutar sig fram mot rutan | – | `nalle-ooo-3` (−11,7) |
| klipp: detalj på toppen mot himlen, som står still | 40 *Oj, en hög, spetsig topp! Vad är det där?* | |
| gisspaus 3 s, helbild: bussen rullar sakta och stannar. Husen tar slut, och ett högt torn med en stor rund klocka syns | – | bussen, lågt |
| tornet poppar | 41 *Ett torn med en klocka!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp till utsidan, helbild: samma stad som i fönstret, utan fönstret: husen, floden, stenbron och tornet. Bara bussen kommer till, på gatan framför | 42 *Klockan heter Big Ben.* | |
| klipp: närbild på urtavlan. Den är en minut i tre. Paus 1 s. **Den långa visaren hoppar fram till tolvan** | 0,6 s efter hoppet: 43 *Oj! Visaren hoppar.* | ett mjukt klick |
| samma bild: **första slaget.** En gul kritring går ut från urtavlan | – | klockslag 1 |
| klipp: helbild utifrån: **andra slaget**, en ring till | – | klockslag 2 |
| samma bild: **tredje slaget** | – | klockslag 3 |
| slaget klingar ut | 1,2 s efter: 44 *Tre slag! Klockan är tre.* | `nalle-wow-2` (−8,6) efter raden |
| klipp: helbild i bussen. Tornet i rutan, nallen ler | 46 *Hej då, Big Ben!* | `nalle-hejda-1` (−6,3) |
| tut, husen glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Raka klipp mellan stillbilder, ingen åkning. Slagen är låga, runda och långsamma, 2,6 s mellan dem, och melodin går ner medan de klingar. Urtavlan har tolv streck och inga siffror. Nummer 45 är tomt.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden. Klocktornet kommer sist av stoppen.

48 *Oj, vad mycket vi har sett!* · 49 *Korpen.* · 50 *Den röda bussen.* · 51 *Pelikanen.* · 52 *Klocktornet.* · 53 *Fisken och pommesen.* · 54 *Rosen.* · 55 *Och telefonkiosken.*

Bakom allt går tegelhusens rad, fram till floden där klocktornet står. Fisken och pommesen står på disken i kiosken med kafékvinnan (samma kiosk som i 126 och 137).

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar vid floden, med husen, bron och **klocktornet** på andra sidan, samma plats som vid stopp 4 | 56 *Nu är bussen framme, vid klocktornet!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Korpen på muren, den röda bussen på gatan, pelikanen vid dammen och klocktornet bakom | 60 *Hej då, London!* | kraxet och det djupa tutet, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-london/`. 61 rader, ungefär 109 s tal. Rad 30b är inspelad för sig 29/12, i en tagning med raderna runt om (30–31); de gamla filerna för 30 och 31 är kvar. **Spelas inte in utan ett ja från Sanna.**

Lyssna särskilt på *London* (svenskt uttal), *Big Ben* (två lika starka ord), *pelikan* (betoning på *-kan*) och *korp*.

## De sanna sakerna

Kollade 2026-12-27 med webbsökning (sökresultatens sammanfattningar, sidorna är inte lästa i sin helhet).

| Rad | Påstående | Källa |
|---|---|---|
| 05–06 | korpar bor i London, vid Towern | [Curious Rambler om Londons fåglar](https://curiousrambler.com/curious-birds-of-london/) |
| 08 | korpen är klok: den planerar framåt i försök | [Lunds universitet, 2017](https://www.lunduniversity.lu.se/article/ravens-parallel-great-apes-their-planning-abilities) |
| 19 | pelikaner har bott i St James's Park sedan 1664 | [Royal Parks](https://www.royalparks.org.uk/visit/parks/st-jamess-park/pelicans-st-jamess-park) |
| 20, 21 | pelikanen öser upp fisk med den stora påsen under näbben | samma sökning |
| 42 | Big Ben är namnet på den stora klockan som slår timmarna. Tornet heter Elizabeth Tower | [Wikipedia](https://en.wikipedia.org/wiki/Big_Ben) |

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen härmning, ingen närbild på nallen utanför fikapausen och slutet. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- Klocktornet syns inte före stopp 4, inte heller från utsidan. Det syns i introt, vid stopp 4 och i slutet. ✅
- Korpen och pelikanen har inte varit med i någon tidigare resa eller något tidigare förslag (sökt i alla manus och planen). ✅
- Fikapausens tre saker har glidit förbi utan namn: fisken och pommesen i kiosken, rosorna vid parkens grind, telefonkiosken efter dammen. ✅
- Inga människor utom kafékvinnan i kiosken, inga flaggor, inga varumärken, inga fåglar som flyger, ingen text på hus eller buss. ✅
- **Inte kollat än:** allt i bild. Inget går genom något prövas på täta bilder när scenerna finns, särskilt korpen över murkanten, näbben mot stenen och vattnet, och röda bussen bakom muren.
