# Ljuden

**Källor** (bytta 2026-12-22 från datorns inbyggda instrument, Sanna: *"Byt till fria ljud"*, *"or do elevenlabs"*). `toner.py` bygger fraserna, alla i rad: `provlyssna-ljud.m4a`.

| Instrument | Källa | Licens |
|---|---|---|
| Trumman (tom med pinnar), pianot (flygel), flöjten (sopranblockflöjt), triangeln, maracas (stor shaker) | [VCSL](https://github.com/sgossner/VCSL), Versilian Studios | CC0 |
| Trumpeten, fiolen | [VSCO 2 CE](https://github.com/sgossner/VSCO-2-CE), Versilian Studios | CC0 |
| Xylofonen | repots `effekter/xylofon/` | CC0 |
| Gitarren, dragspelet | ElevenLabs Sound Effects med prompterna nedan, originalen i `kallor/` | ElevenLabs-kontots villkor |

Gitarren är ett anslag som spelas tre gånger, det sista klingar ut (5 s), och dragspelet en hel fras ur ElevenLabs (4,75 s): Sanna 2026-12-22 *"mer dragspel och längre gitarr"*. Reserv: `kallor/dragspel-elevenlabs-reserv.mp3`, gungande oom-pah. Maracas ur ElevenLabs skakade hela tiden och passade inte bildens skak.

**Byta ett ljud:** lägg den nya filen som `assets/ljud/effekter/gissa-<sak>/gissa-<sak>-1.m4a`, ändra tonernas tider i `SLAG` i `ljud.py` om de skiljer sig, och kör `python3 ljud.py`. Pinnarna, stråken och klubborna följer de tiderna.

Prompter till ElevenLabs Sound Effects, om det behövs:

## 1. Trumman (`trumma`)
Length: 2.0 seconds. Close, dry sound of three soft, slow, evenly spaced beats on a small wooden drum with a natural skin, played with two wooden sticks, warm and round, with a clear start and a natural ending. Only this one drum, friendly and never sharp, no background, room noise or music; absolutely no spoken words in any language

## 2. Pianot (`piano`)
Length: 2.5 seconds. Close, dry sound of an acoustic grand piano playing five simple single notes, each one clearly higher than the last with wide steps between them, even and unhurried, the last note ringing out softly. Only this one piano, no chords, no melody from an existing song, no background or room noise; absolutely no spoken words in any language

## 3. Gitarren (`gitarr`)
Length: 4.5 seconds. Close, dry sound of a nylon-string acoustic guitar playing three slow, gentle downward strums of bright major chords, evenly spaced with a clear pause between them, the last strum ringing out long and soft. Only this one guitar, no melody, no singing, no background or room noise; absolutely no spoken words in any language

## 4. Trumpeten (`trumpet`)
Length: 1.9 seconds. Close, dry sound of a friendly brass trumpet playing two short notes and one longer note, each higher than the last, soft and round, never piercing, with a clear start and a natural ending. Only this one trumpet, no melody from an existing song, no background or room noise; absolutely no spoken words in any language

## 5. Flöjten (`flojt`)
Length: 2.5 seconds. Close, dry sound of a wooden recorder playing four soft, slow single notes that rise gently, breathy and sweet, never shrill, with a clear start and a natural ending. Only this one recorder, no melody from an existing song, no background or room noise; absolutely no spoken words in any language

## 6. Fiolen (`fiol`)
Length: 2.4 seconds. Close, dry sound of a violin playing one long, smooth bowed note followed by two short, higher bowed notes, warm and singing, never scratchy or sad, with a clear start and a natural ending. Only this one violin, no melody from an existing song, no background or room noise; absolutely no spoken words in any language

## 7. Triangeln (`triangel`)
Length: 2.4 seconds. Close, dry sound of a small steel triangle struck once with a thin metal beater, one clear, bright, soft ring that slowly fades away. Only this one triangle, one single strike, never sharp, no background, room noise or music; absolutely no spoken words in any language

## 8. Maracas (`maracas`)
Length: 1.9 seconds. Close, dry sound of a pair of wooden maracas filled with small dry seeds, two short soft shakes with a pause between them, then one longer rattling shake, with a clear start and a natural ending. Only these maracas, no background, room noise or music; absolutely no spoken words in any language

## 9. Dragspelet (`dragspel`)
Length: 4.8 seconds. Close, dry sound of a small accordion playing a short, cheerful, bouncy phrase of about six separate major chords in an easy oom-pah rhythm, warm and reedy, with clear gaps between the chords, ending on one longer chord. Only this one accordion, no melody from an existing song, no singing, no drums, no background or room noise; absolutely no spoken words in any language

## 10. Xylofonen (`xylofon`)
Length: 2.4 seconds. Close, dry sound of a small wooden xylophone playing five cheerful, quick single notes stepping upward one bar at a time, bright, woody and short, never piercing, the last note ringing out. Only this one xylophone, no melody from an existing song, no background or room noise; absolutely no spoken words in any language
