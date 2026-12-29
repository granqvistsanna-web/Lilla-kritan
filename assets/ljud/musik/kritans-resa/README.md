# Kritans resa: jingeln till introt (prov 21/12)

Tre tagningar till introt "lilla planeten" (`produktion/kritans-resa/intro/`), som i dag går på de första 10 s av `tiny-curious-steps.m4a`. Gjorda 2026-12-21 med ElevenLabs Music via API:t (`POST /v1/music`, `model_id: music_v1`, `output_format=mp3_44100_192`), med en kompositionsplan i tre delar: sjungen titel 4 s, på vägen 3 s, ta-da 4 s. C valdes först (Sanna 21/12: *"c"*) och ligger i introt nu, men var *"a bit too boring"*. Andra omgången, D–F, är livligare och bara instrument (se nedan). **Vald: F** (`resa-jingel-f.m4a`, melodika och banjo; Sanna 21/12: *"f"*): 120,0 slag/min, första slaget 0,07 s, ta-da 7,28 s, sista ackordet 7,55 s, i filens tid.

| Fil | Sort | Song-id hos ElevenLabs |
|---|---|---|
| `resa-jingel-a.m4a` | sjungen, varm kvinnoröst, C-dur | `JBi90tCzdj2p3TeiUiFO` |
| `resa-jingel-b.m4a` | sjungen, barnröst, G-dur, annan melodi | `tjHqCwTc1NvpaPcf0SHn` |
| `resa-jingel-c.m4a` | bara instrument, C-dur | `0D8u0tVd54Vsjh2scmdg` |
| `resa-jingel-d.m4a` | omgång 2, vissling, klapp, shaker, gående bas, C-dur | `WoGn7Q4EsiyAuEngUdxr` |
| `resa-jingel-e.m4a` | omgång 2, leksakspiano, marimba, pizzicato, F-dur | `ZypTZZeD5qPYTKF8pWMk` |
| `resa-jingel-f.m4a` | omgång 2, melodika, banjo, borstar, G-dur | `NK05mWa8Ixmo0pkRPjO5` |

`resa-jingel-*.mp3` är originalen som de kom från ElevenLabs. `.m4a` är samma ljud omkodat till AAC 256 kbit/s, stereo, 44,1 kHz, annars orört (ingen klippning, toning eller nivå).

## Text

- A: *"Kritans resa! / Nu åker vi!"*
- B: *"Kritans resa! / Kom, så åker vi!"*
- C: ingen text.

Inga djur och inget platsnamn sjungs, så samma jingel passar alla avsnitt. Whisper (small, svenska) hör resraden ("nu åker vi", "kom så åker vi") men inte titeln tydligt. Det kan bero på att whisper har svårt med sång, men lyssna efter om "Kritans resa" går att höra.

## Prompterna, exakt som de skickades

Alla tre: `"model_id": "music_v1"` och tre delar på 4000 + 3000 + 4000 ms.

### A

- positive_global_styles: `children's travel jingle`, `120 BPM`, `C major`, `bright and curious`, `warm and friendly`, `toy-like acoustic instruments`, `ukulele`, `glockenspiel`, `hand claps`, `soft upright bass`, `little whistle`, `warm female vocal singing in Swedish`
- negative_global_styles: `heavy drums`, `synth pads`, `electronic`, `hectic`, `dark`, `distorted guitar`, `male vocal`, `spoken word`
- Del 1 "Sung title", 4000 ms, lines `Kritans resa!`, `Nu åker vi!`
  - positive: `starts right on the first beat`, `ukulele strum and hand claps`, `clear cheerful vocal, one short phrase per bar`
  - negative: `long intro`, `humming`
- Del 2 "On the road", 3000 ms, inga lines
  - positive: `instrumental only`, `bouncy ukulele and upright bass`, `whistle melody`, `rising glockenspiel run at the end`
  - negative: `vocals`
- Del 3 "Ta-da ending", 4000 ms, inga lines
  - positive: `instrumental only`, `glockenspiel ta-da flourish on the first beat`, `one last ukulele chord that rings out`
  - negative: `vocals`, `fade into new section`

### B

- positive_global_styles: `children's travel jingle`, `120 BPM`, `G major`, `sunny and curious`, `warm and friendly`, `toy-like acoustic instruments`, `plucked ukulele`, `glockenspiel`, `hand claps`, `soft upright bass`, `little whistle`, `young child's voice singing in Swedish`
- negative_global_styles: som A
- Del 1 "Sung title", 4000 ms, lines `Kritans resa!`, `Kom, så åker vi!`
  - positive: `starts right on the first beat`, `plucked ukulele and soft upright bass`, `the melody climbs upward step by step`, `clear happy vocal, one short phrase per bar`
  - negative: `long intro`, `humming`
- Del 2 "On the road", 3000 ms, inga lines
  - positive: `instrumental only`, `glockenspiel melody over bouncy ukulele`, `hand claps on beats two and four`, `rising whistle slide at the end`
  - negative: `vocals`
- Del 3 "Ta-da ending": som A

### C

- positive_global_styles: `children's travel jingle`, `instrumental`, `120 BPM`, `C major`, `bright and curious`, `warm and friendly`, `toy-like acoustic instruments`, `ukulele`, `glockenspiel`, `hand claps`, `soft upright bass`, `little whistle`
- negative_global_styles: `vocals`, `singing`, `heavy drums`, `synth pads`, `electronic`, `hectic`, `dark`, `distorted guitar`
- Del 1 "Title", 4000 ms, inga lines
  - positive: `starts right on the first beat`, `ukulele strum and hand claps`, `whistle plays a short catchy four-note motif twice`
  - negative: `long intro`, `vocals`
- Del 2 "On the road", 3000 ms
  - positive: `bouncy ukulele and upright bass`, `glockenspiel melody`, `rising glockenspiel run at the end`
  - negative: `vocals`
- Del 3 "Ta-da ending", 4000 ms
  - positive: `glockenspiel ta-da flourish on the first beat`, `one last ukulele chord that rings out`
  - negative: `vocals`, `fade into new section`

## Mätt (ffmpeg ebur128 och librosa, på m4a-filerna)

| | A | B | C |
|---|---|---|---|
| Längd | 11,05 s | 11,05 s | 11,05 s |
| Tempo | 120,0 slag/min | 120,0 slag/min | 120,2 slag/min |
| Första slaget | 0,06 s | 0,49 s | 0,06 s |
| Första ljudet | 0,02 s (sången börjar på slaget) | 0,14 s (upptakt "Kri-" före slaget) | 0,02 s |
| Sång | 0,1–4,0 s | 0,15–4,0 s | – |
| Tydligaste avslut | 7,37 s (ta-da), sista ackordet 8,05 s | 7,16 s (ta-da), sista ackordet 8,49 s | stor insats 4,0 s, sista ackordet 8,03 s |
| Hörs till (−35 dB) | 9,2 s | 9,0 s | 10,1 s |
| Integrerad ljudstyrka | −10,2 LUFS | −12,3 LUFS | −13,7 LUFS |
| Topp (true peak) | −0,4 dBTP | −1,0 dBTP | −0,4 dBTP |
| LRA | 6,0 LU | 7,2 LU | 10,1 LU |

Introts tider ligger på slagen 0,46 / 0,96 / 1,46 … (första slaget 0,46 s i `tiny-curious-steps`).

- **B** ligger redan på det rutnätet: slagen faller 0,49, 0,99, 1,49 … 5,99, 6,47, 6,98, 7,47, alltså inom 0,03 s från bildens tider utan att flyttas.
- **A och C** har slagen på 0,06, 0,56, 1,06 … Med 0,40 s tystnad först hamnar slagen på 0,46, 0,96 … och sången i A börjar då på titelpoppet (0,46 s). Ta-da och sista ackord hamnar då på 7,77 och 8,45 s (A) och 8,43 s (C), och efterklangen slutar ca 9,6 s (A) och 10,5 s (C, tonas under kritövergången).
- I alla tre kommer ta-da:t vid 7,2–7,4 s och sista ackordet vid 8,0–8,5 s, alltså 1,2–1,5 s efter ikonens pop (5,96 s), närmare zoomen (7,46 s). Bilden kan flyttas, eller ikonen poppa på ta-da:t.
- Nivån: A är högst (−10 LUFS). De andra musikfilerna ligger kring −16 LUFS, så sänk i mixen.
- C:s första 4 s är 10–13 dB tystare än resten. Det stora inslaget kommer först vid 4,0 s.

## Omgång 2: D, E, F (21/12, bara instrument)

Sanna om C: *"music is a bit too boring, keep instrumental"*. Ändrat mot C: en melodi att nynna från första sekunden i stället för ett komp, mer rörelse (klapp, shaker, studsande bas), en lekfull ledare per tagning och en liten uppbyggnad in i ta-da:t. Delarna är nu 3000 + 3000 + 4000 ms (C: 4000 + 3000 + 4000), så att ta-da:t kommer tidigare. Whisper hör ingen sång i någon av dem.

### D: vissling

- positive_global_styles: `instrumental children's travel jingle`, `120 BPM`, `C major`, `joyful, playful and full of life`, `warm and friendly`, `toy-like acoustic band`, `whistled lead melody`, `ukulele`, `hand claps`, `shaker`, `bouncy walking upright bass`, `glockenspiel`
- negative_global_styles: `vocals`, `singing`, `heavy drums`, `synth pads`, `electronic`, `hectic`, `dark`, `distorted guitar`, `slow intro`, `ambient`
- Del 1 "Hook", 3000 ms
  - positive: `full band hits together on the very first beat`, `a catchy, hummable whistled melody starts immediately`, `hand claps on beats two and four`, `steady shaker`, `bouncy walking upright bass`
  - negative: `quiet start`, `slow build`, `vocals`
- Del 2 "Build", 3000 ms
  - positive: `the whistled hook repeats one step higher`, `glockenspiel climbs upward`, `claps get a little faster`, `small build toward the ending`
  - negative: `vocals`, `breakdown`
- Del 3 "Ta-da ending", 4000 ms
  - positive: `big happy ta-da hit with glockenspiel and the whole band on the very first beat`, `a short whistled flourish`, `one final bright ukulele chord half a second later that rings out`
  - negative: `vocals`, `fade into new section`, `new melody`

### E: leksakspiano

- positive_global_styles: `instrumental children's jingle`, `120 BPM`, `F major`, `bouncy, cheeky and curious`, `warm and friendly`, `toy piano lead melody`, `marimba`, `pizzicato strings`, `tambourine`, `woodblock`, `slide whistle`
- negative_global_styles: som D
- Del 1 "Hook", 3000 ms
  - positive: `bright accent from toy piano and pizzicato strings on the very first beat`, `a short bouncy toy piano hook that you can hum, played right away`, `tambourine and woodblock tick along`, `skipping pizzicato bass`
  - negative: `quiet start`, `slow build`, `vocals`
- Del 2 "Build", 3000 ms
  - positive: `marimba answers the toy piano hook`, `playful call and response`, `rising slide whistle at the end leading into the ending`
  - negative: `vocals`, `breakdown`
- Del 3 "Ta-da ending", 4000 ms
  - positive: `sparkling ta-da hit on the very first beat with toy piano, marimba and tambourine`, `one final warm chord half a second later that rings out`
  - negative: `vocals`, `fade into new section`, `new melody`

### F: melodika och banjo

- positive_global_styles: `instrumental children's road trip jingle`, `120 BPM`, `G major`, `happy and rolling along like a little bus`, `warm and friendly`, `melodica lead melody`, `fingerpicked banjo`, `acoustic guitar`, `soft brushed snare`, `shaker`, `round upright bass`, `little bicycle bell`
- negative_global_styles: som D
- Del 1 "Hook", 3000 ms
  - positive: `band starts together with an accent on the very first beat`, `a cheerful melodica tune that you can hum, from the first second`, `rolling fingerpicked banjo`, `soft brushed snare and shaker keep a steady driving groove`, `bouncy upright bass`
  - negative: `quiet start`, `slow build`, `vocals`
- Del 2 "Build", 3000 ms
  - positive: `the melodica tune goes higher`, `two short bicycle bell rings`, `short drum fill with brushes into the ending`
  - negative: `vocals`, `breakdown`
- Del 3 "Ta-da ending", 4000 ms
  - positive: `happy ta-da hit with the whole band on the very first beat`, `one final bright chord half a second later that rings out`
  - negative: `vocals`, `fade into new section`, `new melody`

### Mätt (omgång 2, i filens egen tid)

Slagrutnätet är mätt på basens anslag, ta-da och sista ackordet med spektralflöde (onsets). Starkast = anslagets styrka delad med tagningens median.

| | D | E | F |
|---|---|---|---|
| Längd | 10,06 s | 10,06 s | 10,06 s |
| Tempo | 120,2 slag/min | 120,2 slag/min | 120,0 slag/min |
| Första slaget | 0,06 s | 0,06 s | 0,07 s |
| Rutnätet | 0,06 + 0,5 k: +0,40 s till introts 0,46 / 0,96 … | samma, +0,40 s | samma, +0,40 s |
| Uppbyggnad | visslingen glider uppåt 5,8–6,2 s | stegvis uppåt varje halvslag 6,05–6,79 s | melodikan uppåt, borstarna tätare 6,3–7,1 s |
| Ta-da | 6,55 s (2,5×), andra slaget 6,87 s (2,6×) | 7,06 s (ett slag, ta-da och slutackord i ett) | 7,28 s (2,0×, på ett halvslag) |
| Sista ackordet | 7,07 s, klingar till ca 8,3 s (−30 dB) | 7,06 s, klingar till ca 8,0 s | 7,55 s (1,8×), klingar till ca 8,1 s |
| Med +0,40 s i filmen | ta-da 6,95, slut 7,47 s | ta-da/slut 7,46 s | ta-da 7,68, slut 7,95 s |
| Integrerad ljudstyrka | −11,3 LUFS | −13,1 LUFS | −12,4 LUFS |
| Topp (true peak) | −0,3 dBTP | −1,2 dBTP | −1,5 dBTP |
| LRA | 3,9 LU | 6,0 LU | 2,6 LU |

C som jämförelse (samma mätning): rutnät 0,07 s, ta-da 7,55 s, sista ackordet 8,05 s, klingar till ca 10,1 s.

## Melodier per plats

Sanna 2026-12-29: resorna har olika melodier, den som passar platsen bäst, och de varieras (*"use them for kritans resa videos and vary them, using the one that fit best"*). Förut savannens B i alla resor, som hon tröttnade på: för kort och för ofta. Alla ligger lika starkt i mixen: nivån är −32,6 minus filens LUFS. Melodin och nivån står på `bygg-gard.py`-raden i varje resas `satt-ihop-<plats>.sh` (104: `ljud/bygg-ljud.py`).

| Melodi | Fil | Nivå | Resor |
|---|---|---|---|
| **Isen A** (vibrafon, nylongitarr; 90 s i slinga) | `isen/isen-badd-a-lang.m4a` | −15,9 dB | vinter: 106 Nordpolen, 119 Sydpolen, 136 Oslo (✅ Sanna 29/12) |
| **Savannen A** (kalimba, nylongitarr; 90 s i slinga) | `savannen/savann-badd-a-lang.m4a` | −15,4 dB | Afrika: 104 Savannen (✅ Sanna 29/12), 110 Floden, 132 Kapstaden |
| **Paris** (dragspel i lugn vals, klarinett, 96 slag/min) | `paris/paris-badd-a-lang.m4a` | −20,7 dB | 124 Paris, 135 Rom |
| **Tokyo** (koto, bambuflöjt, marimba, 80 slag/min) | `tokyo/tokyo-badd-a-lang.m4a` | −12,8 dB | 129 Tokyo |
| **Stockholm** (fiol, stålsträngad gitarr, träflöjt, 84 slag/min) | `stockholm/stockholm-badd-a-lang.m4a` | −14,7 dB | Norden på sommaren: 127 Stockholm, 126 Köpenhamn, 137 Helsingfors |
| **Varm** (nylongitarr i lugn bossa, träflöjt, 88 slag/min) | `varm/varm-badd-a-lang.m4a` | −17,4 dB | varm natur: 107 Djungeln, 120 Havet, 123 Madagaskar, 131 Brasilia; förslag 140 Kuba |
| **Landet** (akustisk gitarr, cello, filtpiano, 76 slag/min) | `landet/landet-badd-a-lang.m4a` | −14,8 dB | 108 Bondgården, 122 Hagen, 130 Washington; förslag 111 Skogen, 141 Polen |
| **Staden** (klarinett, pizzicato, piano, harpa, 84 slag/min) | `staden/staden-badd-a-lang.m4a` | −14,5 dB | 128 Berlin, 134 London |

**4 dB lägre sedan 2026-12-29** (Sanna: *"lower music in all kritans resa"*): nivåerna i tabellen är grundnivån, och `MUSIK=-4` i `nalle-flow/ljud/bygg-gard.py` läggs till i alla resor. Ändra den raden om hela serien ska upp eller ner, inte siffrorna i `satt-ihop-*.sh`. 104 har sin egen nivå i `ljud/bygg-ljud.py` (`MEL`, redan sänkt).

138 Australien och 139 Indien har ingen melodi än: välj den som passar bäst när de byggs, eller föreslå en ny. Savannens B (`savannen/savann-badd-b-lang.m4a`, −13,9 dB) och isens B används inte i nya byggen. **Publicerat får vara:** 108 är live och 104, 106 och 107 är schemalagda på YouTube med savannens B; skripten är bytta, filmerna på YouTube inte.

**De sex långa melodierna** (Paris, Tokyo, Stockholm, varm, landet, staden) är gjorda 2026-12-29 med `python3 gor-stad.py <namn>` (ElevenLabs Music, 4:00 i åtta delar à 30 s, G-dur, bara instrument; prompterna står i skriptet, ca 3 600 krediter per tagning, högst två åt gången på kontot). Sedan `python3 korta-tystnad.py` om tagningen har ett tyst hål, och `SKARV=slut python3 savannen/slinga.py a ../<namn>/<namn>-badd <slag/min>`, som jämnar nivån och gör 5:00: tagningen klingar ut, vilar 1,2 s och börjar om från början (ingen taktskarv). Sanna har inte lyssnat på dem i filmerna än.

| Fil | Song-id | Att veta |
|---|---|---|
| `paris/paris-badd-a.mp3` | `KJbbYprsdgP1bJz62Mbu` | tagningen hade 29,6 s tystnad vid 2:38 (delen *Resting* blev tyst), kortad till en takt; originalet är `-original.mp3`. Börjar om vid 3:28 |
| `tokyo/tokyo-badd-a.mp3` | `dBWz984oHABf2xINtvZ2` | två hål (6 s vid 2:49, 4 s vid 3:50) kortade till 1,5 s; originalet är `-original.mp3`. Börjar om vid 3:52 |
| `stockholm/stockholm-badd-a.mp3` | `Xg4qy4cLFXVjP15DwE71` | inga hål, börjar om vid 3:57 |
| `varm/varm-badd-a.mp3` | `2HoOhDiXfLWR0FaMziQX` | två brusskurar i ett hål vid 2:58 (hördes som "brrr brr" i 123 vid 3:09), bortklippta 29/12 i exakt fyra slag; originalet är `-original.mp3`. Börjar om vid 3:56 |
| `landet/landet-badd-a.mp3` | `OQMGVkx4YaU8iryHHuzG` | inga hål, börjar om vid 3:58. `landet-badd-a-lang-360.m4a` är samma slinga i sex minuter (`SKARV=slut LANGD=360 python3 savannen/slinga.py a ../landet/landet-badd 76`), gjord 2026-12-30 till 114 Kaninens dag, som är 5:41 |
| `staden/staden-badd-a.mp3` | `v2uxuO6xmOYTd6Y58cZS` | inga hål, börjar om vid 3:55 |
