# QA – avsnitt-029-en.mp4 (Apple Picking with the Leopard, engelska)

Granskat 2026-12-06. Filmen är slutrenderad i molnet 5 dec. Inget behövde fixas, och filmen är oförändrad.

**Ladda upp på nytt: nej.** Den schemalagda videon (14 dec 17:00, https://youtu.be/gOFqlqZFuAc) har rätt fil.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| – | `apple-studs` saknar källa i `assets/ljud/effekter/README.md` (tillagd 8 nov, troligen ElevenLabs). Sanna bör kolla det före 14 dec. Är det CC BY behövs en kredit i beskrivningen. | notering (väntar på Sanna) |
| – | Loudness −14,9 LUFS, 0,9 dB under målet −14 (de andra avsnitten ligger på −14,2 till −14,5). True peak −2,4 dBFS. Det hörs knappt, och YouTube höjer inte nivån. Jag mastrar inte om. | notering |
| 3:17–3:29 | 12 s mellan "There it is! Behind the tree!" och "Into the basket… plop!". Leoparden går till trädet, tar äpplet och bär det till korgen. Pausen är fylld med handling. | notering |
| 1:44–1:59 | Lugn halvbild: leoparden tittar upp mot äpplena och blir ledsen. Den är inte fryst (qa-film: fryst >3s är tomt). | ok |

## 1. qa-film.sh

- Längd 281,0 s (4:41), I −14,9 LUFS, true peak −2,4 dBFS.
- svart: 4:33,2–4:34,4 (före prenumerera-kortet) och 4:40,3–4:41,0 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod och röst tvärt vid klipp (21 klipp): tomma.
- boil film: tom (median 0,0 px/s, gräns 4,0).

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla repliker som raderna använder finns, i rätt ordning och med rätt text: 01–15, 30–35 (pallen), 16–29.
- Whisper upprepade "Look! The crayon is drawing again!" och "Here you go, little leopard!" en gång, och slog ihop meningar efter 2:51. Raderna har varje replik en gång.
- Inga svenska ord: leopardens hej och hej då är de engelska ljuden ("Hi!", "Bye-bye!").
- Inga ord är avklippta. Skratten i 14 och 25 hörs.

## 3. Tempo

- Tiderna räknades ur `storyboard/rader.mjs` med `EN=1` plus introts 5,2 s. Scenens slut (4:33,7) stämmer med filmen.
- Alla pauser mellan Shanny-repliker är minst 0,6 s. Kortast är 07 → 08 och 11 → 12 (1,00 s), de flesta är 4–8 s.
- Inga djur- eller röstljud ligger över en replik.
- Reaktionsslagen finns: leopardens "Hi!", spinnet (whisper hörde "Brrrr-ree-ee") och jippi kommer efter replikerna.
- Shanny kommer efter handlingen: äpplet som rullar före "The apple is rolling away!", äpplet som landar på huvudet före "Oops! An apple on your head!", klättringen före "Whoa! Up into the tree!".

## 4. Bild (1 bild/s hela filmen, 6 bilder/s runt 1:28, 1:44–1:59, 2:25, 3:31–3:48)

- Introt *Little Animal Stories!* är rätt, och kritan ritar leoparden i ritintrot.
- Äpplet på huvudet (1:28) ligger ovanpå huvudet och rullar ner i korgen. Inget går genom korgens kant.
- Pallen (2:25): leoparden hoppar upp på pallen och står på den, inte inne i den.
- Klättringen (3:44–3:48): leoparden går framför stammen och sedan bakom kronan från höger. Bakom, inte genom.
- Tittut i trädet och hej då. Det engelska prenumerera-kortet är sist, efter svart.
- Inga tjocka vita kanter och ingen figur som snurrar.

## 5. Ljud

- Loudness: se tabellen. Inga hörbara klick, och musiken dränker inte rösten.
- Inga CC BY-krediter behövs, om `apple-studs` inte är CC BY (se tabellen).

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig, enkel amerikansk engelska för små barn: "Oh dear. There goes another one!", "Aww. Too high to reach?", "Enjoy your apples! See you soon!". Det är inte en rak översättning.
- Inga djurnamn i det som sägs: "little leopard", "the basket".
- Inget "What can it be?". "Hmm… what's it going to be?" (02) och "Hmm… what can we do?" (08) är andra repliker.
- Inget "babies": beskrivningen säger "little kids".
- Titeln stämmer med miniatyren. Filmen är 4:41. Miniatyrens tidsbricka är räknad på uppskattningen 4:40 och visar "5 min", vilket stämmer.
- Kapitlen (0:00–4:15) stämmer med replikernas tider.

**Klar att ladda upp: ja** (redan schemalagd; kolla `apple-studs` före 14 dec).
