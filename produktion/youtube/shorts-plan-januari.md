# Shorts-plan januari 2027 (förslag 2026-12-17)

**Förslag, inte beslutat.** Ingenting laddas upp förrän Sanna säger ja.

## Läget i dag

- De svenska shortsen är schemalagda till **30 dec** (Gissa årstider, julkalenderns shorts, 064/066/073, ABC L och N). Efter det är kalendern tom.
- **12 svenska Gissa teckningen är klara men inte uppladdade:** apelsin, banan, ärtskida, potatis, melon, pumpa, rödbeta, aubergine, lok, pizza, spagetti, hamburgare. De kostar inget mer arbete.
- **Avsnitten 075–089 har inga shorts.** Alla har en färdig film. Bara 078 och 080 har `.sv.srt`; 075–077 behöver en ur `rader` först (som 072/073 fick).
- **092–100 är de nya formaten ur USA-researchen** (färgöverraskning, dansande frukt, motsatser, kedjereaktion, dinoägget). De ligger på granskning eller pågår, så deras shorts görs när de är godkända.

## Tre spår

### A. Gissa teckningen: det som redan är klart (12)

Ladda upp och schemalägg. Inget nytt. Varannan dag, så att de blandas med avsnittsklippen.

### B. Klipp ur bilderböckerna 075–080 (11)

Samma recept som 064–073: `python3 avsnitt/gor-shorts-ur-srt.py NNN`, 20–40 s, börjar på en fråga och slutar mellan Malins repliker. Varje short går ut **efter** att avsnittet blivit publikt, så att länken fungerar.

| Avsnitt (publik) | Short | Rader | Krok |
|---|---|---|---|
| 075 (31 dec) | Vad blir det nu? En röd ladugård! 🏠 | 03–07 | Kritan ritar, gisspaus, svaret |
| 075 | Vem säger mu? 🐄 | 09–11 | Ljudet först, barnet gissar |
| 075 | Vem säger nöff? 🐷 | 19–21 | Samma krok, ett annat djur |
| 076 (29 dec) | En, två, tre kattungar! 🐱 | 10–15 | Räkning som har hänt i bild |
| 076 | Vad ska hunden leka med? 🐶 | 17–(svaret) | Problem, kritan ritar |
| 077 (30 dec) | Skålen är tom! 🥛 | 04–11 | Problem, kritan ritar hinken |
| 077 | Kon vill äta först 🐄 | 14–17 (+ när hon äter) | Ett litet skämt |
| 078 (3 jan) | Dropp, dropp. Vad är det? ☔ | 06–11 | Ljudet först, gisspaus, paraplyet |
| 078 | Ett löv som går! 🍂 | 15–19 | Tittut under lövet |
| 080 (1 jan) | Vattna, vattna! 🥕 | 05–10 | Barnet säger med |
| 080 | En blå fågel … och en röd! 🐦 | 12–16a | Färger, "Bort, bort!" |

### C. Refrängen ur musikvideorna 081–089 (7)

En refräng per sång, 30–45 s, börjar på en hel fras och slutar så att den går runt (`format/kritans-musik.md`). Sången klipps aldrig inuti en fras.

| Sång (publik) | Short | Fil |
|---|---|---|
| 081 Lilla morot (18 dec) | refrängen 🥕 | `081-…/shorts/01-refrangen-staende.mp4` |
| 082 Traktorn kör (19 dec) | refrängen 🚜 | `082-…/shorts/01-refrangen-staende.mp4` |
| 083 Tåget går (20 dec) | refrängen 🚂 | `083-…/shorts/01-refrangen-staende.mp4` |
| 084 Ett, två, tre (23 dec) | räkningen 🔢 | `084-…/shorts/01-rakningen-staende.mp4` |
| 085 Fyrkant, trekant, cirkel (31 dec) | formerna 🔺 | `085-…/shorts/01-formerna-staende.mp4` |
| 087 Flygplanet (4 jan) | refrängen ✈️ | `087-…/shorts/01-refrangen-staende.mp4` |
| 089 Båten guppar (6 jan) | refrängen ⛵ | `089-…/shorts/01-refrangen-staende.mp4` |

**Stående bild (beslut, Sanna 2026-12-18):** C renderas om stående (1080×1920) med närmare kamera, inte suddig ruta. Scenen renderas med `--fraga short` och utsnittet rättas bara i `?short` (`kamera(…, { kort })` i uppslag.js, egna fixar i 085, 087, 089). Ljudet tas oförändrat ur suddiga `01-<namn>.mp4`, som ligger kvar men inte används. På feedbacksidan heter de `JP-short-0NN-1-staende`. B (075–080) är kvar med suddig ruta.

## Omgång 2: de nya formaten (när avsnitten är godkända)

Det här är serierna som kan bära mest, för att de är byggda på det som går bra i USA-datan. Varje avsnitt delas i korta, fristående bitar.

| Avsnitt | Serie | En short = |
|---|---|---|
| 092 Kritan överraskar med färger | **Vilken färg blir det?** | en sak: konturen, gisspaus, kritan fyller i ("En röd tomat!") |
| 094 Frukten dansar | Dansande frukt | en refräng |
| 095 Fruktsallad | Räkna frukt | en räkning (1–5, sedan 6–10) |
| 096, 097 Motsatser i boken | **Stor eller liten?** | ett motsatspar |
| 099 Dinon och ägget | Vad finns i ägget? | ägget som kläcks |
| 100 Kulan rullar i boken | Kulan rullar | en kedja, slutar där den började (loop) |
| 098 Traktorn drar loss vagnen | Traktorn hjälper | problemet och lösningen |
| 093 God natt, bondgården | God natt | ett djur som sägs god natt till (kvällsshort 19:00) |

092 och 100 är de jag skulle börja med: färgöverraskningen är nischens största format och kulan som rullar är en naturlig loop.

## Schema, förslag

En svensk short om dagen kl. 17:00 från **31 dec**, flyttas till 19:00 de dagar en sång eller mix går 17:00. Spåren blandas, så att ingen vecka bara är Gissa:

- **Vecka 1 (31 dec–6 jan):** 075 ladugården · Gissa apelsin · 080 Vattna · 081 refräng · 076 kattungar · Gissa pumpa · 078 Dropp, dropp
- **Vecka 2 (7–13 jan):** 077 skålen · Gissa lok · 082 refräng · 075 mu · Gissa pizza · 078 lövet · 083 refräng
- **Vecka 3 (14–20 jan):** 080 fåglarna · Gissa banan · 076 hunden · 084 räkningen · Gissa rödbeta · 077 kon · 085 formerna
- **Vecka 4 (21–27 jan):** 075 nöff · Gissa spagetti · 087 refräng · Gissa melon · 089 refräng · Gissa hamburgare · Gissa aubergine
- **Från vecka 5:** potatis, ärtskida och omgång 2 (092, 100 först) allteftersom avsnitten godkänns.

Totalt 30 shorts, varav 18 nya klipp och 12 färdiga.

## Engelska och tyska

Samma klipp ur B och C görs på engelska när avsnittet är live på Tiny Crayon TV (077-en 7 jan, 075-en 7 jan, 076-en 8 jan, 081-en och 082-en 9 jan). Tyska Rate mal! har 27 klara som väntar på sitt eget schema i `kanal-de/plan.md`.

## Text och regler

Som i `shorts-plan.md`: ingen text i bild, SRT bredvid, figurerna ovanför nedersta femtedelen, "Gjort för barn: Ja", titel `<Short> <emoji> | <avsnittets titel> | lilla kritan`. Byt till sökordstitlar om testet 20–27/12 visar att de vinner.

## Öppet

1. Vilken av serierna har gått bäst hittills? Gissa (52 live sedan nov) eller avsnittsklippen? Titta i Studio före vecka 2 och flytta upp den som vinner.
2. ~~Stående omrendering för musikvideorna, eller suddig ruta för allt?~~ Stående för C (18 dec).
3. En om dagen, eller färre?
