---
name: abc-vaska-malin-28-dec
description: En gång 28/12 kl. 17.20: delar och kontrollerar Malins repliker till ABC väska K, S, P och T och lägger rösten i filmerna. Ingen YouTube, ingen commit.
---

Arbeta i /Users/sannagranqvist/Documents/Lilla-kritan (Lilla Kritan, CLAUDE.md och minnet gäller). Svara Sanna på svenska.

## Uppgift
Lägg Malins röst i de fyra ABC väska-filmerna K, S, P och T: kontrollera att tagningarna finns, dela dem i repliker, kontrollera replikerna, lägg rösten i filmerna och lägg de nya versionerna under Att granska. Är ett steg redan gjort: gör det inte igen, fortsätt med nästa.

## Vad Sanna har godkänt
26/12: "Ja, spela in" på frågan om Malin får spela in K, S, P och T från 28/12, 6 940 tecken, och "Ja, schemalägg" till det här jobbet. Det gäller en gång var: 24 tagningar, sex per film. Det gäller INTE omtagningar, B (packa-b), bokstäverna M, R, L, V, G, D och F, ljudeffekter, bilder eller musik. Behövs en omtagning: skriv upp raden och antalet tecken och fråga i slutrapporten.

## 1. Tagningarna
- Körningen kl. 16.30 (lk-sprakinspelning-28-dec-2) kör hela inspelningskön, där ABC väska ligger bland det sista. Visa kön, gratis: `python3 produktion/youtube/inspelning-2026-12-28/alla.py | grep "ABC väska"`. Det ska vara 24 rader, och "finns" först på raden betyder inspelad.
- Saknas några: kör `python3 produktion/youtube/inspelning-2026-12-28/alla.py kor "ABC väska"`. Kör aldrig `kor` utan namn, det spelar in annat. Säger den "kön körs redan i ett annat fönster": vänta två minuter och försök igen. Det som finns hoppas över.
- Har en `rost.txt` ändrats så att filmen är större än det godkända (K 1 667, S 1 833, P 1 714, T 1 726 tecken): spela inte in den filmen, rapportera.
- Nekar ElevenLabs för att krediter saknas: köp inget, använd ingen annan röst, gör klart de filmer som har alla tagningar och rapportera resten.
- Tagningarna ligger i `produktion/ljud-original/roster/alfabet/abc-vaska-<k|s|p|t>/tagning-1..6.mp3`, med raderna bredvid i `tagning-N.txt`.

## 2. Dela och kontrollera
- `bash verktyg/rendera-plats.sh python3 verktyg/dela-tagning.py <tagning-N.mp3> <tagning-N.txt> assets/ljud/roster/alfabet/abc-vaska-<bokstav>`, sedan varje fil till −3 dBFS i topp (se slingan i `produktion/youtube/inspelning-2026-12-28/dela.sh`).
- Antalet filer ska vara K 61, S 62, P 60 och T 64. Läs vad whisper hör per fil mot manuset, och att ingen fil börjar eller slutar mitt i ett ord. "Kå", "Ess", "Pe" och "Te" är bokstävernas namn. Snabba aldrig upp och sakta aldrig ner rösten.

## 3. Lägg rösten i filmerna, en i taget: K, S, P, T
- Läs `produktion/youtube/alfabet/abc-vaska/MOTORN-KLAR.md`, `format/abc-recept-4-packa-vaskan.md` och filmens `LAGE.md` (`abc-vaska/LAGE.md` för K, `abc-vaska-<s|p|t>/LAGE.md`). Koden ligger i `produktion/youtube/alfabet/abc-vaska/<bokstav>/src/`.
- Varje replik börjar 0,4–0,8 s efter handlingen, minst 0,6 s paus mellan repliker, gisspauserna behålls. Ett slag görs längre om rösten inte får plats, rösten klipps aldrig. Textremsan tas bort när rösten är i.
- Behöver motorn (`abc-vaska/motor/`) stöd för röst: en liten ändring som inte påverkar B, och kontrollera med `uv run --with pillow --with numpy jamfor.py` i `abc-vaska/` (ska sluta med "18 av 18 lika"). Kontrollera först att ingen annan session bygger på motorn just då.
- K och S renderas om helt och får då också den rättade skuggan i väskan uppifrån (motorn 26/12). Titta på de bilderna.
- Kolla först filmens noter: `python3 verktyg/feedback.py lista ABC-k4` (och ABC-s4, ABC-p4, ABC-t4). Gör snabba bild- och ljudrättningar i samma ombyggnad och lista resten.
- Bygg med `CARGO_INCREMENTAL=0`. Varje rendering går genom `bash verktyg/rendera-plats.sh`, bara förhandsvisning (`--snabb`), en åt gången. Andra inspelningsjobb kör samma kväll: vänta om belastningen är över 80 eller om disken har under 15 GB ledigt.
- `bash verktyg/qa-film.sh` på filmen, spara den förra filmen i `film/aldre/`, sedan `python3 verktyg/feedback.py video ABC-<bokstav>4 <film> --namn "ABC väska <BOKSTAV>" --status granska`.
- Hinner du inte alla: gör klart en film i taget och skriv i `LAGE.md` vad som återstår.

## Regler
Andra sessioner arbetar i samma mapp. Rör bara de här filmernas filer. Ingen commit, push, radering av andras filer eller uppladdning till YouTube. Inga djurnamn i det som sägs.

## Slutrapport
Kort: antal tagningar och tecken, ny längd och länk per film (https://granqvistsanna-web.github.io/Lilla-kritan/feedback/#ABC-k4, #ABC-s4, #ABC-p4, #ABC-t4), repliker som behöver en omtagning med antal tecken, vilka repliker Sanna bör lyssna på (du kan mäta ljudet men inte höra det), och vad som inte är gjort. Säg att inget är committat.