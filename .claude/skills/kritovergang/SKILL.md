---
name: kritovergang
description: Lilla Kritans kritövergångar mellan två klipp, delar eller scener – kritan ritar själv igen bilden med vaxstreck som kommer ur spetsen, och nästa bild öppnas med krit-gnistor. Tre varianter i valfri färg och riktning: A klotter, B snurra (spiral som öppnas som kritirisen), C regnbåge (fem kritor). 2,1 s, helt täckt vid klippet, med ljud. Färdig kod i verktyg/kritovergang (ett kommando fogar ihop två filmer). Use when the user says "kritövergång", "kritsvep", "crayon transition", "nice transitions", "övergång mellan delarna", "svep i mixen", "kritovergang", or when building a mix, a compilation or any join between two clips, parts or places.
---

# Kritövergång

Godkänd av Sanna 2026-11-30 (*"much better lets commit this transition as a skill so it can be reused"*), efter att ett svep med rak kant och en krita som bara följde kanten inte var fint nog (*"i think transition can be more nice"*). Det som gör den fin: **strecken kommer ur kritans spets**, har runda ändar, vaxkorn, ljusa och mörka strimmor och en tunn krämvit kant, och nästa bild öppnas **mjukt**: 1,2 s, jämna kanter utan kritflagor och boil, rörelseoskärpa (Sanna: *"drawing in looks nice, but the opening of new video looks a bit jagged"*). Kritigt in, mjukt ut.

| Typ | Vad den gör | Använd till |
|---|---|---|
| **a** klotter | kritan klottrar bilden full i ett långt drag; dragen lyfts sedan av uppåt, ett efter ett från vänster | grunden, de flesta skarvar |
| **b** snurra | kritan ritar en spiral utifrån och in; nästa bild öppnas ur mitten med en mjukt rundad ring som kritirisens | när nästa bild har något i mitten: boken, ett ansikte, pusslet |
| **c** regnbåge | fem kritor drar röd, orange, gul, grön och blå; banden glider vidare ut | då och då, som fest: före pussel eller en ny avdelning i en mix |

`-h` på slutet spegelvänder (från höger).

## Regler

- **Längd 2,1 s:** de sista 0,9 s av klippet före och de första 1,2 s av nästa täcks. Klippet byts på bild 27, när bilden är helt täckt. Ingen replik, inget svar och ingen viktig rörelse får ligga där.
- **Färgen hör till nästa del:** bokpärmens, rummets, huvudsakens eller teckningens färg. Aldrig samma färg två gånger i rad. c har alltid sina fem färger (skriv `c-000000`).
- **Variera:** i en mix byter man typ och riktning så att två lika aldrig kommer i rad. c högst var femte skarv.
- **Ingen sak i övergången** (inget äpple, inget djur) och inga effektstreck, bara kritan och gnistorna.
- **Samma vax hela vägen** (Sanna 2026-12-01: *"the transition change texture in the middle"*): vaxets textur får inte ändras när kritan slutar rita och bilden öppnas. I öppningen står hela teckningen stilla, och bara formen klipps med mjuk kant. Byt aldrig filter på själva vaxet, och lägg aldrig öppningen efter ett annat svep (mixintrot har därför inget eget svep).
- **Inget dubbelt:** börjar eller slutar klippet med ett eget kritsvep, klipp bort det eller hoppa över övergången.
- Line boil 2,5 px, ny brusbild 6 gånger/s medan kritan ritar (inbyggt), ingen medan bilden öppnas.
- Avsnittets slut använder fortfarande kritirisen, och platsbyten i redan godkända avsnitt behåller sina svep.

## Foga ihop två filmer

```bash
verktyg/kritovergang/skarv.sh fore.mp4 efter.mp4 a-f28d3c ut.mp4
```

Bilderna renderas första gången (drygt en minut per variant) till `verktyg/kritovergang/bilder/<typ>-<färg>[-h].mov`. De checkas inte in.

## I en mix (många skarvar)

1. `node verktyg/kritovergang/render.mjs a-f28d3c b-4fae4a-h c-000000 …` en gång för alla som behövs.
2. Lägg bild 0–26 över slutet av delen före (`trim=end_frame=27,setpts=PTS+(längd−0,9)/TB`) och bild 27–62 (`trim=start_frame=27,setpts=PTS-STARTPTS`) över början av nästa, **per del** innan delarna sätts ihop. I ett enda pass över en lång mix tappar ffmpeg övergångar efter ca 13 minuter. Lägg aldrig på en PNG-följd direkt: ffmpeg 9 tappade upp till sex bildrutor (2026-11-30). Räkna bildrutorna i varje del (`-count_frames`).
3. Ljudet (fyra kritdrag och ett swoosh, −10 dB) börjar 0,9 s före skarven; receptet finns i `skarv.sh`. Delen före tonas ut sina sista 0,5 s.

`produktion/youtube/mix/mix-6/svep-prov.sh` är ett exempel med tre skarvar.

## Kontroll

- Bild 25–29 ska vara helt täckta (alfa 255 i hela bilden). Det gäller alla tre i dag. Ändrar du banor eller bredder i `index.html`, mät om.
- Bild 26–30: skillnaden mellan två bilder ska vara nära 0 i `.mov`-filen (1–1,5 på bild 27 i en färdig mix är bara kodningen).
- Titta på täta bilder (9 per sekund) runt varje skarv: inget av nästa del syns före klippet, ingen figur eller replik är avklippt.
- Lyssna: inget ord hörs under kritdragen.
