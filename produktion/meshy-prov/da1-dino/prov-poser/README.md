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
| 17 | `vanda` | vänder sig om i sex steg, ett diagonalt benpar lyfts per steg (ingen snurr); fötterna står där de satts ned | väntar |
| 18 | `springa` | Mat i trädets spring (hundgången ×1,8 med liten studs) | väntar |
| 19 | `tassa` | smyger framåt (16 cm), kroppen sänkt, höga långsamma steg ett ben i taget | väntar |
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
- `sova`, `kura` och sömnig-scenen ligger på sidan med benen vikta (20/12, Sanna: *"fix sleep pose, lie on side with legs tucked"*): rullen −1,0, frambenen bakåt (0,35/0,78) och bakbenen fram mot magen (−0,52/0,78), tassarna ihop, svansen runt framför tassarna, halsen och huvudet kröks ner så att ansiktet vilar lågt och vänds lite mot kameran. Allt inom riggens gränser. Värdena går att prova med `SIDA="rull,fram_övre,fram_nedre,bak_övre,has,halsx,halsy,halsz,huvx,huvy,huvz,svansx,svansy"`. Före och efter: `stills/sova-fore-efter.jpg`, `klipp/jamfor/{sova,kura}-fore-efter.mp4`. Tätare vikning (knän och hasar ca 85–110°) läser ännu bättre men veckar knäna i dino4; riggtestets knälagning `../prov-rigg/dino5-rigg.glb` (dino4 + `laga-knan.py`) tar den: `RIGG=dino5` viker benen tätt (knä 85°, has 100°, dino5:s gränser: knä till +90, has till +110, bakbenets övre till −55, frambenets övre till +35). Rundare och tätare än dino4 inom gränsen, men ett par tunna veckstreck i magkanten syns i närbild. Jämförelse: `stills/sova-dino5.jpg` (nu, dino4 tätt, dino5 tätt, med knänärbild) och `klipp/jamfor/sova-dino4-dino5.mp4`.
- **dino5 är standard sedan 20/12** (som i 101 och Mat i trädet); `RIGG=dino4` eller `RIGG=dino3` för jämförelse. `grans()` ger dino5:s längre knän och hasor både i klämningen och i `VINKLAR`.
- **Sov-läget omgjort 20/12 (puts av hjälten):** frambenets klo stack ut genom flanken som en ljus oval (framknät vikt 85° bakåt), svansspetsen gick genom bakfoten, bortre ögat syntes som ett streck vid nosen och munnen stod nästan lodrätt. Nu: rullen −0,75 (inte −1,0), frambenen fram under bröstet (övre −0,2, knä 1,5), halsen 0,52/0,6/0,35 och huvudet 0,62/−1,1/0,43, så att huvudet vilar på axeln vänt mot kameran med båda ögonen och en U-mun; svansspetsen tål högst 20° i sidled. Täta bilder (6/s) genom att lägga sig och resa sig: inget går igenom. Kvar: ett tunt veckstreck på det vikta frambenets armbåge. Före/efter: `fore-efter/sova-sida.jpg`, `kura-somnig.jpg`, `sova-lagga-sig-6fps.jpg`, `sova-resa-sig-6fps.jpg`.
- **Sov-läget på flanken (20/12 kväll):** i läget ovan stod kroppen på det undre frambenets underarm och hasen, med höften 12 cm (`kura` 13 cm) över marken och huvudet uppe på axeln, och `sova` och `kura` såg likadana ut. Nu: rullen −1,2, de undre benen (vänster sida) vikta in mot magen (övre framben Z −10°, underarm −15°, övre bakben −20°, has −15°; SIDA-värde 14–19), så att höften ligger på marken och bröstet vilar 4 cm upp på det vikta frambenet; halsen i gränsen och huvudet nickat 0,4 och vridet −0,8, så att det ligger lågt framför tassarna. `kura` skiljer sig nu genom svansen, som lindas fram över magen framför benen (Y −43°, spetsen −19°, `KURA="huvx,huvy,svans_y,spets_y"`), medan `sova` har svansen bakom, sucken och den lugnare andningen. Avvägning: lägre huvud med plan mun går inte inom `GRANSER` (mindre nick lyfter huvudet, mer ställer munnen lodrätt), så munnen står snedare än i U-munnen ovan. `MARK=sekund POSE=…` skriver hur högt varje kroppsdel ligger. Före/efter: `fore-efter/sova-kura-pa-flanken.jpg`.
- **`vanda` och `tassa` med fötter som står kvar (20/12):** förut gled varje stående fot 10–25 cm när kroppen vreds i `vanda`, och `tassa` stod på stället. Nu sätts varje fot ned på ett ställe och står där tills den lyfts (`Stall::fot` och `fotter()`, som gångens fötter i Mat i trädet, men med benets övre led i X och Z så att foten kan stå kvar när kroppen vrids). I `vanda` sätts paret ned ett halvt steg före kroppen, så att de stående benen vrids högst ±18° mot kroppen; första och sista steget är halva. `tassa` sänker kroppen 4 cm och tar fyra steg på 16 cm. `GLID=1 POSE=vanda` mäter glidningen: från 99–250 mm per fot till 1–2 mm (`tassa` 0). Fotspåren uppifrån före och efter: `fore-efter/vanda-tassa-fotspar.png`; benen i närbild 6/s: `fore-efter/{vanda,tassa}-efter-ben-6fps.jpg`.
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

- **Fötter som står kvar i `vifta`, `titta-bakom`, `stampa`, `vinka` och `sitta` (20/12):** höftens vickning, ryggens vridning, lutningen i stampet och kroppen som sätter sig flyttade stående fötter 5–39 cm (`GLID=1`). Nu står de fötter som inte rör sig kvar där de står i vila (`sta_kvar`, som läggs i `Stall::fot`; benen räknas i `fotter`): alla fyra i `vifta` och `titta-bakom`, bakfötterna i `sitta` och `vinka` (framfötterna hålls redan av `fast`), de tre andra i `stampa`. Den stampande foten släpade förut längs marken (frambenet svängde fram och knät bakåt, så tån lyftes knappt); nu lyfts den rakt upp 12 cm (`STAMP=…`, högre ger samma bild, benet når gränsen) och sätts ned på samma ställe. Glidningen är 0–7 mm i alla fem; `VINKLAR=1` tom; täta bilder 6/s utan något som går igenom. Före/efter: `fore-efter/fotter-fem-poser.jpg`.
- **Fötter som står kvar i scenerna (20/12):** `Stall::fot` har en vikt (0: benen som posen satte dem, 1: foten står kvar, däremellan blandat ur scenens leder), så att en fot kan släppa och ta mark mjukt. `scen-blomman`: alla fyra står kvar och landar 12 cm bakom efter hoppet; framfötterna släpper när den sträcker nosen mot blomman. `scen-fjarilen`: fötterna står där gången börjar och slutar medan den tonas in och ut (vikten 1 − gångens inblandning). `scen-bladet`: bakfötterna står kvar utom när benen dras in i luften, framfötterna släpper när den sträcker sig upp. `scen-somnig`: de tre små stegen som i `vanda` (paret sätts ned där kroppen vrids), släpper när den lägger sig. Glidning per fot (mm, före → efter): blomman 101/101/18/17 → 39/38/10/11, fjärilen 70/86/34/59 → 2/5/28/38, bladet 138/139/16/16 → 6/4/20/21, sömnig 115/136/82/71 → 2/1/2/9 (`fore-efter/fotter-scener.png`). Det som är kvar sitter i hoppens sats och landning (ca 10 mm) och i fjärilens gång, som är hundgångens egen glidning (mät gångens fart med tårna, som i Mat i trädet). `VINKLAR=1` tom; täta bilder 6/s utan något som går igenom.
- `tassa` går på platta fötter, inte på tå (`fotter()` lägger foten platt).

## Felsökning

- `MARK=sekund POSE=…`: lägsta hudpunkten per led i cm (vilar kroppen på marken eller står den på benen?).
- `VINKLAR=1`: rörelser utanför riggens gränser. `GLID=1` (eller `GLID=fil.csv` för tårnas spår): hur långt stående tår glider.
- `NARA="x,y,z,fov"`: närbild från samma kameraplats, riktad mot punkten. `NOLL="ben,…"`: de benen i vila (vad sticker genom vad).

## Krediter

Inga Meshy-krediter än.
