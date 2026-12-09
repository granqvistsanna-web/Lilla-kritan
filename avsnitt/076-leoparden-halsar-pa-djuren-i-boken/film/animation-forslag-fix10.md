# 076 – förslag på animationen efter fix 9

Granskning av `film/forhandsvisning-076-9.mp4` (scenen 4:58 + prenumerera), täta bilder 6 per sekund runt varje rörelse. Bara förslag: inget är ändrat, renderat eller committat.

- **Radnummer** gäller fix 9 (commit `1755d25b6`). Huvudsessionen ändrar samma filer i fix 10, så leta på namnet (konstanten eller funktionen) om raden har flyttat.
- **Kontaktbilder** (6 bilder per punkt) ligger i `/private/tmp/claude-501/s/522714642780/scratchpad/kontakt/`, en fil per punkt med samma nummer.
- **Utelämnat**, eftersom det redan ingår i fix 10: staketet 0:19, morötterna i korgen 0:23, korgen i tassen 0:25, replikerna vid 0:15, 0:42 och 1:06, tittut 2:05 och kattungen som sitter 4:15.
- **Husets beslut gäller alla förslag**: ingen line boil eller rörligt kritkorn, ingen figur snurrar, lugn rörelse, vinkarmen bakom kroppen, inga kodarmar och inget korn per sak.

---

### 1. Pinnen går genom hunden, 2:43–3:01 (viktigast)
**Så ser det ut:** Leoparden håller pinnen vågrätt åt höger i höjd med hundens huvud, så kvistarna ligger över hundens öron och nos i nästan 20 sekunder (2:44–2:50, 2:55–2:58). I närbilden 2:47 skär pinnen rakt genom hundens huvud. Vid 2:53, när hunden kommer tillbaka, täcker dess huvud leopardens ben.
**I koden:** `scener/boken/boken.js:672` (`hall = v3(pos.x + 0.11, SIDA + 0.17, pos.z)`), vinkeln `r = 0.35` i `pinnen()` på rad 534, `FOTTER3` på rad 366 och `HEM3` på rad 367.
**Förslag:**
- Håll pinnen nästan lodrät, som en fackla: `r` från 0,35 till ca 1,3 på rad 534, och vinkeln i början av kastet på rad 536 på samma sätt. Lägg också hållplatsen lite högre, `SIDA + 0.2`.
- Flytta `FOTTER3` till `L3[0] + 0.22`. Då hamnar hundens huvud bredvid leoparden när den lägger pinnen, inte över hennes ben.
**Kontaktbild:** `01-pinnen-genom-hunden.jpg`

### 2. Katterna går igenom varandra när de kommer in, 4:10–4:13
**Så ser det ut:** Den gråa kattungen går genom den orangea, och den svarta går genom både den orangea och den gråa. Det beror på att den som går sist startar längst till vänster men ska längst till höger, så den hinner ikapp och går om de andra. I samma rad hamnar den svarta utanför högerkanten vid 4:12–4:15.
**I koden:** `storyboard/rader.mjs:158` (`KATT_IN`: `a = 0.1 + 0.15 * i` och startpunkten `-1.6 - 0.12 * i`) och `scener/boken/boken.js:433–436`.
**Förslag:**
- Vänd ordningen så att den som ska längst bort går först: ku3, sedan ku2, ku1 och katten sist, till exempel `a = 0.1 + 0.45 * (3 - i)` och samma start `-1.6` för alla. Då går ingen om någon.
- Lägg Malins *"…kom också!"* först när den sista har stannat. Nu kommer den vid 2,4 s, medan ku3 går till 4,4 s. Det hänger ihop med fix 10:s kattunge som sätter sig.
- **Samma sak vid 1:54,8:** den svarta kattungen smyger bakom ku1 och ku2 så tätt att huvudena överlappar (`boken.js:351`). Låt första punkten i vägen gå 0,06 längre bak (`BALZ - 0.04`) innan den svänger mot balen.
**Kontaktbild:** `02-katterna-gar-om.jpg` och `02b-svarta-kattungen.jpg`

### 3. Leoparden går rakt genom kattungarna när hon går ut, 2:11,5–2:13
**Så ser det ut:** På väg ut till höger (v2) går hon i samma djup som kattungarna (z 0,18–0,24 mot 0,14–0,2) och kliver över både katten och ku2. Katterna reagerar inte heller när hon vinkar hej då.
**I koden:** `scener/boken/boken.js:593–594` (`UTV.v2` går ut till `[1.75, fr[1] + 0.06]`) och katternas positioner i `KATTER2` på rad 332.
**Förslag:**
- Låt v2 gå ut framför katterna: målet `[1.75, 0.34]` bara för v2.
- Ge katten och kattungarna en `nicka(st, t, S('v2') + 0.4)` i `djurNu` (efter rad 461), så att de svarar på vinkningen.
**Kontaktbild:** `03-leo-genom-kattungarna.jpg`

### 4. Hundens putt syns inte, och leopardens svans ligger över hundens ansikte, 2:31–2:43
**Så ser det ut:** Hunden står bakom leoparden (z 0,16 mot 0,22), och hennes svanskrull ligger över hundens ansikte i 12 sekunder. Själva putten med nosen är bara 0,025 i sidled och syns inte. Leoparden reagerar inte heller.
**I koden:** `scener/boken/boken.js:371` (hunden till `[0.14, 0.16]`) och `boken.js:475` (`x -= 0.025`). Platsen står också i `storyboard/rader.mjs:222`.
**Förslag:**
- Ställ hunden framför svansen, till exempel `[0.2, 0.27]`.
- Gör putten tydlig: först en ansats, där hunden drar sig bakåt 0,02, och sedan 0,05 fram mot henne.
- Låt leoparden reagera med blicken ner mot hunden och ett litet `glad`-hopp 0,3 s efter putten (lägg tiden i `REAK`, rad 621).
**Kontaktbild:** `04-svansen-over-hunden.jpg`

### 5. Tredje kastet syns inte, och hunden dyker upp jättestor, 3:01,6–3:04
**Så ser det ut:** I vyn `trag` står leoparden halvt utanför högerkanten, så kastet syns inte (pinnen kommer in ovanifrån). Hunden springer i en båge nära kameran (z 0,38) och glider in stor nere till höger, framför leoparden.
**I koden:** `storyboard/uppslaget.js:188` (`trag` vid x −0,48) och hundens väg i `scener/boken/boken.js:387` (`[0.02, 0.38]`, `[-0.3, 0.36]`).
**Förslag:**
- Flytta vyn `trag` till x ca −0,33, med fov 32, så att både dammen och leoparden syns hela.
- Lägg bågen på z 0,3 i stället för 0,38/0,36.
**Kontaktbild:** `05-tredje-kastet.jpg`

### 6. Åsnan syns bara som en öronspets, 3:36–3:46
**Så ser det ut:** När Malin säger *"Oj! Där är åsnan!"* och *"Vill åsnan inte komma ut?"* syns bara en orörlig öronspets i springan i tio sekunder. Huvudet ligger under nedre halvdörren, så skakningen på huvudet (rad 490) syns aldrig. För små barn är det svårt att se att det är en åsna.
**I koden:** `scener/boken/boken.js:426–427` (åsnans `smyg`-vägar i dörren med lyft 0) och öppningen i `DORRTID.ho` på rad 403.
**Förslag:**
- Lyft åsnan 0,06 under rad 29 (`[ASNA_IN, 0.06, Z_STALL]` i den första `smyg`-vägen), så att ögonen och mulen syns ovanför nedre dörren. Den är ändå klippt i hålet, så det syns inte att hon står högre.
- Sänk henne till 0,02 när hon backar in i rad 30, så att bara öronen syns kvar, som i manus.
- Ge öronen en ryckning på varje *i-a* (se punkt 7).
**Kontaktbild:** `06-asnan-bara-ora.jpg`

### 7. Djurens öron rör sig nästan aldrig
**Så ser det ut:** Öronen svajar bara ±2°, så de ser stilla ut, även när djuret själv låter och när Malin hälsar. Det syns tydligast på åsnan (3:36), hunden (2:24) och kattungarna när de mjauar en i taget (1:44–1:49). Blinkningarna finns.
**I koden:** `stall0` i `scener/boken/boken.js:289` (`oron: [2 * sin…, -2 * sin…]`) och `djurNu` efter rad 456, där munnen sätts.
**Förslag:**
- Låt öronen följa djurets eget ljud: `st.oron = st.oron.map((o, i) => o + (i ? -1 : 1) * 12 * Math.min(1, 2 * st.mu))`.
- Lägg till ett litet öronryck (8–10°, 0,25 s) ungefär var sjätte sekund i `stall0`, förskjutet med `fas`.
- Det är lugnt och utan studs, och det gäller alla djur på en gång.
**Kontaktbild:** `07-oron-stilla.jpg`

### 8. Leoparden står halvt utanför bilden i långa stillbilder, 0:28,8–0:42,5 och 1:56–2:05
**Så ser det ut:** I *"Hör du?"* och gisspausen vid stallet (13 s) är hon avskuren på mitten i högerkanten, och kameran glider in så att hon skärs ännu mer. Vid höbalen (15c, 15d) står hon på samma sätt i vänsterkanten. Vid 2:20–2:26 sticker bara hennes svans in i vänsterkanten.
**I koden:** `scener/boken/boken.js:802–803` (`stall1N` och `stall1Nara` riktade mot `STALL1[0]`) och `boken.js:806` (`gomma`, x 0,15).
**Förslag:** Välj för varje vy om hon ska vara med hel eller inte alls:
- `stall1N`: flytta målet till x ca −0,17, så att hon står hel till höger om stallet och kan lyssna (förslaget). Annars x ca −0,33, så att bara stallet syns.
- `gomma`: flytta 0,08 åt höger, så att hon försvinner ur bild och höbalen hamnar i mitten.
**Kontaktbild:** `08-leo-halv-i-kanten.jpg`

### 9. Hästens huvud trycks mot leopardens huvud, 0:46,5–0:52,5
**Så ser det ut:** Hästen går fram till korgen och stannar med mulen mot leopardens hatt och öra i sex sekunder, innan moroten finns.
**I koden:** `scener/boken/boken.js:412` och `415` (`ATA1`, `HAST_ATA`), vägen på rad 417 och `sankMat` på rad 501.
**Förslag:**
- Låt hästen stanna 0,07 längre till vänster (`HAST_ATA[0] - 0.07`).
- Låt den kliva fram de 0,07 när den sänker huvudet mot moroten. Lägg `x += 0.07 * sk[0]` där `sankMat` används (rad 501), så att den går fram till moroten i stället för att stå ihop med leoparden från början.
**Kontaktbild:** `09-hast-mot-leo.jpg`

### 10. Räkningen: katten står utanför vänsterkanten, 4:15–4:29
**Så ser det ut:** I helbilden `alla` står katten (talet 4) halvt utanför bilden, och hennes siffra hamnar i kanten. Längst ner är 15 % av bilden bokens kant.
**I koden:** `scener/boken/boken.js:793` (`U.VY.alla`) och `KATTER4.katt` på rad 432.
**Förslag:**
- Ändra vyn till `[v3(-0.05, 0.46, 2.55), v3(-0.05, 0.24, -0.05), 33]`: lite mer åt vänster, lite vidare och målet lägre, så att mindre av kanten syns.
- Kontrollera att hästens siffra 1 fortfarande ryms till höger.
**Kontaktbild:** `10-rakningen-katten-i-kanten.jpg`

### 11. Andra kastet landar i hundkojans dörröppning, 2:58–2:59,5
**Så ser det ut:** Pinnen snurrar ner lodrätt framför kojans svarta öppning, så det ser ut som att den åker in i kojan. Hunden ställer sig framför kojan och skärs av bildens högerkant när den tar pinnen.
**I koden:** `P2 = [0.74, 0, 0.02]` i `scener/boken/boken.js:375` (kojan står vid x 0,78).
**Förslag:**
- Lägg `P2` på gräset till vänster om kojan, till exempel `[0.6, 0, 0.12]`. Det är fortfarande längre än första kastet, så *"lite längre kast"* stämmer.
- Låt pinnens vridning i luften sluta nästan vågrätt.
**Kontaktbild:** `11-andra-kastet-kojan.jpg`

### 12. Hunden står med nosen i vattenskålen, 2:23,5–2:31
**Så ser det ut:** Hunden kommer ut och stannar med munnen precis vid skålen, så det ser ut som att den står i skålen.
**I koden:** Vägen ut till `[0.5, 0.06]` i `scener/boken/boken.js:369` och nästa rads start på rad 370. Skålen står på rad 53 (`0.42, -0.1`).
**Förslag:** Låt hunden stanna vid `[0.6, 0.1]` och ändra startpunkten på rad 370 på samma sätt. Ett annat sätt är att flytta skålen till x 0,3, vid stubben.
**Kontaktbild:** `12-hunden-vid-skalen.jpg`

### 13. Hunden och leoparden går ut genom varandra, 3:13,5–3:15
**Så ser det ut:** Hunden börjar till vänster om leoparden men går fortare och i samma djup (z 0,3 mot 0,28), så den går om henne genom hennes ben.
**I koden:** `scener/boken/boken.js:392` (hunden till `[1.9, L3[1] + 0.08]` från `SV3 + 1.4`) och leopardens väg i `UTV.v3` på rad 593.
**Förslag:** Låt hunden gå ut bakom henne, med en mellanpunkt på z 0,12 (`[VID3, [VID3[0] + 0.1, 0.12], [1.9, 0.12]]`). Hon ska fortfarande synas gå bredvid honom, bara längre bak.
**Kontaktbild:** `13-hund-och-leo-ut-v3.jpg`

### 14. *"En katt!"* kommer samtidigt som katten landar, 1:26,6
**Så ser det ut:** Katten landar vid S12 + 1,6 och Malin börjar på exakt samma tid. Blinkningen och nicken (+1,7 till +1,9) kommer mitt i repliken. Husets regel är rörelsen först och Malin 0,4–0,8 s efter.
**I koden:** `storyboard/rader.mjs:196` (`M('13', 1.6)`, `d: 1.6 + …`) och nicken i `scener/boken/boken.js:459`.
**Förslag:** Lägg Malin på 2,1 och förläng raden med 0,5 s, så att katten landar, blinkar, nickar och mjauar innan Malin säger något.
**Kontaktbild:** `14-katten-landar-malin.jpg`

### 15. Gnäggets krumelurer stiger ur taket och ser ut som "zzz", 0:29–0:42
**Så ser det ut:** I närbilden av stallet börjar krumelurerna vid takåsen och försvinner genast ur bildens överkant. Tre små vågor över ett tak kan läsas som att någon sover.
**I koden:** `HORR['08h']` i `scener/boken/boken.js:692–693` (startar vid `HV1[3] + 0.03`) och stigningen `(20 + 110 * u) * sk` på rad 699, som blir för hög i närbild.
**Förslag:**
- Låt dem börja mitt i den vänstra dörren (`(HV1[2] + HV1[3]) / 2`).
- Begränsa `sk` (till exempel `Math.min(sk, 1.2)`), så att de stiger lika högt i bild i närbild som i 075.
- Gör en krumelur per ljud och vinkla dem lite åt sidan, så att de inte ser ut som en rad "z".
**Kontaktbild:** `15-krumelurer-tak.jpg`

---

**Det här ser bra ut och bör behållas:** katten och kattungarna ut genom kattluckan (luckan vickar först och slår igen), hästen som går ut och kameran som följer den, att hästen och åsnan äter med smulor och nickar, hästen som travar in med *"Klippeti-klopp"*, vinkningen hej då och slutet framför boken.
