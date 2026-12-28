# Läget: motorn och K

Uppdateras efter varje delsteg. Senast 2026-12-26 ca kl. 02.30.

## Klart
- Motorn (`motor/`), B på motorn (`b/`) lika med facit (`jamfor.py`: 18 av 18 lika), `MOTORN-KLAR.md`, receptets *Bygget*.
- K: `k/bilder.py` och `k/media/` (karta med mörkare linje, siluetter, kojans kontur), `k/src/film.rs` med alla slag, skämt och ljud. `../packa-k/rost.txt` (61 repliker) och `../packa-k/inspelning.md` (1 667 tecken, sex tagningar). Inget inspelat.

- K: den oberoende granskningen gjord, fynden rättade, QA-raderna tomma, B fortfarande lika (18 av 18). Uppladdad som `ABC-k4` under *Att granska* (4:47, textremsa, ingen röst).

- **T, tröjan (Sannas *"polish tröja animation and improve"* vid 1:12), 27/12:** rörelsen omgjord i `t/src/film.rs`: ärmar och mage böjs som tyg, älgen kastar av sig tröjan (6,42 s in i 2x), fångar den på hoven (7,06 s) och kastar den i väskan. Ny film `t/film/abc-vaska-t-snabb-2.mp4`, uppladdad som `ABC-t4`, punkten avbockad, `qa-film.sh` utan anmärkning. Före/efter: `t/troja-fore-efter.jpg`. Repliker och tider är orörda. Fallet uppifrån i väskbilden (2h) ritas av motorn och är som förut. Inte committat.

## Nästa
1. Sannas feedback på `ABC-k4`.
2. Malins inspelning (1 667 tecken, `../packa-k/inspelning.md`). **Sanna godkände inspelningen 26/12 (*"Ja, spela in"*):** ligger i `alla.py`, spelas in 28/12 av kl. 16.30-körningen (den kör hela kön), en gång var, omtagningar kräver ett nytt ja.
3. Lyssna på ljudet, särskilt xylofontonerna. Ingen har hört det.

## Kommandon (från `k/`, `export PATH="$HOME/.cargo/bin:$PATH"`)
- Bygg: `cargo build --release`. Bilderna: `uv run --with pillow --with numpy --with scipy --with opencv-python-headless ../motor/bygg-media.py k` från `abc-vaska/`.
- Tid för ett slag: `../../../../../target-rust/release/abc_vaska_k tid 3x+2.6`
- Stillbilder: `bash ../../../../../verktyg/rendera-plats.sh ../../../../../target-rust/release/abc_vaska_k frame 33.5s,40s -o <mapp>`

## Att säga i slutrapporten
- `produktion/fframes-bok/src/ella.rs` fick ett tillägg (`rita_plagg`). De gamla funktionerna ger samma bild.
- B:s film: fågelkvittret (`fagelkvitter-2`) och `fniss-2`/`fniss-3` är nästan ohörbara. Inte rättat i B.
