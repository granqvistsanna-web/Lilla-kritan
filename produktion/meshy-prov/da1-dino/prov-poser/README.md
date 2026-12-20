# DA-1-hjälten: poser och rörelser (prov 20/12)

Hjälten (rosa dinon) i 3D med samma rigg, toon, kontur och 2D-ansikte som Mat i trädet, men med en meny av rörelser för berättelser. Allt i `fframes/src/lib.rs`. Varje rörelse är en bit i `RORELSER` (namn, längd, stillbildens tid) och en gren i `pose()`.

```bash
cd produktion/meshy-prov/da1-dino/prov-poser/fframes
bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- frame 2.6s          # alla i följd
POSE=sitta bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render   # bara en rörelse
KAMERA=profil POSE=sova …                                                              # profil i stället för trekvart
```

## Rörelserna

| # | `POSE=` | Vad | Status |
|---|---|---|---|
| 1 | `sta` | står, glad | referens |
| 2 | `sitta` | sätter sig (lutar bakåt kring framtårna, framfötterna står kvar) och reser sig | väntar |
| 3 | `ligga` | lägger sig som en sfinx (fram först, sedan bak) och reser sig | väntar |
| 4 | `sova` | lägger sig, rullar över på sidan med magen mot kameran, blundar; nedre benen sträckta längs marken | väntar |
| 5 | `kura` | lägger sig, kurar ihop sig med halsen och svansen runt kroppen, blundar | väntar |
| 6 | `stracka` | reser sig lite på bakbenen och sträcker halsen högt | väntar |
| 7 | `titta-under` | böjer frambenen och tittar ner under något | väntar |
| 8 | `titta-bakom` | vrider huvudet bakåt över axeln | väntar |
| 9 | `nosa` | nosar i marken (små nickar) | väntar |
| 10 | `gladhopp` | ett lugnt hopp, 14 cm, som hoppet i Mat i trädet | väntar |
| 11 | `skaka-nej` | skakar långsamt på huvudet, lite ledsen | väntar |
| 12 | `luta-huvud` | lutar huvudet nyfiket | väntar |
| 13 | `vifta` | viftar glad på svansen | väntar |
| 14 | `titta-fram` | bakom en buske: huvudet upp och fram mot kameran (tittut) | väntar |
| 15 | `vinka` | sitter och vinkar med bortre framtassen, högt | väntar |
| 16 | `stampa` | stampar två gånger med närmre framfoten | väntar |
| 17 | `vanda` | vänder sig om i fem steg, ett diagonalt benpar lyfts per steg (ingen snurr) | väntar |
| 18 | `springa` | Mat i trädets spring (hundgången ×1,8 med liten studs) | väntar |
| 19 | `tassa` | smyger på tå på stället, höga långsamma steg ett ben i taget | väntar |
| 20 | `ramla` | plumsar ner på rumpan, blir förvånad, skrattar, reser sig | väntar |

Kontaktarket: `stills/kontaktark.jpg` (inte i git).

Förväntan och efterdrag i de enskilda: `sitta` tittar bakom sig innan den sätter sig, `gladhopp` dippar huvudet i satsen och huvudet och svansen klingar av efter landningen.

## Spelade scener (personlighet: nyfiken, lättdistraherad, liten men modig)

| `POSE=` | längd | Vad händer | Status |
|---|---|---|---|
| `scen-blomman` | 11 s | ser en blomma (håller), lutar huvudet nyfiket, nosar (svansen viftar), en fjäril flyger upp: fryser, litet hopp bakåt med stora ögon, landar och sätter sig, följer fjärilen med blicken, fnissar, tvekar (halvt fram och tillbaka), hoppfull paus, sträcker halsen försiktigt och nosar igen, glad | väntar |
| `scen-fjarilen` | 10,5 s | går med nosen i luften efter fjärilen (så gick den vilse), stannar (huvud och svans klingar av), fjärilen flyger bort, tittar mot kameran, tillbaka, mot kameran igen med stora ögon (dubbeltitt), tittar åt båda hållen, ledsen | väntar |
| `scen-bladet` | 12 s | ett blad för högt upp: sträcker sig, når inte (anstränger sig, darrar lite), ledsen, tittar mot kameran, andas djupt, nickar bestämt, sats, hoppar och tar bladet mitt i hoppet, landar, stolt med huvudet högt, tuggar | väntar |
| `scen-somnig` | 13 s | andas in, gäspar, tunga ögon, vänder sig i tre små steg, lägger sig, kurar ihop sig, blundar, en stor suck, sover med långsam andning, svansspetsen rycker en gång | väntar |

Klippen: `klipp/scen-*.mp4` (`--draft`, inte i git). Rekvisitan (blomman, fjärilen, kvisten, bladet i munnen) ritas i 2D ur 3D-punkter (`rita_saker`); blommans och bladets plats mäts ur dinons mun i `new()`, så att nosen når fram.

Lugnt, inte studsigt: hoppen är 6 och 12 cm, scenerna blir längre genom pauser och reaktioner, inte långsammare rörelser.

## Hur det fungerar

- **Markkontakt:** huden räknas på CPU:n (var 5:e punkt) varje bildruta och den lägsta punkten sätts på marken, så att kroppen aldrig går genom marken när den sitter, ligger eller rullar. Kontaktskuggor läggs där huden når marken.
- **Fötter som står kvar:** `fast` håller medelpunkten av de tårna kvar där de stod (sitta: framtårna, sträcka: baktårna).
- **Vridpunkt:** kroppen vrids kring framtårna (sitta), baktårna (sträcka, titta under) eller mitten.
- Ansiktet, konturen och texturen är kopierade ur Mat i trädet (`fframes/src/ansikte.rs`), inte ändrade.

## Kvar / kända brister

- `vanda`: de stående fötterna glider lite när kroppen vrids i varje steg.
- `tassa` smyger på stället (ingen förflyttning), annars glider fötterna.
- I `sova` syns det bortre ögat som ett litet streck vid nosen.

## Krediter

Inga Meshy-krediter än.
