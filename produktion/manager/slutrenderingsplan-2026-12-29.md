# Slutrendering av godkända filmer, 29 december

Skriven 29/12 kl. 15.30 på Sannas ord: *"make a plan for slut rendering approved videos"*. Inget är startat.

**Läget:** 161 kort står som `klar` på feedbacksidan. 156 har redan en film i 1080p eller en nyare 1080p-version. Fem behöver slutrenderas.

| Film | Godkänd | Finns nu | Var |
|---|---|---|---|
| Kritans ABC T: Tvättbjörnen vill spela, 4:47 | 27/12 | 960×540 | molnet |
| Kritans ABC X, 4:34 | 27/12 | 960×540 | molnet |
| Kritans ABC Ä, 4:28 | 27/12 | 960×540 | molnet |
| 128 Bussen till Berlin, 4:56 | 29/12 | uppskalad från 960×540 | datorn |
| 130 Bussen till Washington, 5:08 | 29/12 | uppskalad från 960×540 | datorn |

Bussfilmernas filer säger 1920×1080, men alla delar och introt är renderade i halv storlek och förstorade i hopsättningen. Bara prenumerera-kortet är i full storlek.

## Steg 1: ABC T, X och Ä i molnet
1. **Pusha de två väntande commitarna** (`3f661b53a`, `0c7486530`). `molnrender.sh` stoppar annars på `verktyg/algljud.json`, och för Ä även på älgens badmössa. Kräver Sannas ja.
2. `bash verktyg/molnrender.sh produktion/youtube/alfabet/abc-t-recept-3 --bitar 10`, likadant för `abc-x-recept-3` och `abc-ae-recept-3`. Molnet är ledigt. Andra ABC-bokstäver tog 12–90 minuter styck den 27/12.
3. Filmerna i repot är länkar till iCloud. Kontrollera att den nya filen ligger lokalt och att förhandsvisningen finns kvar i `aldre/`.

## Steg 2: 128 och 130 på datorn
Datorn är hårt belastad (belastning 120, två jobb igång och åtta i kö kl. 15.13). Lägg de här sist i kön, en film i taget, genom `rendera-plats.sh`.

1. Kopiera den godkända förhandsvisningen till `film/aldre/`. Hopsättningen skriver annars över den.
2. Rendera introt i full storlek: `PLATS=berlin` och `PLATS=washington` med `kresa-intro render`, utan `--scale 0.5`, till `film/intro-<stad>.mp4`.
3. Rendera de sju delarna: `rendera-berlin.sh` (med `BYGGT=1`, så att inget byggs om) och `rendera-washington.sh`, båda utan `snabb`.
4. Sätt ihop med `satt-ihop-berlin.sh` och `satt-ihop-washington.sh` utan `rost` eller `snabb`. Döp resultatet till `avsnitt-128.mp4` och `avsnitt-130.mp4`.
5. **Jämför med den godkända filmen, ruta för ruta i liten storlek.** Programmen är ombyggda efter förhandsvisningen (andra resor har ändrats i samma kod). Skiljer något i bild: stanna och visa Sanna.

Minst 20 GB ledigt före start (34 GB nu).

## Steg 3: kontroll av alla fem
- 1920×1080, 30 bilder/s, samma längd som den godkända filmen.
- `bash verktyg/qa-film.sh <film>`: tomt efter kolon.
- Upp på samma kort med noten "slutrendering 1080p", status kvar på `klar`.
- Alla fem saknar miniatyr och `youtube.md`. Uppladdning kräver Sannas ord.

## Renderas inte
- **091, 092, 094, 105:** slutfilmerna från 27/12 finns redan och väntar på Sanna som `091-ny`, `092-ny`, `094-ny` och `105-ny`.
- **Leka-mixen och God natt-mixen:** redan i 1080p. Leka-mixen innehåller 100, som är arkiverad, och använder äldre 091 och 094. Det är ett klippbeslut, inte en rendering.
- **Gissa ljudet hemma (sv, en), kudde, säng, pyjamas:** redan i full storlek.

## Nästa omgång, när Sanna har godkänt
| Grupp | Filmer | Var |
|---|---|---|
| Kritans resa | 120, 122, 123, 124, 126, 127, 129, 131, 132, 134, 135, 136, 137 (110: kontrollera delarnas storlek först) | datorn, som steg 2 |
| Dinoland | 2, 3, 4, 5, 6 | datorn |
| ABC väska | A, D, F, G, H, K, L, M, N, P, R, S, T, V | datorn |
| Övriga | 112, 115, 125 | avgörs per film |

Bussfilmerna slutrenderas i omgångar per program (a: till och med 129, b: 130–132, c: 134–137), så att varje program byggs en gång. Vänta tills öppna anteckningar i samma program är rättade.
