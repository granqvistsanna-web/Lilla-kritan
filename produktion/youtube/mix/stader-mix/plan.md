# Resa med nallen: städer (mix av stadsresorna i Kritans resa)

**Status:** godkänd av Sanna 2026-12-29 (*"Ja, kör planen"*). Pusslens och teckningarnas saker är bytta samma dag på hennes ord. [Manuset](manus.md) och bilderna är godkända 29/12. De tio spelen är byggda och väntar på hennes ja (`stader-mix-spel` på feedbacksidan).

**Utkast 1 byggt 2027-01-02** (Sanna: *"Bygg ihop Städer 1 nu ur dagens förhandsvisningar, med rättad klippunkt för Stockholm (127), och lägg utkastet under Att granska"*): `stader-mix-utkast-1.mp4`, 38:04, under Att granska som `mix-stader`. Se [Utkast 1](#utkast-1-2027-01-02) nedan. Introts röda färg och titeln *Städer* är Claudes val och inte godkända.

**Utkast 2 byggt 2027-01-02:** Sannas fem noter på utkast 1 är rättade i Stockholm (127) och Kapstaden (132), och mixen är byggd om. Se [Utkast 2](#utkast-2-2027-01-02).

**Före ihopsättningen (29/12):** ta resorna med den nya, 4 dB lägre musiken (`MUSIK=-4` i `produktion/kritans-resa/nalle-flow/ljud/bygg-gard.py`), inte de äldre filmerna. Enligt sessionen "Kritans resa musik justering" är 127 klar 29/12 kl. 14:53, 124, 129, 130 och 132 står i renderkön, och 134 får det när dess egen session bygger klart. Kontrollera filernas tid och ljudnivå före bygget.

**Sannas önskemål 29/12:** *"planera en mix av kritans resa städer"*, *"mellan resorna ska vi ha gissa ljudet och pussel och gissa teckningen, nya i alla videor"*, *"gissa ljduet kan vi återanvända intrument eller hemma"*.

Tolkat så här: varje mellanrum har ett pussel, ett Gissa ljudet och en Gissa teckningen. Pusslen och teckningarna är nya och har inte varit med i någon film. Gissa ljudet tas färdigt ur instrumenten och hemma. Inget återkommer i mixen.

## Ordningen, ca 37 min

En resa runt jorden som börjar hemma. Tiderna är mätta i utkast 1 (2027-01-02). Teckningarna blev 26–30 s, inte 22 s som planen räknade med, så mixen är 38:04 i stället för ca 37 min.

| Börjar | Del | Melodi |
|---|---|---|
| 0:00 | Intro Lilla Kritan, "Städer", röd | |
| 0:08 | **Stockholm** (127) | Stockholm |
| 5:11 | pussel **kikaren**, teckning **trafikljuset**, ljud **fiolen** | |
| 6:47 | **London** (134) | Staden |
| 11:42 | teckning **högtalaren**, pussel **sparkcykeln**, ljud **klockan** | |
| 13:22 | **Paris** (124) | Paris |
| 17:58 | pussel **kameran**, ljud **dragspelet**, teckning **köket** | |
| 19:47 | **Kapstaden** (132) | Savannen A |
| 24:33 | pussel **solglasögonen**, teckning **glödlampan**, ljud **trumman** | |
| 26:09 | **Washington** (130) | Landet |
| 31:04 | teckning **ljuset**, pussel **taxin**, ljud **gitarren** | |
| 32:52 | **Tokyo** (129), hela filmen med resans prenumerera-kort | Tokyo |
| 38:04 | slut | |

## Varför så

- **Sex resor, sex olika melodier.** Ingen melodi hörs två gånger.
- **Tokyo sist:** körsbärsblommorna och de röda lyktorna är ett lugnt slut.
- **Ljuden hör ihop med resan som just var:** klockan efter Big Ben, dragspelet efter Paris, fiolen och gitarren hörs i Stockholms och Washingtons melodier. Trumman efter Kapstaden är bara omväxling.
- **Pusslen är saker för en resa eller en stad**, helt nya (Sanna 29/12: *"vi behöver nua saker för pissel"*).
- **I varje teckning händer något** (Sannas idéer 29/12). Högtalaren ligger i det enda mellanrummet utan instrument.
- **Glödlampan** kommer efter Kapstadens fyr, som också har en stor lampa.

## Det som ska göras nytt

Fem pussel och fem teckningar, se [manuset](manus.md). Nio nya bilder ur Flow (Nano Banana 2.1): kikaren, sparkcykeln, kameran, solglasögonen, taxin, högtalaren, köket, glödlampan och ljuset. Trafikljuset finns (`trafikljus-v2`). En brevlåda är beställd som reserv.

`gissa.js` spelar en sagorad och ett ljud per teckning. Trafikljuset, glödlampan och ljuset behöver två eller tre rader och lampor som tänds och släcks, så den får ett litet tillägg. Mixens intro behöver en egen titel.

Gissa ljudet, färdiga klipp: `gissa-ljudet-musikinstrument/klipp/` fiol (32,2 s), dragspel (40,4), trumma (30,0), gitarr (40,0) och `gissa-ljudet-hemma/klipp/` klocka (32,7).

## Så klipps den

Samma recept som [`resa-mix`](../resa-mix/plan.md): `spel.sh` gör mellanrummen (`kallor/spel-1` … `-5.mp4`), sedan `UT=stader-mix-utkast-N.mp4 bash verktyg/rendera-plats.sh bash produktion/youtube/mix/scenmix.sh stader-mix`. Delarna står i `delar.sh`.

- De fem första resorna slutar på gruppbilden, efter *"Hej då, Stockholm!"* och före nallens närbild. *"Och hej då, nallen! Vi ses!"* hörs bara i Tokyo.

| Resa | Fil (2/1) | Klippet till nallen (mätt och kollat i bild 2/1) | Mixen klipper |
|---|---|---|---|
| 127 | `avsnitt-127-forhandsvisning.mp4` (2/1 07:35) | 303,20 | 303,0 |
| 134 | `avsnitt-134.mp4` (godkänd slutfilm, 2/1 00:23) | 294,70 | 294,5 |
| 124 | `avsnitt-124-forhandsvisning.mp4` (2/1 07:39) | 276,93 | 276,7 |
| 132 | `kallor/avsnitt-132-forhandsvisning.mp4` (31/12 00:55, kopierad ur arbetskopian `132-137-feedback-3012`; filen i huvudmappen är från 29/12) | 285,77 | 285,5 |
| 130 | `avsnitt-130.mp4` (godkänd slutfilm, 29/12) | 295,33 | 295,1 |

Tokyo: `avsnitt-129-forhandsvisning.mp4` (2/1 07:42), hel.

- **Stockholms gamla klippunkt (299,77) var fel:** där klipper bilden *till* gruppbilden (299,20), och *"Hej då, Stockholm!"* sägs efteråt. Klippet till nallen ligger 303,20. Londons och Kapstadens klippunkter har också flyttat sedan 29/12, filmerna är ombyggda.
- *"Hej då, <platsen>!"* är slut 1,5–2 s före klippet i alla fem (mätt i ljudet 2/1).
- **Mät om klippunkterna** om en resa byggs om.
- **Högtalaren:** mellanrummets musik tonas bort medan högtalaren spelar sin egen (19,7–27,1 s in i teckningen, `EGEN_hogtalare` i `spel.sh`). Mät om om teckningen byggs om.
- Kritövergång mellan resa och spel, raka klipp mellan spelen. Ett musikspår per mellanrum, `gissa-glad-plockig`, på −33,5 LUFS som i instrumentfilmen, så att instrumenten hörs.
- Pusslet ligger aldrig sist i ett mellanrum: jublet ska klinga ut över nästa klipps tysta början (`--svans`).

## Ordningen på arbetet

1. Sanna godkänner planen.
2. De nya bilderna och manuset till pusslen och teckningarna. Sanna godkänner.
3. Malins inspelning, sedan byggs pusslen och teckningarna.
4. Sanna godkänner de sex resorna. Alla låg under Att granska 29/12.
5. Mixen byggs ur de godkända filmerna i full kvalitet och läggs under Att granska. Miniatyr och YouTube-text.

## Utkast 1 (2027-01-02)

`stader-mix-utkast-1.mp4`, 2284,3 s (38:04). Kapitlen står i `kapitel.txt`, skarvarna i `skarvar.txt`.

`bash verktyg/qa-film.sh`: −14,4 LUFS, topp −1,4 dBFS (gränsen är −1,5, alltså 0,1 dB över: kolla i slutbygget), ingen tystnad över 3 s, färgomfång utan anmärkning, boil median 0,0.

| Vad | Var i mixen | Hör till |
|---|---|---|
| Stilla bild 3,1 s | 12:11 | pusslet sparkcykeln, den tomma brickan i början. Alla pussel står still 2,5–3,1 s där, det här går precis över gränsen |
| Stilla bild 4,2 s | 13:34 | 124 Paris, 0:13 |
| Stilla bild 3,1 s och 4,0 s | 16:51 och 17:08 | 124 Paris, 3:29 och 3:47 |
| Stilla bild 3,8 s | 34:06 | 129 Tokyo, 1:14 |
| Röst tvärt vid klipp | 8:43 | 134 London, 1:56 |
| Svart 0,8 s och 0,4 s | 37:56 och 38:03 | 129 Tokyo, outrot (som det ska) |

Det som ligger inne i resorna är samma som i Städer och länder och rättas i resornas egna sessioner. Stockholm, Kapstaden och Washington fick inga anmärkningar.

De elva skarvarna är tittade på i bild (fyra bilder per skarv), liksom skarvarna inne i de fem mellanrummen och klippen till nallen i de fem första resorna. **Ingen har lyssnat på ljudet.**

**Kvar innan den kan släppas**

1. Sannas ja till utkastet, till de tio spelen (`stader-mix-spel`) och till introts färg och titel.
2. Sannas ja till Stockholm, Paris, Kapstaden och Tokyo (London och Washington är klara). Mixen byggs då om ur de godkända filmerna, och klippunkterna mäts om.
3. Sannas ja till miniatyren och YouTube-texten (förslag 2/1, se nedan).

## Utkast 2 (2027-01-02)

Samma ordning, spel och klipp som utkast 1. Bara Stockholm och Kapstaden är ombyggda, efter Sannas noter:

| Not | I mixen | I resan | Rättat |
|---|---|---|---|
| *"make it look more like tunnelbana"*, *"tunnelbanan"* | 3:12 och 3:29 | 127, 3:04 och 3:21 | teckningen och bilden är en tunnelbanestation med valv, perrong och ett blått tåg. Samma station i återblicken |
| *"name type of flower, be more specific"* | 22:38 | 132, 2:51 | Malin säger *"En protea!"*, och *"Protean."* i återblicken |
| *"some glitches of bg"* | 24:11 | 132, 4:24 | husraden hoppade ett hus i sidled ungefär varannan sekund när kameran åkte. Husen står nu på fasta platser |
| *"improve the integrated strand here"* | 24:13 | 132, 4:26 | stranden är en del av platsen: husraden tar slut, sanden går ner i havet, klipporna står i sanden och pingvinen badar i vattenbrynet, som i fikapausen |

I utkast 2 ligger ändringarna här: teckningen 3:11, bilden 3:22, tåget 3:28–3:35, stationen i återblicken 4:45, *"En protea!"* 22:45, *"Protean."* 24:10, husen 23:56–24:17, stranden 24:10–24:15 och i vinkbilden 24:29.

`stader-mix-utkast-2.mp4` är 38:04 (2284,27 s, 68 528 bilder), precis som utkast 1, så `kapitel.txt`, `skarvar.txt` och klippunkterna är oförändrade. Ljudet ligger på −14,4 LUFS med toppar på −1,3 dBFS.

Kontroll 2/1:

- Jämförd med utkast 1, två bilder i sekunden och ljudet per halvsekund: bilden skiljer bara 3:11–3:37, 4:44–5:01 och 23:56–24:32, ljudet bara vid de två protea-replikerna.
- Husens hopp mätt i slutet av 132: förut tolv hopp på 21 s i den bortre raden, nu inga.
- `qa-film.sh` på 127 och 132: inga anmärkningar utöver outrots svarta bilder. I mixen ligger de frysta ställena i spel 2, Paris och Tokyo, i delar som är samma som i utkast 1. Den sista delen av `qa-film.sh` (line boil och röst vid klipp) är körd på 127 och 132, men avbruten på hela mixen.
- Skarvarna in i och ut ur Stockholm och Kapstaden är tittade på i bild och mätta i ljud, utan anmärkning.
- **Ingen har lyssnat på ljudet.** De två nya replikerna är bara kontrollerade med whisper.

## Miniatyren och YouTube-texten (2027-01-02, förslag, inte godkända)

Sanna 2/1: *"Make them"* (miniatyr och YouTube-text). Samma uppställning som resa-mixen och Städer och länder: strimman i introts röda (`#E2402F`), **Städer med [nallen]**, etiketten *Djur och städer*, 38 min, och fyra rutor med var sitt djur runt nallen i bussfönstret.

- **Andra djur än i Städer och länder**, så att de två mixarna inte ser likadana ut: koltrasten (Stockholm), tvättbjörnen (Washington), pärlhönan (Kapstaden) och glasögonfågeln (Tokyo). London och Paris har ingen ruta.
- **Märket är blått** (`#2F4BB8`), inte rött som i de andra resemixarna: ett rött märke syns inte på en röd strimma.
- Porträtten är nya Flow-bilder (Nano Banana 2.1, 0 krediter, två varianter var) med resornas egna dockark som förlaga och kattens porträtt ur Städer och länder som stilreferens: `thumbnail/flow/`. Prompten är den från Städer och länder med djuret och bakgrunden utbytta (Flow-projektet `stader-mix-miniatyr`). Valda: tvättbjörnen v1, pärlhönan v2, koltrasten v1, glasögonfågeln v1.
- Sätts ihop med `python3 produktion/youtube/mix/stader-mix/thumbnail/hjalte.py`, renderas med `node verktyg/miniatyr-render.mjs stader-mix` (raden `stader-mix` i `verktyg/miniatyr.html`). 1,06 MB.
- Granskad i 168 px bredvid resa-mixen och Städer och länder: ansiktena syns, titeln går att läsa, och bilden skiljer sig från de två andra (röd, andra djur).
- Bilden ligger som stillbild på kortet `mix-stader` på feedbacksidan.
- YouTube-texten: [`youtube.md`](youtube.md). Titeln *Resa med nallen: städer*, kapitlen ur utkast 1. Ljudkrediterna i resorna är inte samlade än.

## Mix 2 sedan

> **30/12:** förslag på ordning, ljud och nya saker står i [`resa-mixar-plan.md`](../resa-mixar-plan.md).

De andra sex: Köpenhamn (126), Berlin (128), Rom (135), Brasilia (131), Oslo (136) och Helsingfors (137). Köpenhamn och Helsingfors har samma melodi och läggs långt ifrån varandra. Den mixen får egna nya pussel och teckningar.
