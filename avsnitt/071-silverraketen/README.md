# Avsnitt 071 – Silversången (Silverraketen)

Färgsång v2 (`format/fargsang-v2.md`): katten åker silverraketen upp genom tre himlar till månen och hem igen, och hittar sked, ring och raketen. Planen: [plan.md](plan.md) (Regi v1). Storyboarden: [storyboard-v2/storyboard.md](storyboard-v2/storyboard.md).

## Tider

Tre tidsbaser, som i 013 och 012:

- **Sångtid**: tid i `sang.m4a`, sedan 2026-12-03 Sannas tagning **"Supersnabba Silver Raket"** (2:54,0, oklippt, prompt v6 i `suno.md`). Orden i [rader.txt](rader.txt). Scenerna är skrivna i Silverracets sångtid (3:07,4, `aldre/sang-silversangen.m4a`) och görs om till den nya i `scener/ny-sang.js` (refräng 2, mellanspelet, discot, slutet, landningen, kritirisen) eller i scenens egna konstanter (ritintrot, kullen, cockpit, resan, månen = vers 2, outrot). Tabellen nedan har de gamla tiderna; de nya står i [plan-silverracet.md](plan-silverracet.md).
- **Avsnittstid = sångtid + 8,7** (sångintrot 8,7 s; förspelet spelar under ritintrot, som 008, 2026-12-02; förut + 19,3). Storyboardtabellen är i avsnittstid.
- **Filmtid** = avsnittstid (inget klipps bort i satt-ihop, som i 012).
- **Scentid** (stillbilder): ritintrot 0 = introts slut (avsnittstid 8,7); `scener/cockpit/` 0 = sångtid 22,3; `scener/resan/` 0 = sångtid 23,8 (avsnittstid 43,1).

Räkna om Sannas filmtid till sångtid (− 8,7) innan du letar i koden.

## Scenerna

| Mapp | Storyboard | Sångtid | Status |
|---|---|---|---|
| `scener/kritan-ritar/` | 01a–01c | före sången (10,6 s) | förhandsvisning 2026-12-02. Malins repliker är inte inspelade: scenen hoppar över filer som saknas |
| `scener/cockpit/` | 03d (inne i raketen, Tre, två, ett) | 22,3–23,8 | förhandsvisning 2026-12-02, inget fönster (Sanna 2026-12-02) |
| `scener/resan/` | 03e–04e (motorn tänds, lyftet, refräng 1) | 23,8–41,0 | förhandsvisning 2026-12-02 |
| `scener/kullen/` (DEL 1), `kullen/landning/` (DEL 3), samma `kullen/scen.js`; `kullen/hemma/` (DEL 2) är **ersatt av `scener/manen/`** | 02a–03c (hålet, katten tittar upp, kawaiiögon 1 av 3, in bakom raketen, huvudet i fönstret) · 10b–10c (landningen, katten går ut bakom raketen) | 10,6–22,3 · 163,0–173,0 | förhandsvisning 2026-12-02. Raketen i mitten (RS 1,05), djuren mindre (327 px) bredvid (Sanna 2026-12-02). I början är katten ensam (370 px, hunden och ugglan borttagna, Sanna 2026-12-02); de finns bara i landningen. Katten går in och ut bakom raketen (`byggBak`/`kattBak`/`kattGar` i `kullen/scen.js`, klippt under fenorna) och syns i fönstret; ingen lucka (Sanna 2026-12-02). Zoomen: `zSkott`/`zTopp`/`zOppna`/`zLugn` ur `varld.js`. Skeden, ringen och filten är ritade i kod tills det finns bilder. 03e (motorn) ligger i resan |
| `scener/manen/` (DEL 4 i `kullen/scen.js`) | 05a–05g på månen (Sanna 2026-12-02): landningen, katten ensam i rymdhjälm skuttar ut med en filtrulle, rullar ut filten, koppen med skeden; skeden blänker på "blank", glitter i kratern, katten pekar, ringasken öppnas i kratern och stenen gnistrar på "glittrar" (inga klistermärken på "sked" och "ring"), reaktionen, katten skuttar över koppen till kratern och sätter ringen på högertassen (05f–05g, Sanna 2026-12-02; `ringTass` i `kullen/saker.js`, ringen sitter kvar resten av filmen), hårt klipp till refräng 2 på 63,36 | 41,0–63,36 | förhandsvisning 2026-12-02. Månytan (`bakgrunder/manytan.md`), hjälmen, filten, koppen och asken i kod. Ersätter `kullen/hemma/` (Vad är silver? på kullen) |
| `scener/discot/` | 07f–08m (matchklippet måne → kula, silverdiscot, hårt klipp på 119,4) | 87,2–119,4 (scentid 0 = sångtid 87,2) | förhandsvisning 2026-12-02. Feedback 2 dec kväll: djuren 530 px (solot 1,4), platt silvervägg utan strimmor och rena geometriska golvrutor (`lager/disco.py`), käglorna 0,7 som 013; omgjord efter 013 Röda sångens disco (Sanna: "no moon window and more similar to red disco style"). Rummet: `lager/disco.py` → `lager/disco-silver.jpg` (013:s `disco-rod.png` omfärgat till silver: vägg #C9D0D8 / #AEB7C2 / #8E98A6 med lodräta blänk, rutigt silvergolv med glans, kobolt i hörnen och listen; Sanna 2026-12-02 "can disco bg be more silver"). Matchklippet: mörk kant runt kulan de första 0,35 s. Kulan (960, 128, r 76), käglorna, fläckarna, stjärnregnet och dansmärket (`discot/dansmarke.js`, en liten katt) i kod. Figurerna 460 px höga på rad (350 / 960 / 1570, fötterna 985), solona som egna bilder (zoom 1,3, djuret ensamt mitt i bild). Takten i discot: 1,6304 + n × 0,54989 (librosa). Matchklippet: kameran står nära kulan (mitt (960, 520), radie 300 i bild, 40°/s, vinkeln 0 på klippet) och drar ut till helbild 87,35–88,35 |
| `scener/slutet/` | 09a–10a (sista refrängen, ringen av silverstjärnor, månen, samlingen, frysningen, Hej då månen, ner hem och silverspåret) | 119,4–163,0 (scentid 0 = sångtid 119,4) | förhandsvisning 2026-12-02. Orden ur whisper ord för ord: sked 135,45, ring 139,95, raket 143,15, "glittrar så" 148,0–149,7. Samlingen 133,4–145,45: raketen med katten i halvbild till vänster hela tiden, märket stort i mitten, bara märken (inga riktiga saker bredvid, Sanna 2026-12-02), katten tittar upp med öppen mun på varje ord och efter varje sak ett klipp på 1 s till kattens förvånade ansikte; ringens märke är en stor silverring med sten; märkena flyger till raden uppe (x 640/960/1280, y 150). Fasta, närmare utsnitt, högst en kamerarörelse per rad. 09b: stjärnringen passerar med månen bakom, 09h: närbild när katten vinkar i fönstret, sedan blinkar månen. Effekterna toppar ca −21 till −22 dB i `slutet-effekter.wav` (märkena, glittret på orden, frysningen). Dramatikgranskningen (2026-12-02): 09a börjar i kobolt; en stor stjärnring kommer ovanifrån, raketen flyger igenom på "åka" och ringen lämnar via kanterna; 09g samma halvnära med märkena hela i raden (radie 12 %), litet hopp 146,8 och frysning mitt i det stora hoppet 148,0–149,0 med ett ding; 09h helbild med månen först, närbild på vinken 153,34–154,44; 10a närmare än helbilden och en jämn nedfärd 155,84–159,9 till kullen med hunden och ugglan små som vinkar, raketen svänger åt vänster och skjuter iväg med silverspåret. Silverspåret: `slutet/silverspar.js` (som 008:s cykelsvep) växer ur raketen medan den syns och åt samma håll som den åker, täcker hela bilden på 163,0, och `kullen/landning/` öppnar det med samma fil. Raketens märke: `lager/marke-raket.png` (fönstret ifyllt) |
| `scener/stjarndansen/` | 07a–07e (stjärndansen i mellanspelet, rymden vid månen) | 75,6–87,2 (scentid 0 = sångtid 75,6) | förhandsvisning 2026-12-02. **Bara dans, inget missöde** (Sanna 2026-12-02: "1.27 no issue jsut dance, gets to rushed right now"; missödets kod ligger kvar men tiderna står på 999). Fem silverstjärnor (`stjarnhimlen-saker/stjarna-2.png`, ansikten i kod) i rad till höger om raketen, en tänds per slag (135–139), våg 139 och 148, mjuka snurrar längs raden 142 och 146 (åt andra hållet), flytande dans i takt (lk-figur 3c). Sex bilder, klipp på slagen: närbild stjärna 1–2 (75,6), närbild 3–4 (137), helbild (140), närbild 2–3 (145), katten glad och klappar (150, klapp 152–153), månen (153): blinkar 86,6, skimmer 86,6–87,2 (disco-skimmer), raketen ur bild, växer till (960, 520), radie 300, rot = 40 × (NU − 87,2) på klippet, uppmätt (961, 521) r 300 (Flow-månen). Effekterna toppar ca −20 till −24 dB (3 ms fadeIn; tindra-3/4; mjau-glad ur `produktion/ljud-original/effekter/mjau-ny/`, `assets/ljud/effekter/mjau-glad/*.m4a` är bara ett klick). Plinget på matchklippet ligger i discots ljud. Takten som discot (1,6304 + n × 0,54989) |
| `scener/kritiris/` | 10d (närbild på katten på kullen, kritirisen runt ansiktet, stjärnglimt, svart) | 173,0–176,5 (scentid 0 = sångtid 173,0) | förhandsvisning 2026-12-02. Laddar `kullen/scen.js` (DEL 3, samma kod som landningen) och byter bara kameran, så att kullen, raketen och katten står precis som i landningens slut; katten vänder sig mot tittaren 173,1–173,6. Närbild zoom 3,5 kring (469, 714), ansiktet (469, 686) i världen. Irisen: `kritiris()` i `varld.js` (012:s), 1250 → 300 173,5–174,3 med ytan (r²) i en mjuk kurva (M19), står, → 0 174,9–175,3; glimten (013:s) tänds 174,4 uppe till höger och glider in. 1,2 s svart (med kortets början högst 1,5 s, granskningen 15). Flyttas katten i `kullen/scen.js` måste `NX/NY/ANSIKTE` mätas om |
| prenumerera-kortet | 11a | 176,5–182,6 (kortat till 6,1 s, precis efter att kortets iris slutit sig; M20) | `produktion/youtube/prenumerera/prenumerera.mp4` (6,7 s), sången spelar under, läggs in i satt-ihop som i 012 |
| `scener/outro/` | 11b (fasta outrot med dagens teckning) | 182,6–191,6, 9,0 s (scentid 0 = sångtid 182,6; rörelserna räknas från 183,5) | förhandsvisning 2026-12-02. Som 012:s outro: irisen öppnar sig på papperet med raketen ur ritintrot (`papper.js` `raketBild()`), hunden, katten och ugglan tittar upp vid nederkanten och vinkar på "Hej då, hej då!" (184,3), raketen lyfter rakt upp och ut (scentid 2,55), LILLA KRITAN (introts bokstäver) i silver poppar fram från mitten när raketen har passerat raden, alla jublar, introts svep i silver (012:s `svepInBla` med `papper.js`-färgerna) täcker bilden från scentid 6,3 till sångens slut |
| refräng 2 | 06 | | inte byggt |

Delat: `scener/varld.js` (hjälparna, riggarna, raketen med katten, remsan, kameran, molnen), `scener/papper.js` (raketen på papperet och hålet), `scener/render.mjs` (från 012).

```bash
python3 avsnitt/071-silverraketen/lager/raket.py               # raketen: urklipp, vit kant, fönstret genomskinligt
python3 avsnitt/071-silverraketen/lager/remsa.py               # remsan: himlen kobolt → rosa → rymd i kod
node avsnitt/071-silverraketen/scener/render.mjs avsnitt/071-silverraketen/scener/resan --snabb
node avsnitt/071-silverraketen/scener/render.mjs avsnitt/071-silverraketen/scener/resan 1 4 9 13   # stillbilder i scentid
```

## Feedback 2026-12-02 23:36 (grovklippet)
- Kullen och landningen: bara ljusblå himmel och vit mark, inga träd (`lager/remsa.py`).
- Cockpit: fönstret borta. Resan: molnbandet ersatt av tre stora moln med luckor (två framför raketen, ett bakom).
- Månscenen två slag längre (till sångtid 64,464, närbilden på ringen) och en kritövergång (b, silver) in i refräng 2, som börjar 64,464.
- Discot: större djur, renare rum i 013:s stil (se raden ovan). Slutet: glesare glitterregn och stjärnring (8 stjärnor); 09c börjar med raketen och månen där 09b slutar och drar ut till helbilden i stället för ett hårt hopp.

## Feedback 2026-12-03 14:20
- Refräng 2: ingen hjälm inne i raketen (`refrang2/scen.js`).
- Discot som 012 Blå sångens disco i silver: 012:s `disco-bla.png` färgad till silver i kod, sex breda käglor och vita fläckar, djuren 495 px (385 / 1025 / 1575, fötterna 1000), solot 1,32. Dansmärket på neutral ljus platta (#ECEAE5) med skiffergrå motiv.
- Samlingen: märkena mitt i bild mot stjärnhimlen, ingen planet och ingen raket; raden glider till mitten och växer när alla tre sitter. Klippen mellan märkena är `scener/cockpit-dans/` (katten dansar i takt inne i raketen, halsbandet på), inklippt i `film/satt-ihop.sh` (slutet 16,33–17,31 och 25,06–26,97 → `slutet/slutet-dans.mp4`).
- Månen 0:50/1:12 (spaden, in i raketen utan övergång) och flaggan 2:55 görs i sessionen "071: QA-fixar på månen och kullen".

## Feedback 2026-12-03 15:10 (renderingen 14:55)
- 0:30 cockpit: siffermärkena 3 · 2 · 1 neutrala, ljus platta #ECEAE5 och skiffergrå siffror (som dansmärket).
- 0:50 och 1:13 månen: katten går ut och in bakom raketen utan klipp (som på kullen; `RK.bak` i `racet-manen/scen.js`, klippt under fenorna, spaden följer med bakom skrovet). Ut: dyker ner i fönstret 40,25, skuttar fram bakom raketens högra sida 40,55–41,85 medan kameran glider från raketen (zoom 1,1, knyck på landningen) till 7b. In: skuttar bakom raketen 62,75–63,85, kameran följer, huvudet dyker upp i fönstret utan hjälm 63,95, lyfter 64,5. 7l finns inte längre.
- 1:11 raketen större (RS 0,88, förut 0,72) och 7j nära på raketen (zoom 1,32).
- 1:59 discot: blandningen vid klockhoppet (ny sångtid 110,7) 1,1 s i stället för 0,5 s.
- 2:11 silverregnbågen i fem silvertoner. 2:15 sista refrängens 09a 18 % längre ut.
- 2:12 och 2:22: dansen i raketen ligger nu i 09a2 (närbilden på fönstret), inte inklippt i samlingen. Samlingen är en lugn bild utan zoomknyckar och börjar 126,95 (ingen tom stjärnhimmel efter 09c).

## Dramatik 2026-12-03 (förhandsvisning, `--snabb`)
Förslagen och vad som byggdes står i `drama-forslag.md` (13 förslag, 8 byggda). Ändrat i `racet-manen/scen.js`, `slutet/scen.js` och `refrang2/scen.js`:
- 0:48,6 landningen: silverglimtar rullar ut över marken från raketen (`LAND.k`), svagt glitterljud.
- 0:52,4–0:55,0 grävandet: den vida bilden 7c är borta, 7b2 står kvar över alla tre tagen. Tag ett och två ger var sin gråsten (`grav()`), katten följer stenen med blicken (`nej`).
- 0:55,0–0:56,3 ny bild 7c2: silversken och strålar ur gropen före kistan (`gropSken` i `#glod`), tindra-ljud.
- 1:02,0 närbilden på hålet (7g) börjar 53,3 i stället för 54,1: bubblor, antenner, den mintgröna tittar upp och dyker ner (`KIK`). Den lila är blyg och reser sig helt först på ekot (`BLYG`).
- 1:24,2–1:25,2 refräng 2 (förslag 9): ett stjärnfall på sista "hej", bakom månen och fritt från raketen (`stjarnfall()` i `#rokbak`, `STJF`, mätt i skärmens mått `SF`), katten följer det med öppna ögon, svagt tindra-ljud.
- 1:33,5–1:36,7 mellanspelet (förslag 7): rymdvarelserna tappar kulan (`TAPP`), den landar mellan kistan och hålet (`NEDSLAG`, `RULL[0]` 1875), rullar framför kistan till katten, som stoppar den med foten (`STOPP`, `FOT`) och sparkar tillbaka den (`SPARK`) i en båge ut åt höger och ner på huvudena (`bKula`); svansen svänger in bakom kroppen under sparken. Kattens jubel i halvbild (8d) utgick.
- 2:38,5–2:42,7 bild 09h: rymdvarelserna reser sig bakom planeten och vinkar hej då (`#alienhej`, går på `window.NYT`), kort babbel 2:41,2.
- Ny raket (Sanna 2026-12-03, "new more sleek rocket in flow", "i dont want the sparkles on it", "Use version 3"): `raket-sleek-utan-glitter-3.jpeg` (Flow, bildprompter.md 5b), utklippt med `lager/raket.py` i samma storlek som förut (608 × 825, fönstret (302,7, 399,1) r 113). `RAKET` i `varld.js`, `papper.js`, ritintrots `DETALJ`, konturen och `marke-raket.png` är uppdaterade; `silverglans.js` ritar inga glimtar längre. Äggraketen ligger i `assets/rekvisita/silverraketen/cut/aldre/`.

## Feedback 2026-12-03 17:25 (renderingen med sleek raket)
- 0:40 resan 04b: månen hoppar upp ett steg och växer på varje "Upp" (29,92 · 30,48 · 31,03), ler stort på "månen" (`UPPS`, `M_ORD` i `resan/scen.js`).
- 0:47 kortare kritövergång resan → månen: fart 0,6 (1,26 s i stället för 2,1 s), fjärde fältet i `DELAR` i `film/satt-ihop.sh`; kritdragsljudet följer med (atempo).
- 0:50 två stora skutt i månens tyngd (150 px, huk och studs) när katten kommer ut bakom raketen (`UTX`, `landUt` i `racet-manen/scen.js`).
- 0:58 halsbandet mindre när det svävar (KS × 1,08, förut 1,4), glansen bakom krymper med.
- 1:33 rymdvarelserna putsade (`alienSvg` i `kullen/saker.js`): ringarna överlappar till en mjuk kropp, tjockare antenner, kulan utan förskjuten dubbelkontur.
- 1:57 discot: klappen på det sjungna "klapp" (rad 2 och 4 låg ett halvslag sent; `KLAPP_C`).
- Dansen mjukare (Sanna "improve dancing more fluid and smooth"): discot 36 px gung, luta 2 + boj 3,5, öron och svans 0,4 slag efter; dansen i raketen (`cockpit-dans/dans.js`) armarna turas om i fyra slag, 56° ± 6°, in och ut på ett slag (förut −40° → 85° varje slag).
- 2:54 ugglan vinkar med yttervingen (bort från hunden) med `vinkMjuk` och vänder sig mot tittaren. 2:55 alla tre hoppar av glädje två gånger (`GLADHOPP` i `racet-start/scen.js`), in i kritirisen.

## Feedback 2026-12-03 21:28 (renderingen 21:28)
- 0:29 raketen: ett mjukt glanssvep (ett brett och ett smalt band) var åttonde takt i alla scener, fasen så att ett svep går mitt över raketen på 0:29 (`silverglans.js`, `glans()` i `varld.js`); svepet på ordet "raket" som förut.
- 1:03 rymdvarelserna: tunnare vit kant (`andel` 0,0045 i `racet-manen` och `slutet` #alienhej; gruppens ram tog med kropparna under hålet, så kanten blev ca 20 px i närbilden) och en glimt med ett ljust svep på huvudets blänk var 2,6 s (`glimtHuvud` i `kullen/saker.js`).
- 2:19 planeten: ljus kant uppe till vänster, mörkare nere till höger och ett glanssvep över klotet var 3,6 s (`planetGlans` i `varld.js`).

## QA 2026-12-03 kväll (klipp, övergångar och zoom)
- Kullen 0:18–0:29: 02b–03b en enda bild, kameran glider ut till raketen på "raket" och in igen före kawaiiögonen (förut klipp fram och tillbaka 4 gånger).
- Månen 1:06: 7i fortsätter 7h:s utsnitt och glider ut (förut hoppklipp mellan nästan samma utsnitt).
- Discot: helbilderna åker långsamt in 1,006 → 1,07 (räknat i den nya sångtiden, så att klockhoppet 110,7 inte ger ett zoomhopp).
- Samlingen: långsam inåkning och svaj (stjärnhimlen glider bakom märkena) och en glimt när varje märke landar, mitt i bild och i raden.
- 09h: närbilden 09hN (två korta klipp, raketen avkapad) är en mjuk inåkning till hela raketen med lågan på vinken och ut igen.
- Nerfärden hem: fartstreck och tre moln vid sidorna som susar förbi (`hemfart` i `slutet/scen.js`).
- QA del 2 (samma kväll): resan 04b/04d hela raketen i sidled och nosen i bild (1,6–1,8 i stället för 2,0–2,4, åkningen 04c → 04d landar i 04d:s början); 7j "Titta, raketen!" panorerar från 7i till raketen, katten och kistan (förut bara den tomma raketen) och 7k börjar där; 9d hela raketen i sidled; 9e planeten hel i bild; mellanspelet 8b och 8c2 katten hel, 8c bara hålet (zoom 3,0); kritövergång (b, silver, fart 0,6) mellan kullen och cockpit i `film/satt-ihop.sh`.
