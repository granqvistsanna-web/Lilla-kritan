# Kritans resa: utsidan och vägen in (21/12)

Bussen sedd utifrån på platsen, och delen **Vägen in** ur [`format/kritans-resa.md`](../../../format/kritans-resa.md) (filmen 10–23,6 s, direkt efter introt). Byggs en gång: per avsnitt byts bara lagren (`Lager` i `src/lib.rs`) och Malins fyra repliker i `media/`. Används också till slutet av avsnittet (`../stopp/src/slut.rs`, via `rita_buss`).

Filmer (inte i git): `film/vagen-in.mp4` (delen, 13,6 s) och `film/intro-och-vagen-in.mp4` (introt + kritövergången + delen, 23,6 s).

## Vad som händer (delens klocka, filmen = + 10 s)

| s | Bild | Ljud |
|---|---|---|
| 0–1,8 | helbild: savannens lager står still, träbussen rullar in från vänster och bromsar mjukt, gungar till när den stannar | `buss-brum` (0,4 → 0,15), `hjul-rull`, `buss-broms` 1,1 |
| 1,9 | bussen hoppar lite på tutet | `leksakstut-2` |
| 2,2 | hela landskapet syns | Malin 01 *Titta! Bussen har kommit till savannen.* |
| 4,85–6,35 | kameran går in mot det bakre fönstret (1,5 s), nallen vänder sig mot oss och ler | `swoosh-1` (lågt) |
| 5,9 | nära: nallen i det bakre fönstret, ryggsäcken i det främre | Malin 02 *Och där är nallen! Hej, nallen!* |
| 8,45 | nallen vinkar och brummar "hej" | `brum-hej-1` |
| 9,0 | nallen blir glad (glada ögon), inget hopp | |
| 9,8 | **rakt klipp** till fönsterbilden (savannprovets, utan djur), glada ögon | |
| 10,1 | | Malin 03 *Vem bor på savannen?* |
| 11,9 | bussen kör igen, landskapet börjar glida | `leksakstut-2`, brummet upp, `buss-skrammel` |
| 12,2–13,6 | | Malin 04 *Nu åker vi!* |

Delen blev 13,6 s, inte 12 (receptets 10–22): Malins fyra repliker är 8,0 s med pauserna mellan. Allt efter flyttas 1,6 s.

## Hur den är byggd

- **Kameran är en ren åkning:** den tittar alltid rakt fram (−Z) och flyttas bara, från helbilden `K0` till fönstret `K1`, med avståndet geometriskt (jämn zoom). Då blir varje 2D-lager bara en skalning och flytt, och lagren får rätt parallax efter sitt djup: bakgrunden `Z_BG` −14 m (rör sig knappt), sakerna `Z_SAKER` −1 m, gräset `Z_TUVOR` 0,16 m framför bussen (åker ut under bilden när kameran går in; kameran stannar 0,205 m från bussens mitt, utanför bussen, med rutan ca 1 850 px bred som fönsterbilden).
- **Bussen** är `data/buss.glb` ur introt (`produktion/sculta/resa-buss/`), samma färger, ådring och ljus som i introt, i naturlig storlek (0,32 m). Sedan 21/12 ihålig (väggar 1,2 cm) med två breda fönster, list i ljust trä som hjulen (`listen`) och korallrött foder (`inne`), samma färger som fönsterbilden inifrån. Hjulen vrids efter sträckan. Skuggan under är en mjuk ellips i 2D.
- **Nallen** är samma klistermärke som i fönsterbilden: `kresa_savann::Prov::nalle_ute(t, Ute { glad, blink, vrid, hopp, vink, vfas })` ([`../savann-prov/`](../savann-prov/README.md), byggt med `--features nalle`). Den sitter 2 cm innanför väggen (`Z_INNE`) till vänster i det bakre fönstret, huvudet 2,1 cm högt i den 5,8 cm höga rutan, och klipps till hålet både i listens yta och i väggens insida, så att den bara syns genom rutan och aldrig utanför bussen. Nallen följer bussens gupp och gungning exakt (samma läge som hålen). Ingen klapp: klappen togs bort i fönsterbilden (*"clap looks bad"*), så nallen blir glad och hoppar lite i stället.
- **Vinken** (Sanna 21/12: *"can bear wave on hej"*, sedan *"wave is not clear looks odd"*): 0,26 s efter *"Hej"* i Malin 02 (`T_VINK` 7,95 s) lyfter nallen den bortre armen fram och upp bakom kroppen, så att tassen står bredvid huvudet mot utsikten. Två lugna svängar i bildplanet (1,3 Hz), nere 9,65 s före klippet. `Prov::vinka_ute`. Att lyfta armen åt sidan gömde tassen bakom huvudet i profil. Hoppet togs bort, det krockade med vinken; den glada minen och brummet vid 9,0 s är kvar.
- **Ryggsäcken** (Sanna 21/12: *"a brown backpack with rainbow sticker patch"*) står till vänster i det främre fönstret, 4,6 cm hög, foten under listen: [`rekvisita/ryggsack-brun.md`](../../../rekvisita/ryggsack-brun.md).
- **Fönsterbilden** efter klippet är `Prov::bild` med `djur = false` (fönstret är Flow-bilden `buss-fonster-ny.png`, scene-63 v1, med det gröna urklippt), på provets klocka + 7,6 s, där bussen står still och kör igen 19,5 s (provets `GAS`).
- **Line boil** 2,5 px i bild på sakerna och gräset (skalan delad med lagrets zoom varje bildruta, ny brusbild 6 gånger/s), ingen på bussen, nallen eller bakgrunden.

## Ny plats

Lägg till en `Lager` (bakgrund, saker med fot och höjd i helbildens px, gräsets x och färger) i `src/lib.rs` och välj den i `src/main.rs`, byt `media/malin-01…04.m4a` mot avsnittets repliker och lägg in platsens bilder i `media/`. Tiderna `T_M*` följer replikernas längd.

## Rendera

Från repots rot, genom `rendera-plats.sh` (hela delen tar ca 10 s):

```bash
bash verktyg/rendera-plats.sh bash -c "cd produktion/kritans-resa/utsidan && cargo run --release -q -- render -o film/vagen-in.mp4"
```

```bash
bash verktyg/rendera-plats.sh bash verktyg/kritovergang/skarv.sh produktion/kritans-resa/intro/film/intro-savannen.mp4 produktion/kritans-resa/utsidan/film/vagen-in.mp4 b-f28d3c produktion/kritans-resa/utsidan/film/intro-och-vagen-in.mp4
```

Stillbilder: `cargo run --release -q -- frame 1.8s,6.6s,9.2s -o prov` i den här mappen.

QA 21/12: `qa-film.sh` utan anmärkningar (−16,3 LUFS, toppen −2,5 dBFS, line boil 0,1 px/s), täta bilder (6/s) runt stoppet, åkningen och hoppet: nallen går inte utanför rutan, kameran stannar utanför bussen. Ingen har lyssnat än.

**Platsmattan (21/12):** `media/savannmatta-1.m4a` (`assets/ljud/effekter/savannmatta/`) under hela delen, ute och i fönsterbilden, på 0,22 (förut 0,15, Sanna 21/12: *"turn up savanna sound a bit"*) och sänkt till 0,12 under Malins fyra repliker (bitar på samma ställe i filen med 0,3 s övertoning). Ersätter `savannljud-1`.

**Hejet (21/12):** sedan sent 21/12 är hejet `media/brum-hej-1.m4a`, Sannas egen tagning (*"use for bear hej intro"*, `assets/ljud/effekter/brum-hej/`, -2 är reserven), full volym (samma styrka i mixen som förut) och 0,4 s uttoning så att det är tyst när Malin säger "Vem bor på savannen?". Före det: nallen svarar *"Hej, nallen!"* med `media/brum-gullig-1d.m4a` (ett brummat "hej" som går upp och ner, whisper hör "Hej!") vid `T_HEJ` 8,45 s, när Malin sagt klart, på vinkens första sväng, volym 0,28 (1–2 dB under Malin). Brummet vid 9,0 s (`brum-gullig-1`) togs bort: det låter som engelska "Hello!".
