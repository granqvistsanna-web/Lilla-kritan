# Plan: alla figurer i samma riggstil som älgen

> **Byggt 2026-12-23 för 41 figurer på en gång** (Sanna: *"just use the updates to elks to all other characters"*, älgen med svans och personlighet *"approved"*). ⏳ Väntar på Sannas godkännande. Det blev enklare än planen nedan: ingen `nyRigg` i varje figur, utan ett skal runt de gamla riggarna.
>
> - **I en ny scen:** `const K = await v2riggNy('kaninen-kanel')` i stället för `v2rigg(…)`, med `<script src="/verktyg/rigg-nystil.js">` efter `v2-rigg.js`. Sedan samma API. Gamla scener med `v2rigg` är oförändrade (inga `uttryck.html`, `cut/` eller `cut-tunn/` är ändrade).
> - **Ger:** knän, fötter som står platt, handleder, längre benrötter, kritskugga (0,6, kaninens B), fötter som syns när figuren sitter eller sover, sex nya uttryck (`klurig`, `skeptisk`, `overraskad`, `mallig`, `uttrakad`, `busig`) och åtta rörelser (`K.ROR.gladhopp`, `klurig`, `skeptisk`, `overraskad`, `mallig`, `fnissar`, `suckar`, `busig`).
> - **Filer:** `verktyg/rigg-nystil.js` (skalet), `verktyg/nystil-bygg.py` (mäter, bygger `cut-krita/`), `assets/karaktarer/nystil.json` (tal per figur; `skugga`, `sitter`, `sov` och `uttryck` går att ställa in), `verktyg/nystil-kontroll.mjs` (kontroll), `verktyg/nystil-prov.html` (gammal och ny bredvid varandra). Bilder: `produktion/nystil-alla-figurer.jpg`, `produktion/nystil-personlighet.mp4`.
> - **Mjuka öron och svansar** (Sanna 2026-12-23: *"approved, add the soft ears and tails to the new style"*): 26 figurer böjer öronen och/eller svansen i ett nät (`verktyg/rigg-mesh.js`), spetsen lite efter roten. Alla `K.ROR` och `K.vila` har det redan. En egen rörelse i en scen: `K.rita(g, ...K.mjukt(lage)(t))`. Styrkan per figur står i `egna.mjuk` i `nystil.json` (`ora`, `svans`, `sida`: 1 öron uppåt, 0 åt sidan, −1 hängande). Korta öron (räv, häst, zebra, alpacka, quokka) och små tofsar (lamm, gris, wapiti, alpacka) är stela. Stel mot mjuk: `verktyg/mesh-prov.html`, `produktion/mesh-prov.mp4`.
> - **Finputs till älgens nivå, en figur i taget** (Sanna 2026-12-23: lammet, leoparden, hunden, grisen): ✅ lammet godkänt (*"Yes, lamb approved"*). ✅ Leoparden, hunden och grisen godkända (*"Approve all three"*, `assets/karaktarer/leopard-hund-gris-prov.mp4`, `leopard-hund-gris-fore-efter.jpg`). Handinställda tal står under `egna` per figur i `nystil.json`. De vinner över de mätta och ligger kvar när `nystil-bygg.py` körs om; vad varje nyckel gör står överst i `nystil-bygg.py` och `rigg-nystil.js`.
> - **Lekar:** `const L = riggLek(K)` (`verktyg/rigg-lek.js`) ger äpple, gräva, rutschkana med stege och gunga till en figur i nya stilen. Den räknar från figurens egna mått, och det som ska passas in står under `egna.lek`. En figur utan egna händer i `uttryck.html` (grisen) får dem genom `egna.kropp`, som också ger den sätta sig, lägga sig och plocka upp.
> - **Inte med:** fjärilen, ormen, valen, sälen, citronen, doktorerna och de fyrbenta. **Inte gjort:** lekarna för andra än älgen, lammet, leoparden, hunden och grisen, fframes (knän, fötter och mjuka öron bara på kaninen, se avsnittet fframes; de sex uttrycken finns på alla sedan 2026-12-25, ✅ godkänt av Sanna) och prov i en riktig scen eller i three-rum. Lejonet är byggt på `premium/`, inte `premium-v3`.

Skriven 2026-12-23. Bara en plan: inga riggar, bilder eller delad kod är ändrade. Förlagan är `assets/karaktarer/algen-ella/premium/uttryck.html` (commit `0a086b21c` och `4e4d8a2bf`).

## Sammanfattning

**Vad figurerna får:** knän som böjs och fötter som vrids, mjuk kritskugga, bättre sovställning på sidan, saker som hålls framför kroppen, fötter som alltid syns, och sedan älgens lekar (gräva, stege, rutschkana, gunga) och personlighet.

**Vad de behåller:** form, proportioner, färger och ansikte. Inget ritas om och inga nya bilder behövs i våg 0–5.

**Läget**
- 50 figurer har en v2-rigg med `uttryck.html`. Alla bygger på samma motor, `verktyg/rigg-motor.js`, även de som inte står på två ben.
- 13 av dem har redan motorns nyare kroppsrörelser (lägga sig, trappa, stege), och 12 av de 13 kan också hålla saker. De är lättast.
- Nästan alla tvåbenta har lika långa ben under kroppen som älgen: ca 90–125 px mot älgens 97. Älgens knälösning passar därför de flesta, med egna tal.
- 9 figurer har en kort, kantig benrot med en remsa av kroppen på. Den skulle synas när benet böjs. **Kaninen och leoparden är två av dem.** Roten kan förlängas med skript, i benets egen färg.
- Skuggan passar inte alla lika bra. Katterna och dinosaurierna har redan målade skuggor och glans, och leoparden har lite.

**Så skyddas gamla filmer:** det nya ligger i en egen mapp (`cut-krita/`) och slås på med ett enda anrop i scenen. En scen som inte gör anropet ser ut precis som förut, också när en bit av den renderas om.

**Ordning:** gemensam kod med älgen → kaninen (pilot) → leoparden → de sju lättaste → resten i grupper efter hur lika de är.

**Första steget:** vänta tills älgens svans, glada hopp och personlighet är klara och godkända. Lyft sedan ut lederna till motorn och gör kaninen.

**"Leo" är leoparden, `leoparden-lova`.** Sannas ord *"maybe leo should have some form clothes"* (2026-12-06) står i `karaktarer/leoparden-lova.md` och gäller leopardens bondgårdskläder. Lejonet är `lejonet-lage`.

---

## 1. Alla figurer

- **Låst:** ✅ = godkänd av Sanna, så utseendet får inte ändras. ⏳ = inte godkänd än.
- **Avsnitt:** antal avsnittsmappar vars kod nämner figuren, och det senaste. Ungefärligt, och äldre avsnitt kan ha v1-bilden. ABC-filmerna räknas inte.
- **Rörelser:** *ja* = kroppsrörelser och saker i handen finns i riggen. *Nej* = de behöver kopplas in och mätas.
- **Arbete:** litet, medel eller stort, jämfört med varandra.

### Våg 0–3

| Figur | Låst | Avsnitt | Rörelser | Vad som saknas eller är särskilt | Våg | Arbete |
|---|---|---|---|---|---|---|
| Älgen `algen-ella` | ⏳ | bara ABC Ä | ja | förlagan. Flyttas till den gemensamma koden och ska se likadan ut efteråt | 0 | medel |
| **Kaninen** `kaninen-kanel` | ✅ | 35, senast 105 | ja | kort benrot, långa fötter utåt, magen är ett eget lager, målad sovbild | 1 | stort (pilot) |
| **Leoparden** `leoparden-lova` | ✅ | 15, senast 091 | ja | kort benrot, fläckar, lite målad skugga, mage som eget lager, kläder i 075 | 2 | medel |
| Lammet `lammet-ludde` | ✅ | 16, senast 103 | ja | ljus kropp, så skuggan måste vara varm och svag | 3 | medel |
| Hästen `hasten-hulda` | ⏳ | 7, senast 014 | ja | inget särskilt | 3 | litet |
| Hunden `hunden-hugo` | ✅ | 17, senast 091 | ja | inget särskilt | 3 | litet |
| Björnen `bjornen-bulle` | ✅ | 10, senast 074 | ja | kort benrot, mage som eget lager | 3 | medel |
| Zebran `zebran-zebbe` | ✅ | 2, senast 052 | ja | ränder på benen måste följa böjen, ljus kropp | 3 | medel |
| Alpackan `alpackan-alma` | ✅ | 1 (070) | ja | ullig kant på benen, ingen sovbild | 3 | medel |
| Hjorten `wapitin-wille` | ✅ | bara ABC W | ja | hornen i huvudet, mage som eget lager | 3 | litet |

### Våg 4: långa benrötter, men saknar rörelserna

| Figur | Låst | Avsnitt | Vad som saknas eller är särskilt | Arbete |
|---|---|---|---|---|
| Räven `raven-rut` | ✅ | 9, senast 078 | ansiktsmask över kroppen, stor svans | medel |
| Tvättbjörnen `tvattbjornen-tilda` | ✅ | 2, senast 061 | samma bygge som räven | litet efter räven |
| Pandan `pandan-pim` | ✅ | 5, senast 089 | svarta ben där skuggan knappt syns, ljus kropp | medel |
| Katten `katten-kaj` | ⏳ | 14, senast 071 | målad glans finns redan, svart | medel |
| Farmor och farfar `farmor-katt`, `farfar-katt` | ⏳ | 047 | kattens rigg i grått, samma tal | litet efter katten |
| Grisen `grisen-greta` | ✅ | 6, senast 085 | korta raka ben | medel |
| Kon `kon-kajsa` | ✅ | 3, senast 031 | ljus kropp, klocka och band | medel |
| Apan `apan-alfons` | ✅ | 2, senast 074 | rullad svans | medel |
| Åsnan `asnan-ake` | ⏳ | bara ABC Å | klippt med samma skript som älgen | litet |
| Quokkan `quokkan-quinn` | ⏳ | bara ABC Q | älgens kod är en kopia av quokkans | litet |
| Elefanten `elefanten-elsa` | ✅ | 5, senast 097 | breda ben, knäböjen syns knappt | medel |

### Våg 5: korta benrötter, fågelfötter eller annan form

| Figur | Låst | Avsnitt | Vad som saknas eller är särskilt | Arbete |
|---|---|---|---|---|
| Musen `musen-mille` | ✅ | 13, senast 095 | kort benrot | medel |
| Grodan `grodan-gurra` | ⏳ | 13, senast 095 | kort benrot, långa fötter | medel |
| Lejonet `lejonet-lage` | ✅ | 4, senast 016 | använd `premium-v3/`, som har lång rot. Öronen sitter i manen | medel |
| Igelkotten `igelkotten-igge` | ⏳ | 6, senast 014 | kort benrot, taggarna gör kroppen bredare än magen | medel |
| Humlan `humlan-humle` | ⏳ | 7, senast 014 | kort benrot, vingar | medel |
| Nyckelpigan `nyckelpigan-nicke` | ✅ | 2, senast 016 | tunna ben med stor fot | medel |
| Ankan `ankan-agda` | ⏳ | 6, senast 014 | kort benrot, simfötter, näbb | medel |
| Kycklingen `kycklingen-pip` | ✅ | 12, senast 103 | kort benrot, mycket tunna ben | medel |
| Ugglan `ugglan-ulla` | ✅ | 1 (071) | kan redan lägga sig och klättra, men inte hålla saker. Fågelfötter | medel |

### Våg 6: tvåbenta dinosaurier, ödlor, människor och jordgubben

| Figur | Låst | Avsnitt | Vad som saknas eller är särskilt | Arbete |
|---|---|---|---|---|
| Dinon `dinon-disa` | ⏳ | 8, senast 099 | målad glans finns, tjock svans som ligger mot golvet | medel |
| Blå och röda dinon `dinon-bla`, `dinon-rod` | ⏳ | 033 | som Disa | medel tillsammans |
| Rosa dinon `dinon-tuta` | ⏳ | 101 | parkerad med dinoäventyret | vänta |
| Alligatorn `alligatorn-allie` | ✅ | bara ABC A | mycket korta, breda ben, så nästan inget knä | litet |
| Ödlan `odlan-orjan` | ⏳ | bara ABC Ö | klippt med samma skript som älgen | litet |
| Pojken `pojken-olle` | ✅ | 017 | byxor och skor | medel |
| Mamma Mor `mamma-mor` | ✅ | 017 | kjolen döljer knäna, större skala | litet |
| Doktorerna `doktorn-a`, `doktorn-b` | ✅ / 🔧 | 046, 049 | egna huvuden, rockar och klädversioner. Benen har fransig kant | medel |
| Clownen `clownen-kalle` | ⏳ | bara ABC C | stora skor | medel |
| Jordgubben `jordgubben-jossan` | ⏳ | bara ABC J | korta ben, inga armbilder | litet |

### Våg 7: inga knän

De kan få skugga och små rörelser i ansikte och kropp, inget mer.

| Figur | Låst | Avsnitt | Särskilt | Arbete |
|---|---|---|---|---|
| Valen `valen-vilma` | ✅ | 089 | stjärtfena i kroppen | litet |
| Sälen `salen-selma` | ⏳ | bara ABC S | fötterna i kroppen | litet |
| Ormen `ormen-olle` | ✅ | bara ABC O | inga lemmar | litet |
| Citronen, garnnystanet `citronen-cilla`, `yllenystanet` | ⏳ | 074 och ABC | mycket små ben eller bara fötter, inga armbilder | litet |
| Fjärilen `fjarilen-fia` | ✅ | 31, senast 098 | egen kod för vingarna. **Rör den inte:** hon ska ha släta kanter ur `cut-slat/` | inget nu |

### Utanför vågorna

| Grupp | Vilka | Vad som gäller |
|---|---|---|
| Fyra ben | taxen, stegosaurusen (✅), triceratopsen, mamma Tuta, och 22 mappar `assets/rekvisita/*-fyra` | egen variant, se avsnitt 3 |
| Andra dinosaurier | mamma Långhals (✅ närbilder), flygödlan, dinon Rosie (3D) | egna lösningar, passar inte den här riggen |
| Delar finns, men ingen `uttryck.html` | dinon Liten (✅), ekorren | måste riggas först |
| Bara bild | hönan (vald), gula dinon (prov) | måste riggas först |
| Fordon i v1 | bilen, bussen, traktorn, flygplanet | inga ben. Hör inte hit |

---

## 2. Gemensam kod

### Principen

Det nya blir **ett tillval per figur i scenen**, på samma sätt som `sakIn(fig, sak)` redan fungerar:

```js
const K = await v2rigg('kaninen-kanel');
const g = K.figur(x, y, skala, parent);
K.nyRigg(g);          // utan den här raden: exakt den gamla kaninen
```

`nyRigg(fig)` gör tre saker: byter bildmappen till `cut-krita/`, lägger lederna runt benen och händerna, och tar in figurens nya tal. Varje `v2rigg()` har sin egen kopia av talen, så en ny kanin påverkar inte en gammal figur i samma scen.

### Till `verktyg/rigg-motor.js` (en gång)

| Del | Hos älgen i dag | Kommentar |
|---|---|---|
| Lederna | `LED`, `ledBild`, `ledKlipp`, `ledVrid` | Klart: älgens godkända variant med 1 px band (41c556577) ligger i skalet `verktyg/rigg-nystil.js` med varje figurs egna mått. Motorn behövde inte ändras |
| Knän och fotvinkel ur posen | mitt i `rita()` | blir `ledRita(fig, f, p)` sist i `rita()`. Gör inget utan `nyRigg` |
| Fötter som alltid syns | `sittBen`, `fotUt`, posens `benX` | radien 226 och avståndet 78 blir figurens egna tal |
| Sova på sidan | `SOVLIGG` och tyngden mot golvet | bygger på `laggaSig`, som redan är gemensam |
| Saken framför kroppen | `HAND.utanpa` | finns redan i motorn som tillval |
| Line boil | `boil(t, z)` | bara för riggsidorna. Avsnitten har sin egen |
| Svans, glatt hopp, personlighet | görs nu | flyttas när Sanna godkänt dem på älgen |

### Till en egen fil, `verktyg/rigg-lek.js`

Gräva, stegen, rutschkanan och gungan (`GRAV`, `LEK`, `GUNGA`, `klattraUpp`, `rutschSlinga`, `gungSlinga`, jorden). De hör ihop med bestämda saker i rekvisitan och behövs bara i vissa scener. De flyttas i piloten, när kaninen blir den andra som använder dem.

### Till ett gemensamt skript, `verktyg/kritskugga.py`

Älgens skript behöver ändras på fyra punkter innan det går att använda för andra:
1. Mappen, namnet och kroppens ellips är fasta. De ska tas ur figuren.
2. Allt ljusare än 236 räknas som vit kant. Det ger hål i strecken på ljusa figurer: farmor har 13 % sådana ytor i kroppen, zebran 6 %, lammet och pandan 3 %. Kanten ska i stället mätas från ytterkanten och in.
3. Magen är ett eget lager hos elva figurer med ben. Skuggan måste räknas i kroppens mått, annars slutar strecken vid magens kant.
4. Styrkan blir ett tal per figur, från 0 (ingen skugga) till älgens *soft*.

### Per figur: ett block `NY` i figurens `uttryck.html`

Vridpunkterna, uttrycken och poserna finns redan och ändras inte. Det nya är:

| Tal | Vad | Hur det tas fram |
|---|---|---|
| knä och ankel | höjden i 1024-rutan | mäts ur benbilden, justeras för ögat |
| högsta fotvinkel | älgen har 32° | lägre för långa fötter, förslag 12° för kaninen |
| handled | avståndet längs armen | ur `HAND` och armbilden |
| handens punkter | `HAND` | finns hos 12 figurer och Disa och Tuta, mäts för resten |
| kroppens ellips | till sovandet och skuggan | mätt för alla i den här genomgången, ur `body` |
| sovställning | lår, knä, ankel, arm, golv | börjar från älgens, ställs in för ögat |
| sittande | fötternas vinkel och radie | ur kroppens ellips |
| lek | storlek på rutschkana och gunga | ur figurens höjd, bara när en scen behöver det |

### Benrötterna

Kaninen, leoparden, björnen, musen, grodan, igelkotten, humlan, ankan och kycklingen får längre rot med `verktyg/benrot.py` (2026-12-23), som skriver till en ny fil och inte rör det synliga benet. `langre_rot.py` används inte till benen: provet på kaninen skadade vecket ovanför foten, och det skriver över filerna i `cut/`.

### fframes

Nya filmer görs i fframes, och där är riggen egen Rust-kod (`produktion/fframes-bok/src/`). Sex figurer finns där: kaninen, lammet, hunden, kycklingen, dinon Disa och elefanten. **JS-ändringen når alltså inte nya filmer av sig själv.** Lederna måste skrivas en gång till i `rigg.rs`, också som tillval, och Rust-posen saknar i dag bland annat `benX`, `ligg` och `golv`. Det ingår i piloten, annars får kaninen en fin riggsida som inga nya filmer använder.

**Kaninen finns i fframes sedan 2026-12-23 (092).** Tillval i `produktion/fframes-bok/src/kanel.rs`, så äldre filmer (105 m.fl.) är oförändrade: `kanel::rita_ny(…, &ny)` ritar henne med knän, platta fötter och mjuka öron och svans, `kanel::folj(&lage, t)` räknar eftersläpet (samma fjäder som `mjukt` i JS) och `kanel::ny_uttryck` har minerna klurig, skeptisk, överraskad och mallig. Delarna i filmens `media/` ska vara `premium/cut-krita/`. **Inte flyttat:** handleder, sitta med fötterna ut, sova på sidan, minerna uttråkad och busig och de åtta rörelserna (gladhopp, klurig …). Övriga figurer i fframes har gamla riggen.

---

## 3. Fyrbenta djur: en egen variant

De har kroppen från sidan, två benpar och ett eget huvud. Älgens tal betyder inget där.

- **Går att dela:** själva böjen av en målad del, kritskuggan, och regeln att det nya är ett tillval.
- **Måste göras eget:** frambenens knä böjs åt ett håll och bakbenens has åt det andra. Gång i fyrtakt. Ligga ner med benen under sig. Äta från marken med huvudet.
- **Kod som finns:** `verktyg/djur_rund.py`, `verktyg/rigg_fyra.py` och `produktion/fframes-bok/src/fyrben.rs`.
- **Förslag:** ett eget prov på **ett** djur efter våg 3, gärna ett som ett kommande avsnitt behöver. Många av de här djuren har ben ritade i kod, och då behövs ingen bildböj alls.

---

## 4. Det som inte får ändras

1. **Utseendet.** Form, proportioner, färger, ansikte och vit kant. Skuggan är den enda synliga skillnaden när figuren står stilla, och den godkänns för sig.
2. **Armarna.** Raka målade armar i ett stycke. Bara handen vrids lite i handleden. Den vinkande armen är bakom kroppen.
3. **Filerna i `cut/` och `cut-tunn/`.** De skrivs aldrig över.
4. **Standardläget i `uttryck.html`.** Utan `nyRigg` ska figuren vara oförändrad.
5. **Publicerade och renderade filmer.** De renderas inte om för den nya stilens skull.

**Varför standardläget är så viktigt:** scenerna läser figurens `uttryck.html` direkt när de renderas, och 221 kodfiler nämner `v2rigg(`. Ändras figuren rakt av får en gammal film två olika kaniner så fort en kort bit renderas om. Mixar, miniatyrer och språkversioner drabbas på samma sätt. Några äldre avsnitt har egna laddare eller fasta kopior (005, 007, 011, 013, 016, 046, 049), och de fortsätter också att visa den gamla figuren.

**Krocken med låsta figurer:** skuggan är en ändring av utseendet, även om den är liten. Därför behövs ett uttryckligt ja per låst figur. Rörelserna följer det som gjordes på kaninen 2026-11-12: bara kod och uppmätta tal, med bilderna orörda.

**Krocken med ett tidigare beslut:** korn och kritstreck på saker provades två gånger och valdes bort 2026-12-06. Älgens *soft* är ett nytt och senare val, men det gäller älgen. Skuggan ska därför visas och väljas på varje figur, inte antas.

---

## 5. Vågorna

### Så ser varje våg ut

| Steg | Vem | Vad |
|---|---|---|
| 1 | skript | benrot där det behövs, kritskugga, mått ur bilderna |
| 2 | Opus | knä, fot, sova och sitta ställs in för ögat |
| 3 | skript | kontroller (nedan) |
| 4 | **Sanna** | godkänner med ett ark och ett kort klipp per figur |
| 5 | Opus | noterar det i figurens fil. `nyRigg` får användas i nya scener |

**Det Sanna får se per figur:** gamla och nya bredvid varandra stående, skugga av och på, ett posark, och ett klipp på ca 10 s med gå, sitta, sova och äta.

### Kontroller i varje våg

- **Inget gammalt ändrat:** jämför SVG-koden vid 40 tider i alla lägen på alla riggsidor före och efter. Metoden finns i `.claude/skills/lk-figur/nytt-kroppsrorelser.md`. Ska ge 0 skillnader utan `nyRigg`.
- **Täta bilder:** 6 per sekund runt varje böj, landning och grepp. Titta efter skarvar i benen, rötter som sticker fram, fötter som försvinner och saker som går genom kroppen.
- **Posark:** alla poser och uttryck med nya riggen.
- **En riktig gammal scen** med figuren laddas och ger samma bild som förut.
- **En ny testscen** med `nyRigg`, med vit kant och line boil på.
- `python3 verktyg/prompt.py --lista` och `python3 verktyg/qa-scen.py --alla`.

### Våg 0: gemensam kod, med älgen · medel

- **Startar när** älgens svans, hopp och personlighet är klara och Sanna har godkänt älgen.
- **Görs:** lederna, fötterna och sovandet till motorn, `nyRigg`, kritskuggan som gemensamt skript. Älgen går över till den gemensamma koden.
- **Grind:** inget nytt att titta på. Älgen ska vara oförändrad mot den godkända versionen.
- **Risk:** en ändring i motorn når alla riggar. Därför jämförs alla sidor.

### Våg 1: kaninen, pilot · stort

- **Varför först:** används mest (35 avsnittsmappar), har redan rörelserna och finns i fframes. Hon har också två av de svåraste sakerna, kort benrot och långa fötter. Håller det för henne håller det för de flesta.
- **1a, stillbild:** ny benrot och skugga. *Grind: ser hon ut som sig själv, och vill Sanna ha skuggan?* ✅ **Klar 2026-12-23.** Sanna: *"Keep painted, B"*: de målade delarna är kvar, med den svagare skuggan (styrka 0,6, inget streck på öronens rosa). Bilderna ligger i `kaninen-kanel/premium/cut-krita/`; ingen scen använder dem än. Jämförelsen: `premium/prov/kanel-ny-stil-1a.jpg`.
- **1b, rörelser:** knän, fötter, sitta, sova, trappa, äta. *Grind: klipp.*
- **1c, lek:** gräva, stege, rutschkana och gunga. *Grind: klipp.*
- **1d, fframes:** lederna i Rust, en testscen. *Grind: samma rörelse som i JS.*
- **Risker:**
  - De långa fötterna slår i golvet eller varandra när de vrids.
  - Öronen når ut ur bild på stegen, vilket de redan gör i dagens klätterprov.
  - Den nya sovställningen kan vara sämre än hennes målade sovbild. Då behålls bilden.
  - Många små bitar per ben kan bli tungt i `rigg-three.js`, som gör en egen yta per klippt bild. Mäts här.

### Våg 2: leoparden · medel

- Samma steg, utan nytt i den gemensamma koden. Behövs det ändå mycket nytt är koden fel uppdelad, och det rättas före våg 3.
- **Sannas öga:** skuggan över fläckarna och den skugga som redan är målad. Troligen svagare än älgens.
- **Risker:** kläderna från 075 ska följa kroppen när den sitter och ligger. Den långa svansen ska inte gå genom golvet.
- Leoparden finns inte i fframes. Hon flyttas dit när ett nytt avsnitt behöver henne.

### Våg 3: lammet, hästen, hunden, björnen, zebran, alpackan, hjorten · medel

- De har redan rörelserna, så det är mest tal och skugga.
- **Ordning:** hunden och hästen först, sedan lammet, björnen och hjorten, sist zebran och alpackan.
- **Risker:** ränder som bryts i knät, grå skugga på ljusa figurer.
- **Grind:** alla sju på ett ark, ja eller nej per figur.

### Våg 4: räven, tvättbjörnen, pandan, katterna, grisen, kon, apan, åsnan, quokkan, elefanten · stort

- De behöver först kroppsrörelserna och handens punkter, som våg 3 redan har.
- **Ordning:** räven och tvättbjörnen, katten med farmor och farfar, sedan de andra. Åsnan och quokkan tas när deras riggar är godkända.
- **Risker:** ansiktsmasken hos räven och tvättbjörnen, dubbel glans på katten, breda ben hos elefanten.
- **Grind:** två ark, sex figurer åt gången.

### Våg 5: musen, grodan, lejonet, igelkotten, humlan, nyckelpigan, ankan, kycklingen, ugglan · stort

- Störst skillnad i form. Fåglarnas ben är så tunna att en böj kan se bruten ut. Då räcker det att foten vrids.
- **Grind:** ja eller nej per figur, och ett eget prov på fågelfoten (kycklingen) innan ankan och ugglan görs.

### Våg 6 och 7: när ett avsnitt behöver dem · litet till medel per figur

De används sällan. Att göra dem i förväg ger inget nytt i någon film. När en av dem ska vara med i ett nytt avsnitt görs den i den nya stilen då.

---

## 6. Beslut och öppna frågor

### Tre beslut för Sanna

1. **Får kaninen bli pilot?** Det betyder ett ja till längre benrötter bakom kroppen och ett prov med mjuk skugga, fast hon är låst. *Förslag: ja.*
2. **Ska den nya stilen bara gälla nya filmer?** Då behåller allt gammalt sitt utseende, även när en bit renderas om. *Förslag: ja.*
3. **Ska våg 6 och 7 vänta tills ett avsnitt behöver dem?** *Förslag: ja, planera våg 1–5 nu.*

### Avgörs under arbetet

- Hur stark skuggan ska vara på figurer som redan har målad skugga. Visas på leoparden och katten.
- Målad sovbild eller ny sovställning, per figur. Visas bredvid varandra.
- Om de böjda benen ska användas även i gången, eller bara när figuren sätter sig, hoppar och klättrar.
- Vilket fyrbent djur som provas först.
- Vilka figurer som ska flyttas till fframes, och när. Det följer avsnitten, inte vågorna.
