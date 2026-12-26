# Läge: QA av bondgårdsfilmerna, 2026-12-26 kl. 11:50

Sanna bad om en QA av alla bondgårdsfilmer (fel, förbättringar, finputs), en session per film. Planen: `../bondgarden-plan-2026-12-26.md`.
Omgång 1 (075, 076, 077, 080) är granskad och rättad i koden: 35 fel och 14 finputsar hittade. **Ingen rättad film är färdig.** Omgång 2–4 är inte påbörjade.
Rapport per film: `075.md`, `076.md`, `077.md`, `080.md` här, med bilder i mapparna bredvid.

**Renderpaus.** `/tmp/lk-render-paus` stoppar kön. Rendera inget och ta inte bort filen innan Sanna säger till.

## Per film

| Film | Går ut | Rättat i koden | Kvar att rendera | Bitar och skript |
|---|---|---|---|---|
| 076 | 29 dec 12:00 | Alla 12 fel, 3 finputsar | Alla bitar klara (12.01). Bara hopfogning, ljud och QA | `bitar/076/` |
| 077 | 30 dec 12:00 | Ja, se `077.md` | Hela filmen, i Rust | `avsnitt/077-…/fframes/LAGE.md` |
| 075 | 31 dec 12:00 | 8 fel, 1 finputs (2 lämnade med flit) | 8 bitar (ca 80 s), 2 förslagsklipp, 3D-kontrollen | `avsnitt/075-…/film/qa-bitar/` |
| 080 | 1 jan 12:00 | Se `080.md` | rad1 (26,6 s) | `bitar/080/` |
| 090 | 10 jan 12:00 | Inget. Bara riggen är provad, ingen QA gjord | 22 stillbilder | `avsnitt/090-…/scener/boken-nyrigg-prov/ANTECKNINGAR.md` |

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

### 080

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

### 075

Bildrutor som saknas: 4350–4820, 6706–6975, 7011–7107, 8305–8356, 9359–9400, 9930–11460. Alla steg står i `075.md` under "Ta vid här".

```bash
bash verktyg/rendera-plats.sh bash avsnitt/075-leoparden-matar-djuren-i-boken/film/qa-bitar/resten.sh 1
```

```bash
bash verktyg/rendera-plats.sh bash avsnitt/075-leoparden-matar-djuren-i-boken/film/qa-bitar/resten.sh 2
```

### 077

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
- **Omgång 2–4:** Mix utkast 11, 090, 093, tittut-fordon/121, 116, 108, 098. 122 ska få checklistan i sin egen session (inte skickad).
- Inget av det här är incheckat av QA-sessionen. Managern gör en samlad commit.

## Tillägg av managern 26/12 kl. 12.00
076: C5, E0 och alla förslagsklipp (f1b, f2b, f5b) blev klara och ligger i `bitar/076/`, rutorna räknade. C1 blev klar 12.00. Alla 15 bitar finns, bara hopfogningen är kvar (`bitar/076/klart.sh` och `foga.sh`).
