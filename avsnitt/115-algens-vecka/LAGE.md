# 115 Älgens vecka: läget

**2026-12-28 natt: Malins röst ligger i filmen.** Tionde förhandsvisningen i halv storlek: `film/algens-vecka-snabb-10.mp4` (5:27, 9 821 bildrutor), på kortet `115` under Att granska. Ingen människa har lyssnat på den än. Inget är committat.

- Alla 71 rader har röst, och tiderna är omräknade ur filernas längd (`bygg-rader.mjs`). Rösten är inte klippt och tempot är orört. Sången är oförändrad och börjar 4:43.
- Rättat: älgens arm ryckte till när dansen började i rad 28 med de nya tiderna. Armarna är nere före första slaget (`fredag` i `veckan.rs`).
- **Fyra nya älgljud** ur `verktyg/algljud.json`, bara där inget läte låg förut och Malin är tyst: `hmm` före måndagen (0:12) och vid radion (2:34), `hihi` i badet (3:13) och en nöjd suck på kudden (3:47). De ligger på −27 LUFS, nära filmens gamla älgläten. Version 9 är samma film utan dem.
- Kapitlen i `youtube.md` är omräknade. Prenumerera-kortet och introt är inte med i dem.
- Kontroll: `cargo test --release --lib` 5 av 5, `qa-film.sh` utan anmärkningar (−20,9 LUFS, omastrad). Täta bilder på krokarna, pannkakan, dansen, filten och kudden (6/s) och sången (2/s): inget går genom något. Bilderna är tittade på i version 9; bilden i version 10 är densamma (bara ljudet skiljer). `kolla-rutor.py`: 157 korta följder, de 80 sparade och de starkaste är vanlig rörelse och märken som studsar.
- Kvar: Sanna granskar och lyssnar, sedan `bash avsnitt/115-algens-vecka/slutfilm.sh`.

## Läget före rösten

**2026-12-28:** Sannas fyra punkter på sjunde förhandsvisningen är rättade och renderade i **åttonde förhandsvisningen**, `film/aldre/algens-vecka-snabb-8.mp4` (med Malins rader som text: `algens-vecka-snabb-text-8.mp4`). Inget är committat.

## Ändrat 2026-12-28

| Sanna (tid i förhandsvisning 7) | Nu (tid i förhandsvisning 8) |
|---|---|
| 2:07 *"polish arm holding pannkaka"* | 2:06–2:13. Armen sitter fast i axeln och vrids bara. Klöven tar pannkakan i änden närmast älgen och håller den hela vägen till munnen och tillbaka. Inga kodarmar (`arm_i()`, `klov()`, `RULLE`) |
| 2:44 *"frdag kan också vara sätta på en radio och dansa"* | 2:31–2:56. Älgen vrider på radion, musiken börjar, tre danssteg bort från radion och dans i takt. Klipp till filten i rad 30m (2:47), med radion lågt i bakgrunden. Radion är fredagens märke i dagen, på arket och i sången |
| 5:00 *"polish gap between foam and bathtub in sticker lördag"* | Skummet i märket ligger över karets kant (`marken.py`). Lördagens scen hade ingen glipa |
| 5:12 *"maybe more animals in second verse to make it more fun"* | Från 4:56. Lammet och kaninen springer in på *"Sju små märken"*, dansar, gäspar på *"Söndag somnar"* och hoppar sedan till sina dagar: älgen måndag–onsdag, kaninen torsdag och fredag, lammet lördag och söndag (`sangkompis()`). Sången är oförändrad |

Filmen är 5:26,1 (5:21,0 förut), allt efter fredagen ligger ca 5 s senare. Radion är `assets/rekvisita/radio/`, låten `assets/ljud/musik/stada-radion.m4a` på `RADIOVOL` 0,21 (uppmätt ca 2 dB över bakgrundsmusiken i dansen, mot Malins röst är det inte provat). Inga nya bilder är genererade.

Kontrollerat i den färdiga filmen: täta bilder 6/s på pannkakan, fredagen och sången, `cargo test --release --lib` 5 av 5, `qa-film.sh` utan anmärkning, `kolla-rutor.py` samma ofarliga blink som i version 7.

## Rösten: det här behöver inläggningen veta

- `rost.txt` är **71 rader**. Sedan 70-versionen: `27t`, `29` och `30` har ny text och nya filnamn (`27t-titta-en-radio`, `29-dansar`, `30-pa-fredag-dansar`), och `30m-sedan-under-filten` är ny.
- Filerna ska heta exakt som första ordet på raden, `.m4a`, i `assets/ljud/roster/algens-vecka/` (veckodagarna får ligga i `veckodagar/`). `bygg-rader.mjs` hittar dem på hela namnet. Ingen av mapparna finns ännu.
- 65 av raderna är egna rader i `rader.json`. De sex upptäcktsreplikerna (`03t`, `08t`, `22t`, `27t`, `32t`, `39t`) ligger inne i raden före frågan och flyttar ingen tid.
- `RADIO_PA = 3,75` (klicket på radion, s in i rad 28) står på två ställen, `bygg-rader.mjs` och `veckan.rs`, och måste vara lika. `27t` börjar 1,1 s in och ska vara slut före klicket.
- Dansen följer låtens slag från klicket, inte rösten. Rad 30 är minst 4,0 s och 30m börjar 1,7 s in, så att filten landar före *"Sedan myser älgen under filten"*. Titta på 28–31 när rösten ligger inne.
- Hoppen på måndagen är bundna till starten av 06k: blir den repliken mycket kortare än 2,9 s, titta på 06k och 06h.
- Kör `cargo test --release --lib` efter att rösten lagts in (5 prov: ryck, krockar och väggar räknas på de nya tiderna) och mät om kapitlen i `youtube.md`.

## Kvar

1. Sanna tittar på förhandsvisning 8, i rörelse och med ljud.
2. Malins 71 rader, sedan `bash avsnitt/115-algens-vecka/slutfilm.sh`.

## Renderkommando

Från repots rot. Skriver nästa förhandsvisning bredvid de gamla (ändra numret):

```bash
cd avsnitt/115-algens-vecka/fframes && export PATH="$HOME/.cargo/bin:$PATH" && cargo build --release && bash ../../../verktyg/rendera-plats.sh ../../../target-rust/release/veckan115 render -o ../film/algens-vecka-snabb-11.mp4 && python3 textad.py ../film/algens-vecka-snabb-11.mp4 ../film/algens-vecka-snabb-text-11.mp4
```
