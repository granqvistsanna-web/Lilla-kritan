# Avsnitt 120 – Bussen till havet

Åttonde avsnittet i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), räknat med 119 Sydpolen: nallen åker buss på havets botten och tittar ut genom fönstret. Fyra djur vid stoppen, tre saker i fikapausen, ingen sång.

Sanna valde havet 2026-12-25 ur [planen för nästa resor](../../format/kritans-resa-plan.md). Stopptabellen, berättelsen och raderna är Claudes förslag, godkända av Sanna 2026-12-25 (*"Godkänn manuset"*).

## LÄGE 2026-12-29

**Förhandsvisning med Sannas sex noter inlagda, 4.57, ligger under Att granska sedan 29/12** (`film/avsnitt-120-forhandsvisning.mp4`, halv storlek, varma melodin). Den förra versionen ligger i `film/aldre/`. De tre nya replikerna är kontrollerade med whisper, men ingen människa har lyssnat på dem än. Den här raden gäller före äldre lägen nedan.

**Senare 29/12, två noter till:** tången efter bläckfisken (2:12) står framför revet, och musiken är sänkt 4 dB i mixen (`MUSIK` i `bygg-gard.py`, hela serien).

## Ändrat 2026-12-29, Sannas sex noter

| Not | Ändring |
|---|---|
| 0:40 klorna | den lilla klon satt spegelvänd: nu böjer den sig in mot den stora (`dockor/bygg.py`) |
| 0:58 fiskar | ett litet blekt stim långt bort efter krabban, och ett efter sköldpaddan. Borta innan nästa del syns |
| 1:17 nallen | närbilden *Nallen sträcker också på halsen!* är borta |
| 1:19 fakta | tre nya rader: 13b, 15 och 15b (godkända av Sanna 29/12, inspelade samma dag) |
| 1:37 armarna | den vänstra armen svävade ovanför stenen. Båda är större och sticker upp bakom kanten |
| 2:12 ubåten | 070:s ubåt i gult glider förbi långt bort när bussen tar paus. Malin nämner den inte |

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-25 (*"Godkänn manuset"*). Förslagen under **Öppet** gäller tills Sanna säger annat | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager och djur | ✅ allt i havet är nyritat. Djuren, dockorna, rörelserna och revväggen med alla lager godkända av Sanna 2026-12-25. Koden för havet, glaset, bubblorna, fikapausen och slutet är klar 2026-12-25, **inte sett av Sanna än**. Kvar: miniatyren | [`bildlista.md`](bildlista.md) |
| 3 · Flow-klipp på nallen | behövs inte, alla härmningar finns | [`bildlista.md`](bildlista.md) |
| 4 · Röst | ⏳ spelas in 2026-12-28 (Sanna: *"28 kör vi på det"*), sist bland de godkända i [inspelningskön](../../produktion/youtube/inspelning-2026-12-28/alla.py) (`alla.py kor 120`). 2026-12-25 ElevenLabs hade 0 krediter kvar (kvoten 622 707). Behovet är ca 900 krediter. 63 repliker, fem tagningar till `produktion/ljud-original/roster/bussen-till-havet/`, sedan `dela-tagning.py` till `assets/ljud/roster/bussen-till-havet/` | `rost-*.txt` |
| 5 · Ljud | ⏳ de två nya ljuden hämtade 2026-12-25 (krabbans klapper, delfinens läte), CC0 eller fria, från Wikimedia Commons. **Ingen har lyssnat på dem än.** Till 28/12: ett gladare delfinläte, om inget av de tre duger. Mixen byggs när rösten finns | [`ljud/README.md`](ljud/README.md), listan under **Ljud** |
| 6 · Stillbilder, sedan förhandsvisning | ⏳ 30 stillbilder ur filmen ligger under Att granska 2026-12-25, kortet `120-stillbilder`, och en grov förhandsvisning utan ljud med raderna som text (4 min 31 s, utan intro och outro) på kortet `120`. Tiderna är skattade tills rösten är inspelad (`langder.py`) | `produktion/kritans-resa/nalle-flow/rendera-hav.sh`, `ljud/text-hav.py`, `stopp/src/havet.rs`, `hav.rs`, `slut_havet.rs` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till havet (avsnitt 120) |
| **YouTube-titel (förslag)** | *Bussen till havet \| Krabba, sköldpadda, bläckfisk och delfin \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | delfinen stor, nallen i bussfönstret, slät turkos bakgrund, "Resa till" med *havet* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på havets botten) och bussen (fönsterbilden, även fikapausen) |
| **Djuren (4)** | krabban, sköldpaddan, bläckfisken, delfinen |
| **Fikapausens saker (3)** | snäckan (hur det känns), sjögräset (vad som växer), korallen (var djuren är) |
| **Stora ögonblicket** | tittut: delfinen simmar iväg, är borta och kommer tillbaka från andra hållet |
| **Kärna** | På havets botten går, simmar och vinkar alla på sitt eget sätt. Den som simmar iväg kommer tillbaka |
| **Barnet övar på** | fyra djur, fyra nya ord (botten, snäcka, sjögräs, korall), att härma (klappa, sträcka på halsen, vinka) och att vänta på någon som kommer tillbaka |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan den varma melodin, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 5:00 med prenumerera-kortet (se **Längden**) |

**Det som skiljer den från de andra:** hela världen är under vattnet, och det stora ögonblicket är tittut. I de andra resorna kommer något fram. Här försvinner det först.

**Krock att undvika:** 110 har flodhästens jättebubbla. Därför är bubblor bara pynt här: små, aldrig större än nallens nos, och Malin nämner dem inte. De är inte heller en sak i fikapausen (se där).

## Så fungerar havets botten

- **Vattnet är ljust turkost.** Nästan vitt upptill, klart turkost längst ner, aldrig mörkblått. Breda, mjuka solstrimmor faller uppifrån och ett svagt ljusnät rör sig över sanden. Det ska kännas grunt.
- **Marken är ljus sand** med låga dyner, koraller i rosa, orange och lila och grönt sjögräs. Glest, med mycket vatten emellan.
- **Bussen rullar på sanden**, precis som på en väg. Den flyter inte och simmar inte. Hjulen lämnar ett litet moln av sand som lägger sig direkt.
- **Bubblor i stället för avgaser:** tre eller fyra små bubblor i rad bakom bussen när den kör. Tutan ger två, bromsen en liten klunga.
- **Rutan är stängd och bussen är torr.** Utifrån får fönstren glas: en svag, ljus ton över nallen. I dag ser de ut som öppna hål. Inifrån ritas inget på rutan (Sanna 22/12), utan bubblorna glider förbi på utsidan och går bakom träramen. Inget öppnas under filmen, och ingen bubbla, fisk eller droppe finns inne i bussen.
- **Allt i vattnet vajar långsamt.** Sjögräset och djuren svävar mjukt, bussen och nallen gör det inte.

## Avsteg från `format/regler.md`

Samma som i 104, 106, 108, 110 och 111: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Inom seriens recept finns fyra avsteg till:

- **Krabban och bläckfisken är vända mot oss**, inte i profil. Krabban går åt sidan, och det syns bara framifrån. Bläckfiskens åtta armar syns inte från sidan. Sköldpaddan och delfinen är i profil och vända åt vänster.
- **En extra rad i vägen in** (01b), för att barnet ska förstå var bussen är.
- **Bussen stannar vid korallen, inte vid introts ikon.** Vågen finns på ytan, och där är vi inte (se **Öppet**).
- **Ingen närbild på djuret vid stopp 4.** Det har ingen faktarad.

## Raderna

⚓ = samma i varje avsnitt. Numren följer filmens ordning. Nallens ljud är valda ur [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) med kartans dB, och aldrig samma fil två gånger i rad.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen ut i havet, **vågen** poppar på ta-da:t med brickan *Havet*. Kritövergången i turkost, och färgen blir vattnet i nästa bild. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: turkost vatten, sol uppifrån, sand, koraller och sjögräs. Bussen rullar in från vänster med små bubblor efter sig och stannar, tut | – | bussen, `leksakstut-2`, `blubb-3` (lågt) |
| landskapet syns helt | 01 *Titta! Bussen har kommit till havet.* | |
| samma bild. Lite sand lägger sig runt hjulen | 01b *Den kör på havets botten!* | |
| kameran går in mot fönstret, nallen ler och vinkar bakom glaset | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vem bor i havet?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

Inga fiskar och inga djur syns här. Glaset tonas bort precis innan kameran glider in, så att den inte ser ut att gå genom en ruta.

### Stopp 1, krabban, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **en röd klo sticker upp bakom en rund sten.** Bussen bromsar | – | |
| klipp: detalj på klon, som öppnas och stängs en gång | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: krabban går ut från stenen, åt vänster, med små snabba steg. Den syns hel och står still | – | `tass` (mycket lågt) |
| krabban poppar | 06 *En krabba!* | `pop` |
| klipp: närbild på de korta benen, som trippar två steg åt sidan. Klipp tillbaka till helbild | 07 *Den går åt sidan, inte framåt!* | `tass` (lågt) |
| **krabban lyfter klorna och klapprar**, lugnt och jämnt: klick, klick, klick | 0,6 s in: 08 *Krabban klapprar med klorna.* | klapper (nytt) |
| klipp: närbild på nallen, som klappar i samma takt | 09 *Nallen klappar med!* | `tass-klapp`, `nalle-glad-2` (−15,0) |
| klipp: helbild. Krabban nickar med hela kroppen | 10 *Hej då, krabban!* | `nalle-hejda-1` (−6,3) |
| tut, landskapet glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Klorna klapprar i luften bredvid kroppen, aldrig mot stenen eller varandra. Krabban är rund och glad, inget nyps.

### Stopp 2, sköldpaddan, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: högt sjögräs. **Ett runt, mönstrat skal syns ovanför.** Bussen bromsar | – | |
| klipp: detalj på skalet, som guppar till | 12 *Hm … ett skal! Vem är det där?* | |
| gisspaus 3 s: sköldpaddan simmar fram ur sjögräset med två långsamma simtag. Den syns hel och svävar still | – | `simma-2` (mycket lågt) |
| sköldpaddan poppar | 13 *En sköldpadda!* | `pop` |
| klipp: närbild på fenorna, som tar simtag | 13b *Den simmar med fenorna.* | `simma-1` (mycket lågt) |
| klipp: helbild. **sköldpaddan sträcker fram halsen** och tittar på nallen | 0,6 s in: 14 *Sköldpaddan sträcker på halsen.* | |
| klipp: närbild på skalet | 15 *Skalet är hårt som en sten.* | |
| klipp: helbild. Sköldpaddan simmar uppåt med nosen först och kommer ner igen, två små bubblor | 15b *Ibland simmar den upp och andas luft.* | `simma-2` (mycket lågt) |
| Sköldpaddan nickar och lyfter en fena | 16 *Hej då, sköldpaddan!* | `nalle-hejda-2` (−5,2) |
| tut, landskapet glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Halsen är en egen målad bit som glider fram ur skalet. Den böjs inte. Den sträcks bara lite, för en havssköldpadda kan inte dra in huvudet.

### Stopp 3, bläckfisken, `rost-4`

En snäcka på sanden och en stor rosa korall glider förbi före stoppet utan att Malin säger vad de är. Inga fiskar syns.

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en stor, låg sten. **En lila arm med ringlad spets sticker upp bakom den.** Bussen bromsar | – | |
| klipp: detalj på armen, som vickar. 0,5 s senare kommer **en arm till** upp bredvid | när den andra är uppe: 18 *En arm! Och en till! Vem är det där?* | `plopp-1` (lågt) |
| gisspaus 3 s: bläckfisken svävar upp bakom stenen, åt vänster, och landar på sanden framför. Den syns hel och sitter still | – | `blubb-3` (lågt) |
| bläckfisken poppar | 19 *En bläckfisk!* | `pop` |
| klipp: närbild på armarna, utspridda som en solfjäder. Alla åtta syns. Klipp tillbaka till helbild | 20 *Den har åtta armar!* | `glimt` (lågt) |
| **bläckfisken lättar lite från sanden och vinkar med alla armarna**, en våg från vänster till höger, två gånger | 0,6 s in: 21 *Bläckfisken vinkar med alla armarna!* | `blubb-4` (lågt) |
| klipp: närbild på nallen, som vinkar | 22 *Nallen vinkar tillbaka!* | `nalle-hej-1` (−4,4) |
| klipp: helbild. Bläckfisken sätter sig igen och nickar | 23 *Hej då, bläckfisken!* | `nalle-hejda-3` (−8,4) |
| tut, landskapet glider | 24 *Då åker vi lite till!* | `leksakstut-2` |

**Armarna är åtta hela, målade bitar.** Varje arm är färdigritad med sin mjuka kurva och ringlade spets, och rörelsen är bara en vridning kring roten under huvudet:

- Fyra armar åt vänster och fyra åt höger, som en solfjäder. Bitarna får inte vara spegelbilder av varandra, då ser det stelt ut.
- **Vila:** ±2°, varje arm i sin egen fas. **Vink:** ±12° på 1,2 s, och nästa arm börjar 0,1 s senare. Det är fördröjningen som gör att det ser ut som en våg.
- De yttersta armarna får svänga mest, de innersta ±6°, så att ingen arm byter plats med grannen.
- Roten är lång och har kroppens färg, och huvudet ligger ovanpå. Då syns ingen skarv.
- Inget böjs i kod: ingen `boj()`, inga kodarmar. Räcker det inte i riggtestet delas armen i två målade bitar med spetsen för sig, som vrids 0,15 s efter.

Armen bakom stenen är en av samma bitar.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 25 *Nu tar bussen en paus.* | bussen tystnar |
| | 26 *Vill du fika och lära dig mer om havet, nallen?* | |
| nallen blir glad | 27 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur den gula muggen**, klunken först | 0,6 s in: 28 *Mm! Nallen dricker varm mjölk.* | `slurp-5`, `nalle-mums-1` (−12,7) |
| muggen är borta. **Ljusblå rullgardin**, kritan ritar snäckan | 29 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 30 *Hm … vad blir det?* | |
| snäckan fylls i | 31 *En snäcka!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| en ljusstrimma glider över snäckan. **Nallen lutar örat mot den och blundar.** Havet susar svagt i 2 s | 32 *Snäckan är hård och slät.* | `glimt`, sedan `vagor-1` (lågt), `nalle-nojd-2` (−18,2) |
| mjukt färgbyte: **korallröd rullgardin**, kritan ritar sjögräset, gisspaus 3 s | 33 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| sjögräset fylls i | 34 *Sjögräs!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| sjögräset vajar långsamt, och nallen gungar med | 35 *Sjögräset vajar i vattnet.* | `simma-1` (mycket lågt) |
| mjukt färgbyte: **lila rullgardin**, kritan ritar korallen, gisspaus 3 s | 36 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| korallen fylls i | 37 *En korall!* | `pling`, `pop`, `nalle-wow-2` (−8,6) |
| **två små fiskar, en gul och en blå, kikar fram bakom korallen** och simmar en bit åt vänster | 38 *Här bor de små fiskarna.* | `plopp-1` (lågt), `nalle-aaa-3` (−7,7) |
| | 39 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 40 *Nu åker vi!* | `leksakstut-2` |

**Snäckan, inte bubblor.** Planen hade bubblor först. De byts av tre skäl: de krockar med 110, en teckning av tre ringar går inte att gissa, och *"bubblorna kittlar"* skulle kräva bubblor inne i den torra bussen. En snäcka känns igen på konturen.

Delfinen varken syns eller nämns i pausen, den är hemlig till stopp 4.

### Stopp 4, delfinen, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en hög, bred korall. **En stjärtfena sticker fram bakom den och viftar.** Bussen bromsar | – | |
| klipp: detalj på fenan, som viftar en gång till | 41 *Oj, vem viftar där?* | |
| gisspaus 3 s: delfinen simmar fram åt vänster, syns hel och svävar still | – | `simma-3` (lågt) |
| delfinen poppar | 42 *En delfin!* | `pop`, delfinen (nytt, mjukt) |
| **delfinen nickar och simmar iväg åt vänster**, bakom nallens huvud och ut ur rutan. En rad små bubblor blir kvar | 0,6 s in: 43 *Oj, nu simmar den iväg!* | `simma-3` (lågt), `nalle-ooo-2` (−16,3) |
| klipp: närbild på nallen, som tittar åt vänster, mot oss och åt höger | 44 *Nallen letar. Var är delfinen?* | melodin sänks |
| klipp: helbild, **tomt vatten i 2 s**. De sista bubblorna stiger. Nallen tittar åt höger | – | tyst, efter 1,4 s ett svagt delfinljud |
| **delfinen kommer in från höger**, åt vänster som förut, och stannar mitt i rutan. Nallen hoppar till och blir glad | när den står still: 45 *Där är den!* | `simma-3`, `nalle-oj-5` (−7,6), melodin tillbaka |
| delfinen svävar still och ler. Nallen skrattar. Paus 1 s | 46 *Den simmade runt hela bussen!* | efter Malin: `nalle-fniss-4` (−2,7) |
| delfinen nickar | 47 *Hej då, delfinen!* | delfinen, kort, `nalle-hejda-1` (−6,3) |
| tut, landskapet glider | 48 *Snart är vi framme!* | `leksakstut-2` |

- **Delfinen är vänd åt vänster hela tiden och vänds aldrig.** Ut till vänster och in från höger är precis vad vi ser inifrån om den simmar ett varv runt bussen.
- **Varvet visas aldrig utifrån.** På sidan närmast oss skulle delfinen simma åt höger, och då måste den vändas. Nallens blick berättar i stället: vänster, mot oss, höger.
- **2 s räknas efter Malins fråga**, så att barnet hinner svara. Delfinen är borta i ca 5 s totalt. Kortare än så hinner frågan inte sägas.
- Fenan är stjärtfenan, bred och rund med två flikar. En ryggfena ovanför en korall kan se ut som en haj.
- Delfinen simmar utanför rutan, bakom träramen och nallen. Den rör aldrig bussen.
- Nallen är nyfiken när den letar, aldrig ledsen.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

| Bild | Malin | Ljud |
|---|---|---|
| bussen åker | 49 *Oj, vad mycket vi har sett!* | |
| krabban vid stenen | 50 *Krabban.* | klapper, kort |
| sköldpaddan ovanför sjögräset | 51 *Sköldpaddan.* | `simma-2`, kort |
| bläckfisken på sanden | 52 *Bläckfisken.* | `blubb-4`, lågt |
| delfinen ovanför bussen | 53 *Delfinen.* | delfinen, kort |
| snäckan på sanden | 54 *Snäckan.* | `glimt` |
| sjögräset vid vägen | 55 *Sjögräset.* | `glimt` |
| den stora korallen med de två fiskarna | 56 *Och korallen.* | `glimt` |

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| samma tagning: bussen stannar vid **den stora korallen**, samma som kritan ritade. En liten klunga bubblor stiger | 57 *Nu är bussen framme, vid den stora korallen!* | `pschhh` |
| bussen tutar tillbaka, två bubblor | 58 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 59 *Åh, vilken fin resa!* | `nalle-nojd-1` (−14,0) |
| | 60 *Då säger vi hej då.* | |
| klipp: helbild. Krabban och bläckfisken på sanden, sköldpaddan ovanför sjögräset, delfinen högst upp och de två fiskarna vid korallen. Alla svarar | 61 *Hej då, havet!* | djurljuden, lågt |
| klipp: närbild på nallen, som vinkar | 62 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

Inga bubblor framför nallens ansikte i de två närbilderna.

## Längden

Räknad 2026-12-25 ur raderna: 20 repliker finns ordagrant inspelade i 104, 106, 107 eller 108 och är mätta. De andra 43 är skattade ur samma röst (medelfel 0,2 s). Pauserna är tagna ur den färdiga 107 (varje dels längd minus Malins tal), med tillägg för faktaraderna och för delfinens varv, som är skattade. Räkna med ±10 s tills rösten är inspelad.

| Del | Längd | Filmtid |
|---|---|---|
| Introt och vägen in | 27 s | 0:00–0:27 |
| Stopp 1, krabban | 33 s | 0:27–1:00 |
| Stopp 2, sköldpaddan | 33 s | 1:00–1:33 |
| Stopp 3, bläckfisken | 35 s | 1:33–2:08 |
| Fikapausen | 78 s | 2:08–3:26 |
| Stopp 4, delfinen | 43 s | 3:26–4:09 |
| Återblicken och hej då | 45 s | 4:09–4:54 |
| Prenumerera-kortet | 6 s | 4:54–5:00 |

Ska den kortas, ta 07 (åt sidan, ca 4 s med närbilden) och 01b (havets botten, ca 3 s), i den ordningen.

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. Hela blocket i en tagning, dela vid pauserna. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-havet/`.

Lyssna särskilt på *botten*, *korall* (betoning på sista stavelsen, *korallen* likaså), *sjögräs*, *vem viftar där* och *Där är den!* (glatt och varmt, inte ropat). 44 är två korta meningar med en liten paus emellan.

## Ljud

- **Finns:** `blubb-3` och `-4` (CC0, använd inte `-1` och `-2`, de kräver ljudkredit), `simma-1` till `-3`, `vagor-1`, `plopp-1`, `tass`, `tass-klapp`, `glimt`, `slurp-5` och alla nalleljud. Nallens röst A byts in av `bygg-gard.py`.
- **Saknas (2):** krabbans klapper (två små träbitar, torrt och mjukt, som kastanjetter långt bort) och delfinen (ett litet mjukt, glatt kvitter, aldrig gällt). Openverse först, fråga före krediter.
- **Prova:** `simma` är simtag vid ytan och kan låta plaskigt. Dämpa diskanten så att det låter under vattnet, annars räcker `blubb`.
- **Inga platsljud:** inget brus eller bubbel under hela filmen, som i de andra resorna. Malins röst och tutan låter som vanligt, inte dämpade av vattnet.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling (*"Vill du fika …"* sägs till nallen). *Åtta armar* är en faktarad, ingen räknar. ✅
- En närbild på nallen vid tre stopp (09, 22, 44), och alla tre har en replik. Vid sköldpaddan härmar nallen inte (Sanna 29/12). ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 24, 48. ✅
- En liten sann sak vid tre stopp: sköldpaddan simmar med fenorna, har ett hårt skal och måste upp och andas luft (Sanna 29/12: *"add more facts about sköldpadda"*), krabbor går mest åt sidan, för benen böjs åt det hållet, och en åttaarmad bläckfisk har åtta armar. ✅
- Varje djur nämns högst fyra gånger i stoppen och återblicken. Delfinen: 42, 44, 47, 53. Därför *"Där är **den**!"*. ✅
- Inget avslöjas före gissningen: snäckan, sjögräset och korallen syns utan namn. Delfinen varken syns eller nämns före stopp 4, och fiskarna syns först i fikapausen. ✅
- Allt hör ihop: krabba, havssköldpadda, åttaarmad bläckfisk och delfin finns alla i varma, grunda hav med koraller. ✅
- Inget läskigt: ljust vatten, ingen jagar någon, ingen är instängd och delfinen är bara borta en kort stund. ✅
- **Kolla i täta bilder:** krabbans ben mot stenen, sköldpaddans fenor genom sjögräset, bläckfiskens armar mot stenen och varandra, delfinen mot korallen, träramen och nallens huvud, fiskarna runt korallens grenar.

## Öppet

Manuset godkändes utan svar på frågorna här. Förslagen gäller därför: snäckan, korallen som slutstation med vågen kvar i introt, raden 01b, ett varv för delfinen och två fakta.

1. **Snäckan i stället för bubblor** i fikapausen (skälen står där). Okej?
2. **Var bussen stannar.** Förslaget är korallen, med vågen kvar som ikon i introt, för vågen säger *hav* på en gång. Vill du att introt och slutet har samma sak, byts ikonen till en korall.
3. **Raden 01b**, *"Den kör på havets botten!"*, är ny för serien. Förslaget är att den är kvar.
4. **Delfinen en gång till?** Ett andra varv (*"En gång till!"*) låter barnet veta vad som ska hända, men tar ca 9 s och gör filmen ca 5:09. Förslaget är ett varv.
5. **Fler fakta?** Manuset har två, som regeln säger. Tre färdiga förslag finns, ca 4 s var: *"Sköldpaddan simmar med fenorna."* (efter 13), *"Delfinen måste upp och andas luft."* (efter 46) och *"Nallen lyssnar i snäckan."* (efter 32, ingen faktarad men den förklarar bilden).
6. **Shorten:** stopp 4, delfinens tittut (förslag).

Punkten på introts karta är klar: `HAVET` i `nalle-flow/intro/src/lib.rs` ligger i Indiska oceanen, 100° från start (minst 70° krävs).
