# Läget för ABC väska A

## Börja här (29/12)

**Läge: slutrenderad.** Sanna godkände A 29/12 (*"Ja, slutrendera A"*). Filmen: `../abc-vaska/a/film/abc-vaska-a-klar.mp4`, 1920 × 1080, 5:03 (303,2 s), −15,1 LUFS, på feedbacksidan som `ABC-a4` (klar). Samma bild som den godkända förhandsvisningen (jämförd ruta för ruta). Miniatyren (`thumbnail/miniatyr-strimma.png`, hjälten med `thumbnail/hjalte.sh`) och `youtube.md` är godkända av Sanna 29/12. Kvar: uppladdning på YouTube. Inget är committat.

- [x] `manus.md`, `rost.txt` (62 repliker, 1 830 tecken), `bilder.md`, `ljud.md`
- [x] nya ljud (`gor-ljud.py`). **Ingen har lyssnat på dem**
- [x] turkos väska och alla Flow-bilder
- [x] scenen `../abc-vaska/a/src/film.rs`, handmått, stillbilder, utkast, täta bilder (6/s)
- [x] `qa-film.sh` på det rättade utkastet: tomma rader
- [x] oberoende granskning av första utkastet, rättningarna kontrollerade i nya filmen
- [x] Sannas anteckning på `ABC-a4` (4:26 *"polish legs sitting"*): variant 2, inlagd 29/12
- [x] slutet på (29/12): övergången, kritcirkeln runt älgen och ankan, prenumerera-kortet
- [x] älgen hälsar (29/12): `a1` och `h2`, ljuden i `ALG` i `film.rs`. **Ingen har lyssnat på dem i filmen**
- [x] Malins röst (Sannas ja 29/12) och tiderna efter den, se nedan. **Ingen människa har lyssnat på den**
- [x] Sannas ja till utkastet med röst (29/12)
- [x] slutrendering (29/12). `qa-film.sh` flaggar fyra stilla bilder på ca 3,5 s (`2b`, `3b`, `4b`, `5b`: älgen är borta och letar), likadana i den godkända

## Malins röst inlagd 2026-12-29

- Sex hela tagningar i ElevenLabs v4 (`produktion/ljud-original/roster/alfabet/abc-vaska-a/`), delade till `assets/ljud/roster/alfabet/abc-vaska-a/`, 62 filer. **1 830 tecken, ingen omtagning.** Replikerna är som i `rost.txt`.
- Tider: `2b` 3,0 → 3,3 s, `4q` 2,4 → 2,5, `f1` 9,4 → 9,5, och andra repliken i `g2`, sista i `g5` och `f1` 0,1–0,2 s senare. Rösten är inte nedsaktad. *"Hej då, A!"* 2,85 → 2,9.
- Älgens ljud (`ALG`): hej och hihi i `a1`, aha `1a`, hihi `2i` och `4i`, hmm `3a`, hmpf `3g`, hej `h2`, alla mellan Malins repliker. Två fniss som låg över rösten är flyttade (`5x`, `g7`).
- Orden i uppräkningarna (`f1`, `g5`, `h1`) kommer med 0,1–0,5 s paus. De följer motorns takt, som i de andra bokstäverna.
- Whisper hör *"Hej då, Alien"* i sista hejdået när filen spelas för sig, som i S, G och T, men rätt i hela tagningen och i filmen. Lyssna gärna på *"Armarna åker upp"* (0:38, hörs som "arman") och *"Alligator börjar på A"* (3:19, hörs som "börjar gå A"): orden är lite hopdragna. `qa-film.sh` på filmen: tomma rader.
- Förra utkastet utan röst: `../abc-vaska/a/film/aldre/abc-vaska-a-snabb-2-utan-rost.mp4`.

## Benen på ankan: variant 2 (Sannas val 29/12)

Sanna efter tredje utkastet: *"legs on duck still look wonky"*, *"do you have to draw new legs?"*, *"show me the four leg variants"*. Inga nya ben ritas: älgens vanliga benbilder ligger nu bakom kroppen och framför ankan (`benen()` i `film.rs`, i stället för `plagget`), och älgen sitter lägre.

Fyra varianter: `ben-varianter.jpg` och `ben-varianter-rorelse.jpg` (två lägen i dinglingen). `BEN` = vinkel, isär, ner. `SITS` = hur lågt älgen sitter.

| Nr | `BEN` | `SITS` |
|---|---|---|
| 1 | 12,6,-10 | 0.545 |
| 2 | 27,30,-8 | 0.56 |
| 3 | 12,18,-48 | 0.56 |
| 4 | 38,44,4 | 0.56 |

Sanna: *"ta variant 2 för benen på ankan, rendera A och lägg på slutet älgen ankan"*. Talen är konstanterna `BEN` och `SITS` i `film.rs`. Slutet, från `../abc-vaska/`: `bash ../../../../verktyg/rendera-plats.sh bash avslut.sh a a/film/abc-vaska-a-snabb.mp4 --mitt 1065,550 --ring 500` (`--ring` är nytt: kritcirkeln rymmer både älgen och ankan). Filmen: `../abc-vaska/a/film/abc-vaska-a-snabb-klar.mp4`, `qa-film.sh`: bara det svarta före och efter kortet, −15,1 LUFS. `g6`, `g7` och `h2` är kontrollerade i täta bilder. Förra versionen: `film/aldre/abc-vaska-a-snabb-3-gamla-benen*.mp4`.

Tidigare samma dag provades ben med böjda knän och ett hopp upp på ankan. De är borttagna.

## Älgen hälsar (29/12)

| Tid | Malin | Älgen |
|---|---|---|
| `a1` 2,6 | Hej, älgen! | 4,2: ett litet skutt, en stor vink, `alg-hej-1` vid 4,25 |
| `a1` 5,7 | Vart ska älgen? | 7,2: `alg-hihi-2`, och sedan simhoppet som svar. Hoppet låg förut före frågan (`SVIKT` flyttar det) |
| `h2` 0,3 | Hej då, älgen! | 1,7: vinkar med avokadon, `alg-hej-2` |
| `h2` 2,9 | Hej då, A! | |

Hejet krockar inte med Malin (kontrollerat mot hennes filer). Utan röst läggs älgljuden i `ljud()`, med röst av motorn (`algljud`).

## Granskningen

Rättat: avokadon hölls vid örat och såg ut som en telefon (nu framför hakan, `mikrofon()`), armbanden var svåra att se på armen, sakerna flög genom älgen i `g5` (nu över hornen), älgen skrattade före strålen i `f2`, vinkningen i `h2` syntes inte (nu med avokadon) och sista strålen nådde inte badmössan.

Lämnat: luftmadrassen blir en randig pelare när den växer (det är skämtet), hornet går bakom A-märket när älgen kommer från vänster, ögonbrynen ritas ovanpå badmössans kant, ankan är lite mindre än de andra sakerna i `h1`.

## Bilderna

| Bild | Läge |
|---|---|
| armpuffarna (paret 2, en för sig 1), armbandet (2), alligatorn (1), luftmadrassen (2), ankan (1), badmössan (4) | klara, urklippta |

## När en bild är klar

1. Kopiera båda tagningarna till `assets/rekvisita/<sak>/original/` (mössan: `klader/badmossa/original/`), sätt tagningen i `skript/klipp.py`.
2. `uv run --with pillow --with numpy --with scipy produktion/youtube/alfabet/abc-vaska-a/skript/klipp.py`
3. Från `abc-vaska/`: `uv run --with pillow --with numpy --with scipy --with opencv-python-headless motor/bygg-media.py a`
4. Måtten i `film.rs` (`sak(…)`, `Ting.wh`, `Ritad.wh`, `BANDWH`, `PUFF`, `SKIVOR`, `FILM.plagg`) ska vara lika med `a/data/matt.json`.

## Att rendera

Full upplösning, från `abc-vaska/a/`: `bash ../../../../../verktyg/rendera-plats.sh ../../../../../target-rust/release/abc_vaska_a render -o film/abc-vaska-a.mp4` (ca 2,5 min), sedan `avslut.sh` som ovan.

Från `abc-vaska/`: `bash a/utkast.sh` (bygger och renderar genom kön, sparar loggen, renderar om en gång om `Compilation took longer` finns där).
