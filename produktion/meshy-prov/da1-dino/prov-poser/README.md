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
| 4 | `sova` | lägger sig på sidan och sover: benen vikta mot magen, svansen runt framför tassarna, huvudet vilar lågt, lugn andning och en liten suck (12 s) | väntar |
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

## Riggens gränser (20/12)

Varje ben kläms till riggtestets säkra lägen (`GRANSER` i `lib.rs`, ur `../prov-rigg/README.md`) varje bildruta. `VINKLAR=1 cargo run --release` skriver ut det som rörelserna begär utanför gränserna (före klämningen), `VILD=1` renderar utan klämning för jämförelse. Ändrat efter riggtestet:

- `sitta`, `ramla`, `vinka`: riggtestets sitt-läge till 75 % (bakbenen −26°, haserna 43°, frambenen 19°). Vecken i låret är borta.
- `vinka`: överbenet högst 45° fram, tassen lyfts med underbenet och vinkar i knäet (inte längre högt över axeln, som gav en stump).
- `sova`, `kura` och sömnig-scenen ligger på sidan med benen vikta (20/12, Sanna: *"fix sleep pose, lie on side with legs tucked"*): rullen −1,0, frambenen bakåt (0,35/0,78) och bakbenen fram mot magen (−0,52/0,78), tassarna ihop, svansen runt framför tassarna, halsen och huvudet kröks ner så att ansiktet vilar lågt och vänds lite mot kameran. Allt inom riggens gränser. Värdena går att prova med `SIDA="rull,fram_övre,fram_nedre,bak_övre,has,halsx,halsy,halsz,huvx,huvy,huvz,svansx,svansy"`. Före och efter: `stills/sova-fore-efter.jpg`, `klipp/jamfor/{sova,kura}-fore-efter.mp4`. Tätare vikning (knän och hasar ca 85–110°) läser ännu bättre men veckar knäna i dino4; riggtestets knälagning `../prov-rigg/dino5-rigg.glb` (dino4 + `laga-knan.py`) tar den: `RIGG=dino5` viker benen tätt (knä 85°, has 100°, dino5:s gränser: knä till +90, has till +110, bakbenets övre till −55, frambenets övre till +35). Rundare och tätare än dino4 inom gränsen, men ett par tunna veckstreck i magkanten syns i närbild. Jämförelse: `stills/sova-dino5.jpg` (nu, dino4 tätt, dino5 tätt, med knänärbild) och `klipp/jamfor/sova-dino4-dino5.mp4`. dino4 är kvar som standard tills Sanna väljer.
- `ligga` (sfinx) går inte inom gränserna och är nu en låg huka.
- `stampa` och `tassa` lyfter lägre (knäna högst 45°).
- Halsen i `titta-bakom`, `luta-huvud`, `titta-fram` och blomscenen fördelad mellan `neck1` och `head`.

**Riggtestets två lagningar är inne (20/12, Sannas ja):** `../prov-rigg/dino4-rigg.glb` (magen följer inte ett ensamt ben) och konturdjupet 0,03 (skalet på ett spökskelett som skalas kring kameran varje bildruta, som det blå syskonet; `konturdjup()` i `lib.rs`). Sprickan i magkanten vid bröstet i `stampa`, `tassa`, `sova` och `kura` är borta. Jämförelse före (dino3, inget djup) och efter: `klipp/jamfor/*-fore-efter.mp4`. Bara en av lagningarna räcker inte: konturdjupet utan dino4 gör sprickan i `stampa` tydligare. `RIGG=dino3` och `DJUP=0` ger det gamla läget.

## Hur det fungerar

- **Markkontakt:** huden räknas på CPU:n (var 5:e punkt) varje bildruta och den lägsta punkten sätts på marken, så att kroppen aldrig går genom marken när den sitter, ligger eller rullar. Kontaktskuggor läggs där huden når marken.
- **Fötter som står kvar:** `fast` håller medelpunkten av de tårna kvar där de stod (sitta: framtårna, sträcka: baktårna).
- **Vridpunkt:** kroppen vrids kring framtårna (sitta), baktårna (sträcka, titta under) eller mitten.
- Ansiktet, konturen och texturen är kopierade ur Mat i trädet (`fframes/src/ansikte.rs`), inte ändrade.

## Kvar / kända brister

- `vanda`: de stående fötterna glider lite när kroppen vrids i varje steg.
- `tassa` smyger på stället (ingen förflyttning), annars glider fötterna.
- På sidan (`sova`, `kura`) syns det bortre ögat som ett litet streck vid nosen.

## Krediter

Inga Meshy-krediter än.
