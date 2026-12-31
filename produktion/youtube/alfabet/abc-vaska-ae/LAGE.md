# Läget för ABC väska Ä

## Börja här (31/12)

**Läge: förhandsvisning med Malins röst, väntar på Sanna.** Filmen: `../abc-vaska/ae/film/abc-vaska-ae-rost-snabb.mp4` (4:46, 285,6 s), på feedbacksidan som `ABC-ä4` (Att granska). Den förra, före omtagningen av *äppelkaka*, ligger i `film/aldre/`. Inget är committat.

- [x] `manus.md`, `rost.txt` (60 repliker, 1 056 tecken), `bilder.md`, `ljud.md`
- [x] plommonlila väska och alla Flow-bilder (0 krediter), urklipp med `skript/klipp.py`
- [x] den lilla älgen: bilden görs ur riggen med `skript/liten-alg.py`
- [x] scenen `../abc-vaska/ae/src/film.rs`, handmått, grepp, stillbilder
- [x] motorn: `jamfor.py` slutar med *18 av 18 lika*
- [x] utkast (`bash ae/utkast.sh` från `../abc-vaska/`), `qa-film.sh`, täta bilder
- [x] oberoende granskning
- [ ] Sannas ja till utkastet
- [x] Malins röst (Sanna 31/12: *"Record Malin's 60 lines … in ElevenLabs v4"*): sex hela tagningar med `skript/spela-in.py`, **1 687 tecken** med taggar och radbrytningar, plus omtagningen av *äppelkaka* på 182 tecken. Totalt **1 869 tecken**. Tiderna efter rösten, älgens ljud i hennes pauser, nytt utkast, `qa-film.sh` tom efter kolon
- [x] *äppelkaka* omtagen (Sanna 31/12: *"Retake those lines"*): rad 15, 38 och 53 ur tagning 7
- [ ] slutet (`avslut.sh`), slutrendering, miniatyr, `youtube.md`

## Det som är nytt mot de andra bokstäverna

Ä är seriens sista film och älgens egen bokstav. Fyra saker finns bara här:

- **Den lilla älgen** är samma rigg som älgen, i 60 %, utan hatt (`rita_liten` i `film.rs`). Kritan ritar dess kontur, och när den fylls i tar riggen över, så att den kan skutta, vinka, tugga, balansera påsen och sätta sig. Motorns stilla bild av det ritade är avstängd i den här filmen (`ritad_syns`). Bilden kritan fyller i (`assets/karaktarer/algen-ella/liten/alg-liten.png`) är en bildruta ur riggen, så att de är exakt lika. **Ändras riggen eller måtten `LS`, `LX`, `LF`: kör `skript/liten-alg.py` och sedan `motor/bygg-media.py ae`.**
- **Ä:et gör saker själv:** det får en tredje prick (ärtan), och det åker ner och tar en tugga ur kakan. Motorn fick två nya tal för det i märkets min, `dx` (åt sidan) och `mun` (gapar och tuggar).
- **Dockan stannar hemma** och står kvar vid väggen i resten av hemmadelen. Älgen går framför den när den går ut och in: dockan står längre in.
- **Ägget** är undantaget från planen (ägg fanns redan i ABC recept 3): här är det ett skämt, älgen sätter sig på det, och framme gör den lilla älgen likadant.

## Motorn (filer som delas med de andra bokstäverna)

Tillägg, alla med ett utgångsläge som ger samma film som förut:

- `motor/src/lib.rs`: `Min.dx` och `Min.mun`, `Bokstav::ritad_syns`, och `HORN` (märkets plats) är synlig för bokstäverna.
- `motor/src/market.rs`: märket flyttas med `dx` och gapar med `mun`.
- `motor/src/scen.rs`: det ritade visas bara om `ritad_syns` säger ja.
- `motor/mat-hand.py`: mäter i `d`-slaget när bokstaven saknar `e`-slag för en sak (Ä har inget för 4 och 5).

Greppregeln från 30/12 (`qa-grepp.py`, `hel_arm`) ligger i en annan gren och är inte sammanslagen hit. Ä:s fem grepp klarade kontrollen när den kördes härifrån.

## Val som avviker från planen

- **Plommon, inte korall.** Korallen låg för nära P:s röda och V:s orange, och kakan och påsen försvann mot den.
- **Kakan och ägget flyger högt.** De går över älgens horn i en platt båge och rakt ner (`hoppar(…, over: true)`), inte förbi ansiktet.
- **Påsen kastas en gång**, till den lilla älgens huvud.
- **Vid stubben sätter sig älgen**, och den lilla älgen hoppar upp bakom kakans kant. Figurerna kan inte böja sig, och en figur framifrån täcker det den biter i: därför ritas den lilla älgen bakom stubben och kakan i `g5`, och står då lite längre in.
- **Tuggorna är större än Ä:ets** (`TUGGOR` i `skript/klipp.py`), så att de syns i gläntans vida bild.

## Granskningen 31/12

En oberoende granskare gick igenom utkastet bild för bild. Rättat efter den: älgens högra arm försvann i `4x` (vid 4° ligger armen bakom kroppen, nu går den tillbaka till vilan), kakans siluett visade hacket redan i `1h` (nu syns bara äggets siluett, från `5q`, som i manus), klöven låg kvar över dockans ansikte i `3g` (älgen går nu så fort dockan står), ägget gömdes bakom kroppen när älgen gick tillbaka i `5x` (lyfter klart stående), den lilla älgen vinkade inte i `h2`, hatten lyftes för lite i `3x`, dansen efter kakan (`2i`) är struken, och Malins rader i `g5` och `g6` kommer efter handlingen.

Kvar att tycka till om, inte rättat:

- **Tuggorna i `g5`:** kakan täcker den lilla älgens mun och en del av den storas ansikte i själva tuggan. Det följer av att figurerna inte kan böja sig (se ovan).
- **Kortet i `h1`:** den lilla älgen är den minsta bilden på kortet (motorns plats för det ritade är 165 px hög).
- **Ägget i lyftet (`5x`, ca 2:55):** när älgen lyfter ägget från golvet skyms ägget ca 0,2 s bakom älgens kind. Den raka armen ligger bakom den runda kroppen i låga vinklar (samma sak som när vänsterarmen är borta ett ögonblick i `4x`, mellan balansen och fångsten).
- **Ä-märket:** när älgen går ut och in till vänster passerar hatt och sak bakom märket, som i de andra bokstäverna.

## Rösten 31/12

- **Inspelat:** tagning 1–6 (rad 1–12, 13–17, 18–23, 24–32, 33–50, 51–60) i `produktion/ljud-original/roster/alfabet/abc-vaska-ae/`, delade med `verktyg/dela-tagning.py` till `assets/ljud/roster/alfabet/abc-vaska-ae/` (60 filer, −3 dBFS). Whisper hör manuset i de hela tagningarna och i den färdiga filmen. Ingen människa har lyssnat.
- ***Äppelkaka* är omtagen** (Sannas ja 31/12, tagning 7, 182 tecken). I första inspelningen skrev whisper *"ättelkaka"* i rad 38 och 53, och en fonemmodell hörde ett t i rad 15 och 53: samma fel som *nappen* i N (*app* blir *att*). Tagning 7 har de tre raderna två gånger var, rad 53 en gång mellan *Ärtor* och *Ärtpåse*. Whisper hör *äppelkaka* i alla sex och fonemmodellen ett p eller b i alla. Det första försöket av varje rad ligger i filmen (`15-en-appelkaka`, `38-nu-blir-det-appelkaka`, `53-appelkaka`), nästan lika långa som de gamla, så inga tider är flyttade. De utbytta filerna ligger i `produktion/ljud-original/roster/alfabet/abc-vaska-ae/bytta/`. Ingen människa har lyssnat på de nya.
- **Lyssna också på:** `51-bokstaven-ae-lugn` | `52-artor` (snittet flyttat 0,3 s av delningen), `59-hej-da-algarna` (whisper hör *"Eliana"* i den lösa filen, rätt i tagningen och filmen, som i A, S, G och T) och `60-hej-da-ae`.
- **Tiderna** (`motor/rost-ratta.py ae`, sedan för hand): `2f`, `4h`, `5d`, `f2`, `g2`, `g5`, `g6`, `g7` och `h1` är längre, filmen gick från 4:39 till 4:46. Uppräkningen i `h1` följer motorns takt, 1,2 s per ord, så pausen där är under 0,6 s (som i de andra bokstäverna).
- **Flyttat så att älgens läten, fnissen och tuggljuden ligger i Malins pauser** (minst 0,2 s från rösten), med rörelsen där den hör ihop med ljudet:
  - `2x`: *"Vem tog en bit?"* kommer efter älgens flämtning, medan älgen letar.
  - `3x`: hihi och fniss efter *"Samma hatt!"*. `boing-2` struket.
  - `3g`: *"Dockan får stanna hemma."* efter sucken.
  - `4b`, `4x`, `4h`: rasslet runt replikerna. I väskan ett kort rassel vid landningen och motorns ton (`landljud` för påsen är borttaget, det var 1,5 s långt).
  - `5x`: gunget (`vick-1`) efter *"Vad sitter älgen på?"*. `5d`: fnisset efter *"Älgen är ingen höna!"*.
  - `f2`: Ä:et säger nej och skakar av sig ärtan efter *"Tre prickar igen!"* (`NEJ2`, `GLIPA`).
  - `g2`: kakan hoppar och landar, älgens *ooo* i luften, sedan *"Nu blir det äppelkaka!"*. Letandet och den ledsna minen 1,1 s senare.
  - `g4`: *"En liten älg!"* efter Ä:ets ton.
  - `g5`: tuggorna 0,9 s senare, efter *"Älgarna delar på kakan."* (`LBIT`, `SBIT`), älgens mums efter Malins.
  - `g6`: kastet 0,6 s senare, efter *"Älgen kastar ärtpåsen."* (`PKAST`), *"Den landar på huvudet!"* efter rasslet, fnisset efter repliken.
  - `g7`: älgens skratt efter *"Titta! Den lilla älgen sitter på ägget!"*.
- **Två av älgens ljud är strukna** (`hmm` i `5x`, `hihi` i `5d`): nio kvar, sju stämningsljud och två hej. Kartan säger 5–8.
- **Kvar under rösten:** motorns egna ljud, som i alla bokstäver (kritan som ritar, jublet vid *"Ja!"* och *"Framme!"*, Ä:ets toner, poppen i `h1`), och tre mjuka, korta skuttljud (`g4`, `f3`) plus gunget i `g7` (styrka 0,2). Listan över vad som ligger över rösten görs med `abc_vaska_ae ljud` (motorns nya utskrift, se `../abc-vaska/MOTORN-KLAR.md`) mot röstfilernas tider.
- **Delade filer som rördes:** `motor/rost-tider.py` (tål nu en bokstav med två tecken, `ae`) och `motor/src/film.rs` (kommandot `ljud`). Ingen av dem ändrar någon film. `motor/jamfor.py` är inte körd om efter de två.
- **Tittat på** (täta bilder, 6/s): `2x`, `5d`, `f2`, `g2`, `g5`, `g6` och `g7`: rörelsen följer ljudet, inget går genom något. Inte tittat på i täta bilder efter flytten: `3x`, `3g`, `4h`, `h1` (där flyttades bara repliker och ljud, inte rörelse, utom fnisset i `3x`).
- **Efter omtagningen:** filmen renderad om (bara ljudet är nytt), `qa-film.sh` tom efter kolon, loggen ren, whisper hör *äppelkaka* på alla tre ställena i filmen, uppladdad som `ABC-ä4`.
- **Ljudnivå:** −20,0 LUFS, topp −4,8 dBFS (K låg på ca −20).
- **`skript/liten-alg.py` är inte körd om.** Bilden tas vid `g6` + 3,42 s (`AE_STILL` i `film.rs`). Kastet börjar nu vid 3,4 s: se över den tiden om bilden görs om.

## Ljud

Inga nya ljud. Den lilla älgen har inget eget läte: ett ljusare hej vore ett nytt ljud, se `ljud.md`.
