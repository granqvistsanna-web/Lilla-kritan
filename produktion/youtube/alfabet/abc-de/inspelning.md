# Inspelning av tyska ABC H med Mama

**Inspelat 2026-12-28: alla 53 repliker är Mama, 2 596 av högst 3 000 tecken** (första tagningen 1 726, omtagningar 870). Godkänt av Sanna 25/12 (*"Yes, record H"*). Förhandsvisningen är `../abc-h-recept-3/abc-h-recept-3-de.mp4` (4:38, 960×540), rapporten `../abc-h-recept-3/de/granskning.html`. Inte uppladdad. Ingen tysktalande har lyssnat.

| Rad | Vad som hände |
|---|---|
| p-bokstaven-h | *Das ist der Buchstabe H!* larmade på betoningen i alla tre tagningar (−8,1, −6,4, −6,0): tonen steg mot *H*, så *Buch-* blev svagare än *-stabe*. Nu **[warm] Schau mal! Das ist der Buchstabe H!** ([happy] −4,9 och −4,5, [warm] **+0,2**, inget larm). Samma i alla bokstäver |
| p-nuleker | *Klötzen* blev *Klätzen* i alla tre. Nu **Bausteinen** |
| n-vad-gor-kritan | *Malstift* fel betonat i alla tre. Nu **Was macht denn der Malstift da?** (−2,6, precis under de tyska rösternas lägsta −2,5, inget larm) |
| n-hej-h, p-gris, p-humla, p-alla-h, n-rita-mer-h, n-ja-vad-kul, p-hej-da-slut, n-kan-du-kritan, p-nu-dansar | bästa av två eller tre tagningar |

Kvar: *Los geht's!* är rött i kollen, men det är verktyget som läser *s* som bokstaven *ess*. Resten är gula. `eleven-repliker.py` nollställer ett sampel vid trimningen (samma fel som `dela-tagning.py` hade före 16/12); det är lagat i de här filerna men inte i skriptet.

I scenen heter hälsningen `p-hej-hej-kort`. Den saknade koppling till `p-hej-hej` på tyska, så *Hallo!* föll bort i första bygget. Rättat i `index.html`.

En enstaka rad görs om så här: skriv en tillfällig rost-fil med raden före som `01`, raden som `02` och raden efter som `03`, kör `eleven-repliker.py` på den till en tillfällig mapp med `--bara 02`, och kopiera `02.m4a` till radens riktiga namn. (`--bara` med H:s egna namn tar alla rader som börjar på `n-` eller `p-`.)

Kommandona som användes (kör dem inte igen, de skriver över de valda tagningarna):

```bash
python3 verktyg/eleven-repliker.py produktion/youtube/alfabet/abc-de-fast/rost.txt assets/ljud/roster/alfabet/abc-de-fast --sprak de --rost HSG0fTfxbcVZzohDGXwb
```

```bash
python3 verktyg/eleven-repliker.py produktion/youtube/alfabet/abc-h-recept-3/de/rost.txt assets/ljud/roster/alfabet/abc-h-recept-3-de --sprak de --rost HSG0fTfxbcVZzohDGXwb
```

Stegen för nästa bokstav (för H är 1–4 klara):
1. Ta bort `TILLFALLIG-ROST.txt` i båda mapparna.
2. `qa-uttal.py` på båda mapparna (skillen `tysk-ljudkoll`). *Das ist der Buchstabe H!* måste klara sig. Gör om det som larmar, högst tre tagningar.
3. Mät ordtiderna i `n-tre-pa-h.m4a` och skriv in dem i `TRE_EN` för DE i `abc-h-recept-3/index.html`.
4. `bash produktion/youtube/alfabet/abc-de/forhandsvisning-h.sh` (renderar och sätter ihop), `qa-film.sh`, `qa-uttal.py` på filmen.
5. Extrakontroll av en ny Claude-subagent. Kortet på `pagar`, `klar` först utan flaggor.
