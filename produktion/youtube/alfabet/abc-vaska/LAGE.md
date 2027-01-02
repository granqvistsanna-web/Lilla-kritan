# Läget: motorn och K

Uppdateras efter varje delsteg. Senast 2026-12-30 kväll.

## Klart
- Motorn (`motor/`), B på motorn (`b/`) lika med facit (`jamfor.py`: 18 av 18 lika), `MOTORN-KLAR.md`, receptets *Bygget*.
- K: `k/bilder.py` och `k/media/` (karta med mörkare linje, siluetter, kojans kontur), `k/src/film.rs` med alla slag, skämt och ljud. `../packa-k/rost.txt` (61 repliker) och `../packa-k/inspelning.md` (1 667 tecken, sex tagningar). Inget inspelat.

- K: den oberoende granskningen gjord, fynden rättade, QA-raderna tomma, B fortfarande lika (18 av 18). Uppladdad som `ABC-k4` under *Att granska* (4:47, textremsa, ingen röst).

- **T, tröjan (Sannas *"polish tröja animation and improve"* vid 1:12), 27/12:** rörelsen omgjord i `t/src/film.rs`: ärmar och mage böjs som tyg, älgen kastar av sig tröjan (6,42 s in i 2x), fångar den på hoven (7,06 s) och kastar den i väskan. Ny film `t/film/abc-vaska-t-snabb-2.mp4`, uppladdad som `ABC-t4`, punkten avbockad, `qa-film.sh` utan anmärkning. Före/efter: `t/troja-fore-efter.jpg`. Repliker och tider är orörda. Fallet uppifrån i väskbilden (2h) ritas av motorn och är som förut. Inte committat.

- **F, G och H, Sannas tio noteringar 30/12:** nytt grepp i motorn, valbart per bokstav: haken `hel_arm` (`motor/src/lib.rs`) lägger hela armen över saken och klipper den vid kroppens kant (`KROPPSKANT`, `ella-utanfor` i `produktion/fframes-bok/src/ella.rs`). Bara F, G och H slår på den; övriga bokstäver ritas som förut (`jamfor.py` 30/12: 18 av 18 lika). Resten står överst i `../abc-vaska-{f,g,h}/LAGE.md`.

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

## K: Malins röst inlagd 2026-12-28

- De sex tagningarna spelades in kl. 17.34 av inspelningskön (`produktion/ljud-original/roster/alfabet/abc-vaska-k/`), med dagens `../packa-k/rost.txt`: 61 rader, 1 670 tecken. Det är tre tecken över de 1 667 som Sanna godkände 26/12, eftersom rad 27 ändrades 27/12 (*Oj! Vad var det?* → *Nämen! Vad var det?*). Tabellen i `../packa-k/inspelning.md` säger fortfarande 346 tecken för tagning 4, rätt är 349.
- Delade till `assets/ljud/roster/alfabet/abc-vaska-k/` (61 filer, −3 dBFS). Whisper hör manuset i alla; ingen har lyssnat. Lyssna särskilt på 58 *Bokstaven Kå.* och 59 *Koja.* (snittet emellan), 54 *Tack, kritan!* och 57 *God morgon, älgen!*.
- Rösten ligger i filmen genom kroken `rost`, textremsan är borta. Flyttat eller förlängt: `a2`, `3x`, `4b`, `g2`, `g3`, `g4`, `h1` (`python3 motor/rost-tider.py k`).
- Ny förhandsvisning `k/film/abc-vaska-k-rost-snabb.mp4` (4:49), hela filmen omrenderad med motorns rättade skugga i väskan uppifrån (tittat på `1h`: ingen skugga före saken). `qa-film.sh` utan anmärkning, upplagd som `ABC-k4` under Att granska. De förra filmerna ligger i `k/film/aldre/`.
- Kvar: orden i uppräkningarna (`f1`, `h1`, `g5`) kommer med 0,3–0,5 s paus, under 0,6 s, i motorns takt. Ca −20 LUFS. Ingen slutrendering. Inte committat.

Motorn fick kroken `rost` 28/12 (`MOTORN-KLAR.md`), `jamfor.py`: 18 av 18 lika.

- 29/12: älgens stämningsljud inlagda (motorns krok `algljud`), ny förhandsvisning `abc-vaska-k-rost-snabb-2.mp4`, samma längd, `qa-film.sh` utan anmärkning, upplagd som `ABC-k4`. Den förra (bara röst) ligger i `film/aldre/`. Ingen människa har lyssnat på Malins röst. Inte committat.
- 29/12, senare: Sannas två anteckningar rättade i K (älgens hej och svar, korven äts och en till hämtas) och provets nalle och klockgissning inlagda. Ny film `abc-vaska-k-rost-snabb-3.mp4` (5:28), fem repliker som textremsa. Läget står i [`../abc-vaska-k/LAGE.md`](../abc-vaska-k/LAGE.md). Motorn är inte rörd. Inte committat.
- 29/12: **B omgjord, snabbare och mer att gissa** (3:56), upplagd som `ABC-b4`. Hela rösten är inlagd, även de två nya replikerna. Ändringarna står sist i `../packa-b/manus.md`. Motorns facit är nu `b-facit/` (`jamfor.py`); motorns källkod är inte ändrad. Inte committat.

## Greppet: klöven på saken, armen aldrig genom den (2026-12-30/31)

Sanna 30/12: *"all abc väska videos have issues with hand going through items holding"*. Två orsaker: saken ritades framför armen med bara en tonad klöv ovanpå, och greppunkterna låg inne i sakerna, så klöven stack in mitt i dem.

- **Motorn:** kroken `hel_arm` (hela armen ritas en gång till ovanpå saken, utanför kroppskanten, `ella.rs` + `motor/src/lib.rs`) är nu på för **alla** bokstäver (förvalet `true`). Samma kod som F/G/H-sessionen skrev samma dag (grenen `abc-vaska-fgh-feedback-3012`), där förvalet är `false`: vid sammanslagning krockar den raden och raden om `hel_arm` i `MOTORN-KLAR.md`. Behåll `true`.
- **Greppen:** nytt `motor/qa-grepp.py` mäter varje sak i handen (underarm högst 10 %, klöv 45–92 %, smala saker 25 %). Nya grepp + `hand`/`slapp` inskrivna i A, B, D, L, M, N, R, S, T, V (K och P klarade regeln). Alla 60 sakerna i de tolv filmerna: ok.
- **Två egna grepp rättade för hand:** A avokadon som mikrofon (`2x`, klöven under kärnan i nederkanten: `grepp_fram` (248, 562), `MIK` [14, 135, 58]) och M moroten som tandborste (`2x`, moroten nästan vågrät ovanför armen: 369, 512, −3°).
- **Regeln** står i `format/abc-recept-4-packa-vaskan.md` under "Greppet", kommandot i `MOTORN-KLAR.md` steg 5.
- **Förhandsvisningar** (31/12, `--draft`, med röst och stämningsljud, utan slut och ljudnivå från `avslut.sh`): `<b>/film/abc-vaska-<b>-snabb.mp4` för a, b, d, k, l, m, n, p, r, s, t, v, **i den här arbetskopian** (`.claude/worktrees/abc-vaska-hand-clipping-2dec3c`), inte i huvudmappen. Granskade i kontaktark (var sekund i varje slag där älgen håller något) och förstoringar: inget kvar som går genom. Tröjan i T hänger med flit på klöven genom halshålet.
- **Inte gjort:** `avslut.sh`, `qa-film.sh` och feedbacksidan (A, K och S står som klara där, övriga under Att granska, med de gamla filmerna). `jamfor.py`: B skiljer sig nu med flit från `b-facit/` i bilderna där något hålls; facit behöver göras om när greppet är godkänt. F, G, H är inte rörda här; mätta greppförslag till dem som inte är inskrivna: F spö (587, 644), väst (776, 691), båt (420, 360), lampa (549, 302), flaska (524, 493); G gurka (428, 317), gaffel (156, 717), hängmatta (497, 686), grävskopa (438, 565), glasögon (359, 274); H rep (405, 503), sadel (358, 451), bo (670, 189). Inte committat.

## Sannas noter på B och M (2027-01-01)

- **B, 0:45, *banan*:** fel betoning i replik 10 (*BA-nan* i stället för *ba-NAN*). Ny tagning med `Banán` i texten, replik 08–11 bytta. Bilden är orörd. Se `../packa-b/inspelning.md`.
- **M, 3:47, armen vid hjälmens klick (`g5`):** förut försvann älgens egen arm och en lös arm svepte tvärs över magen. Nu går älgens egen högra arm i en båge utanför kroppen upp till hjälmens kant, trycker till och går ner igen (`till_hjalmen` i `m/src/film.rs`). Bara den rörelsen är ändrad; resten av filmen är den godkända, oomrenderad.
- **Kvar:** båda förhandsvisningarna har det gamla greppet (före 30/12). Nästa hela rendering tar med det nya.

## Tom väska från sidan och nytt grepp i åtta filmer (2027-01-02)

Sanna 2/1: *"Nej, tom väska"*. Det som är packat syns bara uppifrån i facken, aldrig från sidan och inte när locket stängs.

- **Koden:** de packade sakerna i sidobilden är borttagna i M (`hemma`, `ute`), V och P (`f2`). Skämten är kvar: melonen som hoppar, vanten som vinkar ur locket, popcornen som skjuter ut. R: armens rot flyttad inåt i `4x`, så att den suddiga armkanten över rosen vid magen (2:16–2:24) är borta. Motorn är inte rörd.
- **Nya förhandsvisningar**, hela filmen omrenderad med nya greppet och upplagd på korten: M (`-3`), B (`-4`), R, L, V, N, D (`-2`), P (`-4`), alla `<b>/film/abc-vaska-<b>-rost-snabb-N.mp4`. De förra ligger i `<b>/film/aldre/`. Tittat på med 6 bilder i sekunden där något hålls, packas och stängs. `qa-film.sh` utan anmärkning. Ljudet jämfört med de förra: samma röst, läten och nivå. D, L, R och V är 0,6 s längre, för att hejdåbilden (`h2`) förlängdes 30/12.
- **Kvar:**
  - R 1:38–1:56: underarmarna tonar ut i en suddig mörk kant på stegen. Behöver ett val: armarna bakom stegen med klövarna över, eller hela armar framför.
  - G och T visar packade saker i väskan från sidan i de filmer som ligger på korten. Inte ändrade.
  - Manusen till V (rad 108) och P (rad 171) beskriver fortfarande saker som syns från sidan.
  - Slutrendering och `avslut.sh` är inte gjorda. Inte committat.

## N filten och V västen (2027-01-02, kväll)

Sannas två noter: N 5:02 *"polish how filt is position on älg when sleeping"* och V 1:15 *"improve how älg wear väst, need to generate image with väst on"*. Motorn är inte rörd.

- **N, filten (`g7` från 4:41 och `h2`):** filten är klippt ur en Flow-bild av sovscenen (`assets/rekvisita/tacket/original/tacket-over-algen.jpeg`, `n/filt.py` → `media/tacke-over.png`). Den följer kroppen från bröstet, ligger över madrasskanten, och mössans spets och tofs ligger ovanpå. Den ritas i `plagget`, i världens mått, räknad tillbaka genom älgens rigg (`figuren` i `n/src/film.rs` är samma räkning som i `ella.rs`; ändras den ena måste den andra följa med). Klövarna under filtens ände är egna bilder (`KLOVAR`), eftersom älgens egna hamnar under filten. Svansen viks in.
- **V, västen (`2x`, 1:07–1:18, enda scenen där älgen har den på sig):** ny Flow-bild av älgen med öppen väst, `assets/karaktarer/algen-ella/klader/reflexvast/` (`original/`, `skript/klipp.py`, `cut/vast-pa.png`). Samma bild hela scenen: framstyckena är sträckta tills knappen flyger, sedan fjädrar de isär. Västen sitter på kroppen och glider inte med när älgen vrider huvudet. Kinderna är dolda i `2x`, de ligger under västens axlar.
- **Filmerna:** `n/film/abc-vaska-n-rost-snabb-3.mp4` och `v/film/abc-vaska-v-rost-snabb-3.mp4`. Bara de ändrade scenerna är renderade och inbytta på nyckelbilder (var 0,8 s) utan omkodning. Resten av bilden och allt ljud är kopierat från `-2`.
