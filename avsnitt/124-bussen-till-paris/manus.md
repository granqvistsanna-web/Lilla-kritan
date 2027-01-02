# Avsnitt 124 – Bussen till Paris

Första **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)): nallen åker buss genom Paris och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-26: *"kritan reser länder maybe like paris in france, copenhagen in denmark, tokyo in japan"*, och sedan *"Write Paris script"*. Köpenhamn och Tokyo står som förslag i [planen](../../format/kritans-resa-plan.md).

## LÄGE 2026-12-29

**Förhandsvisning med Malins röst, 4 min 49 s, ligger under Att granska sedan 29/12** (`film/avsnitt-124-forhandsvisning.mp4`, halv storlek). Med Malins röst. Nytt i bilden: kaféet har en kvinna som säljer croissanten, croissanten ligger på fat, flodbåten åker under bron, baskern i fikapausen och i återblicken, och tätare hus längs floden. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

Nya fikasaker, godkända av Sanna 28/12: flodbåten (33, 34, 54) och baskern (36, 37, 55) i stället för kastanjen och fönstret. `rost-*.txt` är redan ändrade (1851 tecken) och gäller före äldre text i manuset, `langder.py` och koden.

## LÄGE 2026-12-28, förmiddag (för en ny session)

**Bestämt av Sanna:** stadsresor ska prövas i Kritans resa (*"kritan reser länder maybe like paris in france, copenhagen in denmark, tokyo in japan"*), manuset är godkänt (*"ja"*), och filmen ska byggas (*"build paris kritans resa"*, *"i dont want to approve each just go"*). Köpenhamn och Tokyo är bara förslag.

**Filmen är byggd i fframes.** Allt är granskat på stillbilder och täta bilder, 6 per sekund runt rörelserna. **Förhandsvisning 5 utan röst** (28/12, 4:45, Malins rader som text) ligger som kortet `124` under Att granska: `film/avsnitt-124-forhandsvisning-text.mp4`.

**Sannas feedback på första versionen (26/12):** *"make the assets looka bit more integrated and not just placed down. bird should be smaller"*. Gjort:
- **Duvan** är 260 px hög i fönstret (var 420) och 0,115 m i återblicken (var 0,17). Steg, nick och närbild följer den nya storleken.
- **Markkontakt:** varje sak har en tät skugga vid foten och en slagskugga i sin egen form, alla åt höger (`skugga`, `slag`, `stall` i `paris.rs`). Träden står i jordplättar.
- **Gatan:** husen har trottoar med kantsten och ligger i ett svagt dis. I bilden utifrån står de längre bak, så att bussen kör på gatan.
- **Kattens vägg:** stuprör i hörnet, och luckorna, brädan och blomlådan kastar skugga på putsen. Lådan hänger tätt under brädan.
- **Återblicken (ny 29/12):** croissanten ligger på kaféhusets disk och kafékvinnan vinkar, flodbåten ligger på floden bakom gatan, baskern ligger på kafébordet. Husraden på andra sidan floden går utan avbrott, och tornet står i en öppning i den när bussen är framme.

**Sannas feedback på version 2 (26/12, kvällen)**, ordagrant: *"remove the parts similar to nallen smaskar med, it dont add value. improve the bird neck animation"*, *"imporve cat tail sticking out of flower bed"*, *"instead of nallen sträcker på sig, can script mention some fact or something about paris"*, *"or the animal"* och *"say name of tower too"*. Gjort:
- **Härmningarna är borta** ur alla fyra stoppen: 09, 15, 21 och tornets 45 *Nallen tittar upp, upp, upp!* med dunsen, som var samma sorts närbild. Nallen sitter kvar i helbilden, tittar och ler. Nummer 09 är tomt.
- **Sanna saker i stället**, i närbild på det de handlar om: 15 *Katter sover nästan hela dagen.* (katten blundar, och sover sedan i fikapausen), 21 *I Paris finns det många karuseller.* (trähästarna), 45 *Det är högre än alla husen i Paris!*. Duvan har redan 07.
- **Eiffeltornet får sitt namn:** 44, 46, 52 och 56, med ett eget klipp på toppen när Malin säger det.
- **Duvans hals** är inte längre stel: den ligger i 14 remsor och böjs mjukt mellan kroppen och huvudet (`hals` i `paris.rs`). När den går skjuts huvudet fram och står sedan stilla i luften medan kroppen går ikapp, och när den plockar når näbben marken.
- **Kattens svans** hänger bakom blommorna och bladen och framför lådans brädor (`paris-blommor.png`), kastar skugga på lådan och rör sig som en våg ut i spetsen (`svansvag`).

**Sannas feedback på version 3 (27/12)**, ordagrant, vid 1:39 (karusellen): *"polish paris bg contrast"*. Gjort i bilden, inte renderat: karusellens gräddvita försvann mot den vitgula horisonten och den ljusgrå marken. I `lager/klipp.py` (`bakgrund`) behåller himlen nu sitt blå ner till horisonten, trädranden är ett tydligare band och marken är varm, ljus sand ett steg djupare. Nya `lager/paris.jpg` ligger också i `stopp/media/paris.jpg` och kommer med i nästa bygge av `stopp`. **Kollat på stillbilder** ur bygget 27/12 kl. 13.47 (en bildruta ur vägen in och ur varje stopp, halv skala): karusellen står tydligare mot den blå horisonten, och duvan, katten, tornet och bussen utifrån ser ut som förut. Inte kollat i rörelse. Förhandsvisning 4 utan röst renderades 27/12 med den nya bakgrunden och ligger på kort 124 under Att granska.

**Sannas feedback på version 4 (28/12)**, ordagrant, vid 1:05: *"it do not make sense cat sticking out of flowers and then coming out of windows, should come out of flowers"*. Gjort:
- **Katten kommer ur blommorna.** Den står i blomlådan, framför fönstret, och reser sig rakt upp där svansen hängde. Svansen dras upp mellan blommorna, spetsen kommer upp på samma ställe och sedan öronen, ansiktet och ryggen. Den går inte längre ut på fönsterbrädan.
- **Lådan** är större (225 px, var 172) och hänger framför brädan, så att katten får plats i den. Tassarna står i jorden, gömda bakom blommorna, hela stoppet (`LADA_Y`, `LADA_X`, `JORD` i `paris.rs`).
- **Sträckningen, närbilden och hej då** är på samma plats. Svansen står upp när katten sitter, så att den inte går genom lådan.
- **Återblicken och hejdå-bilden:** katten sitter i en likadan blomlåda på gatan i stället för på muren (`paris-blomlada-liten.png`).
- **Ljudet:** ett lågt prassel när katten kommer upp, i stället för två tassteg.
- **Kollat** på täta bilder ur filmen, 6 per sekund 1:03–1:09: ingen lucka eller hopp, inget går genom lådan. `qa-film.sh` utan anmärkning. Ingen har lyssnat på prasslet.
- Replikerna är oförändrade. Fikapausens fönster (37 *Här sover katten.*) är också oförändrat: där ligger katten på brädan ovanför blommorna.

**Sannas ja till renderingen:** *"Ja, rendera 124"* (26/12), på frågan om förhandsvisningen får renderas trots renderpausen. Jaet gäller bara förhandsvisningen, inte röst, krediter eller commit. Den kördes direkt och inte genom kön, som 076, och `/tmp/lk-render-paus` är orörd.

**Rendera om**, från `produktion/kritans-resa/nalle-flow/`, i den här ordningen (så länge pausen gäller krävs Sannas ja för varje ny rendering):

```bash
(cd intro && PLATS=paris bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render --scale 0.5 -o ../film/intro-paris.mp4)
```
```bash
bash ../../../verktyg/rendera-plats.sh bash rendera-paris.sh snabb
```
```bash
bash ../../../verktyg/rendera-plats.sh bash satt-ihop-paris.sh text
```
```bash
bash ../../../verktyg/qa-film.sh ../../../avsnitt/124-bussen-till-paris/film/avsnitt-124-forhandsvisning-text.mp4
```

Är koden oförändrad: sätt `BYGGT=1` före `rendera-paris.sh`, då byggs inget. Varje bygge tar 3–7 GB disk, och `CARGO_INCREMENTAL=0` ger ett extra bygge av samma kod. **Till slutrenderingen renderas introt om utan `--scale 0.5`.**

Sök sedan `plattor/pa-*.log` efter `Compilation took longer` och titta på täta bilder i filmen. En enda del renderas om med delens namn sist (`rendera-paris.sh snabb katten`).

**Efter inspelningen av rösten:** `python3 langder.py`, bygg om, sätt `FIKA` i `stopp/src/paris_vag.rs` till talet som fikan skriver ut, `bash rendera-paris.sh tider`, och rendera om utan `snabb` och `text`.

**Var allt ligger:** scenerna i `produktion/kritans-resa/stopp/src/paris.rs`, `paris_vag.rs` (vägen in, tornet utifrån) och `slut_paris.rs`, fikapausen i `nalle-flow/fika/src/paris.rs`, nallen i `nalle-flow/lagg-pa-paris.py`, ljudet i `nalle-flow/ljud/bygg-paris.py`, texten i `nalle-flow/ljud/text-paris.py`. Bilderna klipps av `lager/klipp.py`, `lager/rita.py`, `dockor/bygg.py` och `stopp/klipp-paris.py`.

**Mina val på vägen (Sanna har inte sagt något om dem):** katten är orange (kanalens andra katter är svarta och grå), duvan är ungefär hälften så hög som katten i gruppbilden, och tornet hålls helt utanför bilden före stopp 4 utom som ikon i introt.

**Frågor till Sanna:**
1. ~~Är manuset godkänt?~~ Ja, 26/12.
2. Får tornet vara ikon i introt, fast det är hemligt till stopp 4? (Byggt så.)
3. Är en stad utan människor och bilar rätt? (Byggt så.)
4. Går det bra att katten nämns fem gånger, en mer än receptets fyra? (Byggt så.)
5. ~~Får rösten spelas in?~~ Ja, 26/12 (*"Ja, lägg i kön"*): fem tagningar i inspelningskön 28/12, 1 843 tecken med taggar och radbrytningar (ca 1 350 utan taggarna).

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-26 (*"ja"*). Förslagen i frågorna gäller tills Sanna säger annat | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | ✅ klart 2026-12-26, **inte sett av Sanna**. Två dockor (duvan, katten), den sovande katten, karusellen, tornet, stadens lager, fikapausens tre saker. Kvar: miniatyren | [`bildlista.md`](bildlista.md), [`kontaktark.jpg`](kontaktark.jpg) |
| 3 · Flow-klipp på nallen | behövs inte, härmningarna är borttagna | |
| 4 · Röst | **inspelad, delad och kontrollerad 28/12:** 61 av 61 repliker, −3 dBFS, jämförda ord för ord med whisper och varje snitt mätt mot originaltagningen. *"Mm!"* låg i raden före (*"Ja, vad kul!"*) och är flyttat till rätt rad. Slutet av 54 *Flodbåten.* låg i 55, rättat. Ingen har lyssnat på ljudet än. **Kvar:** `langder.py`, bygget, `FIKA` (båda talen, även sträckan) och förhandsvisningen med röst, när bilden är klar. Omtagningar kräver ett nytt ja | `assets/ljud/roster/bussen-till-paris/`, `rost-*.txt` |
| 5 · Ljud | ✅ mixen utan röst är byggd 2026-12-26: savannens melodi, bussen, tutan, duvans kutter (CC0), nallens ljud. **Ingen har lyssnat än** | [`ljud/README.md`](ljud/README.md), `nalle-flow/ljud/bygg-paris.py` |
| 6 · Förhandsvisning | ⏳ version 3 renderad 2026-12-26 efter Sannas feedback, kortet `124` under Att granska. **Väntar på Sanna** | kommandona i LÄGE |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Paris (avsnitt 124) |
| **YouTube-titel (förslag)** | *Bussen till Paris \| Duva, katt, karusell och Eiffeltornet \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | katten stor i fönstret, tornet som en enkel form bakom, nallen i bussfönstret, *Paris* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på gatan) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | duvan, katten, karusellen, tornet |
| **Fikapausens saker (3)** | croissanten (hur det känns), flodbåten (var den åker), baskern (vad det är) |
| **Stora ögonblicket** | tornet är så högt att det inte får plats i rutan: tre klipp uppåt, tills hela Eiffeltornet syns |
| **Kärna** | I en stad finns små saker nära och en jättestor sak högt upp |
| **Barnet övar på** | fyra nya ord, liten och stor, högt, runt runt, och vad tornet heter |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan Paris egen melodi, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 4:45 med prenumerera-kortet, räknad ur scenernas tider. Rösten är skattad (`langder.py`) tills den är inspelad |

**Det som skiljer den från de andra:** det är en stad, och två av stoppen är saker. Och det stora ögonblicket är en storlek, inte något ett djur gör. Färgerna är gräddvita hus, gråblå tak och luckor, grå gatsten och röda blommor i fönstren, under en ljusblå himmel på sensommaren. Ingen annan resa har hus.

## Nytt för en stadsresa

- **En människa: kafékvinnan** (Sannas krav 2, 28/12), i kaféhusets lucka efter duvan och i återblicken. Annars inga människor och inga bilar. Croissanten ligger bara hos henne, aldrig ensam på kafébordet.
- **Vid en sak frågar Malin *"Vad är det där?"*** i stället för *"Vem är det där?"*. Aldrig *"Vad kan det vara?"*.
- **Vägen in frågar *"Vad finns det i Paris?"*** i stället för *"Vem bor på …?"*.
- **En sak kan inte nicka hej då.** Karusellen plingar med klockan och tornet får en solglimt i toppen.
- **Tornet är en enkel form**, i dagsljus: fyra ben, ett kryssmönster i en ton, en spets. Malin säger namnet, *Eiffeltornet* (Sanna 26/12: *"say name of tower too"*). Ingen kvällsbild med ljus.

## Ändrat mot förslaget i chatten

- **Flodbåten och baskern (Sanna 28/12)** i stället för kastanjen och fönstret.
- **Ingen härmar.** Receptets närbild där nallen gör som djuret är borttagen i den här resan (Sanna 26/12), och ersatt av en sann sak om katten, karusellen och tornet.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Nytt här: två stopp är saker, och stopp 4 har tre klipp till utsidan mitt i stoppet. Katten nämns fem gånger (13, 14, 16, 37, 50), en mer än receptets fyra, som lemuren i 123.

## Delarna i filmen

Ur de byggda scenerna 2026-12-26, med skattad röst. Introt och kortet är avrundade.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, duvan | 0:26 | 29 s |
| Stopp 2, katten | 0:55 | 32 s |
| Stopp 3, karusellen | 1:27 | 33 s |
| Fikapausen | 2:00 | 80 s |
| Stopp 4, tornet | 3:20 | 35 s |
| Återblick och hej då | 3:55 | 43 s |
| Prenumerera-kortet | 4:38 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 123:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Frankrike, **tornet** poppar på ta-da:t med brickan *Paris*. Kritövergången i gråblått. Ingen röst.

Tornet är ikon för att föräldern ska känna igen platsen direkt. Det syns sedan inte förrän stopp 4: inte i vägen in, inte i fönstret och inte i fikapausen.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en gata med grå gatsten, gräddvita hus med gråblå tak, två gatlyktor och ett träd. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| gatan syns helt | 01 *Titta! Bussen har kommit till Paris.* | |
| samma bild | 01b *Paris är en stor stad i Frankrike!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Paris?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, och inte tornet.

### Stopp 1, duvan, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: ett litet runt kafébord och två stolar på trottoaren. Bordet är tomt: maten finns bara hos kafékvinnan (krav 2). **Ett litet grått huvud nickar fram bakom stolsbenet.** Bussen bromsar | – | |
| klipp: detalj på huvudet, som nickar fram och tillbaka | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: duvan går ut åt vänster på trottoaren och nickar för varje steg | – | små steg (`tass`, mycket lågt) |
| duvan poppar | 06 *En duva!* | `pop`, duvans kutter (nytt) |
| klipp: närbild på duvan, som går tre steg med huvudet fram och tillbaka | 07 *Duvan nickar när den går.* | |
| samma närbild: **duvan plockar smulor från marken**, pick, pick, pick | 0,6 s in: 08 *Den plockar smulor.* | tre små pick (lågt) |
| klipp: helbild. Duvan nickar, nallen ler | 10 *Hej då, duvan!* | `nalle-hejda-1` (−6,3) |
| tut, gatan glider | 11 *Vi åker vidare!* | `leksakstut-2` |

När bussen kör vidare glider kaféhuset förbi: kafékvinnan vinkar och croissanten ligger på disken. Den nämns inte, den är fikapausens första sak. Duvan flyger inte: receptet har inga fåglar över himlen.

### Stopp 2, katten, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: ett hus med ett öppet fönster i rutans höjd, gråblå luckor och en blomlåda med röda blommor. **En svans hänger ut mellan blommorna**, ner över blomlådan, och svänger sakta. Bussen bromsar | – | |
| klipp: detalj på svansen, som svänger | 12 *Hm … en svans! Vem är det där?* | |
| gisspaus 3 s: svansen dras upp och katten reser sig ur blommorna på samma ställe, vänd åt vänster. Tassarna är kvar i lådan, bakom blommorna | – | `spinn` (lågt), `prassel-lov-1` |
| katten poppar | 13 *En katt!* | `pop`, `mjau` |
| **katten skjuter rumpan i vädret och sträcker fram tassarna**, långt och länge | 0,6 s in: 14 *Katten sträcker på sig.* | `mjau-gullig-4` (mysig suck) |
| samma bild: katten sätter sig. Klipp: närbild på katten, som blundar mer och mer | 15 *Katter sover nästan hela dagen.* | `mjau-spinn-1` (−14,0) |
| klipp: helbild. Katten tittar upp och blinkar långsamt | 16 *Hej då, katten!* | `nalle-hejda-2` (−5,2) |
| tut, gatan glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Katten är en vanlig katt från sidan, inte kanalens kattfigur, och får en annan färg än den. `mjau-gullig-1` och `-8` och `mjau-glad-1`–`3` säger "hej" och används inte här.

### Stopp 3, karusellen, `rost-4`

Före stoppet glider ett par kastanjeträd förbi, med taggiga gröna bollar i kronan, utan att Malin säger vad de är.

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en park med träd. **Ett spetsigt tak med röda och gräddvita ränder och en guldkula sticker upp över träden.** Bussen bromsar | – | |
| klipp: detalj på taket | 18 *Ett randigt tak! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till, träden glider undan och hela karusellen syns, stilla | – | bussen, lågt |
| karusellen poppar | 19 *En karusell!* | `pop`, `ding` |
| **karusellen börjar snurra sakta.** Trähästarna glider förbi och går upp och ner | 0,6 s in: 20 *Karusellen snurrar. Runt, runt, runt!* | ett mjukt knarr, `ding` en gång per varv, nallen skrattar till efter raden: `nalle-fniss-4` (−2,7) |
| klipp: närbild på trähästarna, som glider förbi | 21 *I Paris finns det många karuseller.* | |
| klipp: helbild. Karusellen saktar in och stannar, klockan plingar | 22 *Hej då, karusellen!* | `ding`, `nalle-hejda-3` (−8,4) |
| tut, parken glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Karusellen har ingen egen melodi, för den skulle krocka med filmens. Trähästarna är saker och Malin nämner dem inte. Bara den främre raden syns: hästarna är vända åt vänster, glider åt vänster, går in bakom karusellens kant och kommer tillbaka från höger. Ingen häst vänds.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Paris, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | – (ingen replik om mjölken, Sanna 30/12; rad 27 finns inspelad men sägs inte sedan 2/1) | `slurp-5`, `nalle-mums-1` (−12,7) |
| **ljusblå rullgardin**, kritan ritar croissanten | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| croissanten fylls i | 30 *En croissant!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| en liten strimma ånga stiger från den. Nallen luktar och blundar | 31 *Croissanten är varm och mjuk.* | `nalle-nojd-2` (−18,2) |
| **lila rullgardin**, kritan ritar flodbåten, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| flodbåten fylls i | 33 *En flodbåt!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| båten blir mindre och lägger sig på vattnet, stenbron glider in från höger, och båten åker under bågen. Nallen följer den med blicken | 34 *Båten åker under broarna.* | `plask` (lågt), `nalle-wow-2` (−8,6) |
| **turkos rullgardin**, kritan ritar baskern, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| baskern fylls i | 36 *En basker!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| baskern trycks ihop och fjädrar upp igen, två gånger | 37 *Baskern är en mjuk, rund mössa.* | `prassel-tyg` (lågt), `nalle-nojd-1` (−18,2) |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Tornet varken syns eller nämns i pausen. Ingen gul rullgardin, så croissanten får den ljusblå.

### Stopp 4, tornet, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **två jättestora järnben med kryssmönster fyller rutan** och fortsätter ut ur den uppåt. Bussen bromsar | – | |
| klipp: detalj på kryssmönstret i ett ben | 40 *Oj, så stort! Vad är det där?* | |
| gisspaus 3 s, helbild: nallen lutar sig fram mot rutan och tittar uppåt | – | `nalle-hmm-1` (−11,2) |
| klipp till utsidan: benen och bågen mellan dem, bussen liten nedanför | 41 *Det är högt …* | |
| klipp: mitten av tornet, som smalnar av | 42 *… jättehögt …* | `glimt` (lågt) |
| klipp: helbild. Hela tornet mot himlen, ett litet moln vid spetsen, bussen pytteliten vid foten. Tornet poppar | 43 *Ett torn!* | `pop`, `nalle-wow-1` |
| klipp: tornets topp och molnet | 44 *Det heter Eiffeltornet.* | |
| klipp: helbild igen, med husens tak långt där nere | 45 *Det är högre än alla husen i Paris!* | |
| samma bild. Solen blänker till i spetsen | 46 *Hej då, Eiffeltornet!* | `glimt`, `nalle-hejda-1` (−6,3) |
| klipp: bussen, tut, gatan glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Alla klipp på tornet är raka klipp mellan stillbilder, ingen åkning. Molnet står still vid spetsen, och tornet är alltid i dagsljus.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Tornet står långt bort i bakgrunden hela vägen och kommer närmare. Varje sak poppar på sitt ord, 2,15 s mellan orden.

48 *Oj, vad mycket vi har sett!* · 49 *Duvan.* · 50 *Katten.* · 51 *Karusellen.* · 52 *Eiffeltornet.* · 53 *Croissanten.* · 54 *Flodbåten.* · 55 *Och baskern.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar vid **tornets fot**, samma torn som i introt | 56 *Nu är bussen framme, vid Eiffeltornet!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Duvan på gatan, katten i en blomlåda, karusellen till höger och tornet bakom. Duvan och katten nickar, karusellen plingar | 60 *Hej då, Paris!* | kutter, `mjau`, `ding`, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-paris/`.

Lyssna särskilt på *croissant* och *croissanten* (ska låta *kroasang*, *kroasangen*; skriv så i tagningen om rösten läser bokstav för bokstav), *Paris* (betoning på *ris*), *karusell* (på *sell*), *basker* (på *bas*) och *Eiffeltornet* (ska låta *ajfeltornet*).

## Att göra

1. **Sannas svar på förhandsvisning 5** (kortet `124`).
2. **Röst:** fem tagningar i inspelningskön 28/12. Sedan nya tider och slutrendering.
3. **Miniatyren:** katten stor i fönstret.
4. **YouTube-texterna.**

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Inga närbilder där nallen härmar. Varje närbild visar det raden handlar om (07, 15, 21, 44). ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En liten sann sak vid varje stopp: duvor nickar när de går, katter sover ungefär 12–16 timmar per dygn, Paris har många karuseller, och Eiffeltornet är högst i stan. ✅
- Tornet avslöjas inte före stopp 4 (bara som ikon i introt). Katten i fikapausen har vi redan träffat. ✅
- Duvan och katten har inte varit med i någon tidigare resa. Karusellens hästar är saker (hästen är djur i 122). ✅
- Fikapausens tre saker har glidit förbi utan namn: croissanten på kaféhusets disk. Flodbåten och baskern syns först i fikapausen och sedan i återblicken. ✅
- Inga människor, inga flaggor, inga bilar, inga fåglar som flyger. ✅
- Kattens färg mot kanalens katter: orange är ledigt, de andra är svarta och grå. ✅
- **Täta bilder, 6 per sekund, 2026-12-26:** duvans näbb når marken och går fritt från stolsbenet, kattens svans ligger över blomlådan och dras upp bakom blommorna, tassarna står på fönsterbrädan (sedan 28/12 i blomlådan), och hästarna håller sig innanför karusellens kant. ✅
- Skarvarna mellan delarna: sista bilden i varje del bredvid första i nästa, landskapet och nallen stämmer. ✅
- **Filmen, 2026-12-26:** `qa-film.sh` utan anmärkning (svart bara i kritirisen och sista halvsekunden), `qa-blixt.py` 0 rutor, ingen `Compilation took longer`. I version 3 mäter verktyget 12,2 s mellan klippen (version 2: 7,0) när härmningsnärbilderna är borta, men 3,2 s mellan bildutsnitten som förut, med kameraåkningarna räknade. `cargo test` 2 av 2. ✅
- **Inte kollat än:** hur ljudet låter (ingen har lyssnat), och att Malins riktiga röst passar tiderna.
