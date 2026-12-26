# Läget för ABC väska K

Manus, röstrader och bildnoter ligger i [`../packa-k/`](../packa-k/), koden i [`../abc-vaska/k/`](../abc-vaska/k/). Förhandsvisningen `ABC-k4` (4:47, textremsa i stället för röst) ligger under *Att granska*.

## Sannas punkt 26/12 rättad i koden (kl. 13)

*"improve sleeping position and kudde, use the madrass bed kudde"* (4:19).

- **Kudden:** golvkudden, `assets/rekvisita/golvkudde/cut/golvkudde.png`, samma tjocka madrass som älgen sover på i 109 (Sanna 24/12: *"maybe sleep on big pillow madrass bed"*). Ingen annan ABC väska har en madrass. Den vanliga kudden är kvar i handen, i väskan och i samlingen. I skogen flyger den ur väskan, landar och pöser upp till golvkudden på ca 0,3 s (`g6`).
- **Sovställningen:** älgen ligger helt på sidan (`LIGG`) och huvudet vilar på madrassen. Förut lutade den 76 grader och balanserade på en smal kudde med huvudet i luften. Gäller `g7`, `n1` och uppvaknandet i `g8`.
- Älgen hoppar upp längre från vänster, och kartan på marken ligger 50 px längre åt höger, så att madrassen får plats.
- Repliker, tider och ljud är oförändrade. `k/bilder.py` har en ny rad som hämtar golvkudden, och `k/media/golvkudde.png` är ny.

**Bilder:** [`fore-efter-26-dec.jpg`](fore-efter-26-dec.jpg) (före ur filmen, efter ur koden) och [`tata-26-dec.jpg`](tata-26-dec.jpg) (6 per sekund runt rörelserna).

**Filmen under *Att granska* är äldre än koden.** Bara stillbilder är gjorda, ingen film: rörelsen är inte sedd i farten. Rendera när Sanna har släppt pausen (`/tmp/lk-render-paus`), från repots rot:

```bash
mkdir -p produktion/youtube/alfabet/abc-vaska/k/film && cd produktion/youtube/alfabet/abc-vaska/k && CARGO_INCREMENTAL=0 bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-k-snabb.mp4 > film/render.log 2>&1
```

Kör sedan `bash verktyg/qa-film.sh` på filmen och sök efter `Compilation took longer` i `film/render.log` (finns raden: rendera om).
