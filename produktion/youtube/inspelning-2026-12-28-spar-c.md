# Inspelning 28 december, spår C: 106, 104 och Dinoland 1

ElevenLabs-krediterna är slut och kommer tillbaka **28 december ca 16.07**. Sanna vill vänta till dess (24/12: *"Wait until the 28th"*). Manusen är godkända (24/12: *"Yes, record them"*). **Serienamn och titlar är beslutade** (Sanna 25/12: *"raise the books cap to 20,700 and use the first title proposals"*): förslag 1 i `manus-granskning-2026-12-24-en.md`, `-de.md` och `-pl.md`. YouTube-texterna är inte godkända.

**Snabbare rendering av 104 och 106 (24/12): sätt `NALLE=fframes` först i steg 4.**

- Kommandot: `NALLE=fframes A=104 SPR=de bash verktyg/rendera-plats.sh bash produktion/kritans-resa/nalle-flow/bygg-en.sh`. Hela 104 engelska tog ca 14,5 min i stället för ca 37, och varje ruta är jämförd med den gamla vägen.
- **106:** samma sak med `A=106`. Svenska 106 är renderad på prov i den nya vägen: alla 8 093 rutor stämmer med den godkända filmen. Med ett annat språks tider är 106 inte provad (det kräver inspelningen), så titta extra på den första.
- **Om något går fel:** ta bort `NALLE=fframes` och sätt `EN_KONTEXT=1` i stället. Då körs den gamla vägen med nallen i Python. Utan `EN_KONTEXT=1` kan enstaka rutor bli trasiga, som i den gamla engelska 104.
- Kör du i kopian `~/.cache/lk-resa-sprak`: kopiera också in `nalle-flow/nalle-tabell.py`, `nalle-flow/fika/src/main.rs`, `savann-prov/fframes/src/{lib,nalle_bild,nalle_flow}.rs`, `stopp/src/main.rs` och `utsidan/src/{main,lib}.rs`, efter `till-head.sh`.
- **Enstaka felaktiga rutor i fframes (tillagt av huvudsessionen 25/12, mätt av sessionen som bygger 113):** rendering med flera GPU-kontexter (`SkiaPipelineConcurrencyPolicy::MaxPerformance`) ger 4–15 felaktiga rutor på ca 5 000, olika varje gång: en del från en annan figur, en del som saknas eller har fel storlek. `stopp`, `utsidan` och `nalle-flow/fika` har redan en kontext (`EN_KONTEXT=1`, som `NALLE=fframes` sätter). **Introt (`produktion/kritans-resa/intro` och `nalle-flow/intro`) och `nalle-flow/gard` har det inte.** Efter varje bygge: kör både `trasiga-rutor.py` och `bash verktyg/rendera-plats.sh python3 avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/kolla-rutor.py <film.mp4> --grans 25` på hela filmen och titta på varje listad ruta med grannarna (snabba streck och blinkningar syns också och är rätt). En riktig felruta: sätt `concurrency_policy: SkiaPipelineConcurrencyPolicy::OnePipeline` i den delens `src/main.rs` (en rad, ca 1,7 gånger längre rendering) och rendera om den delen. Rendera inte om och byt inte ut någon svensk eller publicerad film.
- Ha en stark laddare i (65 W räckte, 45 W gjorde det inte). På tomt batteri somnar datorn mitt i renderingen.

Allt utom rösten är förberett och provat. Ta filmerna i den här ordningen, en i taget.

| # | Film | Manus | Rader | Tecken | Röst | Kort |
|---|---|---|---|---|---|---|
| 1 | 106 engelska | `avsnitt/106-bussen-till-isen/en/rost.txt` | 62 | 2 138 | Shanny `qlnUbSLa6XkXV9pK52QP` | `106-en` |
| 2 | 106 tyska | `avsnitt/106-bussen-till-isen/de/rost.txt` | 62 | 2 161 | Mama `HSG0fTfxbcVZzohDGXwb` | `106-de` |
| 3 | 106 polska | `avsnitt/106-bussen-till-isen/pl/rost.txt` | 62 | 1 975 | Julia `3U1eLgixPqHuRDH10Wyb` | `106-pl` |
| 4 | 104 tyska | `avsnitt/104-bussen-till-savannen/de/rost.txt` | 60 | 1 952 | Mama | `104-de` |
| 5 | 104 polska | `avsnitt/104-bussen-till-savannen/pl/rost.txt` | 60 | 1 698 | Julia | `104-pl` |
| 6 | Dinoland 1 tyska | `produktion/da2/stenar-till-frukten/de/rost.txt` | 44 | 1 449 | Mama | `dinoland-1-de` |
| 7 | Dinoland 1 polska | `produktion/da2/stenar-till-frukten/pl/rost.txt` | 44 | 1 354 | Julia | `dinoland-1-pl` |
| | **Allt, en tagning var** | | | **12 727** | | |

Taket för spåret är 15 000 tecken, så 2 273 räcker till omtagningar av enstaka rader. Använda hittills: 0.

## Steg per film

`F` = 106, 104 eller dino1. `S` = en, de eller pl. Allt körs från repots rot.

1. **Spela in och dela:** `python3 verktyg/sprak-inspelning.py F S spela`, sedan `… F S dela` (delar vid pauserna, toppen −3 dBFS). Rösterna hamnar i `assets/ljud/roster/<mapp>-S/`.
2. **Lyssna:** läs utskriften från delningen (vad whisper hör). Tyska och polska: `uv run verktyg/qa-uttal.py <avsnittsmappen> --sprak S` och skillen `tysk-ljudkoll`. Enstaka rader görs om med `verktyg/eleven-repliker.py … --bara`.
3. **Mät:** `python3 verktyg/sprak-inspelning.py F S matt` skriver `S/langder.json` med orden som bilden väntar på. Lyssna på raderna som skrivs ut:
   - 106 rad 31: valens andra stråle kommer på *hole* / *Loch* / *dziurkę*.
   - Dinoland m15: stenarna gungar på *eins, zwei, drei* / *jeden, dwa, trzy*.
4. **Rendera** (genom `rendera-plats.sh`):
   - 106 och 104: `A=106 SPR=S bash verktyg/rendera-plats.sh bash produktion/kritans-resa/nalle-flow/bygg-en.sh` (A=104 för savannen) → `nalle-flow/film/avsnitt-A-S.mp4`. Prenumerera-kortet på tyska och polska byggs av samma skript. Ändrar någon i resans kod samtidigt: kör i kopian `~/.cache/lk-resa-sprak` (`till-head.sh` först, kopiera sedan in `bygg-en.sh`, `en-karta.mjs`, `lagg-pa.py`, `ljud/bygg-*.py`, `ljud/is-lista.txt` och `intro/`).
   - Dinoland: `bash verktyg/rendera-plats.sh bash produktion/da2/stenar-till-frukten/rendera-sprak.sh S` → `kritig/dinoland-stenar-till-frukten-S.mp4`. Ljudnivån sätts med `VOL=` (6.7 för Shanny gav −14,7 LUFS; mät och justera för Mama och Julia med `VOL=… … S ljud`).
5. **Kolla filmen:** `verktyg/qa-film.sh`, whisper rad för rad ur filmen, ljudnivån (svenska: 104 −15,2, Dinoland 1 −14,8 LUFS), täta bilder. Tyska: `qa-uttal.py <mappen> <filmen>`.
6. **Kort:** `python3 verktyg/feedback.py video <kort> <film> --namn "…"`.

## Kolla särskilt

- **Dinoland polska, m16** (*"Udało się! Różowy dinozaur dosięgnął!"*) är i dåtid och ska höras när nosen har nått frukten.
- **Nallens ljud:** "hej" blir *Hello!* på engelska och ett glatt hm på tyska och polska. "Oj" blir "åh" på engelska och tyska, polskan behåller oj.
- **Bilden för en hel 106 på ett annat språk är aldrig byggd.** Tidskartan, enstaka bilder, introts skylt och hela ljudbygget (med ersättningsröster, 62 repliker) är provade.
- Ingen med språket som modersmål har läst eller lyssnat.
