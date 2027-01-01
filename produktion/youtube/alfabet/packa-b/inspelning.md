# Inspelning av ABC väska B (Kritans ABC recept 4)

Manus 2, 2026-12-25 (`manus.md`). **Manuset är godkänt** (Sanna 2026-12-25, *"Script approved"*). **Tecknen är inte godkända än:** 1 489, högst 2 200 med omtagningar, utöver budgeten i `produktion/youtube/inspelning-2026-12-28/README.md`. Tagningarna ligger sist i köns `alla.py`, under *Väntar på Sannas ja*, och tas bara när de namnges:

```bash
python3 produktion/youtube/inspelning-2026-12-28/alla.py kor packa-b
```

Replikerna med filnamn ligger i `rost.txt`.

ElevenLabs har inga krediter förrän 28 december ca 16.07.

## Röst och inställningar

| | |
|---|---|
| Röst | Malin, `zyfJspwEDo0sxPeFmtsn` |
| Modell | Eleven v4 (`eleven_v4`), språk svenska (`sv`) |
| Inställningar | stability 0,5, similarity 0,75 |
| Hastighet | orörd |

Varje replik har sin v4-tagg. Inga utdragna ord, ingen *"B, b, banan!"*. B:ets toner spelas inte in: de finns redan (`assets/ljud/roster/alfabet/abc-b-recept-3/b-ljud-1…3.m4a`).

## Tagningarna

Sex hela tagningar, en tom rad mellan replikerna (pausen som delningen klipper i). Filerna läggs i `assets/ljud/roster/alfabet/packa-b/` som `NN-kort-namn.m4a`.

Sakernas namn (*Banan. Bulle. Blåbär. Bok. Bänk.*) och *"Alla börjar på B!"* spelas in en gång och används igen: i uppräkningen i väskan, på bänken och runt B:et i helbild.

| Tagning | Rader | Repliker | Tecken |
|---|---|---|---|
| 1 · Öppningen och bananen | 01 till 11 | 11 | 319 |
| 2 · Bullen | 12 till 17 | 6 | 176 |
| 3 · Filten | 18 till 24 | 7 | 202 |
| 4 · Blåbären och boken | 25 till 35 | 11 | 301 |
| 5 · Full väska och orden | 36 till 44 | 9 | 194 |
| 6 · Picknicken och hej då | 45 till 57 | 13 | 297 |
| **Summa** | | **57** | **1489** |

Räkna med högst 2200 tecken med en omtagning av hälften.

### Tagning 1 · Öppningen och bananen (11 repliker, 319 tecken)

```text
[happy] Hej, älgen!

[happy] Älgen ska på picknick!

[curious] Väskan är tom.

[warm] Kritan ritar en bokstav.

[happy] Bokstaven B!

[warm] Bara saker på B får följa med.

[curious] Vad letar älgen efter?

[happy] En banan!

[curious] Börjar banan på B?

[happy] Ja! Banan börjar på B.

[warm] Bananen ligger i väskan.
```

### Tagning 2 · Bullen (6 repliker, 176 tecken)

```text
[curious] Vad hämtar älgen nu?

[happy] En bulle!

[surprised] Vänta, älgen!

[curious] Börjar bulle på B?

[happy] Ja! Bulle börjar också på B.

[warm] Bullen ligger i väskan.
```

### Tagning 3 · Filten (7 repliker, 202 tecken)

```text
[surprised] Oj! Vad hände?

[curious] Vem är det där?

[happy] Tittut! Det var älgen.

[happy] En filt!

[curious] Börjar filt på B?

[thoughtful] Nej. Filt börjar på F.

[warm] Filten får stanna hemma.
```

### Tagning 4 · Blåbären och boken (11 repliker, 301 tecken)

```text
[curious] Vad fattas här?

[surprised] Oj! Ett blåbär rullar iväg.

[happy] Blåbär!

[warm] Blåbär börjar på B.

[warm] Blåbären ligger i väskan.

[curious] Och vad fattas här?

[curious] Var är älgen?

[happy] Där! Älgen läser.

[happy] En bok!

[warm] Bok börjar på B.

[warm] Boken ligger i väskan.
```

### Tagning 5 · Full väska och orden (9 repliker, 194 tecken)

```text
[curious] Vad ligger i väskan?

[happy] Banan.

[happy] Bulle.

[happy] Blåbär.

[happy] Bok.

[happy] Bänk.

[happy] Alla börjar på B!

[warm] Väskan är full.

[happy] Nu går älgen på picknick.
```

### Tagning 6 · Picknicken och hej då (13 repliker, 297 tecken)

```text
[happy] Framme!

[curious] Men var ska älgen sitta?

[warm] Kritan ritar något på B.

[thoughtful] Hmm.

[curious] Vad blir det?

[happy] En bänk!

[warm] Bänk börjar på B.

[happy] Tack, kritan!

[happy] Och en bulle!

[happy] Mums!

[warm] Bokstaven B.

[warm] Hej då, älgen!

[happy] Hej då, B!
```

## Efter inspelningen

1. Dela tagningarna vid pauserna, −3 dBFS, och kontrollera att ingen fil börjar eller slutar mitt i ett ord.
2. Mät längderna och sätt replikernas tider i `SLAG` i `fframes/src/video.rs` (Malin 0,4–0,8 s efter rörelsen); ta bort textremsan (`remsa`).
3. Rendera med `OnePipeline`, kör `verktyg/qa-film.sh` och `verktyg/qa-blixt.py`.

## Tillägg 2026-12-29: två nya repliker, inspelade

Tagningarna ovan spelades in 28/12. Omskrivningen (`manus.md`, *Ändrat 2026-12-29*) behöver två repliker till, rad 61 och 62 i `rost.txt`. Inspelade 29/12 som `tagning-7.mp3` (posten `packa-b 7` i `alla.py`), delade och inlagda. Omtagningar kräver ett nytt ja.

```
[happy] Vilken fin hatt, älgen!

[thoughtful] Filten är ju hemma.
```

## Omtagning 2027-01-01: fel betoning i *"Ja! Banan börjar på B."*

Sanna 1/1 om 0:45: *"banan wrong pronounciation here of malin"*. Malin sa *BA-nan* (bestämd form av *bana*, lång första vokal): orden stavas lika, och modellen gissar fel när *Banan* står först i meningen. En omtagning med samma text gav samma fel.

**Skriv `Banán` till ElevenLabs** i den repliken. Accenten styr betoningen och hörs inte på annat sätt. `rost.txt` har kvar *Banan*, så att `motor/rost-tider.py` hittar raden.

Hela tagning 1 gjordes om (`tagning-1-banan.mp3`), och replik 08–11, som hörs efter varandra, är bytta som ett block. Replik 01–07 är de gamla. *Banan.* i uppräkningarna (37) var rätt och är orörd.
