# 113 – miniatyr

Färgstrimman (skill `miniatyrer`), gjord 2026-12-24/25 på natten. **Inget här är sett av Sanna än.** Välj A eller B.

| Fil | Vad |
|---|---|
| `miniatyr-strimma.png` | **A (rekommenderas):** lejonet nära, borstar. Tänderna till höger är vita, de vid borsten är kvar |
| `miniatyr-strimma-b.png` | **B:** alla tre med vita tandleenden, lejonet främst med borsten i tassen |
| `miniatyr-utan-text.png`, `miniatyr-utan-text-b.png` | hjältebilderna utan text, 1280×720 |
| `hjalte/` | scenen (`scen.js`) och `render.mjs` |

Raden ligger i `verktyg/miniatyr.html` (`id:'113'`, B-bilden är `113-b`).

## Rendera om

```
node avsnitt/113-borsta-tanderna-i-tva-minuter/thumbnail/hjalte/render.mjs
node verktyg/miniatyr-render.mjs 113 113-b --sv
```

`render.mjs a` eller `render.mjs b` gör bara den ena hjältebilden.

## Val (inte sett av Sanna än)

- **Strimman blå `#2B5FC2`.** Röd `#D9402F` och lila `#6B46B0` provades i 168 px. Blått skiljer sig mest från det orange lejonet, ser rent ut och finns inte på våra andra borstvideor (031 grön, 030 rosa, 033 gul). Inte sett av Sanna än.
- **Ingen etikett "Borsta 2 minuter".** Skillen säger att etiketten bara är för kunskap (färger, siffror, bokstäver) och uttryckligen inte för borsta tänderna (Sanna 2026-12-17). "2 minuter" bredvid cirkelns "3 min" blir dessutom förvirrande. De två minuterna står i YouTube-titeln. Inte sett av Sanna än.
- **Not-klistermärket** (`sang: 1`), eftersom det är en sång. Inte sett av Sanna än.
- **Titeln "Borsta tänderna"** är nästan samma som på 031 ("Borsta tänderna!"). Färgen och figuren skiljer dem åt. Inte sett av Sanna än.
- **Lejonet är beskuret** av nederkanten, så att ansiktet blir stort. Öppna ögon, en liten stjärna på en ren tand och två såpbubblor. Handfatet är inte med. Inte sett av Sanna än.
- **B: lejonet står framför** de andra två, inte på rad som i filmen. Så blir ansiktena större. Inte sett av Sanna än.

Figurerna ritas av sina egna riggar. Delarna med filmens tunna vita kant hämtas ur `fframes/media/`. Saknas mappen används riggens vanliga delar, med lite tjockare kant.

## Kvar

- **Tiden:** `tid: '3:00'` är planerad (sången 2:46 plus prenumerera-kortet och outrot). Mät slutfilmen med `ffprobe`, ändra `tid` och rendera om.
- YouTube-titeln på raden är preliminär.
- Den engelska texten finns på raden men är inte renderad. Ingen engelsk version är planerad.
