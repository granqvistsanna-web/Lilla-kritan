# Kritans bok – receptet från 062 Sommaren i boken

**Kritans bok** är bilderboken ([bilderbok.md](bilderbok.md)) berättad i en uppfällbar bok i three.js. Boken ligger på ett skrivbord, pärmen slås upp, landskapet reser sig i papperskort, och berättelsen händer inne i uppslaget. Ingen sång: Malin (BERÄTTAREN) pratar med **en** djurfigur, som svarar med ljud, ögon och små hopp. Varje avsnitt har **ett tema** (en årstid, ett väder, en färg, djur på en plats) i stället för en vardagshändelse.

Förlagan för berättelsen är `avsnitt/062-sommaren-i-boken/` (grind 6, runda 7, 2026-11-27). Sedan dess finns också 063 Hösten, 064 Vintern och 065 Våren i boken, och **den nyaste scenkoden är 064 och 065** (de har hjälpare som 062 saknar). **075 Leoparden matar djuren i boken** (2026-12-06–08) är förlagan för en bok med flera uppslag, sidvändningar och djur på fyra ben; lärdomarna står i avsnitt 7. Allt som inte står här gör man som i bilderboken: rösten, ljuden, grindarna, QA och YouTube. Det här receptet beskriver bara det som skiljer sig. **Skillen `bilderbok`** pekar hit för bokavsnitt. Receptet gicks igenom mot alla fyra avsnitten 2026-11-27. Det som är Sannas beslut står med datum eller runda, och det som är förslag från genomgången står under *Puts att pröva*.

## Formen

| Del | 062 | Scentid (s), runda 7 |
|---|---|---|
| Intro | Ingen logotyp: filmen börjar direkt med boken (Sanna 28/11: *"remove the intro showing lilla kritan and start with book"*). Inget *"Djuren hittar på!"*-kort och inget ritintro på papper: boken är introt | – |
| Boken öppnas | skrivbordet med den stängda boken (temats huvudsak i siluett på pärmen). Kameran driver lugnt mot boken, pärmen slås upp (0,9 s), korten fälls upp bakifrån och fram (ca 0,8 s), kameran glider in i boken. *"Titta! En bok."* – *"Oj! Det är sommar i boken!"* Inga gnistor när boken öppnas eller stängs, bara ett svagt sken vid öppningen och inget vid stängningen (Sanna 28/11 *"too much"*). Kameran åker sedan dit det som sägs finns: i 062 upp till himlen på *"Himlen är blå"* (2,6 s), inget klipp, och kritan ritar i samma bild. Fjärilen lyfter från en blomma och leder kameran upp, molnen gör ett litet skutt när den har landat (godkänt 28/11) | 0–10 |
| Något saknas | *"Himlen är blå. Men var är solen?"* Kritan ritar temats huvudsak inne i boken (solen på himlen), gisspaus 3 s, den fylls i | 10–22 |
| Hej, figuren | figurens kort fälls upp sist med ett `pop`. Hej, samtal (Malin frågar, figuren svarar i pausen) | 22–33 |
| Problemet | temat ger problemet (för varmt). Inget trots: figuren vill, men något i temat är svårt | 33–46 |
| Hjälpen | kritan ritar en hjälpsak på sidan (glassen), *"Varsågod"* – *"Tack, kritan!"*, leken med saken och en liten överraskning (glass på näsan) | 46–90 |
| Temats lek | figuren gör leken på riktigt (hoppar mellan bladen, *"Hopp … plask!"*, och badar: simmar ett varv och plaskar, runda 7) | 90–119 |
| Barnet hittar och säger | saker som syns i uppslaget hela tiden, barnet tittar och Malin säger dem med färgorden (*"Ser du några blommor?"* … *"En röd blomma! En gul blomma!"*), och figuren går dit och luktar | 119–149 |
| En sista sak | i 062 **bygger figuren den** (sandslottet: spaden, hinken vänds två gånger, hela slottet på *"sandslott"*, runda 7). I 063–065 poppar den upp på sitt ord (svampen, snögubben av de tre bollarna, fågelboet i trädet) | 149–187 |
| Hej då | samma ordning i alla böcker (Sanna 2026-12-02): *"Åh, vilken fin vårdag!"* → Malin frågar djuret vad det ska göra nu (*"Vad sa du, musen? Ska du vila nu?"*), djuret svarar med sitt ljud → *"Ja, bra idé!"* → *"Då säger vi hej då."* → hej då till varje sak → sist *"Och hej då, musen! Vi ses!"*. Inget *"Hej då! Vi ses snart!"* efteråt | 187–211 |
| Boken stängs | kameran glider ut (0,9 s), korten fälls ner i omvänd ordning (figuren först), pärmen slår igen med en liten studs (1,3 s), kameran åker upp över den stängda boken mot medaljongen och kritirisen sluter sig runt den till svart (3,05 s). Prenumerera-kortet öppnar sig ur svart med samma iris (`SLUTET`, Sanna 28/11) | 211–214 |

**Längden:** 062 är 3:34 i runda 7 (2:16 i animatiken, den har vuxit med badet, sandslottet och hej då). De godkända animatikerna för 063–065 är 3:48, 3:21 och 3:55 med loggan (*"Behåll 3:55"*, Sanna 27/11), alltså 1 s kortare nu när loggan är borta: filmens tid är scenens tid, utan +1 s. Räkna med **3:15–4:00**, och **räkna längden ur raderna** innan du lovar något: röstfilernas längd + `GLES` × antalet rader + gisspauserna (3 s var) + öppningens och stängningens rörelse. 065 uppskattades till 3:00–3:15 och blev 3:55, för `GLES` 1,0 s på 43 rader (43 s) räknades inte med. 075 (sex uppslag, fyra djur) planerades till 3:40–4:00 och blev ca 6:30 (avsnitt 7). Prenumerera-kortet och outrot läggs på efter stängningen som i alla avsnitt (`format/intro-outro.md`).

## Filerna

Samma som bilderboken (`manus.md`, `rost*.txt`, `ljud-effekter.md`, `storyboard/`), men scenen är en three.js-sida:

| Fil | Vad |
|---|---|
| `manus.md` | som 062, plus tabellen **Uppslaget – korten** (varje kort bakifrån och fram: bild, och om det *finns*, är *nytt* i Flow eller ritas i *kod*) och avsnittet *Gissa, lära, lugnt* (063–065). Skriv **statusen som en tabell**, en rad per grind (datum, Sannas ord, filen), inte som ett långt stycke: nästa session läser den för att veta var arbetet står |
| `bildlista.md` | grind 2: bara det som är nytt eller ska göras i ordning (Flow-prompterna, kritans två teckningar, tunnade kanter), avsnittet *Ritas i kod* och vilken tagning Sanna valde |
| `grind2/`, `prov/`, `kod/` | kontrollbilder för konturer och kort sida vid sida (`grind2/`), stillbildsprov som Sanna väljer mellan (`prov/<sak>/`), och det som ritas i kod för temat (064: `kod/vinter.js`) |
| `storyboard/rader.mjs` | raderna som i bilderboken, plus `s` per rad: bokens läge (vy, pärm, kort, saker, figurens plats). Varje rad ärver läget från raden före |
| `storyboard/scen.js`, `scen.html`, `bygg.mjs` | stillbilderna i three.js-boken till animatiken (grind 5). Figuren är ett platt kort här, riggen kommer i grind 6 |
| `storyboard/uppslaget.js` | **uppslaget, byggt en gång** (065 och mallen): boken, korten, koordinaterna och vyerna (`byggUppslaget(scen)`). Både `storyboard/scen.js` och `scener/boken/boken.js` läser den. 062–064 har uppslaget kvar i båda filerna (se avsnitt 5) |
| `scener/boken/index.html` | sidan: canvasen, den dolda SVG:n `#kort` där riggen ritas, `#ov` där kritan ritar, vinjetten |
| `scener/boken/boken.js` | scenen. Läser `rader.mjs` direkt och sätter `window.seek`, `window.LJUD`, `window.DURATION` |
| `scener/render.mjs` | en rad som pekar på den delade renderaren `produktion/three-rum/render.mjs` (filen finns kvar för att `render-delat.mjs` och `molnrender.sh` letar efter den bredvid scenmappen). `--snabb` för förhandsvisning, tider för stillbilder |
| `produktion/three-rum/popupbok/bok-parm.js` | **delad:** skrivbordet, boken (`skapaBok`), krit-ytor, `trim`, `tex`, `SIDA` |
| `produktion/three-rum/popupbok/uppslag.js` | **delad:** motorn för uppslaget (kortmotorn, ordningen upp och ner, figuren på sitt kort, kritan på en 3D-yta, kameran, skärpedjupet, ljuset, ljudet). Se avsnitt 5 |
| `produktion/three-rum/popupbok/bilder/` | Sannas Flow-bilder för boken (himmel, moln, kullar, sol, glass, sand …) |
| `avsnitt/_mall-kritans-bok/` | **mallen:** ett litet körbart bokavsnitt (`storyboard/` och `scener/`) som pekar på modulen. Kopiera den och byt det som är temat |

### Rendera

En hel förhandsvisning i en enda process tar lång tid: 065 gick i 0,62 s per bildruta, alltså ca 36 min för 3:55, och `render.mjs` skriver rakt på `boken.mp4`, så den gamla filmen går inte att titta på under tiden och är borta om körningen dör. Gör så här i stället:

| När | Kommando |
|---|---|
| Stillbilder (layout, vyer, en rörelse) | `node avsnitt/NNN-namn/scener/render.mjs avsnitt/NNN-namn/scener/boken 12 45.5 103` → `stills/<t>.jpg` och `stills/sheet.jpg` |
| En feedbackrunda: bara raderna som ändrats | `node …/render.mjs …/scener/boken --snabb --fran 96 --till 119` → `boken-96-119.mp4` med ljud |
| Hela förhandsvisningen (en gång per runda) | `node verktyg/render-delat.mjs avsnitt/NNN-namn/scener/boken --snabb --bitar 4` (bitar i en egen tillfällig mapp, den gamla filmen till `aldre/`, antalet bildrutor kontrolleras) |
| Slutrenderingen | i molnet: `bash verktyg/molnrender.sh avsnitt/NNN-namn/scener/boken` (committa och pusha först), eller `render-delat.mjs` utan `--snabb` |

Scenen hämtar three.js från jsdelivr (`importmap` i `index.html`), så både datorn och molnets maskiner behöver nätet när de renderar.

## 1. Berättelsen

### Kärnan

Samma kärna som bilderboken, men problemet kommer ur temat:

1. **Boken öppnas och temat syns.** Malin säger temat i första repliken (*"Det är sommar i boken!"*).
2. **Något saknas.** Temats huvudsak fattas (solen). Kritan ritar den inne i boken, och den är också siluetten på pärmen. Kritans första teckning är alltid en sak, aldrig figuren.
3. **Hej, figuren.** Figuren kommer upp sist, på sitt kort. Hej och ett första samtal.
4. **Problemet** är temats: för varmt, för kallt, blött, blåsigt, något har tappat sin färg. Ett vardagsproblem utan trots.
5. **Kritan ritar en hjälpsak** på sidan. *"Varsågod, …"* – *"Tack, kritan!"* direkt. Leken med saken och en liten överraskning.
6. **Temats lek** med en fras som upprepas (*"Hopp … plask!"*). **Figuren gör leken på riktigt:** badar, bygger, rullar, vattnar. I 062 kom badet och sandslottsbygget först i runda 7 (*"kan grodan bada?"*, *"maybe add scene where frog build sand castle"*) och krävde en ny rösttagning. Skriv in det i grind 1.
7. **Barnet hittar och säger** saker i uppslaget: de syns hela tiden, barnet tittar, Malin säger namnet och färgen på varje.
8. **En sista sak** poppar upp på sitt ord, eller så bygger figuren den (062:s sandslott, 064:s snögubbe av de tre bollarna).
9. **Hej då** till figuren och sakerna, och boken stängs.

### Gissa, lära, lugnt (Sanna 2026-11-27)

*"Make sure there are some guessing element and some pedagogic touches, and calm."* Gäller alla bokavsnitt från 063 och står som ett eget avsnitt i manuset (förlaga: 064).

- **Gissa:** tre–fyra gisspauser på 3 s, och svaret kommer efter pausen. Kritans två teckningar är alltid två av dem. De andra kan vara ett ljud innan man ser vem som låter (064: *"Vem är det som piper?"*), vad något ska bli (064: de tre snöbollarna), eller något uppe i trädet (065: boet). Inget är gömt, och aldrig *"Vad kan det vara?"*.
- **Lära:** några få saker, **en gång var, och bilden visar det när Malin säger det.** Färger (en sak i taget), räkna till tre (varje sak studsar på sitt tal, 065 visar siffran i krita bredvid), stor/mellan/liten, kall och varm, hur något låter.
- **Lugnt:** `GLES` 1,0–1,1 s (062: 0,9; 075 med fyra djur och många reaktioner: 1,7, se avsnitt 7), kameran glider mellan närliggande vyer, figuren rör sig med små skutt och lugna steg, vädret faller långsamt och glest (064: ca 0,4 flingor per sekund i halvbild), mattan lågt (ca 0,25), mjuka `pop`. Malins repliker är mest påståenden med `[warmly]` och `[softly]`, och utrop bara där något händer.

### Visa, vänta, säg – dramaturgin (Sanna 2026-11-29)

Det Sanna gillade mest i 062 var inte replikerna utan det som händer **mellan** dem. Tre verktyg, i varje bokavsnitt:

- **Show, don't tell. Figuren gör först och Malin kommenterar efter.** Barnet ska se det hända innan någon säger det. 062: grodan doppar tån i vattnet (två små dopp och ringar på vattnet) *före* *"Ska du svalka dig i dammen?"* (rad 14, `TA` och `vy 'ta'` i `boken.js`), och hon börjar gräva i sanden *före* Malins fråga om sandslottet (rad 22b, `BAR`). Skriv in handlingen före repliken redan i grind 1 (bildkolumnen) och lägg 0,4–0,8 s handling före varje replik som kommenterar något. Undantaget är frågorna, som kommer först.
- **Anticipation före varje stor rörelse.** Ett hopp, ett kast eller ett plask laddas: figuren tittar på målet, gungar i knäna en–två gånger med armarna bakåt, hukar djupt, vickar, och *sedan* kommer hoppet (062 rad 15, `sats` i case `'15'`, ca 1,3 s laddning). Kameran står still i halvbild under laddningen och glider ut med hoppet. Ingen stor rörelse startar direkt från vila.
- **Chock och paus.** Efter det oväntade (droppen på nosen, plasket, att något poppar upp) kommer en kort reaktion i ansiktet (stora ögon, blink) och en **paus utan ord på 0,8–1,5 s** innan Malin säger något. Pausen ger barnet tid att reagera och skratta, och den gör nästa replik roligare. Klipp inte bort pauserna för att korta avsnittet. Korta hellre väntan där inget händer.

Planera de här ögonblicken i grind 1 (en rad i bildkolumnen: *"tån först"*, *"laddar, hoppar"*, *"paus"*) och kolla dem i förhandsvisningen. Samma gäller bilderböckerna (`format/bilderbok.md`).

**Från QA av 063–065 (2026-11-29):**

- **Ansatsen är en egen tid i raderna.** Lägg laddningen före ett hopp som en konstant i `rader.mjs` (som 062:s `UPP15`), så att raden blir längre och Malins *"Hopp!"* flyttas. Hoppmotorns `huka` 0,35 s före `t0` räknas inte som ansats. Det gäller också små hopp, som i en pöl.
- **Saker som rör sig själva får också anticipation.** En boll som hoppar eller en sak som lyfter trycks ihop eller gungar 0,2–0,4 s först. Figuren som gör det hukar och lyfter armarna mot saken, så att det syns vem som gör det.
- **Den som tar emot förbereder sig också.** Figuren följer det som kommer (fjärilen, kannan, fågelmamman) med blicken innan det landar och reagerar när det har landat.
- **Det oväntade syns komma.** En droppe eller en sak som ska överraska faller minst 0,8 s inne i bild innan den landar, och den startar i bild, inte ovanför överkanten.
- **Figuren gör det Malin säger, med kroppen.** Tar på sig: armarna lyfts. Luktar: figuren böjer sig ner till saken. Tittar: blicken går dit saken faktiskt är (kolla i en stillbild; i `titt` är negativt x vänster i bild). En sak som flyger på figuren av sig själv räknas inte.
- **Visa först gäller också väder och effekter.** Det Malin säger att vädret gör (*"det snöar"*, *"snön landar på öronen"*) har hänt helt i bild innan repliken börjar. En effekt som tonas in från radens början räcker inte när repliken börjar 0,3 s in.
- **Frågan kommer när det man frågar om redan syns och står still.** Låt inte statister komma in, figuren gå eller kameran glida under en tittfråga.
- **En replik om något hörs aldrig över en vy där det inte syns.** Nämner Malin två saker (*"Vatten och sol. Så växer blommorna."*), åker kameran från den ena till den andra på orden.
- **Längden:** alla tre landade över 4:00 (063 5:11, 064 4:51, 065 4:38). Varje ansats och paus som läggs till betalas med kortare väntan där inget händer.

### Fem saker byts per avsnitt

**Temat, figuren, huvudsaken (det som saknas), hjälpsaken och sakerna barnet hittar.** Allt annat (boken, skrivbordet, öppningen, stängningen, kameran, kritan) är samma. Se temabladet längst ner.

### Regler för manuset

Alla bilderbokens regler (inga djurnamn, v3-taggar utan `[excited]`, aldrig *"Vad kan det vara?"*, *"Vad säger man?"* eller *"Ska vi säga tack?"*, inga tomma medhåll, Malin efter handlingen, frågor före, inga utdragna ord). Dessutom, från 062:

- **Barnet letar inte efter något gömt.** Sakerna barnet ska hitta står synliga och utspridda i uppslaget hela tiden. Malin frågar *"Ser du några …?"*, barnet tittar 3 s, sedan säger Malin dem en i taget med färgen, och varje sak studsar och glimtar på sitt ord (runda 4).
- **Inte samma sak tre gånger med olika ord.** *"Solen skiner. Det blir varmt!"* – *"Puh! Grodan är så varm."* – *"Är du varm, grodan?"* blev för upprepande (runda 5). Säg det en gång och visa det i bilden.
- **Hej då, samma i alla böcker (Sanna 2026-12-02, mix 7):** 1. *"Åh, vilken [fin/härlig/rolig/kul/mysig] [årstid]dag!"* 2. Malin frågar djuret vad det ska göra nu: *"Vad sa du, musen? Ska du vila nu?"*, och djuret svarar med sitt ljud och en nick (en egen sak per bok: vila, sova, bada, gå hem). 3. Malin reagerar: *"Ja, bra idé!"*, *"Ja, vad skönt!"*, *"Ja, gör det!"*. 4. *"Då säger vi hej då."* 5. Hej då till varje sak, en bild per sak. 6. Sist figuren: *"Och hej då, musen! Vi ses!"*, figuren vinkar, och boken stängs. Inget *"Hej då! Vi ses snart!"* och inget *"Nu stänger vi boken"*. Variera ordet för dagen, frågan, reaktionen och taggarna mellan raderna; aldrig `[softly]` eller `[gently]`. Replikerna för 062–067 ligger i `produktion/ljud-original/roster/slut-1202/rost.txt` (v4, inspelade 2/12).
- **Hej då till varje sak:** figuren, huvudsaken, sakerna och platsen, en kort bild per sak (*"Hej då, solen!"*, *"Hej då, blommorna!"*, *"Hej då, dammen!"*). Kameran visar saken när den nämns, och saken studsar och glimtar på sitt ord (runda 5, 062 rad 24–24d).
- **Allt i uppslaget fälls upp när boken öppnas** (runda 6). Bara figuren, kritans hjälpsak och den sista saken kommer senare, och **de poppar upp på sitt ord**. Blommorna, som förut fälldes upp på *"Ja, där är blommorna!"*, står nu uppe från början.
- **Statister** (063:s ekorre, 064:s fåglar, 065:s fjäril och nyckelpiga) är vanliga små djur, platta kort eller ritade i kod, med ett ljud och en rörelse var. Bara den riggade figuren pratar med Malin.

### Avstegen som receptet redan har

Ingen sång. Inget *"Djuren hittar på!"* och inget ritintro på papper. Kameran glider in i boken i början och ut i slutet i stället för zoom in och kritiris. Fler än 6 utsnitt. En plats (uppslaget) och inget platsbyte; i en bok med flera uppslag (075) räknas hela boken som en plats och sidvändningen är inget klipp. Säg till Sanna om manuset bryter `format/regler.md` på något annat sätt.

## 2. Grindarna

Bilderbokens sex grindar i samma ordning, med Sannas ja vid varje. Det som är annorlunda:

| # | Grind | Extra i Kritans bok |
|---|---|---|
| 1 | Manus | temat, huvudsaken, bokens färg och siluetten på pärmen bestäms här. Tabellen *Uppslaget – korten* (vad som finns, vad som är nytt, vad som ritas i kod). Kolla före Sannas ja: *Gissa, lära, lugnt* finns, figuren **gör** temats lek, och längden är räknad ur raderna |
| 2 | Rekvisita | `bildlista.md`. Kritans två teckningar behöver urklipp med tunn kant och kontur: `verktyg/kontur.py` ger `<sak>-kontur.json` (kontur + 2–6 detaljstreck) bredvid `cut/<sak>.png`, med en kontrollbild i `grind2/`. Nya landskapskort görs i Flow (helst som en edit av ett befintligt kort, så att formen är densamma) och hamnar i `popupbok/bilder/`, alla tagningar i `original/`. **Ritas i kod eller bild?** Se regeln nedan. Befintliga urklipp med för tjock eller tunn kant får en kopia för boken med kanten ca 1 % (`tunn_kant.py`), originalen i `assets/` rörs inte. Alla kort sida vid sida i en bild (`grind2/landskapskort.jpg`) |
| 3 | Rösten | som bilderboken |
| 4 | Ljuden | som bilderboken. Befintliga ljud först (062–065 använde bara befintliga). En matta under hela scenen som passar temat |
| 5 | Animatik | stillbilderna ritas i three.js-boken (`storyboard/scen.js`), inte i 2D. Figuren är ett platt kort |
| 6a | **Stillbilder ur scenen** | innan någon rörelse putsas och innan någon film renderas (Sanna 28/11: *"design each with stills for a faster workflow before rerendering"*): **en stillbild per rad ur den riktiga scenen**, med riggen på kortet, i ett kontaktark. Här ser Sanna layouten, skalan, vyerna, bokens kanter och färgerna. 062:s runda 3–5 handlade nästan bara om sådant (större bok, sakerna utspridda, större sol, hela uppslaget i bild, kameran högre), och varje runda kostade en hel förhandsvisning. Gå igenom *Bokkollen* (under Scenen) på stillbilderna först |
| 6b | Förhandsvisning | `boken.js` med `--snabb` (se *Rendera*). **Är en del osäker** (062:s bad), gör ett **stillbildsprov** först: varianter bakom en URL-parameter (`?bad=2`, `?prov=s`), stillbilder sida vid sida, och Sanna väljer innan rörelsen putsas. **En ny layout** går på samma sätt bakom `?prov=l` (062:s och 065:s luftiga uppslag 28/11). När Sanna säger ja (*"Yes, make default"*, 28/11) blir den standard och den gamla flyttar till `?prov=gammal` (`const LUFT = (Q.get('prov') || '') !== 'gammal'`, som 063; inte `.includes('l')`, för *gammal* innehåller ett l), så att renderaren och molnet ger den godkända utan parameter |

**Ritas i kod eller bild (Sanna 2026-11-27, *"consider what can be drawn in code"*):** det som är litet, finns i många exemplar och rör sig ritas i kod (fallande löv, snö, droppar, vindkrumelurer, fjärilen, nyckelpigan, snön som växer in på granen). Det som är stort, står stilla och ska se ut som en kritbild är bilder (landskapskorten, träden, kritans två teckningar, sakerna barnet säger färgen på i närbild). Kod-sakerna får samma utseende som bilderna: `kritYta()` för fyllningen, vit kant enligt `verktyg/kant.js`, boil 2,5 px i bild och kontaktskuggan under. Formerna finns i `avsnitt/065-varen-i-boken/prov/insekter/prov.js` (`blob()`, `krit()`, `vit()`), och 063:s `bildlista.md` har en tabell att utgå från.

**Uppslaget byggs i dag två gånger,** i `storyboard/scen.js` (grind 5) och i `scener/boken/boken.js` (grind 6), så det Sanna godkänner i animatiken ritas om för hand i scenen. Kopiera koordinaterna och vyerna rakt av, och jämför en helbild ur båda innan grind 6a visas. När den delade modulen finns (avsnitt 5) ska båda läsa samma layoutfil.

## 3. Scenen

Börja från en kopia av **065:s eller 064:s** `scener/` och `storyboard/` (de nyaste, med `glimt`, `gaRikt`, `MAL` och kodritade saker som 062 saknar), eller från `uppslag.js` när den finns (se avsnitt 5). Byt bilderna, uppslagets layout, vyerna och figurens rörelser per rad. De fyra `boken.js` har glidit isär (bara ca 170 av 530–630 rader är fortfarande lika med 062), så en rättning som gäller hela serien måste göras i alla fyra tills modulen finns.

### Vad som är gemensamt och vad som byts

| Del i `boken.js` | Gemensamt | Byts per tema |
|---|---|---|
| Skrivbordet och boken (`skrivbord`, `skapaBok`) | ja, ur `bok-parm.js` | `farg` (pärmens färg), `figur` (siluetten: temats huvudsak) |
| Kortmotorn: `kort()`, `vik()`, `reser()`, `platt()`, `pa()` (på pärmens insida), `bredare()`, vit baksida, kontaktskuggan `KSKUGGA` | ja | – |
| Ordningen: korten upp bakifrån och fram när pärmen öppnas, ner framifrån när den stängs (`ORDNING`, `NER`), figuren upp sist och ner först | ja | vilka kort som är med |
| Marken: gräsarket i `kritYta` med rundade hörn | formen | färgen (gräs, snö, löv, sand) |
| Uppslagets layout: himmel, sol och moln på pärmen, kullar längst bak, några lövträd och stenar ut mot kanterna, platta saker (dammen, bladen), korten fram | strukturen | bilderna och koordinaterna |
| Figuren: v2-riggen ritad i `#kort` varje bildruta och lagd som textur på ett kort (som Kanel i lekrummet), boil 2,5 px och vit kant 3 px i bild räknat mot kamerans avstånd, `fig2varld` för saker i handen. Av som standard: `tjock` (papperstjocklek, prov 0,04 × hojd), `bojd` (svag båge, prov 0,05 × hojd) och `korn`; syns bara när kameran ser kortet snett, inte i vanliga bokbilder (lammprov i 075 `scener/lamm-prov/`, Sanna 2026-12-18) | ja | riggens mapp, `HAND` om figuren saknar referensark, kortets höjd |
| Figurens platser och hopp (`BLADPOS`, `HOPP`, `SKUTT`, `grodPos`) | hoppmotorn | platserna |
| Figurens rörelser per rad (`switch (id)` i `grodan(t)`), `REAKTION` (reaktionsslaget i radens slut) | mönstret, `vink()`, `nick`, `blicka` | varje rad |
| Kritan ritar stående mot kameran på sakens fotpunkt: `teckning()` i `uppslag.js` via `verktyg/kritan-ritar.js` (vaxkorn, linjen i sakens mörka ton), kritan ×1,25 i närbild, reglerna under *Kritan ritar i boken* | ja | vilka två saker och var |
| Kameran: vyer (`VY`), `vy()`, `glid()`, `lage`, `fran3`, `skjut`, `kameraplan` ur `verktyg/kamera3d.mjs`, öppningens och stängningens glidning | ja | vyernas koordinater |
| Skärpedjupet (`BokehPass` med kortens egna djupmaterial), oskärpa per vy | ja | – |
| Ljuset och värmegraderingen | ljuset | om temat ändrar ljuset (varmare, kallare, grått) |
| Effekter: ringar på vattnet, stänk, droppar, svett och värmestreck, tungan som slickar | – | temats egna (snöfall, löv som faller, regn, regnbåge) |
| Ljudet ur raderna, kritans ritljud som slinga, mattan lågt under allt | ja | mattan, figurens ljudfamilj, volymerna |

### Uppslaget

- **Boken fyller bilden.** Inne i boken ska kanterna och bordet inte synas, utom i öppningen och stängningen (runda 5: *"can book be bigger so I don't see the edges outside book?"*). Gör boken större eller vyerna snävare hellre än att visa skrivbordet bakom. Det här missas lätt i vyer nära sidans kant och hörn: i förhandsvisningarna 27/11 syntes bordet eller sidans kant i 062 (sandhörnet), 063 (helbilden och vyn vid eken) och 064 (trädet med fåglarna). Se *Bokkollen*.
- **Bredare bild, sakerna i skala.** Uppslaget ska kännas som ett landskap, inte några stora saker på ett bord (runda 4).
- **Luftigt uppslag (Sanna 28/11: *"remove all pine trees, remove bush, make flowers smaller, all content a bit smaller"*, och *"clean up höst too"*).** Gäller alla bokavsnitt, förlagor `LUFT` i 062:s `boken.js` och 065:s `storyboard/uppslaget.js`:
  - **Inga granar och inga buskar** som utfyllnad. Några få **mellanstora lövträd ut mot sidornas kanter** (062: två, 063: ett plus eken, 065: tre plus boträdet), blandade med en sten eller två vid trädfötterna. Inget träd bakom det barnet ska titta på. En sak som berättelsen använder får stå kvar (064:s snöiga granar, där snötussen glider av grenen), och en enstaka liten buske där Sanna ber om den (062 runda 8: *"add a bush to the left"*).
  - **Allt lite mindre, så att sidan känns större:** 062 sakerna × 0,85 och blommorna × 0,75, 065 tulpanerna 0,30 i stället för 0,38 och musen × 0,9, och kameran lite längre bort (`KDRAG` 1,065 i 063).
  - **Inte rörigt bakom figuren** (062 runda 7: *"bg is a bit cluttered rmove bush and apple tree"*). Ta hellre bort ett kort än flytta det.
  - **Låg kamera (våren):** stora träd blir stammar utan krona i bild, så välj mellanstora (065: 0,5–0,6). Träd med z < −0,46 hamnar bakom den främre kullen (z −0,47) och syns inte; ställ dem framför den.
- **Olika träd, inte samma bild om och om igen.** Använd varianter av `trad.png` (Flow-edits med samma form): `popupbok/bilder/trad-var-1.png`, `-2`, `-3` (065). Trädet med fågelboet är Flow-trädet med en gren, `trad-gren.png`, med boet i grenens klyka (065, *"need new tree for bird nest … maybe a branch"*, Sanna 28/11: Flow-grenen gäller, `?gren=kod` är provet).
- **Inga vita prickblommor på markarket.** Vårens ca 200 vita prickar i gräset såg ut som konfetti och togs bort (Sanna 28/11: *"remove the white dots from spring grass"*). Marken är ett rent kritark i `mark()`; liv på marken ger några riktiga urklipp (grästuvor, en sten), inte prickar.
- **Temats huvudsak är stor** och syns tydligt (runda 5: solen större, gärna med ett enkelt ansikte). Den **gungar lugnt, den snurrar inte**, och det som ritas runt den i kod följer bilden (runda 6: solens strålar som bilden).
- **En sol för alla bokavsnitt** (Sanna 28/11: *"new sun please, polsh sun all use same sun"*, *"more yellow sun"*): samma putsade, gula (inte orange) sol, `popupbok/bilder/sol-bok.png`, med ansiktet ritat i kod (`solAnsikte(bild, 512, 512, 1.37)` i 065:s `uppslaget.js`: ögon med glans, rosiga kinder, leende), 0,5 hög, högt upp till höger. Gör ingen egen sol per avsnitt.
- **Molnen krockar aldrig** (Sanna 28/11: *"avoid cloud overlapping sun or eachother they are causing glitches"*, *"no cloud overlap for any videos, no cloud over sun"*). Inget moln över ett annat moln eller solen, i någon film. Molnen står på **fasta platser** fria från varandra och solens skiva, har **eget djup** på pärmen (`pa(m, h, x, y, 0.016 + 0.006 * i)`) och **gungar bara lugnt ±0,05** (`k.x + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * k.i) + 2 * k.i)`). De driver aldrig: 0,012/s gav 2,6 enheter på en film, och molnen gled in i solen och flimrade (062 runda 8, commit 5e46f304 för 063 och 064).
- **Sakerna barnet hittar är små nog att få plats** bredvid varandra (runda 6: mindre blommor), med jämna mellanrum (062: två förskjutna rader, ca 0,24 isär, *"space flowers better"*).
- **Dammen (062):** kanten är upphöjd (Sanna 28/11: *"raise edge for pond a bit"*), en oval ring i `ExtrudeGeometry` ovanpå bildens vita kant, 0,008 hög med en mörkare krämvit sida (`#CFC4AA`, 0,012 såg ut som ett fat), så att vattnet ligger nedsänkt. Vassen och stenarna står **nära dammen men utanför kanten** (inget går genom ringen) och **skymmer inte varandra**: en sten som hamnar bakom vassen flyttas.
- **Sakerna barnet ska hitta står utspridda,** inte i en rad där de skymmer varandra (runda 5), och syns hela tiden.
- **En sak står på något:** sandslottet får en sandfläck under sig, en sak på gräset står på marken med sin kontaktskugga (runda 5).
- **Kontaktskugga, inte vikflik:** en mjuk rund skugga vid kortets fot. Den gröna vikfliken såg ut som en fyrkantig skugga (Sanna 27/11). `kortmotor(…, { mjuk: true })` (065, Sanna 28/11 *"polish shadows"*) gör den så bred som foten och tonar ut den åt alla håll. Kortens baksidor behöver också `customDepthMaterial`, annars får skärpedjupet en fyrkantig ruta runt kortet (065 `boken.js`, vid `djupskarpa`).
- **Enskilda blomurklipp** i stället för en blomgrupp (runda 4): ett uppslag blir levande av några olika sorter.
- **Små djur och insekter sitter på något som betyder något** (Sanna 28/11), till exempel på tulpanerna som just vattnats, inte löst i gräset.
- Siluetten på pärmen är **temats huvudsak**, inte figuren (runda 5: *"book cover silhouette should be sun"*). `skapaBok(scen, { farg, figur: <huvudsakens urklipp> })`. Välj en form som går att känna igen som siluett: solen, lövet och snöflingan gör det, men 065:s tulpan i knopp blir en klump. Titta på pärmen i liten storlek (miniatyrens storlek) innan den bestäms.
- **Korten ska passa temat.** Ett kort som lånas från ett annat avsnitt kan ha fel årstid: 065:s vår har äppelträd med röda äpplen och en ek med ekollon. Gå igenom varje lånat kort i grind 2.
- **Vinjetten får temats ton** (064: kall blågrå i stället för varm brun), högst 0,14. I dagsljus grå, inte brun (097, 2026-12-17).

### Figuren på kortet

- Riggen är den vanliga v2-riggen (`lk-figur`), raka armar, figuren speglas och snurrar aldrig. Det som riggen inte har (en hand som håller, munnen) mäts i scenen, inte i riggen.
- **Visa känslan i bilden:** värme med svettdroppar och värmestreck över huvudet och en lite besvärad min, inte bara orden (runda 4: *"show signs of heat"*, *"look a bit distressed"*). Svaret ja är en nick.
- **Glad = munnen syns** (`jatteglad`, inte `mums`, som inte har någon mun).
- **Glädjehopp** på stället är två små skutt, inte ett stort.
- **Äta:** tungan slickar på kulan, en bit är borta på *"Mums"*, och det sista äts upp med tre slick innan struten släpps. Glassen hoppar aldrig ur handen (runda 4 och 5).
- **Vinka hej då** med armen högre och tydligare vift, på den sida som inte skyms av ett kort, i en närmare vy (runda 3).
- **Armen bakom kroppen, men högt (Sanna 2026-12-05):** vinkande arm ligger alltid bakom kroppen, aldrig framför, och lyfts över gömzonen (ca 86–133°, `vink()` 100° ± 14°, hej då 115° ± 18°) så att underarmen och tassen syns utanför kanten. Under 80° göms den och blir en stump.
- **Reaktionsslaget:** varje rad har `GLES` s luft i slutet (062: 0,9 s) där figuren byter uttryck och lutar huvudet lite. Öppningen och stängningen får ingen extra luft.

### Vatten, väder och andra effekter

- **Ringar på vattnet** när figuren hoppar: få, lugna, svaga, och **under** bladen, aldrig över dem (runda 5).
- **Figuren sjunker inte** genom sidan. 062 slutade med **bad 4** (Sanna 27/11 *"make bad 4"*): figuren badar utan vågkort, vattenlinjen ligger i kortets fot och en vattenkant ritas framför kroppen, och i runda 7 simmar hon ett varv och plaskar. Bad 3 (figuren på ett tredje blad, vattnet ringar sig runt bladet) och vågkortet framför figuren (bad 1–2) valdes bort. 063 löser samma sak för lövhögen genom att dela den i en bakre och en främre halva.
- **Droppar** har en tydlig väg: faller på huvudet, delar sig, rinner ner. Slumpade droppar *"make little sense"* (runda 3).
- **Effekten på sitt ljud** (Sanna 28/11): vattnet ur kannan, stänk och droppar syns när ljudet hörs, och ljudet läggs på det ögonblick dropparna landar (065: `FOTDROPPAR` landar 0,35 s efter pipen, med droppljuden).
- Ett nytt väder (snö, regn, löv) är ett lager av små platta kort eller sfärer i kod som faller långsamt och lägger sig **på** sidan, aldrig genom den.

### Inget går genom något

- Korten fälls ner åt samma håll, och det som reser sig först ligger överst. Pärmen slås igen först när alla kort ligger platt.
- Figuren landar **på** ett blad, en sten eller marken. Saker i handen ligger i handens spets, framför tassen.
- Kameran stannar inne i boken och går aldrig under sidan eller bakom pärmen.
- **En statist som sätter sig på ett kort** (fjärilen på blomman eller vassen) sitter minst 0,045 framför kortet och lite över dess topp. Vingarna fälls runt sin rot och svänger bakåt, och sitter fjärilen närmare går kortet genom vingen (062: vasskolven genom fjärilens högra vinge, Sanna 29/11; rättat i `vass()` i `boken.js`).
- **Kontrollen i 3D (2026-12-10):** `node avsnitt/<NNN>/scener/render.mjs avsnitt/<NNN>/scener/boken --snabb --kontroll` går igenom hela scenen var 0,2 s (`--steg`, `--fran`, `--till`) och listar tider där ett kort skär genom ett annat kort, sidan eller en sak (bara täta pixlar räknas, foten får stå på något) och där kameran är så nära något att linsen skär av det. Den listar också **figurer som står still** i bild i 2 s eller mer (`stilla sedan 3:00.6: leoparden`); andning och blinkning räknas inte som rörelse, så en sådan figur borde titta, luta huvudet eller reagera. Kör den före slutrenderingen och efter varje fix som flyttar något. Den ersätter inte de täta bilderna: den ser inte en tass som hamnar bakom ett kort eller en sak som svävar. Ge korten `m.name = 'leoparden'` så att listan säger vem (076 gör det i `inst()`).
- Täta bilder (6 per sekund) i QA runt öppningen, varje hopp, varje kort som fälls upp, saken i handen och stängningen.
- **Saker flyttar sig inte själva.** En sak som byter plats bärs, tas eller ställs ner av figuren, med armen och en böjning (062:s hink). Ställ ner saken där figuren står, inte tillbaka där den ritades (065:s kanna flög själv ut ur bild).
- **En sak som lämnar handen går runt figuren, inte genom den.** Ska saken till något bakom figuren, går banan förbi kroppens kant innan den byter djup. Ställ figuren bredvid målet, inte framför (064:s pinne genom kaninens huvud).
- **Tassen räcker bara så långt riggen når.** Saker som figuren plockar upp ligger där tassen når. Figuren går fram och hukar, och armen flyttas aldrig mer än ca 25 px från axeln i ett stycke, annars lossnar den från kroppen (064:s `racka()`).
- **Bytet mellan en 3D-sak och en sak i riggen syns inte.** Samma ljushet, färg och storlek före och efter (ett kort med Lambert-ljus blir mörkare än riggens platta bild). Jämför bildrutorna i full storlek och tona över två bildrutor.
- **Inget ritas över figurens ansikte som kan läsas som tårar:** regn, stänk eller andningspuff. Undantaget räknas i bild (rutan runt figurens kort), inte bara i djupet.

### Bokkollen

Gå igenom stillbilderna i grind 6a och förhandsvisningen med den här listan, före Sanna. (Punkt 1–3 går att räkna i kod och borde bli en `--bok`-koll i `verktyg/qa-scen.py`. Den finns inte än.)

1. **Kanten:** i varje vy utom öppningen och stängningen ligger bildens fyra hörn på sidan eller pärmens insida. Inget bord, ingen vägg, ingen pärmkant.
2. **Skuggor:** varje urklipp som kastar skugga har sitt eget djupmaterial (`customDepthMaterial: djup(map)` eller `alphaTest`), annars blir skuggan en fyrkant. I 064:s förhandsvisning (21:23 den 27/11) låg en fyrkantig skugga under snöbollarna vid ca 2:03. Orsaken är inte undersökt.
3. **Kortens rutor syns inte:** ett kort som tonas eller maskas i kod (snö, frost, höstton) ska hålla sig inom urklippets alfa. I samma förhandsvisning syntes kullkorten som grå rektanglar med raka kanter bakom trädet vid ca 2:25. Orsaken är inte undersökt.
4. **Den vita kanten syns** mot det som ligger bakom, också på ljus mark (se *Puts att pröva*).
5. **Längden** stämmer med det som räknats ur raderna.
6. **Årstiden:** inget lånat kort säger emot temat.
7. **Luften:** inga granar eller buskar som utfyllnad, inte samma trädbild två gånger, inga prickar på marken, inget moln över ett annat moln eller solen (titta i början och slutet av varje vy med himmel), och vassen, stenarna och blommorna skymmer inte varandra.
8. **Färgning i kod håller sig inom urklippet.** Canvas-blandlägen (`saturation`, `color`, `multiply` …) ritar också på genomskinliga pixlar, och en `fillRect` över hela duken gör rutan synlig så fort alfan går över `alphaTest` 0,5. Avsluta varje färgning av ett urklipp med `destination-in` mot originalbilden (064:s `frost()`: kullkorten som grå rektanglar).
9. **Öppningens och stängningens helbild:** inget kort står på sidans vita kant eller utanför gräsarket. Titta på en stillbild vid ca 3,5 s och en i början av stängningen.
10. **Vyer räknade från en plats flyttar med platsen.** En vy som tar sitt mål ur figurens plats kontrolleras mot punkt 1 igen varje gång en plats eller sak flyttas. Står något som berättelsen använder närmare än ca 0,3 från sidans kant (064:s snögubbe), flytta saken inåt i stället för att vrida varje vy. Läs vykommentarerna mot bilden: efter att en figur blivit större eller flyttats stämmer de inte längre (065).
11. **Överlägg i `#ov` har inget djup.** Siffror, klistermärken och gnistor ritas ovanpå allt. Släck dem innan figuren går förbi deras plats.
12. **Inget flimmer:** inga två kort på samma djup (sakerna i en kärra, äpplen i ett träd, en figur vid en stam). Varje sak har sitt eget `dz` (075, fyra rundor).

### Kameran

- Vyer med `verktyg/kamera3d.mjs`: en vy per utsnitt, en svag push in i varje (`skjut`). Halvbild, närbild och halvbild mot huvudsaken har samma fov, så att kameran kan glida mellan dem utan hopp.
- **Glid mellan närliggande vyer** i stället för att klippa (runda 3: *"more smooth camera shots"*). Klipp när platsen i boken byts.
- **Introt är kort med lite rörelse:** kameran driver lugnt mot den stängda boken redan innan den öppnas (runda 4: *"we need a faster intro"*).
- **Kameraåkningar är bra (Sanna 2026-11-29).** Förlagan är 062: kameran driver runt och in mot den stängda boken, gör en lång lugn glidning in i boken (ca 4 s) och åker sedan upp till himlen på *"Himlen är blå"* och stannar där medan kritan ritar solen, utan klipp (`KAM.oppning` och `glid(... 'himmel')` för rad 01a i `boken.js`). Låt kameran åka med handlingen (glida ut med hoppet, in mot blommorna, till sandhörnet när figuren landar) i stället för att klippa mellan stillastående vyer. Åkningarna är lugna och mjuka och följer något i bild.
- **Kameran lite högre och lite längre bort** än man tror (runda 3).
- **Hela uppslaget i bild** när barnet ska titta efter sakerna (runda 3: *"show full scene"*).
- **Slutet** (Sanna 28/11: *"more snappy closing book, camera move on book, nicer transition to the final prenumerera"*): `SLUTET` och `KAM.slutet(r.s, insida)` i `uppslag.js`, samma i alla bokavsnitt. Ut ur boken 0,9 s, korten ner 0,35–1,05 s, pärmen faller allt fortare och slår igen 0,85–1,3 s (`slag`, liten studs), kameran åker upp mot medaljongen 1,3–2,6 s, kritirisen 2,0–2,95 s (runt medaljongen, står, → 0), stängningsraden 3,05 s med `prassel-tyg` vid 0,8 och `landa-mjuk` vid 1,3. Ingen stillastående bok och inget hårt klipp till svart. Prov: `avsnitt/062-sommaren-i-boken/prov/slutet-prov.mp4`.
- Fokus på vyns mål, mer oskärpa i närbilder (0,008) än i halvbilder (0,006) och helbilder (0,003).
- **Landa före klippet, klipp aldrig mitt i en gång.** En figur som hoppar eller går har landat och står still minst 0,5 s före ett klipp. Annars glider kameran med.
- **Det som flyger håller sig i bild.** En båge i en stillastående vy har sin topp under bildens överkant, annars följer kameran med. Kolla med stillbilder var 0,1 s.
- **Inga moln halvt i bildkanten.** Ett moln som skärs av överkanten läses som en ruta, särskilt ett grått. Flytta vyn så att molnet är helt i bild eller helt ute.
- **Närbilder högt upp tas lite underifrån.** Rakt fram blir kullarnas vita kanter breda krämvita band bakom en sak uppe i ett träd. Lägg kameran under saken, så att himlen och kronan blir bakgrund, eller öka oskärpan.

### Kritan ritar i boken

Allt via `verktyg/kritan-ritar.js` (skillen `kritan-ritar`) och `kritan()` i `uppslag.js`, så att kritan ritar likadant i varje bokavsnitt. Avsnittet ger bara `KR.teckning(namn, bild, kontur, ruta, yta, tider, fyllning, väntplats)` och skriver ingen egen krit-kod.

**Reglerna (Sanna 2026-11-28, *"the line dont follow crayon animation … no crayon texture … the angle is weird"*):**

1. **Linjen följer spetsen.** Linjen och spetsen räknas i samma enheter (ingen `non-scaling-stroke`), så att det som är ritat slutar exakt under kritans spets i varje bildruta.
2. **Vaxkrita.** Linjen går genom `kritKorn` (korn, ojämn kant, nytt korn 6 gånger/s) i en mörk ton av sakens egen färg (`linjeFarg`), 14 px bred i bild.
3. **Stående mot kameran.** Teckningen står upprätt på sakens fotpunkt (botten mitt i bildens synliga ruta), i den storlek saken får på ytan, utan lutning och perspektiv, och tonas över till 3D-urklippet. Den ritas aldrig liggande på en sida eller på marken. Hjälpsaken står uppe (eller poppar upp) när fyllningen är klar, så att bilden och kortet möts. En sak som ska ligga ner efteråt (064:s pannband på snön) ritas ändå stående och fälls ner efter fyllningen.
4. **Gissbar.** Ytterform + 2–6 detaljstreck som syns i den storlek teckningen ritas (inte små hål eller prickar). Teckningen är minst ca 15 % av bildens höjd medan den ritas: välj en närbild för ritandet om saken är liten i helbild.
5. **Samma tider.** Kritan kommer på 0,4 s, ritar 2–4,5 s, glider till väntplatsen på 0,7 s, svajar under gisspausen (3 s), fyllningen tar 0,5–0,8 s. Kritan × 1,25 i närbild (runda 4: *"bigger crayon"*).
6. **Godkänn på stillbilder före omrendering.** `render.mjs <scen> --krita` ger ett ark per teckning (`stills/krita/`) på någon minut, och `--snabb --fran --till` en kort film av bara ritandet. Sanna säger ja till arken innan avsnittet renderas om (ca en timme). Proven för 062–065 ligger i `produktion/three-rum/popupbok/krita-prov/` (`fore/` och `efter/`).
7. **Teckningen blir klar före namnet.** Fyllningen är klar minst 0,4 s innan Malin säger vad det är, så att barnet hinner se och säga det själv. Kortet som tar över efter teckningen är upprätt från första bildrutan det syns. Ett kort som fälls upp med `reser()` efter fyllningen ger teckning, sedan liggande, sedan resning (063:s halsduk).
8. **Kritan ritar på fri mark.** Platsen för teckningen är fri från andra saker i både helbild och närbild: inget ekollon, ingen stam eller sten inne i konturen.

**En omrendering i taget (Sanna 2026-11-28, *"after layout"*):** en rendering av ett bokavsnitt tar ungefär en timme. Samla allt som väntar (kritan, uppslagets layout, rättningar) och rendera **en gång** när allt är godkänt på stillbilder. Rendera inte om ett avsnitt medan en annan session har ocommittade ändringar i dess `boken.js` eller `uppslaget.js`; vänta tills den rundan är godkänd och committad.

Den första teckningen ritas på pärmens insida (himlen), den andra i uppslaget, där kortet sedan fälls upp med ett `pop`.

### Ljuset och djupet (076, Sanna 2026-12-11)

Godkänt i 076 efter stillbildsprov och ett rörligt prov (`avsnitt/076-leoparden-halsar-pa-djuren-i-boken/prov/ljus/`). **Ligger i `uppslag.js` och gäller alla böcker** (Sanna 11/12 *"move the light into uppslag.js for all books"*): `ljuset(scen)`, `djupskarpa(SC)` och `figurKort()` ger allt i tabellen, avsnittet skriver inget eget. `?gammaltljus` ger det gamla ljuset, för att jämföra. En färdig film ändras först när den renderas om.

| Vad | Hur (076) |
|---|---|
| **Mjuka skuggor** | `R.shadowMap.type = THREE.PCFShadowMap` och `ljus.shadow.radius = 8`. Inte `PCFSoftShadowMap` (den struntar i radien) och inte `VSMShadowMap` (hundens skugga vid tassarna försvann) |
| **Varmt huvudljus, halverat** | `ljuset(scen, { himmel: ['#FFF6E7', '#C8A37A', 1.9], sol: ['#FFE3BE', 2.65], hojd: 3.4 })`. Det första provet (sol `#FFD6A0` 3,1, himmel 1,55) gjorde himlen turkos och gräset grumligt (*"turn down warmth"*) |
| **Kontaktskugga under figuren** | `figurKort()` lägger en mjuk oval (0,21 × 0,075 för en figur på 0,335) under fötterna. Den krymper och tonar när figuren hoppar (borta vid 8 cm) och syns inte när figuren är nere i vatten. Avsnitt med en egen skugga under figuren skickar `kontakt: false` (063, 065, 068, 072), och 062 där grodan badar. Kortens egna kontaktskuggor har opacitet 1,7 |
| **Skärpan på figuren, mer oskärpa bakom** | figuren är skarp när hon syns i bild och står närmare än vyns mål, annars målet (Sanna 11/12, 076 0:39 *"focus looks a bit odd"*: leoparden blev suddig framför stalldörren). Vyns oskärpa × 1,5 och bländaren × 1,8 |
| **Alla djur i bild skarpa** | skärpan täcker en zon från det närmaste till det bortersta djuret i bild, och bara det utanför zonen blir oskarpt (Sanna 12/12, 076 0:47 *"fix focus so horse is not out of focus"*). Kod: `skarpZon()` i 076 `boken.js`, kopiera den till böcker med flera figurer |
| **Bortre kullar i dis** | breda kort längst bak (bredd över 2, z under −0,4) blir ljusare och blåare: 0,2 på den bakre kullen, 0,1 på den främre, 0,14 på fälten. Bara i varmt dagsljus (solens styrka över 2, alltså inte vintern eller natten i 073) |
| **Molnskugga** | ett plan 1,4 × 0,7 på sidan (`SIDA + 0,0006`, under kontaktskuggorna) med mjuka mörkblå fläckar (`rgba(20,40,70,…)`), opacitet 0,5, som driver långsamt (x: 0,5 · sin(2πt/70), z: 0,05 + 0,25 · sin(2πt/110)). Bara i varmt dagsljus: på snön blev den en grå fläck |
| **Bondgårdsljus (075, 076, 077, 080)** | `ljuset(scen, BONDGARD)`: nästan neutralt (himmel `#FFFFFF`/`#C6CBC4` 2,25, sol `#FFF6EA` 2,2), kontaktskuggorna × 0,65 och molnskuggan 0,25. Det varma ljuset gjorde vitt gult (hinken, kon, kanterna) och skuggorna hårda (Sanna 2026-12-15: *"shadows might be too harsh and also a bit yellow tint"*). Vitt i bild gick från (241, 224, 195) till (241, 243, 236). Nya bondgårdsböcker tar `BONDGARD` |
| **Neutralt ljus i alla dagsljusböcker (097, Sanna 2026-12-17)** | Det varma standardljuset såg gult ut också på lekplatsen (*"ljuset ser lite gult ut"*), så **nya böcker i dagsljus tar `ljuset(scen, BONDGARD)`**, inte bara bondgården. Ingen extra gul ton ovanpå: när kritan ritat solen värms ljuset högst 0,03 mot `#FFE8CC` (0,12 mot `#FFD9A8` var för gult). Vinjetten grå `rgba(30, 32, 40, 0.10)`, inte brun. Natt, vinter och regn behåller sitt eget ljus. **Kopiera inte ljuset från ett äldre avsnitt** (Sanna 2026-12-20: 103 kom ut för varm, för att `scen.js` kopierades från 096 som har `ljuset(scen)`): mallen `avsnitt/_mall-kritans-bok/` har BONDGARD och grå vinjett i `storyboard/scen.js`, `scener/boken/boken.js` och `index.html`, och i fframes tas 097:s BONDGARD-gradering. `qa-scen.py` flaggar `ljuset(scen)` utan argument och den bruna vinjetten från avsnitt 103 (`ljus kod`) |
| **Kontaktskuggan vid sidvändning** | krymper med kortet när det fälls (`k01((e − 0,35) / 0,55)`), slocknar inte på en bildruta: ett dussin kort i rad blinkade i varje vändning (Sanna 2026-12-15, *"a bit flickery"*) |

**En sak i tassen (076 korgen, Sanna 11/12 *"flies in the air, need to be closer to body"*):** saken hänger från tassen intill kroppen, 4 cm innanför riggens tasspunkt, med handtaget i tassen, och följer kroppens gupp i stegen.

**Provat och bortvalt (11/12):** grästuvor nära kameran för en suddig förgrund (blev skarpa fläckar mitt i bilden och försvann i närbilderna) och papperskanter bakom korten (syntes knappt, och lagret lyste igenom springan mellan stalldörrens halvor). Föreslå dem inte igen.

**Tid:** förhandsvisningen (`--snabb`) gick på ca 0,5 s per bildruta. 076 (5:33) tog 35 min med `render-delat.mjs --bitar 4 --samtidigt 2`.

### Puts att pröva (genomgången 2026-11-27, inte beslutat av Sanna)

Det här syntes när de fyra förhandsvisningarna lades bredvid varandra. Pröva var och en som ett stillbildsprov (med och utan, sida vid sida) och låt Sanna välja, innan det blir en regel ovan.

- **Tom mark.** I halvbilderna är marken ofta nästan halva bilden i en enda ton (063:s senapsgula, 064:s vita). Inte prickar (vårens vita prickar togs bort 28/11, se *Uppslaget*), men några riktiga urklipp i förgrunden vid bildens kanter (062 och 063 fick grästuvor ur `gras.png` och en sten 28/11, *"some small grass fg assets"*), och en svag variation i markens ton.
- **Ljus mark (snö, sand, en ljus färg).** 064:s snö blir helt vit, utan kritstreck, och den vita kanten runt kaninen och snöbollarna försvinner. Förslag: blåaktigt benvit mark med synliga kritstreck, mjuka blå kontaktskuggor, och en svag blågrå skugga utanför den vita kanten.
- **Skuggor på korten längst bak.** 063:s ek och 064:s granar kastar stora skuggor över kullarna. 062:s luftiga uppslag och 064 har nu `receiveShadow = false` på kullarna (062 lägger också den bakre kullen i dis, `#D8E6D2`). Pröva samma i 063 och 065.
- **Läget före förändringen.** 064 före snön är avmättat i kod och blir grågrönt och ser ofärdigt ut. Förslag: flytta färgtonen mot kallt blågrönt i stället för att ta bort färgen, eller gör en Flow-edit med samma form som 063:s höstkullar.
- **Armarna i vila.** Räven och kaninen står med armarna rakt ut i de flesta bilder. Förslag: en vilopose med armarna snett nedåt, och lyft dem bara för en gest. Samma målade armar i en bit, inga böjda.
- **Stam utan krona.** I närbilder på saker på marken bredvid ett högt kort (063:s ekollon och svamp) fyller en avklippt stam övre delen av bilden. Förslag: flytta kameran i sidled eller ge kortet mer oskärpa. Med låg kamera är det regel att välja mellanstora träd (se *Uppslaget*).
- **Papperskorn över bilden.** Bokfilmerna har inget papperskorn över hela bilden, som julkalendern får i masteringen (0,45). Pröva det i `film/satt-ihop.sh`, inte i scenen.

### Från en annan popup-boksång (studerad 2026-12-06, inte beslutat av Sanna)

En svensk barnsång på YouTube (2:50, en tandborstningssång) berättas i en popup-bok som vår och byter plats genom att **vända blad**. Sanna: *"too busy but like the transitions and book feel … also the fluid motion and depth in water"*. Det som var för rörigt tar vi inte: kameran rör sig hela tiden (38 åkningar på 2:50, en ny vy var 3:e sekund, inget klipp alls), sex figurer i bild till slut, karaokerad och sifferrad överst, täta bakgrunder med granar och buskar. Det som är värt att pröva, mätt bildruta för bildruta:

- **Bladvändningen, ett platsbyte på ca 3,5 s utan klipp.** Vårt recept har i dag ett uppslag och klipper om platsen byts. Så här gör förlagan:
  1. Sista ordet i raden klingar ut. Kameran drar sig ut till hela uppslaget, med bordet i kanten (0,3 s).
  2. **Korten fälls ner platt**, alla på en gång (0,2–0,3 s), figuren också. Uppslaget ligger stilla som en platt bild i ca 0,4 s.
  3. **Bladet vänds framifrån och bakåt:** markbladets främre högra hörn lyfter först, så att bladet böjer sig, sveper snett upp över sidan och reser sig mot pärmen (ca 1 s). Bladets baksida är **nästa uppslags himmel**, så när det står upp har himlen bytts. Under bladet ligger nästa mark, redan där.
  4. Det nya uppslaget ligger platt ca 0,4 s (sakerna syns som tryck på marken).
  5. **Korten fälls upp bakifrån och fram** (träden, sedan buskarna och blommorna, ca 0,7 s), och kameran börjar glida in samtidigt.
  6. **Figuren kommer in från bildkanten**, på sitt kort, och går in mot mitten medan kameran glider in till halvbild (ca 2 s). Repliken kommer när figuren står.

  I `uppslag.js` blir det `NER` och `ORDNING` vi redan har, plus ett nytt blad mellan pärmen och marken (två texturer: mark fram, nästa himmel bak) som roteras kring ryggen med en böj från hörnet. Pröva den i ett bokavsnitt med två platser (till exempel trädgården och dammen), som stillbildsprov först.
- **Öppningen är som vår** (pärmen 0,75 s, himlen reser sig, korten bakifrån och fram, figuren sist med ett skutt, kameran glider in under tiden, första ordet efter ca 5,5 s). Bekräftar receptet, inget att ändra.
- **Slutet: figuren hoppar ut ur boken och vinkar utanför den (Sanna gillar, 2026-12-06: *"i also like character waving on outro outside book"*).** Kameran glider ut, korten fälls ner, pärmen slår igen (ca 1 s), kameran sänks till bordets höjd med den stängda boken suddig bakom, och figuren skuttar in framför boken och vinkar hej då i 4–5 s. Kan ersätta åkningen upp mot medaljongen före kritirisen, eller komma före den. Används i 075 och 076 (`UT_T` i 075:s `rader.mjs`, se avsnitt 7). Var först tänkt som en egen sak i `SLUTET` i `uppslag.js` (figuren redan riggad på sitt kort, vinka bakom kroppen men högt enligt *Figuren på kortet*).
- **Djup i vattnet.** Dammen speglar stranden, träden och figuren upp och ner, med svaga vågrörelser i sidled som bryter spegelbilden. Tunna vita glimtar driver långsamt över ytan, strandkanten är mörkare och mitten ljusare, utan kontur. Vår damm (062) har ringar men ingen spegling. Pröva en speglad, vågig kopia av korten närmast dammen i kod (samma kort upp och ner, ljusare och lite genomskinliga, förskjutna med en långsam sinusvåg i sidled), och några glimtar.
- **Flytande rörelse.** Figurerna står aldrig helt still (andas och gungar lite hela tiden), och kameran accelererar och bromsar mjukt. Vi har redan andning och `glid()`, men titta efter stillastående bildrutor mellan rörelserna.
- **Ett uppslag per vers.** Varje plats ger ett nytt djur och en ny rad om tänderna, och vändningen markerar att något nytt kommer. För oss betyder det högst två platser (regler.md), alltså **en** vändning per avsnitt, och ingen ny figur per uppslag (högst 3 figurer).

#### Provat i `produktion/three-rum/popupbok/vand-prov/` (2026-12-06–07, förhandsvisning, inte godkänt än)

**Sedan dess:** 075 började med den här böjda vändningen och landade i en mycket enklare (bladet fälls rakt bakåt som en flik, ca 2 s), se *Sidvändningen* i avsnitt 7. Gången in, trycken och djupskärpan nedan gäller fortfarande.

Dammen med spegling, bladvändningen och kaninen som går in och vinkar, utan röst (13,5 s). Slutet utanför boken provades i 062 med `?slut=ut`. Det här fungerade, i sex omgångar med Sannas feedback:

- **Bladet böjer sig från främre högra hörnet** (Sanna: *"not a stiff page"*). Varje kolumn av bladet är en båge: vinkeln växer med avståndet från ryggen, högst rakt upp (så bladet aldrig går bakom pärmen), med en ledning i sidled (höger först, `LEDA` 0,5) och en krökning som är störst mitt i vändningen (`KROK` 1,2). Marken, dammen och nästa himmel böjs i samma form, med 24 steg ut från ryggen.
- **Korten på bladet böjs med.** Stela kort stack igenom det böjda bladet. Under vändningen syns i stället böjbara kopior av de nedfällda korten: ett delat plan, i den platta posen, med fler steg i sidled för breda kullar (ett per 0,08).
- **Alla kort ligger platta innan bladet lyfter.** Korten ner 0,3 s, bladet 0,8 s senare (1,15 s långt), nästa uppslags kort upp 0,25 s efter att bladet står, bakifrån och fram på 0,6 s. Raden med vändningen behöver ca 3 s.
- **Tryckta baksidor** (Sannas idé): ett nedfällt kort visar sin bild svagt, som ett tryck på papperet (papperets färg där bilden finns, bilden ovanpå med 50 % täckning), i stället för vitt. Tre saker gjorde det rätt:
  - **Trycket ligger som kortet, inte vänt för tittaren** (Sanna 2026-12-07: *"prints look upside down before fold up"*). Korten fälls framåt, så bildens topp ligger mot oss och reser sig först. Vänds trycket så att det ser rättvänt ut ovanifrån, så vänder bilden sig när kortet reser sig.
  - **Egen höjd per kort**, annars flimrar de (Sanna: *"flickery"*): det främsta fälls först och ligger underst, det bakersta överst (0,002 + 0,0012 per kort, som `FALL.upp`). Bladet med korten ligger 1 mm högre än nästa uppslags tryck, så de ligger under det tills bladet lyfter.
  - **Figurens tryck fryses** när den ligger ner. Riggens boil ritade om trycket varje bildruta och flimrade.
- **Kameran glider in medan korten fälls upp** (2,9 s, från hela uppslaget till halvbild), inget stopp emellan.
- **Figuren fälls upp med korten och går sedan inom bild** (Sanna: *"walk in frame not be cut in"*). Hon ligger tryckt på nästa uppslag, reser sig sist av korten och går ca halva bildens bredd med riggens steg (`L.steg`, fasen ur vägen som 064:s `gaM`/`gaN`, jämnt antal steg, vänder sig åt det håll hon går). Kameran glider in och **stannar först**, sedan går hon över en stilla bild (ca 1,8 s) och stannar strax till vänster om mitten. Tre skutt in från bildkanten (första omgången) avvisades: *"walk in better rig"*.
- **Vinka utan armens rot** (Sanna: *"not see the root of arm"*, *"still see edge of bottom arm"*). Kanels arm är kort, så dess runda rotände syns bredvid kroppen vid alla höga vinklar. Det räckte inte att sänka vinkeln. Det som fungerade: 91 ± 5° och axeln 36 px in bakom kroppen medan hon vinkar (`gom` 0,18, tonat med vinkningen), så att tassen och underarmen syns men inte rotänden. Den delade `vink()` i `uppslag.js` (115 ± 18 med `stor`) är oförändrad, så kontrollera grodans vinkning i 062:s slut på samma sätt.
- **Ingen kamerarörelse medan figuren går** (Sanna 2026-12-07: *"jagged cut in motion"*, *"like bunny walking and then repeated fast"*). Två fel, i två omgångar:
  - **Två `glid()` i rad hoppar.** En andra glidning som börjar innan den första slutat gav en bildruta med fel vy. Börjar den efter, startar den ändå inte där kameran faktiskt är (vyn efter en glidning har en egen push), så kameran hoppar när den slutar. Gör en glidning per förflyttning, mot den plats där kameran ska stanna.
  - **Zoom in under gången får figuren att glida bakåt i bild.** När kameran går in mot en punkt bredvid figuren skjuts hon utåt i bild samtidigt som hon går inåt, så gången ser ut att börja om. Låt kameran stanna först och figuren gå sedan.
- **Djupskärpan och kortens baksidor** (rättat i `djupskarpa()` i `uppslag.js`, gäller alla bokavsnitt från 2026-12-07). Kortens baksidor (vitt papper eller tryck) saknade eget djupmaterial, så skärpepasset ritade dem som hela rektanglar på kortets avstånd. Runt figuren blev en bred rektangel skarp och kullarna utanför suddiga, och kullarnas linjer såg avklippta ut i rektangelns kanter. Nu tar en baksida kortets form (förälderns `customDepthMaterial`). 062–065 får det vid nästa rendering och är inte kontrollerade.
- **Dammen** är en spegel (three.js `Reflector`) med egen shader: vågor i sidled, mörkare strandkant, ljusare mitt och glimtar. Den döljs när bladet lyfter.

## 4. Ljudet

Som bilderboken: figurens ljudfamilj (8 känslor), `pop` när kort fälls upp, `prassel-tyg` när pärmen slås upp och igen, `landa-mjuk` när den stängs, `krita-ritar` som slinga medan kritan ritar, `glitter` och `tindra` när teckningen fylls i, `glimt` per sak som barnet hittar. **En matta under hela scenen** som hör till temat (062: `skogsljud` 0,3), Openverse först.

**Musiken** (Sanna 2026-11-30: *"i want same for all"*, sommar, höst, vinter och vår): `assets/ljud/musik/kritans-bok.m4a` i introt (0–9,05 s, tonad 8,2–9,05, borta när kritan börjar rita) och i slutet (från ca 9 s innan boken slår igen, sista tonen när pärmen landar). Samma i alla böcker, aldrig under berättelsen. `film/satt-ihop.sh` lägger på den med `produktion/three-rum/popupbok/musik.sh` (räknar slutet ur scenens längd, sänker musiken under Malin, 3 dB extra sedan Sanna valde den lägre nivån 2026-11-30; musiken ligger då ca 20 dB under rösten). Ingen omrendering och ingen annan ny musik.

## 5. Den delade modulen

Det som är gemensamt för bokavsnitten ligger i **`produktion/three-rum/popupbok/uppslag.js`**, bredvid `bok-parm.js`, och alla fyra avsnitten (062–065) importerar den (2026-11-28). Där ligger bara det som minst två avsnitt gör likadant. Flytten ändrade ingenting i bild: stillbilder före och efter på 20–40 valda tider och var 2,5:e sekund i varje avsnitt skiljer 0, och ljudlistorna är identiska.

| Export | Vad den gör |
|---|---|
| `rader(await import('…/rader.mjs'))` | radernas tider: `RAD`, `S(id)`, `LN(n)`, `MAL(id, n)` (när repliken börjar), `SVAR(id, n)` (figurens svar 0,2 s efter repliken), `rad(t)`, `DURATION` |
| `scenen()` | renderaren, scenen och kameran (`?snabb` ger 960 × 540) |
| `bild`, `lad`, `ruta`, `dataUrl`, `kontur`, `bredare`, `mark(färg, ljus, mörk)` | bilderna: urklipp som textur, bildens synliga ruta (till kritans kontur), `kontur.json`, kullar och himmel utdragna på bredden, markarket |
| `kortmotor(scen, insida, { kskugga, paSkuggsida, mjuk })` | `kort()` (står, med vit baksida och kontaktskugga), `platt()` (ligger på sidan), `pa()` (på pärmens insida). `vik(k, e)` och `stall(k, e)` fäller kortet |
| `fallning(satt, OPPNA, STANG, { slag })` | `upp(korten)` (bakifrån och fram när pärmen slås upp), `ner(korten)` (framifrån när boken stängs), `e(k, t)` (hur uppfällt kortet är), `parm(t)` |
| `figurKort(scen, cam, L, G, { fot, topp, hojd })` | v2-riggen på ett kort: `#kort` → textur varje bildruta (`textur(t)`), boil 2,5 px och vit kant 3 px i bild räknat mot kamerans avstånd, `fig2varld`, `nick`. `vink()` och `gaRikt()` för figurer som 063 och 064 |
| `kritan(cam)` | `teckning(namn, bild, drag, ruta, yta, tider, fyllning, väntplats)`, `rita(t)` för `#ov`, `glimt(t, t0, punkt)` (gnistor på en sak), `skarm`, `affin` |
| `ljuset(scen, { himmel, sol })`, `djupskarpa(SC)` | ljuset med skuggorna; kompositören med `BokehPass` och kortens djupmaterial, `fokus(vy)` |
| `kamera(cam, VY, { blur, lyft })` | `vy()` (klipp), `glid()`, `oppning()` (driver mot den stängda boken och glider in), `slutet(t, insida)` (stängningen, kameran mot medaljongen och kritirisen, tiderna i `SLUTET`), `stangning()` (den gamla), `aktiv(t)`, `plan(längd)` (till `verktyg/kamera3d.mjs`). Vyerna `bord` och `slut` finns i modulen |
| `starta(RD, plan, bildruta, { rost, vol, matta, RIT })` | ljudet ur raderna (Malin, effekterna, kritans ritslinga, mattan) och `window.seek`, `LJUD`, `DURATION`, `TIDER`, `ready` |

Kvar i avsnittets `boken.js` är det som är temat: bilderna, uppslagets kort och koordinater, figurens platser och rörelser per rad, vyerna, det som händer i bildrutan och temats effekter (062: 570 rader av 747, 063: 361 av 548, 064: 387 av 570, 065: 400 av 655). Effekter (ringar, stänk, snöfall, löv, insekter i kod) flyttas hit först när ett andra avsnitt använder dem likadant.

**Uppslaget byggs en gång** (065 och mallen): `storyboard/uppslaget.js` har boken, korten, koordinaterna och vyerna i `byggUppslaget(scen)`, och både `storyboard/scen.js` (grind 5) och `scener/boken/boken.js` (grind 6) anropar den. Storyboarden lägger bara till sitt eget (figuren som platt kort, kritans konturer som platta ark, lägena per rad i `window.rad(s)`), scenen sitt (riggen, kritan, rörelserna). Flyttar man ett kort eller en vy efter Sannas kommentarer ändras båda. 062–064 har uppslaget kvar i båda filerna; flytta ut det på samma sätt om storyboarden ska byggas om.

**Nytt avsnitt:** kopiera `avsnitt/_mall-kritans-bok/` (se dess `README.md`). **Ändra modulen** bara med stillbilder före och efter i alla avsnitt som importerar den: `node avsnitt/NNN/scener/render.mjs avsnitt/NNN/scener/boken <tider>` till en egen mapp före och efter, jämförda bild för bild. Renderingen är deterministisk, så skillnaden ska vara 0.

## 6. Steg för steg

1. Välj tema, figur (med v2-rigg) och huvudsak ur temabladet. Kolla vad som redan finns i `popupbok/bilder/`, `assets/bakgrunder/` och `assets/rekvisita/`.
2. Grind 1: `manus.md` som 064 (statustabellen, kärnan, *Uppslaget – korten*, *Så rör det sig*, *Gissa, lära, lugnt*, replikblocket, regelkollen, öppet). Bokens färg och siluetten står i manuset. Räkna längden ur raderna.
3. Grind 2: `bildlista.md`. Kritans två teckningar (urklipp, tunn kant, kontur), de nya landskapskorten i Flow, det som ritas i kod, och kontrollbilderna i `grind2/`.
4. Grind 3–4: rösten och ljuden som bilderboken.
5. Grind 5: `storyboard/` som 065, stillbilderna i three.js-boken, animatiken.
6. Grind 6a: `scener/boken/` med layouten och vyerna ur storyboarden, en stillbild per rad ur den riktiga scenen, *Bokkollen*, och Sannas ja på stillbilderna.
7. Grind 6b: rörelsen, stillbildsprov för det som är osäkert, förhandsvisningen med `render-delat.mjs --snabb`. I varje feedbackrunda renderas bara de ändrade raderna, och hela filmen en gång när rundan är klar.
8. QA som bilderboken (`bash verktyg/qa-film.sh`, täta bilder runt varje rörelse) och *Bokkollen* en gång till på filmen, sedan feedbacksidan och `harriets-favoriter.md`.

## 7. Lärdomar från 075 – flera uppslag och djur på fyra ben (2026-12-06–08)

075 Leoparden matar djuren i boken är den första boken med **sex uppslag och fem sidvändningar**, **fyra riggade djur på fyra ben** som statister och en sak som figuren kör (skottkärran). Den gick igenom 15 feedbackrundor på tre dagar (ca 60 punkter på feedbacksidan). Det här är vad rundorna lärde, ordnat efter var det hör hemma. Det som är Sannas ord står med citat; resten är vad som fungerade i koden. Förlagan för nästa bok i samma form är `avsnitt/075-leoparden-matar-djuren-i-boken/` (`storyboard/rader.mjs`, `storyboard/uppslaget.js`, `scener/boken/boken.js`, 1 115 rader), och 076 bygger redan på den.

### Formen: ett uppslag per djur

- **Boken vänds en sida per djur** (Sanna 6/12: *"scene need to be improved and much bigger, consider new scene for each animal also, might turn page"*). Varje uppslag är en egen plats på gården (hagen, leran, hagen med grind, hönsgården) med få stora former, och djuret fyller ungefär halva uppslagets höjd i halvbild. Hela boken räknas som **en plats** mot `format/regler.md`; säg det till Sanna i grind 1.
- **Före varje vändning säger Malin vart vi ska** (*"Kom, vi går till nästa djur!"*, *"Vem ska få mat nu?"*, *"Vidare till nästa djur!"*), och **efter vändningen säger hon vad som finns på det nya uppslaget** (*"Titta, en stor hage!"*). Sanna bad om båda (*"add line like vidare till nästa djur"*, *"maybe malin comment on new scene"*).
- **Figuren går ut och in med lugna steg**, inte i hopp: in på 4,0 s (*"slower walk in"*), ut på ca 1,6 s per steg-tagning (*"slower walk out"*). Hon går ut åt höger före vändningen och kommer in efter, och raden räcker tills hon står still.
- **Uppslagets kort fälls upp först när bladet har passerat** (*"fold up items on new page in changing pages for smoother transitions"*), aldrig spökkort under bladet.

### Sidvändningen: enkel slog den avancerade

Sidvändningen gjordes om fem gånger. Den som gäller (fix 10–12, 8/12) är **den enklaste**:

| Runda | Hur | Sannas ord |
|---|---|---|
| vand-prov / fix 4 | bladet lyfts från främre högra hörnet, böjs, korten tryckta på det, 3,25 s | – |
| fix 8 | som en riktig popupbok: varje kort viks ner precis innan bladet under det lyfts och reser sig när bladet passerat, 1,8 s | *"everything do need to go down before turning page?"* |
| fix 9 | kameran drar ut till hela boken, hörnet lyfts, stannar, bladet vänds | *"doesn't look like page is turning, looks like another page come from the side and sweep"* |
| **fix 10–12** | **bladet fälls rakt bakåt kring bakkanten som en flik** (`LEDA` 0, svag böj `KROK` 0,35, ingen ansats), `VANDT` ner 0,4 s + vänd 1,1 s + 0,45 s upp. Kameran glider ut och upp till hela boken medan korten fälls (0,7 s) och in igen när bladet lagt sig (0,8 s) | *"turning pages still look bad. maybe we need to make it more simple"*, *"also a bit too slow transition"*, *"more camera zooms not just cuts"* |

Detaljerna som gjorde fix 10–12 ren:
- **De nedfällda korten trycks på bladets gräs och följer med när det lyfts** (*"can the turned down content follow page along?"*), i stället för egna kopior.
- **Solen och molnen göms medan bladet står mot pärmen och poppar in efteråt**; bladet tonas de sista 0,3 s.
- **Ingen blå blixt:** bladet kastar ingen skugga under toningen (skuggan på pärmen låg kvar och försvann sedan på en gång), och baksidan lyser lite själv (`emissiveIntensity` 0,37, mätt så att bladet har pärmens blå när det står).
- Ett sidvändningsavsnitt behöver ca **2 s per vändning** i längdräkningen.

### Djuren på fyra ben

- **Statisterna är riktiga djur på fyra ben med full rigg** (Sanna 6/12: *"i want the animals to be animals on all fours"*, *"just leo main character on 2 legs"*, *"they must have full rigs … face, legs, tail, ears, neck head"*). Platta kort räckte inte. Receptet är det runda: ett Flow-dockark i trekvartsvy, `docka-spec.json` och `verktyg/djur_rund.py` (ben, svans, ögon, kinder och mun i kod). Riggprovet visas för Sanna innan djuren går in i scenen.
- **Munnen rör sig på djurets ljud,** ur ljudets styrkekurva (`scener/boken/munljud.json`), och sitter mitt på mulen (*"place cow mouth more in center and higher up. animate moo on moo sound effect"*). Mät munnens plats i en närbild; 075 flyttade kons mun två gånger (`MUNFIX`).
- **Gången:** benen svänger i diagonala par, kroppen gungar och huvudet nickar med stegen (*"polish cow walking rig"*). Ett djur som kommer fram bakom något **kliver först åt sidan tills hela kroppen är fri** och går sedan fram, aldrig genom kanten (*"polish animation coming out from behind hö"*).
- **Huvudet som böjs ner** (hönan som pickar) behöver luft i riggens duk, annars klipps huvudet (*"hens head get clipped on bending down to eat"*).
- **Djuren lever i slutet:** alla andas, hönan pickar, lammet betar, kon och grisen låter och skuttar i helbilden (fix 15). Ingen står still i hej då-delen.
- **Glad = stängda bågögon, eller öppna ögon, aldrig mitt emellan.** En glad båge som tonas halvvägs gör pupillerna till mörka skuggor (fix 15). Proppmätt: bågögon, stort leende, puffad mage, lutar sig bakåt och andas djupt.

### Gissa på ljudet

- **Djurets ljud kommer först, sedan *"Hör du?"*** (*"add moo sound befroe malin say hör du"*), sedan ljudet igen, frågan och gisspausen. Inget rör sig och kameran glider långsamt in mot gömstället (`gomNara`).
- **Variera frågan och ljuden:** *"Vem säger ba-ba-ba?"* i stället för samma *"kluck-kluck"* (*"change up malin from kluckkluck to bababa"*), fem varianter av klucket (*"more varied hen sounds"*), ett bättre bää (*"improve bäää"*). Samma ljudfil två gånger i rad hörs.

### Varje djur får en egen liten vändning

Ett och samma upplägg fyra gånger (låter, gissa, mata, *"Mumsa, mumsa"*) blev för likt. Sanna bad om små berättelser i stället, och de blev filmens bästa delar:
- **Grisen vill ha mer** (*"maybe make an extended fun scene where pig want lots of apples"*): leoparden knuffar äppelträdet, trädet vickar mer för varje knuff (*"more aggressive longer wiggle of tree"*), äpplena hänger i trädet från början (*"make sure apples show from the start"*), de faller, studsar och rullar (rotation = sträckan / radien, ihoptryckt när de slår i marken).
- **Lammet vill inte ha hö** (*"maybe first give hay but sheep want carrot"*, *"some more time for reactions and more clear"*): *"Här får du lite hö, lammet."* – lammet nosar och skakar på huvudet – leoparden förvånad – *"Vad vill du ha då?"* – lammet tittar på moroten, som vickar och glimtar – *"Har du en morot, leoparden?"* – nick. Ett nej, en förvåning och en lösning, med tid för varje reaktion (raden 19 s).
- **Hönan värper tre ägg och kycklingarna kläcks** (*"bigger anticipation when chicks show up"*): hönan tittar sig omkring, fluffar upp sig och skakar allt starkare (*"Oj, vad händer?"*, *"Titta!"*), kameran skjuter in medan hon skakar, ägget kommer, och kycklingarna gissas på sitt *pip* innan de kläcks.

Det kostar längd (se nedan), så välj **en** sådan vändning per djur, och korta väntan i stället.

### Mata och äta

- **Matningen i varv** (*"have leo walk up to wheelbarrow grab food and feed better"*): figuren går till kärran, lutar sig in och tar saken, går till djuret och håller fram den. Ingen sak flyger själv mellan kärran och munnen.
- **En sak per djur, och resten syns** (*"give just one apple and make appelskrutt"*): tre bett med bettmärken och smulor, kvar blir skruttet, som figuren håller upp och släpper på marken där det ligger kvar.
- **Malin säger vad djuret äter medan det äter, och kameran går in på maten** (*"zoom in on hö"*, fix 15: *"Kon äter hö."* över `hoNara`). Säg aldrig att djuret äter något som redan är uppätet (*"dont say få äter morot när den redan ätit upp"*).
- **Tuggljudet hörs:** `nom-2` + `knaper-morot`, inte den tysta `nom-1`, och *"Mm-mm!"* (`mums-8`). Fem tuggljud tätt blev det starkaste stället i filmen (−7,6 LUFS kortvarigt); sänk dem när de ligger tätt.
- **Kornen till hönan kommer ur något figuren gör** (*"improve korn animation spread out, maybe a sack leo turns upside down"*): fröpåsen ligger i kärran från början, leoparden lyfter upp den, häller och lägger tillbaka den (*"dont just appear and go away"*). Kornen är stora nog med mörk kant, annars syns de inte på gul mark. Hönan hackar på riktigt: ansats, snabbt ner med kroppen lutad, upp med en sväljnick, och några korn försvinner per hack.

### Skottkärran och saker som figuren kör

- **Kärran framför figuren, som hon skjuter** (*"position wheelbarrow in front of leo"*, fix 7): urklippet speglat så att hjulet är fram, tassarna på handtagen, handtagen lyfts och kärran lutar kring hjulet, som är ett eget kort och rullar. Hon lutar sig framåt och skumpar i takt med stegen. Mellan handtagen och sin plats går hon **runt** kärran, framför den.
- **Fyllningen syns** (*"make it more visible fills, and zoom in"*): kameran glider in, sakerna poppar upp en i taget (0,24 s isär). Glittret litet (fix 15: kritans gnistor 26 px i stället för 44, en glimt på kärran, inte en per sak).
- **Varje sak i kärran på sitt eget djup**, utan skugga, och följer kärrans gungning (se nästa punkt).

### Flimmer: allt på samma djup flimrar

Fyra av rundorna hade flimmer, alltid av samma orsak: två kort på samma djup (maten i kärran, äpplena i trädet över trädets egna, grisen på stammens djup, äpplena i trädet). **Ge varje sak sitt eget djup** (`dz`, några mm), och lägg aldrig en figur exakt på ett korts djup. Det hör till *Bokkollen*.

### Kameran

- **Lugna push-in på nyckelögonblicken, som 062** (Sanna 8/12: *"förbättra kameravinklar och overall flow, ungefär som kritans bok sommar eller höst"*): `tryck()` i 075:s `boken.js` skjuter in mjukt mitt i en vy och står sedan nästan still.
- **Kameran lite högre i figurernas bilder, och tittar ner på marken som en scen** (`lyft` 0,06–0,11): mindre himmel, mer gräs runt djuren.
- **Långsamma åkningar där ingen går** (*"add some more cool kameraåkningar where they fit"*): in mot gömstället under gisspausen, i sidled medan figuren tittar ut över gården, in mot äggen under väntan. En glidning per förflyttning, aldrig två i rad.
- **Närbilder som rör sig, inte stillbilder:** *"more close zooms"* och samtidigt *"reduce closeups stills here"*. En närbild utan rörelse i bild känns som ett stopp.

### Replikerna

- **Introt:** *"En bok!"* och *"Titta, en bondgård!"* när uppslaget står uppe, inte medan det fälls upp (*"improve intro, something like en bok. titta en bondgård!"*).
- **Säg vad figuren ska göra tidigt** (*"clarify att leo ska mata djuren"*): *"Ska du mata djuren på bondgården, leoparden?"* och *"Nu ska leoparden mata djuren. Kom!"*.
- **Fler korta reaktioner** (*"add more lines overall like oo du var hungrig, här kommer leo med mat"*): *"Här kommer leoparden med maten!"*, *"Oj, du var hungrig!"*, *"Nu är lammet mätt."*, *"Åh, vad söta!"*.
- **`GLES` 1,7 s** i stället för 1,0–1,1 (Sanna 7/12: *"more slow pacing with more reactions"*, *"feels a bit rushed overall"*). Det gäller en bok med många djur och reaktioner; böckerna med en figur har kvar 1,0–1,1.
- **Normalisera röstbanken** till samma ljudstyrka (−18 LUFS, topp −3 dB) när den delas. 075:s filer låg 7 dB isär och en klippte; 076 gör det från början.

### Räkningen

En räkning per film (*rakning-invavd*), och den görs **som en omräkning efter händelsen**: äggen kommer ett i taget utan siffror, sedan räknar Malin om *"Ett, två, tre ägg! Ja!"* med ett klistermärke per ord (*"remove stickers and add them on a repeat count"*). Kycklingarna räknas likadant (*"Ett, två … Tre små kycklingar!"*). Slutets *"En, två, tre, fyra. Fyra djur!"* togs bort; i stället *"Titta, alla djuren!"* och djuren hoppar ett i taget med sitt ljud.

### Slutet utanför boken

Figuren skuttar ut ur boken och vinkar på bordet framför den stängda boken (`UT_T` i `rader.mjs`, rad 44 är 7,75 s) gäller i 075 och 076. Figuren ska stå **på bordet**, inte i bokens höjd (`vik()` skrev över höjden, *"lower leo to the table"*). Hej då-frågan till figuren (*"Ska du också äta nu?"*, rad 37–38) togs bort i fix 15 (Sannas punkt 6:06: leoparden äter inte äpplet): figuren behöver inte göra något eget före hej då när djuren har gjort det.

### Kläder på en låst figur

Leopardens hängselbyxor och halmhatt är **ett urklipp lagt ovanpå riggen** (`klader/lova-klader-lager.png`); figuren själv ändras inte. Brättet klipptes först av riggens duk (*"hat looks clipped"*): mät att kläderna ryms i duken.

### Längden och arbetssättet

- **075 planerades till 3:40–4:00 och blev ca 6:30** (fix 13: 6:38 som film). Allt Sanna bad om var bra, men varje vändning, reaktion och liten berättelse lade till sekunder. Räkna i grind 1 med **ca 4:30–5:00 för fyra djur på fyra uppslag**, eller välj tre djur. 076 siktar på 4:00 och kortar hellre väntan än reaktionerna.
- **Femton rundor på tre dagar fungerade** därför att varje runda bara renderade om de ändrade raderna, med en `--snabb` hel film på slutet. Varje runda står i `manus.md` som *Fix N – byggt* med Sannas punkter och tidskoden, nyast överst.
- **Två buggar av samma slag:** ljudet på rad 02 och `return` i `tryck()` låg efter `//` på en lång rad och kördes aldrig. Lägg kommentarer på egen rad i `rader.mjs` och `boken.js`.

## 8. Temablad

De fyra årstiderna är gjorda (raderna visar hur avsnitten blev, inte de första förslagen). Resten är förslag att utgå från. Figuren ska ha v2-rigg. Varje rad är en kärna, inte ett färdigt manus.

| Tema | Pärm och siluett | Figur | Det som saknas (teckning 1) | Problemet → hjälpsaken (teckning 2) | Temats lek | Barnet säger | Sista saken |
|---|---|---|---|---|---|---|---|
| **Sommar** (062) | orange, solen | grodan | solen på himlen | för varmt → en glass | *"Hopp … plask!"* mellan bladen, och grodan badar | blommorna: röd, gul, lila, rosa | sandslottet, som grodan bygger |
| **Höst** (063) | brun, det orange lövet | räven (först igelkotten), ekorren som statist | löven på eken: kritan ritar ett stort orange löv, och den kala eken fylls av löv som faller långsamt | det blåser och räven fryser → en halsduk, ritad i kod i mossgrönt och senapsgult | *"Hopp!"* i lövhögen, två gånger, och löv på huvudet | löven på marken: rött, gult, brunt, och ekollonen, som ekorren kommer fram till | en svamp, giftig, som man bara tittar på |
| **Vinter** (064) | blå, snöflingan | kaninen, tre småfåglar som statister | snön: kritan ritar en snöflinga, snön faller och marken blir vit | kalla öron → pannbandet från 039 (först en mössa) | *"Rulla, rulla … snöboll!"* tre bollar: stor, mellan, liten | fåglarna i trädet: en röd, en blå, en gul | snögubben av de tre bollarna |
| **Vår** (065) | grön, en tulpan i knopp | musen (först kycklingen), fjärilen och nyckelpigan i kod | blommorna: kritan ritar en gul tulpan, och knopparna slår ut | blommorna hänger, de är törstiga → en vattenkanna | *"Vattna, vattna … upp!"* och en blomma reser sig varje gång, räknade till tre | fjärilen och nyckelpigan på blommorna, och fjärilen landar på huvudet | fågelboet med tre ägg uppe i trädet |
| **Regn** | grå, ett moln | ankan | regnet: kritan ritar ett moln, det börjar regna lugnt | ankan blir blöt → ett paraply | *"Hopp … plask!"* i vattenpölarna (062:s ringar och stänk) | regnbågens färger, en i taget | regnbågen efter regnet, ritad av kritan |
| **En färg** (t.ex. röd) | röd, en färgklick | nyckelpigan | färgen: korten reser sig vita, och kritan fyller i det första röda | nyckelpigan har tappat sina prickar → kritan ritar prickarna | *"Pang … rött!"*: kritan färglägger en sak i taget | de röda sakerna: äpplet, bilen, bollen, jordgubben | en röd ballong (`rekvisita/ballong-rod`) |
| **Djur på en plats** (075, bondgården) | grön, ladugården | leoparden i bondgårdskläder; kon, grisen, lammet och hönan på fyra ben som statister, ett uppslag var | ladugården | djuren är hungriga → en skottkärra full med mat | *"Hör du?"* – djurets ljud – *"Vem säger mu?"*, och *"Mumsa, mumsa …"*; varje djur sin egen lilla vändning (grisen vill ha fler äpplen, lammet vill ha morot, hönan värper) | vad djuren säger och äter, tre ägg räknade | tre kycklingar som kläcks |

- **Färgavsnittet** ligger nära färgsångerna (`format/fargsang-v2.md`), men pratas i stället för sjungs. Ordet och färgen kommer samtidigt.
- **Djuravsnittet:** bara den riggade figuren pratar med Malin. De andra djuren är statister (högst 2 nya, `format/regler.md`), sedan 075 riggade djur på fyra ben (avsnitt 7). Kalla dem alltid vad de är. 076 Leoparden hälsar på djuren i boken (katten, hunden, hästen, åsnan) är nästa i samma form.
- **En ny figur per årstid** blev det: grodan, räven, kaninen och musen. Pärmen byter färg och siluett per tema, så böckerna kan stå i en rad senare.

## Öppet (2026-11-27, efter genomgången av 062–065)

- **075 (2026-12-08):** fix 15 väntar på Sanna; inget i avsnitt 7 är slutgodkänt som film, men varje punkt är Sannas egen kommentar eller hennes val i en runda.
- Inget av de fyra avsnitten är slutgodkänt än. 062 är i runda 7, 063 och 065 i förhandsvisning, och 064 slutrenderas i molnet. Reglerna ovan bygger på Sannas kommentarer rundorna igenom. Läs avsnittets senaste `boken.js` och `manus.md` innan du kopierar.
- `uppslag.js` och `avsnitt/_mall-kritans-bok/` finns inte än (avsnitt 5). Arbetet är startat i en egen session 2026-11-27.
- Bokkollen i `verktyg/qa-scen.py` (`--bok`: kanten, skuggorna, längden) finns inte än, listan under *Bokkollen* görs för hand.
- Punkterna under *Puts att pröva* är förslag och väntar på Sannas val.
- **Kritan (2026-11-28):** de nya reglerna under *Kritan ritar i boken* är godkända (ark i `produktion/three-rum/popupbok/krita-prov/`). 063 och 064 renderas om med dem. **062 och 065 renderas om efter layoutrundan** i samma rendering. Det luftiga uppslaget är standard i 062, 063 och 065 sedan 28/11. Det gamla ligger bakom `?prov=gammal` i 063, bakom `?prov=` (tomt) i 062, och i 065 når `?prov=gammal` det inte, för `LUFT` i `uppslaget.js` testar `.includes('l')`. 064:s pannband ska fällas ner efter fyllningen (regel 3) och vattenkannans detaljstreck göras större (regel 4) innan de avsnitten renderas nästa gång.
- Namnet på serien i bild och på YouTube (*Kritans bok*) är inte bestämt.
