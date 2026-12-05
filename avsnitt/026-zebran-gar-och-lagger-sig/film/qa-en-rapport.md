# QA – avsnitt-026-en.mp4 (Bedtime with the Zebra, engelska)

Granskat 2026-12-05, filmen från 2026-12-04. Inget behövde fixas, och filmen är oförändrad.

**Ladda upp på nytt: nej.** Den schemalagda videon (9 dec 09:00, https://youtu.be/ipRRDBWUlA8) har rätt fil.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| – | Miniatyren säger "Bed Time!" medan titeln och rösten säger "Bedtime". På amerikansk engelska skrivs det i ett ord. Miniatyren följer samma tvåordsstil som "Sandcastle Time!" (028). Den ligger i `verktyg/miniatyr.html` (utanför avsnittsmappen, och en annan session har ändringar i filen), så den är inte ändrad. Byt till `['Bedtime!']` där om Sanna vill. Då räcker det att byta miniatyren i Studio, och videon behöver inte laddas upp igen. | notering |
| 1:25–1:39 | 11 s mellan "A sip of water first?" och "Ahh! Nice cool water." Zebran går till nattbordet, tar glaset och dricker två klunkar, med trav, slurp och mmm. Pausen är fylld med handling. | notering |
| 3:41,2 | Zebrans gäspning börjar samtidigt som Shannys "Yaaawn. So sleepy." Det är avsiktligt (de gäspar ihop), och orden hörs. | ok |
| 3:05,3 | "Where's the teddy? Can you see it?" (38) kommer 0,60 s efter "Oh no, it's lost! Can you help?" (36). Det är precis på gränsen. | ok |

## 1. qa-film.sh

- Längd 287,6 s (4:48), I −14,2 LUFS, true peak −1,3 dBFS.
- svart: 4:40,0–4:41,0 (före prenumerera-kortet) och 4:46,8–4:47,5 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod och röst tvärt vid klipp (35 klipp): tomma.
- boil film: tom (median 0,0 px/s, gräns 4,0).

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla repliker som raderna använder finns, i rätt ordning och med rätt text: 01–20, 32–33 (vattnet), 34–36, 38, 37, 24–26, 29–31, 11–12 (tack för filten), 27 och 28.
- 21–23 i `en/rost.txt` används inte. Det är de gamla nallereplikerna, som ersattes av 34–38.
- Whisper fastnade en stund vid tittut (1:46) och upprepade "Peek-a-boo!". Tidsstämplarna efter 2:18 är grova, men texten är hel.
- Inga svenska ord: zebrans hej och hej då är de engelska ljuden ("Hi!", "Bye-bye!").
- Inga ord är avklippta.

## 3. Tempo

- Tiderna räknades ur `storyboard/rader.mjs` med `EN=1` (Shannys längder i `rostdata-en.mjs`) plus introts 5,2 s. Scenens slut (4:40,2) stämmer med filmen.
- Alla pauser mellan Shanny-repliker är minst 0,6 s (kortast 38, se tabellen). De flesta är 3–8 s.
- Reaktionsslagen finns: zebrans hej, jippi, gäspningar och mysiga suckar kommer efter replikerna.
- Shanny kommer efter handlingen: hoppet i sängen före "Ooh… such a soft, cozy pillow!", nallens skutt före "Yawn… night-night, teddy!", filten som ritas före "A blanket!".

## 4. Bild (1 bild/s hela filmen, 6 bilder/s runt 1:39, 3:23 och 3:56, 3 bilder/s runt 1:24–1:34)

- Introt *Little Animal Stories!* (boken med zebran i fönstret) är rätt och slutar 5,2 s.
- Kritan ritar zebran i ritintrot.
- Glaset (1:24–1:34): zebran går till nattbordet och tar glaset i handen. Inget går genom något.
- Hoppet upp i sängen (1:43–1:44): zebran hoppar över fotänden och landar i sängen bakom den, inte genom den.
- Tittut bakom kudden, lampan släcks, månen.
- Nallen (3:23–3:27): den skuttar upp bakom kudden och zebrans huvud och sätter sig bredvid zebran. Den går bakom zebran, inte genom den.
- Filten ritas (3:56). Det som såg ut som två kritor på 1 bild/s är en enda krita på 6 bilder/s. Zebran lägger sig på sidan och sover.
- Det engelska prenumerera-kortet är sist, efter svart.
- Inga tjocka vita kanter och ingen figur som snurrar.

## 5. Ljud

- Loudness: I −14,2 LUFS, true peak −1,3 dBFS. Det är 0,2 dB över målet −1,5 dBTP, men det är satt-ihop.sh:s limiter (samma som de andra avsnitten), så YouTube sänker inte nivån. OK.
- Puff-ljudet är CC BY, och krediten står i beskrivningen.
- Inga hörbara klick. Musiken dränker inte rösten.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig, enkel amerikansk engelska för små barn: "Time for bed, little zebra?", "Uh-oh. Not sleepy yet?", "Sweet dreams! See you soon!". Det är inte en rak översättning (den svenska "Ska vi säga tack?" är "Thank you, crayon!").
- Inga djurnamn i det som sägs: "little zebra", "the teddy".
- Inget "What can it be?" och inget "babies".
- Titeln "Bedtime with the Zebra" och miniatyren ("Bed Time!", "5 min") hör ihop. Filmen är 4:48. Se tabellen om stavningen.
- Kapitlen (0:00–4:17) stämmer med replikernas tider.

**Klar att ladda upp: ja.**
