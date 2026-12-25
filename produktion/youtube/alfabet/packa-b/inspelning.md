# Inspelning av Packa väskan B (Kritans ABC recept 4)

Skriven natten till 2026-12-25 och **inte sedd av Sanna**. Listan gäller bara om Sanna säger ja till manuset (`manus.md`) och till tecknen: receptet och manuset är inte godkända än, och regeln är manus före röst. Tecknen står **inte** i budgeten i `produktion/youtube/inspelning-2026-12-28/README.md`.

ElevenLabs har inga krediter förrän 28 december ca 16.07.

## Röst och inställningar

| | |
|---|---|
| Röst | Malin, `zyfJspwEDo0sxPeFmtsn` |
| Modell | Eleven v4 (`eleven_v4`), språk svenska (`sv`) |
| Inställningar | stability 0,5, similarity 0,75 |
| Hastighet | orörd |

Varje replik har sin v4-tagg. Inga utdragna ord, ingen *"B, b, banan!"*. Lappens toner spelas inte in: de finns redan (`assets/ljud/roster/alfabet/abc-b-recept-3/b-ljud-1…3.m4a`).

## Tagningarna

Fyra hela tagningar, en tom rad mellan replikerna (pausen som delningen klipper i). Filerna läggs i `assets/ljud/roster/alfabet/packa-b/` som `NN-kort-namn.m4a`.

| Tagning | Rader | Repliker | Tecken |
|---|---|---|---|
| 1 · Öppningen och bananen | 01 till 12 | 12 | 348 |
| 2 · Bullen och filten | 13 till 22 | 10 | 298 |
| 3 · Vad fattas och full väska | 23 till 36 | 14 | 322 |
| 4 · Framme och hej då | 37 till 49 | 13 | 350 |
| **Summa** | | **49** | **1318** |

Räkna med högst 2100 tecken med en omtagning av två tagningar. Fyra repliker finns redan ordagrant för B i recept 3 (*Hej hej!*, *Bokstaven B!*, *Hmm …*, *Vad blir det?*) och ligger i förhandsvisningen, men spelas in igen här så att tonen blir densamma genom hela filmen.

### Tagning 1 · Öppningen och bananen (12 repliker, 348 tecken)

```text
[happy] Hej hej!

[warm] Hej, älgen!

[happy] Älgen ska på picknick!

[warm] Nu packar älgen väskan.

[warm] Titta, kritan ritar en bokstav.

[happy] Bokstaven B!

[warm] Bara saker på B får följa med.

[curious] Titta, väskan är tom.

[happy] En banan!

[curious] Börjar banan på B?

[happy] Ja! Banan börjar på B.

[warm] Bananen ligger i väskan.
```

### Tagning 2 · Bullen och filten (10 repliker, 298 tecken)

```text
[happy] En bulle!

[warm] Mmm, den doftar gott.

[curious] Börjar bulle på B?

[happy] Ja! Bulle börjar också på B.

[warm] Bullen ligger i väskan.

[happy] En filt!

[curious] Börjar filt på B?

[thoughtful] Nej. Filt börjar på F.

[curious] Filten har inget fack.

[warm] Filten får stanna hemma.
```

### Tagning 3 · Vad fattas och full väska (14 repliker, 322 tecken)

```text
[curious] Två fack är tomma.

[curious] Vad fattas här?

[happy] Blåbär!

[warm] Blåbär börjar på B.

[curious] Och här?

[happy] En bok!

[warm] Bok börjar också på B.

[warm] Vad ligger i väskan?

[happy] Banan.

[happy] Bulle.

[happy] Blåbär.

[happy] Bok.

[happy] Alla börjar på B!

[happy] Nu går älgen på picknick!
```

### Tagning 4 · Framme och hej då (13 repliker, 350 tecken)

```text
[curious] Men var ska älgen sitta?

[warm] Filten är ju hemma.

[warm] Kritan, kan du rita något att sitta på?

[happy] På B, tack!

[thoughtful] Hmm …

[curious] Vad blir det?

[happy] En bänk!

[warm] Bänk börjar också på B.

[happy] Tack, kritan!

[warm] Banan, bulle, blåbär och bok.

[happy] Mums!

[warm] Hej då, älgen!

[happy] Hej då! Vi ses!
```

## Efter inspelningen

1. Dela tagningarna vid pauserna, −3 dBFS, och kontrollera att ingen fil börjar eller slutar mitt i ett ord.
2. Mät längderna och sätt replikernas tider i `SLAG` i `fframes/src/video.rs` (Malin 0,4–0,8 s efter rörelsen); ta bort textremsan (`remsa`).
3. Rendera med `OnePipeline`, kör `verktyg/qa-film.sh` och `verktyg/qa-blixt.py`.

## Annat i ABC utan röst

Alla 29 bokstäver i recept 3 har röstfiler på svenska (`assets/ljud/roster/alfabet/abc-*-recept-3/`, 51–88 filer var), och A–P har engelska (`…-recept-3-en/`). Engelska Q–Ö och de ombyggda Q och W i fframes har jag inte gått igenom i natt: de sessionerna äger sina listor.
