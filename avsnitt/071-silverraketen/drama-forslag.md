# 071 Silversången – förslag på dramatik, uttryck och effekter (2026-12-03)

Granskat: `film/avsnitt-071-grovklipp.mp4` (3:02,7, byggd 16:27, efter feedbacken 15:10) på kontaktark 2 bilder/s för hela filmen och 4–6 bilder/s för månscenen (`racet-manen/`), lyftet, landningen och slutet. Läst: README, `plan-silverracet.md`, `rader.txt`, `granskning-dramatik.md` (2/12), `format/fargsang-v2.md` och minnena om reaktionstid, bilden på orden, lugn rörelse, flytande dans och premium-finputs.

**Tider:** filmtid (m:ss,s) och sångtid (s…). Filmtid = sångtid + 8,7.

**Det som redan är bra och inte ska röras:** starten har muller, huk och lämnar bilden (D1 från 2/12 är gjord), halsbandet har sken och strålar, katten går ut och in bakom raketen utan klipp, planeten dansar i 09c, samlingen är lugn. Discot har Sanna gått igenom flera gånger och lämnas.

**Vad filmen saknar:** upptäckterna kommer utan förväntan. Kistan är redan på väg upp när bilden klipper dit, rymdvarelserna står uppe en halv sekund efter att hålet syns, och grävandet har ingen vändning. Rymdvarelserna försvinner ur berättelsen efter mellanspelet, fast de är filmens roligaste nya figurer. Förslagen nedan lägger till förväntan och reaktion i de luckor som redan finns. Inget flyttar sången, inget gör rörelserna snabbare.

## Förslagen

| # | Filmtid (sångtid) | Vad | Scenfil | Insats | Bygger |
|---|---|---|---|---|---|
| 1 | 1:02,0–1:04,0 (s53,3–55,3) | Tittut ur hålet | `racet-manen/scen.js` | liten | ja |
| 2 | 0:55,0–0:56,3 (s46,3–47,6) | Gropen lyser före kistan | `racet-manen/scen.js` | liten–medel | ja |
| 3 | 0:52,4–0:55,0 (s43,7–46,3) | Letandet: sten, sten, glimt | `racet-manen/scen.js` | liten | ja |
| 4 | 2:38,3–2:44,5 (s149,6–155,8) | Rymdvarelserna vinkar hej då från planeten | `slutet/scen.js` | liten–medel | ja |
| 5 | 0:48,5–0:50,0 (s39,8–41,3) | Silvervågen när raketen landar | `racet-manen/scen.js` | liten | ja |
| 6 | 1:04,0–1:07,5 (s55,3–58,8) | Den blyga och den modiga | `racet-manen/scen.js` | liten | ja, med 1 |
| 7 | 1:29,4–1:38,3 (s80,7–89,6) | Snällt missöde: kulan rullar iväg | `racet-manen/scen.js` DEL 2 | medel | ja |
| 8 | 0:34,1 · 1:14,0 · 2:08,9 (s25,4 · 65,3 · 120,2) | "Supersnabba": fartknuff | `resan/`, `refrang2/`, `slutet/` | medel | nej |
| 9 | 1:22,0–1:24,6 (s73,3–75,9) | Stjärnfall på "hej, hej, hej" | `refrang2/scen.js` | liten | ja |
| 10 | 2:47,5–2:54,6 (s158,8–165,9) | Hemkomsten: vännerna ser raketen komma | `racet-start/scen.js` DEL 2 | liten–medel | nej |
| 11 | 1:13,2–1:14,0 (s64,5–65,3) | Rymdvarelserna vinkar av raketen | `racet-manen/scen.js` | liten | nej |
| 12 | hela rymden | Stjärnor i tre djup | `varld.js` | medel | nej |
| 13 | 0:45,1 (s36,4) | Planeten gör entré | `resan/scen.js` | liten | nej |

### 1. Tittut ur hålet (byggs)
**Nu:** frågan "Kan du hitta silver?" (s52,0) ligger över en vid bild där hålet är några pixlar stort. Hålet bubblar s53,2, men det syns inte. Närbilden på hålet börjar s54,1, och rymdvarelserna står uppe s54,85.
**Förslag:** närbilden på hålet börjar s53,3, när frågan är sjungen. Två antennkulor sticker upp över kanten och vickar (s53,4). Den mintgröna tittar upp med bara ögonen, ser sig om och dyker ner igen (s53,7–54,2). På "Titta, aliens!" (s54,3) kommer båda upp, som nu.
**Varför:** tittut är den lek målgruppen kan bäst, och barnet hinner gissa innan svaret sjungs. Det är samma form som "fråga, paus, svar" i receptet, och bilden ligger på ordet.

### 2. Gropen lyser före kistan (byggs)
**Nu:** glimten i kratern (s46,3) är två små gnistor i en vid bild, 1,3 s före "Titta, smycken!". Nästa bild börjar med kistan redan på väg upp.
**Förslag:** på glimten klipper bilden till halvnära på katten och gropen (ny bild 7c2, s46,3–47,6). Ett mjukt silversken stiger ur gropen och växer, tre fyra småstenar darrar på kanten, och katten spetsar öronen, lutar sig fram och gör stora ögon. Sedan reser sig kistan på ordet, som nu.
**Varför:** förväntan före fyndet, med kattens ansikte stort nog att läsas i en telefon. Skenet är samma silversken som bakom halsbandet, så det känns igen. Inget blinkar.

### 3. Letandet: sten, sten, glimt (byggs)
**Nu:** katten gräver tre tag i takt med samma glada min, och varje tag ger damm och småsten.
**Förslag:** första taget (s43,75) ger en vanlig grå sten som hoppar upp och landar bredvid. Katten tittar på den, öronen sjunker lite: inte silver. Andra taget (s44,86), samma sak, en sten till. Tredje taget (s45,97) ger glimten. Stenarna ligger kvar bredvid gropen.
**Varför:** tre försök med svaret på det tredje är den minsta berättelse som finns, och den ger kattens ansikte tre olika lägen i stället för ett. Frågan "Kan du hitta silver?" sjungs precis över det andra försöket.

### 4. Rymdvarelserna vinkar hej då från planeten (byggs)
**Nu:** "Hej då, silver planet!" visar raketen och planeten. Planeten blinkar och katten vinkar. Rymdvarelserna har inte synts sedan mellanspelet.
**Förslag:** de två rymdvarelserna tittar upp bakom planetens överkant på "Hej då" (s149,8) och vinkar med antennerna på "planet" (s151,0) och på andra "Hej då!" (s154,1), den lila en aning senare.
**Varför:** vännerna från planeten får ett avslut, och "hej då" får någon att säga det till. Det är samma grepp som hunden och ugglan som vinkar hemma.

### 5. Silvervågen när raketen landar (byggs)
**Nu:** raketen landar med studs, rökpuffar och en liten knyck i kameran på ekot "Silver planet!".
**Förslag:** när fenorna tar mark (s39,85) rullar en våg av små silverglimtar ut över marken från raketen åt höger, 1,2 s, och klingar av.
**Varför:** planeten visar att den är av silver i samma ögonblick som ordet sjungs. Det är filmens första bild av silvret vi ska leta efter.

### 6. Den blyga och den modiga (byggs med 1)
**Nu:** rymdvarelserna rör sig nästan likadant, 0,3 s isär.
**Förslag:** den mintgröna är modig (kommer först, vinkar stort). Den lila är blyg: kommer upp till hälften, tittar på katten, och reser sig helt först när den gröna har vinkat (s55,6). (Rodnaden i halvbilden efteråt byggdes inte: den kräver en ny parameter i rymdvarelsens ritkod.)
**Varför:** två figurer som beter sig olika är lättare att tycka om än två likadana, och blyg som blir modig är en känsla små barn känner igen.

### 7. Snällt missöde: kulan rullar iväg (byggs)
Mellanspelet skrevs om i dag, så det här byggs inte utan ja. Förslag: när rymdvarelserna kommer upp med discokulan på huvudena (s84,5) tappar de den. Kulan rullar sakta mot katten, rymdvarelserna gör o-mun, katten stoppar den med tassen (s85,6) och puttar tillbaka den. De knycker upp den som nu (s87,55). Receptet: reaktion, paus, kompis löser, glad. Det kostar kattens jubel i halvbild (s86,2), som får bli kortare.

### 8. "Supersnabba": fartknuff (förslag)
På första ordet i varje refräng: raketen hukar ett slag och skjuter fram, stjärnorna dras ut till streck i 0,6 s och katten trycks bakåt i fönstret med stora ögon och börjar skratta. Samma bild i alla tre refrängerna, så att ordet "supersnabba" får en egen rörelse. Risken är att det blir hektiskt, så det bör provas i en refräng först.

### 9. Stjärnfall på "hej, hej, hej" (byggs)
I refräng 2, när katten vinkar: ett stjärnfall drar över himlen bakom månen på sista "hej" och katten följer det med blicken. En effekt, en gång.

### 10. Hemkomsten: vännerna ser raketen komma (förslag)
Landningen börjar med hunden och ugglan som redan står och väntar. Förslag: de står vända åt varsitt håll, ugglan hör raketen först och tittar upp, puffar till hunden, och båda hoppar till när raketen syns. Efter landningen visar katten halsbandet, det glimmar till och hunden lutar sig fram. Landningen är 7,1 s och redan tät, så det kräver att vinkandet kortas.

### 11. Rymdvarelserna vinkar av raketen (förslag)
När raketen lyfter från planeten (s64,5) följer kameran raketen och rymdvarelserna är utanför bild. Förslag: en vidare bild i lyftet, där de står kvar i hålet och vinkar med antennerna medan raketen stiger.

### 12. Stjärnor i tre djup (förslag)
Stjärnhimlen är ett lager. Med tre lager som rör sig olika fort när kameran åker (bakersta 20 %, mellersta 50 %, främsta 100 %) får resan djup utan att något nytt ritas. Det rör `varld.js` och därmed alla rymdbilder, så det bör göras i en egen omgång och jämföras bild för bild.

### 13. Planeten gör entré (förslag)
På "Till en silver planet!" glider planeten in liten uppe till höger. Förslag: den blinkar till och ringen får en glimt som löper ett varv på ordet "silver".

## Byggt 2026-12-03 (förhandsvisning, `--snabb`)

| # | Filmtid | Så blev det |
|---|---|---|
| 5 | 0:48,6–0:50,2 | Tretton silverglimtar rullar ut över marken från raketen när den landar, med ett svagt glitterljud. |
| 3 | 0:52,4–0:55,0 | Den halvnära bilden på katten står kvar över alla tre tagen (den vida bilden 0:53,7–0:56,3 utgick). Tag ett och två ger var sin gråsten som hoppar upp och blir liggande till höger i kratern. Katten följer stenen med blicken och öronen sjunker lite. |
| 2 | 0:55,0–0:56,3 | Ny bild 7c2, närmare katten och gropen: ett silversken och fem strålar stiger ur gropen, stenarna darrar, katten gör stora ögon. Sedan kistan som förut. |
| 1 + 6 | 1:02,0–1:04,6 | Närbilden på hålet börjar 0,8 s tidigare. Hålet bubblar, antennerna sticker upp, den mintgröna tittar upp med ögonen mot katten och dyker ner. På "Titta, aliens!" kommer den mintgröna upp. Den lila tittar upp till ögonen på "aliens" och reser sig helt på ekot, där båda vinkar. |
| 4 | 2:38,5–2:42,7 | Rymdvarelserna reser sig bakom planetens överkant på "Hej då", den mintgröna först, och vinkar med antennerna. Efter närbilden på katten står de kvar med glada ögon och ett kort babbel. De är små (skala 0,74) för att antennerna ska ha luft till bildens överkant. |
| 7 | 1:33,5–1:36,7 | Rymdvarelserna kommer upp med kulan 0,6 s tidigare, skuttar av glädje och tappar den (1:33,5). Den flyger i en båge över den mintgrönas antenner och landar mellan kistan och hålet (1:34,1) med en liten puff, rullar framför kistan och stannar vid katten (1:34,9). Katten stoppar den med foten i stället för tassen, eftersom kistan står mellan katten och hålet och katten skulle luta sig rakt in i den. Katten tittar på rymdvarelserna och sparkar tillbaka kulan (1:35,3) i en hög båge, som först går ut åt höger förbi tassen och sedan rakt ner på deras huvuden. Svansen svänger in bakom kroppen under sparken så att kulan går fri. De nickar upp den som förut (1:36,2–1:36,7). Kattens jubel i halvbild utgick. |
| 9 | 1:24,2–1:25,2 | På sista "hej" drar ett stjärnfall snett ner över himlen mellan raketen och månen och försvinner bakom månen, ca 1 s, mjukt in och ut. Katten öppnar ögonen och följer det med blicken medan den vinkar. Ett svagt tindra-ljud. |

Ändrade filer: `scener/racet-manen/scen.js`, `scener/slutet/scen.js`, `scener/refrang2/scen.js` (9). Versionerna före ligger inte i repot (ocommittat arbete från feedbackomgången 15:10 låg i samma filer), så ändringarna är märkta med "Dramatik 2026-12-03" och "drama-forslag" i koden.
