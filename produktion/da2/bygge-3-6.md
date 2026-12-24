# Dinoland 3–6: byggplanen (2026-12-24)

Gemensam brief för de fyra avsnittssessionerna. Samordnas av sessionen *Dinoland episodes 3-6*. Receptet står i [format/dinoland.md](../../format/dinoland.md), varje avsnitts berättelse i sitt `manus.md`. Här står bara det som är gemensamt för bygget.

## Uppdraget, med Sannas ord (24/12 kl. 00.30)

> ask me no further questions just work as long as you can without me or asking permission on lilla kritan. lets build and create dinoland ep 3-6. make a plan, work in sections, subsessions. OK to use eleven labs for record and images when needed. aim for stunnng visuals and great fun story. add charm and high quality animations.

Och strax efter: *"for example we need bushes in images"* och *"look at the latest criques of scripts and polish if needed"*.

**Det betyder:**

- **Ställ inga frågor till Sanna och vänta inte på godkännanden.** Där manuset säger *"Sanna väljer"* eller *"väntar på Sannas ja"* gäller valen under *Val gjorda åt Sanna* nedan. Vid tvekan: välj det som ligger närmast receptet och hennes tidigare ord, skriv upp valet i avsnittets README, och gå vidare.
- **ElevenLabs får användas** till Malins röst och till bilder av saker och platser, inom budgeten nedan. Raden *"Inget genereras innan Sanna har sagt ja"* i manusen är därmed besvarad.
- **Saker i bild ska vara riktiga bilder, inte former ritade i kod.** Buskarna, bladen, molnen, blomman, stenen: kritmålade bilder i filmens stil. Kodritade platshållare från stillbildsproven byts ut.
- **Målet är en film att vara stolt över:** vacker bild, en rolig och tydlig berättelse, charm, och rörelse av hög kvalitet. Hellre en scen färre som är riktigt bra än allt halvbra.

## Läget

| # | Mapp | Manus | Byggt hittills |
|---|---|---|---|
| 3 | `dinon-gommer-sig/` | manus 2: manus 1 godkänt av Sanna, putsat av kritikern (2 repliker, 7 bilder) | stillbildsprov av poser och buskmått (`gom-prov.js`) |
| 4 | `dinorna-gungar/` | utkast, putsat av kritikern | stillbildsprov av gungan (`gung-prov.js`) |
| 5 | `dinon-vill-bada/` | manus 1 och vattnet godkända av Sanna, dammen i stället för fotspåret, putsat av kritikern | stillbildsprov av vattnet och dammen (`vatten-prov.js`) |
| 6 | `god-natt-dinon/` | utkast, putsat av kritikern | stillbildsprov av kvällsljuset (`ljus-prov.js`) |

Samordnaren läste alla fyra kritikerrapporterna och de putsade manusen i följd 24/12 kl. 00.45. Replikerna står kvar som kritikerna lämnade dem: inget behövde ändras till. **Manuset i varje mapp är det som gäller.** Hittar du under bygget en replik som inte stämmer med bilden: ändra repliken före inspelningen, skriv upp det, och spela in alla repliker i en tagning.

## Val gjorda åt Sanna (Claudes val, visas för henne i efterhand)

| Avsnitt | Val |
|---|---|
| alla | Namnen i manusen gäller: *Dinon gömmer sig*, *Dinorna gungar*, *Dinon vill bada*, *God natt, dinon* |
| 3 | Manus 2 gäller, med de nya replikerna `b09` och `b12`. Buskarna, de lösa löven, bladbakgrunden (2:32) och det höga gräset görs som bilder |
| 4 | Gunget provas i båda takterna (0,5 Hz ±6,5° och 1 Hz ±4°) och den som ser bäst ut väljs, 0,5 Hz om de är lika. Den ledsna stunden är kvar. Den gula blomman är med, större och med egen närbild (1:45). Runda stenen, barken, det kluvna träet, blomman och en viktsten görs som bilder |
| 5 | Tankebubblan är med. Molnen får finnas på himlen (kritans teckningar, ett i taget). Nysningen är kvar. Molnen, den spruckna jorden och bubblan görs som bilder, övriga om budgeten räcker |
| 6 | Kvällen djupnar: guld i akt 1, rosa i akt 2, violett i akt 3 (variant C). Prova först omfärgningen i `ljus-prov.js` mot målade fonder och välj det vackraste. **De som sover syns** (Sanna 24/12: *"keep visible sleepers in episode 6"*): i de färdiga sovbilderna (2:17, 2:35, 2:53, 3:00, 3:38) ligger dinorna synliga på sidan på bladet och blundar helt, med huvudet på kudden och täcket över kroppen, som i högra kolumnen i `stills/prov/sheet.jpg`. Kupolen är ingen reserv för de bilderna; den är bara bladet som faller över den sittande lilla dinon 2:07–2:12. Ingen lägger sig i bild: rakt klipp till färdig bild. Rosa dinons gäspning och nysning görs som ljudeffekter om inget befintligt ljud passar. Kortet efter filmen ligger i nivå med filmens sista minut |

## Arbetsgången per avsnitt

Stegen i [format/dinoland.md](../../format/dinoland.md) (*Så arbetar vi*), utan stoppen för godkännande. Bedöm varje steg själv, med stillbilder och bildremsor, innan nästa.

1. **Proven som står kvar** under *Prov före animeringen* i manuset. Gör dem, titta på bilderna, rätta mått och poser. Mät lilla dinons rigg där manuset säger det.
2. **Bilderna i ElevenLabs** (se nedan), frilagda, med kontur ur `verktyg/kontur.py` så att kritan ritar samma form som saken. In i scenen i stället för platshållarna. Nya stillbilder: ser saken ut att höra hemma på ängen bredvid palmen och stenarna?
3. **Rösten:** `rost.txt` ur manusets replikblock, en tagning med `verktyg/eleven-tagning.py` (v4, en känslotagg per replik), delad med `verktyg/dela-tagning.py` till `rost/<id>.m4a`, längderna till `rost-langd.json`. Kontroll: whisper mot manuset, inget avklippt ord, ingen replik som låter annorlunda än de andra. Högst en omtagning av hela, sedan bara de repliker som måste (i en gemensam tagning).
4. **Filmen:** `index.html` + `film.js` som i avsnitt 2 (`dinon-sitter-fast/`): basen `../dinon-sitter-fast/bas.html` laddas och `film.js` läggs in vid `/*FILM*/`, tidslinjen räknas ur `rost-langd.json`. Ta maskineriet (hoppbanor, `sag`, `lj`, scenlistan, kamerorna, kritan, ljudplanen, introt med *Dinoland* och *Avsnitt N*, kritringen, prenumerera-kortet) ur avsnitt 2:s `film.js` och skriv avsnittets eget.
5. **Grov hel film** med röst och effekter: en egen `rendera-snabb.sh` efter avsnitt 2:s (960 × 540, 15 bilder/s, ljudnivå som avsnitt 1).
6. **Egen granskning, minst två rundor.** Se hela filmen som bildkarta och lyssna på den som text (whisper). Rätta, rendera bara det som ändrats när det går, och se om helheten.
7. **Finputs:** de svåraste rörelserna i 30 bilder/s. Se *Kvalitet* nedan.
8. **README.md** i mappen som avsnitt 2:s: filer, rattar, kommandon, gjorda val, och ärligt vad som inte är kontrollerat.

Klart är avsnittet när en hel film med röst, ljud, intro, kritring och kort ligger i mappen som `<mapp>-snabb.mp4`, kontrollerna nedan är tomma eller förklarade, och README är skriven. Slutrendering i 1920 × 1080, miniatyr och YouTube-text görs inte nu.

## Kvalitet: det Sanna har bett om

**Vacker bild**
- Sakerna är kritmålade bilder med mjukt djup (inte platta, inte detaljerade): få stora former, svag vaxkrita, samma familj som palmen och stenarna i avsnitt 1.
- Varje kort har skugga vid sin nederkant. En varm ljuspöl där det händer. Ingenting svävar.
- Samma färg på en sak i filmen, i kritans teckning och senare i miniatyren.
- Varje utsnitt är komponerat: figuren stor, huvudet fritt från stammar och kanter, plats i bilden åt det håll hon tittar.

**Rolig och tydlig berättelse**
- Barnet ser först. Vänta 1–2 s innan Malin säger det.
- Handlingen först, Malin 0,6–1,5 s efter. Dinon reagerar före henne. Ingen replik i en annan eller ovanpå ett tydligt dinoläte: mät det ur ljudplanen.
- Varje händelse får ett reaktionsslag: en närbild med båda ögonen, en blinkning, ett läte.

**Charm**
- Små svar i världen: löv som singlar, damm, stänk, en blomma som böjs, grästuvor som svajar, trollsländan som tittar på. Små: för mycket syns direkt.
- Ögon och svans lever hela tiden. Ingen står helt still i mer än 3 s (i avsnitt 6: andningen syns alltid).
- Ljud till allt som rör något annat, med rätt tyngd per figur.

**Rörelse av hög kvalitet** (reglerna i receptet, de här bryts oftast)
- Ingen snurrar på stället, inga fötter glider, inga scener där de bara går till sina platser. Rakt klipp i första hand.
- Sats före varje hopp, kroppen aldrig stel i luften, landningen fjädrar.
- Fast takt på svans, gung och tuggor. Nästa rörelse börjar där den förra slutade.
- Inget går genom något: en tass ligger på saken, inte i den. Titta på 6 bilder/s runt varje kontakt.
- Raka klipp, aldrig zoom eller glidning utom i introt. Två nästan lika utsnitt efter varandra ser ut som ett hack.

**Kontroller före rapport**
- `bash verktyg/qa-film.sh <film>`: raderna tomma efter kolon, eller förklarade.
- Avsnitt 2:s `rorelsekoll.mjs` (glidkoll och huvudkoll) anpassad till filmen, och `strip.mjs` för täta bildremsor utan rendering.
- Repliker i varandra, ur `window.LJUD` och filernas längd.
- Whisper på hela filmen mot manuset.

## ElevenLabs

- **Nyckeln:** `eval "$(grep -E '^export ELEVENLABS_API_KEY=' ~/.zshrc | tail -1)"`. Skriv aldrig ut den.
- **Bilder:** mönstret i `produktion/youtube/kritans-resa-hjaltar-elevenlabs/gen.py` (API `v1/flows/image`, ca 250 krediter per bild, referensbilder skickas med). Kopiera skriptet till avsnittets mapp eller kör det med en egen `jobb.json`. Skicka alltid med filmens egna bilder som stilreferens (`stenar-till-frukten/kritig/palm.png`, `sten2-gra.png`, `bakgrund.jpg`). Prompterna står i manuset under *Bilder att göra i ElevenLabs*. Stryk *"no outlines"* om saken då skiljer sig från palmen och stenarna, som har en tunn kritkontur. Skriv inte *flat* eller *no shading*. Original i `<mapp>/bilder/original/`, frilagda i `<mapp>/bilder/`.
- **Budget:** högst **6 000 krediter per avsnitt** för röst, bilder och ljudeffekter tillsammans (röst ca 2 200 tecken per hel tagning, bild ca 250). Saldot var 44 783 krediter 24/12 kl. 00.40, det delas med nattens språkinspelningar och fylls på 28/12. Skriv upp varje körning i README. Tar budgeten slut: gör resten av bilderna i Flow (`mcp__flow__*`) eller behåll platshållaren och skriv upp det.
- **Ljudeffekter:** leta först i `assets/ljud/effekter/` (README där) och på Openverse. Nya effekter bara där inget passar, utan ord i prompten. **Ingen ny musik.**

## Det som är delat mellan sessionerna

- **Ändra aldrig** `dinon-sitter-fast/` (avsnitt 2 är under granskning i andra sessioner), `stenar-till-frukten/` eller `format/`. Läs dem, kopiera ur dem.
- **Skriv bara i din egen avsnittsmapp**, plus nya ljud under `assets/ljud/effekter/<namn>/` med en rad i README där (läs om filen precis före du skriver, lägg bara till rader).
- **Högst två tunga jobb på datorn:** varje rendering går genom `bash verktyg/rendera-plats.sh <kommando>`. Stillbilder och bildremsor också, när de är fler än en handfull. Avbryt en rendering som blivit inaktuell. Från kl. 02.00 kör nattplanen ett eget tungt jobb: räkna med kö.
- **Inga commits, ingen push, inget på YouTube, inget på feedbacksidan.** Samordnaren lägger upp filmerna där när de är granskade.
- Design, bildval, manus och granskning stannar på Opus. Mekaniska steg (klippa ljud, dela tagningar, köra kontroller) får gå till en Sonnet-subagent med tydlig brief.

## Rapporten

När ett avsnitt är klart, eller om du kör fast: sluta turen med en kort rapport. Vad som är klart och kontrollerat (med filnamn), vad som inte är det, valen du gjorde i stället för att fråga, använda ElevenLabs-krediter, och de tre saker du själv skulle putsa härnäst.
