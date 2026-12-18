# Gissa ljudet i fframes (Rust)

Gissa ljudet-mixens Shorts, ombyggda i fframes med art direction v2-bilder (Sanna 2026-12-18: *"rebuild in rust and more v2 images"*).
Samma förlopp, tider, nivåer, krita, papper och line boil som `gissa.js` i läget `?liggande&mix&ljudforst`; bilden och
barnteckningen är nu v2-bilden.

| fil | vad |
| --- | --- |
| `prep.py` | mäter v2-bilderna: `data/<sak>.json` med delarna (lager, vridpunkter, ögon, mun, kinder, hjul) och barnteckningens streck, spårade ur bilden (kontur i en mörk ton av delens färg, sicksack i delens färg, inre färgfläckar, ögonen sist) |
| `src/lib.rs` | videon: tiderna, ljuden, teckningen, kritan, bilden med riggen och livet (gå, skutta, köra, flyga) |
| `src/main.rs` | kommandoraden; saken och språket ges med miljövariabler |
| `rendera.sh` | renderar alla (sv + en) till samma filnamn som three.js-versionerna och skriver om undertexterna |

```bash
python3 prep.py                       # efter en ny eller ändrad bild
bash rendera.sh [ko bil …]            # Shortsen (ca 10 s styck), sedan ../satt-ihop.sh för mixen
SAK=ko ../../../../../target-rust/release/gissaljud strip 0..30s -n 16   # granska en sak
SAK=ko SPRAK=en ../../../../../target-rust/release/gissaljud preview     # spela med ljud
```

**Bilderna:** djuren på fyra ben ur `<djur>-fyra` (riggen ur `<djur>-rigg.json`), fåret `far-vitt`, grodan `groda-abc`,
traktorn `traktor-gron-v2`, bilen `bil-rod`, bussen `buss-rod` (v3, hjulen rullar som en cirkel ur bilden), cykeln
`cykel-v2` (hjulet två gånger), planet `flygplan-oppet` (propellern i kod). Anka, bi, uggla, tåg och båt har inga v2-bilder
än (Flow var vid sin gräns 2026-12-18): de använder three.js-filmerna tills bilderna finns; lägg då till dem i `SAKER`
(prep.py) och `sak_info` (lib.rs).
