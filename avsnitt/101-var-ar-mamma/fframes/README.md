# 101 Var är mamma? – utkast 4 i 3D (fframes)

Påbörjad 2026-12-20 (Sanna: *"recreate 101 with 3d characters"*, *"we need 3d tree and 3d stone, and more clean bg and less grass fg"*).
Utgår från familjens videoprov (`produktion/meshy-prov/da1-syskon-bla/fframes`, kopierad 20/12 kl. 08: 3D-konturen med konturdjup).
Fixar som görs där senare måste föras över hit för hand.

- **Figurerna:** hjälten, mamman, det gula och det blå syskonet och triceratopsen ur sina godkända riggar (stegosaurusen och den gröna långhalsen är inte med i 101).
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
