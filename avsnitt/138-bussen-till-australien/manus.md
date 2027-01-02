# Avsnitt 138 – Bussen till Australien

**Landsresa** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [136 Bussen till Oslo](../136-bussen-till-oslo/manus.md): nallen åker buss genom Australien och tittar ut genom fönstret. Tre djur och en sak vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-27: *"lets make plan for kuba, india, australia"*, och sedan *"Skriv manusen"*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 26.

## LÄGE 2026-12-27 (för en ny session)

Manuset är skrivet, granskat av Kimi på Sannas önskan (rättat 27/12, se nederst) och **godkänt av Sanna 27/12**. Inga bilder är gjorda och ingen kod är skriven. Rösten är inspelad 28/12 (Sanna: "Ja, spela in"). Omtagningar kräver ett nytt ja.

**Mina val, godkända med manuset:**
- **Det heter *pung*** (45), och raden förklarar det: *"Det är en varm ficka!"*.
- **Näbbdjuret lurar oss** (18, 19): *"Är det en anka?"* i stället för *"Vem är det där?"*. Det är enda stoppet där frågan byts.
- **Koalan får *"Sov gott"*** i stället för *"Hej då"* (10), för den har somnat.
- **Bussen är framme vid den rosa sjön**, samma sjö som i stopp 2 och i introts ikon. Vägen går tillbaka dit i återblicken. (Ersätter Operahuset, Sanna 30/12.)
- **Den stora röda klippan är inte med.** Den är en helig plats.
- **Kängurun gör tre lugna hopp, ett skutt till på raden om benen (42)** och står sedan helt still, så att blicken går till magen.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-27 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | ⏳ 30/12: lagren och djurens förlagor (två av varje) gjorda i Flow, 0 krediter, ✅ **godkända av Sanna 30/12** (*"Yes, approve both"*): B för alla tre djuren, och platserna. **Dockorna är byggda 30/12** (`dockor/bygg.py`, prov `dockor/riggtest.mp4` och `poser.jpg`), väntar på Sannas ja. Näbbdjuret har två ögon (Sanna 30/12: *"platypus might need 2 eyes"*), det bortre lite mindre. I filmen: koalans `arm-bort` och `ben-bort` ritas bakom stammen, siluetterna följer `kopplad`, och ungen klipps vid `pungkant` och åker 170 px upp ur pungen. **Operahuset byts ut (Sanna 30/12:** *"Replace the Opera House in 138 with another Australian stop"*), för det kan kräva tillstånd. Sanna valde **den rosa sjön** 30/12. Sju rader är nya (12–16, 50 och 56), godkända och inspelade 30/12 (*"Yes, record them"*). Lagren är `14-rosa-sjo.jpeg` och `15-sjo-lager.jpeg`, 0 krediter. Kokoskakorna säljs i en kiosk av kafékvinnan från 126 (regeln från 28/12), inte från ett fönster som i *Vägen in* | `prov/djur.jpg`, `prov/platser.jpg`, `lager/prompter.py`, `lager/klipp.py`, `prov/platser.py` |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | **inspelad, delad och kontrollerad av maskin 28/12:** 61 av 61 repliker, −3 dBFS. *"Mm!"* låg i raden före (*"Ja, vad kul!"*) och är flyttat till 27. **30/12: 12–16, 50 och 56 inspelade om för den rosa sjön**, 7 av 7 kontrollerade av maskin. Lyssna på 52 *Kängurun.* (maskinen hör "Schengren"). Ingen människa har lyssnat än | `rost-*.txt`, `assets/ljud/roster/bussen-till-australien/` |
| 5 · Ljud | hela filmen mixad med Malin och effekter 31/12 (−15,2 LUFS). Melodi: `varm/` (Claudes förslag), inte vald av Sanna. Ingen har lyssnat igenom filmen | `nalle-flow/ljud/bygg-australien.py`, `satt-ihop-australien.sh` |
| 6 · Förhandsvisning | ⏳ 31/12: hela filmen byggd i fframes, 5:08 i halv upplösning (omgjord 1/1, se 6b), väntar på Sanna på kort 138. Nytt: introt (den rosa sjön på kartan), vägen in (`australien_vag.rs`), fikapausen (`fika/src/australien.rs`, program `kresa-fika-d`) och slutet (`slut_australien.rs`). `qa-film.sh`: allt tomt utom kritirisen till prenumerera-kortet (svart 4:59, som i alla resor). Täta bilder tittade på: kakan, näbbdjuret i hålet (bytt mot bumerangen, 6c), rullgardinen, skarvarna och slutet | `film/avsnitt-138-forhandsvisning.mp4`, `rendera-australien.sh` |
| 6b · Sannas anteckningar 1/1 2027 | 0:17 *"more contrast in assets, some trees are floating"*: lagren omfärgade efter djup (`klipp-australien.py`: nära träd varmt gröna, raden längst bort blågrön med mark under), och träden utifrån är fönstrets egna (`ute_saker`). 0:26 *"improve transitio house"*: kiosken står efter koalan, på marken och i trädens fart, och kvinnan vinkar en gång. 3:01 *"better drawing"*: hela kvisten ritas, avläst på bilden (skaftet, sju blad, nitton bollar), 8,0 s. 3:21 *"something else"*: löst 2/1, se 6c | `stopp/klipp-australien.py`, `stopp/src/australien.rs`, `australien_vag.rs` |
| 6c · Bumerangen 2/1 2027 | Sannas val i stället för hålet vid vattnet: kritan ritar den från 3:10, den heter *En bumerang!* 3:23, flyger 3:25–3:28 och är med i återblicken 4:34. 36, 37 och 55 inspelade om (en tagning, 153 tecken, kontrollerade av maskin, ingen har lyssnat). Bara fikapausen och slutet är omrenderade, filmen är lika lång (5:08). Väntar på Sanna på kort 138 | `fika/src/australien.rs`, `slut_australien.rs`, `lager/bumerang.png` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Australien (avsnitt 138) |
| **YouTube-titel (förslag)** | *Bussen till Australien \| Koala, näbbdjur och känguru \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | kängurun stor med ungen i pungen, nallen i bussfönstret, *Australien* i märket (långt ord, prova bredden) |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på vägen) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | koalan, den rosa sjön, näbbdjuret, kängurun |
| **Fikapausens saker (3)** | kokoskakan (landets fika), den gula blomman (vad som växer), bumerangen (något typiskt för landet, Sannas val 2/1) |
| **Stora ögonblicket** | något rör sig på kängurumammans mage, och en unge tittar upp ur pungen |
| **Kärna** | Det finns många sätt att bo och sova: i ett träd och i en varm ficka |
| **Barnet övar på** | sju ord, luddig, platt och lång, och att gissa på en del i taget |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan en melodi som passar platsen (inte vald än), se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | 5:07 med prenumerera-kortet (se Delarna) |

**Det som skiljer den från de andra:** tre landskap i samma film. Först ljus eukalyptusskog, sedan den rosa sjön, och efter fikapausen röd jord med torrt, gult gräs. Bytet till röd jord sker medan rullgardinen är nere, så att inget landskap behöver tona om i bild.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: ingen härmning, och saker kan vara stopp.

## Delarna i filmen

Mätta i förhandsvisningen 31/12.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 19 s |
| Stopp 1, koalan | 0:29 | 33 s |
| Stopp 2, den rosa sjön | 1:02 | 34 s |
| Stopp 3, näbbdjuret | 1:35 | 32 s |
| Fikapausen | 2:08 | 87 s |
| Stopp 4, kängurun | 3:34 | 42 s |
| Återblick och hej då | 4:17 | 43 s |
| Prenumerera-kortet | 5:00 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 124:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs. Nummer 09 är tomt, som i 124.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Australien, **den rosa sjön** poppar på ta-da:t med brickan *Australien*. Kritövergången i tegelrött. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en väg genom ljus eukalyptusskog med släta, gråvita stammar, låga kullar långt bort. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| vägen syns helt | 01 *Titta! Bussen har kommit till Australien.* |  |
| samma bild | 01b *Australien är ett stort land, långt, långt bort!* |  |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Australien?* | svagt swoosh |
| bussen startar. Buskar med gula blommor står vid vägkanten (kiosken med kakfatet kommer efter koalan, Sanna 1/1) | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, och ingenting rosa. Fikasakerna glider förbi utan namn.

### Stopp 1, koalan, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: höga, släta stammar och hängande blad. **Bakom en stam sticker ett runt, luddigt öra fram.** Bussen bromsar | – | – |
| klipp: detalj på örat, som vickar | 05 *Oj, ett runt, luddigt öra! Vem är det där?* |  |
| gisspaus 3 s: koalan klättrar ett steg runt stammen och kramar den | – | ett litet raspande mot barken |
| koalan poppar | 06 *En koala!* | `pop` |
| klipp: halvbild. **Koalan tuggar på ett blad, långsammare och långsammare.** Ögonen faller ihop i pausen mitt i raden, före ordet *somnar* | 1,2 s in: 07 *Koalan äter ett blad … och somnar.* | mums, sedan `nalle-fniss-4` (−2,7) |
| klipp: närbild på koalan, som sover med kinden mot stammen | 08 *Koalan sover nästan hela dagen.* | `nalle-ooo-2` (−16,3) |
| klipp: helbild. Koalan sover vidare, nallen ler | 10 *Sov gott, koalan!* | `nalle-hejda-1` (−6,3) |
| tut, skogen glider. En liten kiosk med ett fat kokoskakor på disken glider förbi, och kvinnan i luckan vinkar en gång. Sedan tätnar skogen | 11 *Vi åker vidare!* | `leksakstut-2` |

Koalan håller i stammen med alla fyra tassarna hela tiden. Bladet är kvar i munnen när den somnar.

### Stopp 2, den rosa sjön, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: skogen tätnar. **Något rosa lyser mellan stammarna.** Bussen bromsar | – | vatten, lågt |
| klipp: detalj på det rosa mellan två stammar | 12 *Hm … något rosa bakom träden! Vad är det där?* |  |
| gisspaus 3 s: bussen rullar sakta, träden tar slut och hela sjön syns | – | bussen, lågt |
| sjön poppar | 13 *En rosa sjö!* | `pop`, `nalle-wow-1` (−15,9) |
| samma bild | 14 *Den är rosa på riktigt.* |  |
| klipp till utsidan, helbild: den stora sjön med vit saltstrand, bussen liten vid stranden. **En solglimt glider över vattnet** | 0,6 s in: 15 *Rosa som jordgubbsglass!* | ett svagt pling, `nalle-ooo-2` (−16,3) efter raden |
| klipp: helbild i bussen. Sjön glider bort åt vänster | 16 *Hej då, rosa sjön!* | `nalle-hejda-2` (−5,2) |
| tut, sjön tar slut och en bäck börjar | 17 *Bussen rullar igen!* | `leksakstut-2` |

Vattnet är rosa hela tiden, även mellan stammarna, och stranden är vit av salt. Inga fåglar och ingen glass i bild. Sjön och bäcken möts aldrig: det är skog emellan.

### Stopp 3, näbbdjuret, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en lugn bäck mellan gröna strandkanter. **En platt, mörk näbb sticker upp ur vattnet bakom en grästuva.** Bussen bromsar | – | vatten, lågt |
| klipp: detalj på näbben, som rör sig lite | 18 *Oj, en platt näbb! Är det en anka?* |  |
| gisspaus 3 s: djuret simmar fram åt vänster. Först pälsen, sist en bred, platt svans | – | vatten |
| näbbdjuret poppar | 19 *Nej, ett näbbdjur!* | `pop`, `nalle-wow-2` (−8,6) |
| klipp: halvbild på näbben. **Näbbdjuret vickar näbben i vattnet, så att det blir ringar** | 0,6 s in: 20 *Näbbdjuret har en näbb som en anka …* | små plask |
| klipp: helbild. **Näbbdjuret kliver upp på strandkanten och skakar pälsen**, nallen tittar på sin egen arm | 0,8 s in: 21 *… och mjuk päls som nallen!* | ett fras, `nalle-fniss-4` (−2,7) efter raden |
| samma bild. Näbbdjuret nickar | 22 *Hej då, näbbdjuret!* | `nalle-hejda-3` (−8,4) |
| tut, bäcken glider. Ett litet mörkt hål i strandkanten åker förbi | 23 *Då åker vi lite till!* | `leksakstut-2` |

Raderna 20 och 21 är en mening i två bilder. Vattnet skvätter aldrig mot rutan (det är 104:s).

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
|  | 25 *Vill du fika och lära dig mer om Australien, nallen?* |  |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | – (ingen replik om mjölken, Sanna 30/12; rad 27 finns inspelad men sägs inte sedan 2/1) | `slurp-5`, `nalle-mums-1` (−12,7) |
| **plommonlila rullgardin**, kritan ritar kakan: en fyrkantig bit på ett runt fat | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* |  |
| kakan fylls i, chokladbrun med vit kokos på ett blått fat | 30 *En kaka!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| kakan tippar över på ett hörn och tillbaka på fatet, och lite kokos dalar ner. Nallen fnissar | 0,6 s in: 31 *Kakan är rullad i vit kokos!* | `nalle-fniss-4` (−2,7) |
| **blågrön rullgardin**, kritan ritar blomman: en kvist med runda bollar, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| blomman fylls i, varmt gul med gröna blad | 33 *En gul blomma!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| bollarna gungar mjukt | 34 *Den är full av små, mjuka bollar.* | `nalle-wow-2` (−8,6) efter raden |
| **blå rullgardin**, kritan ritar bumerangen: formen i ett drag, de tre banden och prickarna, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| bumerangen fylls i, honungsbrun med ett rött och två ljusa band | 36 *En bumerang!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **bumerangen lyfter, flyger en vid, lugn oval i fönstret och landar där den låg** | 0,5 s in: 37 *Kastar man den, kommer den tillbaka.* | `swoosh-1` (−17), lågt |
|  | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Kängurun, ungen och den röda jorden varken syns eller nämns i pausen. Den gula blomman ligger på blågrön botten.

### Stopp 4, kängurun, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| rullgardinen har gått upp mot ett nytt landskap: röd jord, torrt gult gräs, varm himmel. **Två långa öron sticker upp ur gräset.** Bussen bromsar, nallen lutar sig fram | – | `nalle-ooo-3` (−11,7) |
| klipp: detalj på öronen, som vrider sig åt var sitt håll | 40 *Oj, två långa öron! Vem är det där?* |  |
| gisspaus 3 s, helbild: kängurun hoppar fram, tre lugna hopp, och stannar | – | tre mjuka dunsar |
| kängurun poppar | 41 *En känguru!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp: halvbild på benen. **Kängurun tar ett skutt till** och landar mjukt, svansen lägger sig till rätta | 0,4 s in: 42 *Kängurun hoppar på sina starka ben.* | en mjuk duns |
| klipp: halvbild på magen, 2 s utan ord. **Pungen buktar till, en gång och en gång till** | – | melodin ensam |
| samma bild | 43 *Men oj … något rör sig på magen.* | `nalle-hmm-2` (−15,5) före raden |
| **två små öron, sedan ett litet ansikte, tittar upp över kanten.** Ungen blinkar | 0,6 s in: 44 *En liten unge!* | ett litet mjukt pip |
| samma bild. Mamman böjer ner huvudet och nosar på ungen | 45 *Den bor i mammas pung. Det är en varm ficka!* | `nalle-nojd-2` efter raden |
| klipp: helbild. Mamman nickar, ungen sitter kvar i pungen | 46 *Hej då, kängurun och ungen!* | `nalle-hejda-1` (−6,3) |
| tut, gräset glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Ungen ligger bakom pungens framkant i alla lägen och går aldrig igenom den. Kameran står still.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

48 *Oj, vad mycket vi har sett!* · 49 *Koalan.* · 50 *Den rosa sjön.* · 51 *Näbbdjuret.* · 52 *Kängurun.* · 53 *Kakan.* · 54 *Blomman.* · 55 *Och bumerangen.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar med **den rosa sjön** bakom, samma sjö som i introt | 56 *Nu är bussen framme, vid den rosa sjön!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
|  | 59 *Då säger vi hej då.* |  |
| klipp: helbild. Koalan i sitt träd öppnar ett öga, näbbdjuret vid strandkanten vickar på näbben, kängurun nickar och ungen tittar upp. Sjön bakom | 60 *Hej då, Australien!* | ett litet pip, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-australien/`. 61 rader, ca 1900 tecken med taggarna, och ungefär 87 s tal.

Lyssna särskilt på *Australien*, *koala* (betoning på *a*), *den rosa sjön*, *näbbdjur* och *känguru*. Raderna 20 och 21 ska låta som en mening.

## De sanna sakerna

Kollade 2026-12-27 mot sökträffar på webben, om inget annat står. Sidorna är inte lästa i sin helhet.

| Rad | Påstående | Källa |
|---|---|---|
| 08 | koalan sover nästan hela dagen | [Tourism Australia](https://www.australia.com/en-nz/things-to-do/wildlife/facts-about-koalas.html): 18–22 timmar om dygnet. Talen varierar mellan källor |
| 13, 14 | det finns rosa sjöar i Australien | [Wikipedia, Pink lake](https://www.wikipedia.com/wiki/Pink_lake) och [National Geographic](https://www.nationalgeographic.com/environment/article/western-australia-pink-lakes-travel), sökträffar 30/12. Färgen kommer av pyttesmå, saltälskande organismer. Forskarna är oense om vilken som gör mest, så raden förklarar inte varför. Flera av sjöarna har bleknat efter mycket regn |
| 20, 21 | näbbdjuret har näbb och päls | [Wikipedia](https://www.Wikipedia.org/wiki/Platypus) |
| 31 | kakan (lamington) är en australisk kaka med choklad och kokos | [Wikipedia](https://wikipedia.com/wiki/Lamington) |
| 33, 34 | akacian har stora, luddiga, gula blommor. Den är landets blomma | [Australiens regering](https://pmc.gov.au/government/australian-national-symbols/australian-floral-emblem) |
| 37 | en bumerang som kastas kommer tillbaka | ur minnet, allmänt känt. Gäller den böjda sorten på bilden; det finns också bumeranger som inte vänder |
| 45 | kängurungen bor i mammas pung | ur minnet, allmänt känt. Tiden i pungen varierar mellan källor och nämns inte |

## Att göra

1. ~~Sannas ja till manuset.~~ Klart 27/12.
2. **Bilder:** Dockor: koalan, näbbdjuret och kängurun i profil, och ungen som egen bit bakom pungens kant. Lager: eukalyptusträd, den rosa sjön, bäcken med strandkanter, röd mark, torrt gräs, den gula blomman och hålet. Prompterna skrivs i en `bildlista.md`, när 134–137 är ur kön.
3. **Bygget:** en ny bildvariant `d`, efter 134–137.
4. ~~**Röst:** kräver Sannas ja till krediterna.~~ Klart 28/12.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen härmning, och ingen närbild på nallen utanför fikapausen och slutet. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul eller vit rullgardin, mat på fat. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- Det stora ögonblicket avslöjas inte före stopp 4, inte heller i introt eller fikapausen. ✅
- Kängurun, koalan och näbbdjuret har inte varit med i någon annan byggd resa (sökt 27/12). ✅
- Fikapausens tre saker har glidit förbi utan namn: kakorna i fönstret och blommorna vid vägen in. Bumerangen (2/1) syns först i pausen. ✅
- Inga människor utom kafékvinnan i kiosken (receptets regel om maten, `format/kritans-resa.md`), inga flaggor, inga varumärken, ingen text på husen. ✅
- Kimi har granskat. **Rättat:** kängurun tar ett skutt på raden om benen (42), kakan är inte längre *luddig* (31), *en* näbb (20), och raderna 34 och 45 är enklare. **Behållet:** 07 (Malin gör en paus före *somnar*, och ögonen faller ihop i den), 01b och 56 (samma form som i de andra resorna). ✅
- **Kollat i bild 31/12** (ark med täta bilder ur de snabba delarna): ungen bakom pungens kant, koalans tassar runt stammen, näbbdjuret i vattenlinjen, kakan på fatet. **Inte kollat:** filmen i full upplösning, och ingen har lyssnat.
