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
- 27/12 07.50: Sanna (via managersessionen): Kritans resa får renderas dagtid. De svagare vita kanterna inne i djuren (16 bilder i `gard/media/` ur grenen `claude/farm-videos-animal-polish-360386`, commit 6686bdf01) är inlagda och tas i samma omgång som de sex punkterna. Gamla bilder, plattor och nallebitar: `nalle-flow/film/qa108/omg2/`.
  Kör i bakgrunden i två spår: `plattor.sh <delar>` och sedan `DELAR="<delar>" nallen.sh` (kon grisen honan fika / lamm-a lamm-ute lamm-b slut). Sedan `foga.py`, `kontroll.sh`, täta bilder, kortet 108-ny, 108.md. Ingen commit.
  Kör INTE den gamla `lager/utsidan.py` med de nya lammdelarna (luckor i kanten); ny version ligger i samma commit.
- 27/12 08.20: alla plattor och nallebitar klara. `gard-fika-utan-nalle.mp4` hade fem trasiga rutor (2390–2393 kons ben, 2400 dubbelt öra, film 3:30,5); bytt mot den hela andra renderingen och rutorna 2380–2410 lagda om i `fika-0-2872.mp4`. `foga.py` och `kontroll.sh` kör i bakgrunden, sedan kortet och 108.md.
- 27/12 08.25: **Sanna valde "Behåll gamla kanten"** (via managersessionen). De svagare kanterna är borttagna igen: de 16 bilderna i `gard/media/` är tillbaka som i `cf33ba40e`, plattorna ur `omg2` (gamla kanten, med de sex punkterna) ligger på plats och programmet är ombyggt. Nallen läggs om på fika, honan, lamm-a, lamm-ute, lamm-b och slut (kon och grisen fanns), sedan `foga.py` och `kontroll.sh` i bakgrunden. De fem trasiga rutorna i fikat fanns bara i plattan med svag kant.
- 27/12 08.50: **KLAR, omgång 2.** `avsnitt-108-qa.mp4` med Sannas sex punkter och den gamla vita kanten, kontrollerad (se `produktion/qa/bondgarden/108.md`). Kortet 108-ny är uppdaterat. Förra versionen: `nalle-flow/film/qa108/omg1/avsnitt-108-qa-omg1.mp4`. Inget committat, inget på YouTube.
