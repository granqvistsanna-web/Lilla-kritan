# God natt-mixen, utkast 5: granskning och plan (2026-12-23)

Fil: `godnatt-mix-utkast-5.mp4`, 25:56, −14,5 LUFS, topp −1,4 dBFS.

**Kontrollerat:** alla 16 skarvar (8 bilder per skarv), varje del med en bild var sjätte sekund (Gissa-delarna varannan sekund), ljudnivå per del, korttidsnivå över hela filmen, frysta partier ned till 1,5 s, tystnad, ljushet per sekund, och källfilmernas slut för 056 och 026. Inte gjort: whisper på talet (delarna är oförändrade sedan utkast 4, där det gjordes) och lyssning. Allt om hur det låter är mätt, inte hört.

**Bra som det är:** skarvarna är rena, inga svarta eller tomma bilder mitt i, nya introt och nya kortet ligger rätt, *Blunda, blunda* är skarp i 1080p, bondgården och kaninen slutar på sovande djur.

## Fynd per del

| Tid | Del | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|---|
| 22:50–22:56 | Zebran (026) | Zebran somnar aldrig. Klippet ligger på 230,0 s, då sitter zebran vaken i sängen och gäspar. I källan lägger den sig vid ca 232,5 och sover till ca 242 | Låt bilden gå till ca 241 och ta bort repliken *"Hej då. Vi ses snart."* (234,2) ur ljudet | fel | sett |
| 16:55 | Räven (056) | Räven syns sova ca 0,3 s innan regnbågssvepet tar över. Källan har 7 s sovande räv (183–190). Kvar från utkast 4 | Låt den sovande räven synas 3–4 s, utan *"Hej då! Vi ses snart!"* (183,4) | fel | sett |
| 16:56, 0:54, 4:29, 8:46 | Början på vissa delar | **Rättat 23/12:** topparna på −9 till −10 LUFS är inte kritsvepet (det ligger på ca −33) utan delarnas egna första sekunder: bondgården, kaninen, de två pusslen och räven. Vilket ljud det är har ingen lyssnat efter | Lyssna på början av de delarna i utkast 6; sänk delen med nionde fältet om det stör | förbättring | mätt |
| 22:56–25:49 | Blunda, blunda | Vaggvisan sist är mixens starkaste del (−13,9 LUFS, korttid upp till −10,4). Alla delar lyfts till samma nivå, så mixen trappar inte ner | Lägg de sista delarna lägre: zebran −16, vaggvisan −17 | förbättring | mätt |
| 16:56–18:42 | Pussel 2 | −17,1 LUFS, 2,9 dB under rävens del. Kvar från utkast 4 | Rättas av samma nivå per del | finputs | mätt |
| 0:08–0:54 | Början | Två Gissa i rad före första berättelsen. Kvar från utkast 4 | Se ny ordning nedan | förbättring | sett |
| 16:56–19:06 | Sista tredjedelen | 2 min 10 s ljust papper (pussel och Gissa) mellan räven och zebran. Totalt är 404 s av 1556 ljust papper, 178 s i andra halvan | Flytta pusslet med fåret, hönan och kycklingen till direkt efter bondgården, där djuren kommer ifrån | förbättring | mätt |
| 10:50,7–10:59,1 | Gissa hårborsten | Bilden står i praktiken still i 8,4 s. Kritan som väntar är ljusgul på ljust papper och syns knappt | Mörkare krita i väntläget, och låt borsten röra sig svagt efter att den blivit bild | finputs | sett |
| 0:44,7–0:48,7 och 0:27,0–0:31,0 | Gissa pyjamasen, badkaret | Helt still i 4 s | Svag rörelse (andning eller gupp) | finputs | mätt |
| 13:27,7–13:31 | Blinka | Fryst bild 3,3 s. Avsiktligt (sången spelar klart), ingen åtgärd | | | |
| 18:58,8 | Gissa boken | Topp −1,4 dBFS, gränsen är −1,5 | Försvinner med lägre nivå per del | finputs | mätt |

## Sannas val

1. **Ny ordning (ja, Sanna 2026-12-23).** Berättelserna ligger kvar nyast först. Intro → Gissa badkaret → Bondgården → Gissa kudden → Pussel fåret, hönan, kycklingen → Gissa pyjamasen → Kaninen och stjärnorna → Gissa tandkrämen → Pussel badankan, paraplyet, tandborsten → Gissa hårborsten → Blinka → Gissa sängen → Räven → Gissa boken → Zebran → Blunda, blunda → kort. Efter 13:30 är då bara två korta Gissa ljusa.
2. **Intro och kort i dagsljus.** Introt har blå himmel och sol, och efter vaggvisans svarta slut kommer prenumerera-kortet i samma soliga himmel. En kvällsvariant (nattblå himmel, måne) av båda skulle passa mixen. Det är nytt designarbete.
3. **Dämpat papper.** Gissa och pussel ligger på ljust papper (ljushet ca 210 av 255) mellan nattscener (ca 110). En varm, mörkare ton på pappret i just den här mixen skulle ge jämnare ljus.

## Genomförande

| Steg | Var | Vem |
|---|---|---|
| A. Sovslut för räven och zebran: `kallor/056-sover.mp4` och `kallor/026-sover.mp4` | `kallor/` | subsession, Opus |
| B. `scenmix.sh`: nivå per del och svepljudets nivå per mix, utan att andra mixar ändras | `produktion/youtube/mix/scenmix.sh` | subsession, Opus |
| C. Gissa hårborsten, pyjamasen, badkaret: rörelse i de stilla partierna | `produktion/youtube/shorts/gissa/godnatt/` | subsession, Opus |
| D. `delar.sh` (nya källor, nivåer, ordning om Sanna säger ja), bygga utkast 6, QA, feedbacksidan | `godnatt-mix/` | huvudsessionen, efter A–C |
