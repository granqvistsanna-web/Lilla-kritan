# Avsnitt 112 – Vad gör kaninen?

Den andra charaden i **Kritans ord på papperet** ([`format/kritans-ord-pa-papperet.md`](../../format/kritans-ord-pa-papperet.md), film A under *Serien*): nio handlingsord ur kvällen hemma. Kaninen går över det rena, benvita papperet från handfatet till sängen. Malin gissar vad kaninen gör, ibland fel. Ingen bok, ingen sång. Förlagan är [109 Vad gör älgen?](../109-vad-gor-algen/manus.md).

Idé: Sanna 2026-12-24 (*"plan more vad gör älgen episodes"*, *"Kaninen first"*). Orden, raderna och sakerna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-24 (*"Approve script"*). Förslagen under *Öppet* gäller tills Sanna säger annat: *tvättar sig* och *torkar sig*, *blundar* sist, *"God natt, grisen!"* | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ **alla fjorton sakerna har urklipp** i `assets/rekvisita/<sak>/cut/`, inga nya saker. Sanna valde 2026-12-24 **blått badkar med kran** (`badkar-bla-kran`) och **rutig handduk** (`handduk-rutig`), samma som i riggprovet | *Saker på papperet* nedan, [valbilden](rorelser/val-badkar-och-handduk.png) |
| 3 · Röst | 🟡 **inspelad 2026-12-28** (godkänd av Sanna 2026-12-25: *"ja spela in sen 28"*), 58 rader, ligger i filmen. **Sanna lyssnar:** maskinen hör ”kaminen” i rad 05, 09, 11, 19, 21, 25 och 31 | [`rost.txt`](rost.txt) |
| 4 · Ljud | genomgången mot ljudbankens anteckningar 2026-12-24: **allt finns, inga nya ljud**. Bytt ur första förslaget: `klunk` (är mjölk som hälls) → `slurp-3`–`6` (`slurp-1` och `-2` är tysta), `noff-gullig` → bara `-2` och `-4`. Ingen har lyssnat för den här filmen, se *Ljuden* nedan | kolumnen *Ljud* under Rader |
| Rörelserna (före 5) | ✅ **riggprovet godkänt av Sanna 2026-12-25** (*"Godkänn provet"*), med lila vägg och de sex punkterna från 24/12 rättade: alla nio rörelserna och grisen som läser, i manusordning med ljudeffekter, utan röst | *Rörelserna* nedan |
| Väggen (före 5) | ✅ **lila** `#9A86BE`, vald av Sanna 2026-12-25 (*"Lila"*; kvällsblå och teal provades), med svagt mönster och kritstreck enligt receptet. Samtidigt: golvskuggor som i 117 och 118, och en jämn vit kant på täcket | [vaggfarger.jpg](rorelser/vaggfarger.jpg), `fframes/vaggen.py`, `vaggen()` och `skuggorna()` i `src/video.rs` |
| 5 · Animatik | hoppades över som eget steg: hela filmen byggdes direkt med uppskattade röstlängder (4:11), repliken står som text | `fframes/src/rader.json` |
| 6 · Scenen | 🟡 **förhandsvisning med Malins röst 2026-12-28** (`film/vad-gor-kaninen-rost.mp4`, 4:11, halv storlek), på kortet `112` under *Att granska*: alla 58 rader, nio ord med klistermärken, tre felgissningar, arket och hej då. **Väntar på Sannas granskning.** Prenumerera-kortet och mastringen läggs på i slutfilmen | [`film/`](film/), [`fframes/`](fframes/), *Filmen* nedan |

## Kort

| | |
|---|---|
| **Titel** | Vad gör kaninen? (avsnitt 112) |
| **YouTube-titel (förslag)** | *Vad gör kaninen? Badar, borstar tänderna, läser \| Första orden för små barn \| Lilla Kritan* |
| **Figurer (2)** | **kaninen** ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md)) bär filmen, **grisen** ([`grisen-greta`](../../karaktarer/grisen-greta.md)) läser på golvkudden |
| **Plats (1)** | väggen och golvet ur receptet ([*Väggen och golvet*](../../format/kritans-ord-pa-papperet.md)): färgad vägg med svagt mönster, kritstreck i nederkanten, benvitt golv `#FAF8F2` |
| **Orden (9)** | tvättar sig, dricker, badar, plaskar, torkar sig, borstar, kramar, läser, blundar |
| **Utbyggnaderna** | tassarna, välling, i badkaret, med ankan, öronen, tänderna, nallen, en bok |
| **Felgissningar (3)** | *Dricker kaninen?* (badar), *Badar kaninen?* (borstar), *Plaskar grisen?* (läser). Varje felord har filmen redan lärt ut |
| **Klistermärken (9)** | djuret i handlingen, en stillbild ur riggen per ord |
| **Musik** | `gissa-ljudet/glad/gissa-glad-piano.m4a` (filtpiano, gitarr, kontrabas, 86 slag/min) på 0,17, halverad från sängen. Förslag 2027-01-01, väntar på Sanna (om Landet: *"music is too boring, we need something more happy but not too hectic"*). Förut Landet på 0,13 och före det `gissa-glad-plockig` på 0,2 som i 109 |
| **Längd** | ca 3:50 före prenumerera-kortet (58 repliker mot 109:s 59). Räknas om ur röstfilerna |

## Saker på papperet

Från vänster till höger på remsan. Allt finns i `rekvisita/` och `assets/rekvisita/`.

| Sak | Bild | Ord |
|---|---|---|
| Handfatet, med muggen och tandborsten på kanten | `handfatet`, `tandborstmuggen`, `tandborsten` | tvättar sig, borstar |
| Pallen med vällingflaskan | `pall`, `vallingflaska` | dricker |
| Badkaret, badankan, handduken över kanten | `badkar-bla-kran`, `badanka`, `handduk-rutig` | badar, plaskar, torkar sig |
| Nallen | `nalle` | kramar |
| Golvkudden och bilderboken, grisen sitter där | `golvkudde` (från 109), bilderboken **öppen**, sedd utifrån (`fframes/boken.py` och `boken()`), gjord av `bilderbok` | läser |
| Sängen med kudden och täcket | `sangen`, `kudde`, `tacket` | blundar |
| Golvlinjen, skummet, vattnet ur kranen, dropparna | kod | – |

Tvålen har ingen bild i `assets/rekvisita/`. Skummet i kod räcker, så ingen ny sak behövs.

**Rörelser.** Finns: gången, vinken, `borstar`, `sitter`, `haller`, `magen` och `stolt` i kaninens rigg, `bada` och `skum` i riggarna, grisens `sitter`. **Nya:** tvättar tassarna, dricker ur flaskan, plaskar, torkar öronen, kramar nallen, läser (håller boken), och kaninen **ligger på sidan** (kaninens rigg saknar `sover`-posen som älgen har).

## Rörelserna (riggprov)

Byggt 2026-12-24 i `fframes/`: rörelserna är rena tal i `src/rorelser.rs` (en funktion per ord), ritningen i `src/video.rs`. Animatiken kan anropa samma funktioner med röstens tider.

| Fil | Vad |
|---|---|
| [`rorelser/rorelser-prov.mp4`](rorelser/rorelser-prov.mp4) | provfilmen med lila vägg (2026-12-25), 91 s: tio klipp i manusordning (*läser* är två: grisen ensam, sedan båda) |
| [`rorelser/kontaktark.jpg`](rorelser/kontaktark.jpg) | en bild var 1,9 sekund, med den lila väggen |
| [`rorelser/marken/`](rorelser/marken/) | nio kandidater till klistermärkena, en per ord (hela bilden, inte frilagda) |
| [`rorelser/val-badkar-och-handduk.png`](rorelser/val-badkar-och-handduk.png) | valet, avgjort: C (blått med kran) och 2 (rutig) |

Valt under bygget:

- **Kranen** på handfatet är ritad i kod, högre än bildens, så att tassarna får plats under strålen. Muggen med tandborsten står på handfatets vänstra kant, bara i *borstar*.
- **Badet** har två bilder med raka klipp: helbild när kaninen hoppar i och ur, halvnära när den sitter i.
- **Kaninen läser** bredvid grisen med nallen i knät. Den ena tassen håller i boken.
- **Boken är öppen och vi ser utsidan** (Sanna 2026-12-25: *"change to open book on open book reading scene"*, sedan *"book is backwards"*, *"you should see outside of book"*, godkänd samma dag: *"Godkänn boken"*): pärmarna med ryggen i mitten och moroten på framsidan är mot oss, sidorna mot grisen. Bara sidornas överkant syns, och bladet som vänds sticker upp där. En version med sidorna mot oss godkändes först och togs sedan bort.

Ändrat 2026-12-25: lila vägg, golvskuggor (en figur eller nalle som lyfter tappar sin skugga, i badet ligger bara badkarets) och täckets vita kant ritad i kod, eftersom bilden sträcks olika mycket på bredden och höjden (`tacket-utan-kant.png`). Rörelserna är oförändrade.

Rättat 2026-12-24 kväll efter Sannas granskning (förra filmen i `rorelser/aldre/`):

- **Plaskar:** badankan och skumtussarna närmast den ritas framför tassarna, så armen aldrig täcker ankan.
- **Torkar sig:** ny ordning: magen, vänster kind, vänster öra, handduken byter tass framför ansiktet, höger kind, höger öra, tillbaka på kanten. Armen pendlar runt axeln (`sving`) i stället för att glida in över kroppen, den lediga tassen vilar på magen, och det våta örat viks ner i handduken, så ingen arm är uppe i luften.
- **Borstar:** muggen ritas framför tassen och borsten, och tassen håller borsten närmare huvudet (`GREPP`).
- **Nallen i sängen och på kudden:** tassarna håller om nallen från axlarna (`om_nallen`) i stället för lågt nere vid magen.
- **Blundar:** kaninen ligger på sidan med huvudet på kudden, det övre örat faller ner, nallen följer med, och täcket ligger snett över kroppen med nederkanten på madrassen. Täckets övre hörn dras upp och in över ryggen, så att svansen ligger under täcket.
- `--draft` ger ryckiga enstaka bildrutor (spöken av öron och fläckar) som inte finns i full kvalitet. Bedöm bara full kvalitet.

Kör: `cargo test --release` (inga ryck, fötterna över badkarskanten), `ord112 render -o …`, `python3 marken.py` för klistermärkenas bilder (`LAGE=marke`). Byggen och renderingar genom `verktyg/rendera-plats.sh`.

## Filmen

Körs från `fframes/`. När Malins filer ligger i `assets/ljud/roster/vad-gor-kaninen/<NN-namn>.m4a` räknas alla tider om, ingen kod ändras:

1. `node bygg-rader.mjs` (röstfilernas längder → `src/rader.json`; en rad utan fil behåller sin uppskattning och listas som tyst)
2. `bash bygg.sh` (bygger och testar att inget hoppar)
3. `ord112 render -o …` genom `verktyg/rendera-plats.sh`, och `python3 textad.py FILM UT.mp4` för en förhandsvisning med replikerna som text

Ändras något i `media/`: `python3 marken.py`, sedan `python3 ../../../verktyg/egna-matt.py media --forst vagg-lila.png streck-lila.png` och bygg om. `prov.py` gör stillbilder på en rad (`43+5.2`).

**Val som inte är sedda av Sanna än:**
- Längden är 4:11 (kortet ovan säger ca 3:50), räknad ur den inspelade rösten.
- Från golvkudden **klipper** filmen till sängen, där kaninen redan sitter. Ingen gång dit visas.
- Kaninen bär nallen under armen till golvkudden och tar den i famnen där.
- Muggen med tandborsten står på handfatet först när kaninen kommer tillbaka för att borsta.
- Klistermärkena har pastellplattor (persika, ljusblå, gul, mint) och samlas på den lila väggen, inte på tomt papper. Titeln är gräddvit på väggen.
- Handduken hänger på badkaret redan under badet.
- `smasteg-1` och `lagga-sig-1` var tysta: stegen är tassljud per steg och läggningen `prassel-tyg-1`. Den tysta `pop-3` är bytt mot `pop-1` och `-2`.

## Rader

Slingan är receptets: handlingen först → frågan → **gisspaus 2,5 s** → Malins gissning → ordet (klistermärket slås upp) → meningen → utbyggnaden → kaninens svar → kaninen ser nästa sak och går dit.

| # | Bild | Malin säger | Ljud |
|---|---|---|---|
| – | Tomt papper. Titeln *Vad gör kaninen?* står på papperet i 3 s och tonas bort | – | `glimt` |
| 01 | Kaninen går in från vänster, stannar, vinkar (armen bakom kroppen) | Titta! En kanin. Hej, kaninen! | `smasteg`, `kanin-gullig-2` |
| 02 | Halvnära, kaninen ser nyfiken ut. Den ser handfatet | Vad gör kaninen i kväll? | – |
| **1 · tvättar sig** | | | |
| 03 | Kaninen står bakom handfatet. Vattnet rinner, den gnuggar tassarna, skummet växer. Gisspaus | Vad gör kaninen? | `kran`, `skrubb` |
| 04 | Halvnära. Märket *tvättar sig* | Jag vet! Tvättar sig! | `pop` |
| 05 | Närbild tassarna i skummet | Kaninen tvättar sig. | `skrubb` |
| 06 | Kaninen sköljer och håller upp två rena tassar | Kaninen tvättar tassarna! | `kran`, `droppar` |
| | Svar: stolt, tassarna glimmar. Den ser flaskan på pallen | | `glimt`, `smasteg` |
| **2 · dricker** | | | |
| 07 | Kaninen tar flaskan med båda tassarna och dricker. Gisspaus | Vad gör kaninen? | `slurp-3` |
| 08 | Halvnära. Märket *dricker* | Jag vet! Dricker! | `pop` |
| 09 | Närbild nosen och flaskan, vällingen sjunker | Kaninen dricker. | `slurp-4`, `slurp-5` |
| 10 | Kaninen håller upp den tomma flaskan | Kaninen dricker välling! | `kanin-ny-mmm` |
| | Svar: kaninen ställer tillbaka flaskan och klappar sig på magen. Den ser badkaret och blir förvånad | | `smasteg` |
| **3 · badar** | | | |
| 11 | Helbild. Kaninen gör ett lugnt hopp in bakom badkarskanten. Huvudet och tassarna syns över kanten, skummet växer. Gisspaus | Vad gör kaninen? | `hopp-mjuk`, `plask` |
| 12 | Kaninen tittar på tittaren | Dricker kaninen? | – |
| 13 | Kaninen ruskar på öronen så att det stänker, fnissar | Nej! | `kanin-ny-fniss`, `droppar` |
| 14 | Kaninen sjunker ner till nosen och kommer upp med skum på huvudet. Märket *badar* | Badar! | `pop`, `plask` |
| 15 | Halvnära, skum på ena örat | Kaninen badar. | – |
| 16 | Helbild, kaninen lutar sig nöjt mot kanten | Kaninen badar i badkaret! | `kanin-gullig-3b` |
| **4 · plaskar** | | | |
| 17 | Badankan guppar fram ur skummet. Kaninen plaskar med tassarna, dropparna flyger. Gisspaus | Vad gör kaninen? | `badanka-pip`, `plask` |
| 18 | Halvnära. Märket *plaskar* | Jag vet! Plaskar! | `pop`, `plask` |
| 19 | Närbild tassarna som slår i vattnet | Kaninen plaskar. | `plask` |
| 20 | Ankan guppar i vågorna och hamnar på kaninens huvud | Kaninen plaskar med ankan! | `plask-stor`, `badanka-pip` |
| | Svar: kaninen fnissar. Den kliver ur bakom kanten och skakar av sig vattnet | | `kanin-ny-fniss`, `skaka-vatten` |
| **5 · torkar sig** | | | |
| 21 | Halvnära. Kaninen tar handduken från badkarskanten och gnuggar magen. Gisspaus | Vad gör kaninen? | `handduk-gnugg` |
| 22 | Märket *torkar sig* | Jag vet! Torkar sig! | `pop` |
| 23 | Kaninen gnuggar kinderna | Kaninen torkar sig. | `handduk-gnugg` |
| 24 | Närbild. Ett öra i taget gnuggas och ploppar upp, fluffigt | Kaninen torkar öronen! | `handduk-gnugg`, `pop` |
| | Svar: mallig, båda öronen fluffiga. Kaninen hänger tillbaka handduken, tittar **åt vänster** och går tillbaka till handfatet | | `smasteg` |
| **6 · borstar** | | | |
| 25 | Kaninen tar tandborsten ur muggen och borstar. Gisspaus | Vad gör kaninen? | `borsta` |
| 26 | Kaninen stannar med borsten i munnen | Badar kaninen? | – |
| 27 | Kaninen skakar på huvudet, fnissar med skum runt munnen | Nej! | `kanin-ny-fniss` |
| 28 | Den borstar vidare. Märket *borstar* | Borstar! | `pop`, `borsta` |
| 29 | Halvnära | Kaninen borstar. | `borsta` |
| 30 | Närbild munnen, borsten går över tänderna | Kaninen borstar tänderna! | `borsta` |
| | Svar: kaninen sköljer, ställer borsten i muggen och ler stort, tänderna glimmar. Klipp | | `kran`, `glimt` |
| **7 · kramar** | | | |
| 31 | Kaninen går åt höger och ser nallen sitta på golvet. Den blir jätteglad, lyfter upp nallen och kramar den. Gisspaus | Vad gör kaninen? | `smasteg`, `kanin-ny-fortjust` |
| 32 | Halvnära. Märket *kramar* | Jag vet! Kramar! | `pop` |
| 33 | Närbild, kinden mot nallens huvud | Kaninen kramar. | `kanin-gullig-3b` |
| 34 | Kaninen vaggar lugnt med nallen i famnen | Kaninen kramar nallen! | – |
| | Svar: kaninen bär nallen under armen. Den hör något till höger och lyssnar | | `bokblad`, `smasteg` |
| **8 · läser** | | | |
| 35 | Golvkudden glider in. Grisen sitter på den med en bilderbok. Kaninen stannar bredvid | Titta, grisen! Hej, grisen! | `noff-gullig-2` |
| 36 | Halvnära grisen, den tittar i boken och vänder blad. Gisspaus | Vad gör grisen? | `bokblad` |
| 37 | Grisen tittar upp från boken | Plaskar grisen? | – |
| 38 | Grisen skakar på huvudet, kaninen fnissar | Nej! | `noff-fniss`, `kanin-ny-fniss` |
| 39 | Grisen tittar i boken igen. Märket *läser* | Läser! | `pop`, `bokblad` |
| 40 | Närbild grisen bakom den öppna boken, ögonen följer raden | Grisen läser. | – |
| 41 | Kaninen sätter sig bredvid på kudden med nallen i knät, tassarna sticker ut. Grisen håller boken mellan dem | Kaninen läser också! | `landa-mjuk` |
| 42 | Helbild, båda tittar i boken, grisen vänder blad | De läser en bok. | `bokblad` |
| 43 | Kaninen gäspar, reser sig och vinkar. Grisen vinkar och stannar kvar. Kaninen går vidare åt höger | God natt, grisen! | `gaspning-2`, `noff-gullig-4`, `smasteg` |
| **9 · blundar** | | | |
| 44 | Sängen. Kaninen sitter på sängen med nallen. Den blundar, kikar med ett öga, blundar igen. Gisspaus | Vad gör kaninen? | `lagga-sig` |
| 45 | Halvnära. Märket *blundar* faller in mjukt | Jag vet. Blundar. | `pop` |
| 46 | Närbild ansiktet, ögonen slutna, ett öra sjunker | Kaninen blundar. | – |
| 47 | Kaninen lägger sig på sidan med nallen, täcket dras upp. Helbild | God natt, kaninen. | `lagga-sig` |
| **Klistermärkesarket** | | | |
| 48 | Kameran glider upp till tomt papper. Nio märken faller in i två rader | En gång till! | `glimt`, `pop` |
| 49–57 | Ett märke i taget studsar till på sitt ord, ca 2,5 s var. De två sista lugnt | Tvättar sig! Dricker! Badar! Plaskar! Torkar sig! Borstar! Kramar! Läser. Blundar. | handlingens ljud lågt |
| **Hej då** | | | |
| 58 | Kameran glider ner till kaninen som sover | Hej då, kaninen. Vi ses! | `snark-pip` |
| – | Prenumerera-kortet, outrot | – | – |

## Att tänka på i bygget

- **Badet** görs som i 020: bara huvudet och tassarna över badkarskanten, kroppen bakom den. Allt spel sker med öronen, ögonen och tassarna. Inget går genom kanten: kaninen hoppar över den, in och ut.
- **Tillbaka åt vänster:** kaninen går från badkaret tillbaka till handfatet för att borsta tänderna. Det är filmens vandring åt vänster, och pallen med den tomma flaskan står kvar på vägen.
- **Ett klipp:** efter tandborstningen, från handfatet till nallen. Resten av vägen går kaninen, och kameran glider med, som 109 efter Sannas feedback (*"more seamless transition"*).
- **Nallen följer med** från rad 31 till sängen: under armen när kaninen går, i knät när den sitter.
- **Sitter:** tassarna sticker ut på golvkudden och på sängen ([[fotter-aldrig-gomda]]). **Sover:** liggande på sidan ([[sova-liggande]]).
- **Blundar är inte sover:** kaninen sitter upp och kikar med ett öga i gisspausen, så att barnet ser att den är vaken. Först efter ordet lägger den sig.
- **Boken** hålls öppen framför grisen med utsidan mot oss. Blicken följer raden nere i boken.

## Ljuden

Allt finns i `assets/ljud/effekter/`. Det här ska lyssnas igenom innan animatiken, eftersom ingen har hört dem för den här filmen:

- **Kaninen:** `kanin-gullig-2` och `-3b` är kollade i 109. `kanin-ny-fniss`, `-fortjust` och `-mmm` har namn efter whisper och ordningen de laddades ner i (`kanin-ny/provlyssna-kanin-ny.m4a`). Använd aldrig `kanin-ny-hej`, `-ja` eller `-jippi`: de säger ord.
- **Grisen:** `noff-gullig-2` (förtjust) och `-4` (mysig suck). Inte `-1`, `-7` och `-8` (hej, pratar, hej då) förrän någon hört att de inte säger ord. `noff-fniss` är sjungande fniss och går bra.
- **`skaka-vatten`** är inte avlyssnad (står så i ljudbanken).
- **`smasteg`** är nyckelpigans steg i gräs. Prova mot `steg` för kaninen på golvet.
- **`kran`** är 13,5 s och `skrubb` 3–5 s: klipp en bit i taget.
- **`borsta`** är CC BY 4.0 (DjDust, Freesound). Kreditraden ska in i YouTube-beskrivningen.

## Avvikelser från receptet

- **Kaninen vinkar inte i slutet.** Den sover, som älgen i 109. I en mix läggs den här filmen sist.
- **Sista ordet gissas rätt och lugnt** (*"Jag vet. Blundar."*), inte glatt.
- **Inga grästuvor** på marklinjen, eftersom det är inne. Sakerna som glider förbi visar att kaninen rör sig.

## Gissa, lära, lugnt

- **Gissa (nio gånger, 2,5 s):** frågan kommer medan handlingen pågår.
- **Lära:** nio handlingsord, vart och ett fyra gånger (ordet, meningen, utbyggnaden, arket) och åtta utbyggnadsord. Felgissningarna repeterar *dricker*, *badar* och *plaskar*.
- **Visa, vänta, säg:** handlingen först, Malin efter.
- **Lugnt:** lugna hopp, ingen figur vänds runt, inga stödrepliker, ingen rörelsefråga till barnet, inget *du*, inga djurnamn. Välling i flaska, inte mjölk.

## Öppet

1. **Orden och ordningen:** godkänn eller byt.
2. ***Tvättar sig* och *torkar sig*** (som *gömmer sig* i 103), eller bara *tvättar* och *torkar*? Utan *sig* låter *"Kaninen tvättar."* som att den tvättar kläder.
3. ***Blundar*** som sista ord (förslaget, kaninen kikar med ett öga), eller ***sover*** som i 109?
4. **Gästen:** grisen läser (förslaget). Den bär sedan en egen film.
5. ***"God natt, grisen!"*** när kaninen går vidare, eller *"Hej då, grisen!"* som i 109?
