# QA: 054 Lammet badar, engelska slutfilmen (5 dec 2026)

## Fixat 5 dec 2026 (ny film 305,4 s, förra i `film/aldre/avsnitt-054-en-fore-qa-fix.mp4`)

Bara engelska: `storyboard/rader.mjs` `ORD.svar`/`ORD.bat` och `SLAG` b4 bakom `EN`, scenen läser dem (svenska `rader.json` och svenska tider oförändrade, jämförda mot HEAD). Bara rad 4, b4, 10 och 21 renderades om (full upplösning, skarvade in i bildspåret); b4 fick 0,5 s mer, så allt efter 1:54 ligger 0,5 s senare (kapitlen i `en/youtube.md` mätta om).

| Tid (ny film) | Fix | Kontroll |
|---|---|---|
| 0:24.4 | Lammets hej är engelska `ba-gullig-en/ba-gullig-1` (som 024), volym 1,0 som det svenska | whisper: *"Hi!"* ✔ |
| 0:51.2–0:53.1 | `ba-gullig-4` 0,3 s tidigare (0,4 s efter frågan), *"Mmm… nice and warm."* 0,75 s senare, 0,5 s efter lätet | glappet −180 dB ✔, ögonen blundar med lätet |
| 1:43.6–1:50.9 | b4: tutet 0,15 s in, *"Toot-toot! The boat sails over to the duck."* 0,45 s efter tutet, bonk/pip/fniss efter *"…duck"*, *"Time to hop out of the tub!"* 0,45 s efter fnisset, nicken hinner klart | whisper hör ett *"Toot toot!"*; glappen −180 / −50 dB ✔; täta bilder: båten glider till ankan, inget går igenom något |
| 2:16.1–2:17.7 | `ba-gullig-6` 0,3 s tidigare, *"Aww, poor little lamb."* 0,5 s senare (nicken följer lätet) | glappet −180 dB ✔ |
| 3:31.3–3:33.1 | `ba-gullig-4b` 0,3 s tidigare, *"Mmm, so warm and cozy!"* 0,75 s senare | glappet −180 dB ✔ |
| skarvarna | rutorna två före och två efter varje skarv | inga hopp; skarvarna ligger på radbyten eller mitt i samma tagning med samma pose ✔ |
| qa-film.sh | I −14,0 LUFS, peak −2,7 dBFS; fryst, färgomfång, boil kod/film (1,2 px/s), krita kod, röst rader/filer, röst tvärt vid klipp: alla tomma. Tystnaderna 1:07, 2:20, 3:55, 4:56 som förut (noteringar) | ✔ |

**Klar att ladda upp: ja** (efter Sannas granskning).

## Första QA:n (film 304,9 s)

Granskad fil: `film/avsnitt-054-en.mp4` från 4/12 kl. 23:28 (304,9 s, 1920×1080, 30 fps). Den ligger nu i `film/aldre/avsnitt-054-en-fore-toppar.mp4`, för medan granskningen pågick satte en annan session ihop filmen igen med hårdare limiter (`alimiter` 0,76 → 0,66 i `satt-ihop.sh`). Den nya filmen (08:57) har byte för byte samma bildspår och samma mix (bara limitern ändrad), så allt nedan gäller den också. Peak är mätt om på den nya, se första raden.

Tider = tid i filmen (introt är 5,2 s, scenen 5,2–298,2, prenumerera-kortet 298,2–304,9).

| Tid | Vad | Allvarlighet |
|---|---|---|
| 0:00–0:02 | Peak i den granskade filmen −0,5 dBTP (gränsen −1,5), toppar bara i introt (0,4 s och 1,2 s). **Löst i den nya filmen 08:57: −14,0 LUFS, true peak −2,7 dBTP, sample peak −3,1 dBFS** ✔ | ok (fixat) |
| 0:24.4 | Lammets svar på *"Hi there, little lamb!"* är det svenska hej-lätet `ba-gullig-1` (whisper hör "Yay!"). Beslut 4/12: hej-ljuden ska bytas mot engelska "Hi!", och 024 har redan bytt till `ba-gullig-en/ba-gullig-1`. Rad `1` i `rader-en.json` (4,24 s) | måste fixas |
| 0:51.5–0:52.9 | Lammets `ba-gullig-4` (1,35 s, full styrka till slutet) ligger kvar 0,5 s in i Shannys *"Mmm… nice and warm."* (52,4). Shanny ska svara när lätet landat | bör fixas |
| 3:31.1–3:32.4 | Samma sak: `ba-gullig-4b` ligger 0,5 s in i *"Mmm, so warm and cozy!"* (211,9) | bör fixas |
| 2:15.9–2:17.0 | `ba-gullig-6` (sorgsen) ligger 0,3 s in i *"Aww, poor little lamb."* (136,7). Det här är också filmens högsta ställe (−9 dB RMS på 0,4 s), lätet och rösten adderas | bör fixas |
| 1:43.7–1:45.2 | Båtens `bat-tut-1` tutar för fullt 0,56 s in i Shannys *"Toot-toot!"* (104,6): det låter som tre–fyra tut i rad (whisper skriver "Toot, toot, toot! Toot, toot!"). Sedan pip och fniss (107,3–108,8) i slutet av *"…over to the duck"* | bör fixas |
| 2:10.9–2:11.9 | `huttra-1` överlappar början av *"Brrrr… are you chilly?"* med 0,5 s. Troligen avsiktligt (huttret och brrr ihop) | notering |
| 1:07.4, 2:19.0, 3:54.4 | Helt tyst i 3,1 / 4,0 / 4,6 s (under −50 dB). Badrumsljudet är borta i den här versionen, som det ska, men då finns ingenting under pauserna. 3:54 är letpausen (*"Can you find the brush?"*), den är avsiktlig. Värt att lyssna på om tystnaden känns död | notering |
| 4:55.1–4:58.5 | 3,5 s tystnad efter *"See you soon!"* innan kritirisen (4:57.1) och svart 1,2 s (4:57.1–4:58.3) före prenumerera-kortet. Kortet är det engelska (*Subscribe*, fjärilen, klockan) ✔ | notering |
| 0:00–0:05 | Introt *Little Animal Stories!*: boken med lammet i fönstret, kritan, boken slår upp, glid in i krämsidan ✔ | ok |
| hela filmen | Alla 45 repliker i `en/rost.txt` finns, i rätt ordning, inga svenska ord, inget "Hee-hee", inga avklippta början eller slut (varje röstfil transkriberad för sig och hela filmen med whisper `-l en`). *"Hmm… what's it going to be?"* används två gånger (ritintrot och båten), som på svenska. Dubbletterna i filmtranskriptet ("All clean! All clean!", "And so flat! And so flat!", "One hop… down we go" ×2) är whisper-upprepningar: röstfilerna har dem bara en gång | ok |
| hela filmen | Tempo: kortaste pausen mellan två repliker (tal till tal) är 0,97 s (2:53.9 *"so soft!"* → *"First, the ears"*). Ingen replik följer på under 0,6 s | ok |
| bild | Täta bilder (6/s) runt in i badet, skumhatten, båten och bonken, ut ur badet, handduken, torkningen, borsten bakom pallen, borstningen och slutet: inget går genom något, ingen figur snurrar, ingen frys eller svart utom kritirisen. Lammets hopp in och ut går över karets skumkant, inte genom den. Borsten syns bakom pallen | ok |
| qa-film.sh / qa-scen.py | fryst >3 s, färgomfång, boil kod, krita kod, röst rader, röst filer (sv och `lammet-badar-en` med `SPRAK=en`), röst tvärt vid klipp: alla tomma. Boil i filmen median 1,2 px/s (gräns 4,0), inga spann ✔ | ok |

**Klar att ladda upp (första QA:n): nej.** Lammets hej ska vara engelska "Hi!" som i 024 (beslut 4/12). Peaken är löst i den nya filmen. Överlappen vid 0:52, 2:16, 3:31 och båttutet är snabba tidsflyttar i `rader-en.json` (bara rad 4, 10, 21 och b4) och kräver en ny rendering av bara de bitarna.
