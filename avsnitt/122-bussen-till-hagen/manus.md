# Avsnitt 122 – Bussen till hagen

Avsnitt i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)): nallen åker buss till en grön sommarhage och tittar ut genom fönstret. Fyra djur vid stoppen, tre saker i fikapausen, ingen sång.

Resan kommer ur avsnitt 10 i [planen för nästa resor](../../format/kritans-resa-plan.md). Sanna 2026-12-26: *"start building 2 plans in subsessions - dont ask for approoval just go, dont stop"*. Manus, djur, lager och film är därför gjorda i ett svep och visas samlat.


**28/12, fikapausens teckningar (Sanna: "Ja, rita om dem"):** Gräset har fått fler strån och mittlinjer, dammen vågor och stenarnas kanter, i bilden och i kritans teckning (`nalle-flow/fika/data/`, `stopp/media/`). Renderat i förhandsvisningen med röst 28/12, och teckning och bild stämmer överens.

**29/12, Sannas fem kommentarer på förhandsvisningen:** Hästens man sitter fast i halsen när den frustar (0:38, *"mane looks disconnected"*). Fikapausens gräs blev **maskrosen** (2:37, *"gräs is too borig"*) och dammen blev **traktorn med hö** (3:11, *"maybe a fordon"*), hennes val. Äppelträdets teckning har lövklasar, grenar och riktiga äpplen (2:50, *"better drawing"*). Geten tar äpplet i munnen, krasar tre gånger och tuggar, i närbild (3:56, *"imporve eating animation"*). Sex nya repliker, `rost-3-fika` och `rost-5` inspelade igen.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ⏳ skrivet 2026-12-26, byggt utan stopp på Sannas ord. **Inte läst av Sanna än** | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager och djur | ⏳ klart 2026-12-26, **inte sett av Sanna än** | [`bildlista.md`](bildlista.md), storlekarna i [`dockor/kontaktark.jpg`](dockor/kontaktark.jpg) |
| 3 · Flow-klipp på nallen | behövs inte, alla härmningar finns | – |
| 4 · Röst | ✅ **inspelad, delad och kontrollerad 28/12:** 62 av 62 repliker, −3 dBFS, jämförda ord för ord med whisper, även i den färdiga filmen. *"Mm!"* låg i raden före och slutet av *"En get!"* i raden efter, båda rättade. Ingen har lyssnat än. Omtagningar kräver ett nytt ja | `assets/ljud/roster/bussen-till-hagen/`, `rost-*.txt` |
| 5 · Ljud | ⏳ klart med Malins röst 28/12: −15,3 LUFS (som 106–110), toppar −3,0 dB, inga repliker krockar. **Inte hört av Sanna än** | under **Ljud**, `nalle-flow/ljud/hagen-lista.txt` |
| 6 · Förhandsvisning | ⏳ **med Malins röst och Sannas fem ändringar, 5:02, ligger under Att granska sedan 29/12.** Hästen, maskrosen, traktorn, geten, återblicken och skarvarna är granskade i täta bilder. Förra versionen (4:56, 28/12): `qa-film.sh` utan anmärkning (två flaggor vid bildklipp är ordpauser i hela repliker, 1:47 och 3:39). Täta bilder granskade: hästen, hunden, geten, dammen, början och skarvarna. Fikapausens tre teckningar stämmer med bilderna. 30/12: `qa-film.sh` på 5:02-filmen utan anmärkning (−15,4 LUFS; flaggan 3:44 är pausen i *"Oj! Den smakar på bussen!"*). Rusttesterna är inte körda (disken, 11 GB ledigt 30/12) | `film/avsnitt-122-forhandsvisning.mp4`, `nalle-flow/satt-ihop-hagen.sh rost`, [feedbacksidan](https://granqvistsanna-web.github.io/lk-verkstad/feedback/#122) |

## Kort

| | |
|---|---|
| **Titel** | Bussen till hagen (avsnitt 122) |
| **YouTube-titel (förslag)** | *Bussen till hagen \| Häst, anka, hund och get \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | geten stor, nallen i bussfönstret, slät ljusgrön bakgrund, "Resa till" med *hagen* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på vägen genom hagen) och bussen (fönsterbilden, även fikapausen) |
| **Djuren (4)** | hästen, ankan, hunden, geten |
| **Fikapausens saker (3)** | maskrosen (fröna flyger), äppelträdet (vad som växer), traktorn (kör hö till hästen) |
| **Stora ögonblicket** | geten smakar på bussen, och får ett äpple i stället |
| **Kärna** | I hagen gör alla något man kan göra själv: frusta, vicka, vinka. Och en buss är inte mat |
| **Barnet övar på** | fyra djur, fyra nya ord (hagen, stjärt, horn, maskros), att härma (frusta, vicka, vinka) och att säga nej på ett vänligt sätt |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan landets melodi, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |

**Det som skiljer den från de andra:** geten är den första som bryr sig om själva bussen, och den gör något man inte får. Nallen blir förvånad, inte arg, och äpplet löser det.

**Inte 108:** inga djur därifrån (ko, gris, höna, kyckling, lamm), ingen lada och inga åkrar. En liten blå traktor med hövagn finns bara som teckning i fikapausen och i återblicken (Sanna 29/12). Hagen är grön och öppen med en gärdsgård av trä, ett äppelträd, en liten damm och högt gräs med blommor.

## Så fungerar hagen

- **Ljus sommarmorgon.** Klar ljusblå himmel, låga ljusgröna kullar långt bort, slät äng. Mycket tom yta.
- **En enda väg genom hela filmen**, som i 110 och 120: busken, dammen, blombuskarna i gräset, äppelträdet med gärdsgården, och sist det stora äppelträdet där bussen stannar.
- **Vinden är svag.** Gräset och kronan vajar långsamt, bussen och nallen gör det inte.
- **Rutan är stängd hela tiden.** Geten smakar på **träramens utsida**. Munnen är aldrig över glaset, och nallen lutar sig aldrig ut.

## Avsteg från `format/regler.md`

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Inom seriens recept finns två till:

- **Hunden har två rader efter namnet** (20 och 21). Den ena är pinnen, den andra är den sanna saken om svansen, som också är handlingen.
- **Hästen nämns i fikapausen** (38), utöver sina gånger: traktorn kör hö till den.

## Raderna

⚓ = samma i varje avsnitt. Numren följer filmens ordning. Nallens ljud är valda ur [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) med kartans dB, och aldrig samma fil två gånger i rad.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till hagen, **äpplet** poppar på ta-da:t med brickan *Hagen*. Kritövergången i äppelgrönt. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: himmel, kullar, äng, en gärdsgård och högt gräs. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| landskapet syns helt | 01 *Titta! Bussen har kommit till hagen.* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` |
| kameran har glidit in genom fönstret | 03 *Vem bor i hagen?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här.

### Stopp 1, hästen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en stor grön buske. **En ljus mule sticker fram vid sidan och tuggar**, resten av hästen är gömd. Bussen bromsar | – | svagt tugg |
| klipp: detalj på mulen, som tuggar | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: hästen går fram, åt vänster. Den syns hel och står still | – | `prassel-buske`, `trav` (lågt) |
| hästen poppar | 06 *En häst!* | `pop` |
| **hästen skakar på manen och frustar**: halvnära på hästen: huvudet ner och upp, manen svänger, läpparna fladdrar, två mjuka andetag ur näsborren | 0,6 s in: 07 *Hästen frustar!* | `fnys` |
| klipp: närbild på nallen, som blåser två gånger med rund mun | 08 *Nallen frustar också!* | `fnys-sot`, `nalle-fniss-4` |
| klipp: helbild. Hästen nickar | 09 *Hej då, hästen!* | `nalle-hejda-1` |
| tut, landskapet glider | 10 *Vi åker vidare!* | `leksakstut-2` |

### Stopp 2, ankan, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: den lilla dammen. **En vit stjärt pekar rakt upp ur vattnet.** Bussen bromsar | – | |
| klipp: detalj på stjärten, som vickar till | 11 *Hm … en stjärt! Vem är det där?* | `plopp-1` (lågt) |
| gisspaus 3 s: ankan tippar upp och ligger på vattnet. Den syns hel och är stilla | – | `plask` (lågt) |
| ankan poppar | 12 *En anka!* | `pop` |
| klipp: närbild. **Ankan dyker en gång till**, stjärten rakt upp, och kommer upp igen | 13 *Den dyker efter mat. Då pekar stjärten rakt upp!* | `plopp-1`, `plask` |
| klipp: helbild. **Ankan skakar av sig vattnet och vickar på stjärten** | 0,6 s in: 14 *Ankan vickar på stjärten.* | `skaka-vatten` (lågt), `kvack` |
| klipp: närbild på nallen, som vickar | 15 *Nallen vickar också!* | `nalle-glad-1` |
| klipp: helbild. Ankan nickar | 16 *Hej då, ankan!* | `nalle-hejda-2` |
| tut, landskapet glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

### Stopp 3, hunden, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: täta blombuskar i det höga gräset. **En svans med vit spets viftar ovanför**, inget annat av hunden syns. Bussen bromsar | – | `prassel-gras` (lågt) |
| klipp: detalj på svansen, som viftar | 18 *En svans! Vem är det där?* | |
| gisspaus 3 s: hunden går ut genom buskarna, som viks ner, åt vänster, med en pinne i munnen. Den syns hel och står still | – | `smasteg` (mycket lågt) |
| hunden poppar | 19 *En hund!* | `pop` |
| hunden lägger sig med pinnen i munnen | 20 *Den har hittat en pinne!* | `lagga-sig` (lågt) |
| **hunden viftar på svansen**, liggande, sedan klipp till halvnära på hela hunden med svansen fri | 0,6 s in: 21 *Hunden viftar på svansen när den är glad.* | `flamt-valp` (lågt) |
| klipp: närbild på nallen, som vinkar | 22 *Nallen vinkar tillbaka!* | `nalle-hej-1` |
| klipp: helbild. Hunden nickar och viftar | 23 *Hej då, hunden!* | `vov` (lågt), `nalle-hejda-3` |
| tut, landskapet glider | 24 *Vi åker en bit till!* | `leksakstut-2` |

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 25 *Nu tar bussen en paus.* | bussen tystnar |
| | 26 *Vill du fika och lära dig mer om hagen, nallen?* | |
| nallen blir glad | 27 *Ja, vad kul!* | före Malin: `nalle-glad-1` |
| **nallen dricker ur den gula muggen**, klunken först | – (ingen replik om mjölken, Sanna 30/12; rad 28 finns inspelad men sägs inte sedan 2/1) | `slurp-5`, `nalle-mums-1` |
| muggen är borta. Rullgardinen ner, kritan ritar en maskros | 29 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` |
| kritan väntar helt i bild, gisspaus 3 s | 30 *Hm … vad blir det?* | |
| maskrosen fylls i | 31 *En maskros!* | `pling`, `pop`, `nalle-ah-1` |
| **nallen blåser, och fröna flyger iväg ett och ett** | 0,9 s in: 32 *Titta, fröna flyger iväg!* | `fnys-sot-2`, `nalle-ooo-3` |
| mjukt färgbyte, kritan ritar äppelträdet (kronan, stammen, två grenar och fyra äpplen), gisspaus 3 s | 33 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` |
| trädet fylls i | 34 *Ett äppelträd!* | `pling`, `pop`, `nalle-ah-2` |
| **de röda äpplena poppar ett i taget i kronan** | 35 *På trädet växer röda äpplen.* | `pop` lågt på vartannat äpple, `nalle-mums-1` |
| mjukt färgbyte, kritan ritar traktorn med vagnen, gisspaus 3 s | 36 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` |
| traktorn fylls i | 37 *En traktor!* | `pling`, `pop`, `nalle-wow-2` |
| **traktorn kör:** hjulen rullar, marken glider förbi | 0,8 s in: 38 *Den kör hö till hästen.* | `traktor-leksak-1` (lågt) |
| | 39 *Tack, kritan!* | `nalle-tack-1` |
| rullgardinen upp, bussen kör | 40 *Nu åker vi!* | `leksakstut-2` |

Geten varken syns eller nämns i pausen, den är hemlig till stopp 4. Äppelträdet lär barnet var äpplet som strax faller kommer ifrån. Kritan ritar trädet och inte ett äpple (Sanna 2026-12-26).

### Stopp 4, geten, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: äppelträdet med röda äpplen, och till höger täta blombuskar framför en gärdsgård. **Två små horn sticker upp bakom dem.** Bussen bromsar | – | |
| klipp: detalj på hornen, som guppar | 41 *Oj, två horn! Vem är det där?* | |
| gisspaus 3 s: geten går ut genom buskarna, som viks ner, åt vänster. Den syns hel och står still | – | `steg` (mycket lågt) |
| geten poppar | 42 *En get!* | `pop`, geten (bräker kort, mjukt) |
| geten går fram till bussen, nosar och **smakar på träramens utsida.** Klipp: närbild på getens huvud (utan nallen), 3–4 små tuggor med käken och skägget. Sedan helbild, nallen blir häpen | 0,6 s in: 43 *Oj! Den smakar på bussen!* | `gnagg` (lågt), melodin sänks |
| paus 1 s. Klipp: närbild på nallen, förvånad | 44 *Nej, geten! Bussen är inte mat!* | `nalle-oj-5` |
| klipp: helbild. Geten släpper och backar till sin plats. **Ett äpple faller från trädet**, duns i gräset. Geten tittar dit | 0,5 s efter dunsen: 45 *Titta, ett äpple!* | `prassel`, `duns` |
| **geten går dit. Klipp: närbild. Den gapar, tar äpplet, lyfter huvudet och krasar tre gånger** så att smulorna faller, och tuggar klart. Klipp: helbild, nallen fnissar | 0,8 s efter första kraset: 46 *Det smakar mycket bättre!* | `bett-saftigt`, `nalle-fniss-4`, melodin tillbaka |
| geten nickar | 47 *Hej då, geten!* | geten, kort, `nalle-hejda-1` |
| tut, landskapet glider | 48 *Snart är vi framme!* | `leksakstut-2` |

- **Äppelträdet syns från första bilden**, så att äpplet inte kommer från ingenstans. Äpplet som faller hänger synligt i kronan innan.
- **Munnen möter ramens utsida**, aldrig rutan. Ramen ligger framför landskapet, så munnen når precis fram till kanten och försvinner lite bakom den.
- Inget går sönder: inga märken, inga flisor.
- Geten är nyfiken, aldrig stygg. Nallen är förvånad, aldrig arg eller rädd.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

| Bild | Malin | Ljud |
|---|---|---|
| bussen åker | 49 *Oj, vad mycket vi har sett!* | |
| hästen | 50 *Hästen.* | `fnys`, kort |
| ankan i gräset (dammen har ett eget ord) | 51 *Ankan.* | `kvack`, kort |
| hunden | 52 *Hunden.* | `vov`, kort |
| geten | 53 *Geten.* | geten, kort |
| maskrosen | 54 *Maskrosen.* | `glimt` |
| äppelträdet | 55 *Äppelträdet.* | `glimt` |
| traktorn | 56 *Och traktorn.* | `glimt` |

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| samma tagning: bussen stannar vid **det stora äppelträdet**, introts ikon | 57 *Nu är bussen framme, vid det stora äppelträdet!* | `pschhh` |
| bussen tutar tillbaka | 58 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 59 *Åh, vilken fin resa!* | `nalle-nojd-1` |
| | 60 *Då säger vi hej då.* | |
| klipp: helbild med alla fyra djuren i hagen. Alla svarar | 61 *Hej då, hagen!* | djurljuden, lågt |
| klipp: närbild på nallen, som vinkar | 62 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Längden

Tiderna kommer ur koden 2026-12-26. Raderna som finns inspelade i 104, 106, 107, 108 och 110 är mätta, resten är skattade ur samma röst. De räknas om av sig själva när tagningarna från 28/12 är klippta.

| Del | Längd | Filmtid |
|---|---|---|
| Introt | 10 s | 0:00–0:10 |
| Vägen in | 15 s | 0:10–0:25 |
| Stopp 1, hästen | 29 s | 0:25–0:54 |
| Stopp 2, ankan | 36 s | 0:54–1:30 |
| Stopp 3, hunden | 33 s | 1:30–2:03 |
| Fikapausen | 86 s | 2:03–3:28 |
| Stopp 4, geten | 44 s | 3:28–4:12 |
| Återblicken och hej då | 44 s | 4:12–4:56 |
| Prenumerera-kortet | 7 s | 4:56–5:02 |

Ska den kortas, ta 20 (pinnen) och 13 (dyker efter mat), i den ordningen.

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. Hela blocket i en tagning, dela vid pauserna. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-hagen/`.

Lyssna särskilt på *stjärt*, *frustar*, *äppelträdet* och *Nej, geten!* (varmt och med ett leende, aldrig tillsägelse).

## Ljud

- **Inga nya ljud i ElevenLabs.** Allt finns i `assets/ljud/effekter/`, utom geten.
- **Geten är ny:** `get-brak-1` till `-3`, klippta ur *Herd of goats bleating* (stephan, public domain, Wikimedia Commons). Openverse var strypt den dagen. `-1` när geten poppar, `-2` i gruppbilden, `-3` på hej då och i återblicken.
- **Hästen** är `gissa-hast-1` och `-2` (gnägg), och frustandet är `fnys-5`. Nallens frustande är `fnys-sot-2` och `-1`.
- **Ankan** är `kvack-glad-1` och `-2`, `plask` och `skaka-vatten`. **Hunden** är `vov-1`, `flamt-valp-1` och `svansvift-2`.
- **Musik och buss:** savannens melodi på −13,9 dB, bussljud C, `leksakstut-2`. Inga platsljud.
- Byggs av `produktion/kritans-resa/nalle-flow/ljud/bygg-hagen.py` och `bygg-gard.py` med `AVSNITT=hagen`. Tills Malin är inspelad är replikerna tysta, och raderna står som text i bild.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling (*"Vill du fika …"* sägs till nallen). ✅
- En närbild på nallen vid varje stopp (08, 15, 22, 44), och alla fyra har en replik. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 10, 17, 24, 48. ✅
- En liten sann sak vid två stopp: änder tippar framåt och letar mat under vattnet med stjärten upp, och hundar viftar på svansen när de är glada. ✅
- Varje djur nämns högst fyra gånger i stoppen och återblicken. Geten: 42, 44, 47, 53. Därför *"**Den** smakar på bussen!"*. ✅
- Inget avslöjas före gissningen: maskrosen, äppelträdet och traktorn syns utan namn. Geten nämns inte före stopp 4. ✅
- Inget läskigt: ingen jagar någon, inget går sönder, ingen blir arg. ✅

## Bildputs 2026-12-26

Efter Sannas genomgång (*"review design and animation of animals"*, *"draw not apple in guess scene"*, *"a bit more contrast, very much same shade of green"*, *"make sure assets look integrated"*):

- **Djuren har vit kant bara runt hela figuren.** Delarnas egna vita kanter skar genom kroppen (benen, vingen, örat, tydligast på den grå geten). Nu ritas en vit siluett av hela djuret underst och delarna utan kant ovanpå (`hagen-<djur>-<del>-utan.png`, `utan_kant` i `klipp-hagen.py`, `hg_docka` i `stopp/src/hagen.rs`). Kritlinjen i varje del skiljer delarna åt. Avviker från `format/djurdocka-profil.md` (egna klistermärken med vit kant) och gäller 122 tills Sanna sagt något om de andra resorna.
- **De gröna tonerna är åtskilda.** Buske, gräs, tuvor och klöver hade samma gröna (kulör 82–84°, 30 % mättnad). `TON` i `klipp-hagen.py`: trädkronan djupt varmgrön, buskarna svalare och mörkare, gräset friskt gulgrönt, vassen lite mättad. Ängen bakom är orörd, ljus och blek.
- **Kritan ritar äppelträdet, inte ett äpple** (trädet godkänt av Sanna 2026-12-26: *"Behåll trädet"*). Trädet är samma bild som vid getens stopp (ingen ny bild). Detaljstrecken är två grenar och fyra äpplen, osymmetriskt: två ringar och ett streck under kronan såg ut som ett ledset ansikte.
- **Getens stopp:** gärdsgården bakom buskarna är sänkt, stolparna stack upp som två pelare.

## Bildputs 2, 2026-12-26

Efter Sannas genomgång (*"some assets look a bit too intricate … mostly flower assets, could be a bit more clean and simple"*, *"dog needs 2 eyes"*, *"polish eye placement of animals overall"*, *"staket place x2 or 3 assets"*):

- **Växterna, dammen och staketet är nya**, målade i kod med kritkant och kritkorn: `lager/rita.py`. Flow var slut för dagen. Få stora former, inga konturer, en enda sorts blomma (fem runda blad, gul mitt) och runda rosa klöverbollar. Blåklockorna, bladnerverna, vedstrecken och de små grästofsarna är borta. Äppelträdet är orört.
- **Blommor aldrig på blommor:** bakom det blommande gräset står busken utan blommor (`buske-ren`).
- **Ögonen:** större och närmare nosen på alla fyra, hästens fria från luggen. **Hunden har två ögon**, det bortre lite mindre. Måtten ligger i `dockor/djur.json`.
- **Staketet** ställs två eller tre bitar i rad med gemensamma stolpar.
- **Återblicken och hejdå-bilden:** friskare grönt i förgrunden, mjuka ljusa fläckar och blommor närmast oss, så att den nedre tredjedelen inte är tom.
- **Näckrosen** ligger i öppet vatten till vänster, inte bakom grästuvan.

### Kvar att rendera (renderpaus, Sanna 2026-12-26 kl. 11:45)

Bildputs 2 är klar i kod och bilder men **inte renderad**. `film/avsnitt-122-forhandsvisning-text.mp4` och feedbacksidan visar fortfarande filmen från före putsen. Den sista ändringen (blomfria buskar vid hunden, `stopp/src/hagen.rs`) är inte byggd eller sedd i stillbild. Ett enda jobb, när Sanna säger till, från `produktion/kritans-resa/nalle-flow/`:

`bash ../../../verktyg/rendera-plats.sh bash -c 'bash rendera-hagen.sh snabb && bash satt-ihop-hagen.sh'`

Det bygger, renderar alla sju delar och sätter ihop förhandsvisningen. Sedan: `verktyg/qa-film.sh`, täta bilder (djuren ur buskarna, hunden som lägger sig, geten som äter, stängslets skarvar, växterna längst fram i slutet), och därefter upp på feedbacksidan (Sanna har sagt ja till uppladdningen).
