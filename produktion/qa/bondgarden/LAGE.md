# Läge: QA av bondgårdsfilmerna, 2026-12-26 kl. 11:50

Sanna bad om en QA av alla bondgårdsfilmer (fel, förbättringar, finputs), en session per film. Planen: `../bondgarden-plan-2026-12-26.md`.
Omgång 1 (075, 076, 077, 080) är granskad och rättad i koden: 35 fel och 14 finputsar hittade. **076 är färdig och väntar på Sanna, de andra tre är inte färdiga.** Omgång 2–4 är granskade och rättade i koden 26/12 (Sanna: "Rätta i koden"): 25 fel och 49 finputsar rättade. Inget är renderat eller sett i bild, se *Omgång 2–4* sist.
Rapport per film: `075.md`, `076.md`, `077.md`, `080.md` här, med bilder i mapparna bredvid.

**Renderpaus.** `/tmp/lk-render-paus` stoppar kön. Rendera inget och ta inte bort filen innan Sanna säger till.

## Per film

| Film | Går ut | Rättat i koden | Kvar att rendera | Bitar och skript |
|---|---|---|---|---|
| 076 | 29 dec 12:00 | Alla 12 fel, 3 finputsar | **Klar 12:59, väntar på Sanna**: `film/avsnitt-076-qa.mp4`, kort `076-ny`. Inte utbytt på YouTube | `bitar/076/` |
| 077 | 30 dec 12:00 | Ja, se `077.md` | Hela filmen, i Rust | `avsnitt/077-…/fframes/LAGE.md` |
| 075 | 31 dec 12:00 | 8 fel, 1 finputs (2 lämnade med flit) | 8 bitar (ca 80 s), 2 förslagsklipp, 3D-kontrollen | `avsnitt/075-…/film/qa-bitar/` |
| 080 | 1 jan 12:00 | Se `080.md` | rad1 (26,6 s) | `bitar/080/` |
| 090 | 10 jan 12:00 | Inget. Bara riggen är provad, ingen QA gjord | **Svenska klar 26/12 kl. 16.59, väntar på Sanna**: `film/avsnitt-090-qa.mp4`, kort `090-ny`. **En klar 27/12, kort `090-en-ny` (granska). De och pl klara, extrakontroll godkänd 27/12.** Shortsen inte omgjorda | `avsnitt/090-…/scener/boken-nyrigg-prov/ANTECKNINGAR.md` |

- De klara bitarna har rätt antal bildrutor (räknade). Filmbitar är utanför git och finns bara på den här datorn.
- Ändra inte `boken.js` i 075, 076 eller 080 innan bitarna är klara, annars passar gamla och nya bitar inte ihop.
- Sessionerna för 076 och 080 har ombetts av managern att spara i `avsnitt/NNN-…/film/qa-bitar/`. Finns den mappen, och rapporten beskriver den, gäller den före `bitar/` här.
- Gamla filmer är bt470bg och nya bitar bt709. Alla `foga`-skript räknar om färgen, annars syns skarvarna. De skriver `film/avsnitt-NNN-qa.mp4` och aldrig över `avsnitt-NNN.mp4`.

## Kommandon, från repots rot

### 076 (först)

| Bit | Sekunder | Tid i filmen |
|---|---|---|
| C1 | 112,4–120 | 1:52,4–2:00 |
| C5 | 144–151 | 2:24–2:31 |
| E0 | 179,6–184 | 2:59,6–3:04 |

När det här skrevs körde sessionens eget jobb (11351) fortfarande C1 och C5. Blev de klara ligger de i
`/private/tmp/claude-501/s/620313914006/scratchpad/r/` (försvinner vid omstart): kopiera `.mp4` och `.klar` till `bitar/076/r/`.
Skriptet hoppar över bitar som har `.klar`:

```bash
bash verktyg/rendera-plats.sh bash produktion/qa/bondgarden/bitar/076/slut.sh
```

Sedan, fogar ihop och lägger på ljudet (stoppar om en bit saknas, inte provkört hela vägen):

```bash
bash verktyg/rendera-plats.sh bash produktion/qa/bondgarden/bitar/076/foga.sh
```

`klipp.py` bygger före/efter-klippen av förslagen (behöver f5b).

### 080 (klar 26/12, kortet 080-ny väntar på Sanna)

53,56667–80,13333 s (0:53,6–1:20,1). Kraschade en gång:

```bash
bash verktyg/rendera-plats.sh bash produktion/qa/bondgarden/bitar/080/rad1.sh
```

```bash
bash produktion/qa/bondgarden/bitar/080/rakna.sh
```

```bash
bash verktyg/rendera-plats.sh python3 produktion/qa/bondgarden/bitar/080/foga.py
```

`rakna.sh` ska säga OK på alla elva. Förslagsklippet är klart: `bitar/080/bit/kast.mp4`.

### 075 (klar 26/12, kortet 075-ny väntar på Sanna)

Bildrutor som saknas: 4350–4820, 6706–6975, 7011–7107, 8305–8356, 9359–9400, 9930–11460. Alla steg står i `075.md` under "Ta vid här".

```bash
bash verktyg/rendera-plats.sh bash avsnitt/075-leoparden-matar-djuren-i-boken/film/qa-bitar/resten.sh 1
```

```bash
bash verktyg/rendera-plats.sh bash avsnitt/075-leoparden-matar-djuren-i-boken/film/qa-bitar/resten.sh 2
```

### 077 (rättad igen 27/12 och bytt på YouTube)

27/12: mjölken på hinken och "Sch, sch … mjölk!" borta efter Sannas kommentar. Ny film: `film/avsnitt-077-qa2.mp4`, schemalagd på YouTube 30/12 kl. 12. Se `077.md`, sist.

Görs nu om i Rust av sessionen "Farm videos fframes Rust render performance" (Sanna: "in another session im rebuilding in rust"). QA-rättningarna ingår.
Enligt dess LAGE.md har Sanna valt båda förslagen ("Add both"). Rendera inte three.js-versionen.

### 090

Sanna 26/12: 090 behåller den gamla riggen. Kommandot i ANTECKNINGAR.md provar bara den delade riggen, inte filmen.

## Efter varje film

1. `skarv.py` i filmens mapp, och täta bilder (6/s) runt skarvar och ändrade rörelser.
2. `bash verktyg/qa-film.sh` och `python3 verktyg/qa-blixt.py` på `-qa.mp4`. Längden ska vara som förut.
3. Nytt kort `NNN-qa` under Att granska (`verktyg/feedback.py`). Rör inte kortet `NNN`, det bär schemat.
4. "Ändrat i filmen" i rapporten: ändrade sekunder, och om tider eller ljud flyttats. Skicka det till shortssessionen (local_fe968fd4-a68f-49f5-8001-770a341c8443).

Ladda inte upp och ändra inget schema utan Sannas ja. YouTube kan inte byta fil i en uppladdad video: en rättad film blir en ny uppladdning med ny länk.

## Frågor till Sanna

1. När får renderingen släppas? 076 är mest bråttom. Hinns den inte: flytta datumet eller släppa den gamla filmen?
2. Ska de rättade filmerna laddas upp i stället för de schemalagda?
3. Vilka förslag ska med? De ligger avstängda i koden:
   - 076: bredare bild när stallet ritas (0:08), katten och ungarna närmare (4:41), rakt klipp (2:30), djuren närmare (4:48–5:11). Hästen kommer in (4:34) är ett förslag i rapporten men inte byggt
   - 075: hönans näbb når kornen (4:26–4:29), äpplet landar bredvid grisen (2:44,8)
   - 080: leoparden kastar morötterna till kärran (3:36–3:40)
4. Ska 075, 076 och 080 också spelas upp i Rust, om 077 går bra?

## Kvar sedan

- **Delade fel, inte rättade:** `vinkHejda` med "jatteglad" 0,7 ger halva ögon (rättat i 076 och 077, troligen kvar i fler böcker). `popupbok/uppslag.js`: orange pärmkant i glipan, sol och moln sena efter sidvändning, ladan kan fällas genom figuren. `KR.teckning`: det ritade ligger kvar under toningen. Vita bitar vid leopardens byxfåll när hon sitter.
- **Engelska, tyska och polska** delar scenkoden och har troligen samma fel. Inte omrenderade, görs bara på Sannas ja.
- **Omgång 2–4:** granskade, se nedan. 122 ska få checklistan i sin egen session (inte skickad).
- Inget av det här är incheckat av QA-sessionen. Managern gör en samlad commit.

## Tillägg av managern 26/12 kl. 12.00
076: C5, E0 och alla förslagsklipp (f1b, f2b, f5b) blev klara och ligger i `bitar/076/`, rutorna räknade. C1 blev klar 12.00. Alla 15 bitar finns, bara hopfogningen är kvar (`bitar/076/klart.sh` och `foga.sh`).

## Omgång 2–4 (granskade och rättade i koden 26/12, inget renderat)

Fynden: 31 fel, 64 finputsar och 25 förbättringar (ett fel i mixen visade sig inte vara något fel). Sanna sa ja till att rätta fel och finputsar. Förbättringarna är orörda. Rättningarna är räknade ur scenernas egen kod och kamera och lästa en gång till, men **ingen har sett dem i bild**. Varje rapport har ett avsnitt sist, *Rättat i koden 26/12*, med `fil:rad`, vad som lämnats, vad som ska renderas och vad man ska titta särskilt på. Repliker, längder och ljudens tider är oförändrade i alla sju.

| Film | Går ut | Rättat (fel / finputs) | Kvar | Rendera om | Titta först på |
|---|---|---|---|---|---|
| [116](116.md) | 5 jan i mixen, 24 jan själv | 1 / 5 | Hundens hand, svarta flisor | 0:44,6–0:49,8 till mixen, hela scenen till 24 jan | 0:45–0:49, tittut 2:18 |
| [Mix](mix-9.md) | **Offentlig sedan 27/12 kl. 09:55** (var 5 jan), utkast 13 (utan Gissa blomman, jublet efter pusslen helt): https://youtu.be/PHH1R1E2pCQ. Utkast 12 och den gamla är privata | 2 / 3, utkast 12 | Fler inslag per mellanrum (förbättring) | Klar | Skarvarna 0:08, 39:41 och 40:14 |
| [090](090.md) | 10 jan 12:00 | 9 / 9 | Höet 2:23, åsnan 2:28 | Hela, sv, en, de, pl och shorten 090-1 | 3:02,7, hon fälls med traktorn |
| [093](093.md) | 16 jan 12:00 | 5 / 10, och vägens blink troligen | Höet framför hönan | Hela, sv, en, de och pl. Godnattmixen byggs om | Vägen 1:19, 2:02, 2:26. Ladan 2:29 |
| [121](121.md) | 20 jan 12:00 (gamla utseendet är schemalagt) | 1 / 7 | Sannas ja (kort 121-ny, Att granska). Ljudet är inte avlyssnat | **Klar 26/12 kväll**, `avsnitt-121.mp4` med ljud och kort, kontrollerad i bild | Cirkeln 1:50,6–1:52,5 |
| [108](108.md) | 30 jan 12:00 (gamla filmen är schemalagd) | 3 / 6 (två delvis) | Sannas ja (kort 108-ny, Att granska). Ångan 3:34, djuren bakom fönstren. Ljudet är inte avlyssnat | **Omgång 2 klar 27/12 08.50** (Sannas sex punkter), `avsnitt-108-qa.mp4`, bara "Moroten" ändrad i ljudet, kontrollerad i bild | Ladans dörr 3:22 |
| [098](098.md) | 1 feb (förslag) | 4 / 9 | Repet i tassen 0:53, miniatyren | Hela, sv och en | En enda ruta ur molnet (0:57): gult rep |

**Ordning när rendering släpps, efter omgång 1:** 116 (5 s), mixen, 090, 093, 121, 108, 098.

### Före rendering
- **098:** prova en enda ruta i molnet först. Repet saknade normaler, vilket blev svart i molnet men inte på datorn.
- **108:** kör `gard/bygg.sh`. Programmet i `gard/ut/` är äldre än rättningarna, och utan det kommer inget med.
- **116 till mixen:** lägg den nya biten i `film/116-scen.mp4` innan mixen byggs. Mixens skript kontrollerar inte det.
- **Molnet** kräver att ändringarna är incheckade och pushade. Inget är det än.

### Efter rendering
- `qa-film.sh` och `qa-blixt.py` på varje film, och `--kontroll` på 090, 093 och 098.
- Täta bilder på ställena under *Titta särskilt på* i rapporterna.

### Gäller flera filmer
- **Gammalt prenumerera-kort** i svenska 075, 076, 077, 080, 090 och 093 (sett i alla sex). `satt-ihop.sh` i 090 och 093 hämtar det nya av sig själv. `foga`-skripten i omgång 1 utgår från de gamla filmerna, så där följer det gamla med om det inte byts.
- **Halva ögon i slutvinkningen** är rättat i 090 (076 och 077 var redan rättade).
- **Fordon-mixen och Leka-mixen** läser `fordon.mp4` med en fast sluttid. Mät om den om 121 ersätter filmen.
- **Delad kod som inte är rörd:** `delar.rs:185` och `:263` (skum och bubblor), byxfållen på den delade leoparden, kullen som speglas i Kritans resa.

### Inte kontrollerat
- Ljudet är mätt, inte avlyssnat.
- Språkversionerna är räknade med sina tider i 090 och 093. 098:s engelska är bara läst.

### Frågor till Sanna
1. ~~Mixen 5 januari: ersätta den schemalagda?~~ **Ja, med utkast 12 (Sanna 26/12: "Ersätt den").** Stegen och texten står i `produktion/youtube/mix/mix-9/youtube.md`.
2. Ska 121 ersätta det schemalagda tittutet 20 januari?
3. Vilka av förbättringarna ska med? De står i varje rapport.

## Svag innerkant på djuren, 2026-12-27

**SLOPAD 27/12 på Sannas ord** (*"skip this change keep as is"*, valde "Behåll gamla kanten", via managersessionen). Dockorna behåller den vanliga vita kanten. Alla renderingar med svag kant är stoppade (18 i molnet, 077 på datorn), inga kort är upplagda och ingen film är klar. Grenen ligger kvar men slås inte ihop. Texten nedan är historik.

Sanna: *"in all farm videos lets polsh animals so not too strong inner white rim on limbs"*. De elva delade dockorna i `assets/rekvisita/*-fyra/cut/` är mjukade med `verktyg/mjuk_innerkant.py` (halv styrka, halv bredd), och 108:s kopior i `produktion/kritans-resa/nalle-flow/gard/media/` är bytta. Före och efter: `innerkant/`.

- **Godkänt av Sanna 27/12** ("Yes, good"), och hela filmerna renderas om natten 27–28/12 ("Yes, render all", "render farm vids during night"): `bash produktion/qa/bondgarden/bitar/natt-innerkant.sh`, på grenen `claude/farm-videos-animal-polish-360386`. Resultat: `film/avsnitt-NNN-kant.mp4`. Inget laddas upp utan hennes ja.
- **108** renderas av sin egen session, som har nyare rättningar än grenen. Den ska ta med de mjukade delarna i `gard/media/`.
- **Före renderingen:** Filmerna visar den gamla kanten tills de renderas om: 075, 076, 080, 090, 093, 098 (läser delarna vid rendering), 077 (ny export av lagren, sedan filmen), 108 (`gard/bygg.sh`, sedan plattorna), och mix 9 efter det.
- **Fixbitar passar inte ihop med gammal film.** En bit som renderas med de nya delarna har svag innerkant och resten av filmen stark. Rendera hela filmen, inte bitar, när de nya delarna är med.
- 116 (andra figurer, armarna har redan svag kant) och 122 (scenen tar redan bort innerkanten) är orörda.

**Rättad 27/12 kl. 08.30.** Första versionen hade tre fel i närbild (taggigt hack där den vita kanten tog slut, prickad rad vid kritlinjen, grått band på kons svarta fläckar), och hundens öron hade kvar hel vit kant mot huvudet. Nu smalnar kanten mjukt av till en tunn, tät linje i djurets ljusa ton. Alla elva djur, 108:s kopior och lammet i bussfönstret är omgjorda. Jämförelse: `innerkant/rattad-ko-gris-hund-hast.jpg`. Molnkörningar från commit 6686bdf01 och cf9633e9b har den gamla kanten.
