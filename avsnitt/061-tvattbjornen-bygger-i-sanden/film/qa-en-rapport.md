# QA – avsnitt-061-en.mp4 (Beach Day with the Raccoon, engelska)

Granskat 2026-12-06. Inget behövde fixas, och filmen är oförändrad.

**Ladda upp på nytt: nej.** Den schemalagda videon (15 dec 09:00, https://youtu.be/Q4kKSU9-77o) har rätt fil.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 1:15,8 | "Raccoons love to wash things!" är artnamnet i plural (ett faktum om tvättbjörnar), inte ett namn på figuren. Det är OK. | ok |
| 3:13–3:29 | 16 s från "where's the bucket?" till "There it is! In the waves!", med 5 s tittpaus för barnet. Hinken guppar i vågorna i närbild. Det är avsiktligt. | ok |
| – | qa-film flaggar "35-kan-du-hjalpa (20a +2,0 s)" i den svenska `rader.json`. Det gäller inte EN. | ok |

## 1. qa-film.sh

- Längd 276,3 s (4:36), I −14,5 LUFS, true peak −1,5 dBFS.
- svart: 4:28,8–4:29,7 (före prenumerera-kortet) och 4:35,5–4:36,2 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, röst filer och röst tvärt vid klipp (34 klipp): tomma.
- boil film: tom (median 0,0 px/s, gräns 4,0).

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 45 repliker i `en/rost.txt` finns, i rätt ordning och med rätt text.
- Whisper hörde "…back to the puddle" (48) som "The water in the puddle". Det är whisper, inte rösten.
- Whisper upprepade tvättbjörnens fniss ("Hehehehe") runt 1:48–2:05, och tidsstämplarna 3:26–3:40 är grova. Texten är ändå hel.
- Inga svenska ord: tvättbjörnens hej och hej då är de engelska ljuden ("Bye-bye!").
- Inga ord är avklippta. Skrattet i 53 ("Ha-ha!") hörs.

## 3. Tempo

- Tiderna räknades ur `scener/stranden/rader-en.json` plus introts tider. Scenens slut (4:28,9) stämmer med filmen.
- Alla pauser mellan Shanny-repliker är minst 0,6 s. Kortast är 01a → 01b (0,99 s) och 21 → 22 (1,00 s), de flesta är 2–3 s.
- Inga djur- eller röstljud ligger över en replik.
- Reaktionsslagen finns: tvättbjörnens "Hey!", brrr, fniss och jippi kommer mellan replikerna.
- Shanny kommer efter handlingen: vågen före "…and now the bucket is full!", vattnet som hälls före "splash!", vågen som bär tillbaka hinken före "Got it!".

## 4. Bild (1 bild/s hela filmen, 6 bilder/s runt 2:38, 2:45, 3:26, 3:33 och 3:57)

- Introt *Little Animal Stories!* är rätt, och kritan ritar spaden i ritintrot.
- Vågen (2:38–2:43) når upp till tvättbjörnen, och hinken hålls bakom kroppen. Inget går genom något.
- Hällningen (2:46–2:50): vattnet rinner ur hinken ner i gropen.
- Hinken i vågorna (3:26–3:33) guppar i närbild. Vågen bär den upp på sanden (3:33–3:36), och tvättbjörnen tar den.
- Plasket (3:57–4:03): tvättbjörnen hoppar i sjön och det stänker. Fötterna står i vattnet, inte genom kanten.
- Det engelska prenumerera-kortet är sist, efter svart.
- Inga tjocka vita kanter och ingen figur som snurrar.

## 5. Ljud

- Loudness: I −14,5 LUFS, true peak −1,5 dBFS. OK.
- `blubb` är CC BY 4.0, och krediten står i beskrivningen före subscribe-raden.
- Inga hörbara klick. Vågljudet dränker inte rösten: whisper får ut varje replik ur hela mixen.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig, enkel amerikansk engelska för små barn: "Dig, dig, dig! Whoa, what a deep hole!", "That's a tricky one, huh?", "Splash, splash! Hey, it's splashing all the way over here!". Det är inte en rak översättning.
- Inga djurnamn i det som sägs: "little raccoon", "the bucket".
- Inget "What can it be?". "Hmm… what's it going to be?" (02) är en annan replik.
- Inget "babies": beskrivningen säger "little kids".
- Titeln "Beach Day with the Raccoon" stämmer med miniatyren ("Beach Day!", "5 min"). Filmen är 4:36.
- Kapitlen (0:00–4:17) stämmer med replikernas tider (alla inom en sekund före repliken).

**Klar att ladda upp: ja.**
