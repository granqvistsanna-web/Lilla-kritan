# Avsnitt 107 – Bussen till djungeln

Tredje avsnittet i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), byggt som [104](../104-bussen-till-savannen/manus.md) och [106](../106-bussen-till-isen/manus.md). Nallen åker buss genom djungeln. Fyra djur vid stoppen, tre saker i fikapausen, ingen sång.

Sanna valde djungeln 2026-12-22 (*"Start with djungeln"*). Berättelsen och raderna är Claudes förslag.


**ATT GÖRA före 26/1 2027 kl. 12: byt filmen på YouTube.** Sanna 28/12: "Ja, byt 107", sedan "byt ut 107 senare". Den schemalagda videon (youtu.be/qviQXAzblQs) är versionen från 24/12. Den nya, med nerver i bladet, är `film/avsnitt-107-forhandsvisning.mp4` (28/12). Ladda upp den med samma texter, miniatyr och tid, kontrollera den och ta först därefter bort den gamla. Vänta på Sannas ord om när.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-22 (*"Approve script"*) | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Rekvisita | ✅ godkänt av Sanna 2026-12-22 | De fyra djuren (apan med huvudet framifrån, *"Approve monkey"*), bakgrunden och lagren (*"Approve jungle"*, *"Approve trees"*). Konturerna till fikapausens tre saker är klara 2026-12-24 ([bildlista.md](bildlista.md)) |
| 3 · Röst | inspelad 2026-12-23 (Eleven v4, Malin, stability 0,5, fem tagningar), delad i 60 filer i `assets/ljud/roster/bussen-till-djungeln/`, toppen −3 dBFS. Whisper: alla rader stämmer. ✅ godkänd av Sanna 2026-12-23 (*"Godkänn rösten"*) | `produktion/ljud-original/roster/bussen-till-djungeln/tagning-1.mp3` … `-5.mp3`, [`ljud/provlyssna-107-rost.m4a`](ljud/provlyssna-107-rost.m4a) (alla rader i ordning, 0,7 s emellan) |
| 4 · Ljud | mixat 2026-12-24 på scenernas egna tider (`nalle-flow/ljud/bygg-djungel.py`, −15,2 LUFS, 106 har −15,0), väntar på Sanna i förhandsvisningen. Papegojans tut: ✅ `papegoja-tut-1` (förslag A) vald av Sanna 2026-12-23. Apan (`apa-1`, `-2`) och sengångaren (`sengangare-suck-1`, `-2`): ✅ godkända av Sanna 2026-12-23. Melodin: ✅ savannens, samma i alla resor (Sanna 2026-12-23). | [`ljud/provlyssna-107-papegoja-tut.m4a`](ljud/provlyssna-107-papegoja-tut.m4a), [`ljud/provlyssna-107-apa-sengangare.m4a`](ljud/provlyssna-107-apa-sengangare.m4a) |
| 5 · Stillbilder ur scenen | ✅ djungeln och de fyra stoppen godkända 2026-12-23 (*"Approve jungle"*) | Nallen på plats i alla fyra stoppen, godkänt 2026-12-23 (*"Approve stops"*): `nalle-flow/lagg-pa-djungel.py`. Landskapet är skarvat mellan stoppen 2026-12-24 (`produktion/kritans-resa/stopp/src/djungel.rs`), med vägen in, fikapausen och slutet. Nallens gung vid apan är Flow-klippet `gungar`, ✅ godkänt av Sanna 2026-12-23 (*"Approve sway"*). |
| 6 · Förhandsvisning | hela filmen klar 2026-12-24, 4:41, godkänd av Sanna 2026-12-25 (*"Ja, bygg mixen"*), YouTube 26 januari 2027 kl. 12:00 | `film/avsnitt-107-forhandsvisning.mp4`. Bygg om allt eller en del: `produktion/kritans-resa/nalle-flow/bygg-107.sh`, bara ljudet: `BARA_LJUD=1` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till djungeln (avsnitt 107) |
| **YouTube-titel (förslag)** | *Bussen till djungeln \| Groda, apa, sengångare och papegoja \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | klar, vald av Sanna 2026-12-22: `thumbnail/elevenlabs/miniatyr-strimma.png` (papegojan stor, nallen i bussfönstret, "Resa till" med *djungeln* i märket). Cirkeln ändrad till "5 min" 2026-12-24 (filmen är 4:41) |
| **Resenären** | nallen ur Flow, med ögonbryn som i 106 |
| **Platser (2)** | utsidan (bussen i djungeln) och bussen (fönsterbilden, även fikapausen) |
| **Djuren (4)** | grodan, apan, sengångaren, papegojan: klistermärken i profil |
| **Fikapausens saker (3)** | regnmolnet (hur det känns), bananen (vad som växer), det stora bladet (var djuren är) |
| **Stora ögonblicket** | bussen tutar och papegojan tutar tillbaka |
| **Kärna** | Alla härmar: nallen härmar djuren, och till sist härmar papegojan bussen |
| **Barnet övar på** | orden (fyra djur, tre saker, *svans*, *arm*, *fjäder*), att gissa, att härma snabbt och jättesakta |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet. Under filmen seriens fasta melodi, savannens (Sanna 2026-12-23): `assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a`, −13,9 dB |
| **Längd** | ca 4:30, uppskattad från 104 (4:28, ungefär lika många repliker). Räknas ur rösten när den är inspelad |

**Platsen är regnskogen i Sydamerika.** Alla fyra djuren hör hemma där. Inga tigrar, elefanter eller gorillor.

**Färgerna:** mättat grönt i få stora former, ljus gulgrön himmel mellan träden och varmt dagsljus. Aldrig mörkt eller tätt runt bussen.

## Avsteg från `format/regler.md`

Samma som i 104 och 106: ingen sång, fler än 6 utsnitt (men samma få upprepas), fler än 2 nya saker (djuren är klistermärken) och introt utan titelkort.

## Raderna

Tiderna är ungefärliga, efter 104:s färdiga film. ⚓ = samma i varje avsnitt. Nallens ljud kommer ur [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md), med kartans dB-tal.

### Intro ⚓ (0:00–0:10)

Planeten, bussen landar, kritan ritar vägen, **palmen** poppar på ta-da:t. Kritövergången i djupgrönt. Ingen röst.

### Vägen in ⚓ (0:10–0:25), `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| **utsidan, helbild:** höga träd, stora blad och lianer. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| landskapet syns helt | 01 *Titta! Bussen har kommit till djungeln.* | |
| kameran går in mot fönstret, nallen ler och vinkar tillbaka | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` |
| kameran glider in genom fönstret, nallen vänder sig mot rutan | 03 *Vem bor i djungeln?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

### Stopp 1, grodan (0:25–0:54), `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: landskapet glider. **Två runda ögonbulor sticker upp över ett stort blad.** Bussen bromsar | – | `prassel-lov-1` |
| klipp: detalj, ögat blinkar | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: grodan kliver upp på bladet, syns hel och sitter still | – | `hopp-mjuk` |
| grodan poppar | 06 *En groda!* | `pop`, `glimt`, `groda-nyfiken` |
| **grodan hoppar i en hög båge** till nästa blad och landar, bladet gungar | 0,6 s in: 07 *Oj, vad grodan hoppar högt!* | `boing` (lågt), `landa-mjuk` |
| klipp: närbild på nallen, som gör ett litet hopp och fnissar | 08 *Nallen hoppar till!* | `nalle-hopp`, `nalle-fniss-4` |
| klipp: helbild. Grodan nickar | 09 *Hej då, grodan!* | `groda-hejda` |
| tut, landskapet glider | 10 *Nu åker vi!* | `leksakstut-2` |

Malin säger inte *bladet* här, för det ritar kritan i fikapausen.

### Stopp 2, apan (0:54–1:24), `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: **en lång svans hänger ner ur en trädkrona.** Bussen bromsar | – | `prassel-krona` |
| klipp: detalj på svansen, som krullar sig | 11 *Hm … en svans! Vem är det där?* | |
| gisspaus 3 s: apan kommer ner på lianen, syns hel och hänger still | – | `prassel-krona` |
| apan poppar | 12 *En apa!* | `pop`, `glimt`, apljud (nytt, mjukt) |
| **apan gungar lugnt i lianen,** två svängar | 0,6 s in: 13 *Apan gungar i lianen.* | `gung-knarr` (lågt) |
| klipp: närbild på nallen, som gungar i sidled i samma takt | 14 *Nallen gungar med!* | `nalle-glad-1` |
| klipp: helbild. Lianen är stilla, apan nickar | 15 *Hej då, apan!* | apljud, kort |
| tut, landskapet glider. Ett knippe bananer glider förbi högt upp, utan att Malin säger något | 16 *Nu åker vi!* | `leksakstut-2` |

### Stopp 3, sengångaren (1:24–1:55), `rost-4`

Filmens lugnaste stopp, och en vila före det roliga.

| Bild | Malin | Ljud |
|---|---|---|
| helbild: den breda floden glider in mellan träden | 33 *Titta! Där är floden!* | `porl` (lågt) |
| **en lång, luddig arm håller om en gren.** Bussen bromsar | – | – |
| klipp: detalj på armen, där två klor lyfter jättesakta | 34 *Oj, en lång arm! Vem är det där?* | |
| gisspaus 3 s: sengångaren glider fram längs grenen, syns hel och hänger still | – | `prassel-lov-1` |
| sengångaren poppar | 35 *En sengångare!* | `pop`, `glimt`, sengångarljud (nytt, en mjuk suck) |
| **sengångaren lyfter armen och vinkar jättesakta,** en enda vink på 3 s | 0,6 s in: 36 *Sengångaren vinkar … jättesakta.* | – |
| klipp: närbild på nallen, som vinkar i halv fart | 37 *Nallen vinkar också … jättesakta!* | `nalle-nojd-1` |
| klipp: helbild. Sengångaren ler och nickar | 38 *Hej då, sengångaren!* | suck, kort |
| tut. **Sengångaren vinkar fortfarande** när den glider ut ur bild | 39 *Nu åker vi!* | `leksakstut-2` |

### Fikapausen ⚓ (1:55–3:07), `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 17 *Nu tar bussen en paus.* | bussen tystnar |
| | 18 *Vill du fika och lära dig mer om djungeln, nallen?* | |
| nallen blir glad | 19 *Ja, vad kul!* | `nalle-glad-1` (inget "ja" från nallen, Sanna 23/12) |
| **blå rullgardin** rullas ner, kritan ritar regnmolnet | 20 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` |
| kritan väntar, gisspaus 3 s | 21 *Hm … vad blir det?* | |
| regnmolnet fylls i | 22 *Ett regnmoln!* | `pling`, `pop` |
| några stora droppar faller, nallen blundar nöjt | 23 *Regnet är varmt i djungeln.* | `regn-droppar-1`, `nalle-aaa-1` |
| rakt byte: **korallröd rullgardin**, kritan ritar bananen, gisspaus 3 s | 24 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-1` |
| bananen fylls i | 25 *En banan!* | `pling`, `pop`, `nalle-ah-1` |
| bananen glider lite uppåt och nallen tittar upp efter den | 26 *Bananerna växer högt upp.* | `glimt` |
| rakt byte: **gul rullgardin**, kritan ritar det stora bladet, gisspaus 3 s | 27 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-2` |
| bladet fylls i och gungar | 28 *Ett stort blad!* | `pling`, `pop`, `nalle-wow-1` |
| den lilla grodan hoppar upp på bladet och sätter sig | 29 *Här sitter grodan.* | `hopp-mjuk`, `groda-mysig-suck` |
| nallen dricker ur den gula muggen | 30 *Och nallen dricker varm mjölk!* | `slurp-5`, `nalle-mums-1` |
| | 31 *Tack, kritan!* | `nalle-tack-1` |
| rullgardinen upp, bussen kör | 32 *Nu åker vi!* | `leksakstut-2` |

### Stopp 4, papegojan, det stora ögonblicket (3:07–3:42), `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: några stora, lugna droppar faller. Bussen bromsar vid ett högt träd | 40 *Titta! Nu regnar det.* | `regn-lovtak-1` (lågt) |
| regnet slutar. Klipp: detalj på **en lång röd stjärtfjäder** som hänger ner ur bladen | 41 *En röd fjäder! Vem är det där?* | |
| gisspaus 3 s: papegojan går fram på grenen, syns hel och sitter still | – | `vingflax` (lågt) |
| papegojan poppar | 42 *En papegoja!* | `pop`, `glimt` |
| **bussen tutar: tut!** Papegojan lägger huvudet på sned. Paus 1 s | – | `leksakstut-2` |
| **papegojan öppnar näbben: tut!** Nallen rycker till. Paus 1 s | 43 *Oj! Papegojan tutar som bussen!* | papegojans tut (nytt), `nalle-oj-5` |
| bussen: tut, tut! Papegojan: tut, tut! Nallen tittar fram och tillbaka | – | båda tuten |
| klipp: närbild på nallen, som fnissar | 44 *Nu skrattar nallen!* | `nalle-fniss-5` |
| klipp: helbild. Papegojan svarar med ett litet tut | 45 *Hej då, papegojan!* | papegojans tut |
| landskapet glider | 46 *Nu åker vi!* | `leksakstut-2` |

### Återblick ⚓ (3:42–4:01), `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

| Bild | Malin | Ljud |
|---|---|---|
| bussen åker | 47 *Oj, vad mycket vi har sett!* | |
| grodan på bladet | 48 *Grodan.* | `groda-prat`, kort |
| apan i lianen | 49 *Apan.* | apljud, kort |
| sengångaren på grenen, vinkar fortfarande | 50 *Sengångaren.* | suck, kort |
| papegojan på grenen | 51 *Papegojan.* | papegojans tut |
| några droppar faller | 52 *Regnet.* | `regn-droppar-1` |
| bananerna högt uppe | 53 *Bananerna.* | `glimt` |
| ett stort blad gungar | 54 *Och det stora bladet.* | `prassel-lov-1` |

### Framme och hej då ⚓ (4:01–4:30), `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| samma tagning: bussen stannar vid **den höga palmen**, samma som poppade i introt | 55 *Nu är bussen framme, vid den höga palmen!* | `pschhh` |
| bussen tutar tillbaka, **och papegojan tutar också** | 56 *Tack, bussen!* | båda tuten |
| klipp närmare: nallen i fönstret ler | 57 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 58 *Då säger vi hej då.* | |
| klipp: helbild, de fyra djuren har samlats vid palmen och svarar | 59 *Hej då, djungeln!* | djurljuden, lågt |
| klipp: närbild på nallen, som vinkar | 60 *Och hej då, nallen! Vi ses!* | `nalle-hejda-1` |
| kritirisen runt nallens ansikte, prenumerera-kortet | – | `resa-jingel-f` |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5, som i 104 och 106. Hela blocket i en tagning, dela vid pauserna. Filerna till `assets/ljud/roster/bussen-till-djungeln/`. *Jättesakta* i 36 och 37 ska sägas lugnt men inte dras ut.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling.
- Malin efter handlingen, och frågan när delen står still.
- Inget avslöjas före gissningen: *banan* och *blad* sägs först i fikapausen. *"Nu regnar det"* kommer efter regnmolnet.
- Namnet högst fyra gånger per djur i stoppen och återblicken. Grodan får en femte i fikapausen med flit, som sälen i 106.
- Inget läskigt: ljust, inga ormar, inget åska, och apan skriker inte.
- Kolla i täta bilder: grodans hopp mellan bladen, apans hand på lianen, sengångarens klor runt grenen, papegojans fötter på grenen.

## Öppet

1. **Papegojans tut** måste låta som bussen men ändå som en fågel. Gör det först av alla ljud, för hela stopp 4 hänger på det.
2. **Apan och sengångaren hänger**, och djurreceptet är gjort för djur som står. Prova dem i riggen före grodan och papegojan.
3. **Shorten:** stopp 4, papegojan och bussen (förslag).

## Inlagt 23/12 (Sanna: "add the yellow crayon outline and the Kritans resa card to 104 and 107 too")

- **Gul kritkontur** runt djuret på dess ord i de fyra stoppen (`stopp/src/djungeln.rs`), inga gnistor.
- **Kritans resa-kortet** (`nalle-flow/kort/kort-resa.mp4`) läggs sist när filmen får sitt slut, med jingeln hela vägen som i `ljud/bygg-gard.py`.
- Mjölken kommer direkt efter fikafrågan, som i 106.
- Rullgardinen vid det stora bladet kan inte vara gul (konturen är gul), välj en annan färg när fikapausen byggs.
