# Gissa ljudet: djur och fordon (plan, Sanna valde A 2026-12-17)

Ur USA-researchen 17/12 (`kanal-en/usa-research-2026-12-17.md`, idé 10). Lägst prioritet. Bara formatet är lånat.

**Formatet:** Gissa teckningen-Shortsen i mixläget med ljudet först (`render.mjs --liggande --mix --ljudforst`, `?ljudforst` i `gissa.js`):
tomt papper, kritan väntar och gungar → lätet → *"Hör du?"* → lätet igen → *"Vem låter så?"* → kritan ritar (ledtrådarna, utan *"Vad blir det?"*) → gisspaus → svaret → säga-raden → lätet → den blir levande. Ca 32 s per sak (kon: 24,4 s → 31,9 s).

**Ordning:** del 1 med djuren (ko, gris, får, häst, höna, anka, katt, hund, groda, mus, bi, uggla), del 2 med fordonen (traktor, bil, buss, tåg, båt, flygplan, cykel, sist med hej då). 19 saker, ca 10,5 min med intro och outro. Ekorren (lånat ljud), igelkotten (svårt att gissa på) och brandbilen (sirenen är för skarp utan bild) är inte med, inte heller påfågeln och raketen (inte godkända på svenska, ingen engelska än; kan läggas till sedan).

## Kvar
1. ~~Röst~~ inspelad 17/12 (eleven_v4). sv hor-du-1 kan låta som "Hör du!" (whisper); tagning b i `ljud/`.
2. ~~Ugglan~~ redan löst: `ljudniva.json` byter uggla-1 mot det nära uggla-4.
4. Rendera 19 Shorts × sv/en med `--ljudforst` (sista med `--sist`), `srt.mjs --mix --ljudforst`, rendera intro/outro (`intro/`: "Gissa ljudet", "Djur och fordon"; kolla att titeln får plats), sedan `satt-ihop.sh`. Slutrendering i molnet om datorn är upptagen.

**fframes och v2-bilder (Sanna 2026-12-18: *"rebuild in rust and more v2 images"*):** 14 av 19 saker är ombyggda i Rust (`fframes/`, se README) med v2-bilderna; de gamla three.js-filmerna ligger i varje saks `aldre/*-threejs.mp4` och mixen i `aldre/`. Fåret är `lamm-fyra`-riggen (Sanna: *"update sheep"*). Mixen (sv) ligger på feedbacksidan, status granska, 18/12 13:35.

## Att göra (läge 2026-12-18 kväll)
Anka, bi och tåg har nya bilder (Sannas Flow-bilder, Nano Banana 2.1): `assets/rekvisita/{anka,bi,tag}-v2/` (original + urklipp, grå bakgrund bortklippt). De ligger i `prep.py` (`SAKER`: ögon mätta, biet med `ogonvita`, tågets hjul som `hjulklipp`) och `lib.rs` (`sak_info` för alla fem, ny rörelse `Flyta` för bi och båt, `Flyga` med ljud för ugglan). Bygget går, strips i `fframes/prov/tre.jpg`.
1. ~~**Färgerna i teckningen**~~ klart 18/12 kväll: `kluster=5` för biet och tåget, biet med `bas` (orange fyllning, bruna ränder som fläckar; biet har mer brunt än orange). Strips i `fframes/prov/bi-tag.jpg`. Förut: för bilder i en enda del (biet, tåget): fyllningen blir medianen av alla färger (biet mörkbrunt, tåget grått) och bara 3 kluster blir fläckar, så tågets blå panna och röda skorsten saknas. Ändra i `prep.py` (raderna med `k = 3 if len(px) > 3000` och `farg = np.median(...)`): fler kluster (ca 5) när delen är ensam, basfyllningen = största klustrets färg, och fläckarna per färg. Kör om `python3 prep.py anka bi tag` och kolla strips (ankan ser redan bra ut).
2. **Uggla och båt** saknar bilder: Sanna gjorde bara tåg, anka och bi. Flow-jobben för uggla och båt i projektet `gissa-ljudet-v2` misslyckades (usage limit). Be Sanna om dem eller försök igen; lägg till i `SAKER` som de andra (ugglan: ögon i de tomma ögonskivorna; båten: `riktning=1`, inga hjul).
3. ~~Klart för anka, bi och tåg~~ (renderade 18/12 18:33, mixen 18:38, sv 10:14 och en 11:24 på feedbacksidan). Kvar för uggla och båt när bilderna finns: lägg till dem i `SAKER` i `fframes/prep.py` och i `SAKER`-raden i `fframes/rendera.sh` (`mapp()` har dem redan), kör `bash produktion/youtube/mix/gissa-ljudet-liggande/fframes/rendera.sh uggla bat`.
4. `bash verktyg/rendera-plats.sh produktion/youtube/mix/gissa-ljudet-liggande/satt-ihop.sh`, `bash verktyg/qa-film.sh` på mixen (boil-flaggan på cykeln 9:51–9:55 är känd: täta svarta hjulklotter, boilen är rätt 2,5 px), sedan `python3 verktyg/feedback.py video MIX-gissa-ljudet produktion/youtube/mix/gissa-ljudet-liggande/gissa-ljudet-liggande.mp4 --status granska` och länka feedbacksidan.

**Titlar:** `Guess the Animal Sound! 🐄🚂 | 10 Min Toddler Learning Video | Tiny Crayon TV` · `Gissa ljudet! 🐄🚂 | Djur och fordon för små barn | lilla kritan`
