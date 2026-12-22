# Instrumental introjingel för tyska och polska

**Förhandsvisning: Sanna har inte valt tagning än.** Tre tagningar utan sång till sångintro v2 för Kleine Kreide och Mała Kredka (Sanna 2026-12-22: *"also just instrumental for polski and german"*). Samma jingel används för båda språken: det finns inga ord i den, och kanalerna får samma igenkänning. Gjorda 2026-12-22 med ElevenLabs Music via API:t (`POST /v1/music`, `model_id: music_v1`, `output_format=mp3_44100_192`) med `gor.py`.

| Fil | Klang | Song-id hos ElevenLabs |
|---|---|---|
| `jingel-instr-a.mp3` | klockspel, ukulele, handklapp, bas, C-dur (närmast den svenska jingelns instrument) | `zqXsT9bgKipymic1ZKBI` |
| `jingel-instr-b.mp3` | vissling, ukulele, handklapp, shaker, G-dur | `lKfIgDTiRWFwiTD8Os7k` |
| `jingel-instr-c.mp3` | leksakspiano, marimba, pizzicato, ukulele, tamburin, F-dur (**rekommenderas**) | `CJic9qUNDKiYuXCKdpx9` |

Klangen är den som beställdes i prompten. Tagningarna är mätta, inte bedömda med öronen.

`.mp3` är originalen, orörda. I introt ligger de som `produktion/youtube/sang-intro-v2/fframes/media/jingel-instr-*.m4a`: 1,35 s tystnad före, sänkta till ca −15 LUFS som den svenska jingeln (a −0,7, b −5,5, c −0,5 dB), AAC 256 kbit/s. Inget är klippt; introt tonar ut de sista 0,35 s av filmen (8,35–8,7 s).

```bash
ffmpeg -i jingel-instr-c.mp3 -af "adelay=1350:all=1,volume=-0.5dB,aresample=48000" -c:a aac -b:a 256k ../../produktion/youtube/sang-intro-v2/fframes/media/jingel-instr-c.m4a
```

## Mätt (ffmpeg ebur128 och librosa)

Tider i filen; inom parentes i introt (+1,35 s).

| | A | B | C |
|---|---|---|---|
| Längd | 6,71 s | 6,71 s | 6,71 s |
| Tempo | 98 slag/min | 98 slag/min | 98 slag/min |
| Första slaget | 0,03 s (1,38) | 0,03 s (1,38) | 0,06 s (1,41) |
| Ta-da, sjunde slaget | 3,73 s (5,08) | 3,72 s (5,07) | 3,70 s (5,05) |
| Sista tydliga anslaget | 4,93 s (6,28) | 3,72 s (5,07) | 4,93 s (6,28) |
| Hörs till (−35 dB) | 5,51 s (6,86) | 4,87 s (6,22) | 5,98 s (7,33) |
| Integrerad ljudstyrka | −14,3 LUFS | −9,5 LUFS | −14,5 LUFS |
| Topp | −0,7 dBFS | −0,6 dBFS | −1,0 dBFS |
| LRA | 4,7 LU | 4,1 LU | 1,2 LU |

- Slagen ligger på introts 1,39 / 2,0 / 2,61 …, och ta-da:t på samma slag som den svenska jingeln har under "Kom och se!" (5,04 s i samma mätning). Titeln börjar poppa 4,95 s och är framme på slaget.
- C spelar jämnt vidare efter ta-da:t, så blommorna (5,56 och 6,17 s) har musik under sig. I B är det nästan tyst efter 6,2 s, 1,7 s före kritsvepet (7,9 s).

## Prompterna, exakt som de skickades

### A

- positive_global_styles: `instrumental toddler TV show intro jingle`, `98 BPM`, `bright and cheerful`, `warm and friendly`, `simple hummable melody`, `C major`, `ukulele`, `glockenspiel lead melody`, `hand claps`, `soft upright bass`
- negative_global_styles: `vocals`, `singing`, `humming`, `spoken word`, `heavy drums`, `synth pads`, `electronic`, `hectic`, `dark`, `distorted guitar`, `slow intro`, `ambient`
- Del 1 "Hook", 3670 ms, inga lines
  - positive: `the melody starts on the very first beat`, `one clear melody note per beat`, `glockenspiel plays a playful call and answer tune`, `ukulele strum and hand claps`, `climbs upward into the ending`
  - negative: `quiet start`, `slow build`, `vocals`
- Del 2 "Ta-da ending", 3000 ms, inga lines
  - positive: `big happy ta-da hit with the whole band on the very first beat`, `glockenspiel flourish`, `one last ukulele chord that rings out`
  - negative: `vocals`, `new melody`, `fade into new section`

### B

- positive_global_styles: `instrumental toddler TV show intro jingle`, `98 BPM`, `bright and cheerful`, `warm and friendly`, `simple hummable melody`, `G major`, `whistled lead melody`, `ukulele`, `hand claps`, `shaker`, `bouncy upright bass`
- negative_global_styles: `vocals`, `singing`, `humming`, `spoken word`, `heavy drums`, `synth pads`, `electronic`, `hectic`, `dark`, `distorted guitar`, `slow intro`, `ambient`
- Del 1 "Hook", 3670 ms, inga lines
  - positive: `the melody starts on the very first beat`, `one clear melody note per beat`, `a catchy whistled tune`, `bouncy ukulele, claps on beats two and four`, `climbs upward into the ending`
  - negative: `quiet start`, `slow build`, `vocals`
- Del 2 "Ta-da ending", 3000 ms, inga lines
  - positive: `big happy ta-da hit with the whole band on the very first beat`, `short whistled flourish`, `one last bright ukulele chord that rings out`
  - negative: `vocals`, `new melody`, `fade into new section`

### C

- positive_global_styles: `instrumental toddler TV show intro jingle`, `98 BPM`, `bright and cheerful`, `warm and friendly`, `simple hummable melody`, `F major`, `toy piano lead melody`, `marimba`, `pizzicato strings`, `ukulele`, `tambourine`
- negative_global_styles: `vocals`, `singing`, `humming`, `spoken word`, `heavy drums`, `synth pads`, `electronic`, `hectic`, `dark`, `distorted guitar`, `slow intro`, `ambient`
- Del 1 "Hook", 3670 ms, inga lines
  - positive: `the melody starts on the very first beat`, `one clear melody note per beat`, `skipping toy piano tune`, `marimba and pizzicato bass bounce along`, `climbs upward into the ending`
  - negative: `quiet start`, `slow build`, `vocals`
- Del 2 "Ta-da ending", 3000 ms, inga lines
  - positive: `big happy ta-da hit with the whole band on the very first beat`, `toy piano and marimba sparkle`, `one final warm chord that rings out`
  - negative: `vocals`, `new melody`, `fade into new section`
