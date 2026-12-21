# Kritans resa, prov: Bussen till savannen (21/12)

Provet ur [`format/kritans-resa.md`](../../../format/kritans-resa.md), i fframes. 48,5 s, ingen röst: introt *lilla planeten* (0–10 s, [`../intro/`](../intro/README.md)) och kritövergången (snurra `b-f28d3c`), sedan fönstret med två djurmöten: giraffen och lejonet (samma rytm 18,5 s senare, `LEJON_D`). Pappers­kartan är borttagen och ersatt av introt (Sanna 21/12: *"replace map"*). Koden börjar därför på sin klocka `T_A` = 9 s: kroppen är 38,5 s (1155 bilder), och tiderna nedan är kodens klocka (filmen = klockan + 1 s). Filmer: `savann-prov-kropp.mp4` (fönsterscenerna) och `savann-prov.mp4` (introt + kroppen), inte i git.

- **Katten** är Meshy-katten från `produktion/meshy-prov/katt/` (rigg, öron- och svansben, röd tröja, rosa öron). `node produktion/kritans-resa/savann-prov/exportera-katt.mjs` sparar den i vila som `fframes/data/katt.glb` och ansiktets punkter och ledernas tecken i `katt.json`.
- **Rena linjer** (Sanna 21/12: *"cat needs to have clean lines"*): 101:s recept, ett baksideskal i jämn tjocklek (ingen brusvariation) på ett spökskelett som skjuts 3 cm bort från kameran, så att inga veck syns. Ingen line boil eller pastell på katten; svag line boil (2,5 px) på 2D-delarna. Ingen remesh behövdes.
- **Vänd mot oss, tydligare poser** (Sanna 21/12: "keep the 3D cat and fix it"): kameran vriden 30° runt katten mot dess framsida (`VINKEL`, `KATT_VINKEL=…` för prov; 50° stirrade på tittaren). Ansiktet klipps till pälsen (`palsmask`), så det bortre ögat aldrig sticker ut över huvudets kontur. Närmre armen ligger lite ut från kroppen (`NARA_UT`, `NARA_FRAM`), annars trycks den in i bröstet och gör veck (Taubin-utjämning hjälpte inte). Katten vinkar med den bortre armen, bredvid huvudet. Poserna: lutar fram mot rutan när djuret dyker upp (först ett litet ryck bak), öronen spetsas mer, litet hopp och större klapp när klistermärket poppar, svansen upp, glatt hopp i slutet.
- **Ljus:** färgen olyst, ljuset i en vit mask genom `#toon` (tre steg), som DA-1.
- **2D:** fönster, savann i tre lager (kullar 0,15, akacior 1, gräs 2,2 av farten), giraffen och akacian som klistermärken med vit kant. Mellanlagret har sex Flow-saker utan vit kant i tur och ordning (`TRAD`: två akacior, smal akacia, baobab, buske, sten, gjorda med akacian som mall 21/12) med olika höjd. Lejonet är dockan ur `assets/rekvisita/lejon-fyra/` (delarna kopierade till `media/lejon-*.png`), ritad som riggtestet med skuggor mellan delarna och ansiktet i kod; ögonen och huvudet följer bussen. Kritan ritar vägen med `kritan::kritan_ritar`.
- **Bussen** stannar 11–13 s, giraffen står mitt i fönstret, gissningspaus 2,5 s, klistermärket poppar 15,5 s, bussen kör 19,5 s.

Kroppen renderas först, sedan fogas introt på med kritövergången (båda från repots rot, genom `rendera-plats.sh`):

```bash
bash verktyg/rendera-plats.sh bash -c "cd produktion/kritans-resa/savann-prov/fframes && cargo run --release -q -- render -o ../savann-prov-kropp.mp4"
```

```bash
bash verktyg/rendera-plats.sh bash verktyg/kritovergang/skarv.sh produktion/kritans-resa/intro/film/intro-savannen.mp4 produktion/kritans-resa/savann-prov/savann-prov-kropp.mp4 b-f28d3c produktion/kritans-resa/savann-prov/savann-prov.mp4
```

Stillbilder (kroppens tid, 0 s = fönstret): `cargo run --release -q -- frame 2s,7s,17s -o prov` i `fframes/`, genom `rendera-plats.sh`.
