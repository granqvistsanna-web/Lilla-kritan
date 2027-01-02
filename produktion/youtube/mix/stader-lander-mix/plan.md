# Resa med nallen: städer och länder (mix av Kritans resa)

**Status:** utkast 2 byggs 2027-01-01 (utkast 1 visades samma dag). Sanna 1/1: *"do a mix of kritans resa cities and countries and add flags a few and gissa ljudet a few and puzzle"*. Hennes tre val i frågerutan samma dag:

1. **Resorna:** två länder och fyra städer nu: Polen och Australien (de enda länderresorna som har en film) och Stockholm, Paris, London och Tokyo.
2. **En extra mix med nya pussel.** Städer 1 och Städer 2 står kvar som de är planerade ([`resa-mixar-plan.md`](../resa-mixar-plan.md)), så de fyra städerna är med i två mixar.
3. **Flaggorna:** bara Polen och Australien, de två färdiga Gissa flaggan med sina kartor ([`format/kritans-resa-kartan.md`](../../../../format/kritans-resa-kartan.md)).

**Sannas noter på utkast 1 (1/1):** *"change this Puzzle (ice-cream truck"*, *"soemthing else Gissa ljudet (cat)"* och *"Gissa ljudet change to fordon"*. Utkast 2: glassbilen är bytt mot **ryggsäcken** och alla fem Gissa ljudet är **fordon**.

**Ryggsäckspusslet är godkänt av Sanna 1/1** (*"Yes, keep it"*, på frågan om ryggsäcken fungerar i utkast 2). Ordningen, vilka fordon, kepsen och kompassen är Claudes val och inte godkända än. Kartan och Gissa flaggan är prov från 30/12 som hon inte har godkänt än, och fem av de sex resorna ligger under Att granska.

## Ordningen, 35:45 (utkast 2, byggt 2027-01-01)

| Del | Melodi |
|---|---|
| Intro Lilla Kritan, "Städer och länder", blå | |
| **Stockholm** (127) | Stockholm |
| pussel **ryggsäcken**, ljud **bussen**, **kartan: Polen** | |
| **Polen** (141) | Landet |
| **Gissa flaggan: Polen**, ljud **tåget** | |
| **Paris** (124) | Paris |
| pussel **kepsen**, ljud **cykeln** | |
| **London** (134) | Staden |
| pussel **kompassen**, ljud **bilen**, **kartan: Australien** | |
| **Australien** (138) | Varm (förslag, inte vald) |
| **Gissa flaggan: Australien**, ljud **flygplanet** | |
| **Tokyo** (129), hela filmen med resans prenumerera-kort | Tokyo |

Tre pussel, fem Gissa ljudet, två kartor och två Gissa flaggan. Ingen Gissa teckningen (Sanna nämnde den inte). Varje mellanrum har två eller tre inslag.

## Varför så

- **Börjar hemma och åker längre och längre bort:** Stockholm, Polen över havet, Paris, London, Australien på andra sidan jorden, och Tokyo sist med körsbärsblommorna som lugnt slut (som i Städer 1).
- **Kartan ligger sist i mellanrummet**, direkt före landets bussintro, och **Gissa flaggan först** i mellanrummet efter resan (receptet). På Australiens karta sitter Polens flagga kvar.
- **Länderna ligger på plats 2 och 5**, med två städer emellan, så att kartorna och flaggorna sprids ut.
- **Alla Gissa ljudet är fordon** (Sanna 1/1): bussen efter Stockholm, tåget efter Polens tåg, cykeln efter Paris, bilen efter London och flygplanet före Tokyo. Klippen är de vanliga ur `gissa-ljudet-v2/klipp` och finns också i Fordon-mixen. Båten valdes bort, den är med i resa-mixen.
- **Pusslen är tre saker att ha med på resan:** ryggsäcken, kepsen (efter baskern i Paris) och kompassen (före kartan till Australien). Kepsen och kompassen finns inte i rekvisitan, pusslen, teckningarna eller resorna. Ryggsäcken är en ny bild i orange, blått och grönt, inte den gröna i `assets/rekvisita/ryggsack/`. Jordgloben och spårvagnen valdes bort: jordgloben är redan ett pussel, och mixen har redan tunnelbanan och två tåg.
- **Pusslet ligger aldrig sist** i ett mellanrum, så att jublet klingar ut över nästa klipp.

## Pusslen

Manus och snitt: [`manus.md`](manus.md). Bilderna ur Flow (Nano Banana 2.1, 0 krediter, ryggsäcken som stilreferens, samma prompt som Städer 2) ligger i `assets/rekvisita/stader-lander-mix/`. Datan står i `produktion/youtube/pussel/pusseldata.py` (filmerna `pussel-lander-1` till `-3`).

## Så klipps den

Samma recept som [`resa-mix`](../resa-mix/plan.md): `spel.sh` gör mellanrummen (`kallor/spel-1` … `-5.mp4`), sedan `../scenmix.sh stader-lander-mix`.

- De fem första resorna slutar på gruppbilden, efter *"Hej då, Stockholm!"* och före nallens närbild. *"Och hej då, nallen! Vi ses!"* hörs bara i Tokyo.

| Resa | Fil | Klippet till nallen (mätt i bild 1/1) | Mixen klipper |
|---|---|---|---|
| 127 | `avsnitt-127-forhandsvisning.mp4` (29/12) | 303,20 | 303,0 |
| 141 | `avsnitt-141-forhandsvisning.mp4` (30/12) | 295,33 | 295,1 |
| 124 | `avsnitt-124-forhandsvisning.mp4` (29/12) | 276,93 | 276,7 |
| 134 | `avsnitt-134-forhandsvisning.mp4` (30/12) | 294,70 | 294,5 |
| 138 | `avsnitt-138-forhandsvisning.mp4` (31/12, ur arbetskopian `rest-138`, kopierad till `kallor/`) | 294,23 | 294,0 |

- **127:s gamla klippunkt (299,77 i Städer 1:s plan) stämmer inte** med filmen från 29/12: där klipper bilden *till* gruppbilden 299,20 och *"Hej då, Stockholm!"* sägs 300,0–301,0. Städer 1 fick samma rättning i sitt utkast 1 (2/1).
- **Mät om klippunkterna** när en resa byggs om. Alla utom Tokyo hade öppna noter eller var nya 30–31/12.
- Kartorna och flaggorna byggs i mixens ordning med `ORDNING="polen australien" UT=../../stader-lander-mix/kallor bash produktion/youtube/mix/lander-mix/karta/bygg.sh`.
- Kritövergång mellan resa och mellanrum, raka klipp mellan inslagen. Ett musikspår per mellanrum, `gissa-glad-plockig`.

## Kvar innan den kan släppas

1. Sannas ja till utkastet, till de tre pusslen och till kartan och Gissa flaggan.
2. Sannas ja till resorna. Mixen byggs då om ur de godkända filmerna i full kvalitet (138 och 141 är i halv upplösning nu).
3. Miniatyr och YouTube-text.

## QA på utkast 1 (2027-01-01)

`bash verktyg/qa-film.sh` på `stader-lander-mix-utkast-1.mp4`: längd 2150,6 s, −14,4 LUFS, topp −1,5 dBFS, ingen tystnad över 1,5 s, färgomfång utan anmärkning, boil median 0,0.

Allt som flaggades ligger **inne i resorna**, inte i det nya (spelen, kartan, skarvarna):

| Vad | Var i mixen | Resa, tid i resan |
|---|---|---|
| Stilla bild 3,2 s | 6:52 | 141 Polen, 0:13 |
| Stilla bild 4,2 s | 12:41 | 124 Paris, 0:13 |
| Stilla bild 3,1 s och 4,0 s | 15:58 och 16:15 | 124 Paris, 3:29 och 3:47 |
| Stilla bild 3,8 s | 31:53 | 129 Tokyo, 1:14 |
| Röst tvärt vid klipp | 8:32 | 141 Polen, 1:53 |
| Röst tvärt vid klipp | 20:12 | 134 London, 1:56 |
| Svart 0,8 s och 0,4 s | 35:43 och 35:50 | 129 Tokyo, outrot (som det ska) |

De rättas i resornas egna sessioner och följer med när mixen byggs om ur de godkända filmerna. Alla elva skarvar är tittade på i bild (fyra bilder per skarv). **Ingen har lyssnat på ljudet.**

**Utkast 2** (`stader-lander-mix-utkast-2.mp4`, 2145,3 s): −14,4 LUFS, topp −1,5 dBFS, ingen tystnad över 1,5 s. De åtta skarvarna runt de ombyggda mellanrummen 1–4 och skarvarna inne i dem är tittade på i bild, och ryggsäckspusslet på ett eget kontaktark. Hela `qa-film.sh` kördes inte om: resorna är desamma som i utkast 1 och ligger bara 1–6 s tidigare. **Ingen har lyssnat på ljudet.**

Utkast 2 ligger under Att granska på feedbacksidan som `mix-stader-lander`. Utkast 1 (`stader-lander-mix-utkast-1.mp4`, 775 MB) ligger kvar tills utkast 2 är godkänt.

## Miniatyren (2027-01-01, förslag, inte godkänd)

Sanna 1/1: *"make the thumbnail"*. Samma uppställning som resa-mixen: strimman i introts blå (`#2E78D2`), **Städer och [länder]**, etiketten *Djur och flaggor*, 36 min, och fyra rutor med var sitt djur ur resorna runt nallen i bussfönstret: pelikanen (London), katten (Paris), visenten (Polen) och koalan (Australien).

- Porträtten är nya Flow-bilder (Nano Banana 2.1, 0 krediter, två varianter var) med resornas egna dockor som förlaga och 128:s hjälte som stilreferens: `thumbnail/flow/`. Sätts ihop med `python3 produktion/youtube/mix/stader-lander-mix/thumbnail/hjalte.py`, renderas med `node verktyg/miniatyr-render.mjs stader-lander-mix`.
- **Bävern (Stockholm) valdes bort:** framifrån liknar den nallen i mitten. Pelikanen kom in i stället. Stockholm och Tokyo har ingen ruta.
- Pelikanen står uppe till vänster, där huvudet går fritt från etiketten. Koalan står nere till höger med ansiktet ovanför YouTubes tidsbricka.
- Bilden ligger som stillbild på kortet `mix-stader-lander` på feedbacksidan.
