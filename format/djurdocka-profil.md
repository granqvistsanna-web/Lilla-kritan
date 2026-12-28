# Djurdockor i profil (recept, 21/12)

Ett djur som en klistermärkesdocka från sidan: varje del är ett eget klistermärke med vit kant, delarna ligger omlott, och ögat och munnen ritas i kod. Receptet bygger på lejonmetoden (`rekvisita/lejon-fyra.md`, godkänd 21/12), med en ny stil från Sannas fyra bilder 21/12: lejonet, noshörningen, elefanten och strutsen (`assets/rekvisita/*/…-forlaga-2.jpg`).

Används först i Kritans resa (`format/kritans-resa.md`), för djuren som glider förbi bussfönstret, men gäller alla nya djurdockor från sidan.

**Djur som hänger, sitter på en gren eller hoppar** (apan, sengångaren, papegojan och grodan i 107) riggas med `verktyg/djur_lager.py` och en `lager-spec.json` i stället för steg 3 och 4 nedan. Se till exempel `rekvisita/apa-brun.md`.

## Stilen

Så här ser förlagorna ut, och så ska nya djur se ut:

- **Helt från sidan**, vänt åt vänster (mot katten i bussen), stående. Huvudet är också i profil, inte framifrån.
- **Inget målat ansikte.** Ögat (ett syns) och munnen görs i kod, så att blicken kan följa något.
- **Delarna är egna klistermärken** med en tunn vit kant, och de ligger omlott:
  - huvudet med det som hör till (man, horn, snabel), framför kroppen
  - kroppen: en stor, mjukt rundad form som djurets egen kropp, inget klot
  - **de två närmre benen** ligger framför kroppen, var och ett med egen vit kant
  - **de två bortre benen** är lite mörkare och ligger bakom kroppen
  - örat, svansen med tofs och djurets egna saker (elefantens öra, strutsens stjärttofs) är egna bitar
- **Benen är målade** bitar, raka, med en rund fot och små tålinjer. Det är inga kodben (lejonet v1 hade kodben).
- Platta kritfärger med svagt kritkorn, en tunn kritkontur som är lite mörkare än fyllningen, enkla stora former och inga detaljer som plottrar.

## Gången

| Steg | Vad | Godkänns av Sanna |
|---|---|---|
| 1. Förlaga | Sannas bild, eller en ny i Flow med prompten nedan | ja, före dockarket |
| 2. Dockark | Flow-ark med alla delar hela och åtskilda | ja, med `prov.jpg` |
| 3. Rigg | `rund-spec.json` → `python3 verktyg/djur_rund.py <mapp> <namn>` → `cut/`, `<namn>-rigg.json`, `prov.jpg`, `jamforelse.jpg` | |
| 4. Riggtest | `bash verktyg/rendera-plats.sh python3 verktyg/djur_rund_riggtest.py <mapp> <namn> riggtest.mp4` | ja, innan djuret läggs i en scen |
| 5. I scenen | delarna som lager, skuggorna mellan dem, ansiktet i kod (se nedan) | stillbilder före film |

Varje djur får en egen mapp `assets/rekvisita/<djur>-fyra/` (strutsen `struts-tva/`) och en egen `rekvisita/<djur>-fyra.md` med mått, lager och den prompt som faktiskt användes. Gör ett djur per session. Flow har en delad kö, så vänta och försök igen när det köar.

## 1. Förlagan

Flow, Nano Banana 2.1 (0 krediter), projektet `kritans-resa-savann`, högst två referenser: en av Sannas förlagor i den nya stilen (för stilen), plus djurets gamla bild om det finns en (för färgerna).

```prompt
Cute cartoon [ANIMAL] for small children, seen exactly from the side, facing left, standing still, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The head [WITH ITS OWN PARTS, e.g. "with a round orange mane and a small round ear"] is in profile and has no eyes, no mouth and no cheeks. The body is one big soft rounded shape like the animal's own body. The two near legs are separate stickers laid on top of the body, each with its own white rim; the two far legs are a little darker and sit behind the body. [TAIL, e.g. "A thin tail with a small brown tuft hangs down at the back."] Straight simple legs with a soft rounded foot and small toe lines. Soft wax crayon texture, flat warm colors, thin slightly darker crayon outline, simple big shapes, no small details, plain white background, nothing else in the picture. Same style as the reference.
```

## 2. Dockarket

Delarna i förlagan skymmer varandra (benen täcker kroppen, huvudet täcker bröstet). Därför görs ett ark där varje del är **hel**, också där den skyms. Att klippa delarna direkt ur förlagan har avvisats förut: *"stills look messy"* (7/12).

Använd förlagan som enda referens. Anpassa antalet delar efter djuret: lejonet har 8, elefanten har örat och snabeln som egna delar, och strutsen har två ben och halsen ihop med huvudet.

```delar
Character parts sheet for the same cartoon [ANIMAL] puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain white background, parts spaced well apart and not touching. Exactly [N] parts: 1) top left, large: the body alone, seen from the side, complete and whole also where the head and legs cover it in the reference, a soft rounded shape, NO head, NO legs, NO tail. 2) the head alone in profile facing left [WITH ITS PARTS], complete, NO eyes, NO mouth, NO cheeks. 3) [THE EAR / OTHER PARTS, each with a long plain stalk at the base for attaching]. 4) to 7) bottom row: four separate legs seen from the side, all the same shape, straight with a rounded top and a soft rounded foot with small toe lines; two of them slightly darker. 8) the tail alone [WITH TUFT], with a plain stalk at the base. Same crayon style and colors as the reference.
```

Kontrollera arket innan riggen: alla fyra ben är lika (annars blir bak- och frambenen olika), kroppen är hel och slät runt om, och det finns inga ögon eller munnar målade.

## 3. Riggen

Samma skript som lejonet och gårdsdjuren: `verktyg/djur_rund.py`. Nycklarna i `rund-spec.json` står överst i skriptet. Ändra skriptet bara bakom nya nycklar, så att äldre djur inte ändras, och kör sedan lejonet (`assets/rekvisita/lejon-fyra lejon`) och se att `prov.jpg` ser likadan ut.

Måtten från de djur som redan är klara gäller som utgångsläge:

- **Lagren bakifrån och fram:** svans, bortre ben (mörkare, lite högre), kropp, närmre ben, huvud, öra. Det närmre benet ligger alltså framför kroppen här, inte bakom som hos lejonet v1.
- **Vridpunkter:** benen överst där de möter kroppen, huvudet i nacken, örat i roten, svansen där den sitter fast.
- **Vit kant** ca 7 px på arket, tunnare på smala delar. Mät den i scenen med skillen `vita-kanter`.
- **Skugga mellan lagren:** `"skugga": [7, 3, 6, 0.35]` (oskärpa, dx, dy, styrka). Varje del skuggar det som ligger bakom, men bara inom djurets kontur.
- **Ögat:** en mörk oval med en vit glans, cirka 1/25 av huvudets höjd, där ögat skulle sitta i profil.
- **Munnen:** en liten båge i kod. Ingen kind, eller en svag rosa i profil om den syns.
- **Långa rötter** på öron och svans: roten har egen färg, så att ingen stump syns när delen vrids.

Nycklar för profildockorna (från elefanten 21/12; alla är valfria, utan dem blir allt som förut):

| Nyckel | Vad den gör |
|---|---|
| `bitar` | `{"body": [fx, fy], "huvud": …, "svans": …, "ben-…": …}`: bitens ungefärliga mitt på arket (andel av bredd och höjd). Bitarna väljs då efter plats, inte efter storlek, och nio-bitarslogiken hoppas över. Med `ben.sort: "bild"` blir bitarna som börjar på `ben` de målade benen, i den ordning de står (index för `ben.ordning`). |
| `ingen_kant_mot_kropp: true` | huvudets vita kant tonas bort där huvudet ligger över kroppen, bara kritlinjen syns |
| `kropp_bredd` | sträcker kroppen på längden (elefanten 1,12) |
| `vanster` | extra plats till vänster i 1024-rutan, för delar utanför huvudets ruta |
| `snabel_huvud` | `{"rot": [fx, fy], "riktning": grader (180 = vänster), "langd": andel av huvudets höjd}`: snabeln sitter i huvudbiten och böjs mjukt i riggtestet (`boj()`, θ·(d/L)² kring roten) |
| `snabel` | `{"plats", "skala", "vrid"}`: snabeln som egen bit framför huvudet (provat, används inte) |
| `oron[i].rot` | örats fäste satt för hand, i örats egen ruta. `oron: []` går bra. |
| `ora_over: true` | örat ovanpå huvudet utan vit kant mot huvudet. `ora_vift: [grader, period s]` ger ett lugnare eget örvift. |
| `ben.pelare`, `ben.nagel` | kodben som tjocka pelare med tånaglar |
| `ben_fram: true` | de närmre benen (2 och 4) framför kroppen med rund topp (`ben.fram_topp` för kodben) |

## 4. Rörelserna

Lugna, aldrig studsiga:

- Djuret andas (1–1,5 % i höjd kring fötterna), och svansen svänger 6° på ca 2,4 s.
- Örat rör sig ±4°. Djuret blinkar snabbt, sällan.
- **Blicken följer något:** ögat flyttas lite i ögonhöjd och huvudet lutar högst 4° mot det djuret tittar på. I bussfönstret är det katten.
- När klistermärket poppar: ett litet nick (5°), örat spetsas, munnen ler mer, och djuret blir 8 % större i 0,45 s.
- Gång (riggtestet): benen lyfts i diagonala par, kroppen gungar lite. Benen svänger aldrig runt.
- Djuret vänds aldrig runt i bild.

## 5. I en fframes-scen

Gör som lejonet i `produktion/kritans-resa/savann-prov/fframes/src/lib.rs` (`fn lejon`, `fn lejon_ansikte`):

- Kopiera `cut/<namn>-*.png` till scenens `media/` i full storlek (1024). Halv storlek blir suddig i närbild.
- Varje lager blir en `<image>` med sin transform. Skuggan är samma bild genom `#lskugga`, i en grupp med en mask av alla delarna i vitt (`#vitt`), så att skuggan bara faller på djuret och inte på marken.
- Ansiktet ritas efter huvudlagret, i samma transform som huvudet.
- Mitten och fötterna i 1024-rutan sätter var djuret står. I bussfönstret är lejonet ca 470 px högt (giraffen 640) och står till höger om katten.
- Svag line boil som de andra 2D-sakerna (`#boil`, 2,5 px).

## Djuren

| Djur | Mapp | Förlaga | Särskilt |
|---|---|---|---|
| Lejonet i profil | `lejon-sida/` | `lejon-fyra/lejon-forlaga-2.jpg` | **godkänt 21/12.** Manen hör till huvudet. Avviker: större avlångt öga, nos och mun efter Sannas ansiktsbild (`verktyg/profil_ansikte.py`, `'ansikte': 'profil'`), det närmre bakbenet har låret och är speglat, örat speglat så att öppningen vetter framåt. Lejonet v1 (framifrån, kodben) finns kvar i `lejon-fyra/` och ligger i scenen tills profillejonet bytts in |
| Noshörningen | `noshorning-fyra/` | `noshorning-forlaga-2.jpg` | **godkänd 21/12.** Följer receptet: delar-prompten gav lika ben direkt; `bitar` behövs när svansen är lika liten som öronen; `ben: {sort: bild, ordning: [2, 0, 3, 1], inne: 0.8}` med `ben_fram`; öronen bakom huvudet med roten djupt i huvudets ruta |
| Elefanten | `elefant-fyra/` | `elefant-forlaga-2b.jpg` (samma bild som `-2.jpg`) | **godkänd 21/12.** **Sannas val 21/12 avviker från receptet:** örat sitter i huvudbiten (*"ear dont have to be seperate"*), benen och huvudet med snabel och öra är klippta ur förlagan, kroppen och svansen ur ett ark från OpenRouter (Nano Banana 2.1, Flow-kön var full). Alla fyra ben ligger bakom kroppen (närmre ben framför provades och valdes bort), ingen vit kant mellan huvudet och kroppen (`ingen_kant_mot_kropp`), färre vita linjer på de inre delarna. Se `rekvisita/elefant-fyra.md` |
| Strutsen | `struts-tva/` | `struts-forlaga-2.jpg` | **godkänd 21/12.** Två ben, `verktyg/djur_tva.py` (`Fagel`): delarna vrids med sin förälder (`foralder`), halsen böjs mjukt (`boj`). Avviker: delarna klippta ur Sannas bild, vingtofsen målad på kroppen, kind och fransar, tofsen nära kroppen |
| Flodhästen | `flodhast-fyra/` | ny i Flow med prompten ovan (förlaga B) | **godkänd 21/12.** Öronen bakom huvudet. Näsborrar och bryn målas in i huvudbiten (`malat`). Scenen måste rita ögat med `oga_hojd` och munnen med `mun_stil` ur riggen, annars blir det lejonets mun |
| Giraffen | `giraff-fyra/` | `giraff-forlaga.jpeg` (förlaga B av tre) | **godkänd 21/12.** Följer receptet med 8 delar: halsen och huvudet är en bit med vridpunkten längst ner på halsen, så att halsen böjs när giraffen äter. Det målade leendet togs bort för hand ur arket (Flow behöll det). Svansen närmare kroppen (*"closer tail to body"*). Se `rekvisita/giraff-fyra.md` |
| Den lilla fågeln | `fagel-liten/` | `fagel-forlaga.jpeg` (förlaga C av fyra) | **godkänd 21/12.** Två korta ben, eget litet skript `verktyg/fagel_liten.py` som ger en rigg i strutsens form (`djur_tva.Fagel`): huvudet vrids helt kring sin botten när den dricker, vingen bakad i kroppen. Se `rekvisita/fagel-liten.md` |
| Zebran | `zebra-fyra/` | `zebra-forlaga-2.jpg`, ny i Flow med prompten ovan (förlaga A av två) | **godkänd 21/12** (*"nice"*). Följer receptet: delar-prompten gav fyra lika ben, ett av dem mörkare (de bortre benen görs mörkare med `mork` i stället). Huvudet hör ihop med halsen och manen, kroppen utan hals; öronen bakom huvudet med roten i skålens nederkant. Riggtestet med trav och huvudskakning: `RIGG_TRAV=1` |
| Vita räven | `rav-vit-fyra/` | `rav-forlaga.jpeg`, ny i Flow (förlaga A av två) | **godkänd 22/12** (106). Svagt blågrå, svansen fungerar ensam i bild. **Avviker:** båda bakbenen är arkets ben med lår (som i förlagan), båda frambenen det raka, i stället för fyra lika ben. Ny nyckel `ren_kant: true` i `djur_rund.py` tar bort svarta prickar i vecken på yvig svans och päls. De bortre benen mörkare per färgkanal (`mork` med tre tal), så att de förblir blågrå. Se `rekvisita/rav-vit-fyra.md` |
| Sälen | `sal-gra/` | förlaga B | **godkänd 22/12** (106). Fenor i stället för ben, eget skript `bygg.py` i mappen. Se `rekvisita/sal-gra.md` |
| Valen | `val-bla/` | `val-forlaga-a.jpg` | **godkänd 22/12** (106). Fenor, eget skript `val_rigg.py` i mappen, stjärtfenan som egen bit. Se `rekvisita/val-bla.md` |
| Isbjörnen | `isbjorn-fyra/` | `isbjorn-forlaga.jpg` (förlaga D) | **godkänd 22/12** (106). Två av arkets ben används till alla fyra. Se `rekvisita/isbjorn-fyra.md` |

## Lärdomar

- Arket ger rena delar. Att klippa ur förlagan och fylla i det som skyms blir rörigt.
- Benen ska ha samma form på arket, annars ser fram- och bakben olika ut. Lejonet v1:s ark hade olika ben, och därför blev det kodben där.
- Ingen vit kant där en del går in under en annan (benens överkant under kroppen, örat i manen).
- **Svag vit kant inne i djuret (Sanna 2026-12-27, bondgårdsdockorna):** där en del ligger över djurets egen färg smalnar den vita kanten av till en tunn, tät linje i djurets ljusa ton (aldrig genomskinlig, det blir grått på svarta fläckar), ytterkanten runt djuret är orörd. `python3 verktyg/mjuk_innerkant.py <…-rigg.json>`, och `--om` efter varje ombyggnad. Se skillen `vita-kanter`.
- Visa stillbilder i scenen innan hela filmen renderas, och jämför mot förlagan sida vid sida.
- Varje djur kan avvika från receptet när Sanna väljer det (elefanten 21/12: öra i huvudet, ben bakom kroppen, färre inre vita kanter; strutsen och elefanten klipptes ur hennes bild). Skriv avvikelsen i tabellen ovan och i djurets egen fil i `rekvisita/`. Gör den till regel för alla djur först när Sanna säger det.
- Ansiktet skiljer sig mellan djuren (öga, mun, nos). Det som riggen har utöver lejonets (`oga_hojd`, `mun_stil`, `'ansikte': 'profil'`) måste scenen rita likadant som `verktyg/djur_rund_riggtest.py`.
