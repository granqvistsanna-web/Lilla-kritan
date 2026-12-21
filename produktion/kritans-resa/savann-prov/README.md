# Kritans resa, prov: Bussen till savannen (21/12)

Provet ur [`format/kritans-resa.md`](../../../format/kritans-resa.md), i fframes. 48,5 s, ingen röst: introt *lilla planeten* (0–10 s, [`../intro/`](../intro/README.md)) och kritövergången (snurra `b-f28d3c`), sedan fönstret med två djurmöten: giraffen och lejonet (samma rytm 18,5 s senare, `LEJON_D`). Pappers­kartan är borttagen och ersatt av introt (Sanna 21/12: *"replace map"*). Koden börjar därför på sin klocka `T_A` = 9 s: kroppen är 38,5 s (1155 bilder), och tiderna nedan är kodens klocka (filmen = klockan + 1 s). Filmer: `savann-prov-kropp.mp4` (fönsterscenerna) och `savann-prov.mp4` (introt + kroppen), inte i git.

- **Katten** är Meshy-katten från `produktion/meshy-prov/katt/` (rigg, öron- och svansben, röd tröja, rosa öron). `node produktion/kritans-resa/savann-prov/exportera-katt.mjs` sparar den i vila som `fframes/data/katt.glb` och ansiktets punkter och ledernas tecken i `katt.json`.
- **Rena linjer** (Sanna 21/12: *"cat needs to have clean lines"*): 101:s recept, ett baksideskal i jämn tjocklek (ingen brusvariation) på ett spökskelett som skjuts 3 cm bort från kameran, så att inga veck syns. Ingen line boil eller pastell på katten; svag line boil (2,5 px) på 2D-delarna. Ingen remesh behövdes.
- **Vänd mot oss, tydligare poser** (Sanna 21/12: "keep the 3D cat and fix it"): kameran vriden 30° runt katten mot dess framsida (`VINKEL`, `KATT_VINKEL=…` för prov; 50° stirrade på tittaren). Ansiktet klipps till pälsen (`palsmask`), så det bortre ögat aldrig sticker ut över huvudets kontur. Närmre armen ligger lite ut från kroppen (`NARA_UT`, `NARA_FRAM`), annars trycks den in i bröstet och gör veck (Taubin-utjämning hjälpte inte). Katten vinkar med den bortre armen, bredvid huvudet. Poserna: lutar fram mot rutan när djuret dyker upp (först ett litet ryck bak), öronen spetsas mer, litet hopp och större klapp när klistermärket poppar, svansen upp, glatt hopp i slutet.
- **Ljus:** färgen olyst, ljuset i en vit mask genom `#toon` (tre steg), som DA-1.
- **2D:** fönster, savann i tre lager (kullar 0,15, akacior 1, gräs 2,2 av farten), giraffen och akacian som klistermärken med vit kant. Mellanlagret har sex Flow-saker utan vit kant i tur och ordning (`TRAD`: två akacior, smal akacia, baobab, buske, sten, gjorda med akacian som mall 21/12) med olika höjd. Lejonet är dockan ur `assets/rekvisita/lejon-fyra/` (delarna kopierade till `media/lejon-*.png`), ritad som riggtestet med skuggor mellan delarna och ansiktet i kod; ögonen och huvudet följer bussen. Kritan ritar vägen med `kritan::kritan_ritar`.
- **Bussen** stannar 11–13 s, giraffen står mitt i fönstret, gissningspaus 2,5 s, klistermärket poppar 15,5 s, bussen kör 19,5 s.
- **Ljudet** (`audio()`, ingen röst, ingen ny musik): `buss-brum` hela resan, 0,4 när bussen kör och 0,15 när den står still (Sanna 21/12: *"make the bus hum dip when it stops"*; tonas ner under inbromsningen 11–13 s och upp under gasen 19,5–21 s, samma vid lejonet, samma ställe i filen så att dippen blir jämn; basen under 250 Hz är 4–7 dB lägre i stoppen), `buss-broms` (0,7) vid varje stopp, `pop-2` och `glimt-1` när klistermärket poppar. Bakgrund (Sanna 21/12: *"need more bg sounds for video"*): `savannljud-1` (0,4) hela resan, och `buss-skrammel` (0,5), ett lågt skrammel inne i bussen som följer farten: det tonas ut medan bussen bromsar (11–13 s) och in medan den gasar (19,5–21 s), samma vid lejonet, så att stoppen blir stilla.
  - `savannljud-1` (48 s, −26 LUFS) ligger i `assets/ljud/effekter/savannljud/`: varm vind, fåglar långt bort och svaga insekter, mixad av befintliga CC0-ljud (se raden där).
  - `buss-skrammel` (40 s) är `lastbil-leksak-1` (ElevenLabs, trä-lastbil med lösa klossar) loopad och lågpassad 3,5 kHz: `ffmpeg -i assets/ljud/effekter/lastbil-leksak/lastbil-leksak-1.m4a -af "aloop=loop=9:size=400000,atrim=0:40,lowpass=f=3500" -c:a aac -b:a 160k media/buss-skrammel.m4a`.
  - Ljudet byts utan att bilden renderas om: `cargo run --release -q -- audio render -o kropp-ljud.wav` i `fframes/` och sedan `ffmpeg -i ../savann-prov-kropp.mp4 -i kropp-ljud.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest ny.mp4` (genom `rendera-plats.sh`), därefter skarven som nedan.
  - Mätt 21/12: kroppen −27,7 → −26,4 LUFS, toppen −3,9 dBTP (oförändrad); hela provet −17,2 → −21,4 LUFS integrerat (bädden räknas nu mellan händelserna, själva händelserna är lika starka som förut, största momentana −15,2 / −11,0), toppen −1,7 → −1,9 dBTP. Med jingel F i introt (21/12): hela provet −21,3 LUFS, toppen −3,2 dBTP. Ingen har lyssnat än.

Kroppen renderas först, sedan fogas introt på med kritövergången (båda från repots rot, genom `rendera-plats.sh`):

```bash
bash verktyg/rendera-plats.sh bash -c "cd produktion/kritans-resa/savann-prov/fframes && cargo run --release -q -- render -o ../savann-prov-kropp.mp4"
```

```bash
bash verktyg/rendera-plats.sh bash verktyg/kritovergang/skarv.sh produktion/kritans-resa/intro/film/intro-savannen.mp4 produktion/kritans-resa/savann-prov/savann-prov-kropp.mp4 b-f28d3c produktion/kritans-resa/savann-prov/savann-prov.mp4
```

**Nallen i stället för katten** (Sanna 21/12: *"instead of cat … try a cute teddy"*): bygg med `--features nalle` (filmerna `savann-prov-nalle-kropp.mp4` och `savann-prov-nalle.mp4`). Nallen är [`../../meshy-prov/nalle/`](../../meshy-prov/nalle/README.md), exporterad med `exportera-katt.mjs nalle`. Skillnaderna i koden: mörkbruna ögon, en mörk rund nos i stället för den rosa trekanten, pälsmasken släpper igenom brunt (över 0,45 i stället för 0,6) och kameran går 1,37 gånger längre bort (nallens huvud är så mycket större). Utan flaggan blir det katten som förut.

Stillbilder (kroppens tid, 0 s = fönstret): `cargo run --release -q -- frame 2s,7s,17s -o prov` i `fframes/`, genom `rendera-plats.sh`.

**Ingångar för utsidan** (21/12, [`../utsidan/`](../utsidan/README.md)): `Prov::nalle_ute(t, Ute { glad, blink, vrid, hopp })` ger nallen i lugn sittpose med egen min (och huvudets plats och storlek i bild), `Prov::djur = false` tar bort giraffen och lejonet ur fönstret, och `defs`/`bild` är publika. Provets egen film är oförändrad.

**Fönstret inifrån (21/12):** `media/buss-fonster-ny.png` (Flow scene-63 v1, grönt urklippt) ersätter `buss-fonster.png`: korallröd vägg, list i ljust trä som 3D-bussens hjul och fönsterlist, väggens gula kant innanför. Bakgrunden `BUSS` är den gula kanten, eftersom den bara syns i glipan runt utsikten.
