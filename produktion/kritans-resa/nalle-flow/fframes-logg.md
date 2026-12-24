# Nallen i fframes, 24 december 2026

Sanna 24/12: *"rewrite fframes for some to make it faster"*. Nallen ur Flow läggs nu på i samma rendering som plattan (Rust), i stället för efteråt i Python. **Av från början.** Slås på med `NALLE=fframes` i `bygg-en.sh`.

## Vad som var långsamt

- **De tre timmarna var till största delen vila.** Båda långa körningarna 24/12 (104 engelska, 107) innehåller 2 h 23 min när datorn sov: batteriet var på 1 % (`pmset -g log`: 10.12.07 "Low Power Sleep", vaken 12.35.13). Samma sak hände 23/12 kl. 10.32. **Laddaren ska sitta i under långa renderingar, och 45 W räcker inte** (batteriet föll från 37 till 6 % på 80 minuter med laddaren i). Med 65 W steg det.
- Arbetet i 104 engelska var ca 37 min: plattorna ca 13 min, nallen i Python 20,5 min (8 027 rutor, 0,15–0,30 s per ruta och process, fyra processer), hopfogningen ca 2 min, ljudet ca 35 s.
- Vägen in och slutet renderades tre gånger var (vanlig, svart, vit) bara för att Python skulle få fönstrets mask.

## Så fungerar det

1. `nalle-tabell.py <del> <ut.txt>` kör samma tidskod som förut (`lagg-pa.py`, `lagg-pa-djungel.py` …) och skriver en rad per ruta: klipp, ruta, läge, lutning, ansikte, ögonbryn. Ingen tid står på två ställen.
2. `NALLE_TABELL=<ut.txt>` får fframes att läsa tabellen. `savann-prov/fframes/src/nalle_bild.rs` gör bilden (grönnyckel, vit kant, böjning, ansikte), `nalle_flow.rs` (`MedNalle`) lägger den i rutan. Utifrån ligger den inne i bussens fönstergrupp, så ingen svart och vit platta behövs.
3. Delen blir klar direkt (crf 15), i stället för att packas två gånger.

## Kontrollerat

- `lagg-pa.py` delades i `laget()` och `nalle()`: 22 rutor i tio delar är bit för bit lika före och efter.
- Rust mot Python på samma platta, ca 80 rutor i 17 delar (104, 106, 107 och 108; flämtning, ögonbryn, blås, vink, tugg, gung, hopp, glid): medelfel 0,02–0,10 av 255 i nallens yta, högst 0,16 % av punkterna skiljer mer än 16.
- **Hela 104 engelska, 8 528 rutor, jämförd ruta för ruta** med filmen från samma dag: medelfel 0,70–0,83 av 255 per del, i bilden i 640 × 360. Det är packningsbrus, den gamla är packad två gånger. De enda rutor som sticker ut är de elva nedan, där den gamla filmen är trasig. Introt och ljudet är identiska.
- Vägen in (vinken, fönsterkanten, glidet genom fönstret) i sex rutor per sekund bredvid den gamla, och slutet en ruta i sekunden plus felet per ruta: högst 0,01 % av punkterna skiljer mer än 24.
- **Svenska 106, alla sju delar (8 093 rutor), jämförda ruta för ruta** med de godkända delarna från 23/12: medelfel 0,60–0,90, värsta rutan 1,28, högst 0,01 % av punkterna skiljer mer än 24. Alltså inga trasiga rutor i någon av dem. De sju delarna tog 3 min 53 s att rendera, två åt gången. Provet låg utanför repot, filmen är orörd.

**Inte provat:** 106 med ett annat språks tider (kräver inspelningen), och 107, 108 och 110 som hela delar (bara enstaka rutor ur 107 och 108, och tabellerna).

## Trasiga rutor på den gamla vägen

Den gamla engelska 104 (`film/avsnitt-104-en.mp4`, kortet `104-en`) har fel på nio ställen, elva rutor. I den nya filmen är alla hela.

| Tid | Rutor | Vad som syns |
|---|---|---|
| 0:32,9 | 1 | giraffen och träden borta |
| 0:35,3 | 1 | den gula konturen på giraffens rygg borta |
| 0:39,3 | 1 | giraffen och träden borta |
| 1:59,9 | 1 | nästan svart bild, bara nallen kvar |
| 2:10,3 | 2 | nästan svart bild, bara nallen kvar |
| 2:15,1 | 2 | rullgardinen visar landskapet i stället för orange |
| 2:20,7 | 1 | den ritade solens streck borta, bara kritan kvar |
| 2:46,3 | 1 | två gula streck bredvid trädet |
| 3:02,3 | 1 | två svaga gula streck bredvid vattenhålet |

Trolig orsak: fframes ritar på flera GPU-kontexter samtidigt (`MaxPerformance`), och då förväxlas eller tappas bilder i enstaka rutor. 107-sessionen såg samma sak 24/12. `NALLE=fframes` sätter därför `EN_KONTEXT=1`. Den gamla vägen i `bygg-en.sh` gör det inte. 

**De andra resorna:** svenska 106 är jämförd ruta för ruta och hel. Svenska 104, 107, 108 och 110 är sökta med `trasiga-rutor.py`. Inga stora fel (bilder borta, svart bild) hittades. Sökningen är inget bevis för små fel: i 104 engelska missade den rutorna vid 0:35, 2:20 och 3:02, som bara syntes i jämförelsen ruta för ruta.

## Tider

Hela 104 engelska, 24/12. Belastningen var 8–35 i den gamla körningen och 20–70 i den nya, så den nya mättes på en långsammare dator.

| Steg | Gamla vägen | `NALLE=fframes` |
|---|---|---|
| Plattorna | ca 13 min (11 renderingar) | 10 min 10 s (7 renderingar, nallen med) |
| Nallen i Python | 20 min 30 s | 0 |
| Hopfogning | ca 2 min | 3 min 6 s |
| Ljud | ca 35 s | 1 min 12 s |
| **Hela filmen** | **ca 37 min** | **ca 14 min 30 s** |

En del, giraffen (957 rutor):

| | Gamla vägen | `NALLE=fframes` |
|---|---|---|
| Plattan | 55 s | 55–78 s |
| Nallen i Python | 126 s | 0 |
| Allt, med start | 181 s | 104 s |

Programmet är 1,2 GB och tar ca 20 s att starta när minnet är fullt. Hopfogningen är nu den största enskilda delen efter plattorna.

## Kvar för 107, 108 och 110

Inget är ändrat i de avsnitten. Tabellerna är provade för vägen in, ett stopp, fikapausen och slutet i alla tre.

- **107 och 110** renderas med `kresa-stopp` och `kresa-fika`, som redan kan. I `rendera-djungel.sh` och `rendera-flod.sh`: skriv tabellen före varje del med `python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-djungel.py` (110: `lagg-pa-flod.py`), rendera med `UTAN_NALLE=1 NALLE_TABELL=<ut.txt>` rakt till `film/djungel-<del>.mp4` (`flod-`), en gång för vägen in och slutet i stället för tre, och hoppa över `rendera-nalle-*.sh`. `EN_KONTEXT=1` finns redan där.
- **108** har ett eget program: `gard/src/main.rs` behöver `MedNalle` runt filmen, `kodning(…)` runt `codec_params` och `EN_KONTEXT`, på samma sätt som `stopp/src/main.rs`. Skriptet är `lagg-pa-gard.py`.
- **Slutet** läser bussens läge ur `plattor/lage-slut-*.txt`, som plattan skriver. Ändras slutets bild måste plattan köras en gång med `NALLE_LAGE=` först. Samma sak för `kamera-*.txt` till stoppen.
- Antalet rutor måste vara känt när tabellen skrivs. `<program> timeline` skriver ut det.

## Filer

Nya: `nalle-tabell.py`, `trasiga-rutor.py`, `savann-prov/fframes/src/nalle_bild.rs`, `savann-prov/fframes/src/nalle_flow.rs`, den här loggen. Ändrade: `bygg-en.sh`, `lagg-pa.py` (delad i `laget()` och `nalle()`), `savann-prov/fframes/src/lib.rs`, `stopp/src/main.rs`, `utsidan/src/main.rs`, `utsidan/src/lib.rs`, `fika/src/main.rs`.
