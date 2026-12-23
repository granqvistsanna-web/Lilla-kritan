# Gemensam brief: Kritans ABC R–Ö på svenska (2026-12-22)

Mål (Sanna 2026-12-22: "all abc videos have high quality built drafts", "work in subsessions", "instrumental dance for all videos"): en byggd förhandsvisning av hög kvalitet per bokstav, under Att granska på feedbacksidan. En session per bokstav. Andra sessioner arbetar samtidigt i samma arbetskopia.

**Läs först:** `CLAUDE.md`, hela `format/abc-recept-3-kompisen-vill.md`, bokstavens `manus.md` och replikfilerna.

**Förlaga:** kopiera en av de nya scenerna U (`abc-u-recept-3/`, `UDDA` 3, höger), V (`UDDA` 2, mitten), W (`UDDA` 1, vänster) eller Q, den vars `UDDA` och gömlek stämmer med bokstaven. De har nya muren och discot på instrumentalen. Kontrollera att förlagan själv är utan krockar innan du kopierar.

**Dansen:** alltid instrumentalen `assets/ljud/musik/disco-funkig.m4a` med `DISCO_TAKT` och `DANS_STEG`, som i förlagan. Ingen sång, inte heller där en `sager-<b>.m4a` finns.

**Rösterna är klara** (2026-12-22): replikerna i `malin-<b>-recept-3.txt` och `olivia-<b>-recept-3.txt`, en fil per rad i `assets/ljud/roster/alfabet/abc-<b>-recept-3/`. Delade med ElevenLabs teckentider och kontrollyssnade med whisper. `n-vad-gor-kritan` är L:s klipp. Manusets tabell har den gamla muren (*Här kommer en kloss till! Vilken kloss ska bort?*); replikfilen gäller: `n-kritan-<udda>` i muren, inget "R, r, räv!". Nivåerna skiljer (`p-hmm`, `n-var-ar-*`, `x-undrar` svaga, `n-busiga` stark): jämna med `LYFT_DB`. Behövs en replik till: spela in den med `verktyg/eleven-repliker.py <fil> <röstmapp> --sprak sv`.

**Bilden ska hålla hög kvalitet:** rörelsen först och Malin 0,4–0,8 s efter, bilden på orden, mjuka lugna rörelser, figurer snurrar inte, armarna i en bit och bakom kroppen vid vinkning, vita kanter enligt skillen `vita-kanter`, kompisen lever hela tiden (aldrig helt stilla), inget går genom något annat. Titta på stillbilder i full storlek av varje del och rätta det som ser fel ut innan du renderar.

**Rigg som saknas:** gör den med skillen `lk-figur`, `uttryck.html` med samma API som `assets/karaktarer/valen-vilma/premium/uttryck.html`. Figurens utseende är valt av Sanna och ändras inte. Uppdatera eller skriv `karaktarer/<namn>.md` (status: riggad, väntar på Sannas godkännande) och `karaktarer/README.md`; `python3 verktyg/prompt.py --lista` ska gå utan fel.

**Stanna inte för delgodkännanden.** Välj själv det som är öppet och skriv valen i slutrapporten. Undantag: ändra inte en låst figur, skapa ingen ny musik, köp inget.

**Rör bara** den egna bokstavens mapp, röstmapp, bilder och figur. Inte receptet, `plan-recept-3.md`, `klossar.js`, delade skript eller andra bokstäver. Byt inte gren, committa inte, pusha inte. Slutrendering i 1080p görs senare, efter Sannas godkännande.

**Rendering:** datorn är hårt belastad och kön lång. Varje rendering körs i bakgrunden genom `rendera-plats.sh`, en gång, när scenen är klar och `krock.mjs` är ren. Från repots rot:

    bash verktyg/rendera-plats.sh node avsnitt/020-grisen-badar/scener/render.mjs produktion/youtube/alfabet/abc-<b>-recept-3 --snabb

Stillbilder: samma kommando utan `rendera-plats.sh`, med tider i stället för `--snabb`. Sedan i `produktion/youtube/alfabet/`: `bash satt-ihop.sh abc-<b>-recept-3` (också genom `rendera-plats.sh`) för prenumerera-kortet och nivån. Rendera aldrig om hela filmen för en liten fix; se `--fran` i `satt-ihop.sh`.

**QA:** `node produktion/youtube/alfabet/krock.mjs <scenmapp>`: inga krockar. `bash verktyg/qa-film.sh <film>`: tomma rader efter kolon. Täta bilder (6/s) runt varje rörelse där saker möts. Whisper på muren.

**Leverans:** `python3 verktyg/feedback.py video ABC-<b>3 <film> --status granska` (kolla i skriptets hjälptext hur `ABC-p3` heter), statusraden i bokstavens `manus.md`, och en kort slutrapport: filmens sökväg och längd, QA, valen, vad som inte kunde kontrolleras.
