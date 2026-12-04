# Ljudeffekter

Alla effekter i filmerna ligger här, en mapp per ljud: `<namn>/<namn>-N.m4a`. Samma händelse har alltid samma ljud (se `format/overgangar-och-maner.md`). Varianterna är olika tagningar av samma ljud; `kit.ljud(namn, t)` i scenerna tar dem i tur och ordning så att upprepade tut inte låter likadant.

Lägger du till ett ljud: ny mapp med filerna numrerade från 1, en rad i tabellen här, och antalet i `LJUDFILER` i avsnittets `scener/kit.js`. Ljud som står i kit men saknar mapp blir tysta, inte fel.

**Hitta och återanvänd:** [ljudkartan](../../../verktyg/ljudkarta.html) listar varje mapp med uppspelning, längd, "används när" och vilka avsnitt som använder ljudet, och visar mappar som saknar rad här (bygg om med `python3 verktyg/ljudkarta.py`). [Djurens känsloljud](kanslor.md) är tabellen djur × känsla (hej, hej då, hmm, fniss, oj, mums, glad, ledsen) med kompisljud som alla djur kan dela och luckorna.

## Kritan och ramen

| Ljud | Tagningar | Längd | Används när |
|---|---|---|---|
| `skrrrrt-lang` | 4 | 3 s | kritan ritar långa drag (kanten, spiralen), kritsvepet |
| `krita-ritar` | 8 | 4 s | kritan ritar lugnt och länge (konturen i ritintrot); lugnare och mjukare än `skrrrrt-lang`. Två tagningar efter varandra med en halv sekunds övertoning i stället för en loop. 1–4 är långsamma drag, 5–8 lite rappare. ElevenLabs SFX 2026-11-09, originalen i `produktion/ljud-original/effekter/krita-ritar/` |
| `skrrrrt-kort` | 4 | 1 s | ett kort kritdrag (navet, en prick) |
| `swoosh` | 4 | 2 s | zoom in i teckningen och ut till papperet, något glider in i bild |
| `pling` | 4 | 2 s | något nytt dyker upp, "ta-da", logotypen är klar |
| `pop` | 4 | 0,5 s | saker poppar fram, en bokstav i taget i titeln |
| `plupp` | 5 | 2 s | något ramlar ner (glassen i tassen) |
| `ding` | 4 | 0,4–1 s | en liten klocka, en sak är på plats |
| `glitter` | 4 | 0,7–1 s | glitter och stjärnor |
| `glimt` | 2 | 2,2 s | ett mjukt klockspel, något blänker (stjärnor på regnbågen, västen och flaggan i 006), ur `chime-2` och `chime-4` i `produktion/sfx/new/` |
| `studs` | 4 | 0,45 s | en liten mjuk studs (apelsinen skuttar i korgen i 006), ur `ball-soft-3` |
| `klistra` | 2 | 0,1–0,4 s | kritan klistrar fast en bit |
| `klapp` | 2 | 0,1–0,3 s | en handklapp (dansen i 005) |
| `elefant-trut` | 3 | 1–1,5 s | elefanten trumpetar, lite ljusare och mjukare än ett riktigt trumpetande (Kritans ABC E). 1 ur [Elephant voice - trumpeting](https://commons.wikimedia.org/wiki/File:Elephant_voice_-_trumpeting.ogg), தகவலுழவன், CC0; 2 ur [Elephant Trumpets Growls](https://freesound.org/people/D.jones/sounds/527845), D.jones, CC0; 3 ur [R01-34-Elephant trumpet](https://freesound.org/people/craigsmith/sounds/479814), craigsmith, CC0. Tonhöjd +12 %, diskanten dämpad (Openverse 2026-11-21). Ännu ej lyssnade |
| `knack` | 3 | 0,25 s | någon knackar på en dörr, ett knack per fil (julkalendern lucka 13). Ur [wood_knock.wav](https://freesound.org/people/110110010/sounds/66397), 110110010, CC0 (Openverse 2026-11-12) |
| `klonk` | 1 | 0,4 s | en mjuk träkloss landar, läggs under `plopp` när en kloss går ner i formlådan (053). Ur [Soft hit wooden block and sandish noise](https://freesound.org/people/jorickhoofd/sounds/161593), jorickhoofd, **CC BY 4.0: skriv "Soft hit wooden block by jorickhoofd (freesound.org), CC BY 4.0" i YouTube-texten** (Openverse 2026-11-25) |
| `dunk` | 4 | 0,5–0,8 s | ett stamp (dinon stampar i 005) |
| `boing` | 4 | 2 s | ett hopp |
| `duns` | 4 | 1 s | landningen efter hoppet |
| `plopp` | 1 | 0,5 s | en mjuk tecknad plopp, något sticker upp (groddarna i 014:s refräng) (ElevenLabs 2026-11-06) |
| `puff` | 3 | 0,3–0,4 s | en mjuk, luddig puff, mjukare än `pop` och `plopp`: en ulltuss landar i säcken och ullen växer ut igen (015). Ur [Cotton Thud 6](https://freesound.org/people/rainial.co/sounds/571697), [5](https://freesound.org/people/rainial.co/sounds/571721) och [4](https://freesound.org/people/rainial.co/sounds/571722), rainial.co, dämpade i diskanten, **CC BY 4.0: skriv "Cotton Thud by rainial.co (freesound.org), CC BY 4.0" i YouTube-texten** (Openverse 2026-11-07) |
| `strumpa` | 4 | 0,6 s | en strumpa dras på: ett kort tygdrag och ett litet mjukt knäpp (015, räknas ett, två, tre, fyra). Tygdragen ur [Jacket/Cloth Rustle 2, 10, 4 och 1](https://freesound.org/people/brandondelehoy/sounds/494790), brandondelehoy, CC0; knäppet ur [Dull snap - rubber glove in palm of hand](https://freesound.org/people/Duisterwho/sounds/645240), Duisterwho, CC0 (Openverse 2026-11-07) |
| `rull` | 2 | 2–4 s | 1: en liten ärta rullar över trägolv, loopas (014) (ElevenLabs 2026-11-06). 2: en lätt plastboll rullar på golvet (060, Sanna 28/11: rull-1 lät som ett tungt klot), ur [Plastic ball rolling 2](https://freesound.org/people/giddster/sounds/460174), giddster, **CC BY: skriv "Plastic ball rolling 2 by giddster (freesound.org), CC BY" i YouTube-texten när nr 2 används** (Openverse 2026-11-28) |
| `zipp` | 1 | 0,8 s | ett kort dragkedjedrag (Lova drar upp jackan i 014) (ElevenLabs 2026-11-06) |
| `pip` | 1 | 0,5 s | ett mjukt kycklingpip (Pip i 014) (ElevenLabs 2026-11-06) |
| `prassel-ho` | 1 | 1,3 s | höstacken skakar, några strån faller (Tittut, bondgården) (ElevenLabs 2026-11-06) |
| `prassel-buske` | 1 | 1,1 s | busken skakar (Tittut, skogen och lekplatsen). [The Rustle of a Bush](https://freesound.org/people/Montacue/sounds/178615), Montacue, CC0 (Openverse 2026-11-06) |
| `prassel-gras` | 2 | 1,2–2 s | någon liten dyker in i gräset på kullen (Lova i Tittut på lekplatsen, `PRASSEL.kulle`). ElevenLabs SFX 2026-11-08, prompten i `produktion/youtube/tittut/lekplatsen/leoparden-lova/plan.md`; tystnaden bortklippt, toppen på −14 dBFS (lite mjukare än `prassel-buske`), originalen i `produktion/ljud-original/effekter/prassel-gras/` |
| `prassel-lov` | 1 | 1,3 s | lövhögen prasslar när figuren kommer upp (Tittut, skogen 2). [leafrustle.wav](https://freesound.org/people/j1987/sounds/106131), j1987, CC0 (Openverse 2026-11-06) |
| `prassel-tyg` | 1 | 1,6 s | gardinen och täcket skakar (Tittut, hemma). Första svepet ur [Curtains Textile Texture](https://freesound.org/people/RutgerMuller/sounds/51140), RutgerMuller, CC0 (Openverse 2026-11-06) |

## Fordon

| Ljud | Tagningar | Längd | Används när |
|---|---|---|---|
| `brum` | 7 | 5 s | bussens och bilens motor, loopas medan de kör |
| `tuta-tut` | 5 | 3 s | bussen tutar och hälsar |
| `pschhh` | 5 | 3 s | bussdörren öppnas eller stängs |
| `hjul-gnissel` | 4 | 2 s | bussen stannar |
| `tuff-tuff` | 4 | 10 s | traktorn långt bort |
| `propeller` | 4 | 5 s | flygplanet |
| `mistlur` | 5 | 1–3 s (filen 4 s) | båtens tut i 006: `tuta-tut` en kvart lägre och mjukare (lowpass 3 kHz) |
| `buss/` (047) | 3 + 3 + 3 + 3 + 3 + 3 + 3 + 2 | 0,4–41 s | bussens brum (loopbart), broms, dörr-pschhh, kortläsarpip, blinkers-tick, snöplogens skrap, brodunk och stoppknappens pling i `buss/<ljud>-1..3.m4a`, rekommenderad utan siffra. Provlyssna, källor och licenser i [`buss/README.md`](buss/README.md). Openverse 2026-11-20, CC0 utom blinkers-tick-3 (CC BY). Ännu ej lyssnade och valda |

## Natur och väder

| Ljud | Tagningar | Längd | Används när |
|---|---|---|---|
| `fagelkvitter` | 4 | 25 s | utomhus på dagen, lågt under hela scenen |
| `skogsljud` | 1 | 60 s | skogen: mjuk vind, fågelkvitter och ett lövprassel, går runt utan skarv (Tittut i skogen). Mixad 2026-11-06 av `fagelkvitter` 1, 3, 4, `leaves-3` och filtrerat brunt brus |
| `skog-lugn` | 5 | 23 s | lugn skog: mjukt sus och enstaka fågelkvitter, går runt utan skarv (2 s överblandning), lika starka som `vinterljud-2` (−26,6 LUFS, +14 till +19 dB). 1 har minst fåglar, 3 och 4 mest (tydliga drillar). **1 är mattan i 064** (Sanna 2026-11-30, 0,25), delad i `-1-sus` (under 900 Hz) och `-1-faglar` (resten), som tillsammans är 1:an. **Fåglarna måste tystas där barnet ska gissa på ett pip.** ElevenLabs SFX, Sanna 2026-11-30. Originalen (wav) i iCloud `Ljud/effekter/skog-lugn/` |
| `gardsljud` | 1 | 60 s | bondgården (Tittut), går runt utan skarv. 60 s från 2:36 i [Farmland April NL SHORT 01](https://freesound.org/people/klankbeeld/sounds/185525), klankbeeld, **CC BY 4.0: skriv "Farmland April NL by klankbeeld (freesound.org), CC BY 4.0" i YouTube-texten** (Openverse 2026-11-06) |
| `lekplatsljud` | 1 | 60 s | lekplatsen (Tittut), går runt utan skarv. 60 s från 0:59 i [Quiet Park.wav](https://freesound.org/people/chimerical/sounds/103684), chimerical, CC0 (Openverse 2026-11-06) |
| `vinterljud` | 1 | 60 s | julskogen (Tittut), svag vind i snögranar, går runt utan skarv. 60 s från 0:20 i [pineforest winter NL SHORT](https://freesound.org/people/klankbeeld/sounds/173841), klankbeeld, **CC BY 4.0: skriv "pineforest winter NL by klankbeeld (freesound.org), CC BY 4.0" i YouTube-texten** (Openverse 2026-11-13). Mest bas, hörs knappt i små högtalare: julskogen använder `vinterljud-2` |
| `vinterljud` | 2 | 60 s | julskogen (Tittut, sedan 2026-11-13), mjuk jämn vind, går runt utan skarv. 60 s från 4:10 i [winter wind 01c](https://freesound.org/people/klangfabrik/sounds/117513), klangfabrik, **CC0, ingen kredit** (Openverse 2026-11-13) |
| `bjallror` | 1 | 16 s | julstämning (julkalenderns lucka 6, vardagsrummet): mjuka bjällror utanför fönstret, lågt under hela filmen (`bakljud` i djur.js), går runt utan skarv. 0:19–0:38 ur [sleigh bells recording.7ST fade](https://freesound.org/people/beerbelly38/sounds/550317), beerbelly38, CC0, högpass 120 Hz, lågpass 4,5 kHz, kompressor, −31 LUFS (Openverse 2026-11-13). Originalet i `produktion/ljud-original/effekter/bjallror/` |
| `brasa` | 1 | 49 s | julstämning: en brasa som sprakar jämnt och mjukt, prövades under julkalenderns lucka 9 men togs bort (Sanna: "odd background noise", ingen brasa syns i bild); används inte, går runt utan skarv. Ur [fire crackles](https://freesound.org/people/florianreichelt/sounds/563766), florianreichelt, CC0, högpass 90 Hz, lågpass 3,5 kHz, −30 LUFS (Openverse 2026-11-13). Originalet i `produktion/ljud-original/effekter/brasa/` |
| `hemmaljud` | 1 | 58 s | hemma (Tittut): en klocka tickar i ett tyst rum, går runt utan skarv. [small clock in room](https://freesound.org/people/Yuval/sounds/211192), Yuval, CC0 (Openverse 2026-11-06) |
| `badrumsljud` | 2 | 125–168 s | badrummet (020 Grisen badar): mjukt vatten som skvalpar, svagt rumsljud, lågt under hela badet. 2 är lugnare, utan droppar (−33 LUFS, lågpass 1,8 kHz; Sanna 2026-11-10: "turn down bathroom sound and make it a bit more calm"). 1: Mixad 2026-11-10 (lågpass, kompressor, −30 LUFS) av [Water lapping gurgling under dock 05](https://freesound.org/people/TRP/sounds/574869), TRP, [Water Dripping on Water](https://freesound.org/people/ftpalad/sounds/119938), ftpalad, och [Room Tone - bathroom with vent fan on (fan distant)](https://freesound.org/people/DrDufus/sounds/558239), DrDufus, alla CC0 (Openverse 2026-11-10). Originalen i `produktion/ljud-original/effekter/badrumsljud/` |
| `rumston` | 1 | 240 s | svag, jämn rumston (inget vatten, ingen klocka) under ett tyst rum, 055. Egen: filtrerat rosa brus gjort i ffmpeg (90–700 Hz, −36 LUFS), vol ca 0,5 |
| `raket-start` | 2 | 3,5 s / 5,65 s | 1: eget muller i ffmpeg (brunt brus + stigande sus), används inte längre. 2: Sannas egen raketstart (`produktion/ljud-original/raket-start/rocket-launch-2.wav`, 2026-12-02), klippt 0,15–5,8 s med uttoning, starkast ca 1,6 s in. 071 resan: ss 0,45, vol 0,6, tonas ner före sången |
| `surr` | 4 | 15 s | humlan |
| `fladder` | 4 | 4 s | Fia flaxar förbi |
| `regn-droppar` | 4 | 4–8 s | regnet börjar, enstaka droppar (*plitt-platt*) |
| `regn` | 4 | 30 s | regn, loopas medan molnet är kvar |

## Vatten

| Ljud | Tagningar | Längd | Används när |
|---|---|---|---|
| `plask` | 4 | 0,3–1 s | ett litet plask |
| `plask-stor` | 4 | 2 s | ett stort plask, någon hoppar i sjön |
| `stank` | 4 | 1,5–2,8 s | vatten stänker (kompisarna plaskar på bussen) |
| `simma` | 4 | 3–4 s | simtag |
| `vagor` | 4 | 4–6 s | vattenskvalp under sjöscenerna i 006, loopas lågt: `simma` saktat till 0,8 och mjukare (lowpass 2,2 kHz) |

## Figurernas röster och ljud

Djurrösterna kommer från piloten Lilla Kvack (`produktion/sfx/new/`). Inga ord, bara läten.

| Ljud | Tagningar | Längd | Används när |
|---|---|---|---|
| `kvack` | 4 | 0,4 s | ankan säger kvack |
| `mu` | 4 | 2 s | en riktig ko råmar en gång (Gissa teckningen: kon), ElevenLabs SFX |
| `siren` | 1 | 2,0 s | en svensk brandbil tjuter, tvåtonig och vänlig (brandbilen), Gissa teckningen, ElevenLabs SFX |
| `cykelklocka` | 1 | 2,0 s | en cykelklocka ringer två gånger (cykeln), Gissa teckningen, ElevenLabs SFX |
| `buss-dorr` | 2 | 2,0 s | bussdörren öppnas och stängs med ett pys (bussen), Gissa teckningen, ElevenLabs SFX |
| `pick` | 1 | 1,7 s | en höna pickar i marken (hönan), Gissa teckningen, ElevenLabs SFX |
| `trav` | 1 | 1,8 s | en häst travar några steg (hästen), Gissa teckningen, ElevenLabs SFX |
| `gung-knarr` | 1 | 1,4 s | gungans kedjor knarrar (gungan), Gissa teckningen, ElevenLabs SFX |
| `kluck` | 1 | 1,9 s | **en höna, inte vätska** (vätskan är `klunk`): en riktig höna kacklar (hönan), Gissa teckningen, ElevenLabs SFX |
| `gnagg` | 1 | 1,8 s | en riktig häst gnäggar (hästen), Gissa teckningen, ElevenLabs SFX |
| `mjau` | 1 | 1,4 s | en kattunge säger mjau (katten), Gissa teckningen, ElevenLabs SFX |
| `noff` | 5 | 1,0–1,8 s | en riktig gris grymtar (grisen). 1: Gissa teckningen, ElevenLabs SFX. 2–5: vanliga svar i 020, ur [Pig - Grunt 1–4](https://freesound.org/people/JarredGibb/sounds/233169), JarredGibb, CC0 (Openverse 2026-11-10) |
| `noff-djup` | 1 | 1,9 s | ett djupt, belåtet grymt: grisen är nöjd i badet (020). Ur [Pig - Grunt 5 (deep)](https://freesound.org/people/JarredGibb/sounds/233173), JarredGibb, CC0 (Openverse 2026-11-10) |
| `noff-glad` | 2 | 0,9–1,8 s | ett grymt med ett litet glatt pip: grisen blir glad eller fnissar (020). Ur [Pig - Grunt and Squeal 3 och 4](https://freesound.org/people/JarredGibb/sounds/233176), JarredGibb, CC0 (Openverse 2026-11-10) |
| `fnys` | 9 | 0,4–2 s | grisen fnyser med trynet: nosar, puffar, ett surt fnys (020). 7 är en lång rad fnys. Ur [Pig - Snort 1–6 och 8–10](https://freesound.org/people/JarredGibb/sounds/233147), JarredGibb, CC0 (Openverse 2026-11-10) |
| `noff-sot` | 5 | 0,9–2,3 s | gulligare grisgrymt: samma som `noff-glad` 1–2, `noff` 2–3 och `noff-djup` 1, 3,5 halvtoner upp med tempot kvar och lite tystare (Sanna 2026-11-10: "make gris sounds more cute"). Grisen i 020. Krediter som originalen (JarredGibb, CC0) |
| `noff-titta` | 3 | 0,5–1,0 s | grisen håller fram påsen: "titta!" (043 rad 2, ersätter `noff-visa`). 1: två korta grymt (hm-hm), 2: två små, 3: ett. Riktiga grisgrymt 3,5 halvtoner upp med tempot kvar, som `noff-sot`, topp −3 dBFS. Ur [Pig_Grunt_06](https://freesound.org/people/wwstudioswastaken/sounds/612684) och [Pig_Grunt_03](https://freesound.org/people/wwstudioswastaken/sounds/612678), wwstudioswastaken, CC0 (Openverse 2026-11-20) |
| `fnys-sot` | 4 | 0,4–1,6 s | gulligare fnys: `fnys` 1–4, 3,5 halvtoner upp med tempot kvar och lite tystare. Grisen i 020. Krediter som originalen (JarredGibb, CC0) |
| `vov` | 1 | 2,0 s | en liten glad hund skäller två gånger (hunden), Gissa teckningen, ElevenLabs SFX |
| `vov-babbel` | 6 | 0,9–1,2 s | valpen pratar glatt: hej, tittut och hej då (Tittut hunden). ElevenLabs SFX 2026-11-10, prompter i `produktion/youtube/tittut/ljud-hugo.md` |
| `vov-fniss` | 6 | 0,55–0,8 s | valpen fnissar busigt när han gömmer sig och retas (Tittut hunden). ElevenLabs SFX 2026-11-10 |
| `vov-ja` | 4 | 0,5–0,7 s | valpens glada "ja" när han nickar (Tittut hunden). ElevenLabs SFX 2026-11-10 |
| `smyg` | 7 | 0,1–0,4 s | ett litet pizzicato-tå-steg (6–7: valptassar på trägolv) när en figur smyger (`smyg` i Tittut). ElevenLabs SFX 2026-11-10 |
| `svansvift` | 4 | 0,3–0,8 s | svansen viftar glatt efter tittut (`glad` i Tittut). ElevenLabs SFX 2026-11-10 |
| `nos` | 3 | 1,3 s | valpen nosar snabbt när den kommit fram till gömstället (`smyg` i Tittut). ElevenLabs SFX 2026-11-10 |
| `flamt-valp` | 3 | 1,4 s | valpen flåsar glatt efter hoppet (`glad` i Tittut). ElevenLabs SFX 2026-11-10 |
| `vov-pip` | 3 | 0,15–0,5 s | ett litet glatt vov när valpen poppar upp (`glad` i Tittut). ElevenLabs SFX 2026-11-10 |
| `bat-tut` | 1 | 1,5 s | en liten båt tutar (båten), Gissa teckningen, ElevenLabs SFX |
| `hink-dunk` | 1 | 1,9 s | en plasthink sätts ner i sanden (hinken), Gissa teckningen, ElevenLabs SFX |
| `flygplan` | 1 | 2,0 s | ett litet propellerplan lyfter och flyger iväg (flygplanet), Gissa teckningen, ElevenLabs SFX |
| `tag-tjoff` | 1 | 1,8 s | ett litet ångtåg tuffar och visslar (tåget), Gissa teckningen, ElevenLabs SFX |
| `grav` | 1 | 1,7 s | en leksaksspade gräver i sand (spaden), Gissa teckningen, ElevenLabs SFX |
| `vick` | 1 | 1,6 s | en gungbräda knarrar upp och ner (gungbrädan), Gissa teckningen, ElevenLabs SFX |
| `sand` | 4 | 1,5–2 s | torr sand rinner (hinken, sandlådan, spaden), Gissa teckningen, ElevenLabs SFX. 2–4: små tassar gräver i sandlådan (Lova i Tittut på lekplatsen, 2026-11-08), toppen på −25 dBFS som 1, originalen i `produktion/ljud-original/effekter/sand/` |
| `glid` | 1 | 1,5 s | någon åker ner för en rutschkana (rutschkanan), Gissa teckningen, ElevenLabs SFX |
| `visselpipa-ner` | 1 | 2,4 s | en visselpipa som glider nedåt, någon faller (Mille faller från molnet ner i bilen, 019). Ur [slide_whistle_down_slow_01](https://freesound.org/people/joedeshon/sounds/79673), joedeshon, **CC BY 4.0: skriv "slide_whistle_down_slow_01 by joedeshon (freesound.org), CC BY 4.0" i YouTube-texten** (Openverse 2026-11-09) |
| `visselpipa-upp` | 2 | 1,0–1,4 s | en visselpipa som glider uppåt (1) och upp och ner (2), glassarna hoppar (019). Ur [slide_whistle_up_01](https://freesound.org/people/joedeshon/sounds/79677) och [slide_whistle_up_down_01](https://freesound.org/people/joedeshon/sounds/79683), joedeshon, CC BY 4.0: kreditera |
| `glas-klirr` | 1 | 0,6 s | ett litet milt glasklirr, julkulan går sönder på golvet (julkalendern lucka 7). Ur [Glass Tinkle 4](https://freesound.org/people/FunWithSound/sounds/390735) av FunWithSound, CC0 (via Openverse 2026-11-13), tystnad bortklippt, topp −6 dBFS. Original i `produktion/ljud-original/effekter/glas-klirr/` |
| `skrammel` | 2 | 0,9 s | julpaketet skramlar mjukt och glatt, en leksaksskallra inuti ett gosedjur (julkalendern lucka 24, nallen i paketet). Två bitar ur [Rattle Toy infant stuffet animal_2.L.wav](https://freesound.org/people/AGFX/sounds/42939), AGFX, CC0 (Openverse 2026-11-16): 0,15 s och 0,95 s in, högpass 150 Hz, lågpass 6,5 kHz, utfadning 0,3 s, topp −3 dBFS. Originalet i `produktion/ljud-original/effekter/skrammel/` |
| `kvack-glad` | 4 | 0,6–0,9 s | ankan är glad |
| `kvak` | 4 | 0,4–0,6 s | grodan kväker |
| `kvak-dubbel` | 1 | 0,94 s | grodan är förtjust: `kvak-1` + 0,08 s + `kvak-3`, topp −3 dBFS (062, Sanna 2026-11-27) |
| `kvak-prat` | 1 | 1,5 s | grodan pratar: `kvak-3`, `kvak-1`, `kvak-2` med 0,12 s emellan, topp −3 dBFS (062) |
| `groda-hej` | 3 | 0,5–0,7 s | grodan hälsar: ett pipigt, kväkigt **svenskt "Hej!"** (whisper hör "Hej!" i alla) (062). ElevenLabs Sound Effects v3 2026-11-27, influence 55 %, 3 av 4 tagningar per känsla, tystnaden bortklippt, topp −9 dBFS. Prompterna och vilken tagning som är vilken i `avsnitt/062-sommaren-i-boken/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/groda/`, provlyssna i `avsnitt/062-sommaren-i-boken/ljud/provlyssna-groda-ny.m4a`. Ännu ej lyssnade |
| `groda-fortjust` | 3 | 1,0 s | grodan är förtjust: två studsiga "Kvak! Kvak!" uppåt (062). ElevenLabs Sound Effects v3 2026-11-27, influence 55 %, 3 av 4 tagningar per känsla, tystnaden bortklippt, topp −9 dBFS. Prompterna och vilken tagning som är vilken i `avsnitt/062-sommaren-i-boken/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/groda/`, provlyssna i `avsnitt/062-sommaren-i-boken/ljud/provlyssna-groda-ny.m4a`. Ännu ej lyssnade |
| `groda-fniss` | 3 | 0,9 s | grodan fnissar: en rad små bubbliga kväk (062). ElevenLabs Sound Effects v3 2026-11-27, influence 55 %, 3 av 4 tagningar per känsla, tystnaden bortklippt, topp −9 dBFS. Prompterna och vilken tagning som är vilken i `avsnitt/062-sommaren-i-boken/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/groda/`, provlyssna i `avsnitt/062-sommaren-i-boken/ljud/provlyssna-groda-ny.m4a`. Ännu ej lyssnade |
| `groda-mysig-suck` | 3 | 0,7–0,8 s | grodan suckar mysigt och nöjt med ett lågt sömnigt kväk (062). ElevenLabs Sound Effects v3 2026-11-27, influence 55 %, 3 av 4 tagningar per känsla, tystnaden bortklippt, topp −9 dBFS. Prompterna och vilken tagning som är vilken i `avsnitt/062-sommaren-i-boken/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/groda/`, provlyssna i `avsnitt/062-sommaren-i-boken/ljud/provlyssna-groda-ny.m4a`. Ännu ej lyssnade |
| `groda-nyfiken` | 3 | 0,6–0,7 s | grodan undrar: ett frågande "Kvak?" som går upp på slutet (062). ElevenLabs Sound Effects v3 2026-11-27, influence 55 %, 3 av 4 tagningar per känsla, tystnaden bortklippt, topp −9 dBFS. Prompterna och vilken tagning som är vilken i `avsnitt/062-sommaren-i-boken/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/groda/`, provlyssna i `avsnitt/062-sommaren-i-boken/ljud/provlyssna-groda-ny.m4a`. Ännu ej lyssnade |
| `groda-sur` | 3 | 0,6–0,9 s | grodan är lite sur: ett lågt trumpet "hmpf"-kväk, mjukt, inte argt (062). ElevenLabs Sound Effects v3 2026-11-27, influence 55 %, 3 av 4 tagningar per känsla, tystnaden bortklippt, topp −9 dBFS. Prompterna och vilken tagning som är vilken i `avsnitt/062-sommaren-i-boken/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/groda/`, provlyssna i `avsnitt/062-sommaren-i-boken/ljud/provlyssna-groda-ny.m4a`. Ännu ej lyssnade |
| `groda-prat` | 3 | 0,7–1,2 s | grodan pratar: en liten rad kväk upp och ner, som glatt babbel (062). ElevenLabs Sound Effects v3 2026-11-27, influence 55 %, 3 av 4 tagningar per känsla, tystnaden bortklippt, topp −9 dBFS. Prompterna och vilken tagning som är vilken i `avsnitt/062-sommaren-i-boken/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/groda/`, provlyssna i `avsnitt/062-sommaren-i-boken/ljud/provlyssna-groda-ny.m4a`. Ännu ej lyssnade |
| `groda-hejda` | 3 | 0,9–1,0 s | grodan säger hej då: ett mjukt, kväkigt **svenskt "Hej då!"** (whisper hör "Hej då!" i alla) (062). ElevenLabs Sound Effects v3 2026-11-27, influence 55 %, 3 av 4 tagningar per känsla, tystnaden bortklippt, topp −9 dBFS. Prompterna och vilken tagning som är vilken i `avsnitt/062-sommaren-i-boken/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/groda/`, provlyssna i `avsnitt/062-sommaren-i-boken/ljud/provlyssna-groda-ny.m4a`. Ännu ej lyssnade |
| `ba` | 4 | 3 s | fåret bräker |
| `snark-pip` | 4 | 4 s | någon sover |
| `snark-katt` | 1 | 6,9 s | en katt snarkar mjukt, fyra andetag (leoparden sover, julkalenderns lucka 3 / 040). 1,7–8,6 s ur [Snoring Cat.wav](https://freesound.org/people/lolamadeus/sounds/196255), lolamadeus, CC0, högpass 100 Hz, lågpass 6 kHz, −21,6 LUFS (Openverse 2026-11-19). Originalet i `produktion/ljud-original/effekter/snark-katt/` |
| `bobo` | 5 | 0,6–0,8 s | ett lågt, vänligt "bo bo!" med Nalles nallebjörnsröst, som ett hej då (lejonet säger godnatt i Godnattsagan), ur `teddy-byebye-2` i `produktion/sfx/new/` (Lilla Kvack) |
| `mums` | 4 | 8 s | någon äter glass. Långa tagningar med toppen sent: använd hellre `mums-5`–`8` |
| `slurp` | 2 | 8 s | **tyst, använd inte** (`slurp-1`/`2` toppar på −43/−40 dB). Använd `slurp-3`–`6` |
| `fniss` | 3 | 1,1–1,4 s | **platshållare, använd inte** (syntetiska blipp, 2 KB) |
| `jippi` | 4 | 1–1,8 s | "jippi!", glädje; `jippi-1` börjar mitt i ordet (avklippt), använd `jippi-4` |
| `jubel` | 4 | 5 s | alla jublar i slutet |
| `oj-oj` | 4 | 0,6–1,3 s | "oj oj", förvåning |
| `ooh` | 2 | 1,4 s | "ooh", något fint syns |
| `wiii` | 2 | 1,6 s | "wiii", det går fort | 3: Sannas egen (`produktion/ljud-original/raket-start/cartoon-animal-wiii-2.mp3`, 2026-12-02), kattens wiii (används inte längre). 4: Sannas egen (`produktion/ljud-original/raket-start/cartoon-animal-wiii-1.mp3`), lagd ovanpå sångens "Wiii!" i 071 (sångtid 24,8), vol 1, hela tagningen 3,75 s utan sänkning
| `flamt` | 3 | 0,6–0,9 s | en flämtning |
| `brr` | 4 | 3 s | fryser |
| `huttra` | 2 | 1 s | huttrar, kort |
| `steg` | 4 | 0,5 s | ett fotsteg |
| `ledsen` | 3 | 1,8–2 s | ett ledset "åhh" (Disa när apelsinen flyter bort i 006), ur `sad-2` och `sad-3` (`sad-1` är redan `snyft`) |
| `kvack-ledsen` | 3 | 1,7–2 s | ankan gnyr ledset, ur `duck-whimper-1` |
| `fniss-anka` | 3 | 0,9–1,6 s | ankan fnissar, ur `giggle-duck-2` |
| `mmm` | 3 | 0,3–0,6 s | "mmm", något smakar gott, ur `mmm-duck-3` |
| `hupp` | 4 | 0,3 s | ett litet "hupp" när någon tar sats och hoppar, ur `hup-2` |
| `ohoh` | 2 | 0,6 s | ett litet "oh-oh!" när något går fel (bullen trillar i 007), ur `uhoh-2` i `produktion/sfx/new/` (Lilla Kvack) |
| `hoho` | 2 | 1–1,5 s | ett lågt, glatt björnskratt, "ho ho" / "he he" (Bulle i 007), ur `teddy-3` i `produktion/sfx/new/` (Lilla Kvack) |
| `hoho-tomte` | 5 | 1,1–2,2 s | tomtens glada "ho ho ho!", utan "Merry Christmas" (Pusslet jul, tomten). 1 ur [santa - ho ho ho #1](https://freesound.org/people/canucklovingbrit/sounds/110641), canucklovingbrit, CC0; 2–4 ur [SantaClaus_HoHoHo.wav](https://freesound.org/people/Bollenator/sounds/325180), Bollenator, CC0; 5 ur [SantaHoHoHo2.wav](https://freesound.org/people/Jaqvaar/sounds/110697), Jaqvaar, **CC BY: skriv "SantaHoHoHo2 by Jaqvaar (freesound.org), CC BY" i YouTube-texten om nr 5 används** (Openverse 2026-11-16) |
| `tass` | 6 | 0,18 s | små mjuka tassteg i gräs och mossa (v2-Kanel skuttar, Tittut), vol ca 0,2. Ur [6 footsteps grass](https://freesound.org/people/whothefuckisjojo/sounds/673305), whothefuckisjojo, CC0, en aning ljusare och mjukare i diskanten (Openverse 2026-11-07) |
| `hopp-mjuk` | 6 | 0,08–0,1 s | ett kort, mjukt "fwupp" när någon liten tar sats (v2-Kanel, Tittut), vol ca 0,25; inte en röst som `hupp`. Kuddslag ur [Cushion Impacts](https://freesound.org/people/mincedbeats/sounds/593948), mincedbeats, CC0, baklänges och högre (Openverse 2026-11-07) |
| `landa-mjuk` | 8 | 0,26 s | en liten mjuk duns när någon liten landar i gräset (v2-Kanel, Tittut), vol ca 0,35; kortare och mjukare än `duns`. 1–7 ur [Cushion Impacts](https://freesound.org/people/mincedbeats/sounds/593948), mincedbeats, CC0, 8 ur [Medium Pillow Hit](https://freesound.org/people/saturdaysoundguy/sounds/388031), saturdaysoundguy, CC0 (Openverse 2026-11-07) |
| `nom` | 2 | 1 s | tuggande, någon äter (Bulle tuggar chokladen och karamellen i 007), ur `nom-2` och `nom-3` (första sekunden) |
| `snyft` | 3 | 0,8–1,1 s | en snyftning (Disa i 006), de tre första snyftningarna ur pilotens `sad-1.mp3` (`produktion/sfx/new/`) |

## Kiosken

| Ljud | Tagningar | Längd | Används när |
|---|---|---|---|
| `kiosk-pling` | 4 | 3 s | kioskens klocka när någon beställer |

## Natten (016 Blinka lilla stjärna)

Natt-ljuden på kullen. `syrsor` och `sus` ur Openverse (CC0), resten ElevenLabs Sound Effects 2026-11-09, prompten i parentes. Nivåerna jämnade (loudnorm, ambiens −26–28 LUFS, enstaka ljud −20–22), tystnaden i början klippt.

| Ljud | Tagningar | Längd | Används när |
|---|---|---|---|
| `syrsor` | 1 | 30 s (loop) | syrsor en lugn sommarnatt, under nattkullen i 016. Ur [Crickets Night 2](https://freesound.org/s/245834/), PhilllChabbb, CC0 (Openverse 2026-11-09), högpass 250 Hz, −24 LUFS |
| `sus` | 1 | 8 s | ett mjukt vindsus, molnet glider förbi i 016. Ur [a gentle breeze, wind 2](https://freesound.org/s/181251/), mario1298, CC0 (Openverse 2026-11-09) |
| `uggla` | 3 | 2,5–3,5 s | en uggla hoar två gånger långt borta, mycket lågt under natten (*A gentle owl hooting twice, far away in a calm summer night, soft and distant with light reverb.*) |
| `lysmask` | 2 | 2 s | **platshållare, använd inte** (syntetiska blipp, 2 KB). Var tänkt som: svaga magiska klingel som svävar, lysmaskar (*Very faint, soft magical tinkles drifting slowly through the air, like fireflies glowing on a summer night, sparse, quiet and dreamy.*) |
| `maansken` | 2 | 3–3,4 s | ett mjukt magiskt skimmer som sväller, månen lyser upp (*A slow, soft magical shimmer swelling up, a warm airy pad with faint sparkles, like moonlight slowly brightening, calm and dreamy, no melody.*) |
| `stjarnfall` | 3 | 1,6–2,6 s | ett stjärnfall (073): 1 fallande pling ur [Shooting Star 4](https://freesound.org/people/plasterbrain/sounds/351810), plasterbrain, CC0; 2 samma lägre och långsammare (0,8×); 3 mjukt magiskt svep ur [Magic sound 01](https://freesound.org/people/DreStortion/sounds/534080), DreStortion, CC0, högpass 400 Hz. Topp −9 dBFS (Openverse 2026-12-04). Originalen i `produktion/ljud-original/effekter/stjarnfall/` |
| `tindra` | 2 | 1–1,7 s | **platshållare, använd inte** (`tindra-1`/`2` är syntetiska blipp, 2 KB; använd `tindra-3`/`4`). Var tänkt som: ett litet kristallklart pling, en stjärna tänds (*A single tiny high crystal twinkle, like a star lighting up in the night sky, a delicate glass bell with a soft shimmering tail, magical and gentle.*) |
| `godnatt-pling` | 1 | 3,9 s | en varm speldosaton, sista godnatt (*A single soft warm music-box note with a gentle sparkle tail, a calm goodnight ending, quiet.*) |
| `korg` | 1 | 3,7 s | en picknickkorg ställs ner i gräset (*A small wicker picnic basket set down gently on soft grass, a light creak of woven straw and a soft muffled thump, clean cartoon sound, close.*) |
| `nalle-hopp` | 2 | 3,6–3,8 s | nallen hoppar ur korgen och landar (*A soft plush teddy bear bouncing out of a basket and landing on grass, a light fluffy boing and a cushioned thud, cute cartoon.*) |
| `lagga-sig` | 1 | 2,5 s | någon lägger sig på filten (*A small soft body settling down onto a fluffy picnic blanket, a gentle cloth rustle and a tiny cushioned puff, cozy and quiet.*) |
| `smasteg` | 2 | 4 s | små snabba steg i gräset, nyckelpigan (*Tiny soft quick footsteps on grass, a little cartoon bug's pitter-patter, light and cute.*) |
| `gaspning` | 2 | 3,1 / 1,7 s | 1: en liten söt sömnig gäspning utan ord (*A tiny cute sleepy cartoon yawn, high soft voice, no words, sweet and drowsy.*) – **filen är tyst** (upptäckt 2026-11-25). 2: en riktig gäspning *aaah-mm* ur [yawn-3](https://freesound.org/people/9voltfan/sounds/736452/), 9voltfan, CC0, 0,15–1,75 s, 2 halvtoner upp, tempo 0,85, hög-/lågpass 120 Hz/7 kHz, −21 LUFS (051/J24, 2026-11-25). Originalet i `produktion/ljud-original/effekter/gaspning/` |
| `gasp` | 2 | 3,7–4 s | ett litet glatt förvånat andetag utan ord (*A tiny soft cartoon gasp of happy surprise, a short breathy intake of air, no words, warm and close, gentle for toddlers.*) |

## Gula helikoptern (011)

ElevenLabs SFX 2026-11-10 (v3, prompt influence 30 %), fyra tagningar var, originalen i `produktion/ljud-original/effekter/<namn>/`. Inte genomlyssnade än: välj på gehör.

| Ljud | Tagningar | Längd | Används när |
|---|---|---|---|
| `helikopter-surr` | 4 | 15 s | leksakshelikopterns mjuka rotor, "wup-wup-wup", loopas under flygningen (gjord som loop) |
| `helikopter-start` | 4 | 4–4,8 s | rotorn startar sakta, varvar upp och lyfter med ett litet svisch (02c, 09b) |
| `helikopter-stannar` | 4 | 5 s | rotorn varvar ner och stannar med ett litet klick (08a, Lage stänger av motorn) |
| `moln-puff` | 4 | 1,2–1,8 s | ett mjukt "pfoomf" genom ett moln med lite glitter (02d) |
| `vind-hatt` | 3 | 1,9–5 s | en lekfull vindpust lyfter hatten (08a). Tagning 2 är nästan tyst (−38 dB), använd inte |
| `vind-host` | 1 | 68 s | mild höstvind i träd, ett mjukt brus med två lugna pustar (vid ca 25 s och 43 s). Under vinden i 063 Hösten i boken (rad 12–13, svagt i 21), ca 0,3 under Malin. Ur [Autumn wind trees slow slighly abstract 07](https://freesound.org/people/TRP/sounds/573676), TRP, CC0, mullret under 80 Hz bort, −25 LUFS som `skogsljud` (Openverse 2026-11-27). Ännu ej lyssnad |
| `ryt-gasp` | 4 | 3–3,3 s | en liten lejonunge försöker ryta, "rrrawr", som blir en mysig gäspning (Lage, 02b och 05c) |

## Saknas

Står i `LJUDFILER` i 005 med antalet 0 och är tysta tills filerna finns:

- `plopp`: flaggan på glassberget (`pop` ligger där så länge)
- `pip`: ett litet pip

Väntar på ElevenLabs (prompterna i `produktion/youtube/tittut/ljud-v2-kanel.md`):

- `hej-babbel` 1–8: kaninens glada babbel utan ord ("he-he, ba-ba") när den hälsar tillbaka, varannan tittut och vid hej då (v2-Kanel i Tittut). ElevenLabs Sound Effects 2026-11-07, prompterna i `produktion/youtube/tittut/ljud-v2-kanel.md`; tystnaden bortklippt, toppen på −9 dBFS. Originalen i `produktion/ljud-original/effekter/hej-babbel/`.
- `ja-babbel` 1–9: kaninens korta glada "ja!" utan ord ("mm-hm!", "ja-ja!") när den nickar på berättarens frågor (v2-Kanel i Tittut, `ja: 'ja-babbel'`). ElevenLabs Sound Effects 2026-11-07, prompterna i `produktion/youtube/tittut/ljud-v2-kanel.md`; de 9 kortaste av 11 tagningar, tystnaden bortklippt, toppen på −9 dBFS. Originalen i `produktion/ljud-original/effekter/ja-babbel/`.
- `spinn-fniss` 1–6: leopardens busiga "hee-hee" som rullar över i ett litet spinn (v2-Lova i Tittut, `fniss: 'spinn-fniss'`). ElevenLabs Sound Effects 2026-11-08, prompten i `produktion/youtube/tittut/lekplatsen/leoparden-lova/plan.md`; tystnaden bortklippt, toppen på −9 dBFS. Originalen i `produktion/ljud-original/effekter/spinn-fniss/`.

## Så låter de i mixen

`render.mjs` lägger effekterna −8 dB under sången (× `vol`), kortar loopar till `langd` med uttoning och lägger en limiter sist. Högst 2–3 effekter samtidigt. De långa ljuden (fågelkvitter, regn, surr, brum, tuff-tuff) är gjorda för att loopas och tonas ut; de korta är enstaka slag.
| `noff-gullig` | 9 | 1,7–5 s | en liten tecknad kultinggris: hej, förtjust, fniss, mysig suck, nyfiken, trumpen, pratar, hej då (020). Numrerade i nedladdningsordning, alltså ungefär promptordningen i `avsnitt/020-grisen-badar/ljud-effekter.md`; 9 är en extra tagning. Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-10, originalen i `produktion/ljud-original/effekter/noff-gullig/` |
| `badanka-pip` | 2 | 0,4–0,7 s | badankan piper (020): 1 ett frågande pip, 2 ett mjukt pip som sjunker. Topp −3 dBFS. ElevenLabs SFX 2026-11-10 |
| `skrubb` | 2 | 3–5 s | mjukt tvålskrubb med skum (020, "Skrubba, skrubba"); klipp en bit i taget. Topp −9 dBFS. ElevenLabs SFX 2026-11-10 |
| `kran` | 1 | 13,5 s | en badkarskran som rinner jämnt (020, när badet fylls). Topp −12 dBFS. ElevenLabs SFX 2026-11-10 |
| `noff-fniss` | 3 | 2,7–3,7 s | kultinggrisen fnissar sjungande "hi-hi, ho-ho, do-do" (020, ersätter `noff-gullig-3` där grisen fnissar och leker): 1 hi-hi ho-ho, 2 do-do hi-hi, 3 hi-hi-hi ho!. Vald ur 12 tagningar (minst skarpa toppar); alla 12 och `alla-12-i-rad.mp3` ligger i `produktion/ljud-original/effekter/noff-fniss/`. Topp −3 dBFS. ElevenLabs SFX 2026-11-11 |
| `mjau-gullig` | 8 | 0,5–2 s | en liten tecknad kattunge (035): 1 hej, 2 förtjust, 3 fniss, 4 mysig suck med spinn, 5 nyfiken, 6 trumpen, 7 pratar (tre mjau), 8 hej då. N = känslans nummer i `format/bilderbok.md`. Valda tagningar 3, 3, 3, 3, 1, 1, 1, 3 av 4 (hej och hej då kollade med svensk whisper). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-13, prompterna i `avsnitt/035-katten-hittar-julklappar/ljud-effekter.md`, alla 32 tagningar i `produktion/ljud-original/effekter/mjau-gullig/` |
| `mjau-ooo` | 2 | 0,8–0,9 s | en liten kattunge säger ett stigande, förtjust "mrrooo" (044: katten ser bollen, stenarna och moroten). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-19, prompt: *Small cute kitten making a soft rising "mrrrooo" sound of happy surprise, gentle and sweet, close mic, no background*. Originalen i `produktion/ljud-original/effekter/mjau-ooo/` |
| `mjau-aah` | 4 | 0,7–0,8 s | Sannas egna ElevenLabs-tagningar 2026-11-22 ("Tiny cute cartoon ba…", grupp 1): en liten kattunge, förtjust "ooo/aah" (035). Tystnaden bortklippt, topp −3 dBFS. Originalen i `produktion/ljud-original/effekter/mjau-ny/` |
| `mjau-fraga` | 4 | 0,4–0,6 s | samma, grupp 2: kort frågande ljud (035: nyfiken). Topp −3 dBFS |
| `mjau-glad` | 4 | 0,6–0,7 s | samma, grupp 3: glatt "hej"/fniss (whisper: 3 "Hej, hej!", 2 och 4 "haha"; 1 låter som engelska "bye", använd inte) (035). Topp −3 dBFS |
| `mjau-prat` | 4 | 0,8–0,9 s | samma, grupp 4: pratig "mi-mi-mi" (035: god jul). Topp −3 dBFS. Provlyssna alla 16: `avsnitt/035-katten-hittar-julklappar/ljud/provlyssna-mjau-sanna.m4a` |
| `mjau-oj` | 2 | 0,6–0,7 s | en liten kattunge säger ett kort förvånat "mew?" (044: moroten på magen, fågeln i holken). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-19, prompt: *Tiny kitten short surprised "mew?" with a quick upward pitch, curious and cute, close mic, dry*. Originalen i `produktion/ljud-original/effekter/mjau-oj/` |
| `noff-visa` | 1 | 0,9 s | kultinggrisen visar stolt upp påsen: ett studsigt "hm-hm!" och ett glatt litet oink (043, rad 2 efter *"Vad har du i påsen?"*). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-20, prompten i `avsnitt/043-grisen-matar-faglarna/ljud/nya-grisljud.md`, originalet i `produktion/ljud-original/effekter/noff-visa/` |
| `noff-pip` | 1 | 1,1 s | kultinggrisen försöker pipa som en fågel, men det blir ett litet noff (043, *"Det blev ett noff!"*). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-20, prompten i `avsnitt/043-grisen-matar-faglarna/ljud/nya-grisljud.md`, originalet i `produktion/ljud-original/effekter/noff-pip/` |
| `noff-mums` | 1 | 1,4 s | kultinggrisen snusar och smaskar på korn (043, grisen smakar på kärven). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-20, prompten i `avsnitt/043-grisen-matar-faglarna/ljud/nya-grisljud.md`, originalet i `produktion/ljud-original/effekter/noff-mums/` |
| `noff-ooo` | 2 | 1,2 s | kultinggrisen säger ett förundrat "ooo" (043: grisen ser kärven, fågeln landar på luvan, snöflingan på trynet; ersätter `noff-gullig-5` där). Tystnaden bortklippt, −19 LUFS som `noff-gullig`. ElevenLabs SFX 2026-11-20, gjorda av Sanna, prompten i `avsnitt/043-grisen-matar-faglarna/ljud/nya-grisljud.md`, originalen i `produktion/ljud-original/effekter/noff-ooo/` |
| `noff-aah` | 2 | 1,3–1,4 s | kultinggrisen säger ett förtjust "aah!" (043: ersätter `noff-gullig-2`, 1 och 2 växelvis). Tystnaden bortklippt, −19 LUFS. ElevenLabs SFX 2026-11-20, gjorda av Sanna, prompten i `avsnitt/043-grisen-matar-faglarna/ljud/nya-grisljud.md`, originalen i `produktion/ljud-original/effekter/noff-aah/` |
| `noff-kolla` | 1 | 1,0 s | kultinggrisen visar stolt upp påsen: "hm-hm!" (043 rad 2, ersätter `noff-titta`). Tystnaden bortklippt, −19 LUFS. ElevenLabs SFX 2026-11-20, gjord av Sanna, prompten i `avsnitt/043-grisen-matar-faglarna/ljud/nya-grisljud.md`, originalet i `produktion/ljud-original/effekter/noff-kolla/` |
| `mjau-puttar` | 1 | 0,95 s | en liten kattunge gör ett mjukt, lite roligt ansträngt "mmrrnh" när den puttar något tungt (044: snöbollarna). ElevenLabs SFX 2026-11-19, prompt: *Small cute kitten soft effort grunt "mmrrnh", like pushing something heavy, gentle and funny, not angry, close mic*. Topp −3 dBFS, originalet i `produktion/ljud-original/effekter/mjau-puttar/` |
| `mjau-trill` | 2 | 0,6–1,3 s | en glad kattunge kvittrar "brrrp" (1 kort, 2 dubbelt "brrp-brrp") (044: kvisten kommer, efter klappen). ElevenLabs SFX 2026-11-19, prompt: *Happy kitten chirping trill "brrrp-brrp", cheerful and bubbly, cute, close mic, no background*. Topp −3 dBFS, originalen i `produktion/ljud-original/effekter/mjau-trill/` |
| `mjau-spinn` | 2 | 1,8–1,9 s | en nöjd kattunge spinner och säger ett mjukt glatt mjau på slutet (044: snögubben ler, slutet). ElevenLabs SFX 2026-11-19, prompt: *Content kitten purring then a soft short happy meow at the end, warm and cozy, close mic*. Topp −3 dBFS, originalen i `produktion/ljud-original/effekter/mjau-spinn/` |
| `ba-gullig-1` | 1 | 0,84 s | lammet (024), känsla 1 hej: glatt "meh-eh!". Tagning 3 av 4. `ba-gullig-N` och `ba-gullig-Nb` är två valda tagningar per känsla (N = känslans nummer i `format/bilderbok.md`). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-11, prompterna i `avsnitt/024-lammet-klar-pa-sig/ljud-effekter.md`, alla 32 tagningar i `produktion/ljud-original/effekter/ba-gullig/` |
| `ba-gullig-1b` | 1 | 0,88 s | lammet (024), känsla 1 hej: glatt "meh-eh!". Tagning 4 av 4 |
| `ba-gullig-2` | 1 | 0,95 s | lammet (024), känsla 2 förtjust: ivrigt pip som går upp. Tagning 2 av 4 |
| `ba-gullig-2b` | 1 | 0,8 s | lammet (024), känsla 2 förtjust: ivrigt pip som går upp. Tagning 1 av 4 |
| `ba-gullig-3` | 1 | 1,02 s | lammet (024), känsla 3 kort fniss: "meh-heh-heh". Tagning 2 av 4 |
| `ba-gullig-3b` | 1 | 0,96 s | lammet (024), känsla 3 kort fniss: "meh-heh-heh". Tagning 1 av 4 |
| `ba-gullig-4` | 1 | 1,35 s | lammet (024), känsla 4 mysig suck: långt mjukt "mmmeeh". Tagning 2 av 4 |
| `ba-gullig-4b` | 1 | 1,35 s | lammet (024), känsla 4 mysig suck: långt mjukt "mmmeeh". Tagning 4 av 4 |
| `ba-gullig-5` | 1 | 1,63 s | lammet (024), känsla 5 nyfiken: litet frågande "meh?". Tagning 2 av 4 |
| `ba-gullig-5b` | 1 | 1,75 s | lammet (024), känsla 5 nyfiken: litet frågande "meh?". Tagning 4 av 4 |
| `ba-gullig-6` | 1 | 1,1 s | lammet (024), känsla 6 trumpen: lågt surt "mmeh". Tagning 4 av 4 |
| `ba-gullig-6b` | 1 | 0,92 s | lammet (024), känsla 6 trumpen: lågt surt "mmeh". Tagning 1 av 4 |
| `ba-gullig-7` | 1 | 1,08 s | lammet (024), känsla 7 frågande: "meh-meh?" som stiger på slutet. Tagning 2 av 4 |
| `ba-gullig-7b` | 1 | 1,08 s | lammet (024), känsla 7 frågande: "meh-meh?" som stiger på slutet. Tagning 3 av 4 |
| `ba-gullig-8` | 1 | 1,59 s | lammet (024), känsla 8 hej då: mjukt "baa-baa" som sjunker. Tagning 3 av 4 |
| `ba-gullig-8b` | 1 | 1,62 s | lammet (024), känsla 8 hej då: mjukt "baa-baa" som sjunker. Tagning 4 av 4 |
| `brum-gullig-1` | 1 | 1,92 s | björnen (023), känsla 1 hej: varmt glatt brum. Tagning 1 av 4. `brum-gullig-N` och `-Nb` är två valda tagningar per känsla (N = känslans nummer i `format/bilderbok.md`: 1 hej, 2 förtjust, 3 fniss, 4 mysig suck, 5 nyfiken, 6 trumpen, 7 frågande, 8 hej då). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-11, prompt influence 0,55; alla tagningar i `produktion/ljud-original/effekter/brum-gullig/` (de gamla "pratar"-tagningarna heter `brum-gullig-pratar_*`) |
| `brum-gullig-1b` | 1 | 1,99 s | björnen (023), känsla 1 hej: varmt glatt brum. Tagning 2 av 4 |
| `brum-gullig-2` | 1 | 1,83 s | björnen (023), känsla 2 förtjust: ivrigt brum som går upp. Tagning 4 av 4 |
| `brum-gullig-2b` | 1 | 1,85 s | björnen (023), känsla 2 förtjust: ivrigt brum som går upp. Tagning 1 av 4 |
| `brum-gullig-3` | 1 | 1,29 s | björnen (023), känsla 3 kort fniss: litet brum-fniss. Tagning 3 av 4 |
| `brum-gullig-3b` | 1 | 1,61 s | björnen (023), känsla 3 kort fniss: litet brum-fniss. Tagning 1 av 4 |
| `brum-gullig-4` | 1 | 1,93 s | björnen (023), känsla 4 mysig suck: långt mjukt "mmmm" som sjunker. Tagning 3 av 4 |
| `brum-gullig-4b` | 1 | 1,92 s | björnen (023), känsla 4 mysig suck: långt mjukt "mmmm" som sjunker. Tagning 4 av 4 |
| `brum-gullig-5` | 1 | 1,65 s | björnen (023), känsla 5 nyfiken: brum som stiger på slutet. Tagning 1 av 4 |
| `brum-gullig-5b` | 1 | 1,96 s | björnen (023), känsla 5 nyfiken: brum som stiger på slutet. Tagning 2 av 4 |
| `brum-gullig-6` | 1 | 1,57 s | björnen (023), känsla 6 trumpen: lågt surt brum. Tagning 2 av 4 |
| `brum-gullig-6b` | 1 | 1,27 s | björnen (023), känsla 6 trumpen: lågt surt brum. Tagning 4 av 4 |
| `brum-gullig-7` | 1 | 1,08 s | björnen (023), känsla 7 frågande: ljust "mm-hm?" som stiger (ljusare än de andra). Tagning 2 av 4 |
| `brum-gullig-7b` | 1 | 0,95 s | björnen (023), känsla 7 frågande: ljust "mm-hm?" som stiger (ljusare än de andra). Tagning 1 av 4 |
| `brum-gullig-8` | 1 | 1,77 s | björnen (023), känsla 8 hej då: mjukt brum som sjunker. Tagning 1 av 4 |
| `brum-gullig-8b` | 1 | 1,71 s | björnen (023), känsla 8 hej då: mjukt brum som sjunker. Tagning 2 av 4 |
| `brum-gullig-fniss-lang` | 1 | 2,76 s | björnen (023), ett långt fniss. Tagning 3 av 4 (`produktion/ljud-original/effekter/brum-fniss/`) |
| `vov-ja` | 4 | 0,6–0,7 s | valpen (021) svarar "ja!": ett glatt litet gläfs som låter som ordet. Topp −3 dBFS. ElevenLabs SFX 2026-11-11, influence 0,55, originalen i `produktion/ljud-original/effekter/vov-ja/` |
| `vov-hejda` | 4 | 0,8–1,2 s | valpen (021) säger "hej då": ett mjukt tvåtonsvov, första tonen högre. Topp −3 dBFS. ElevenLabs SFX 2026-11-11, influence 0,55, originalen i `produktion/ljud-original/effekter/vov-hejda/` |
| `vov-hej` | 4 | 0,5–0,9 s | valpen (021) säger "hej": ett kort glatt gläfs format som ordet. Whisper (sv) hör "Hej!" i tagning 1–3 och "Hej, hej!" i 4. Topp −3 dBFS. ElevenLabs SFX v3 2026-11-12, influence 0,55, 1,0 s, prompt: *Tiny cute cartoon puppy greeting, one short happy yip shaped like the Swedish word "hej" (sounds like "hey"), a bright little "heh-yi" with a rising squeak, friendly and welcoming, high puppy voice, no other words, close dry recording, no music, no background*. Originalen i `produktion/ljud-original/effekter/vov-hej/` |
| `gnagg-gullig` | 8 + 8 | 1,1–2,4 s | zebran (026, 027): en liten tecknad zebrafölunge, mjuka gnägg och läppfladder. `gnagg-gullig-N` och `gnagg-gullig-Nb` är tagning 1 och 2 per känsla (N = känslans nummer i `format/bilderbok.md`: 1 hej, 2 förtjust, 3 kort fniss, 4 mysig suck, 5 nyfiken, 6 trumpen, 7 pratar, 8 hej då). Sanna har inte lyssnat än: provlyssna i `avsnitt/026-zebran-gar-och-lagger-sig/ljud/provlyssna-gnagg-gullig.m4a` (1, 1b, 2, 2b … och sist `gnagg-fniss` 1, 2). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX v3 2026-11-11, influence 0,55, prompterna i `avsnitt/026-zebran-gar-och-lagger-sig/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/gnagg-gullig/` |
| `gnagg-fniss` | 2 | 3,2–3,4 s | zebran fnissar länge, bubbligt "hee-hee-hee, hoo-hoo, brrr" (026 uppslag 10 och 18). Klipps aldrig: ge raden plats för hela ljudet. Topp −3 dBFS. ElevenLabs SFX v3 2026-11-11, originalen i `produktion/ljud-original/effekter/gnagg-fniss/` |
| `spinn-gullig` | 7 + 6 | 1,1–2,3 s | leoparden (028, 029): en liten tecknad leopardunge, mjuka spinn-kvittror utan morr. Samma numrering som `gnagg-gullig` (N och Nb per känsla). Det långa fnisset är `spinn-fniss`. Sanna har inte lyssnat än: provlyssna i `avsnitt/028-leoparden-bygger-i-sanden/ljud/provlyssna-spinn-gullig.m4a`. Topp −3 dBFS. ElevenLabs SFX v3 2026-11-11, influence 0,55, prompterna i `avsnitt/028-leoparden-bygger-i-sanden/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/spinn-gullig/` |
| `kanin-tack` | 4 | 0,8 s | kaninen säger tack med sitt ljud, ett glatt litet tvåstavigt pip (049, *"Tack, kritan!"*), topp −3 dBFS. ElevenLabs SFX 2026-11-21, prompt i `avsnitt/049-kaninen-gar-till-tandlakaren/ljud-effekter.md` |
| `stol-vvv` | 4 | 2,6 s | tandläkarstolen åker mjukt upp eller ner (049), topp −9 dBFS. Ur [Dentist Chair Hydraulics](https://freesound.org/people/JasonElrod/sounds/85445), JasonElrod, CC BY 4.0 (Openverse 2026-11-21), kreditrad krävs |
| `borsta` | 4 | 2,2 s | en tandborste borstar, en bit per *"Borsta, borsta …"* (049), topp −9 dBFS. Ur [Toothbrush](https://freesound.org/people/DjDust/sounds/267530), DjDust, CC BY 4.0 (Openverse 2026-11-21), kreditrad krävs |
| `lampa-klick` | 5 | 0,08–1 s | lampan släcks (026): 1 golvlampa (Mindloop), 2 strömbrytare (RutgerMuller), 3 strömbrytare av (ChrisTutorials), 4 litet ficklampsklick (Rudmer_Rotteveel), 5 sänglampa på–av, dubbelklick (esperri). Alla CC0 från Openverse/Freesound. Tystnaden bortklippt, topp −9 dBFS. Provlyssna: `avsnitt/026-zebran-gar-och-lagger-sig/ljud/provlyssna-lampa-klick.m4a`. Originalen i `produktion/ljud-original/effekter/lampa-klick/` |
| `brum-gullig-1c`–`1f` | 4 | 0,78–0,88 s | björnen (023), känsla 1 hej på svenska: ett kort enstavigt brummat "hej!" (1c–1f = tagning 3–6 av `brum-gullig-hej`; whisper hör "Hej!" på svenska, aldrig "hello"). Ersätter `brum-gullig-1`/`1b`, som låter som engelska "Hello!". Topp −3 dBFS. ElevenLabs SFX 2026-11-11, influence 0,55, originalen `produktion/ljud-original/effekter/brum-gullig/brum-gullig-hej_tagning1–6.mp3` |
| `brum-glad` | 6 | 0,8–2,0 s | björnen i Tittut i julskogen (2026-11-13): kopior av `brum-gullig` 1, 2, 1b, 2b, 1c, 1e (hej och förtjust) i en egen mapp, så att tittut-motorn bara tar glada brum |
| `brum-fniss` | 3 | 1,3–2,8 s | björnen i Tittut i julskogen (2026-11-13): kopior av `brum-gullig` 3, 3b och `fniss-lang` (fniss) |
| `spinn-gullig-1c`–`1f` | 4 | 0,74–0,78 s | leoparden (029), känsla 1 hej på svenska: ett kort enstavigt spinn-kvittrat "hej!" (1c–1f = tagning 1–4 av `spinn-gullig-hej`; whisper hör "Hej!" i alla fyra, aldrig "hello"). Ersätter `spinn-gullig-1`/`1b`, som sa "Hello!" och är raderade (Sanna 2026-12-02, använd aldrig). Topp ca −3 dBFS. ElevenLabs SFX v3 2026-11-11, influence 0,55, 1,0 s, prompt: *Tiny cute cartoon leopard cub calling one short single-syllable greeting "hej!" (sounds like "hey!"), a bright little purred chirp with a tiny rolled prr at the start, friendly and happy, high cub voice, no growl, close dry recording, no music, no background*. Originalen `produktion/ljud-original/effekter/spinn-gullig/spinn-gullig-hej_tagning1–4.mp3`. Provlyssna: `avsnitt/029-leoparden-plockar-applen/ljud/provlyssna-spinn-hej.m4a` (1c–1f, sedan 8c–8f) |
| `spinn-gullig-8c`–`8f` | 4 | 1,01–1,08 s | leoparden (029), känsla 8 hej då på svenska: ett mjukt tvåtonigt "hej då", högt sedan lägre (8c–8f = tagning 1–4 av `spinn-gullig-hejda`; whisper hör "Hej då!" i alla fyra). Ersätter `spinn-gullig-8`/`8b`, som sa "sweet, sweet baby" och "sweet, sleepy" och är raderade (Sanna 2026-12-02, använd aldrig). Topp ca −3 dBFS. ElevenLabs SFX v3 2026-11-11, influence 0,55, 1,3 s, prompt: *Tiny cute cartoon leopard cub saying a soft two-tone goodbye "hej då" (sounds like "hey-doh"), first syllable high, second syllable lower and drawn out, a gentle purred chirp, fond and friendly, high cub voice, no other words, no growl, close dry recording, no music, no background*. Originalen `…/spinn-gullig-hejda_tagning1–4.mp3` |
| `slurp-3`–`6` | 4 | 0,71–0,84 s | en liten söt slurp när någon dricker mjölk ur ett glas (022). 3 = tagning 3, 4 = tagning 2, 5 = tagning 4, 6 = tagning 5 av 6. Topp −3 dBFS. ElevenLabs SFX 2026-11-11, influence 0,55, 0,9 s, prompt: *A cute little cartoon sip of milk from a glass, one short soft wet "slurp", gentle and funny, close dry recording, no music, no background*. Openverse hoppades över: där finns inga gulliga tecknade läten. Originalen i `produktion/ljud-original/effekter/slurp/` |
| `mums-5`–`8` | 4 | 0,93–1,20 s | korta "mums!", toppen inom 0,3 s (0,28 / 0,14 / 0,09 / 0,10 s). Klippta ur `mums-3` (vid 0,95 och 2,9 s) och `mums-4` (vid 0,6 och 5,25 s). Topp −3 dBFS |
| `tindra-3`/`4` | 2 | 0,91–1,00 s | ett mjukt litet glitter, en varm magisk glimt (tagning 2 och 3 av 4). Topp −3 dBFS. ElevenLabs SFX 2026-11-11, influence 0,55, 1,0 s, prompt: *A single soft gentle sparkle twinkle, a tiny warm magical glint chime, quiet and sweet, close, no music, no background*. Originalen i `produktion/ljud-original/effekter/tindra/` |
| `klunk` | 2 | 1,02–1,07 s | mjölk hälls ur en liten kanna i ett glas, ett kort "kluck kluck" (tagning 2 och 3 av 4). Det här är vätskeljudet; `kluck` är en höna. Topp −3 dBFS. ElevenLabs SFX 2026-11-11, influence 0,55, 1,2 s, prompt: *Milk being poured from a small jug into a glass, a short liquid glug glug, close, no music, no voice, no background*. Originalen i `produktion/ljud-original/effekter/klunk/` |
| `kanin-gullig` | 8 + 8 | 0,82–1,93 s | kaninen (022): en liten tecknad kaninunge, gulliga pip. `kanin-gullig-N` och `-Nb` per känsla (1 hej, 2 förtjust, 3 fniss, 4 mysig suck, 5 nyfiken, 6 trumpen, 7 frågande "hm-hm?", 8 hej då). Tagningarna valdes på uppmätt tonhöjd, ingen har lyssnat: 1 = t3/t1, 2 = t3/t2, 3 = t2/t4, 4 = t3/t2, 5 = t1/t3, 6 = t3/t2, 7 = t3/t2, 8 = t1/t3. Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-11, influence 0,55, prompterna i `avsnitt/022-kaninen-ater-frukost/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/kanin-gullig/` |
| `kanin-hej` (i `kanin-gullig/`) | 4 | 0,79–0,88 s | kaninen (022) säger hej på svenska: ett kort ljust pip-"hej!" (tagning 1–4; whisper hör "Hej!" i alla fyra, aldrig "hello"). Ersätter `kanin-gullig-1`/`1b` ("hii!" låter engelskt). Bäst: `kanin-hej-4`, ljusast. Alla fyra sjunker lite i tonhöjd på slutet. Topp −3 dBFS. ElevenLabs SFX 2026-11-11, influence 0,55, 0,9 s, prompt: *Tiny cute cartoon baby bunny calling one short single-syllable greeting "hej!" (sounds like "hey!"), a bright happy little squeak rising at the end, high baby voice, no other words, sweet, close dry recording, no music, no background*. Originalen `produktion/ljud-original/effekter/kanin-gullig/kanin-hej_tagning1–4.mp3` |
| `kanin-hejda` (i `kanin-gullig/`) | 4 | 0,95–1,28 s | kaninen (022) säger hej då på svenska: ett mjukt tvåtonigt "hej då" som sjunker (tagning 1–4; whisper hör "Hej då!" i alla fyra). Ersätter `kanin-gullig-8`/`8b` ("ba-bye"). Bäst: `kanin-hejda-2` (1,08 s, tydligast fallande). Topp −3 dBFS. ElevenLabs SFX 2026-11-11, influence 0,55, 1,3 s, prompt: *Tiny cute cartoon baby bunny saying a soft two-tone goodbye "hej då" (sounds like "hey-doh"), first syllable high, second syllable lower and drawn out, gently falling, high baby voice, no other words, warm and sweet, close dry recording, no music, no background*. Originalen `…/kanin-gullig/kanin-hejda_tagning1–4.mp3` |
| `gnagg-gullig-1c`–`1f` | 4 | 0,45–0,78 s | zebran (026, 027), känsla 1 hej på svenska: ett kort enstavigt gnägg-hummat "hej!" (1c–1f = tagning 1–4 av `gnagg-gullig-hej`; whisper hör "Hej!" i alla fyra, aldrig "hello"). Ersätter `gnagg-gullig-1`/`1b`. Topp ca −3 dBFS. ElevenLabs SFX v3 2026-11-11, influence 0,55, 1,0 s, prompt: *Tiny cute cartoon baby zebra foal calling one short single-syllable greeting "hej!" (sounds like "hey!"), a bright soft little whinny-hum shaped like the word, with a tiny lip-flutter at the start, friendly and happy, high foal voice, no other words, close dry recording, no music, no background*. Originalen `produktion/ljud-original/effekter/gnagg-gullig/gnagg-gullig-hej_tagning1–4.mp3`. Provlyssna: `avsnitt/026-zebran-gar-och-lagger-sig/ljud/provlyssna-gnagg-hej.m4a` (1c–1f, sedan 8c–8f) |
| `gnagg-mjuk` | 8 + 8 | 0,56–2,8 s | zebran i 027 bara (026 behåller `gnagg-gullig`): mjukare och sötare tagningar efter Sannas "i dont like sounds of zebra try new ones a bit softer and sweeter". `gnagg-mjuk-<känsla>` och `-b`: hej, fortjust, fniss, langt-fniss, nyfiken, trumpen, nej, hejda. Bästa 2 av 4 per känsla (ren ton, rätt tonfall, minst andning), tystnaden bortklippt, högpass 150 Hz, lågpass 6 kHz (nej 4,2 kHz), −2 dB vid 2,7 kHz, −17 LUFS, topp −3 dBFS. ElevenLabs SFX v3 2026-11-13, influence 0,55, 1,0 s (långt fniss 3,0 s), prompterna i `avsnitt/027-zebran-plockar-undan/ljud-effekter.md`, originalen (wav) i `produktion/ljud-original/effekter/gnagg-mjuk/`. Provlyssna: `avsnitt/027-zebran-plockar-undan/ljud/provlyssna-gnagg-mjuk.m4a` |
| `gnagg-gullig-8c`–`8f` | 4 | 0,94–1,01 s | zebran (026, 027), känsla 8 hej då på svenska: ett mjukt tvåtonigt "hej då", högt sedan lägre (8c–8f = tagning 1–4 av `gnagg-gullig-hejda`; whisper hör "Hej då!" i alla fyra). Ersätter `gnagg-gullig-8`/`8b`. Topp ca −3 dBFS. ElevenLabs SFX v3 2026-11-11, influence 0,55, 1,3 s, prompt: *Tiny cute cartoon baby zebra foal saying a soft two-tone goodbye "hej då" (sounds like "hey-doh"), first syllable high, second syllable lower and drawn out, a gentle little whinny-hum shaped like the words, fond and friendly, high foal voice, no other words, close dry recording, no music, no background*. Originalen `…/gnagg-gullig-hejda_tagning1–4.mp3` |
| `mus-pip` | 9 | 0,46–1,48 s | musen Mille (013, 019, 034): korta tecknade pip. 1–3 de första (013), 4–9 Sannas nya från 019 runda 7 (originalen i `produktion/ljud-original/effekter/mus-pip/`). I 034 används 4 = förtjust, 6 = nyfiken, 7 = kort fniss, 8 = pratar (bubbligt pip) |
| `mus-hej`, `mus-hejda`, `mus-trumpen`, `mus-suck`, `mus-fniss` | 4 vardera | 0,9–1,1 s (suck 1,4 s, fniss 2,5–2,9 s) | musen Mille (034), känslorna som `mus-pip` saknar: hej, hej då (whisper hör "Hej!" och "Hej då!" i alla fyra), trumpen *hmph*, mysig suck *mmm-iii* och ett långt sjungande fniss. 034 använder tagning 1 (fnisset: 4). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX v3 2026-11-13, influence 0,55, 1,2 s (suck 1,5, fniss 3,0), prompterna i `avsnitt/034-musen-pyntar-granen/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/<namn>/`. Openverse hade inga tecknade muspip (CC0/BY) |
| `gran-fniss`, `gran-aww`, `gran-oj`, `gran-suck` | 4 vardera | 0,8–1,4 s | julgranen (J22): kittlas och fnissar *hi-hi-hi*, besviket *awww*, rädd *oh!* när den tippar, lättad suck *phewww*. J22 använder fniss 1–4, aww 4, oj 2, suck 4 (valda på topp och längd, Sanna har inte lyssnat än). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX v3 2026-11-16, influence 0,55, 1,5/1,3/1,0/1,6 s, prompt: *Tiny cute cartoon Christmas tree character giggling because it is ticklish, soft breathy "hi-hi-hi" giggles, warm sweet small childlike voice, delighted, no words, close dry recording, no music, no background* (de andra: samma början, "a small disappointed awww sigh …", "a small startled worried oh! gasp as it starts to tip over …", "a big relieved happy sigh, phewww …"). Originalen i `produktion/ljud-original/effekter/<namn>/` |
| `gnagg-nej` | 4 | 0,57–0,79 s | zebran (026, 027) svarar "nej": ett kort fallande gnägg-hummat "nej!", lite förvånat och lite besviket, inte argt (som valpens `vov-ja`). Whisper (sv) hör "Nej!" i alla fyra. Topp ca −3 dBFS. ElevenLabs SFX v3 2026-11-12, influence 0,55, 1,0 s, prompt: *Tiny cute cartoon baby zebra foal answering one short single-syllable "nej!" (sounds like "nay"), a soft little falling whinny-hum shaped like the word, with a tiny lip-flutter, a little surprised and a little disappointed, gentle, not angry, high foal voice, no other words, close dry recording, no music, no background*. Originalen `produktion/ljud-original/effekter/gnagg-nej/gnagg-nej_tagning1–4.mp3`. Provlyssna: `avsnitt/026-zebran-gar-och-lagger-sig/ljud/provlyssna-gnagg-nej.m4a` |

## Olle och mor (017)

Olle och mor pratar inte (Sanna 2026-11-13), de svarar med ljud. ElevenLabs SFX 2026-11-13, influence 0,55, prompterna i `avsnitt/017-mors-lilla-olle/ljud-effekter.md`, originalen i `produktion/ljud-original/effekter/<familj>/`. Tystnaden bortklippt, topp −3 dBFS. Claude valde en tagning per ljud 2026-11-13 på mätning (minst brus, rätt sorts ljud enligt whisper), ingen har lyssnat än. Provlyssna: `avsnitt/017-mors-lilla-olle/provlyssna-ljud.m4a`.

| Ljud | Tagningar | Längd | Används när |
|---|---|---|---|
| `olle-fniss` | 4 | 0,82–1,03 s | Olle fnissar. Bäst: 4 (renast "hehehe"; 3 låter som "hej hej") |
| `olle-glad` | 4 | 0,69–0,93 s | Olle blir glad, "aah!" (björnen hittad). Bäst: 2 (ett rent "ah!") |
| `olle-oj` | 4 | 0,59–0,78 s | Olle blir förvånad, "oj" (tom korg). Bäst: 4 (minst brus) |
| `olle-ledsen` | 4 | 1,10–1,36 s | Olle suckar lite ledset, gråter inte. Bäst: 4 (ett "aww", som prompten) |
| `mor-ropar` | 4 | 1,6 s | mor ropar utan ord i skogen, "hu-huu". Bäst: 2 (ett rent "hoo-hoo"; 3 och 4 låter "wohoo") |
| `mor-oj` | 4 | 0,73–0,79 s | mor blir förvånad, "oh!", inte rädd. Bäst: 1 (ett svenskt "åh!", minst brus) |
| `mor-mm` | 4 | 0,52–0,62 s | mor frågar lockande, "mm?". Bäst: 3 (minst brus) |
| `mor-skratt` | 3 | 1,11–1,15 s | mor skrattar mjukt (den fjärde tagningen kom aldrig fram). Bäst: 3 (minst brus) |
| `knaster` | 2 | 4,3 / 2,6 s | pepparkakan knastrar (036). 1: "Cookie Crunch" av ross_sinc, 2: "Eating Biscuit" av Sethroph (freesound.org, CC0). Kortas i scenen |
| `knaper-morot` | 3 | 0,4 s | någon tar en tugga av en morot, ett krasp per ord (068, *"Knapra, knapra"*). 1: [carrotnom](https://freesound.org/people/j1987/sounds/106392), j1987; 2–3: [Eating a Carrot](https://freesound.org/people/iamshort/sounds/181271), iamshort. Båda CC0 (Openverse 2026-11-30), lågpass 9 kHz, topp −9 dBFS |
| `slick` | 1 | 2,3 s | tungan slickar nosen (036). "Licking hand" av VisualPony (freesound.org, CC0) |
| `kurr` | 1 | 2,0 s | magen kurrar (036). "Growling stomach / Stomach rumbles" av Breviceps (freesound.org, CC0) |
| `vov-gullig` | 4, 5, 6 | 1,7 / 0,9 / 1,0 s | hundens röst i receptets känsloordning (036, ElevenLabs SFX): 4 mysig suck, 5 nyfiken/frågande, 6 ledsen. 1–3, 7 och 8 finns som `vov-ja`, `vov-fniss`, `vov-babbel`, `vov-hej`, `vov-hejda`. Prompterna i `avsnitt/036-hunden-ater-julmat/ljud-effekter.md` |
| `knarr-sno` | 4 | 1,9–2,3 s | steg i snö (039, pulkabacken). 1–2: lugna, mjuka steg ur "Foley Snow Footsteps" av jamesrodavidson (freesound.org/people/jamesrodavidson/sounds/187381, CC0); 3–4: tätare, knarrigare steg ur "snow footsteps" av seth-m (freesound.org/people/seth-m/sounds/341923, CC0). Originalen i `produktion/ljud-original/effekter/knarr-sno/` |
| `pulka-glid` | 4 | 1,6–2,2 s | pulkan glider i snön (039). Ur "sled inuit drag across snow" av kyles (freesound.org/people/kyles/sounds/450847, CC0). Originalet i `produktion/ljud-original/effekter/pulka-glid/` |
| `is-glid` | 3 | 1,2–2 s | skridskor glider på is (072): 1 ett långt skrap, 2 ett kort (foten halkar), 3 mörkare (ankungen). 1–2 ur [skate fx](https://freesound.org/people/splodge123/sounds/249833) av splodge123, 3 ur [Skating.wav](https://freesound.org/people/13FPanska_Marval_Lukas/sounds/379329) av 13FPanska_Marval_Lukas, båda CC0 (Openverse 2026-12-04). Topp −9 dBFS. Originalen i `produktion/ljud-original/effekter/is-072/` |
| `knack-is` | 2 | 0,35 s | en tass knackar på isen (072). Ur samma skate fx (splodge123, CC0). Topp −9 dBFS |
| `tra-knarr` | 2 | 0,5–0,7 s | trä knarrar, pulkan sitter fast och rör sig inte (J05). Ur "Wood Creak Single V1" och "V2" av Rudmer_Rotteveel (freesound.org/people/Rudmer_Rotteveel/sounds/502505 och 502504, CC0, Openverse 2026-11-18). Originalen i `produktion/ljud-original/effekter/tra-knarr/` |
| `sno-duns` | 2 | 0,6 s | något tungt landar i snön (säcken på pulkan, pulkan sjunker i drivan, J05). Ur "log wood branch drop in snow various and pick up" av kyles (freesound.org/people/kyles/sounds/452114, CC0, Openverse 2026-11-18), 6,1 s och 9,4 s in. Originalet i `produktion/ljud-original/effekter/sno-duns/` |
| `klad-sus` | 4 | 0,95 s | ett mjukt tygsus när ett plagg flyger iväg från hängaren eller tassen (039). Ur [Foley_Whoosh_Clothes](https://freesound.org/people/Nox_Sound/sounds/495390), Nox_Sound, CC0 (Openverse 2026-11-18). Fyra av originalets sus, högpass 120 Hz, lågpass 6,5 kHz, mjuk in- och uttoning, −22 LUFS. Originalet i `produktion/ljud-original/effekter/klad-sus/` |
| `droppar` | 1 | 0,3 s | en klar vattendroppe: snön smälter till droppar på kaninen (041), en per droppe som rinner. Ur [Single Water Drop](https://freesound.org/people/paespedro/sounds/174718), paespedro, CC0 (Openverse 2026-11-18). Topp −9 dBFS |
| `flakt` | 1 | 22,1 s | en mjuk bordsfläkt som surrar, lågpass 1,8 kHz, i loop under fläkten (041). Ur [Desk Fan](https://freesound.org/people/Db1187/sounds/486389), Db1187, CC0 (Openverse 2026-11-18). Topp −12 dBFS |
| `kanin-ny` | 28 | 1,6 s | kaninens nya ljud (Sanna 2026-11-18, ElevenLabs SFX, prompter i `avsnitt/041-kaninen-badar-varmt/ljud/kanin-ljud-prompter.md`). `hej` 1–4, `fortjust` 1–2, `fniss` 1–4, `trumpen` 1–4, `fragande` 1–2, `ja` 1–3, `brr` 1–2, `sniff` 1–2, `mmm` 1–3, `jippi` 1–2. Namnen är satta efter whisper och ordningen de laddades ner i: `trumpen`, `fragande` och `ja` är gissningar, kolla med `kanin-ny/provlyssna-kanin-ny.m4a`. Toppen −3 dBFS. Används i julkalendern: ramen (`lucka.js`, `hej-2`) och lucka 24. Originalen i `produktion/ljud-original/effekter/kanin-ny/` |
| `fagelunge-pip` | 3 | 0,3–0,6 s | fågelungarnas pip (065): `fagel-pip` 1–3 uppspelade ×1,28 (ljusare). CC0, samma källa som `fagel-pip` 1–3 |
| `fagel-pip` | 6 | 0,3–0,7 s | småfåglarnas pip (043, fåglarna är saker). Tagningar, Sanna väljer vilken som är hej, glad och frågande. 1–3 och 6: ur "Tweeting.wav" av deleted_user_2104797 (freesound.org/people/deleted_user_2104797/sounds/164489, CC0); 4: "Small Bird Chirping FX" av Santi171 (freesound.org/people/Santi171/sounds/655967, CC0, kraftigt förstärkt, kan brusa); 5: "Happy chirp, friendly bird" av kevinmead (freesound.org/people/kevinmead/sounds/592003, **CC BY 4.0, kredit krävs**). Topp −3 dBFS |
| `vingflax` | 4 | 0,9–1,2 s | små vingar som flaxar (043). 1–2: "S29-05 Bird wings flapping quickly" av craigsmith (freesound.org/people/craigsmith/sounds/675959, CC0); 3: "Flapping Foley" av bbrocer (freesound.org/people/bbrocer/sounds/381954, CC0); 4: "wingflap_fast-2" av philberts (freesound.org/people/philberts/sounds/78449, CC0). Topp −9 dBFS |
| `fro-prassel` | 4 | 0,8–1,6 s | frön som strös ur påsen (043). 1–2: "RiceGrains1" av juanforeromusic (freesound.org/people/juanforeromusic/sounds/464007, CC0); 3: "ricetrickle" av julesibulesi (freesound.org/people/julesibulesi/sounds/70099, **CC BY, kredit krävs**); 4: "shaking can filled with oatmeal" av ahriik (freesound.org/people/ahriik/sounds/585795, CC0). Topp −9 dBFS |
| `tick` | 2 | 0,09–2,0 s | köksklockan tickar (045 Lammet bakar pepparkakor): 1 ett enda tick (läggs i takt med visaren), 2 två sekunder tickande (loop). Topp −12 dBFS. Ur [Egg Timer, Ticking, Ringing](https://freesound.org/people/Kinoton/sounds/468081) av Kinoton, CC0 (Openverse 2026-11-19). Originalet i `produktion/ljud-original/effekter/045/`. Som effekt i en scen: lågt, volym högst 0,3 (Sanna 2026-11-22: tickandet lät för starkt) |
| `ringklocka` | 2 | 2,2–2,3 s | ringklockan ringer (045), uttoning 0,5 s. 1 äggklockans ringning (Kinoton, som `tick`), 2 en köksklocka, ur [Kitchen Timer — Done!](https://freesound.org/people/dland/sounds/149506) av dland, CC0. Topp −9 dBFS |
| `deg-kladd` | 3 | 0,55–0,93 s | degen kladdar på tassen (045): korta klibbiga smack. Ur [Squelching Noises](https://freesound.org/people/septalium1/sounds/583831) av septalium1, CC0 (Openverse 2026-11-19). Topp −9 dBFS |
| `ritsch` | 1 | 0,45 s | en lapp toapapper rivs av (042 Hunden går på pottan). Kandidat 3 av 5 (Sanna). Ur [Toilet Paper Ripping - Sound Pack](https://freesound.org/people/haratman/sounds/404497) av haratman, CC0 (Openverse 2026-11-19). Topp −9 dBFS. Originalen och de andra kandidaterna i `produktion/ljud-original/effekter/openverse-042/` |
| `porl` | 1 | 1,6 s | ett mycket tyst litet vattenporl när hunden kissar i pottan (042), in- och uttoning 0,5 s. Kandidat 1 av 2 (Sanna). Ur [Water Trickling Ambience](https://freesound.org/people/Bird_man/sounds/316778) av Bird_man, CC0 (Openverse 2026-11-19). Topp −18 dBFS |
| `vov-suck` | 1 | 1,33 s | valpen (042) känsla 4 mysig suck: ett långt mjukt lättat "haaah" som sjunker, när hunden sitter på pottan. Tagning 1 av 2 (Sanna). Tystnaden bortklippt, topp −3 dBFS. ElevenLabs SFX 2026-11-20, influence 0,55, 1,6 s, prompt: *Tiny cute cartoon puppy, a long soft relieved happy sigh, a warm breathy "haaah" that sinks down gently with a tiny content whimper at the end, cosy and relaxed, high puppy voice, no words, no bark, close dry recording, no music, no background*. Originalen i `produktion/ljud-original/effekter/vov-suck/` |
| `rav-gullig` | 2 + 7 × 4 | 0,6–2,1 s | räven (055, 056): en liten tecknad rävunge, ElevenLabs Sound Effects v3 2026-11-25, influence 0,55, ca 12–32 krediter per prompt (4 tagningar). Numrering som `spinn-gullig`: N, Nb, Nc, Nd = tagning 1–4 per känsla (1 hej, 2 förtjust, 3 fniss, 4 mysig suck, 5 nyfiken, 6 trumpen, 7 pratar, 8 hej då). **Hej (1, 1b) och hej då (8–8d) är svenska ord**: whisper hör "Hej!" respektive "Hej då!" i alla (1c, "Håll!", kasserades). Övriga känslor är utan ord. Tystnaden bortklippt, topp högst −9 dBFS. Provlyssningsfil `rav-gullig/provlyssna-rav.m4a` (alla i ordning, 0,6 s mellan). Prompt: *"Tiny cute cartoon baby fox kit, <känsla>, sweet high child-like voice, close dry recording, no music, no background"*. **Godkända av Sanna 2026-11-27** |
| `tvattbjorn-gullig` | 1 × 3 + 6 × 4 + 7 × 3 | 0,8–1,2 s | tvättbjörnen (061): en liten tecknad tvättbjörnsunge, ElevenLabs Sound Effects v3 2026-11-27, influence 0,55, 1,2 s, ca 18 krediter per prompt (4 tagningar). Numrering som `rav-gullig`: N, Nb, Nc, Nd = tagning 1–4 per känsla (1 hej, 2 förtjust, 3 fniss, 4 mysig suck, 5 nyfiken, 6 trumpen, 7 pratar, 8 hej då). **Hej (1–1c) och hej då (8–8d) är svenska ord**: whisper hör "Hej!" respektive "Hej då!" i alla (en hej-tagning, "Ho!", kasserades). Övriga utan ord. Tystnaden bortklippt, topp −9 dBFS. Råfiler i `produktion/ljud-original/effekter/tvattbjorn-gullig/`, prompterna i `avsnitt/061-tvattbjornen-bygger-i-sanden/ljud-effekter.md`. Provlyssningsfil `tvattbjorn-gullig/provlyssna-tvattbjorn.m4a` (alla i ordning, 0,6 s mellan). **Godkända av Sanna 2026-11-27**. 5–5d nya 2026-11-30 (ordlösa, 1,0 s; de gamla sa "no music" och "no baby"), 7d borttagen |
| `rav-fniss` | 4 | 1,9–2,0 s | rävens långa fniss (055 rad 10, 056 rad 12 och 19), ElevenLabs 2026-11-25. 1–4 olika tagningar; whisper hör "Hahaha"/"Hehehe" i 1, 3 och 4, medan 2 kan låta som "hej hej". Ännu ej lyssnade |
| `blubb` | 4 | 0,95–2,1 s | lammet sjunker ner i skummet (054 uppslag 6), Openverse 2026-11-25, korta klipp ur förhandsvisningarna (mp3), normaliserade. 1 och 2: [Underwater Blub 01](https://freesound.org/people/Department64/sounds/651742) och [03](https://freesound.org/people/Department64/sounds/651744), Department64, **CC BY 4.0: skriv "Underwater Blub by Department64 (freesound.org), CC BY 4.0" i YouTube-texten om de används**. 3 och 4: [blubs.wav](https://freesound.org/people/jennerallydrawing/sounds/251454), jennerallydrawing, CC0. Ännu ej lyssnade |
| `handduk-gnugg` | 4 | 2,3 s | en handduk som gnuggar mjukt mot ull (054 uppslag 16, 18, 19), ElevenLabs Sound Effects 2026-11-25, 32 krediter, influence 0,55, prompt *"Soft fluffy towel rubbing gently against fur, a few slow rubs, close dry recording, no music, no background"*. 1–4 är fyra tagningar, topp högst −9 dBFS (1 och 4 sänkta, 2 och 3 lägre), högpass 100 Hz, 0,05 s in- och 0,18 s uttoning. Ersätter Openverse-klippet (för tyst). Rått ljud mycket tyst (−28 dBFS), så det är uppskruvat: kolla bruset. Kortas i scenen (gnuggar 1,4 s). Ännu ej lyssnade |
| `gnagg-mjuk-mysig-suck` | 4 | 1,1–1,7 s | zebran (052 uppslag 20), känsla 4 mysig suck i `gnagg-mjuk`-stilen (saknades): ElevenLabs Sound Effects v3 2026-11-25, 32 krediter, influence 0,55, prompt *"Tiny cute cartoon baby zebra foal, a cozy contented sigh with a soft happy whinny, sweet, gentle and soft, close dry recording, no music, no background"*. Utan suffix = tagning 4 (whisper hör ett "Haa!", mest som en suck), `-b` = 2 (ett utdraget gnägg), `-c` och `-d` = 1 och 3 (whisper hör "Ha! Ha!", kan låta som fniss: provlyssna). Tystnaden bortklippt, normaliserad. Ännu ej lyssnade |
| `disco-skimmer` | 1 | 1,8 s | skimret när ljuset dämpas före discot (ABC F recept 3): ElevenLabs Sound Effects 2026-11-30, 2 tagningar à 24 krediter, influence 0,5, tagning 2, prompt *"Soft magical shimmer, tiny gentle glass chimes slowly swelling upwards and fading out, calm and warm, for a toddler film, no melody, no voice, no impact"*. Ännu ej lyssnade |
| `flagg-fladder` | 1 | 1,05 s | flaggans läte, duken som fladdrar (ABC F recept 3): ElevenLabs Sound Effects 2026-11-30, 2 tagningar à 18 krediter, influence 0,5, tagning 2, prompt *"Small cloth flag fluttering softly in a light breeze, close up, a few gentle fabric flaps, no wind howl, no voice, no music"*. Ännu ej lyssnade |
| `skottkarra` | 2 | 4,2 / 1,6 s | skottkärran rullar på hjulet (069): 1 jämn rull, 2 kort. Ur [Garden wheelbarrow](https://freesound.org/people/16GPanskaKomarkova_Marina/sounds/496727), 16GPanskaKomarkova_Marina, CC0, 90–7000 Hz, topp −9 dBFS (Openverse 2026-11-30, ännu ej lyssnad). Originalet i `produktion/ljud-original/effekter/skottkarra/` |
| `kratta` | 3 | 1,0–1,3 s | ett drag med krattan i torra löv (069). Ur [Raking leaves](https://freesound.org/people/markbolden/sounds/421790), markbolden, CC0, 90–9000 Hz, topp −9 dBFS (Openverse 2026-11-30, ännu ej lyssnad). Originalet i `produktion/ljud-original/effekter/kratta/` |

## Engelska djurljud (`<familj>-en/`, 2026-12-04)

Engelska versioner av djurens "hej", "hej då", grodans "kvack" och doktorns "bra" (plan `produktion/youtube/kanal-en/plan-alla-avsnitt.md`). Samma filnamn som den svenska filen i en mapp med `-en`: `rav-gullig/rav-gullig-8` → `rav-gullig-en/rav-gullig-8`, så att den engelska scenen bara byter mappnamn. ElevenLabs Sound Effects (API), influence 0,55, 0,7–1,2 s, prompt *"Tiny cute cartoon <djur> saying a short happy "Hi!" in English, one bright syllable rising in pitch, sweet high child-like voice, no other words, close dry recording"* (hej då: *"a warm little "Bye-bye!" … two soft syllables, first higher then lower"*; grodan: *"Ribbit! Ribbit!"* / *"Ribbit?"*; doktorn: *"Kind cartoon animal doctor saying a pleased encouraging "Good!"…"*). Tagningarna valdes med engelsk whisper (rätt ord, ingen uppläst prompt), tystnaden bortklippt, samma topp som den svenska filen. Råfiler i `produktion/ljud-original/effekter/<familj>-en/`. Sanna har inte lyssnat än.

Zebrans och lammets hej (`gnagg-gullig-1e`, `-1f`, `gnagg-mjuk-hej`, `-hej-b`, `ba-gullig-1`) gjordes om med bara djurnamnet i prompten ("zebra foal", "lamb"): med "a whinny/bleat shaped like the word" sa alla tagningar "Bye!". Björnen behöver inga: `brum-gullig-1`/`1b` säger redan "Hello!" (använd dem i stället för 1c/1d). Zebrans gamla engelska `gnagg-gullig-1/1b/8/8b` läser upp prompten och används inte.

Zebrans "nej" på engelska (052-en, Sanna 4/12 "change zebra english no"): `gnagg-nej-en/gnagg-nej-3` och `gnagg-mjuk-en/gnagg-mjuk-nej`, prompt *"Tiny cute cartoon zebra foal saying a short "No!" in English, one soft falling syllable, a little surprised and a little disappointed, gentle, not angry, sweet high child-like voice, no other words, close dry recording"*, 0,8 s, influence 0,55; tagning 1 (`gnagg-nej-3`) och 3 (`gnagg-mjuk-nej`, 0,7 s, topp −7 dBFS; bytt från tagning 2 2026-12-04, som whisper hörde som "Bye!") av 4, tystnaden bortklippt, samma topp som de svenska. Råfiler i `produktion/ljud-original/effekter/gnagg-nej-en/`.
