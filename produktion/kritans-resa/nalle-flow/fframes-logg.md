# Nallen i fframes, 24 december 2026

Sanna 24/12: *"rewrite fframes for some to make it faster"*. Nallen ur Flow läggs nu på i samma rendering som plattan (Rust), i stället för efteråt i Python. **Av från början.** Slås på med `NALLE=fframes` i `bygg-en.sh`.

## Vad som var långsamt

- **De tre timmarna var till största delen vila.** Båda långa körningarna 24/12 (104 engelska, 107) innehåller 2 h 23 min när datorn sov: batteriet var på 1 % (`pmset -g log`: 10.12.07 "Low Power Sleep", vaken 12.35.13). Samma sak hände 23/12 kl. 10.32. **Laddaren ska sitta i under långa renderingar.**
- Arbetet i 104 engelska var ca 37 min: plattorna ca 13 min, nallen i Python 20,5 min (8 027 rutor, 0,15–0,30 s per ruta och process, fyra processer), hopfogningen ca 2 min, ljudet ca 35 s.
- Vägen in och slutet renderades tre gånger var (vanlig, svart, vit) bara för att Python skulle få fönstrets mask.

## Så fungerar det

1. `nalle-tabell.py <del> <ut.txt>` kör samma tidskod som förut (`lagg-pa.py`, `lagg-pa-djungel.py` …) och skriver en rad per ruta: klipp, ruta, läge, lutning, ansikte, ögonbryn. Ingen tid står på två ställen.
2. `NALLE_TABELL=<ut.txt>` får fframes att läsa tabellen. `savann-prov/fframes/src/nalle_bild.rs` gör bilden (grönnyckel, vit kant, böjning, ansikte), `nalle_flow.rs` (`MedNalle`) lägger den i rutan. Utifrån ligger den inne i bussens fönstergrupp, så ingen svart och vit platta behövs.
3. Delen blir klar direkt (crf 15), i stället för att packas två gånger.

## Kontrollerat

- `lagg-pa.py` delades i `laget()` och `nalle()`: 22 rutor i tio delar är bit för bit lika före och efter.
- Rust mot Python på samma platta, ca 80 rutor i 17 delar (104, 106, 107 och 108; flämtning, ögonbryn, blås, vink, tugg, gung, hopp, glid): medelfel 0,02–0,10 av 255 i nallens yta, högst 0,16 % av punkterna skiljer mer än 16.
