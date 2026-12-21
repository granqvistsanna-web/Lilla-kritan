# Trollsländan i Dinoland: kritig och hur den flyger

Sanna 21/12: *"polish trollslända adding some crayon texture and defining how it moves"*.
En återanvändbar modul för den blå trollsländan (modellen `produktion/sculta/da1-trollslanda/`) i Dinolands kritiga version, med en bestämd rörelse.

- `trollslanda.js`: utseendet (`skapaTrollslanda`) och rörelsen (`bana`)
- `index.html`: provsidan (`render.mjs … --tider` ger `genom`: tider då någon del av trollsländan går genom palmkortets blad, ska vara tom). Den kritiga fonden och palmen ur `../stenar-till-frukten/kritig/`. Trollsländan kommer ut ur kronan, svävar (närbild), pilar tre gånger runt kronan, svävar nära (där Rosies nos är i scenen) och flyger bort. `?gammal` visar den gamla platta trollsländan med den gamla rörelsen.
- `stills/fore-efter/`: närbilder före och efter, sida vid sida

Rendera:

```bash
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/trollslanda --snabb
```

```bash
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/trollslanda 2.9 9.6 --fraga gammal
```

## Utseendet (kritigt, som resten av `&kritig`)

- **Kroppen:** platt blå färg med mjuk volym, mörkare undertill och mot konturen, ljusare upptill. Ovanpå ligger kritstreck: mörka snedstreck på undersidan och ljusa åt andra hållet på ryggen och huvudet, brutna av papperets tänder. Allt räknas i kroppens vilorum, så strecken sitter fast på kroppen. Ingen boil och inget rörligt korn. Strecken tonas mot en jämn ton när de blir mindre än en pixel (`fwidth`), annars gnistrar de när trollsländan är liten i bild.
- **Ögonen:** samma mjuka volym, svagare. Den blinkar (Sanna 21/12: *"can it blink"*): ett blått ögonlock med en mörk lockkant glider ner över ögat på 0,08 s, är stängt 0,05 s och går upp på 0,14 s. Pupillerna och glansen klipps vid lockkanten. Blinken ligger på fasta tider (ett varv på 27 s), ibland två i rad. `stall(t, { …, blink: [sekunder] })` ger egna tider, och när den sitter blinkar den svagare.
- **Konturen:** ett uppblåst skal, 0,0055 (tunnare än förut, 0,009, eftersom trollsländan är hälften så stor som dinon). Den är lite ojämnt tjock (fast på kroppen) och bryts av papperets tänder i bildens rum, som Rosies kontur.
- **Vingarna:** genomskinliga rutor med kritskraffering längs vingen, en mörkare kritkant runt rutan och mörkare ådror som bryts av tänderna.

## Rörelsen

En riktig trollslända svävar nästan stilla, pilar snabbt och rakt till nästa punkt, tvärbromsar och svävar igen. Kroppen hålls vågrät hela tiden. För 1–4 år är allt lugnare, och varje stopp får en kort paus där barnet hinner se den.

1. **Svävar:** står nästan still med en mjuk gungning upp och ner (2,5 cm, 0,7 Hz) och en liten drift åt sidorna (1–1,5 cm, långsamma frekvenser som inte går jämnt upp, så att den aldrig ser mekanisk ut). När den svävar vänder den sig långsamt mot `blick` (till exempel snett mot kameran i närbilden, så att vingarna syns).
2. **Vingarna:** snabba slag, 9 Hz när den svävar och 10,5 Hz i flykten, kring en liten V-ställning. Fram- och bakvingarna slår i motfas när den svävar och glider till en kvarts slag isär när den flyger, som en riktig trollslända. Varje vinge ritas som en mjuk solfjäder: huvudvingen plus två svagare kopior strax före och efter i slaget (oskärpa). När den sitter (`vila` 1) står vingarna stilla, lite utfällda.
3. **Pilar:** snabbt iväg och hård inbromsning sist (största farten vid 40 % av flygningen), i en liten båge uppåt (6 cm per meter). Ska den runt något går bågen via en punkt (`via[i]`). Den vänder sig mot nästa punkt en kort stund innan den far iväg (riktningen följer målbanan, som ligger före kroppen).
4. **Bromsar:** kroppen följer målbanan med en dämpad fjäder (ω 9, ζ 0,42). Den släpar ungefär 0,1 s och skjuter 4–8 cm förbi punkten när den stannar, sedan glider den tillbaka och svävar.
5. **Lutar:** lutar in i svängarna (ca 1,7° per m/s² sidledes, högst 20°) och nickar lite: nosen ner när den gasar, upp när den bromsar (högst 10°). Annars är kroppen vågrät, med nosen lite uppåt.
6. **Lyfter (första flygningen):** långsamt och mjukt ut ur bladen, utan översvängning.
7. **Landar och sitter** (`sitt: [i]`, akt 3:s druva): flyger över punkten och sänker sig mjukt ovanifrån, utan översvängning, så kroppen aldrig går in i det den landar på. Den sitter helt stilla (ingen gungning), vingarna fälls ner (`vila` 0→1 på 0,3 s) och fälls upp igen 0,2 s före lyftet, som startar från stillastående.
8. **Flyger bort (sista flygningen):** lyfter först rakt upp (0,6 m), sedan bort i en båge och allt fortare. Den är fortfarande på väg när den försvinner.

**Inget går genom något (Sanna 21/12: *"it goes through tree lots"*).** Palmen är ett platt kort, så trollsländan får bara byta sida om kortet där det är tomt: runt kronans kant eller över toppen, aldrig genom bladen. I provet kikar den fram runt högra kanten (i stället för rakt ut ur bladen), pilar framför kronan, flyger över toppen och bakom och kommer fram runt vänstra kanten. Kontrollen mäter nos, stjärt, vingspetsar och mitt var 1/60 s.

Tidsupplägget i provet är samma som skaka-segmentet i *Stenar till frukten* (prov 5): ut ur bladen på 1,4 s, svävar 1,4 s (närbild), tre pilar på 0,9 s med 0,5 s svävande emellan, ner till nosen på 1,2 s, svävar 2 s (närbild) och bort på 2,4 s.

## Användning

```js
import { skapaTrollslanda, bana } from '../trollslanda/trollslanda.js';
const T = await skapaTrollslanda(THREE, GLTFLoader, { kritig: KRIT });   // { grupp, stall, vingar }; skala 0,85 som standard
scen.add(T.grupp);
const flyg = bana(P, F, { blick: [null, motKam, null, null, null, motKam] });   // P: svävpunkter (Vector3), F: [[a, b], …] flygning i = P[i] → P[i+1]
T.stall(t, flyg(t - S0));   // flyg() ger { p, rikt, fart, lut, nick, svav, vila } eller null (då döljs den)
```

- `bana()` räknar fjädern en gång i 240 Hz från början, så `seek` i vilken ordning som helst ger samma bild. Tiderna är banans egna (i scenen sekunder in i skaka-segmentet).
- `stall(t, { p, rikt, vila })` tar också scenens egna lägen (akt 3, `troll3`). Det som saknas (`lut`, `nick`, `fart`) blir 0.
- `stall` rör inte `renderOrder`. Scenens rad som lägger trollsländan framför eller bakom palmkortet fungerar som förut på `T.grupp`.

## I scenen (Stenar till frukten, 21/12)

Sanna: *"use it in the scene"* och *"use the new trollslanda module and bana() for the act 3 dragonfly too"*. `stenar-till-frukten/index.html` använder modulen i den kritiga och den platta versionen (`&akvarell` har kvar den gamla):

- **Akt 1** (`trollBana` → `trollFlyg`): samma tider. De tre pilarna ligger i palmkortets plan: framför kronan, under högra bladen och bakom trädet, ut vid vänstra kanten.
- **Akt 3** (`troll3`): in uppifrån vänster, svävar, landar på druvan (`sitt`), sitter, lyfter och flyger lågt bakåt och bort (förut steg den rakt upp mellan nosarna när de möts).
- **Inget genom bladen** (`trollTackt`/`trollFore`): palmkortet ritas framför eller bakom trollsländan efter djupet, men bytet sker bara när trollsländan inte täcks av bladen i bild.
