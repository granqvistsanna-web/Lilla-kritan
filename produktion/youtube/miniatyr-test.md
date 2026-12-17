# Miniatyrer – A/B-test

Testas för hand, vecka för vecka (Test & Compare fungerar inte för barnvideor). Upplägget står i skill `miniatyrer`, avsnittet A/B-test:
fyra veckor, byt samma veckodag, svenska kanalen A B A B och engelska B A B A. Siffrorna ur Studio → Analys → Räckvidd för just den veckan.

## Färgsånger 1 (Mix 4) – etiketten "Lär dig färgerna"

Video: https://youtu.be/rvq6PHpKOK0 (Studio: https://studio.youtube.com/video/rvq6PHpKOK0/analytics). Bara svenska kanalen (engelska Color Songs! är från 15/12, för ny).
Vald 2026-12-17: kanalens mest visade video efter 45-minutersmixen (ca 160 visningar/dag), så en vecka ger tillräckligt många visningar av miniatyren. 014 har för lite trafik.

Det enda som skiljer: etiketten.
- A: `mix/mix-4/thumbnail/miniatyr-strimma.png`, **med** "Lär dig färgerna" (commit 41da15bdc, live sedan 17/12).
- B: `mix/mix-4/thumbnail/miniatyr-strimma-b.png`, **utan** etikett (bilden som låg uppe före 17/12, ur git).

Svaret gäller etiketten på alla 65 rader från 17/12, inte bara den här videon.

Byt bild på torsdagar i Studio → Information → Miniatyr. Veckorna går torsdag–onsdag; välj samma dagar under Analys → Räckvidd → anpassat datumintervall.
Jul och nyår ligger mitt i, men ordningen A B A B fördelar dem på båda bilderna.

| Vecka (tors–ons) | Bild | Visningar av miniatyren | CTR | Genomsn. visningstid |
|---|---|---|---|---|
| 10–16 dec (före testet) | B | | | |
| 17–23 dec | A | | | |
| 24–30 dec | B | | | |
| 31 dec–6 jan | A | | | |
| 7–13 jan | B | | | |

**Slutsats:** (A behåller etiketten om A:s CTR är högre i båda A-veckorna än i veckorna bredvid och minst ca 15 % högre totalt, utan lägre visningstid. B vinner på samma villkor, och då tas etiketten bort igen. Annars är det lika, och etiketten får vara kvar.)

## 014 Gröna sången – ansiktet närmare (parkerat 2026-12-17)

För lite trafik för ett test i taget med en vecka per bild; Färgsånger 1 testas i stället.

A: `miniatyr-strimma.png` (Lova i traktorn, hela hytten). B: `miniatyr-strimma-b.png` (inzoomat, ansiktet ca dubbelt så stort).
Start: när 014 har legat uppe i två veckor.

| Vecka (mån–sön) | Kanal | Bild | Visningar av miniatyren | CTR | Genomsn. visningstid |
|---|---|---|---|---|---|
| | Lilla Kritan | A | | | |
| | Tiny Crayon TV | B | | | |
| | Lilla Kritan | B | | | |
| | Tiny Crayon TV | A | | | |
| | Lilla Kritan | A | | | |
| | Tiny Crayon TV | B | | | |
| | Lilla Kritan | B | | | |
| | Tiny Crayon TV | A | | | |

**Slutsats:** (B vinner bara om B:s CTR är högre i alla B-veckor och minst ca 15 % högre totalt, utan lägre visningstid. Annars A.)
