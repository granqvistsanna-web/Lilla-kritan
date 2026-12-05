# QA – avsnitt-049-en.mp4 (Dentist Visit with the Bunny, engelska)

Granskat 2026-12-05/06, filmen från 5 dec. Inget i filmen är ändrat: det fanns inget som måste eller bör fixas.

**Klar att ladda upp: ja.** Filmen är uppladdad och schemalagd (14 dec 09:00, https://youtu.be/Vns8n_6VFkM) och behöver inte laddas upp på nytt.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| flera | 16 tysta ställen på 3–5,8 s (0:13,8, 0:21, 0:34,7, 0:57, 1:11,5, 1:34, 1:53,7, 2:14,4, 2:36, 3:19, 4:12, 4:29, 4:35,7, 4:41,5, 5:15,8, 5:21,3). Den engelska versionen har ingen musikslinga (Sanna 5/12, "remove music", som de andra engelska bilderböckerna), så reaktionspauserna och barnets tittpauser blir helt tysta utom kaninens och tandläkarens ljud. Den svenska har slingan och inga tysta ställen. Det är ett beslut, inget fel, men 049 är tystare än 039/040/051 som har julmusik. | notering |
| hela | `qa-scen.py` flaggar "egen krita": scenen ritar kritan med egen kod i stället för `verktyg/kritan-ritar.js`. Regeln gäller från 052; äldre avsnitt rättas när de renderas om. Kritan ser ut som i svenska 049. Att byta kräver en ny slutrendering av hela scenen, så det väntar på Sanna. | notering |
| 1:07–1:19 | Kritan har ritat elefanten och svajar på väntplatsen bredvid stolen i ca 10 s medan Shanny säger "A cuddly elephant! Here you go…" och "Thank you, crayon!". Sedan flyger den ut uppe till höger. Den ligger framför stolen, inte genom något. | notering |
| 0:38 | "This seat is just for you, bunny! Then the dentist can look at your teeth." (#51) kommer före "Whoa. That's a really big chair." Ordningen är avsiktlig (numret 51 är bara filnamnet), och det låter naturligt. | notering |

## 1. qa-film.sh

- Längd 333,4 s (5:33), I −14,4 LUFS, true peak −1,5 dBFS.
- svart: 5:25,3–5:26,8 (kritirisen + svart före prenumerera-kortet) och 5:32,7–5:33,3 (slutet). Båda avsiktliga.
- tyst >3s: se tabellen.
- krita kod: "egen krita", se tabellen.
- fryst >3s, färgomfång, boil kod, röst rader, röst filer, boil film (median 1,7 px/s), röst tvärt vid klipp (31 klipp): alla tomma.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 49 repliker i `en/rost.txt` finns, med rätt text och i den ordning `rader-en.json` lägger dem. Inga saknas, inga är extra.
- Inga svenska ord eller ljud slinker igenom. "Aaah!" hörs som "Ah!" i whisper, rätt tagning.
- Inget är avklippt i början eller slutet av en replik.

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är över 0,6 s överallt (mätt ur `scener/mottagningen/rader-en.json` och röstfilernas längd).
- 15 pauser på 4–6 s: reaktionsslag, kritans ritpauser och barnets tittpaus efter "Can you see the toothbrush?" (5,9 s). Alla har handling eller reaktion i bild; de blir tystare än i de andra avsnitten eftersom musiken saknas.

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Introt *Little Animal Stories!* med kaninen i fönstret är rätt och slutar 5,2 s.
- Ritintrot (tandborsten), mottagningen och tandläkaren ser bra ut.
- Kritan ritar elefanten, elefanten glider upp i kaninens famn: inget går genom något.
- Hoppet upp i stolen, stolen som åker upp och ner, lampan (klick, på), spegeln, "Open wide" och räkningen av tänderna: inget går genom något. Lampan tänds på "Click… on!".
- Tandborsten i fickan, borstningen, klistermärkena (den glada tanden) och hej då ser bra ut.
- Filmen jämförd med stillbilder ur koden mitt i och i kanten av alla 48 molndelbitar: bara små fasskillnader (lampan tänds 0,2 s senare än i stillbilden), inga klippta saker.
- Det engelska prenumerera-kortet är sist, efter kritirisen och svart.
- Inga tjocka vita kanter, ingen fryst bild, ingen figur som snurrar.

## 5. Ljud

- Shanny ligger tydligt över effekterna. Kaninens och tandläkarens ljud är engelska/ordlösa.
- Inga klick eller avklippta effekter. CC BY-krediterna för `stol-vvv` och `borsta` står i beskrivningen före subscribe-raden.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn, korta meningar. Inga djurnamn sägs, inget "What can it be?", inget "babies". Frågorna till kaninen ("Do you eat candy, bunny?") och barnet ("Do you brush your teeth too?") är korta och tydliga.
- Titel, beskrivning, kapitel och miniatyr ("Dentist Visit", "6 min") stämmer med filmen. Kapitlen stämmer med whisper (alla inom en sekund, avrundade nedåt).
