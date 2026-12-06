# QA – avsnitt-055-en.mp4 (Brushing Teeth, engelska)

Granskat 2026-12-05, filmen från 2026-12-04 20:44 (257,5 s, schemalagd 8 dec). Inget ändrat eller renderat om.

**Klar att ladda upp: ja.** Ingenting måste fixas och ingenting bör fixas. Det som står nedan är noteringar, och de flesta finns likadant i den svenska 055.

**Ladda upp på nytt: nej.** Filmen är oförändrad.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 0:45,6–0:47,4 | Slutet på rävens ljud (`rav-gullig-7`) ligger kvar på full styrka ca 0,4 s in i "Mmm, yummy!". Orden hörs tydligt. | notering |
| 1:45,4–1:46,3 | Rävens fniss (`rav-fniss`) går in i början av "Too big!". Orden hörs. | notering |
| 2:32,0–2:32,6 | Rävens ljud (`rav-gullig-3c`) går in i "Ha-ha!" i början av "Does that tickle your nose?". Skrattet och ljudet smälter ihop, och orden hörs. | notering |
| 1:15, 2:15,9, 3:12,6, 3:43,3 | Samma sak i liten skala: svansen på rävens ljud nuddar början av nästa replik (under 0,3 s, låg nivå). Samma tajmning som i svenska 055. | notering |
| 1:30–1:39 | Den stora lila tandborsten flyger in och vänds på plats, och nuddar rävens öra ett par bildrutor. Den är "trollad" av kritan, så det läses inte som att något går igenom. | notering |
| hela | True peak −1,4 dBFS, 0,1 dB över målet −1,5. Hörs inte. Det är inte värt en ny uppladdning. | notering |

## 1. qa-film.sh

- Längd 257,5 s, I −14,4 LUFS, true peak −1,4 dBFS.
- Svart: 4:10,0–4:10,9 (kritirisen och svart före prenumerera-kortet) och 4:16,8–4:17,5 (slutet). Båda är avsiktliga.
- Alla kontroller är tomma: fryst >3 s, tyst >3 s, färgomfång, boil kod, krita kod, boil film (median 1,7 px/s, gräns 4,0) och röst tvärt vid klipp (9 klipp).
- `qa-film.sh` läser den svenska `rader.json`. EN-rösterna kollades separat med `SPRAK=en python3 verktyg/qa-scen.py --rost assets/ljud/roster/raven-borstar-tanderna-en avsnitt/055-raven-borstar-tanderna/en`: tomt, alltså ingen röstfil som börjar eller slutar mitt i ett ord.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 42 repliker i `en/rost.txt` finns, med rätt text. Filmen har replikerna 35–41 (den stora tandborsten, den lagom tandborsten, "Too small… too big… and just right!") på sina platser mellan 17 och 18, som scenen är byggd. Inga saknas, inga är extra, och ingen spelas två gånger (kontrollerat i `rader-en.json`).
- Whisper hörde "Here you go, little fox!" och "Thank you, crayon!" två gånger (2:03–2:09) och "Look! Look!" (1:24). Det var fel i den långa transkriptionen: ett kortklipp av 2:03,5–2:10,5 ger bara "Here you go, little fox. Thank you, crayon."
- Inga svenska ord slinker igenom: inget hej, ja, nej eller tack. Rävens "Hi!" (0:24,5) och "Bye-bye!" (4:01,6 och 4:06–4:07) är de engelska ljuden.
- Inga ord är avklippta. Röstkollen i qa-scen är tom.

## 3. Tempo

- Kortaste hörbara pausen mellan två Shanny-repliker är 1,47 s (#01 → #02). Alla andra är längre, alltså över 0,6 s överallt.
- Replikerna kommer efter handlingen: tandborsten ritas, sedan "Oh! A toothbrush!", och den stora tandborsten landar före "Whoa!".
- Rävens ljud ligger på slaget mellan replikerna, men svansen på några av dem går in i nästa replik (se tabellen).

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Introt *Little Animal Stories!* (bokomslaget, kritan rör sig, boken öppnas) är rätt och slutar 5,2 s.
- Ritintrot (tandborsten) och zoomen in i badrummet ser bra ut. Vit blixt i övergången vid 0:19 är den vanliga övergången.
- Den lilla tandborsten, den stora lila (se tabellen) och den lagoma ser bra ut och hamnar i tassen.
- Tandkrämen gömmer sig bakom muggen (3:00) och tas fram utan att gå genom muggen.
- Borstningen (3:14–3:33): tandborsten ligger mot tänderna, inte inne i huvudet.
- Hej då och kritirisen ser bra ut. Det engelska prenumerera-kortet ("Subscribe", klockan, fjärilen) är sist.
- Inga tjocka vita kanter, ingen fryst eller svart bild utöver iris och slut, ingen figur som snurrar.

## 5. Ljud

- Effekterna (borsta, plopp, glitter, kritan) finns med på sina ställen.
- Musiken dränker inte rösten: whisper får ut varje replik ordagrant ur hela mixen.
- Loudness I −14,4 LUFS (mål ca −14), true peak −1,4 dBFS (se tabellen).

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Manuset är naturlig amerikansk engelska för små barn: korta utrop, upprepning ("Brush, brush… one, two, three!"), frågor till barnet.
- Inga djurnamn sägs ("little fox"), inget "What can it be?", inget "babies".
- Titeln, beskrivningen och kapitlen matchar filmen och miniatyren. Kapitlen mättes 5 dec på den här filmen. Stickprov i whisper: 0:21 "Hi there, little fox!" (0:21,7), 1:39 "A giant toothbrush" (1:39,4), 3:01 "There it is! Behind the cup!" (3:01,4), 3:49 "Ready to go play?" (3:49,1).
- Krediten för `borsta` (CC BY 4.0) står i beskrivningen.
