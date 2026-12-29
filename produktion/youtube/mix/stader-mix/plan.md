# Resa med nallen: städer (mix av stadsresorna i Kritans resa)

**Status:** godkänd av Sanna 2026-12-29 (*"Ja, kör planen"*). Pusslens och teckningarnas saker är bytta samma dag på hennes ord. [Manuset](manus.md) och bilderna är godkända 29/12. De tio spelen är byggda och väntar på hennes ja (`stader-mix-spel` på feedbacksidan).

**Före ihopsättningen (29/12):** ta resorna med den nya, 4 dB lägre musiken (`MUSIK=-4` i `produktion/kritans-resa/nalle-flow/ljud/bygg-gard.py`), inte de äldre filmerna. Enligt sessionen "Kritans resa musik justering" är 127 klar 29/12 kl. 14:53, 124, 129, 130 och 132 står i renderkön, och 134 får det när dess egen session bygger klart. Kontrollera filernas tid och ljudnivå före bygget.

**Sannas önskemål 29/12:** *"planera en mix av kritans resa städer"*, *"mellan resorna ska vi ha gissa ljudet och pussel och gissa teckningen, nya i alla videor"*, *"gissa ljduet kan vi återanvända intrument eller hemma"*.

Tolkat så här: varje mellanrum har ett pussel, ett Gissa ljudet och en Gissa teckningen. Pusslen och teckningarna är nya och har inte varit med i någon film. Gissa ljudet tas färdigt ur instrumenten och hemma. Inget återkommer i mixen.

## Ordningen, ca 37 min

En resa runt jorden som börjar hemma. Tiderna är räknade på dagens förhandsvisningar, ny teckning räknad till 22 s och nytt pussel till 37 s.

| Börjar ca | Del | Melodi |
|---|---|---|
| 0:00 | Intro Lilla Kritan | |
| 0:09 | **Stockholm** (127) | Stockholm |
| 5:08 | pussel **kikaren**, teckning **trafikljuset**, ljud **fiolen** | |
| 6:40 | **London** (134) | Staden |
| 11:29 | teckning **högtalaren**, pussel **sparkcykeln**, ljud **klockan** | |
| 13:02 | **Paris** (124) | Paris |
| 17:38 | pussel **kameran**, ljud **dragspelet**, teckning **köket** | |
| 19:18 | **Kapstaden** (132) | Savannen A |
| 24:05 | pussel **solglasögonen**, teckning **glödlampan**, ljud **trumman** | |
| 25:35 | **Washington** (130) | Landet |
| 30:30 | teckning **ljuset**, pussel **taxin**, ljud **gitarren** | |
| 32:10 | **Tokyo** (129), hela filmen med resans prenumerera-kort | Tokyo |
| 37:17 | slut | |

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

Samma recept som [`resa-mix`](../resa-mix/plan.md): `spel.sh` gör mellanrummen, sedan `../scenmix.sh`.

- De fem första resorna slutar på gruppbilden, efter *"Hej då, Stockholm!"* och före nallens närbild. *"Och hej då, nallen! Vi ses!"* hörs bara i Tokyo.

| Resa | Klippet till nallen (mätt, kollat i bild 29/12) | Mixen klipper |
|---|---|---|
| 127 | 299,77 | 299,6 |
| 134 | 289,23 | 289,0 |
| 124 | 276,93 | 276,7 |
| 132 | 287,27 | 287,1 |
| 130 | 295,33 | 295,1 |

- **Mät om klippunkterna** om en resa byggs om. 129 hade en öppen feedbacksession 29/12.
- Kritövergång mellan resa och spel, raka klipp mellan spelen. Ett musikspår per mellanrum, `gissa-glad-plockig`, på −33,5 LUFS som i instrumentfilmen, så att instrumenten hörs.
- Pusslet ligger aldrig sist i ett mellanrum: jublet ska klinga ut över nästa klipps tysta början (`--svans`).

## Ordningen på arbetet

1. Sanna godkänner planen.
2. De nya bilderna och manuset till pusslen och teckningarna. Sanna godkänner.
3. Malins inspelning, sedan byggs pusslen och teckningarna.
4. Sanna godkänner de sex resorna. Alla låg under Att granska 29/12.
5. Mixen byggs ur de godkända filmerna i full kvalitet och läggs under Att granska. Miniatyr och YouTube-text.

## Mix 2 sedan

> **30/12:** förslag på ordning, ljud och nya saker står i [`resa-mixar-plan.md`](../resa-mixar-plan.md).

De andra sex: Köpenhamn (126), Berlin (128), Rom (135), Brasilia (131), Oslo (136) och Helsingfors (137). Köpenhamn och Helsingfors har samma melodi och läggs långt ifrån varandra. Den mixen får egna nya pussel och teckningar.
