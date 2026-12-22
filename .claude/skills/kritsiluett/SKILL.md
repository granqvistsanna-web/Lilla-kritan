---
name: kritsiluett
description: Kritsiluetten i Lilla Kritans gissafilmer – ett djur eller en sak ritad med en enda krita i sin egen färg, med svag skuggning, sneda kritdrag och papperskorn, så att barnet gissar på formen innan färgbilden kommer. Håller hela vägen från Flow-bild (ren sidoprofil, tydliga kännetecken, violett botten) till friläggning, lager för ben, svans och hjul, siluettprov och färdig kritsiluett, med låsta mått i verktyg/kritsiluett.py så att det alltid ser likadant ut. Use when the user says "kritsiluett", "siluett", "silhouette", "siluette", "gissa siluetten", "guess the silhouette", "gissa ljudet", "crayon silhouette", or wants new animals or things for a guessing film.
---

# Kritsiluett

Siluetten är **sakens egen färg som en enda krita, med svag skuggning**. Den ligger exakt på färgbilden, så att bilden kan tona fram på samma plats när barnet har gissat. Facit: `exempel.jpg` i den här mappen, och `assets/rekvisita/gissa-siluett/oversikt.jpg`.

Sannas beslut 2026-12-22, i ordning: bara siluett i stället för barnteckning, några detaljer där det annars blir för svårt, kritstruktur, inte svart (*"black is a bit harsh"*), färg och skuggning som visar detaljer, sedan inte för lätt heller (*"it shouldnt be to easy to guess either"*), och till sist bland sex varianter: ***"egen färg svag skuggning"***. Fläckar, vinge och öron anas, men formen är det man gissar på.

## Gör en siluett av en bild som finns

```bash
python3 verktyg/kritsiluett.py bild.png siluett.png
```

- `bild.png` ska ha transparent botten. Har den vit klistermärkeskant: `--kant 12` (kantens bredd i px), annars blir kanten en del av formen.
- Färgen tas ur `FARG` i verktyget, annars ur bilden. Blir den fel: `--farg A8683E`, och lägg in saken i `FARG` så att den är likadan nästa gång.
- Vita saker (kon, en vit anka) får en dämpad blå, för vitt syns inte på papperet.
- **Ändra aldrig måtten i `verktyg/kritsiluett.py` för en enskild film.** Rita inte heller egna siluetter i scenkoden.

## Ny sak från början

1. **Flow-bild** (`flow_generate`, bild, 4:3, 2 varianter, `max_credits: 0`, stilreferens `assets/rekvisita/anka-v2/original/anka-v2.jpeg` för djur och `tag-v2` för fordon). Prompterna för 19 saker ligger i `assets/rekvisita/gissa-siluett/README.md`: kopiera den närmaste och byt djur. Det som måste stå med:
   - ren sidoprofil åt höger, huvudet tydligt skilt från kroppen, benen isär med luft emellan;
   - det enda kännetecknet överdrivet (hornen och juvret, knorren, manen, kammen, tofsöronen);
   - blankt ansikte (ögon, kinder och mun ritas i kod);
   - `perfectly flat solid violet colour (#8B4DFF)` som botten, ingen vit kant, ingen skugga, ingen text.
   - Fordon ska se ut som riktiga fordon, inte leksaker, när Sanna ber om det (tåget: *"more like real train and not toy train"*).
2. **Siluettprov, det viktigaste:** gör formen helsvart i 200 px och titta. Kan du inte säga vad det är direkt, gör om bilden. Kritdetaljerna får hjälpa till, men aldrig rädda en otydlig form.
3. **Friläggning och lager:** lägg bilden som `original/<sak>.jpeg` och måtten i `matt.json` (`lem`: namn, roll, vridpunkt, polygon; `hjul`: x, y, r; `ogon`, `mun`, `kinder`), kör sedan `python3 bygg.py <sak>` i `assets/rekvisita/gissa-siluett/`. Den tar bort det violetta, lägger lika tjock vit kant på allt, klipper ben, svans och hjul med rot bakom kroppen, ritar siluetten och skriver `siluett.json`. "px skiljer" ska vara under ca 50: då är lagren ihop samma bild som originalet.
4. **Prova rörelsen:** vrid benen ±8° och svansen ±12° mot en färgad botten och titta efter glipor.

## I filmen

- Kritan ritar fram siluetten: visa `siluett/<sak>.png` genom en mask som följer kritans drag (skillen `kritan-ritar`), konturen först (`kontur` i `siluett.json`), sedan fyllningen. Fyllningens drag går i samma riktning som kritstrecken i siluetten, 38° (`fyllning()` i `gissa-ljudet-v2/fframes/prep.py`), med kritig kant (`#kritkant` i `lib.rs`), och inget får tona fram före kritan (Sanna 2026-12-22).
- Barnet får gissa medan siluetten står still. Färgbilden (`delar`) ligger på exakt samma plats och skala och tonas fram över den.
- Ansiktet syns först på färgbilden, aldrig på siluetten.
