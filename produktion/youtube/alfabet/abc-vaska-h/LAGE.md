# Läget för ABC väska H

## Slutrenderad 31/12 (börja här)

Sanna godkände H 30/12 och sa ja till lokal rendering (molnet klarar inte fframes). Filmen: `../abc-vaska/h/film/abc-vaska-h-klar.mp4`, 1920 × 1080, 304,9 s, 5:05, −15,1 LUFS, på feedbacksidan som `ABC-h4` (klar).

- Alla bildrutor jämförda med den godkända förhandsvisningen, inga fel.
- Slutet, från `../abc-vaska/`: `bash ../../../../verktyg/rendera-plats.sh bash avslut.sh h h/film/abc-vaska-h.mp4 --mitt 1325,540 --ring 500`. Sanna har inte sett slutet på H.
- Miniatyren: `thumbnail/miniatyr-strimma.png`, raden `abc-vaska-h` i `verktyg/miniatyr.html`, hjälten ur slutfilmen med `thumbnail/hjalte.sh`. Väntar på Sannas ja.
- Ingen har lyssnat på slutfilmen. Kvar: `youtube.md` och uppladdning på YouTube.

## Sannas feedback 30/12, rättad

**Greppet (F, G och H):** hela armen ligger nu framför saken, klippt vid kroppens kant (`hel_arm` i motorn, `sak_lager` 3 i älgens rigg `ella.rs`). Förr tonade klöven ut mitt i saken medan armen låg bakom den. Bara de tre filmerna använder det.

- **Uppladdad 30/12 kl. 20.23** som `ABC-h4` (*Att granska*, halv upplösning, 298,2 s), Sannas punkter avbockade. `qa-film.sh` tom efter kolonen. Alla saker älgen håller i granskade i 6 bilder/s, och uppsittningen på hästen i 12. Ingen har lyssnat på filmen.
- **3:36, hårborsten:** ny bild ur Flow från sidan, med riktiga borst (`bilder.md`, sist).
- **4:36, benen:** samma ben som på ankan i A (benvariant 2): `benen()` ritar dem bakom kroppen och framför hästens sida, och älgen sitter lägre på ryggen (`SITS_R`).

---

## Börja här (29/12)

**Läge:** klar för granskning som `ABC-h4` med Malins röst (4:58, 960 × 540). Inget är committat. **Rendera inte om, ändra inget** innan Sanna har svarat.

**Nästa:** Sannas svar på filmen, sedan full rendering.

**Kommandon** (allt genom kön, aldrig `cargo` utanför `rendera-plats.sh`):
- hela utkastet: `bash h/utkast.sh` från `abc-vaska/`. Loggen ligger bredvid filmen.
- stillbilder: `skript/bygg-stillar.sh <ut-mapp> <bredd> <kolumner> <per ark> <lista>` genom `rendera-plats.sh`. Tiderna i listan måste stå i tidsordning.
- täta bildark ur filmen: `../abc-vaska-d/skript/film-ark.py`
- mått på kasten: `motor/mat-hand.py h`. Höet och hinken bärs i famnen och behöver egna gissningar: `--till 2g+0.5667:ho:0:0.46:1190,580 4g+0.5667:hink:0:0.44:1190,590 2e+0.3:ho:0:0.46:1240,680 4e+0.3:hink-ner:0:0.44:1230,630`. Bygg genom kön först, annars bygger skriptet själv.

## Klart

- [x] manus, `rost.txt`, `bilder.md`, `ljud.md`
- [x] replikerna i `film.rs` jämförda med `rost.txt`: samma ord i samma ordning. Tio repliker spelas en gång till (sakerna i `g5`–`g6` och `h1`, *"Höet kittlas!"*, *"Nämen! Vilket hår!"*)
- [x] bilderna ur Flow (`Nano Banana 2.1`, 0 krediter): cowboyhatt, hopprep, hink, höbal, hårborste, sadel, sadelbock, gunghäst, hårtofs. Sanna har inte sett dem. Piggarna på borsten är omfärgade till lila i koden
- [x] scenen `h/src/film.rs`, stillbilder av alla slag
- [x] `hand` och `slapp` mätta för alla fem sakerna, kasten sedda i täta bilder
- [x] oberoende granskning av en ny subagent: inget allvarligt, tio fynd (nedan)
- [x] utkastet renderat, loggen ren (inget `Compilation took longer`)
- [x] `qa-film.sh` på det slutliga utkastet: alla rader tomma
- [x] hela filmen sedd i 1 bild/s, de ändrade ställena i 6 bilder/s
- [x] uppladdad som `ABC-h4` (textremsan kl. 10.18, rösten kl. 11)

## Malins röst inlagd 2026-12-29

- Sannas ja: *"Ja, spela in"* (i huvudsessionen, för H, N och A). Sex tagningar, 1 722 tecken, **inga omtagningar**, inga ord ändrade. Originalen: `produktion/ljud-original/roster/alfabet/abc-vaska-h/`, filerna: `assets/ljud/roster/alfabet/abc-vaska-h/`, varje fil −3 dBFS.
- Whisper hör manuset ord för ord i de hela tagningarna 1–3, 5 och 6, och i de delade filerna ur tagning 4. Som lösa filer hörs *"Hö!"* som "Ha!" och *"Höet"* som "Höd", men vokalen är mätt som ett ö. **Lyssna på:** `15-ho`, `16-hoet-kittlas`, `58-och-ett-hopprep`.
- Gemini kunde inte lyssna (kontot saknar saldo, 402), så ingen andra ljudmodell har hört rösten.
- Tiderna: rörelsen eller ljudet först, Malin efter. Ändrat i `a1`, `2y`, `3b`, `3x`, `3f`, `4b`, `4x`, `5x`, `f1`, `f2`, `g2`, `g4`, `g5`, `h1` och `h2` (`python3 motor/rost-tider.py h` visar läget). Filmen blev 8 s längre. Orden i uppräkningarna (`f1`, `h1`) kommer med 0,2–0,6 s paus: motorns takt, som i S.
- Älgen hälsar tillbaka i `a1` (skutt, vink, `alg-hej-1`) och i `h2` (`alg-hej-2`), och har stämningsljud som inte ligger över rösten (`ALG`). Älgens *ooo* efter *boing* i `5x` är borttaget, det låg över Malin.
- `qa-film.sh`: −20,0 LUFS, topp −2,4 dBFS, alla rader tomma. Loggen är ren. De ändrade ställena är sedda i bildark.
- Förra filmen (textremsa): `../abc-vaska/h/film/aldre/abc-vaska-h-textremsa.mp4`.

## Granskningen

Rättat och sett i stillbild:
1. Hästen i samlingen var liten och trängd. Den är lite större (205 mot 195 px). Större går inte: motorn låser ordets plats, och meden täckte *häst*.
2. Borsten nådde aldrig hästens lugg. Älgen hoppar nu upp och drar den över pannan, sedan reser sig håret.
3. Hopprepet blev grimma på en bildruta. Nu träs öglan över mulen och handtagen svingas över nacken.
4. Älgen satt plötsligt på hästen. Nu tar den sats, hoppar och landar på ryggen.
5. `3b` och `4b` var tomma. Nu syns ljudet utanför bild som ljudbågar i kanten.
6. Höstråna på golvet försvann i klippet. De ligger kvar tills höet är packat.
7. Stråna i väskans skarv försvann på en bildruta. De dras in när locket öppnas.
8. Hinken hölls bara av en klöv. Nu når båda.
9. Hopprepets handtag stack fram bakom armen i `1x`. Det ligger nu framför klöven.
10. Rummet krympte i klippet `5a` till `5x`. Samma kamera i båda.

Dessutom: ekots bågar sitter vid hinkens öppning, H fnissar när hinken "svarar", och hinkens handtag svänger upp i kastet i stället för att byta läge på en bildruta.

**Kvar:** armarnas vita kantlinjer slutar tvärt på magen i närbilderna `2y` och `4d`. Det är älgens rigg (`fframes-bok`), som är delad och inte ändras här.

## Inte kontrollerat

- Ingen människa har lyssnat på rösten, ljuden eller mixen (se *Att lyssna efter* i `ljud.md`).
- Rörelserna är bedömda i bildark, inte i spelad film.
- Filmen är bara renderad i 960 × 540.
