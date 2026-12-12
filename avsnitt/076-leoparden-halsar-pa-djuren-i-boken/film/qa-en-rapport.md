# QA – avsnitt-076-en.mp4 (Visiting the Animals in the Book, engelska)

Granskat 2026-12-12 på förhandsvisningen (`--snabb`, lokalt). Svenska 076 är fortfarande i granskning: får den en fix ska den engelska få samma.

**Klar att ladda upp: nej, inte än.** Det här är en `--snabb`-förhandsvisning på feedbacksidan (`076-en`, granska). Slutrenderingen görs i molnet (`molnrender.sh … --en`) på Sannas ja, sedan `film/satt-ihop.sh --en` och kapitlen mäts om.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 4:37–5:10 | Åsnans engelska bray (`i-a-en/`) lades in medan förhandsvisningen renderades. Ljudet i filmen är det nya, men munnen kan stå still när åsnan låter i den här förhandsvisningen (koden som låter munnen följa `i-a-en` kom efter att den biten började). Rättat i koden, syns i slutrenderingen. | notering |
| 4:37–6:10 | De nya hee-haw-ljuden (ElevenLabs SFX, inga ord i prompten): whisper hör bara vokaljud. Inte provlyssnade av en människa än. | Sanna lyssnar |

## 1. qa-film.sh

- Längd 391,7 s (6:32), I −14,3 LUFS, true peak −1,4 dBFS.
- svart: bara 390,9–391,6 (slutet).
- fryst, tyst, färgomfång, boil kod, krita kod, röst rader och filer, röst tvärt vid klipp (19 klipp): tomma. Boil film median 0,0 px/s (076 har ingen line boil och inget rörligt kritkorn, oförändrat).

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 67 repliker i `en/rost.txt` finns i filmen, i rätt ordning. Två dubbletter i den långa transkriptionen ("Hi, donkey", "See you soon") är whispers fel: kortklipp av 4:48–5:12 och 6:08–6:32 visar en gång var.
- Inga svenska ord. Djurljuden (whisper på varje fil): leoparden, hästen, katterna och hunden är ordlösa; åsnans svenska *i-a* är bytt mot engelska bray i `assets/ljud/effekter/i-a-en/` (bara när `EN`).

## 3. Tempo och tider

- Shannys längder mätta (`storyboard/rostdata-en.mjs`), 0,6 s extra luft efter varje rad med replik (uppslag.js `PAUS_EN`).
- Ordtider inne i repliker, mätta med whisper och silencedetect på Shannys filer: räkningen 1–7 (`ORD`), "One, two, three kittens" (`TRE`), "A brown one, a gray one, and a black one" (`FARG`). Den svenska versionen har samma värden som förut (rader.mjs gav identiska rader i en jämförelse med HEAD).

## 4. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn, enligt `engelska-manus.md`. Inga djurnamn ("little leopard", "kitty", "doggy", "horse", "donkey"), inget "What can it be?", inga "babies", inga [excited]/[softly]/[gently].
- Kapitlen mätta på förhandsvisningen; mät om på slutrenderingen.
