# Läget för ABC väska S

Uppdaterad 2026-12-29 (se sista avsnittet). **Förhandsvisningen är klar och ligger som `ABC-s4` under Att granska** (5:02, textremsa i stället för röst). Väntar på Sannas synpunkter. Rösten: **Sanna godkände inspelningen 26/12 (*"Ja, spela in"*):** ligger i `alla.py`, spelas in 28/12 av kl. 16.30-körningen (den kör hela kön), en gång var, omtagningar kräver ett nytt ja.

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


## Malins röst inlagd 2026-12-28

- Sex tagningar inspelade (`produktion/ljud-original/roster/alfabet/abc-vaska-s/`), delade till `assets/ljud/roster/alfabet/abc-vaska-s/`, varje fil −3 dBFS. Whisper hör manuset i alla filer; ingen har lyssnat.
- Rösten ligger i filmen genom motorns nya krok `rost` (`../abc-vaska/MOTORN-KLAR.md`), textremsan är borta och ljudet dubblas inte längre. Tider flyttade och slag förlängda där rösten inte fick plats (`python3 motor/rost-tider.py s` från `../abc-vaska/` visar läget).
- Ny förhandsvisning `../abc-vaska/s/film/abc-vaska-s-rost-snabb.mp4` (5:03), `qa-film.sh` utan anmärkning, upplagd som `ABC-s4` under Att granska. Den förra ligger i `film/aldre/`.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan framme) kommer med 0,1–0,5 s paus, under 0,6 s. De följer motorns takt (1,2 s mellan sakerna), som inte får ändras utan att säga till. Ljudet ligger på ca −20 LUFS. Slutrendering i full upplösning är inte gjord. Inte committat.

- 29/12: älgens stämningsljud inlagda (motorns krok `algljud`), ny förhandsvisning `abc-vaska-s-rost-snabb-2.mp4`, samma längd, `qa-film.sh` utan anmärkning, upplagd som `ABC-s4`. Den förra (bara röst) ligger i `film/aldre/`. Ingen människa har lyssnat på Malins röst. Inte committat.

## Sannas anteckning och hälsningen 2026-12-29

- **"tjockare när den är runt älgen" (1:17):** simringen. `ring()` i `../abc-vaska/s/bilder.py` är omgjord: röret är ca 110 px högt framtill och 122 px brett i sidorna (förr ca 50 och 90), med ljus ovansida, skugga undertill och vit kant enligt regeln. Ringen är 740 px bred (förr 640) och sitter lite högre (`RING_Y`), så att hovarna syns. Främre och bakre halvan delas i en mjuk båge, så att kroppen inte får ett hack när ringen gungar. Ringen följer med när älgen lutar sig. `ring-1` … `ring-6`: hålet krymper stegvis på vägen till handen och växer på vägen ner på stranden, så att bilden aldrig byts på en gång. Samma ring gäller på golvet, på stranden och när älgen sitter i den (`2c`, `2x`, `g5`–`g8`, `h2`).
- **Älgen hälsar:** `a1` är 9,9 s (förr 8,8). Efter *"Hej, älgen!"* ett skutt, en stor vink och `alg-hej-1` (4,8 s in). *"Vart ska älgen?"* flyttad 5,3 → 6,4, svaret är två simtag och `alg-hihi-3`. *"Hej då, älgen!"* 0,5 → 0,3 i `h2`, och `alg-hej-1` svarar mellan de två hejdåen. `ooh-1` och `fniss-4` i `a1` är borttagna: det ena låg över Malin, det andra i hejet.
- Filmen är 5:04. Inga nya repliker, inget ändrat i motorn. Gissningarna är inte rörda.
- Förhandsvisningen `../abc-vaska/s/film/abc-vaska-s-rost-snabb-3.mp4` ligger som `ABC-s4` under Att granska, anteckningen är avbockad, `qa-film.sh` utan anmärkning, täta bilder granskade runt hälsningen, ringen och stranden. Den förra ligger i `film/aldre/`.
- Kvar: ingen har lyssnat på hej-ljuden i filmen (bara mätt nivåerna) eller på Malins röst. När ringen hoppar från golvet till handen skymmer den hovarna i ca 0,2 s, som förut. Ringen i handen och i facket är samma bild som förut. Inte committat.

- 29/12 kl. 15: slutet pålagt med `../abc-vaska/avslut.sh` (`--mitt 1150,720`): regnbågsövergång vid `g1`, kritiris i slutet av `h2`, prenumerera-kortet. Filmen `../abc-vaska/s/film/abc-vaska-s-rost-snabb-3-klar.mp4` (5:11) är upplagd som `ABC-s4`. `qa-film.sh`: bara det svarta före och efter kortet. `h2` är 6,2 s (rådet är 6,4): irisen börjar 3,8 s in, ungefär när *"Hej då, S!"* tar slut. Rummet står tomt ca 1 s före övergången. Ingen har lyssnat. Inte committat.
