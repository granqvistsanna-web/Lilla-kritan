# 112 Vad gör kaninen? – läget 2027-01-01

**Sannas två anteckningar från 1/1 är rättade.** Ny förhandsvisning: `film/vad-gor-kaninen-musik.mp4` (4:08, 7 445 bildrutor, halv storlek), på kortet `112`. Rösten, effekterna och rörelserna är orörda.

- **0:02** *"no contarst color in text please"*: hela titeln är gräddvit (*kaninen?* var gult). Skuggan, glimtarna och hur den poppar in är som förut.
- **0:18** *"music is too boring, we need something more happy but not too hectic"*: `gissa-ljudet/glad/gissa-glad-piano.m4a` (filtpiano, gitarr, kontrabas, 86 slag/min, C-dur) i stället för Landet. Den fanns redan och har inte använts i någon film. Samma nivå: −35,1 LUFS före sängen (Landet −35,0), −41,2 från sängen (−41,4). Malin ligger i median 16 dB över musiken, minst 10 dB (rad 37). Filen är 3:43, så vid klistermärkesarket (3:35) går den 32 takter bakåt.
- **Att välja på:** tio sekunder ur samma scen (0:14–0:24) på samma nivå i `film/musikprov/`: a pianot (valt), b bossan `kritans-resa/varm` (gitarr och flöjt, 88 slag/min, hörs i fyra bussresor), c `playtime-groove` (ljusast och livligast, 99 slag/min, hörs i 095). Byt `MUSIK`, `MUSIKVOL` och `MUSIKLANGD` i `bygg-rader.mjs` (`DEL` gäller pianot).
- **Så här byggdes den:** bara 0:00–0:07,2 är omrenderad (`render --scale 0.5 … 0s..7.2s`), resten av bilden är den gamla filmen oförändrad och ljudet kommer från `audio render`. Slutfilmen renderas hel.
- **Kontroll:** `cargo test --release` går igenom, `qa-film.sh` utan anmärkningar (−20,0 LUFS, omastrad).
- **Inte kontrollerat:** ingen människa har lyssnat på musiken, den är vald på mätningar och på vad den beställdes som.

## Läget 2026-12-30

**Putsad bild, nytt intro och ny musik** (Sanna 2026-12-30: *"polish design and more engaging intro"*, *"more visually stunning and engaging"*, *"use more new music bg long soundtrack on low"*). Allt är Claudes förslag och inget av det är godkänt. Rösten, replikerna och rörelserna vid sakerna är orörda.

- **Introt:** förut stod titeln ensam i 3,2 s på tom vägg och Malin kom in efter 5,9 s. Nu poppar titeln in ord för ord under den första sekunden (*kaninen?* i gult, mörklila skugga, fyra glimtar), kaninen går in under den från 0,8 s och ser upp på den, och Malin säger *"Titta!"* efter 3,1 s. Titeln sitter på väggen, svävar svagt och flyger upp som klistermärkena före närbilden; kaninen följer den med blicken. Kameran går mjukt in (zoom 1 → 1,06) under de första fyra sekunderna. Filmen blev 2,6 s kortare (4:08).
- **Ljuset:** varmt ljus mitt i bilden och mörklila vinjett i hörnen, bara på väggen (golvet är benvitt som förut), väggens ton faller ut på golvet under kritstrecket, golvskuggorna är mörklila i stället för grå (`ljuset()`, `vaggen()`, `skuggorna()` i `video.rs`).
- **Natten:** medan kaninen lägger sig (rad 47, före *"God natt, kaninen"*) mörknar rummet till skymningsblått med ljuset kvar som en nattlampa över kudden. Det är ljust igen vid klistermärkesarket och mörkt när kameran kommer ner till *"Hej då, kaninen"* (`film::natt`, `natten()`). Vill Sanna inte ha det: låt `natt()` ge 0.
- **Musiken:** `kritans-resa/landet/landet-badd-a-lang.m4a` (gitarr, cello, filtpiano, 5:00) i stället för `gissa-glad-plockig`, på 0,13 (ca −35,5 LUFS i filmen, förut −34), halverad från sängen som förut. Tagningen klingar ut vid 3:58 och börjar om lågt under *hej då*.
- **Förhandsvisning:** `film/vad-gor-kaninen-puts.mp4` (4:08, 7 445 bildrutor, halv storlek), på kortet `112` under Att granska. `film/vad-gor-kaninen-rost.mp4` är versionen före putsen; ta bort den när den nya är godkänd.
- **Kontroll:** `cargo test --release` går igenom, renderloggen har inget `Compilation took longer`, `qa-film.sh` utan anmärkningar (−20,5 LUFS). Täta bilder (6/s) av introt och 2/s av natten är sedda. Ingen människa har sett filmen i full fart eller lyssnat på musiken i den.

## Läget 2026-12-28

**Malins röst ligger i filmen.** Ny förhandsvisning i halv storlek: `film/vad-gor-kaninen-rost.mp4` (4:11, 7 522 bildrutor), på kortet `112` under Att granska. Ingen människa har lyssnat på den än. Inget är committat.

- Alla tider är omräknade ur röstfilernas längd (`bygg-rader.mjs`). Rösten är inte klippt, och tempot är orört.
- **Sanna lyssnar extra på ”kaninen”:** maskinen hör ”kaminen” i sju rader: 05 (0:26), 09 (0:47), 11 (0:59), 19 (1:26), 21 (1:39), 25 (2:03) och 31 (2:28).
- Rättat: klistermärket kom före ordet i rad 04 och 18, eftersom en kort blipp delade pausen (`ordet` i `bygg-rader.mjs`). Kaninens vänstra tass ryckte till efter handduken i rad 21 med de nya tiderna; armen får 0,65 s i stället för 0,5 (`rorelser.rs`).
- Kontroll: `cargo test --release` går igenom, `qa-film.sh` utan anmärkningar (−20,9 LUFS, omastrad). Täta bilder (4–6/s) kring handfatet, handduken och sängen: inget går genom något. `kolla-rutor.py`: 105 korta följder, alla är vanlig rörelse, märken som landar och gnistor.
- Kvar: Sanna granskar och lyssnar. Sedan slutfilmen i full storlek med prenumerera-kortet och mastringen.

## Läget 2026-12-26

Sannas fem punkter på filmen från 26/12 kl. 00.17 är rättade i koden och kollade i stillbilder. **Ingen ny film är renderad**, så rörelsen är inte sedd i full fart. Före/efter: `rorelser/fore-efter-2026-12-26.jpg`. Repliker, rad-id och tider (`rader.json`, `rost.txt`) är orörda.

## Vad som ändrades

1. **0:44 Flaskan:** kaninen lutar huvudet bakåt och har nappen i munnen. Flaskan lutar mer ju tommare den blir, mjölkytan hålls vågrät, sjunker och får små bubblor vid varje klunk. Vänster tass håller under flaskan, höger på sidan. Sedan ställs flaskan på pallen och kaninen klappar sig på magen.
2. **1:30 Ankan:** har fått ett öga med vit glimt, ritat i kod. Det syns överallt där ankan är med, även på klistermärket.
3. **1:55 Blink mellan saker och tassar:** hela filmen genomsökt. 13 ställen rättade:

   | Tid | Vad som blinkade |
   |---|---|
   | 0:32,6 och 0:54,5 | tre armar syntes när kaninen började gå |
   | 0:36,8 och 0:37,1 | armen bytte lager mot flaskan |
   | 0:56,2 | armen mot handduken och badkaret |
   | 1:28,0 och 1:32,7 | ankan, skummet och tassen |
   | 1:34,5 och 1:36,5 | armen mot handduken efter hoppet ur badet |
   | 1:55,0 och 1:55,7 | armen mot handduken på kanten |
   | 3:23,0 och 3:24,4 | kropp och öron hoppade när kaninen kikade |

   Dessutom ligger hela armen nu framför handduken vid örat (1:49–1:54), och den sitter fast i kroppen när handduken hängs tillbaka.
   Mätt bildruta för bildruta: 11 av 13 är nästan noll. Utslagen vid 1:32,7 och 1:34,5 är vanlig rörelse (ankans hopp och kaninens landning).
4. **3:12 Tassen om boken:** armen går från axeln snett ner till bokens vänstra kant, med tassen ovanpå pärmen. Förut stack den ut bakom nallen.
5. **3:38 Sängen** (omgjord i ett andra varv 26/12, större bild i `rorelser/sangen-fore-efter-2026-12-26.jpg`):
   - Sängen är större (`SS` 0,74 → 0,9), så att kaninen får plats.
   - Kudden är större och bär huvudet: framkanten ligger i en grop framför kinden.
   - Kroppen sjunker ner bakom madrassens framkant.
   - Täcket är en mjuk form i kod (`tacke()` i `video.rs`) som räknas ur kroppens ellips. Det går från axlarna ner till fotändan med en vikt kant upptill, och hänger ner över sängkanten.
   - Nallen är instoppad bredvid, med ansiktet synligt.
   - Två varianter provades: A med lågt täcke (fötterna stack ut) och B upp till axlarna. B valdes.
   - Kameran är justerad efter den högre sängen (raderna 44–47), och klistermärket "blundar" är omgjort.
   - Kollat i täta bilder: hur kaninen lägger sig (var 0,1 s) och hur täcket dras upp (var 0,1 s).

Klistermärkenas bilder är omgjorda efter ändringarna (`marken.py`, ark i `rorelser/marken-ark-film.jpg`).

## Försiktiga val, Sanna kan ändra
- Boken ligger lite närmare grisen, så att tassen når den utan att armen ser konstig ut.
- Täcket ritas nu i kod, inte ur `tacket-utan-kant.png`, och har gula prickar som kudden. Ljuset är inte dämpat i sovscenen.
- Kaninen ritas framför grisen på golvkudden, som när den kommer gående.

## Kontroll
- `cargo test --release`: `inga_hopp` går igenom.
- `python3 verktyg/qa-scen.py avsnitt/112-vad-gor-kaninen`: inga fel. Den läser bara js och html och säger därför lite om Rust-koden. Den färdiga filmen måste kollas.

## Kvar
1. ~~Malins röst spelas in 28/12~~ Klart, se överst.
2. Rendera när pausen är släppt (nedan), kör `bash verktyg/qa-film.sh` på filmen och titta på den i full fart, mest på flaskan, handduken och täcket.
3. Sanna granskar.

## Rendera (när pausen är släppt)

Från repots rot. Tiderna räknas om med `node avsnitt/112-vad-gor-kaninen/fframes/bygg-rader.mjs` om en röstfil byts. Utan `--scale 0.5` blir det full storlek.

```bash
cd avsnitt/112-vad-gor-kaninen/fframes && bash bygg.sh && bash ../../../verktyg/rendera-plats.sh ../../../target-rust/release/ord112 render --scale 0.5 -o ../film/vad-gor-kaninen-rost.mp4
```

Ändras armarnas bilder i `media/` körs `python3 tassar.py` före `egna-matt.py` (gör `kanel-tass-*.png`, armen med mjuk rot).
