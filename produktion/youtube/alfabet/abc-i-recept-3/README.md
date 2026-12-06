# Kritans ABC I – Igelkotten bygger en koja

Igelkotten vill bygga en koja. Kritan ritar en potta av misstag, sedan isklossar och en igloo. Igelkotten gömmer sig bakom huset och kikar fram. Därefter följer klossleken, danssången och hej då.

**Sanna 2026-11-30:** ”bra, ta bort glöden och bygg filmen”. De två nya bilderna är godkända och filmen är byggd. Förhandsvisning: 4:26, 960 × 540, 15 fps, 3992 bildrutor. Ingen slutrendering i full upplösning eller YouTube-publicering.

## Bild och ljud

- Isklossarna och igloon använder de godkända rasterbilderna med ett rent SVG-klipp runt den blå färgytan. Den ljusa glöden visas inte i filmen. Vit kant genom gemensamma `verktyg/kant.js`.
- Igelkotten använder sin befintliga rigg och sina originaldelar. Tittut görs med hela figuren bakom hela huset; inga klippta kroppsdelar eller ansikten i öppningen.
- Pottan är den befintliga röda v3-pottan, både i felritningen och i muren.
- Alla Olivia-klipp används, och Malins utom sju gamla slutrepliker (se `UTE` i `kod/granska.mjs`). Textning med de verkliga talinsatserna finns i `abc-i-recept-3.srt`.
- Slutmix: −15,0 LUFS och true peak −1,6 dBTP. Den senaste gamla filmen (`fore-udda`) ligger i `aldre/` tills den nya är godkänd; äldre är bortstädade 2026-11-30.
- Danssången `hej-i.m4a` (Sanna 2026-11-30) ligger i discot, hel och oklippt, och filmen slutar på den, som F. Versalen och gemenen dansar, klossarna åker upp på sista tonen. I svarar på hej då med `x-hejda` (Olivia v4, `olivia-2.mp3` 5,17–6,41). Film före det nya svaret: `aldre/abc-i-recept-3-fore-hejda.mp4`. Film före sången: `aldre/abc-i-recept-3-fore-sang.mp4`.

## Kontroller

Browserkontroll: inga saknade filer, sidfel, varningar, oschemalagda klipp eller otillåtna talöverlappningar. Klosskontrollen ger inga krockar. Nyckelbilder och täta bildserier kring isen och tittut har granskats. Filmkontrollen hittade en stilla bild under tittut-frågan; en långsam kamerarörelse lades in där och 144–154 s renderades om. Bildbiten ersattes med exakt 150 rutor; den färdiga ljudströmmen är oförändrad.

Efter kamerarättningen återstår bara den avsiktliga gissningspausen på 3,1 s i den första skissen i frystestet. Inga svarta partier eller ljudbortfall längre än 3 s.

Rapporter finns i `granskning/`, nyckelbilder i `granskning/scen/` och kontaktark ur den färdiga MP4-filen i `abc-i-recept-3-qa.jpg`.

## Arbetsfiler

- `index.html`: fristående scen med animation och tidslinje.
- `kod/berattelse.js`: I:s handling, infogad av byggaren.
- `kod/bygg-i.py`: bygger första scenen ur den låsta G-motorn. Kör den inte igen: den skriver över danssången och slutet, som är inlagda direkt i `index.html`.
- `kod/skapa-former.py`: mäter SVG-formklipp; ändrar inte källrastret.
- `kod/granska.mjs`: browser-, röst- och bildkontroll.
- `kod/slutmix.py`: ljudnormalisering efter en ny hel rendering.
- `bered-roster.py`, `*-klipp.json` och `rostkontroll.md`: röster och exakta klipplängder.

Kör från repots rot:

```sh
node produktion/youtube/alfabet/abc-i-recept-3/kod/granska.mjs
node produktion/youtube/alfabet/krock.mjs produktion/youtube/alfabet/abc-i-recept-3
node avsnitt/020-grisen-badar/scener/render.mjs produktion/youtube/alfabet/abc-i-recept-3 --snabb
python3 produktion/youtube/alfabet/abc-i-recept-3/kod/slutmix.py
```

Spara alltid den färdiga filmen före en ny hel rendering. En ny hel rendering innehåller kamerarättningen direkt; delrenderingen 144–154 s behöver då inte fogas in igen.

Förhandsvisningen uppladdad och metadata verifierad på feedbacksidan 2026-11-30 som `ABC-i3`: https://granqvistsanna-web.github.io/Lilla-kritan/feedback/#ABC-i3

**Sanna 2026-12-06: "igelkotten needs polish".** Skissen ritar nu också igelkottens stora ljusa framsida (`skiva`, konturen kortad så att tiderna efter teckningen är oförändrade), och igelkottens kloss har ljusgrön platta `#CFE6BC` (den beige igelkotten syntes dåligt mot krämvitt). Armarna (Sannas ja samma kväll): glada armar vid sidan hänger avslappnat i stället för att stå vågrätt, och tassarna framför kroppen (klappen, gången) har ett varmare filter `#tass` i stället för grått; bara i scenen, riggen är orörd (se kommentaren vid `RA.rita`). Bara 10–42 s och 218–242 s renderade med `--snabb` (`abc-i-recept-3-10-42.mp4`, `-218-242.mp4`); hela filmen är inte omrenderad.
