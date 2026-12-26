# 112 Vad gör kaninen? – läget 2026-12-26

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
1. Malins röst spelas in 28/12 till `assets/ljud/roster/vad-gor-kaninen/<NN-namn>.m4a`.
2. Rendera när pausen är släppt (nedan), kör `bash verktyg/qa-film.sh` på filmen och titta på den i full fart, mest på flaskan, handduken och täcket.
3. Sanna granskar.

## Rendera (när pausen är släppt)

Från repots rot. Med röst: kör först `node avsnitt/112-vad-gor-kaninen/fframes/bygg-rader.mjs`, då räknas tiderna om, och byt filnamnet `-utan-rost`.

```bash
cd avsnitt/112-vad-gor-kaninen/fframes && bash bygg.sh && mv ../film/vad-gor-kaninen-utan-rost.mp4 ../film/aldre/ && bash ../../../verktyg/rendera-plats.sh ../../../target-rust/release/ord112 render -o ../film/vad-gor-kaninen-utan-rost.mp4 && python3 textad.py ../film/vad-gor-kaninen-utan-rost.mp4 ../film/vad-gor-kaninen-text.mp4
```

Ändras armarnas bilder i `media/` körs `python3 tassar.py` före `egna-matt.py` (gör `kanel-tass-*.png`, armen med mjuk rot).
