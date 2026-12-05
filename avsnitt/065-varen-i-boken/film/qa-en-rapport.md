# QA – avsnitt-065-en.mp4 (Spring in the Book, engelska)

Granskat 2026-12-05. Filmen från 2026-12-04 granskades. En för kort paus rättades, och filmen sattes ihop på nytt samma kväll (se Fix).

**Ladda upp på nytt: ja.** Den schemalagda videon (6 dec 09:00, https://youtu.be/LRHVVpH7jqs) har den gamla filen. YouTube kan inte byta fil, så videon måste tas bort och laddas upp igen (ny länk). Felet är litet (en paus 0,2 s för kort), så den gamla filen går också att låta gå ut. Den gamla filen ligger i `film/aldre/avsnitt-065-en-fore-paus.mp4`.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| ca 3:57 (rad 24e) | Shannys "Look, the eggs are wiggling!" (49) följdes av "Tap, tap… a little crack!" (50) efter 0,41 s. Raden har fasta tider, och den engelska 49 är längre än den svenska. | **fixat** (50 +0,2 s, bara EN) |
| 4:46–4:49 | "What's that, little mouse? Time for a rest?" "Good idea!" Musen visas inte vila, och boken stängs efter hej då. Det är samma som i den svenska versionen. | notering |
| – | "Three baby birds!" (51): "baby" om fågelungar, inte om barn. Det är OK. Beskrivningen säger "chicks". | ok |

## Fix

- `storyboard/rader.mjs` rad 24e: `[50, EN ? 3.55 : 3.35]`. Den svenska versionen är orörd.
- Äggens vickning och sprickor har fasta tider i `boken.js` (`VAGG`), inte i repliken, så bilden ändras inte. Bara effekt-wav:en skrevs om (`scener/render.mjs scener/boken --en --bara-ljud`), och filmen sattes ihop med `bash film/satt-ihop.sh --en`, genom `rendera-plats.sh`.
- Längden är oförändrad, så kapitlen i `en/youtube.md` gäller fortfarande.
- Gammal fil: `film/aldre/avsnitt-065-en-fore-paus.mp4`.

## 1. qa-film.sh

- Längd 326,6 s (5:27), I −14,4 LUFS, true peak −1,5 dBFS.
- svart: 5:19,6–5:20,0 (boken stängs, sedan prenumerera-kortet) och 5:25,8–5:26,5 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, röst rader, röst filer och röst tvärt vid klipp (10 klipp): tomma.
- boil film: tom (median 0,7 px/s, gräns 4,0).

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 56 repliker i `en/rost.txt` finns, i rätt ordning och med rätt text. Inga saknas och inga är extra.
- Ordningen i filmen följer raderna, inte replikernas nummer: 54 "One bird… two birds… three birds!" kommer före 51 "Three baby birds!". Det är rätt.
- Whisper slog ihop meningar i mitten (1:43–4:01) och upprepade musens pip ("Me, me, me…") i en loop. Varje replik fanns ändå med i texten.
- Inga svenska ord: musens ljud är pip och "Ooh", fåglarna piper.
- Inga ord är avklippta. Skratten i 19 och 37 hörs.

## 3. Tempo

- Tiderna räknades ur `rader.mjs` med `EN=1` (`PAUS_EN` 0,6 s läggs på varje rad med replik) och röstlängderna i `rost-en.mjs`.
- Efter fixen är alla pauser mellan Shanny-repliker minst 0,6 s. Kortast utöver 24e är 04 → 05 (0,78 s).
- Reaktionsslagen finns: musens pip, "Ooh!" och glada ljud kommer efter replikerna, och närbilder på musen (24f, 24f3) ligger mellan boets bilder.
- Shanny kommer efter handlingen: knopparna slår ut före "The buds are turning into flowers", vattnet på fötterna före "Whoa!", fjärilen landar före "The butterfly landed on your head!", ägget spricker (2,9 s) före "Tap, tap… a little crack!" (3,55 s).

## 4. Bild (1 bild/s hela filmen, 6 bilder/s runt 0:34, 1:33, 1:38, 2:42, 3:20 och 4:30)

- Boken är introt: den fälls upp, och titeln *Spring* syns. Inget *Little Animal Stories!*-intro, som i Kritans bok (`format/kritans-bok.md`).
- Musen går in, tar vattenkannan, vattnar fötterna och ställer ner kannan. Inget går genom något.
- Fjärilen landar på huvudet och sitter ovanpå, inte inne i det.
- Fågelungarna kläcks med skalhatten, och mamman matar dem. Inget går genom boets kant.
- Boken stängs, och det engelska prenumerera-kortet är sist, efter svart.
- Inga tjocka vita kanter och ingen figur som snurrar.

## 5. Ljud

- Loudness: I −14,4 LUFS, true peak −1,5 dBFS. OK.
- Bokens musik (E, Storybook Lullaby) i intro och slut, som i alla böcker.
- Inga hörbara klick. Musiken dränker inte rösten.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig, enkel amerikansk engelska för små barn: "Sprinkle, sprinkle… up!", "They're thirsty. Flowers need water.", "Water and sunshine. That's how flowers grow." Det är inte en rak översättning.
- Inga djurnamn i det som sägs: "little mouse", "the butterfly", "Mama".
- Inget "What can it be?". "Hmm… what's it going to be?" (05) är en annan replik.
- Inget "babies" om barn: titel, beskrivning och taggar säger "kids". "Three baby birds!" handlar om fåglar.
- Titeln stämmer med miniatyren ("Learn the Seasons", "Spring"). Bokformatet har ingen längd på miniatyren, vilket är rätt.
- Kapitlen (0:00–4:53) stämmer med whispers tider.

**Klar att ladda upp: ja** (den nya filen, 326,6 s, I −14,4 LUFS, true peak −1,5 dBFS efter fixen).
