# 019 engelska: bilden i sångens egen tid (2026-12-12)

Sannas feedback: *"needs qa overall to better work for eng"* (0:50) och *"video is sometimes slowed down and speed up, needs better flow"* (0:58).

**Orsaken:** den engelska filmen var den svenska scenen, omräknad genom en tidskarta med 52 par i `rader.txt`. Mellan paren gick allt (bilen, hoppen, molnen, kameran, dansen) mellan **0,42 och 2,74 gånger** den rätta farten, och farten bytte på varje rad. Vid 0:57–1:06 i filmen gick bilden 1,7–2,0 gånger för fort, strax före 0,57. Bilden följde dessutom den svenska texten ("som ett glassberg"), inte "yummy pink ice cream".

**Nu:** `scener-en/index.html` är en egen scen där allt går i 1:1. Ingen tidskarta, inget `setpts`. Dansen, bilens gung och glassarna följer den engelska takten (100 bpm, slaget 0,5994 s). Den svenska scenen är orörd. Filmtid = sångtid + 23,3 s.

| Sångtid | Sjungs | Fart förut | Bild nu | Åtgärd |
|---|---|---|---|---|
| −12–0 | (Shanny) | 1,0 | Kritan ritar blomman | oförändrad |
| 0–16,4 | förspel, Pink, pink, pink | 0,9–1,0 | Bilen kör, fjärilen flyger runt, musen skuttar på varje "pink" | skutten på de engelska slagen |
| 18,9–22,9 | Look right here. What do you see? | 0,7–1,3 | Bilen bromsar mjukt, musen pekar på blomman | bromsar 17,0–19,8 |
| 22,9–25,3 | A pink flower (Ooh, ooh!) | 2,7 | Nära på blomman, den skuttar på "ooh, ooh" | närbild 22,5–25,9 i rätt fart |
| 25,3–33 | And one more. Pink flowers everywhere. Hooray! | 0,5–2,0 | Blomma två på "more", sedan blommor längs hela vägen, armarna upp på båda "hooray" | flyttat till orden |
| 33,4–35,8 | Pink, pink, my favorite color | 1,7 | Nära: musen på glassberget med en rosa glass, öppnar ögonen | glassen är ny i bild |
| 35,8–38,2 | yummy pink ice cream | 2,0 | Ut: glassberget syns på "ice cream", musen äter | ut på 1,7 s |
| 38,2–40,7 | Oh, so sweet | 1,1 | **Klipp nära:** musen äter glassen | ny reaktion |
| 40,7–43 | Everything is pink | 1,1 | Ut över alla glassbergen | på raden |
| 42,3–51 | instrumentalt | 1,0 | Ballongen lyfter musen, tre molnhopp i takt | tre hopp i stället för fyra, kameran närmare |
| 51,7–56,3 | Look over there! A pink balloon | 1,1–1,3 | Bilen stannar vid ballongen, musen pekar | på orden |
| 56,3–61,1 | It floats up high. Up, up, up, up | 0,5–1,7 | Ballongen stiger på "floats up high", ett steg per "up" | stegen på de fyra orden |
| 61,1–71,4 | What's way up there? A pink cloud. Soft and fluffy. Bye-bye | 0,5–1,3 | Klipp till himlen, molnet glider in på "cloud", mjuka studsar på "soft" och "so soft" | på orden |
| 71,6–76,4 | Pink, pink … yummy pink ice cream | 1,5–2,0 | Två molnhopp på slaget, glassberget stiger upp, musen landar på det på "ice cream" | två hopp i stället för tre |
| 76,4–81 | Up in the clouds. Everything is pink | 0,9–1,1 | Upp till molnet på "clouds", nära ansiktet med hjärtan på "everything is pink" | reaktionen flyttad hit |
| 81–89,9 | instrumentalt | 0,6 | Faller mjukt ner i bilen, kör över kullarna | kortare väg, rätt fart |
| 89,9–94,4 | What's that coming? (Look!) A pink car. Beep, beep! | 2,7 | Nära på lammet som lyssnar, klipp ut, **pekar mot bilen** på "Look!", bilen kör in på "a pink car" och gungar till på "beep, beep" | lammet pekade förut på skylten |
| 94,4–100,7 | Vroom … Where are we going? Let's get ice cream | 0,9–1,0 | Kör, nära på frågan, **skylten med glassen kommer på "let's get ice cream"** och musen pekar på den | skylten flyttad till orden |
| 100,7–104,4 | A pink ice cream cone. Yum! | 1,2 | Kiosken: den rosa glassen hoppar, struten i tassen på "cone", **klipp nära** när musen äter på "yum" | på orden |
| 104,4–110 | Uh-oh, it's wobbly. (Uh-oh!) | **0,4** | Samma närbild: kulan vinglar, ramlar på ekots "uh-oh", musen ledsen när trummorna är tysta | längre vingel i rätt tempo i stället för slow motion |
| 110,2–117,4 | mellanspel | 1,15 | Grodans trollstav när trummorna kommer tillbaka, en kula varannat slag | 1,2 s mellan kulorna |
| 117,4–128,8 | mellanspel | 1,15 | Glassarna dansar på rad | hoppen och platsbytena på slagen |
| 128,7–141 | Now let's dance! Clap, sway, jump. Hooray! | 1,0–**2,5** | Discot: klapp, gung och hopp byter på sin rad | färre hopp (två per rad), aldrig snabbare |
| 141,3–145,7 | Pink, pink … yummy pink ice cream | 1,9–2,1 | Nära i bilen, glassberget passerar och musen äter på "ice cream" | på orden |
| 145,8–155,6 | Pink flowers, balloon, car, ice cream | 0,7–1,6 | Klistermärkena ett i taget på orden | flyttade |
| 155,7–161 | Pink, pink, pink. What a pink, pink day | 0,95–1,5 | Skuttar på slagen, armarna upp, bilen stannar | på orden |
| 162,1–165,4 | Bye-bye! (Bye-bye!) | 0,7 | Musen vinkar; **klipp till lammet och leoparden som vinkar tillbaka** på barnkörens "bye-bye" | nytt, fyller tiden utan slow motion |
| 165,4–176,8 | instrumentalt slut | 1,0 | Ballongen stiger förbi musen och upp bland molnen, blinkar, kritirisen stänger på sångens sista slag | irisen flyttad, förut 2 s svart under sången |

## Bygga

```bash
bash ../../verktyg/rendera-plats.sh node ../../verktyg/render-delat.mjs scener-en --bitar 6
```

```bash
bash film/satt-ihop.sh en
```

Rendera alltid `scener-en` utan `--en`. Slutsvansen: sången tonas bara de sista 0,8 s, så att de sista slagen hörs.
