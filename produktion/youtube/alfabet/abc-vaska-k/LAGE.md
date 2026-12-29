# Läget för ABC väska K

Manus, röstrader och bildnoter ligger i [`../packa-k/`](../packa-k/), koden i [`../abc-vaska/k/`](../abc-vaska/k/).

## Sannas tre anteckningar 29/12, andra omgången

Filmen: `film/abc-vaska-k-rost-snabb-4.mp4` (5:01, förut 5:28). Den förra ligger i `film/aldre/`.

- **Tempot** (*"add a bit more faster pacing overall"*): 27 s bort ur väntan i slagen. Malins röst är inte snabbare. Gisspausen efter *"Börjar … på K?"* är 2,5 s (förut 2,9), landningen i väskan 3,2 s (3,8), dansen efter 2,0 s (2,8), tuggorna 1,7 s (1,95). Bara `k/src/film.rs`, motorn och de andra bokstäverna är orörda.
- **0:10** (förut 0:20 i anteckningen): *"Då måste vi packa väskan!"* i stället för *"Väskan är tom."* Älgen svarar med *aha* och en nick i stället för *oj* och en huvudskakning.
- **Prasslet** (`3b`, nu 1:46): `prassel-tyg.mp3` låg där men var nästan tyst (topp −25 dB). Nu `prassel-tyg-1`, starkare, i `3b`, `3x` och `3g`. Det prasslar först, sedan frågar Malin, och så prasslar det igen. B (`3c`) och P (`g8`) använder fortfarande den svaga filen.

**De sex sista replikerna är inspelade 29/12** (Sanna: *"ja"*): de fem i tabellen nedan och `a2` [happy] Då måste vi packa väskan! En tagning på 166 tecken, Malin, v4, delad med `verktyg/dela-tagning.py` till fil 62 till 67, tillagda sist i `rost.txt`. Ingen textremsa är kvar. Tiderna i `a2`, `2x`, `2z`, `x2` och `n1` är flyttade efter de riktiga längderna: älgens *aha*, magens *kurr* och snarkningen kommer efter Malins ord. 

**Slutet är på** (Sanna 29/12: *"lägg samma slut på K också"*, som T): `h2` är 6,6 s (förut 5,8), och `avslut.sh k … --mitt 1244,575` lägger kritövergången till skogen (3:55), kritcirkeln och prenumerera-kortet. Filmen: `film/abc-vaska-k-rost-snabb-5-klar.mp4` (5:10 med kortet). `qa-film.sh` utan anmärkning, −15,1 LUFS. Ingen har lyssnat. Förhandsvisning, inte slutrenderad. Reservtagningar av fem repliker: `produktion/ljud-original/roster/alfabet/abc-vaska-k/reserv-*.mp3`.

**Kopiera inte `ROST`-listan ur `rost-tider.py` rakt av:** den föreslår 05 i stället för 58 och *"Hej då, älgen!"* i stället för *"Hej då, K!"* (61) i `h1`/`h2`.

## Sannas anteckningar 29/12 rättade

Bygger på provet från samma dag (älgens hej, nallen i väskan, klockan som gissning), som nu är med i hela filmen.

- **Öppningen** (0:08, *"need elk sayig hej, and reply more to malin in the beginning"*): `a1` hej-ljud, stor vink och ett litet skutt efter *"Hej, älgen!"*. `a2`: lampan blinkar två gånger, älgen nickar, *ooo* efter *"Älgen ska sova i skogen!"*, och *oj* med en huvudskakning åt *"Väskan är tom."* (ersatt, se ovan) `a4`: nick och *aha* åt regeln. `h2`: samma hej-ljud efter *"Hej då, älgen!"*.
- **Korven** (1:23, *"älgen kanske får äta en korv om den är hungrig, och lägga ner en till korv tll väskan"*): kurret är nu orsaken till ätandet, ett skämt i två steg. `2x` längtar och nickar, `2y` äter upp korven i tre tuggor (den blir kortare för varje), *mums*, `2z` *oj*, hämtar en till. Den nya hamnar i väskan.
- **Nallens tråd:** bredvid väskan från början, borta (`4q`), i väskan (`x1`), i famnen och ner igen (`x2`), upp i famnen före avfärden (`p1`), i famnen i skogen, i sömnen, på morgonen och vid hej då. När älgen ligger hålls den av höger arm (`NALLE_LIGG`): vänster är riggens sovarm.
- **Struket ur filmen, inspelat och kvar på disk:** 17 *Börjar korv på Kå?* (K:et svarar själv, receptets *Mer gissa, mindre lära*, så att slingan inte blir för lång) och 26 *Vad fattas här?* (redan i provet).

**Fem nya repliker** (inspelade senare samma dag, se ovan):

| Slag | Replik |
|---|---|
| `2x` | [curious] Är älgen hungrig? |
| `2z` | [happy] En korv till! |
| `x1` | [curious] Vem gömmer sig i väskan? |
| `x2` | [happy] Nallen! |
| `n1` | [softly] God natt, nallen. |

**Filmen:** `film/abc-vaska-k-rost-snabb-3.mp4` (5:28, förut 4:49), upplagd som `ABC-k4` under *Att granska* 29/12, båda anteckningarna avbockade. `qa-film.sh` utan anmärkning, 0 `Compilation took longer`, täta bilder (6/s) runt varje ändrad rörelse. Den förra ligger i `film/aldre/`.

**Inte kontrollerat:** ingen har lyssnat på ljudet. Tightast är `h2`: hej-ljudet börjar 0,25 s efter *"Hej då, älgen!"* och slutar 0,22 s före *"Hej då, K!"*. Inte committat.

## Sannas punkt 26/12 rättad i koden (kl. 13)

*"improve sleeping position and kudde, use the madrass bed kudde"* (4:19).

- **Kudden:** golvkudden, `assets/rekvisita/golvkudde/cut/golvkudde.png`, samma tjocka madrass som älgen sover på i 109 (Sanna 24/12: *"maybe sleep on big pillow madrass bed"*). Ingen annan ABC väska har en madrass. Den vanliga kudden är kvar i handen, i väskan och i samlingen. I skogen flyger den ur väskan, landar och pöser upp till golvkudden på ca 0,3 s (`g6`).
- **Sovställningen:** älgen ligger helt på sidan (`LIGG`) och huvudet vilar på madrassen. Förut lutade den 76 grader och balanserade på en smal kudde med huvudet i luften. Gäller `g7`, `n1` och uppvaknandet i `g8`.
- Älgen hoppar upp längre från vänster, och kartan på marken ligger 50 px längre åt höger, så att madrassen får plats.
- Repliker, tider och ljud är oförändrade. `k/bilder.py` har en ny rad som hämtar golvkudden, och `k/media/golvkudde.png` är ny.

**Bilder:** [`fore-efter-26-dec.jpg`](fore-efter-26-dec.jpg) (före ur filmen, efter ur koden) och [`tata-26-dec.jpg`](tata-26-dec.jpg) (6 per sekund runt rörelserna).

**Renderad sedan dess** (`film/abc-vaska-k-rost-snabb-3.mp4`, 29/12). Så renderas en ny snabb film, från repots rot:

```bash
mkdir -p produktion/youtube/alfabet/abc-vaska/k/film && cd produktion/youtube/alfabet/abc-vaska/k && CARGO_INCREMENTAL=0 bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-k-snabb.mp4 > film/render.log 2>&1
```

Kör sedan `bash verktyg/qa-film.sh` på filmen och sök efter `Compilation took longer` i `film/render.log` (finns raden: rendera om).
