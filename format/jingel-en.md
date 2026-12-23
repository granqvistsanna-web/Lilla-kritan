# Engelsk introjingel (tiny crayon tv)

## Beslut 2026-12-22: engelska får den instrumentala jingeln

Sanna: *"use intrumental for all"*, *"keep swedish as is"*, och introt *"around 5s max"*. Det engelska introt ska alltså gå på den instrumentala C, 5,5 s: se `jingel-instrumental/README.md` och `render.sh --en --kort`. Förhandsvisning tills hon har godkänt filmen; tills dess ger `--en` utan flaggor det gamla introt. De sjungna tagningarna nedan används inte, men ligger kvar.

## Sjungna tagningar (används inte)

Sanna 2026-12-22: *"create new sound for the eng intro"*. Den gamla jingeln (nedan) saknar *"Come and see!"*. De nya sjunger hela texten och går på det svenska introts tider: 8,7 s, titeln poppar på *"Come and see!"*. Den gamla används fortfarande av `render.sh --en` utan `--jingel`.

| Fil i `jingel-en-v2/` | Klang (som den beställdes) | Hur texten hörs |
|---|---|---|
| `jingel-en-v2-a.mp3` | ukulele, klockspel, handklapp, varm kvinnoröst, C-dur | allt hörs; *"Crayon"* sjungs snabbt, som *"cran"*, och whisper hör *"grand"* |
| `jingel-en-v2-b.mp3` | leksakspiano, marimba, barnkör, G-dur | svagast: whisper hör *"cranky"* för *"Crayon TV"*, och *"TV"* går knappt att hitta |
| `jingel-en-v2-c.mp3` | melodika, banjo, borstar, ung kvinnoröst, F-dur (tydligast text) | *"Crayon"* får två stavelser och *"TV, come and see"* hörs rätt |

Gjorda 2026-12-22 med ElevenLabs Music (`music_v1`, `mp3_44100_192`) med `jingel-en-v2/gor.py`. Song-id sparades inte. `.mp3` är originalen. I introt ligger de som `produktion/youtube/sang-intro-v2/fframes/media/jingel-en-v2-*.m4a`, med tystnad före och sänkta till ca −15 LUFS, inget klippt:

```bash
ffmpeg -i jingel-en-v2-c.mp3 -af "adelay=1330:all=1,volume=-2.6dB,aresample=48000" -c:a aac -b:a 256k ../../produktion/youtube/sang-intro-v2/fframes/media/jingel-en-v2-c.m4a
```

Mätt med ffmpeg ebur128, librosa och ordtider (rösten skild ut med demucs, sedan MMS forced alignment). Tider i introt, alltså med tystnaden före:

| | A | B | C | Svenska |
|---|---|---|---|---|
| Tystnad före | 1,10 s | 1,25 s | 1,33 s | – |
| Tempo | 97,5 slag/min | 98 slag/min | 98 slag/min | 98,5 slag/min |
| *"Wiggle"* (*"Rita"*) | 1,30 s | 1,39 s | 1,37 s | 1,40 s |
| *"three"* (*"tre"*) | 3,18 s | 3,17 s | 3,13 s | 3,04 s |
| *"TV"* | 4,47 s | 4,72 s (osäkert) | 4,40 s | – |
| *"Come"* (*"Kom"*) | 5,07 s | 4,98 s | 5,00 s | 5,01 s |
| *"see"* (*"se"*) | 5,69 s | 5,60 s | 5,62 s | 5,51 s |
| Hörs till (−35 dB) | 8,14 s | 7,30 s | 8,23 s | till slutet |
| Ljudstyrka, originalet | −13,9 LUFS | −13,8 LUFS | −12,4 LUFS | −15,0 LUFS |
| Topp, originalet | −1,4 dBFS | −1,1 dBFS | −1,2 dBFS | −3,1 dBFS |

Tystnaden i A är 1,10 s för att slagen, inte ordets början, ska ligga på introts rutnät; *"Wiggle"* kommer där strax före slaget.

### C2: C med upptakt

Sanna 22/12 om C: *"c is ok but it starts too late"*. Klangen är alltså vald, men introt var tyst den första dryga sekunden, medan det svenska har musik från början. **`jingel-en-v2-c2` är C med två slags upptakt före** (0,11–1,33 s), ersatt av den instrumentala korta varianten.

- Klippt, ingen ny tagning. Upptakten är C:s egna första två slag (0–1,2445 s i filen) **utan röst**: kompet skildes ut med demucs (htdemucs, mixen minus rösten) och ligger i `jingel-en-v2/upptakt-c.wav`. Kompet växlar F–C på slagen, så upptakten leder in i insatsen på F.
- Upptakten tonas ut 1,315–1,35 s, där kompet redan klingat av. C ligger hel och orörd från 1,33 s, så sången och alla tider i tabellen är desamma.
- Mätt: ljud från 0,12 s (−40 dB). Upptakten ligger på ca −19 till −34 dB per 0,1 s, den svenska på −17 till −30. Whisper hör ingen text i den.
- Byggs med `uv run format/jingel-instrumental/upptakt.py`.

### Prompterna, exakt som de skickades

#### A

- positive_global_styles: `toddler TV show intro jingle`, `98 BPM`, `bright and cheerful`, `warm and friendly`, `catchy singable melody`, `C major`, `ukulele`, `glockenspiel`, `hand claps`, `soft upright bass`, `warm female vocal singing in American English`
- negative_global_styles: `heavy drums`, `synth pads`, `electronic`, `hectic`, `dark`, `distorted guitar`, `male vocal`, `spoken word`, `autotune`
- Del 1 "Sung jingle", 5000 ms, lines `Wiggle, scribble, one, two, three,`, `Tiny Crayon TV! Come and see!`
  - positive: `two beat instrumental pickup, then the vocal`, `clear happy vocal, every word easy to hear`, `the melody lands on the last word`, `ukulele strum and hand claps`
  - negative: `long intro`, `humming`, `repeated lines`
- Del 2 "Instrumental tail", 4000 ms, inga lines
  - positive: `instrumental only`, `glockenspiel answers the melody`, `one last ukulele chord that rings out`
  - negative: `vocals`, `fade into new section`

#### B

- positive_global_styles: `toddler TV show intro jingle`, `98 BPM`, `bright and cheerful`, `warm and friendly`, `catchy singable melody`, `G major`, `toy piano`, `marimba`, `pizzicato strings`, `shaker`, `group of young children singing together in American English`
- negative_global_styles: `heavy drums`, `synth pads`, `electronic`, `hectic`, `dark`, `distorted guitar`, `male vocal`, `spoken word`, `autotune`
- Del 1 "Sung jingle", 5000 ms, lines `Wiggle, scribble, one, two, three,`, `Tiny Crayon TV! Come and see!`
  - positive: `two beat instrumental pickup, then the vocal`, `clear happy vocal, every word easy to hear`, `the melody lands on the last word`, `toy piano and marimba`, `children sing in unison`
  - negative: `long intro`, `humming`, `repeated lines`
- Del 2 "Instrumental tail", 4000 ms, inga lines
  - positive: `instrumental only`, `marimba repeats the tune once`, `pizzicato ta-da ending`
  - negative: `vocals`, `fade into new section`

#### C

- positive_global_styles: `toddler TV show intro jingle`, `98 BPM`, `bright and cheerful`, `warm and friendly`, `catchy singable melody`, `F major`, `melodica`, `banjo`, `brushes`, `upright bass`, `bright young female vocal singing in American English, playful`
- negative_global_styles: `heavy drums`, `synth pads`, `electronic`, `hectic`, `dark`, `distorted guitar`, `male vocal`, `spoken word`, `autotune`
- Del 1 "Sung jingle", 5000 ms, lines `Wiggle, scribble, one, two, three,`, `Tiny Crayon TV! Come and see!`
  - positive: `two beat instrumental pickup, then the vocal`, `clear happy vocal, every word easy to hear`, `the melody lands on the last word`, `bouncy banjo and brushes`, `the melody climbs step by step on one, two, three`
  - negative: `long intro`, `humming`, `repeated lines`
- Del 2 "Instrumental tail", 4000 ms, inga lines
  - positive: `instrumental only`, `melodica plays the tune once`, `banjo ta-da and a last chord that rings out`
  - negative: `vocals`, `fade into new section`

## Den gamla jingeln (gäller tills det korta introt är godkänt)

Samma roll som den svenska jingeln (*"Rita, rita, ett, två, tre – lilla kritan! Kom och se!"*, se `intro-outro.md`): egen text och melodi, sjungs över introts kort i himlen. Används i de engelska filmerna (Tiny Crayon TV).

```
Wiggle, scribble, one, two, three –
Tiny Crayon TV! Come and see!
```

Samma meter som den svenska raden. Fia, kritan och djuren nämns inte.

**Tagningen (6 nov 2026, "den korta"):** `jingel-en.m4a` är tagning 3 (orörd: `jingel-en-tagning3.m4a`) med tystnad före, så att *"Wiggle"* kommer på 1,4 s som i den svenska. Den sjunger bara första halvan, utan *"Come and see!"*: *"Wiggle, scribble, one, two, three"* 1,4–4,6 s (medan bokstäverna poppar fram), *"Tiny"* ca 4,9 s, *"TV!"* ca 6,3 s, musiken borta ca 7,2 s och sedan tyst. Kortet hoppar därför på *"TV!"* i det engelska introt (`T.kom` 6,2 s, hoppet toppar ca 6,4; 4,95 s i det svenska). Den längre tagningen med *"Come and see!"* på 7,3 s ligger kvar som `jingel-en-tagning1.m4a` (med den: `kom` 7,3).

### Suno-prompt

```
Title: Tiny Crayon TV
```

```
Style: bright toddler jingle, very short, ukulele, glockenspiel, handclaps, happy female vocal, 98 bpm, catchy, cheerful, short instrumental tail
```

```
Exclude styles: drums, electric guitar, autotune, rap, long intro, male vocal
```

```
Lyrics:
[Intro]
Wiggle, scribble, one, two, three –
Tiny Crayon TV! Come and see!
[Instrumental]
[End]
```

### Från tagning till intro

1. Välj den bästa tagningen och klipp den så att första sjungna ordet kommer ca 1,4 s in, som i den svenska `jingel.m4a` (98 bpm, 9,9 s). Minst 9,9 s; skriptet kapar vid 9,9 s och tonar ut sista 0,4 s.
2. Spara den som `format/jingel-en.m4a`.
3. Bygg om de engelska filmerna (introt med jingeln görs om av sig självt):

```bash
avsnitt/005-rosa-bilen/film/satt-ihop.sh en && avsnitt/007-bruna-ladbilen/film/satt-ihop.sh en
```

Finns ingen `jingel-en.m4a` ligger lågt fågelkvitter i jingelns plats i `intro/intro-med-jingel-en.mp4`. Byts tagningen ut och orden hamnar på andra tider: flytta `kom` i `T` i `intro/index.html` och rendera om introt (`node scener/render.mjs intro --en`).

### Introts bild

`intro/index.html?en` (`node scener/render.mjs intro --en` → `intro/intro-en.mp4`) i 005 och 007: ordmärket *tiny crayon tv* med samma krit-bokstäver som kanalbannern, *Episode 5 · The Pink Song* och *Episode 7 · The Brown Song*. Utan `?en` är introt det svenska, oförändrat.
