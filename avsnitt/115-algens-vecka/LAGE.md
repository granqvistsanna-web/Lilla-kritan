# 115 Älgens vecka: läget

**2026-12-26 eftermiddag:** Sannas två punkter på sjätte förhandsvisningen är rättade i koden och kollade i stillbilder. Inget är renderat (`/tmp/lk-render-paus`), inget är committat. Filmerna i `film/` är alltså den gamla versionen.

Före och efter: [`fore-efter-2026-12-26.jpg`](fore-efter-2026-12-26.jpg)

## Ändrat

| Sanna | Nu |
|---|---|
| 0:33 *"have friends run in and jump after hanging bag playful"* | Kaninen och lammet är inte i bild förrän väskan hänger. Älgen hänger upp den, Malin säger måndagens mening, älgen är stolt i närbilden och ser sedan åt höger. I helbilden (rad 06k, 0:36,8) springer kaninen in från höger och lammet strax efter. De bromsar och tar två lugna hopp var, det andra lägre (98 och 59 px), med ansats och landning. Malin börjar 0,7 s in: *"Helgen är slut. Nu får älgen träffa kompisarna!"*, och de hoppar medan hon säger det |
| 0:34 *"animals same size"* | Lammet var för litet (skala 0,62, nu 0,698). Kaninen gick från 0,7 till 0,694. Båda stod dessutom 40 px högre upp på golvet än älgen, så att kaninen såg störst ut; nu skiljer 16–18 px |

Uppmätt kroppshöjd i bild (klövarna till hjässan med vit kant, utan öron och horn, omräknat till zoom 1):

| Scen | | Älgen | Kaninen | Lammet |
|---|---|---|---|---|
| Måndag, krokarna | före | 544 | 548 | **480** |
| | efter | 543 | 543 | 544 |
| Onsdag, sandlådan (rad 14, 19s, 20) | efter (skalan oförändrad) | 521–528 | 516–527 | – |

Djuren är lika stora sinsemellan, men ca 520 px utan kant och inte regelns 430: hela filmen är byggd med älgen i den skalan (`PLATTA` 0,75), och den är inte ändrad. Andra scener med kompisar finns inte.

**Tiderna:** 06s är 0,7 s kortare (2,0 s) och 06k 0,3 s längre, så allt från 06h ligger 0,4 s tidigare. Filmen är 5:21,0. Repliker och id är orörda, och `rost.txt` likaså.

**Annat som följde med:** kameran i 06k och 06h är lite vidare (zoom 0,95), och kompisarna står längre isär så att lammets klöv inte ligger på kaninen. Låga ljud för stegen, hoppen och landningarna är inlagda men inte avlyssnade.

Kod: `KOMPIS`, `KOMPIS_S`, `KOMPIS_IN`, `KHOPP` och `kompis()` i `fframes/src/veckan.rs`, ritningen i `video.rs`, radernas längd i `bygg-rader.mjs`.

## Kontrollerat

- Täta stillbilder, 6 per sekund genom hela insprånget och hoppen, och varje bildruta runt första avstampet och landningen.
- `cargo test --release --lib`: 4 av 4. Det nya provet `kompisarna_springer_in` kollar att de börjar utanför bild, aldrig krockar och inte rycker.
- `python3 verktyg/qa-scen.py avsnitt/115-algens-vecka`: inga fel. Skriptet läser bara JS-scener, så det säger inget om fframes-koden.

## Val att titta på

- Kompisarna kommer efter närbilden på den stolta älgen, ca 5 s efter att väskan hängts upp, så att de inte stör måndagens mening och så att Malins replik om kompisarna hör ihop med insprånget.
- I *Hej då, måndag* går älgen fortfarande framför kompisarna och skymmer dem en stund.

## Kvar

1. Rendera förhandsvisningen när Sanna släpper pausen.
2. Sanna ser den, i rörelse och med ljud.
3. Malins 70 rader 28/12, sedan `bash avsnitt/115-algens-vecka/slutfilm.sh`. Hoppen är bundna till starten av 06k: blir Malins replik mycket kortare än 2,9 s kan lammets sista landning hamna nära vinkningen, så titta på 06k och 06h igen.

## Renderkommando (först när pausen är släppt)

Från repots rot:

```bash
cd avsnitt/115-algens-vecka/fframes && export PATH="$HOME/.cargo/bin:$PATH" && cargo build --release && mkdir -p ../film/aldre && mv ../film/algens-vecka-snabb.mp4 ../film/aldre/algens-vecka-snabb-6.mp4 && bash ../../../verktyg/rendera-plats.sh ../../../target-rust/release/veckan115 render -o ../film/algens-vecka-snabb.mp4 && python3 textad.py ../film/algens-vecka-snabb.mp4 ../film/algens-vecka-snabb-text.mp4
```
