# 101 Var är mamma? – musiken (förslag 20/12)

Sanna 20/12: *"we must have diffrent musik"*. Kritans boks melodi (`kritans-bok.m4a`) ligger som platshållare i introt (`utkast-5/ljud.mjs`) och ska bort. Valt 20/12: öppningen är `dino-jingel-b.m4a` (6,8 s, kort jingel ur intro v2), subtilt (ca 0.15). Se Tagningarna och Kortare intro nedan.

## Var musiken behövs (tider i utkast 5, `storyboard/rader-3.mjs`)

| Del | Rader | Tid | Behov |
|---|---|---|---|
| Intro/titel | 01–02 | 0–14,5 s (tonas in i 03) | tema med början och slut; Malins rad 01 under kamerans utdragning, titeln landar 10–14,5 s |
| Berättelsebädd | 03–40 | ca 15–252 s | svag bädd under Malin, går att loopa |
| "Var är mamma?" | 24–26 | ca 163–178 s | kort, lite orolig, aldrig läskig (dinon blir ledsen, triceratopsen tröstar) |
| Återseendet/slutet | 41–42 | ca 256–270 s | varmt, glatt, tydligt slut |

## A. Det som redan finns (gratis)

Genomgånget: `assets/ljud/musik/`, iCloud `Lilla Kritan/Ljud/` (vaggvisor, julkalendern, oklara), `Flytt/Lilla Kritan/Ljud-arkiv`, `~/Downloads/Lilla Kritan/Musik`, `produktion/music`. Det mesta är sånger med text, julmusik, Kritans boks tagningar eller bäddar som redan används. Inget är en äventyrsmusik med början och slut, och inget passar som oroligt stycke. Valt på mätning och källornas prompter, inte på gehör:

| Prov | Källa | Vad | Passar till |
|---|---|---|---|
| [`ljud/musik-prov-1-tiny-curious-steps.m4a`](ljud/musik-prov-1-tiny-curious-steps.m4a) (17 s) | `assets/ljud/musik/tiny-curious-steps.m4a`, 4:00, ca 118 BPM. Var bädd i 094, som bytte till egen sång | ljus, nyfiken, jämn gång, lite slagverk | intro (tonas ut, har inget eget slut) eller bädd |
| [`ljud/musik-prov-2-gitarr-kalimba.m4a`](ljud/musik-prov-2-gitarr-kalimba.m4a) (26 s) | iCloud `Ljud/sanger/vaggvisor/vaggvisa-gitarr-kalimba-a.wav`, 4:10, D-dur, ca 68 BPM, Mureka. Oanvänd (b-tagningen är julkalenderns reserv) | akustisk gitarr och kalimba, varm, mörk klang | berättelsebädd (risk: vaggvisa, kan kännas sömnig) |
| [`ljud/musik-prov-3-piano-strakar.m4a`](ljud/musik-prov-3-piano-strakar.m4a) (28 s, ur 0:24–0:52) | iCloud `Ljud/sanger/vaggvisor/vaggvisa-piano-strakar.wav`, 4:00, A-dur, Mureka. Oanvänd | piano och stråkar som växer 0:30–0:45 | återseendet/slutet |

Proven är nivåjusterade till −16 LUFS och tonade in/ut.

## B. Ny musik, ett eget tema för dinoäventyret (väntar på Sannas ja)

Ett tema genom hela avsnittet: en enkel, hoppfull melodi på sex toner i F-dur. Stråkar, träflöjt, harpa, marimba/kalimba, ett mjukt valthorn och lätt handtrumma. Medvetet inget piano, ingen speldosa och ingen celesta, så att det inte låter som Kritans bok. Prompterna fungerar i ElevenLabs Music (sätt längden i fältet) och i Mureka (instrumentalt läge).

**1. Intro, 15 s** (v2, mer hoppfull, Sanna 20/12: *"a bit more hopeful intro?"*)
```prompt
Short, bright and hopeful orchestral title theme for a gentle storybook adventure for young children, like a sunrise over a green prehistoric valley with a sparkling waterfall. Exactly 15 seconds, a complete piece with a clear ending. 0 to 5 seconds: a rising harp arpeggio and warm sustained strings that lift upward, full of light. 5 to 10 seconds: lighter and quieter, leaving room for a narrator's sentence, a wooden flute plays a simple six-note melody that climbs upward, like a question full of hope, over soft pizzicato strings and gentle marimba. 10 to 15 seconds: the small orchestra blooms open, legato strings carry the melody higher, a warm French horn answers with a rising call, a light frame drum like a happy heartbeat, then a final upward phrase lands on a bright, open F major chord with a sparkling harp glissando that rings out. F major, 88 BPM, optimistic, uplifting, full of promise and wonder, the feeling that something good is about to happen. Instrumental only, no vocals, no piano, no music box, no celesta, no synths, no drum kit, no minor chords, no sound effects, no fade-out.
```

**2. Berättelsebädd, 90 s (loopas)**
```prompt
Quiet instrumental underscore for a children's storybook adventure in a prehistoric valley, to play softly under a narrator's voice. 90 seconds, steady and even, no build-ups and no climaxes. Warm fingerpicked nylon guitar and soft kalimba carry a gentle walking pattern, light pizzicato strings, and now and then a wooden flute plays fragments of a simple, hopeful six-note melody, with lots of space between phrases. Very soft hand percussion, a shaker and a frame drum, on the off beats. F major, 84 BPM, constant tempo, curious and friendly, never hectic. Mid-range only, nothing bright or piercing, so a voice sits clearly on top. Ends exactly the way it began so it can loop. Instrumental only, no vocals, no piano, no music box, no celesta, no synths, no drum kit, no sound effects.
```

**3. "Var är mamma?", 15 s**
```prompt
Short, gentle instrumental cue for the moment in a children's picture book when a little dinosaur cannot find its mother. 15 seconds. Soft sustained low strings in D minor, a lonely wooden flute plays a simple six-note melody slowly in minor, a few soft kalimba notes like drops of water, a light tremolo in the violas. Wistful and a little worried, never scary, no sudden loud notes, no deep booms. Ends unresolved on a quiet, hopeful suspended chord that leans back towards F major. 70 BPM, slightly free tempo. Instrumental only, no vocals, no piano, no music box, no synths, no drums, no sound effects, no fade-out.
```

**4. Återseendet och slutet, 25 s**
```prompt
Warm, happy instrumental finale for a children's storybook adventure, when a little dinosaur finds its mother by a waterfall. 25 seconds, a complete piece. Starts with a soft harp glissando, then legato strings and a warm French horn play a simple, memorable, hopeful six-note melody in full, a wooden flute and gentle marimba answer, a soft frame drum like a calm heartbeat. Grows to a warm, glowing but not loud peak at about 14 seconds, then settles; the last phrase slows slightly and resolves to F major with one long held string chord and a single kalimba note that rings out. F major, 84 BPM. Joy, relief and safety, like a hug. Instrumental only, no vocals, no piano, no music box, no celesta, no synths, no drum kit, no sound effects, no fade-out.
```

Melodin blir inte exakt samma i fyra separata tagningar. Vill vi ha samma tema överallt kan de göras som en enda låt med fyra delar (ElevenLabs sektioner) och klippas isär.

## Rekommendation

Gör bara **1 (intro, 15 s)** och **4 (slutet, 25 s)** nytt, ca 40 s musik. Använd `vaggvisa-gitarr-kalimba-a` (prov 2) svagt som berättelsebädd, och låt bädden tystna i "var är mamma?" (rad 24–26) i stället för ett eget oroligt stycke; tystnaden och Malins röst bär det. Om bädden känns för sömnig: gör 2 också.

## Tagningarna (Sanna 20/12, ElevenLabs Music)

Sanna gjorde fyra: intro v1 och v2, bädden (2) och slutet (4). "Finding Mother" kom två gånger med samma ljud (samma PCM-md5), så det är en tagning. Originalen ligger i `produktion/ljud-original/musik/101-dino/`, och filerna att använda, nivåjusterade till ca −16 LUFS, ligger i `assets/ljud/musik/dino/`. Allt hörs i [`ljud/musik-prov-dino.m4a`](ljud/musik-prov-dino.m4a) (95 s): intro v2, intro v1, bädden 0:00–0:20, bäddens loopskarv (0:82–0:90 och sedan 0:00–0:06) och slutet.

| Fil | Original | Längd | Mätt |
|---|---|---|---|
| `dino-intro.m4a` (**vald**, Sanna 20/12: *"v2, the hopeful one"*) | *Sunlight Over the Valley*, prompt 1 v2 (hoppfull) | 15,0 s | jämnt fullt 0–11 s, ingen tyst lucka 5–10 s, klingar ut 11–14,4 s; C/F-dur |
| `dino-intro-forsta.m4a` | *Sunny Prehistoric Valley Theme*, prompt 1 v1 | 15,0 s | tyst start (0–1,5 s), dipp vid 5 s, fullt 6–11 s, klingar ut till 13,9 s; F-dur |
| `dino-badd.m4a` | *Prehistoric Valley Walkabout*, prompt 2 | 90,0 s | jämn, lite starkare 45–65 s, slutet lika starkt som början (går att loopa, lyssna på skarven); ca 86 BPM, F-dur |
| `dino-slut.m4a` | *Finding Mother at the Waterfall*, prompt 4 | 25,0 s | tyst första 10 s (−33 dB), höjdpunkt 12–17 s, sista tonen klingar ut vid 24 s; C-dur |

**Till huvudsessionen (ljud.mjs):** introt från 0 s. v2:s melodi är slut vid ca 11 s och klingar ut medan titeln landar (10–14,5 s). Den spelar lika starkt under Malins rad 01, så den ska ligga lågt där, som platshållaren gör. Slutet börjar svagt, så lägg det ca 10 s före återseendet (rad 41, ca 256 s): höjdpunkten 12–17 s hamnar då när dinon kommer fram till mamma.

**Nivå (Sanna 20/12: *"its a bit loud but we can try it"*):** prova introt lägre än platshållaren. `kritans-bok.m4a` ligger på −19 LUFS och `dino-intro.m4a` på −16, så samma `0.35` i `ljud.mjs` blir ca 3 dB starkare. Sanna samma dag: *"i think for this it should be more subtle"*. Börja därför med **0.15** för introt (ca 4,5 dB under platshållaren), **0.08** för bädden under Malin och **0.18** för slutet. Musiken ska ligga i bakgrunden, aldrig ta över rösten eller ljuden. Höj bara om Sanna tycker att den försvinner.

## Kortare intro som jingel (Sanna 20/12: *"and shorter, like an opening jingle"*)

Klippt ur `dino-intro` (v2) på taktslagen. Tagningen går i ca 89 BPM, så en takt är 2,7 s: takt 1 börjar 0,07 s, takt 4 (kadensen) 8,24 s och slutackordet ligger vid ca 10,3 s. Skarvarna är 80 ms överblandning på ett slag. Hörs i [`ljud/musik-prov-jingel.m4a`](ljud/musik-prov-jingel.m4a) i ordningen a, b, c med 1,5 s tystnad emellan.

| Fil | Längd | Klipp |
|---|---|---|
| `dino-jingel-a.m4a` | 8,9 s | takt 1 + takt 4 till slutet (öppningen, sedan kadensen och utklingningen) |
| `dino-jingel-b.m4a` (**vald**, Sanna 20/12: *"b, 6.8 s"*) | 6,8 s | takt 1 + bara slutackordet från 9,55 s |
| `dino-jingel-c.m4a` | 5,8 s | bara takt 4: kadensen och slutackordet |

## Inlagd i utkast 5 (20/12)

`utkast-5/ljud.mjs`: jingeln b från 0 s (0.15), bädden från rad 03 (0.08, tonas in 3 s), tyst rad 24–26 ("var är mamma?"), tillbaka från rad 27, ut när slutet (0.18) börjar 10 s före rad 41. Bara ljudet byttes i `film/utkast-5.mp4` (bilden kopierad, förra filmen i `film/aldre/utkast-5-forra.mp4`). Bädden ligger ca 17 dB under mixen (−37,5 mot ca −20 LUFS).

Sanna om öppningen: *"music opening is fast and dramatic maybe visuals can be a camera panning dino land birds eye?"*: introts bild bör följa jingeln, en kameraåkning ovanifrån över dalen. Det är scenkod (`utkast-5/src/lib.rs`), inte gjort här.
