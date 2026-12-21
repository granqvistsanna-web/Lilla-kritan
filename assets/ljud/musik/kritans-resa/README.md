# Kritans resa: jingeln till introt (prov 21/12)

Tre tagningar till introt "lilla planeten" (`produktion/kritans-resa/intro/`), som i dag går på de första 10 s av `tiny-curious-steps.m4a`. Gjorda 2026-12-21 med ElevenLabs Music via API:t (`POST /v1/music`, `model_id: music_v1`, `output_format=mp3_44100_192`), med en kompositionsplan i tre delar: sjungen titel 4 s, på vägen 3 s, ta-da 4 s. **Vald: C** (`resa-jingel-c.m4a`, bara instrument; Sanna 21/12: *"c"*). Lägg 0,40 s tystnad först, så hamnar slagen på introts 0,46 / 0,96 … (se Mätt nedan).

| Fil | Sort | Song-id hos ElevenLabs |
|---|---|---|
| `resa-jingel-a.m4a` | sjungen, varm kvinnoröst, C-dur | `JBi90tCzdj2p3TeiUiFO` |
| `resa-jingel-b.m4a` | sjungen, barnröst, G-dur, annan melodi | `tjHqCwTc1NvpaPcf0SHn` |
| `resa-jingel-c.m4a` | bara instrument, C-dur | `0D8u0tVd54Vsjh2scmdg` |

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
