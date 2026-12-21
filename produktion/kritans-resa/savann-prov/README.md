# Kritans resa, prov: Bussen till savannen (21/12)

Provet ur [`format/kritans-resa.md`](../../../format/kritans-resa.md), i fframes. 47,5 s, ingen röst: kartan (0–9 s), fönstret med två djurmöten: giraffen (9–29 s) och lejonet (29–47,5 s, samma rytm 18,5 s senare, `LEJON_D`). Film: `savann-prov.mp4` (inte i git).

- **Katten** är Meshy-katten från `produktion/meshy-prov/katt/` (rigg, öron- och svansben, röd tröja, rosa öron). `node produktion/kritans-resa/savann-prov/exportera-katt.mjs` sparar den i vila som `fframes/data/katt.glb` och ansiktets punkter och ledernas tecken i `katt.json`.
- **Rena linjer** (Sanna 21/12: *"cat needs to have clean lines"*): 101:s recept, ett baksideskal i jämn tjocklek (ingen brusvariation) på ett spökskelett som skjuts 3 cm bort från kameran, så att inga veck syns. Ingen line boil eller pastell på katten; svag line boil (2,5 px) på 2D-delarna. Ingen remesh behövdes.
- **Ljus:** färgen olyst, ljuset i en vit mask genom `#toon` (tre steg), som DA-1.
- **2D:** karta, fönster, savann i tre lager (kullar 0,15, akacior 1, gräs 2,2 av farten), giraffen och akacian som klistermärken med vit kant. Mellanlagret har sex Flow-saker utan vit kant i tur och ordning (`TRAD`: två akacior, smal akacia, baobab, buske, sten, gjorda med akacian som mall 21/12) med olika höjd. Lejonet är dockan ur `assets/rekvisita/lejon-fyra/` (delarna kopierade till `media/lejon-*.png`), ritad som riggtestet med skuggor mellan delarna och ansiktet i kod; ögonen och huvudet följer bussen. Kritan ritar vägen med `kritan::kritan_ritar`.
- **Bussen** stannar 11–13 s, giraffen står mitt i fönstret, gissningspaus 2,5 s, klistermärket poppar 15,5 s, bussen kör 19,5 s.

```bash
cd produktion/kritans-resa/savann-prov/fframes
cargo run --release -- frame 12s,16s,26s -o prov
bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../savann-prov.mp4
```
