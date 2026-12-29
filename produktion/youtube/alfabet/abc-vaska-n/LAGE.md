# Läget för ABC väska N

Uppdaterad 2026-12-29. Inget är committat. Malins röst är inspelad och inlagd.

- [x] [`manus.md`](manus.md), [`rost.txt`](rost.txt) (62 repliker, 1 796 tecken), [`ljud.md`](ljud.md) (ingen har lyssnat på ljuden), [`bilder.md`](bilder.md)
- [x] Flow-bilderna, två tagningar av varje, `Nano Banana 2.1`, 0 krediter: nattmössan på älgen, nappen, näsduken, noshörningen, nudlarna, nattlampan, sängbordet. Original och urklipp i `assets/`, klippta med `skript/klipp.py`, texter i `rekvisita/`
- [x] **bild 1b, nattmössan utan älgen**: tagning 1 vald, klippt i fyra delar (kulle, kant, spets, tofs) med `assets/karaktarer/algen-ella/klader/nattmossa/skript/klipp.py` och inlagd i scenen. Spetsen och tofsen svänger var för sig, hornen sticker upp bakom kanten.
- [x] väskan i indigo, `#5450B4`
- [x] scenen: `../abc-vaska/n/src/film.rs`, `n/bilder.py`, `n/matt.py` (bildmåtten in i `film.rs`, efter `bygg-media.py`)
- [x] greppen mätta med `motor/mat-hand.py n`, stillbilder, utkast, `qa-film.sh` tom efter kolon, renderloggen ren
- [x] `qa-blixt.py`: två rutor vid 224,5 och 224,7 s, väskan som skakar, inget fel
- [x] oberoende granskning, 12 fynd, 11 rättade och sedda i bild
- [x] uppladdad som `ABC-n4` under *Att granska*
- [x] Malins röst, `eleven_v4`, sex hela tagningar med [`skript/spela-in.py`](skript/spela-in.py), 1 796 tecken, plus en omtagning av tagning 1 och 5, 600 tecken. Rad 13 ny, 33 tecken. Totalt **2 429 tecken**
- [x] tiderna efter rösten, älgens stämningsljud, egna effekter flyttade till Malins pauser, nytt utkast, `qa-film.sh` tom efter kolon

**Läge:** klar för granskning med röst, 5:04 (303,6 s), 960x540, `../abc-vaska/n/film/abc-vaska-n-rost-snabb.mp4`. Den gamla med textremsa ligger i `film/aldre/`.

**Nästa:** Sannas svar, sedan full rendering.

## Granskningen 29/12

Rättat: en andra napp i väskans glipa (`f2`), klövarna gömda under täcket, ingen synlig gäspning (`g7`), näsduken över nappen (`g6`), nattlampan i samlingen (`h1`), ett halvt "g" i närbilden (`5q`), en strimma av ficklampan i kanten (`f2`), blåset under näsduken (`2x`), nudeln ovanpå mulen (`5x`), näsduken bakom N-märket (`g5`), siluetterna av näsduken och nudlarna.

Kvar: ficklampan vänds på 0,2 s genom att tryckas ihop till ett streck (`3x`). Nattlampan i `h1` är fortfarande mindre än de andra sakerna, mer plats finns inte ovanför märket.

Granskarens omdöme: svagaste skämtet utan ljud är näsduken som täcke (`2x`), före rättningen av blåset.

## Rösten 29/12

- **Rad 13 är ändrad** från *"Nappen ligger i väskan."*, som hördes som *"Natten"* i två tagningar, till *"Nu ligger nappen i väskan."* (Sannas ja 29/12, tagning 7, 33 tecken). Ett n-ord med *app* först i meningen blir *att* i rösten; lägg det inne i meningen.
- **`39-napp` är klippt ur *"En napp!"* i omtagningen**, för det ensamma *"Napp."* lät som *"Natt"* i båda tagningarna. Används i `f1`, `g5` och `h1`. `08-en-napp` är också från omtagningen. De utbytta filerna ligger i `produktion/ljud-original/roster/alfabet/abc-vaska-n/bytta/`.
- N vaknar i `1y` först när Malin har sagt klart, och glipan i `f2` stängs efter *"nappen"*.
- Uppräkningarna i `f1` och `h1` följer motorns takt, 1,2 s per ord, så pausen är under 0,6 s.

## Sannas not 29/12, "arm goes through item" (1:31)

Näsduken hölls mitt på tyget, så motorns kopia av armen tonades ut ovanpå den och armen såg ut att gå igenom. Greppet i `sak()` ligger nu i kanten på näsduken, noshörningen och ficklampan, och en aning längre ut på nappen. Nudelskålen var redan rätt. `hand` och `slapp` är omräknade efter greppen. Näsduken byter inte längre storlek med ett ryck när den släpps och fångas i `2x`. Alla grepp sedda i täta rutor i den färdiga filmen.

## Inte kontrollerat

Ingen människa har lyssnat på rösten eller ljuden. Whisper har hört alla 70 repliker i den färdiga filmen. Rörelsen är bedömd ur bildark, och filmen är bara renderad i 960x540. Slutet är inte jämfört med K:s film bild för bild.

## Fällor

- Starta aldrig `abc_vaska_n` utan argument: då börjar en full rendering utanför kön.
- Motorns glipa har en egen lös napp. N ritar därför hela väskan själv i `f2`.
- `gasp_fp` nollställer sömnen, så gäspningen måste läggas på före `sover`.
