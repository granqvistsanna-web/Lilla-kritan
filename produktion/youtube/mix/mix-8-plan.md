# Mix 8 – Färgsånger 2: blå, silver, turkos, orange, grön, lila (plan 2026-12-04, utkast)

**Önskemål (Sanna 4/12):** en ny mix med färgsångerna blå, silver, turkos, orange, grön och lila. Bara sånger, inget annat emellan (som Mix 4).

Motorn är `scenmix.sh` (Mix 6 och 7): ett intro, en kritövergång i varje skarv (skillen `kritovergang`), prenumerera-kortet och outrot sist. Delarna och klipptiderna står i `mix-8/delar.sh`.

## Sångerna

Sångerna klipps aldrig (Sanna 1/12): varje sång börjar när kritan börjar rita (efter avsnittets intro) och går hela vägen till slutet. Längden är ungefär mixens del, räknad från ritandet.

| Färg | Avsnitt | Film | Ca längd i mixen | Läge 4/12 |
|---|---|---|---|---|
| Turkos | 070 Turkosa ubåten | `turkosa-sangen-v6e-forhandsvisning.mp4` | 2:48 | **inte klar:** förhandsvisning v6e 4/12, feedback pågår, slutrendering saknas |
| Silver | 071 Silverraketen | `avsnitt-071-grovklipp.mp4` | 2:54 | **inte klar:** grovklipp 3/12, Malins ritintro-repliker saknas, slutrendering saknas |
| Orange | 006 Orangea båten **v2** | `v2/film/avsnitt-006-v2.mp4` (28/11) | 3:39 | klar. **v2 i mixen (Sanna 4/12).** v2 laddas inte upp som egen video, bara i mixar (Sanna 4/12) |
| Grön | 014 Gröna traktorn **v2** | `film/avsnitt-014-v2-grovklipp.mp4` (27/11) | 3:31 | klar. **v2 i mixen (Sanna 4/12).** "Grovklippet" är byggt av scenerna i full kvalitet (1080p30, molnrenderade 27/11 för J13), så ingen ny rendering behövs. Introt är det korta, 7,3 s: sången och ritandet börjar vid 7,3, inte 9,0. v2 laddas inte upp som egen video, bara i mixar (Sanna 4/12) |
| Blå | 012 Blå mopeden v3 | `mix-6/bla-sangen.mp4` (återanvänds) | 2:57 | klar (1/12), med i Mix 6 |
| Lila | 008 Lila cykeln v2 | `film/avsnitt-008-final.mp4` | 3:45 | klar (1/12), med i Mix 6 |

**Ca 19:30 sång + intro 9 s + kortet och outrot ≈ 20 min.** Miniatyrens tidsbricka: "20 min".

Alla sex är v2 (art direction v2). v1 av orange och grön tas inte med: sedan Mix 4 är mixarna bara v2.

Blå och lila är redan med i Mix 6. Det gör inget i en färgmix.

## Ordning (Sanna 4/12: lila först, turkos sist)

Två färger som liknar varandra (turkos, blå, grön) ligger aldrig bredvid varandra, och två vattensånger (ubåten, båten) inte heller. Med turkos sist måste silver ligga före den: blå och grön är för lika, orange är också vatten.

1. Intro: **"Färgsånger 2"**, mixintrot med ny titel, i lila som första sången
2. **Lila sången** – cykeln, behåller sin kritiris som i Mix 6
3. **Gröna sången** – bondgården
4. **Orangea sången** – sjön
5. **Blå sången** – mopeden, slutar där `bla-sangen.mp4` slutar
6. **Silversången** – rymden
7. **Turkosa sången** – havet, sist: behåller sitt hej då och slutet
8. Prenumerera och outrot

## Del 2 av Färgsånger (Sanna 4/12: ingen punkt som avdelare)

Mix 4 (https://youtu.be/rvq6PHpKOK0) har miniatyren "Färg- / sånger" och titeln "Färgsånger! 🎨 …". Mix 8 blir dess andra del, och det syns på fyra ställen:

- **Introt:** titeln "Färgsånger 2" (inte "Mix · …"). `FARGER.mix = { ...FARGER.lila, sv: 'Färgsånger 2' }`.
- **Miniatyren:** samma uppställning som Mix 4, "Färg- / sånger" i strimman, men **lila strimma** och en stor **2:a som klistermärke** (skillen `klistermarken`, siffror blir klistermärken) bredvid ordet. Tidsbrickan "20 min".
- **YouTube-titeln:** `Färgsånger 2! 🎨 Lila, gröna, orangea, blå, silver- och turkosa sången | Lilla Kritan`
- **Beskrivningen:** första raden säger att det är del 2 och länkar del 1 (Mix 4). Spellistan "Färgsånger – lär dig färgerna", så att delarna ligger efter varandra.

**Mix 4 döps om till "Färgsånger 1! 🎨 Rosa, röda, bruna och gula sången + fler barnsånger | Lilla Kritan"** (Sanna 4/12). Inte gjort än: Chrome-tillägget var inte anslutet och den inbyggda webbläsaren är inte inloggad på YouTube. Uppdatera `mix-4/youtube.md` när det är gjort.

## Skarvarna

- Början: som Mix 6, kritans ritande, hela sången. Introts slut täcks av första delens kritövergång.
- Slut: varje sång utom den sista slutar efter sitt hej då, före prenumerera-kortet och outrot. Ljudet tonas ut de sista 0,5 s, aldrig mitt i ett ord eller en ton som fortsätter.
- Övergång: `kritovergang`, 2,1 s, färgen är nästa sångs färg, vartannat åt andra hållet (`-h`). a (klotter) är grunden, c (regnbåge) en gång, in i den sista sången (turkos). Silver har ingen övergång än: `node verktyg/kritovergang/render.mjs a-<silver>`.
- Nivå: alla delar −15 LUFS.

## Att bestämma (Sanna)

1. ~~Orange och grön~~: **v2** (Sanna 4/12).
2. ~~Ordningen~~: lila först, turkos sist (Sanna 4/12).
3. ~~Titel~~: "Färgsånger 2" (Sanna 4/12). Mix 4 döps om till "Färgsånger 1" (Sanna 4/12, inte gjort än).

## Utkastet (4/12)

`mix-8/delar.sh`, introt `mix-8/intro/` ("Färgsånger 2", lila) och silverövergången `a-9aa1b0` är gjorda. Utkastet byggs med `bash produktion/youtube/mix/scenmix.sh mix-8` → `mix-8/mix-8.mp4`. Turkos är förhandsvisningen v6e och silver grovklippet (1280×720).

- **Silver:** sångens instrumentala slut tonar ut under prenumerera-kortet (till sångtid ca 171,5). I mixen klipps den där kortet börjar, med 0,6 s uttoning, alltså ca 3,6 s instrumentalt slut bort. Sanna 4/12: klippet går bra ("Cut is fine").
- **Turkos** börjar 9,9 s in, där introts egen kritövergång har öppnat, så att mixens regnbåge inte läggs på en annan övergång.

## Slutbygget (4/12 14:12)

Alla sex sånger är slutfilmer: 008 (`avsnitt-008-final.mp4`, 13:22), 014 v2 (scenerna slutrenderade 1080p30 4/12, `avsnitt-014-v2-grovklipp.mp4`), 006 v2, 012 (`mix-8/bla-sangen.sh`, kopia av Mix 6:s skript på 012:s slutfilm med blåbären), 071 (`avsnitt-071.mp4`, 1920, byggd ur de slutrenderade scenerna) och 070 (`avsnitt-070.mp4`). Samma längder som utkastet, så klipptiderna i `delar.sh` gäller. `mix-8.mp4`: 19:26, 1080p30, −14,1 LUFS, QA ren (svart bara i slutets uttoning). Förra bygget: `mix-8-forra.mp4`.

## Kvar

1. Sanna tittar på mixen (skarvarna).
2. Ladda upp; Mix 4 döps om till "Färgsånger 1".
