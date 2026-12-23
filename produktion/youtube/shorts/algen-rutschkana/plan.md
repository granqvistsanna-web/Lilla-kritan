# Short: Vad gör älgen? Rutschkanan (2026-12-23)

**✅ Förhandsvisning 1 godkänd av Sanna 2026-12-23** (*"Render final"*). Slutfilmen: `algen-rutschkana.mp4`, texterna: [`youtube.md`](youtube.md), undertexter: `algen-rutschkana.srt`. Ur [109 Vad gör älgen?](../../../../avsnitt/109-vad-gor-algen/manus.md), orden *klättrar* och *åker*. Sanna 2026-12-23: *"opt for full screen shot, not with blurred top and bottom"*.

| | |
|---|---|
| **Format** | 1080×1920, 30 bilder/s, ritat stående direkt ur riggen. Bilden går ända ut i alla kanter: ingen suddig ruta, ingen beskärning av en liggande film |
| **Längd** | 28,5 s, går runt |
| **Krok** | älgen är redan på väg uppför stegen i första bilden, ingen titel, inget intro |
| **Figur, plats** | älgen, rutschkanan |
| **Nytt att göra** | ingen ny röst, inga nya bilder, inga nya ljud |
| **Rörelsen** | `rutschkana` i `assets/karaktarer/algen-ella/premium/uttryck.html`, godkänd av Sanna 2026-12-23. Nytt är den stående kameran, pausen på stegen och nejet |
| **Musik** | `gissa-glad-plockig` lågt under, som i 109:s animatik |
| **Text i bild** | ingen |

## Bild för bild

| Tid | Bild | Malin (109:s filer) | Ljud |
|---|---|---|---|
| 0,0–4,0 | Älgen stor i bild, klättrar två pinnar. Gisspaus 2,5 s efter frågan | 0,6: 11 *Vad gör älgen?* | `tra-knarr` |
| 4,0–5,4 | Älgen stannar på pinnen och tittar på oss | 12 *Äter älgen?* | – |
| 5,4–7,9 | Rakt klipp närmare: skeptisk, vaggar nej, fnissar | 13 *Nej!* | `brum-fniss-1` |
| 7,9–11,0 | Klättrar vidare, kameran följer med upp | 14 *Klättrar!* … 16 *Älgen klättrar upp!* | `tra-knarr` |
| 11,0–13,6 | På toppen: tittar ner, sätter sig, liten väntan | – | – |
| 13,6–16,1 | **Åker!** Rännan går snett genom hela den höga bilden | – | `wiii` |
| 16,1–20,1 | Landar och ler. Gisspaus 2,5 s efter frågan | 16,5: 17 *Vad gör älgen?* | `landa-mjuk` |
| 20,1–24,5 | Sitter kvar nere, glad. Vid 22,0 klipp till helbild: hela rutschkanan | 18 *Jag vet! Åker!* … 20 *Älgen åker rutschkana!* | – |
| 24,5–28,5 | Rakt klipp till toppen: en gång till. I sista bilden är älgen nere, och Shorten börjar om på stegen | 21 *Älgen åker igen!* | `wiii`, `landa-mjuk` |

## Bilden

- Älgen fyller ungefär halva bredden och ligger mitt i bilden. Marken ligger på ca 74 % av höjden, så inget viktigt hamnar under Shorts knappar och titel.
- Klövarna syns alltid, armen är bakom kroppen, ingen vändning, inget går genom rännan eller stegen.
- **Bakgrunden:** benvitt papper `#FAF8F2` med skuggor (Sanna 2026-12-23: *"off white paper but with some shadows"*, *"no blue sky"*). Mjuka varmbruna ovaler på marken under stegen, rännan och älgen (älgens blir svagare ju högre upp den är) och en svag pappersskugga snett ner till höger bakom rutschkanan och älgen.
- **Rör inte riggen:** allt eget ligger i `scen.js`, som läggs in i `uttryck.html` av `render.mjs`.

## YouTube

- Titel: *Vad gör älgen? 🛝 | Första orden för små barn | lilla kritan*
- Gjort för barn: Ja. SRT bredvid. Länk till 109 när avsnittet är publikt. Shorten går ut efter avsnittet, som i [januariplanen](../../shorts-plan-januari.md).

## Steg

1. ✅ Bakgrunden vald, scenen byggd.
2. ✅ Förhandsvisningen godkänd: `node produktion/youtube/shorts/algen-rutschkana/render.mjs --snabb` (genom `verktyg/rendera-plats.sh`).
3. Texter och SRT klara. **Slutrenderingen är pausad** (Sanna 2026-12-23: fframes-renderingar först), kör utan `--snabb` när Sanna säger till.
4. ⏳ Uppladdning när 109 är publikt.

## Sedan, samma recept

Ur 109: **gungan** (*gungar högt*), **sandlådan** med kaninen (*Gungar kaninen? Nej! Gräver!*), **god natt** (*gäspar, sover*, kväll 19:00).
