# Läget för ABC väska M

Uppdaterad 2026-12-26 kl. 06.00. Planeringen har släppt scenen (förhandsvisning, `ABC-m4`). Ingen röst, commit eller push.

**Scenen** (`../abc-vaska/m/`, följ `../abc-vaska/MOTORN-KLAR.md`)
- [x] mappen, `m/bilder.py`, media, mått, mopedljudet (`moped-leksak`, Freesound 448131, CC0)
- [x] `m/src/film.rs` skriven i sin helhet, första utkastet
- [ ] greppen i stillbild: mopeden, tandborsten, tornet, uttrycken med hakremmen
- [ ] `mat-hand.py`, ljud och tider
- [ ] förhandsvisning, `qa-film.sh`, granskning, `ABC-m4`

**Bilderna** (klara)

- [x] manus med charmpass, `rost.txt`, `bilder.md`, `ljud.md` (ingen har lyssnat på ljuden)
- [x] väskan färgad: gräsgrön (`cut/grasgron/`), vägg `#E1F0D2`
- [x] Flow-bilderna beställda, 0 krediter, två tagningar: hjälmen, mackan, pålägget, melonen, mopeden. Hamnar i `~/flow-mcp-out/abc-vaska-m/`
- [x] kontaktark, val av tagning (gör bilden svart i 150 px och se att formen går att känna igen)
- [x] original och urklipp i `assets/rekvisita/<sak>/`, vit kant ca 1 % av höjden, `tonkant` på det ljusa
- [x] plagget på älgen (`klader/<plagg>/`, som `pannband`), provat med ansiktet på
- [x] siluetter till väskan
- [x] konturen till det kritan ritar
- [x] en provbild med allt, granskad
- [x] rekvisitatexter och rader i `rekvisita/README.md`

**Provbilden:** [`m-prov.jpg`](m-prov.jpg), gjord av `skript/provbild.py m` (samma skript för R och L).

**Valt:** hjälmen tagning 1, mackan 2, påläggen 2 (brödtoppen ur 1), melonen 2, mopeden 2. Skälen står i `rekvisita/macka.md`, `melon-halv.md` och `moped-bla-abc.md`.

**Till scenen**
- `klader/hjalm/cut/hjalm.png`: skålen är lyft 14 riggpx så att ögonbrynen går fria. Hakremmen går runt mulen.
- `macka/cut/ost-hal.png` har ett genomskinligt hål till M:ets öga. `ost.png` är den vanliga.
- Mörkare linje (`tonkant`) bara på moroten och muggen. Mackan, melonen, mopeden och cykeln: `UTAN_TON`.
- Cykelns hjul ligger bakom ramen, naven i `skript/cykel-nav.json` (i ramens 1024-ruta).
- Mopeden ritas som en ytterkontur och sedan detaljerna, inte hjul för hjul som i manuset. Hjulen snurrar inte.

**Inte provat:** älgen på mopeden, moroten som tandborste, tornet av muggar, ansiktsuttrycken med hakremmen (bara det glada).

---

## Texterna för M, R, L, V, G, D och F (26/12, natt)

**Klart för alla sju:** `manus.md` (med charmpasset), `bilder.md`, `rost.txt`, läsfilen [`../abc-vaska-m-r-l-v-g-d-f-att-lasa.md`](../abc-vaska-m-r-l-v-g-d-f-att-lasa.md) och tabellerna sist i [`../abc-vaska-plan.md`](../abc-vaska-plan.md). 430 repliker, 12 234 tecken, 33 nya bilder. Manusen är lästa mot varandra och mot B, K, S, P och T. Efter charmpasset är bara de nya skämten jämförda, inte hela manusen igen.

**Pågår:** inget.

**Nästa:** bilderna till M, R och L är beställda. V, G, D och F är inte beställda. Prova greppen i stillbild innan scenerna byggs: mopeden (M), älgen på roboten (R), våfflan som spegel (V), hängmattan (G), dynan som ratt och duken som mantel (D), flaskan som kikare (F). Rösten väntar på Sannas ja till tecknen.

**Använda skämt** (det tokiga, tråden, bokstavens skämt): se tabellen *Charmen* sist i planen.

**Ändras ett manus:** ändra också `rost.txt`, tabellen *Tagningarna*, läsfilen och raden i planen.
