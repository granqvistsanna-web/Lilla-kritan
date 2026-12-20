# 101 Var är mamma? – utkast 4 i 3D (fframes)

Påbörjad 2026-12-20 (Sanna: *"recreate 101 with 3d characters"*, *"we need 3d tree and 3d stone, and more clean bg and less grass fg"*).
Utgår från familjens videoprov (`produktion/meshy-prov/da1-syskon-bla/fframes`, kopierad 20/12 kl. 08: 3D-konturen med konturdjup).
Fixar som görs där senare måste föras över hit för hand.

- **Figurerna:** hjälten, mamman, det gula och det blå syskonet och triceratopsen ur sina godkända riggar (stegosaurusen och den gröna långhalsen är inte med i 101).
- **Det blå syskonet är blått** (Sanna 20/12: *"make it blue instead as green blends too much with bg"*): texturen omfärgad från turkos 178° till blått 210° i `farg/syskon-bla.jpg` (`python3 farg/farga.py <modellens textur> farg/syskon-bla.jpg 178 32 1.7 0.08`), kontur `#2A4874`, mun `#1F2840`, ögonskugga `#5883AE`. Bara i den här crate:n; riggen i `produktion/meshy-prov/da1-syskon-bla/` är orörd. Provbild `stills/bla/40s.png`.
- **Trädet:** rund lövkrona av klungor (mörkast nederst) på en stam, Sculta `produktion/sculta/da1-trad/` (`python3 bygg.py`, sedan `npx -y sculta-3d eval --strict --scene --out trad.glb trad.sculta`). 6,5 m högt, kronan från ca 3,6 m, så att mamman (2,57) når den.
- **Stenarna:** liten (0,36 m hög) och stor (0,74 m, 2,2 m bred), lila-grå som i Mat i trädet, `produktion/sculta/da1-sten/`.
- **2D-utseende på sakerna** (Sanna 20/12: *"more 2d look for tree"*, *"texture?"*): färgen olyst × kritkornet (`modeller/kritkorn.png`, sömlöst, `produktion/sculta/da1-krita/korn.py`, ljust 0,86–1, fina kritdrag och papperstand som i dinornas målade textur), ljuset ur en egen sakmask (sol uppe till vänster bakom) genom samma `#toon` som figurerna, så att det blir platta ljusband. Tjockare konturskal (3 cm) i sakens ton, mjuk skuggpöl, svarta i ID-bilden så att de skymmer ansikten bakom sig. Modellerna har UV (`unwrap()`).
- **Bakgrunden:** `media/ang.jpg` = Flow-förslag 1 (Nano Banana 2.1, 0 krediter, gamla ängen och den enkla ängen som referens): öppen äng utan gräs i förgrunden, Vattenfallsberget med bäcken kvar. Förslagen: `bakgrund-forslag-1..3.jpg`.
- Provbild: `varlden-prov.jpg` (familjens provkoreografi, inte 101:s scener än).

```bash
cargo build --release
../../../target-rust/release/var-ar-mamma101 frame 16s -o stills
```

Nästa steg: manus 2 (46 rader, `../manus-2.md`, tiderna i `../storyboard/rader-2.mjs`, rösten i `assets/ljud/roster/var-ar-mamma-2/`) scen för scen, med kameran som rör sig.
Öppen fråga: handlingen behöver högt gräs (rad 15–16, 23, 32–33: dinon ser inte över gräset, stenen så att den ser). Förslag: ett band med höga ormbunkar i 3D *bakom* dinon, inget i förgrunden.

## Granskningen 20/12 (punkt 1–9)

Före/efter-bilder i `stills/` (git-ignorerad, numrerad efter punkten). `bash bygg-utkast4.sh --draft` bygger filmen i halv upplösning, utan `--draft` i full.

1. **Ansiktet på bakhuvudet** (118 s): hela ansiktet tonas bort efter nosens riktning mot kameran (`Ansikte::fram` i `delat.rs`, −0,75…−0,55). `SKANNA=1 FRAN=… TILL=…` listar varje figurs riktning 6 gånger/s, och hur djupt någon går in i en sten.
2. **Ängens kanter och strimmor**: kameran håller sig i den skarpa målningen (`MARK_SLUT`, marginalen i `kamera()`), marken under målningen är omgjord ur `gras-1-bred-original.jpg` med `python3 laga-platta.py`. Hjälten står 0,8 m längre in i akt 1, triceratopsen 0,7 m (annars klipptes de i kanten).
3. **Kontaktskuggorna**: kroppen på marken med hudens lägsta punkt och skuggorna där huden når marken (`huden()`, hud på CPU:n). Syskonen vid 40 s är mitt i ett skutt: det glappet är rätt.
4. **Triceratopsen**: huvudet vänds aldrig i profil (högst 0,85 rad från kameran), så kragen är ingen skiva och hornen ligger inte på varandra. Kinderna `#FF6B6B`. Munnen syns som det godkända lilla leendet i trekvart.
5. **Stenarna**: stenarna bär figurerna (`Hojd`, höjdkarta ur stenarnas hörn); dinon kliver upp och ner längs stenen. `LYFT` styr bara kamerans och blickarnas höjd. Kontaktark 6 bilder/s för 188–211 s: `stills/5-kontaktark-*.jpg`.
6. **Kartans klistermärke**: hjältens glada huvud ur 3D-filmen (36,5 s, renderat på svart och vitt så att alfan går att räkna ut) på gyllene platta, `../utkast-3/hjalten-klister.png`. Kartans två bitar renderas om ur utkast 3 och läggs på i `bygg-utkast4.sh`.
7–8. **Förslag, inte i filmen** (`FORSLAG=1`): ormbunkarnas fot tonad in i marken (`gras-mjuk.py`) och olika höjd, ljusare trädkrona, triceratopsen 0,6 m åt vänster vid 160 s så att stammen inte växer ur huvudet.
9. **Uttrycken**: tabellen läses direkt ur `produktion/meshy-prov/da1-dino/prov-uttryck/src/uttryck.rs` (`#[path]`). Rad 11 är portad (`rad11()`): ropar, fryser när mammas svar hörs, lyssnar, hoppfull, glad på skuttet (`stills/9-uttryck-rad11-remsa.jpg`). Riggränserna (prov-poser `GRANSER`) kläm hals, huvud och svans i vridning och lutning, inte i nick (se nedan). Filmens ansikte ritar ännu bara ögonens storlek, glada bågar, munnen och ledsen: brynen, blicken, locken, kinderna och hjärtana i tabellen kräver att ansiktet ur `prov-uttryck/src/lib.rs` porteras till `delat.rs`.

**Väntar på Sanna:** en bred ängsbild ur Flow (marken under målningen är nu lagad i kod), förslagen 7–8, nicken i riggränserna (halsens sträck på rad 15–16 och 32 når ca 58° på huvudet mot gränsens 30°; klämd blir huvudet lägre och ansiktet vänds bort, `stills/9-riggranser-nick-klamd-forslag.jpg`), och uttrycken för resten av raderna (listan nedan).

### Uttryck per rad (förslag, hjälten om inget annat står)

| Rad | Uttryck (tabellens namn) |
|---|---|
| 02–03 | lugn; mamma `nojd` (syskonen `nojd-mjuk`), syskonen `nyfiken` mellan bladen |
| 04 | `glad` → vinkar |
| 05 | `ropar` → `lyssnar` → `glad` på skuttet; mamma `lugn` när hon svarar |
| 06 | `stolt` (liten nick, svansen viftar) |
| 06b | syskonen `fnissar` |
| 06c | mamma `smakar` när hon tuggar |
| 07 | `nyfiken`, blicken på trollsländan |
| 08 | `fnissar` |
| 09 | `glad` → vinkar |
| 10 | `orolig` (lutar huvudet, svansen stilla) |
| 11 | ✅ portad: `ropar`, fryser, `lyssnar`, hoppfull, `glad` |
| 12 | `lyssnar`, blicken mot berget |
| 13 | `tanker` → nickar → liten `ropar` |
| 13b | `glad` |
| 15 | `nyfiken` → `kampar` när halsen sträcks, ett blad i ansiktet: `hoppsan` |
| 16 | `trott` |
| 17 | `lyssnar` |
| 18 | `forvanad` |
| 19 | `glad`; triceratopsen `nojd` vid *mmh* |
| 21 | `glad` per horn |
| 22 | `smakar` (båda) |
| 23–24 | triceratopsen `kampar` → `trott` |
| 25 | stunden `ledsen-hopp` börjar: `ledsen` |
| 26 | `ledsen-hopp` fortsätter: lyfter blicken, hoppfull |
| 27 | `nyfiken` |
| 28 | `kampar` (vinglar) |
| 29 | `hoppsan`; triceratopsen `fnissar` |
| 30 | `forvanad` → `glad` |
| 31 | `glad` (skutt) |
| 32 | stunden `klarade-det`: `kampar`, `kampar-knip`, puh, `stolt` |
| 33 | `nyfiken` |
| 34 | `lycklig` (skutt) |
| 35 | `nojd` |
| 36 | `forvanad` → `glad` när märket landar |
| 37 | `glad` |
| 38–39 | triceratopsen `smakar` |
| 40 | `glad` (vinkar); triceratopsen `nojd` |
| 41 | stunden `hor-mamma` (som rad 11) → `lycklig` |

## Kameravinklarna (✅ Sanna 20/12: *"Keep all four"*)

Vinklarna ur `format/dinoaventyr-fusklapp.md`, på som standard; `ANGLAR=0` stänger av dem för jämförelse. `kam_pos(t)` flyttar kamerans höjd per rad (byts på klippet in i raden); ängens bild ritas från kamerans plats som om den låg oändligt långt bort (`bild_matris`), konturdjupet också från kamerans plats. Med `ANGLAR=0` är bilden bit för bit som före vinklarna.

- **06b** låg vinkel på mammas steg, **19** låg vinkel när triceratopsen kliver ut: 0,7 m lägre (`LAG=` provar annat; 1,5–1,8 m fick figurerna att sväva i ormbunksraden).
- **25** hög vinkel: 0,6 m högre och 0,62 × zoomen, dinon liten och hel i bild (närbilden blir en vidare bild).
- **32** kameran står 1,3 m lägre och stiger med dinon upp på stenen (205–206,6 s).
- **15–16** dinons höjd: borttagen, en lägre kamera visar mer av berget, tvärtom mot repliken.

Stillbilder och klipp före/efter: `stills/vinklar/` (`par-*.jpg`, `mild-*.jpg`, `hog.jpg`, `klipp/`).

## Utseendeprovet 20/12 (berget, färg, ljus, figurer)

Sanna: *"please improve the waterfall mountain in bg and consider other improvements of scene"*, *"consider use of color and characters and light and how we can make it more beutiful"*. Ett prov, inte i filmen: varje del har en egen flagga (lista överst i `src/utseende.rs`), `ALLT=1` slår på alla, utan flaggor är filmen oförändrad (samma bildpunkter). Stillbilder: `bash ../../../verktyg/rendera-plats.sh bash stillbilder.sh <mapp> 30 160 205 250` med flaggorna i miljön. Före/efter-ark i `stills/utseende-*.jpg`.

- **Berget** (`BERG`): vattenfallet rör sig (Mat i trädets `vattenfall()`, lagt på plattans målade fall), en ljus aura bakom berget, glittret lyfter när mamma svarar (rad 12, 34–35). Sanna föreslog en bas ur Flow i samma papperskollage med fallet i kod: lägg den urklippt som `media/berg.png` (rutan `BERG_RUTA`), så ritas den under fallet och får 6 % parallax. Kartan i utkast 3 har tre kupoler, hylla och damm med `KARTA=1 node ../utkast-3/bygg.mjs …` (`?berg=1`).
- **Iscensättning** (`STALL`, `KANT`): mamman stannar 1,8 m längre åt höger och kottepalmen 1,4 m, så att berget är fritt vid 14 och 30 s; hjälten går in tidigare och är helt i bild vid 14 s.
- **Färg** (`MARK`, `TRAD`, `BLOMMOR`): markens valörer, trädet ljusare med teal skuggsida (egen ljusmask), vita blommor vid nedre hörnen.
- **Ljus** (`LJUS`, `SKUGGOR`, `LUFT`, `DIS`): ljuskant och sken på solsidan ur ID-bilden, svalare skuggsida, långa slagskuggor åt höger, solglöd, strålar, moln och frön, dis på figurer långt bak, vinjett 0,13.
- **Figurerna** (`KORN`, `NARA`, `MAMMAROSA`): kritkorn i mammans och syskonens textur (`python3 korn-textur.py`, bake-krita.py:s korn), något närmare bild i mötet, en rosare lila mamma (förslag, inte i `ALLT`).
- **Fotspåren** (`SPAR`): på bäckens högra kant, vänster och höger fot om vartannat, glesare långt bort (inte stegpinnar över vattnet).

## Ängens bild gras-2-bred (Sanna 20/12: "Use b2") och inga grästuvor

- **Standard är `media/gras-2-bred.jpg`** (ny Flow-målning, Nano Banana 2.1, skarp ända ut i kanterna): berget med floden i skåran, den raka ridån framför en mörk vägg, den turkosa dammen och sandstigen. `BAKGRUND=gras-1-bred.jpg` är den sparade gamla versionen tills den nya filmen är godkänd (då ritas också det gamla kartberget, `?berg=0`). Förslagen bredvid: `stills/bakgrund-flow/` (git-ignorerad). Flow-prompterna finns i huvudsessionens chatt.
- **Inga ormbunkskort** (Sanna 20/12: *"dont use the grass tufts anymore please"*): gräset finns bara i målningen. `ORMAR=1` tar tillbaka korten.
- **Fotspåren** går i par (vänster och höger fot) på sandstigen: `stig` är sandstigen mätt i plattan, mynningen på marken räknas ur stigens nedre ände.
- **Kameran** håller fortfarande den gamla gränsen (0–1920 × 0–1230 i grundvyn): vyerna är komponerade mot den (100 och 250 s tittade upp i himlen respektive tappade berget utan den). `FRIKAMERA=1` släpper den till hela plattan.
- **Utseendeprovet på gras-2:** `BERG=1` lägger rörelse på den målade ridån (strimmor som glider, skum, mjuka ringar, dis, aura); `MARK` flyttar bandet under gräsraden; `BLOMMOR` gör inget (blommorna är målade). Övriga ark i `stills/utseende-*.jpg` är gjorda på gras-1.
- **Kartan** (utkast 3, rad 14 och utsikten): berget ritas som i gras-2 (tre kupoler, floden överst, rak ridå, damm, sandstig och bäck), `stills/utseende-A5-karta.jpg`.
