# Plan: tyska Shorts till Kleine Kreide

Skriven 13 dec 2026, förslag. Inget är klippt än. Avsnitten: [`plan.md`](plan.md). Språket: skillen `tysk-putsning`. Ljudet: skillen `tysk-ljudkoll`.

## Tre spår

| Spår | Antal | Kostar | Läge |
|---|---|---|---|
| **A. Klipp ur 064 och 065** | 7 | inga nya röster | kan klippas nu, publiceras när filmerna är godkända |
| **B. Gissa teckningen** | upp till 59 + samlingen | ca 130 korta repliker | görs i sessionen *Gissa teckning German translation*: manus och `--de` skrivs 13 dec. Rörs inte härifrån |
| **C. Klipp ur 2D-böckerna** | ca 10 | inga utöver avsnittens | väntar på avsnitten i omgång 2 och 3 |

Inte med: sånger, tandborstsånger, julluckor och ABC. ABC E och B tas med om avsnitten görs. 077 får Shorts när den tyska filmen är omrenderad med de senaste rättningarna.

## Vad siffrorna säger

Visningar avlästa på kanalernas Shorts-sidor 13 dec. Talen är små och filmerna olika gamla, så de ger en ordning, inget bevis.

- **Räven och jättetandborsten (055): 122**, bäst av de svenska Shorts som syns. Den blå tungan (059) har 49.
- **Gissa teckningen:** hunden 107, traktorn 40, cykeln 39 på svenska. Traktorn 167, brandbilen 116, cykeln 61, ankan 42 på engelska.

Därför: gör **055 först i omgång 2**, och börja Gissa med traktorn, brandbilen, hunden och cykeln.

## Spår A: sju klipp

Tiderna är filmtid i `avsnitt-NNN-de.mp4`, räknade ur `rader.mjs` (`DE=1`, plus 0,6 s efter varje rad med replik, som `uppslag.js` lägger på). Summan stämmer med de renderade scenerna. Alla klipp börjar och slutar på radskarvar. De svenska tiderna går inte att använda. Ändras filmen räknas tiderna om.

| Klipp | Film | Längd | Första repliken | Titel |
|---|---|---|---|---|
| 064-1 | 0:58,9–1:42,0 | 43 s | *Hast du kalte Ohren?* | `Hast du kalte Ohren? ❄️🐰 \| Winter im Buch \| Kleine Kreide` |
| 064-2 | 1:50,4–2:26,3 | 36 s | *Bauen wir einen Schneemann?* | `Bauen wir einen Schneemann? ⛄ \| Winter im Buch \| Kleine Kreide` |
| 064-3 | 2:26,3–2:53,9 | 28 s | *Wer piept denn da?* | `Wer piept denn da? 🐦 \| Winter im Buch \| Kleine Kreide` |
| 064-4 | 3:56,8–4:28,6 | 32 s | *Hm… und wo ist die Nase?* | `Wo ist die Nase? 🥕⛄ \| Winter im Buch \| Kleine Kreide` |
| 065-1 | 0:48,9–1:24,8 | 36 s | *Oje! Die Blumen lassen die Köpfe hängen.* | `Die Blumen haben Durst! 🌷 \| Frühling im Buch \| Kleine Kreide` |
| 065-2 | 2:05,0–2:37,0 | 32 s | *Oh! Eine hängt noch.* | `Welche Blume hängt noch? 💜 \| Frühling im Buch \| Kleine Kreide` |
| 065-3 | 3:30,3–4:00,9 | 31 s | *Oh, die Eier wackeln!* | `Die Eier wackeln! 🥚🐣 \| Frühling im Buch \| Kleine Kreide` |

**Beskrivning:** två meningar, `Die ganze Geschichte: LINK`, `#shorts #kleinekreide`. Gjort för barn: ja. Språk: tyska. Inga djurnamn, aldrig *Babys* om publiken. Titlar och beskrivningar putsas före uppladdning.

### Steg

1. `avsnitt/gor-shorts-ur-srt.py` får språket `de`: filmen `-de.mp4`, tiderna ovan och utfiler i `shorts/de/`. Svenska körningar blir som förut.
2. Tyska undertexter `film/avsnitt-NNN.de.srt` ur `rader.mjs` med samma tidsräkning. Finns inte än.
3. Klipp och kontrollera: kontaktark, `qa-film.sh`, och att första och sista ordet är hela. Rösten är redan kollad i filmen.
4. `shorts/de/texter.md` och feedbacksidan.

Formatet är detsamma som för de svenska bokklippen: hela 16:9-bilden i mitten på suddig bakgrund.

## Spår C: när avsnitten finns

`verktyg/shorts-en.py` flyttar redan de svenska klippen till engelska tider och renderar stående. Den behöver ett tyskt läge, och scenerna måste klara `?de`.

| Ordning | Avsnitt | Ögonblick |
|---|---|---|
| 1 | 055 Der Fuchs putzt sich die Zähne | jättetandborsten; borsta ett, två, tre |
| 2 | 057 Die Katze wäscht sich die Pfoten | skumskägget; den blå fläcken |
| 3 | 059 Der Fuchs pflückt Blaubeeren | den blå tungan; var finns fler bär |
| 4 | 054, 052, 023 | samma ögonblick som på engelska |

## Publicering

- **Filmen först, sedan dess Shorts**, så att länken finns.
- **Fyra Shorts i veckan:** två berättelseklipp och två Gissa. Fortsätt med det spår som går bäst efter fyra veckor.
- **Vintern först:** alla fyra 064-klippen ute före slutet av januari.
- Skapa spellistorna *Kurze Clips* och *Was malt der Malstift?*. Kontrollera att kanalen får lägga in *Relaterad video*.

| Vecka | Berättelse | Gissa |
|---|---|---|
| 51 (14–20 dec) | 064-filmen, 064-1 | – |
| 52 (21–27 dec) | 064-2, 064-3 | traktorn, brandbilen |
| 53 (28 dec–3 jan) | 065-filmen, 064-4, 065-1 | hunden, cykeln |
| 1 (4–10 jan) | 065-2, 065-3 | ankan, tåget |
| 2 (11–17 jan) | 055, två klipp | hönan, fåret |

Schemat förutsätter att 064 godkänns i veckan, att Gissa hinner granskas och att 055 är klar i början av januari.

## Beslut för Sanna

1. Godkänna `064-de` och `065-de` på feedbacksidan. Båda väntar på granskning.
2. Ska 055 göras först i omgång 2?
