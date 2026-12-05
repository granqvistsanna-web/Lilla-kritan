# QA – avsnitt-051-en.mp4 (Christmas Eve with the Leopard, engelska)

**Ladda upp på nytt: ja.** Filmen är uppladdad och schemalagd (13 dec 09:00, https://youtu.be/wMek55yax2I) och har ändrats efter granskningen: byt videofilen i YouTube Studio och klistra in beskrivningen igen (kreditraden har flyttats före subscribe-raden). Titel, kapitel och miniatyr gäller oförändrat.

Granskat 2026-12-05/06, molnrenderingen från 5 dec. Fixarna är gjorda och filmen är ihopsatt igen 2026-12-06 (den förra ligger i `film/aldre/avsnitt-051-en-fore-qa.mp4`).

**Klar att ladda upp: ja.** Allt som bör fixas är fixat. Resten är noteringar.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 3:59 | Näst sista repliken "From the crayon and all the animals." hängde i luften efter "Thanks for watching!": en halv mening utan verb. **Fixat:** ny Shanny-tagning (ElevenLabs v4) "[warm] Love from the crayon and all the animals!" i `en/rost.txt` och `assets/ljud/roster/leoparden-vaknar-pa-julafton-en/44-lilla-kritan-djuren.m4a` (3,1 s, rymdes i rad 40 utan tidsändring). | bör fixas → fixat |
| 1:41,8 | Bara 0,5 s mellan "Whoa! Ha-ha! Playtime!" och "Oh! The leopard is gone!" (under 0,6 s). **Fixat:** #49 flyttad 0,2 s senare i `scener/rader-en.json` (rad 13, 5 → 5,2 s). Leopardens titt följer repliken, så rad 13 (91,38–103,42 s i scenen) renderades om lokalt och lades in i scenens film. | bör fixas → fixat |
| 0:53,3–0:56,6 | 3,3 s helt tyst medan kritan har ritat väckarklockans kontur och svajar på väntplatsen innan klockan fylls i (samma i svenska lucka 24). **Fixat:** leoparden snarkar mjukt under väntan (`snark-pip-4` på 3,1 s i rad 6a, vol 0,55). Den sover ju fortfarande, och snarkningen fyller pausen före "An alarm clock!". Bara ljudet ändrat. | bör fixas → fixat |
| beskrivning | CC BY-raden för klankbeeld stod efter subscribe-raden. Varje beskrivning ska sluta med subscribe-raden (före hashtaggarna). **Fixat** i `en/youtube.md`. | bör fixas → fixat |
| 3:01,4 | `qa-scen.py` flaggar "röst tvärt vid klipp". Ingen Shanny-replik ligger där: #31 slutar 1,2 s före klippet och #32 börjar efter. Det är bjällrornas och glittrets slut vid klippet till "Don't you look nice", inte en klippt replik. | notering |

## 1. qa-film.sh

- Längd 258,9 s (4:19), I −14,6 LUFS, true peak −1,5 dBFS (efter fixarna).
- svart: 4:10,9–4:12,3 (kritirisen + svart före prenumerera-kortet) och 4:18,1–4:18,8 (slutet). Båda avsiktliga.
- tyst >3s: tom efter snarkningen (förut 0:53,3, 3,3 s).
- röst tvärt vid klipp (24 klipp): 181,44 s, se tabellen.
- fryst >3s, färgomfång, boil kod, krita kod, röst rader, röst filer, boil film (median 2,4 px/s): alla tomma.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 47 repliker i `en/rost.txt` finns, i rätt ordning och med rätt text, också den nya #44 ("Love from the crayon and all the animals"). Inga saknas, inga är extra.
- Whisper tappade tråden i slutet av hela filmen (upprepade "ee ee"); en omtranskribering av 2:50–4:10 ger alla repliker där i ordning.
- Inga svenska ord eller ljud. Inget är avklippt i början eller slutet av en replik.

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är nu minst 0,6 s överallt (mätt ur `scener/rader-en.json` och röstfilernas längd). Den enda kortare (0,5 s, 1:41,8) är fixad.
- Pauser över 4 s: ritintrot (6,4 s, kritan ritar strumpan), "Thank you, crayon!" → gäspningen, "Can you see the hat?" (5,2 s, barnets tittpaus) och "Merry Christmas!" → "What a cozy Christmas Eve!" (5,5 s, kramen). Alla har handling eller reaktion i bild.

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Introt *Little Animal Stories!* med leoparden är rätt och slutar 5,2 s.
- Ritintrot (strumpan), snön, leoparden som sover, väckarklockan (kritan ritar, klockan ringer), uppvaknandet och gäspningen ser bra ut.
- Tittut: leoparden hoppar bakom sängen, inte genom den, och öronen tittar fram. Efter fixen kommer titten 0,2 s senare tillsammans med repliken (kollat i den nya filmen).
- Påklädningen (strumporna, halsduken, luvan bakom blomkrukan), paketet och elefanten: inget går genom något.
- Filmen jämförd med stillbilder ur koden mitt i och i kanten av alla 48 molndelbitar: bara små kamera- och fasskillnader, inga klippta saker.
- Det engelska prenumerera-kortet är sist, efter kritirisen och svart.
- Inga tjocka vita kanter, ingen fryst bild, ingen figur som snurrar.

## 5. Ljud

- Shanny ligger tydligt över julmusiken och effekterna i hela filmen. Snarkningen i 0:53 ligger lågt (vol 0,55) under kritans svaj och hörs inte över "An alarm clock!".
- Inga klick eller avklippta effekter.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn, korta meningar. Inga djurnamn sägs, inget "What can it be?", inget "babies".
- Titel, beskrivning, kapitel och miniatyr stämmer med filmen. Längden är oförändrad (4:19) och fixarna flyttar inga kapitelstarter, så kapitlen gäller.
