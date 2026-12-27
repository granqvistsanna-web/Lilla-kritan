# Läge: 108 rättad, 26/12 2026 (börjad kl. 19.25)

Uppgift: rendera om de rättade bitarna (`produktion/qa/bondgarden/108.md`), foga ihop till `avsnitt-108-qa.mp4`, kontrollera, kort `108-ny`.
Gammalt material (delar, plattor, program, film) ligger kvar i `produktion/kritans-resa/nalle-flow/film/aldre-108-24dec/`.

- 19.25 Säkerhetskopior klara. `gard/bygg.sh` startat.
- 19.27 Bygget klart. Skripten ligger i film/qa-bitar/ (plattor.sh, bitar.txt, nallen.sh, foga.py). Nästa: stillbilder, sedan plattor.sh.
- 19.35 Stillbilderna sedda: svansen, dörren, hönan, återblicken och kullen ser rätt ut. Nästa: plattor.sh (två gånger per del), jamfor.py, nallen.sh, foga.py.
- 19.34 Dörrens kontur rättad i fonster.rs (två vita rester av mittstolpen), programmet ombyggt. plattor.sh i kön.
- 19.41 Plattorna för fika, kon, honan, lamm-ute, lamm-b och slut är klara (slut: kontrollrenderingen b-slut kan saknas). Jämförda: skiljer sig från de gamla bara i rutorna i bitar.txt, tiderna och kameran är lika, dubbelrenderingarna lika. Batteriet 4 %.
- Kvar om datorn dör, från repots rot (skripten hoppar över det som är klart):
  1. `bash verktyg/rendera-plats.sh bash avsnitt/108-bussen-till-bondgarden/film/qa-bitar/plattor.sh slut`
  2. `bash verktyg/rendera-plats.sh bash avsnitt/108-bussen-till-bondgarden/film/qa-bitar/nallen.sh`
  3. `bash verktyg/rendera-plats.sh python3 avsnitt/108-bussen-till-bondgarden/film/qa-bitar/foga.py`
  4. qa-film.sh, qa-blixt.py, qa-borta.py, täta bilder vid skarvar.txt, feedback.py (kort 108-ny), 108.md och LAGE.md.
- 19.45 Nallen: kon, grisen, honan och fika 782-860 klara, skarvarna lika (skarvkoll.py). Resten på gång i nallen.sh.
- 19.48 Svansen och alla fyra övertoningarna sedda ruta för ruta: rena. Kvar: nallen på fika 2138-2764, lamm-ute, lamm-b, slut. Batteri 2 %.
- 19.47 Fikabiten klar och sedd (2/s). Plattorna till lamm-ute och lamm-b sedda (2/s): gul kritkontur, inga gnistor. nallen.sh kör lamm-ute, lamm-b och slut, foga.py startar av sig själv efteråt. Dör datorn: kör stegen 2–4 ovan (rapporten i 108.md är påbörjad under "Renderat 26/12 kväll").
- 27/12 06.40 Datorn hade sovit, inget gick förlorat. nallen.sh fortsatte med slut (sista biten). Sedan foga.py.
- 27/12 06.41 nallen.sh klar. Slutet sett med nallen (2/s hela, 6/s djuren, 3,6/s moroten): rent. Skarvarna i fika lika.
- 27/12 06.42 foga.py klar, kod 0
- 27/12 06.42 film/avsnitt-108-qa.mp4 klar, 9431 rutor. Skarvarna, dörren (6/s) och ark över hela filmen sedda: rena. kontroll.sh kör qa-skripten. Sedan kortet, 108.md och LAGE.md.
- 27/12 06.51 ALLT KLART: kontrollerna rena, kortet 108-ny uppe, 108.md och LAGE.md skrivna.
- 27/12 07.11 Sannas feedback: moroten klippt, busken i början, svansen, större lamm i bussen. Undersöker (scratch v2).
- 27/12 07.30: Sannas fyra punkter rättade i koden (`gard/src/fonster.rs`, `gard/src/ute.rs`, `utsidan/src/lib.rs` med nytt fält `sack_matt`) och i rösten (53–56 omdelade ur samma tagning, gamla i rostmappens `aldre/`). Plattorna kon och slut renderas (`plattor.sh kon slut`), sedan `nallen.sh` och `foga.py`. Förra versionen: `nalle-flow/film/qa108/omg1/`.
- 27/12 07.40: punkt 5 (nallen vänder sig inte ut före fikat) och 6 (mjukare ögon) inne i `nalle-flow/lagg-pa-gard.py` och nya `nalle-flow/ogon_mjuka.py`. Kör i bakgrunden: `nallen.sh` (hela delar utom lamm-ute), `foga.py`, `kontroll.sh`. Kvar sedan: täta bilder, kortet 108-ny, 108.md.
- **I KVÄLL 27/12 (begäran från sessionen "Farm videos animal polish", Sannas ja till nivån och nattrendering enligt den):** svagare vit kant inne i djuren. 15 delbilder på grenen `claude/farm-videos-animal-polish-360386`. Först när Sannas sex punkter är klara:
  1. `git restore --source=claude/farm-videos-animal-polish-360386 --worktree -- produktion/kritans-resa/nalle-flow/gard/media` (rör varken index eller gren; spara de gamla i `film/qa108/omg2/` först)
  2. `gard/bygg.sh`, sedan `plattor.sh kon grisen honan fika lamm-a lamm-ute lamm-b slut` (ta bort `.klar`-filerna i `film/qa108/` först; `grisen` och `lamm-a` går i den allmänna grenen), `nallen.sh` (flytta de gamla bitarna först), `foga.py`, `kontroll.sh`
  3. nytt kort 108-ny med en rad om kanterna. Ingen commit.
