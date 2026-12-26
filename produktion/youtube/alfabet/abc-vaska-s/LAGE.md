# Läget för ABC väska S

Uppdaterad 2026-12-26 kl. 02.15. **Förhandsvisningen är klar och ligger som `ABC-s4` under Att granska** (5:02, textremsa i stället för röst). Väntar på Sannas synpunkter. Rösten: **Sanna godkände inspelningen 26/12 (*"Ja, spela in"*):** ligger i `alla.py`, spelas in 28/12 av kl. 16.30-körningen (den kör hela kön), en gång var, omtagningar kräver ett nytt ja.

- [x] manuset med charmpasset, `rost.txt` (62 repliker, 1 833 tecken), `att-lasa.md`, `ljud.md`
- [x] Flow-bilderna (0 krediter, inget kvar i kön)
- [x] urklippen: simglasögonen uppe och nere, sandalerna, smörgåsen med en och två tuggor
- [x] provbilderna: `simglasogon-prov.jpg` och `saker-prov.jpg` här i mappen, granskade på stillbild
- [x] texterna: `rekvisita/sandaler-gula.md`, `smorgas.md` och raderna i `rekvisita/README.md`
- [x] ljudet *klipp, klapp*: `assets/ljud/effekter/klipp-klapp/` (Freesound 712855, CC0)
- [x] bilderna till scenen: `../abc-vaska/s/bilder.py` och `s/media/`. Simringen runt magen är omräknad med ett större hål (`ring-bak`, `ring-fram`)
- [x] första versionen av `../abc-vaska/s/src/film.rs` skriven, alla slag och skämt
- [x] byggd, 110 stillbilder granskade och rättade, händernas lägen mätta, släppen kontrollerade bildruta för bildruta
- [x] förhandsvisning `s/film/abc-vaska-s-snabb.mp4` (5:02), `qa-film.sh` utan anmärkning, täta bilder 6/s runt skämt och kast
- [x] oberoende granskning: 12 fynd, 9 rättade, de ändrade ställena kontrollerade i täta bilder. Kvar: skuggan i facket kommer före saken (motorn ritar den), sandalerna landar som ett par i facket, glasögonen glider utan att älgen tar i dem
- [x] upplagd som `ABC-s4` under Att granska

## Till scenen

**Simglasögonen** (`assets/karaktarer/algen-ella/klader/simglasogon/cut/`, rutan i riggens 1024-mått står i `.json` bredvid):
- `simglasogon.png` uppe i pannan. Ögonbrynen ritas ovanpå, de nuddar bågens underkant.
- `simglasogon-nere.png` för ögonen. **Ögonen ritas ovanpå linsen**, annars blir de grå, och ögonbrynen döljs.
- Bandet i uppe-läget är omlagt i kod längs huvudets kant, för Flows band hamnade utanför hjässan.

**Siluetterna i väskan:**
- Simringen måste få en egen röd färg, `--farg D9534A`. Skriptets medelfärg blir blågrå. Övriga får färgen ur bilden.
- Smörgåsens siluett är **hel**, gjord av `smorgas.png`. Då syns den i facket där tuggan fattas.

**Sakerna:** lämna några px luft runt bilden före den mörka linjen, annars blir linjen hackig där saken når bildkanten (se `skript/provbild.py`).

**Sandalerna:** klöven läggs mellan `sandal-v.png` och `sandal-v-fram.png` (samma för `-h`), provat med en enkel form, inte med älgens riktiga klöv.

## Inte kontrollerat

Ingen har lyssnat på ljuden, bara mätt nivåerna (även *klipp, klapp*). Replikernas tider är uppskattade tills Malins inspelning finns. Filmen är bara renderad som `--snabb` i 960×540.
