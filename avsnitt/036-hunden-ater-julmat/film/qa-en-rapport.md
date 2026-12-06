# QA – avsnitt-036-en.mp4 (Hunden äter julmat, engelska)

Granskat 2026-12-06, `--snabb`-förhandsvisningen som byggdes 6 dec. Fixarna är gjorda och filmen är ihopsatt igen 2026-12-06 (den förra ligger i `film/aldre/avsnitt-036-en-fore-qa.mp4`). Bara ljudet ändrades: scenens bild (`scener/koket/koket-en.mp4`) är orörd, effektspåret gjordes om med `render.mjs --en --bara-ljud`. Svenska versionen är oförändrad.

**Klar för slutrenderingen i molnet: ja.** Allt som bör fixas är fixat. Förslaget om vickningen i 3:00 är kvar för Sanna.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 2:53,5 | "There it is!" (#25, samma fil som 042:s `36-ja-dar`) slutade tvärt mitt i s:et i "is": filen tar slut på full nivå. En ny v4-tagning gav samma tvära slut (ElevenLabs klipper s:et där). **Fixat:** 40 ms uttoning på slutet av `assets/ljud/roster/hunden-ater-julmat-en/25-ja-dar-bakom-ljusen.m4a`, så att s:et klingar av i stället för att klippas. Längden oförändrad. | bör fixas → fixat |
| 0:49,8 / 1:20,4 / 1:41,9 / 4:12,4 | Klick i kanten av fyra Shanny-filer: de sista 10–15 ms (och första i #7) hoppade upp till −25…−38 dB, som en liten knäpp efter "…is empty.", "Thank you, crayon!", "A gingerbread cookie!" och "Bye-bye, little puppy!". **Fixat:** 8 ms intoning och 15 ms uttoning på `07-julbordet-tomt`, `12-tack`, `15-en-pepparkaka` och `36-hej-da-hunden` (bara kanterna, längderna oförändrade). | bör fixas → fixat |
| 0:54,8 | Det ledsna vov:et efter "Uh-oh. The Christmas table is empty." slutade bara 0,14 s före "Hmm… what should we do?" (under 0,4 s luft). **Fixat:** #8 börjar 0,3 s senare på engelska (`storyboard/rader.mjs`, rad 4, `EN ? 1.6 : 1.3`), nu 0,44 s luft. Radens längd och bilden är oförändrade. | bör fixas → fixat |
| 1:54,4 | Hundens glada vov-ja när han ser maten slutade 0,12 s före "Whoa! So much Christmas food!". **Fixat:** #17 och fnisset efter börjar 0,3 s senare på engelska (rad 11), nu 0,42 s luft. | bör fixas → fixat |
| 3:21,2 | "Look! The crayon is drawing a **big** towel!": handduken är liten (ungefär en halv tallrik) och svenskan säger bara "en handduk". **Fixat** (Sanna 6/12): ny Shanny-tagning (ElevenLabs v4) "[happy] Look! The crayon is drawing a towel!" i `en/rost.txt` och `assets/ljud/roster/hunden-ater-julmat-en/29-kritan-ritar-handduk.m4a` (2,76 s, förut 3,36 s; rena kanter). Rad 19d har fast längd, så bara ljudet gjordes om. | bör fixas → fixat |
| 3:00,7–3:06,6 | "Whoa! Whoa, whoa… uh-oh!" är 3,5 s (svenska "Oj! Oj, oj, oj!" 2,1 s). Glaset börjar vicka 0,5 s före repliken och vickningen har nästan dött ut (ca 1°) när "uh-oh!" kommer; sedan står det still 1,3 s innan det skvätter. Läser ändå som vick → skvätt. **Förslag:** låt vickningen avta långsammare på engelska (`'19a'` i `index.html`, `exp(-(tl - 2.2) * 0.6)` → ca 0.35 med `?en`) och rendera om rad 19a. | notering |
| 1:49,5 | "And a glass of milk!": glaset ritas bakom ljusstaken och syns bara som en vit kant mellan ljusen. Avsiktligt (det ska letas fram i 2:44), samma som på svenska. | notering |
| hela | `qa-scen.py` flaggar "egen krita" i `scener/koket/index.html`: 036 är gjort före kritan-ritar-regeln (från 052). Rättas när avsnittet renderas om på riktigt, inte i den här QA:n. | notering |
| 0:43,8 | Magkurret tonar ut under början av "Oh! A rumbly tummy!" (0,2 s, 7 dB under Shanny). Avsiktligt: kurret först, repliken efter. | notering |

## 1. qa-film.sh

Kört på den nya filmen efter fixarna.

- Längd 272,1 s (4:32), I −14,9 LUFS, true peak −1,6 dBFS.
- svart: 4:24,5–4:25,5 (kritirisen stängs, svart före prenumerera-kortet) och 4:31,3–4:32,0 (slutet). Båda avsiktliga.
- krita kod: "egen krita" i `scener/koket/index.html`. 036 är gjort före regeln (gäller från 052; äldre rättas när de renderas om). Kritan ser ut och rör sig som i de andra filmerna, så det är en notering, inte något för den här QA:n.
- boil film: median 0,0 px/s. Förhandsvisningen är `--snabb` (960×540, 15 fps), så måttet säger inget här; boil kod är tom (line boil rätt i koden).
- fryst >3s, tyst >3s, färgomfång, boil kod, röst tvärt vid klipp (5 klipp): tomma. (Röst rader/filer skrivs inte ut: scenen har ingen `rader.json`, tiderna står i `storyboard/rader.mjs`, se 2 och 3.)

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 36 repliker i `en/rost.txt` (rad 11, tack-frågan, finns inte på engelska) finns i filmen, i rätt ordning och med rätt text. Whisper på varje fil för sig hör exakt manus. I hela filmen hör den "Oh, the cookie" i stället för "Now the cookie" och "Oh, the Christmas table" i stället för "Uh-oh. The Christmas table"; filerna för sig hörs rätt, och "Uh-oh" finns kvar i #7 (whisper skriver ofta "Uh-oh" som "Oh").
- Inga svenska ord. Hundens ljud är engelska ("Hi!", "Yeah!", "Bye-bye!" från 021) eller ordlösa (vov, mmm, fniss).
- Avklippt: bara #25 (s:et, fixat) och klicken i kanterna (fixade). Ingen replik börjar mitt i ett ord.

## 3. Tempo

- Mellan två Shanny-repliker är kortaste pausen 1,6 s (#7 → #8), alla andra 2,4 s eller mer. Ingen under 0,6 s.
- Hundljud före nästa replik: alla har nu minst 0,42 s luft (två fixade, se tabellen).
- Långa pauser (över 5 s) har handling i bild: ritintrot (kritan ritar hunden, 5,3 och 7,6 s, hunden trippar in), kritan ritar skinkan och glaset, gisspauserna (5,5 s efter "drawing something", 6,1 s efter "Can you see the milk?" med skimret efter 3 s), sniffandet, "Can you say Merry Christmas" (5,1 s, barnet säger god jul). Inga döda tystnader.

## 4. Bild (1 bild/s hela filmen, 6 bilder/s runt rörelserna)

- Det engelska julintrot *Little Animal Stories!* med hunden (röd bok, paket, kritan) är rätt och slutar 5,2 s.
- Ritintrot: konturen ritas, fylls i inifrån på "Oh! A puppy!". Hunden trippar in, går uppför pallen och hoppar till stolen bakom bordet utan att gå genom bordet.
- Det som sägs syns när det sägs: ljusen i närbild på "the candles are glowing", tom tallrik på "the table is empty", skinkan, pepparkakan, mjölken (bakom ljusen, se tabellen), smulorna på nosen, glaset som dras fram på "There it is!", pölen, handduken som torkar ("all clean" när pölen försvinner), mjölkmustaschen, vinkningen på "Bye-bye".
- Inget går genom något: glaset bärs fram över bordet, tassen håller glaset framför munnen, handduken glider på duken.
- Kritirisen runt hunden, svart, sedan det engelska prenumerera-kortet ("Subscribe" med fjärilen och klockan) sist.

## 5. Ljud

- Shanny ligger tydligt över julmusiken och effekterna: effekterna under hennes repliker är 7–30 dB lägre (kurret −23,5, nosen −26,5, slicket −26 mot Shanny ca −16 dB).
- Tickandet är lågt (vol 0,15). Inga avklippta effekter.

## 6. Språk (`en/rost.txt` mot `rost.txt`)

- Naturlig amerikansk engelska för små barn, korta meningar, inte rak översättning ("A rumbly tummy!", "Ready to eat?", "That's okay. Accidents happen.", "Wipe, wipe… all clean!").
- Inga djurnamn ("little puppy", "the puppy"), inget "What can it be?", ingen tack-fråga (Shanny säger direkt "Thank you, crayon!").
- Avvikelser från svenskan som är bra: "Hi there, little puppy!" i stället för "Hej, hej!", "Here you go" för "Varsågod", "See you soon!" utan extra "Bye-bye" (finns redan i #36).
- "a big towel" stämmer inte med bilden: ändrat till "a towel" med en ny tagning, se tabellen.
