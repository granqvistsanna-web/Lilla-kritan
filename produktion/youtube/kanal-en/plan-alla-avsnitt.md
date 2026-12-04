# Plan: engelska versioner av alla filmer (Tiny Crayon TV)

Skriven 4 dec 2026. Bygger på `oversattning.md` (arbetsgången per sångavsnitt, beslut: svenska figurnamn, amerikansk engelska). Julkalendern (luckorna och 034–036, 038–045, 047, 048, 050, 051) tas inte med (Sanna 4/12).

## Läget

- **Tiny Crayon TV:** 3 uppladdade (005 Pink, 007 Brown, 014 Green), 10 visningar på 3 veckor.
- **Klara men inte uppladdade:** 003 The Bus Comes to Visit, 004 Let's Go Swimming!, 006 The Orange Song (`film/avsnitt-NNN-en.mp4`).
- **Påbörjade:** 001 och 002 har `en/suno.md` (001 också `en/sang.m4a`).

## Vad som går bäst på lilla kritan (visningar 4 dec)

| Video | Visningar | Ålder | Typ |
|---|---|---|---|
| Färgsånger! (mix) | 1,7k | 2 v | mix av färgsånger |
| Sjung, lek och gissa! (mix) | 1,7k | 2 v | mix |
| 031 Borsta tänderna på bondgården | 1k | 13 d | sång |
| 004 Bussen ska bada | 682 | 4 v | sång (**EN klar**) |
| Stor mix: sjung, pussla och gissa | 471 | 8 d | mix |
| 007 Bruna sången | 456 | 3 v | sång (**EN uppe**) |
| 014 Gröna sången | 360 | 3 v | sång (**EN uppe**) |
| 003 Barnsång om bussen | 352 | 4 v | sång (**EN klar**) |
| 019 Rosa sången / 013 Röda sången | 258 / 257 | 3 v | sång |
| 033 Borsta tänderna med dinosaurier | 229 | 2 v | sång |
| Djuren hittar på! (10 sagor, mix) | 205 | 11 d | bilderböcker |
| 023 Björnen tvättar händerna | 196 | 3 v | bilderbok |
| 030 Borsta tänderna – sång | 194 | 2 v | sång |
| Kritans ABC D / E / C / B / A | 184 / 115 / 109 / 96 / 95 | 6 d | ABC (snabbast växande per dag efter mixarna) |
| Tittut med alla djuren (mix) | 172 | 11 d | tittut |
| 054 Lammet badar | 124 | 6 d | bilderbok |

Mönster: mixarna drar mest, sedan sångerna (tandborstning och färger). ABC och de nya bilderböckerna växer snabbt per dag.

## Tre sorters jobb, olika kostnad

1. **Sångavsnitt** – ny engelsk Suno-tagning, bilden tajmas om (`oversattning.md`). Dyrast: en Suno-tagning per avsnitt (se fråga 1) och mest omtajmning.
2. **Bilderböcker och Kritans bok** – ingen musik. Malins repliker på engelska i ElevenLabs v4 med en engelsk röst, `rader.json` tajmas efter de nya filerna, djurljuden är desamma. Billigast per minut.
3. **ABC** – orden måste börja på bokstaven på engelska. A Ape, B Bear, D Dino, E Elephant fungerar; C Citronen fungerar inte (Cat/Car behöver en ny teckning och ny berättelse).

Mixarna kostar nästan inget när avsnitten finns: samma mixbygge med de engelska filmerna.

## Beslut 4 dec: bilderböckerna först

Sanna valde bilderböckerna före sångerna (ingen ny Suno-musik behövs). Sångerna (våg 1 nedan) väntar.

### Recept: en bilderbok på engelska

Tiderna i bilderböckerna räknas ur röstfilernas längd (`storyboard/rader.mjs` mäter med ffprobe → `bygg.mjs` skriver `scener/<scen>/rader.json`), så bilden följer de engelska replikerna nästan av sig själv. Den svenska filmen rörs inte.

1. **Repliker:** skrivs om enligt `engelska-manus.md` (anpassat, inte översatt, Sanna 4/12). `en/rost.txt`, samma namn och nummer som `rost.txt`, en engelsk replik per rad med v4-tagg ([happy], [curious], [warm] …, aldrig [excited]). Korta meningar, samma upprepning. Djuret heter "the lamb", "the bunny", aldrig namnet. "Tack, kritan!" blir "Thank you, Crayon!".
2. **Röst:** `python3 verktyg/eleven-repliker.py <avsnitt>/en/rost.txt assets/ljud/roster/<namn>-en` spelar in Shanny (eleven_v4) **en fil per replik** med grannraderna som sammanhang, trimmar och normaliserar till −3 dBFS. Dela inte en lång tagning: Shanny pausar för kort mellan raderna, så ordslut och suckar klipptes (Sanna 4/12). Kolla sedan med QA:s röstfilskoll (`SPRAK=en`). Korta repliker som slutar på "…" kan klippas av ElevenLabs: skriv "." eller ta repliken ur en hel tagning. "Brrr" kräver `[shivers] Brrrr…`. Fråga före krediter.
3. **Djurljuden** (Sanna 4/12): där djuret säger ett svenskt ord eller ett svenskt läte görs ett nytt engelskt ljud. Kör whisper på varje ljudfil avsnittet använder (`rader.json` → `ljud`), och flagga de som hörs som svenska. Kända:
   - svenska ord: `rav-gullig-1`/`-1b` ("hej!"), `rav-gullig-8..8d` ("hej då!"), `groda-hej`, `groda-hejda`, `kanin-tack`, `vov-ja`, `lamm-ja`, `doktor-hej`, `doktor-hejda`, `doktor-bra`, och `*-hej`/`*-hejda` för kaninen, musen, hunden och Olle (lyssna först);
   - svenska läten: grisens `noff-*` (nöff → oink), grodans `kvak`/`groda-*` (kvak → ribbit), lyssna på `mjau-*`, `vov-*`, `kvack-*` och `ba-*` (bä/baa ligger nära, kanske duger).
   Nya ljud görs med samma ElevenLabs SFX-prompt som originalet (`kanslor.md`, README), med det engelska ordet ("Hi!", "Bye-bye!", "Thank you!", "Oink!", "Ribbit?"). De läggs i en egen mapp med `-en`: `effekter/rav-gullig-en/rav-gullig-en-1.m4a`, samma nummer, så att scenen bara byter mappnamn. Ljudkartan och README får raderna.
4. **Ordtider:** tider inne i replikerna (t.ex. 054:s `BORTA_T`, `SKUTT`) mäts om med whisper på de engelska filerna.
5. **Scenen** (054 är förlagan): ordtiderna samlas i `ORD` i `rader.mjs` (svenska och engelska), `EN=1 node …/storyboard/bygg.mjs` skriver bara `rader-en.json`. Förut: `rader.mjs`/`bygg.mjs` får `--en` (läser `en/rost.txt`, `roster/<avsnitt>-en/`, skriver `rader-en.json`); scenens `index.html` läser `rader-en.json`, de engelska röstfilerna och `-en`-ljuden när `?en` är satt. `scener/render.mjs --en` finns redan (filerna får `-en`).
6. **Intro och slut:** engelska bilderboksintrot finns: `produktion/youtube/bilderbok-intro/intro-en.mp4` (*Animal Days!*, Shanny, `./render.sh en`). `prenumerera-en.mp4` finns. `film/satt-ihop.sh --en` → `film/avsnitt-NNN-en.mp4` (054 är förlagan).
7. **QA och feedback:** `--snabb` först, sedan `qa-film.sh`, upp på feedbacksidan, slutrendering i molnet på Sannas ja.
8. **Miniatyr och text:** `miniatyrer`-skillen (engelsk bild), `en/youtube.md`.

### Ordning (efter visningar per dag, julkalendern borta)

| # | Avsnitt | Visningar | Varför |
|---|---|---|---|
| 1 | **054 Lammet badar** (pilot) | 124 på 6 d | bäst per dag, nyaste koden (`rader.json`, `render.mjs --en`), lammets ljud är nästan ordlösa: receptet provas utan ljudbyten |
| 2 | 055 Räven borstar tänderna | 53 på 3 d | provar ljudbytet (rävens svenska "hej"/"hej då") |
| 3 | 060 Kaninen går på pottan | 47 på 3 d | `kanin-tack` |
| 4 | 052 Zebran klär på sig | 44 på 1 d | |
| 5 | 057 Katten tvättar händerna | 34 på 1 d | `mjau-*` |
| 6 | 059 Räven plockar blåbär | 41 på 3 d | rävljuden redan gjorda i nr 2 |
| 7 | 056 Räven går och lägger sig | 52 på 6 d | |
| 8 | 023 Björnen tvättar händerna | 196 på 3 v | äldre kod, kolla tajmningen först |
| 9 | 046 Kaninen går till doktorn | 64 på 11 d | doktorns ord |
| 10 | 020 Grisen badar | 64 på 3 v | `noff-*` → oink, äldst |
| sen | 053, 058, 061, 021, 022, 024, 026–029, Kritans bok 062–069 | | |

Mixen *Djuren hittar på!* (205 visningar) görs på engelska när de tio finns.

Arbetssätt: piloten görs först i en session och receptet rättas efter den. Sedan en session per avsnitt.

## Ordning för resten

**Våg 0 – gratis, nu**
- Ladda upp 003, 004 och 006 på Tiny Crayon TV (spellistor enligt `kanal.md`).

**Våg 1 – det som går bäst + första engelska mixen**
- 031 Brush Your Teeth on the Farm, 030 Brush Your Teeth, 033 Brush Your Teeth with Dinosaurs → mix *Brush Your Teeth Songs*.
- 013 The Red Song, 011 The Yellow Song, 019 (rosa favoritfärg) → med 005, 006, 007, 014 blir det mixen *Color Songs* (motsvarar 1,7k-mixen).

**Våg 2 – bilderböcker (ingen musik)**
- 023 Bear Washes His Hands, 054 Lamb Takes a Bath, 055 Fox Brushes Teeth, 046 Bunny Goes to the Doctor, 020 Pig Takes a Bath, 052, 056, 057, 059, 060 → mix motsvarande *Djuren hittar på!*.
- Ordet "bunny", "lamb" osv., aldrig namnen (regeln gäller engelska också).

**Våg 3 – ABC**
- A, B, D, E på engelska; C görs om (ny bokstav-berättelse).

**Våg 4 – resten**
- Kritans bok (062–069), tittut, övriga färgsånger (008, 012, 070, 071), 021, 022, 024, 026–029, 053, 058, 061.
- 015 Bä, bä vita lamm, 016 Blinka lilla stjärna och 017 Mors lilla Olle sist eller inte alls: svenska visor, och egna nya texter till kända melodier går emot reglerna.

## Arbetssätt

- En session per avsnitt (som förut). Den svenska filmen rörs aldrig; engelska ligger i `en/` och `*-en.mp4`.
- Varje avsnitt: engelsk text/repliker → (Suno eller ElevenLabs) → `en/rader` → `--snabb` → feedbacksidan → slutrendering i molnet → miniatyr (`miniatyrer`-skillen, `-en`) → `en/youtube.md` → uppladdning.

## Frågor till Sanna

1. ~~Suno-kostnaden.~~ **Beslutat 4/12: bilderböckerna först**, sångerna väntar.
2. ~~Engelsk röst.~~ **Beslutat 4/12: Shanny** (`qlnUbSLa6XkXV9pK52QP`, Shanny - Kids American Storyteller), eleven_v4, stability 0,5, similarity 0,75. Proven med Clara och Gabby ligger i `rost-prov/`. Shanny tappade "Mmm" i provet: kolla ljud som "Mmm", "Ooh" och "Brrr" i varje tagning.
4. ~~Serienamnet på engelska.~~ **Beslutat 4/12: *Animal Days!*** (förut *The Animals Get Busy!*, för lång) (bilderboksintrot och mixen motsvarande *Djuren hittar på!*).
3. **Samma kanal eller Tiny Crayon TV?** Tiny Crayon TV har nästan inga visningar. Alternativet är engelska ljudspår på de svenska videorna (YouTubes flerspråkiga ljud), om det går att slå på för kanalen – inte kollat än.
