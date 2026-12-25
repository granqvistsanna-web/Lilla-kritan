# Inspelning av tyska ABC H med Mama

ElevenLabs har 0 krediter till 28/12 ca 16.07. **Godkänt av Sanna 25/12** (*"Yes, record H"*): högst **3 000 tecken** med omtagningar, utöver de tidigare taken (45 000 + 3 300). En tagning av alla 53 repliker är ca 1 800. Schemalagd 28/12 kl. 20.30 (`tyska-abc-h-mama-28-dec`), efter omtagningarna och böckerna i `inspelning-2026-12-28/README.md`.

En enstaka rad görs om så här: skriv en tillfällig rost-fil med raden före som `01`, raden som `02` och raden efter som `03`, kör `eleven-repliker.py` på den till en tillfällig mapp med `--bara 02`, och kopiera `02.m4a` till radens riktiga namn. (`--bara` med H:s egna namn tar alla rader som börjar på `n-` eller `p-`.)

Rösterna i `abc-de-fast/` och `abc-h-recept-3-de/` är nu Macens röst Anna, bara för att prova bilden (`TILLFALLIG-ROST.txt`). De ska aldrig laddas upp.

```bash
python3 verktyg/eleven-repliker.py produktion/youtube/alfabet/abc-de-fast/rost.txt assets/ljud/roster/alfabet/abc-de-fast --sprak de --rost HSG0fTfxbcVZzohDGXwb
```

```bash
python3 verktyg/eleven-repliker.py produktion/youtube/alfabet/abc-h-recept-3/de/rost.txt assets/ljud/roster/alfabet/abc-h-recept-3-de --sprak de --rost HSG0fTfxbcVZzohDGXwb
```

Sedan:
1. Ta bort `TILLFALLIG-ROST.txt` i båda mapparna.
2. `qa-uttal.py` på båda mapparna (skillen `tysk-ljudkoll`). *Das ist der Buchstabe H!* måste klara sig. Gör om det som larmar, högst tre tagningar.
3. Mät ordtiderna i `n-tre-pa-h.m4a` och skriv in dem i `TRE_EN` för DE i `abc-h-recept-3/index.html`.
4. `bash produktion/youtube/alfabet/abc-de/forhandsvisning-h.sh` (renderar och sätter ihop), `qa-film.sh`, `qa-uttal.py` på filmen.
5. Extrakontroll av en ny Claude-subagent. Kortet på `pagar`, `klar` först utan flaggor.
