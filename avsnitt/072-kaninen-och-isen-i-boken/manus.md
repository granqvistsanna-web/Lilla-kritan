# Avsnitt 072 – Kaninen och isen i boken (plan)

Den tredje vinterboken i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)), efter [064 Vintern i boken](../064-vintern-i-boken/manus.md) och [066 Kaninen och vanten](../066-kaninen-och-vanten-i-boken/manus.md). Ingen sång. Malin pratar med kaninen, och kaninen svarar med pip, öronen och små skutt. Samma kanin som 064 och 066: vinterböckerna har alltid kaninen (Sanna 2026-12-04).

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ⏳ **klart för granskning 2026-12-04.** Sanna bad om *"2 new winter episodes"* och godkände idén med ankan (*"Ja, båda"*), sedan: *"nej använd alltid kaninen för vinter"*. Omskrivet med kaninen | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | inte börjad | *Nya saker* nedan |
| 3–6 | inte började | – |

## Kort

| | |
|---|---|
| **Titel** | Kaninen och isen i boken (avsnitt 72) |
| **Pärm och siluett** | 064:s blå pärm (`#3F7FC4`), siluetten är **skridskorna**. Pärmen följer årstiden, som i 066 |
| **Figurer (1)** | **Kaninen** ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md), ✅ referensark klart, rörs inte), v2-riggen som i 064 och 066, med pannbandet från 064 på huvudet |
| **Statister (1)** | **gula ankungen** från 067 ([`ankunge-gul`](../../rekvisita/ankunge-gul.md), delarna och koden i `avsnitt/067-grodan-och-badbollen-i-boken/prov/ankunge/`): från sidan, näbben, vingen, benen och huvudet rör sig, ögat i kod. Bara pip, som i 067. Sanna 2026-12-04: inte fågeln i båda böckerna, *"maybe a little duck wants to åka skridskor"* |
| **Plats (1)** | vinteruppslaget från 064 (snö på kullarna, det kala trädet till höger) med **062:s damm** i mitten, frusen: ljusblå is med glans i kod. En **snödriva** vid dammens högra kant. Inget platsbyte |
| **Kritans tre teckningar** | 1) **skridskorna** (två kängor med skenor, **skenan först**) · 2) **sparken** (sparkstötting: medarna först, sedan stolen och handtaget) · 3) **små skridskor** till ankungen (samma bild, liten). Alla tre löser ett problem (Sanna 2026-12-04: *"incl some kritan ritar to solve problems too"*) |
| **Nya saker (2)** | skridskorna och sparken, Flow i grind 2. Allt annat finns (067:s ankunge, 064:s snö och träd, 062:s damm, `snotuss`) |
| **I kod** | isen och glansen, spåren efter skridskorna (vita streck som blir en ring), snön på kaninens öron, snöpuffen i drivan, ankungens öga (067:s kod), skimret, siffrorna 1, 2, 3 i krita, bokens öppning och stängning |
| **Musik** | ingen ny. Bokens E i intro och slut (`musik.sh`), `skog-lugn-1` lågt under |
| **Kärna** | Kaninen skuttar ut på dammen, men dammen har frusit. Den halkar och dimper ner på rumpan. Isen är hal, kall och hård: knack, knack. Kritan ritar skridskor. Det går fort, för fort, och kaninen glider rakt in i snödrivan. Kritan ritar en spark att hålla i, och nu kan den stanna: *"Glid, glid … stopp!"* Det piper bakom snödrivan: en liten gul ankunge vaggar ut på isen och halkar, den också. Ankungen vill också åka skridskor, så kritan ritar små, små skridskor åt den, och de glider tillsammans. Sist glittrar spåren: kaninen har ritat en stor ring i isen. Hej då, och boken stängs |
| **Barnet** | gissar fyra gånger (skridskorna, sparken, vem som piper, de små skridskorna), lär sig att is är hal, kall och hård, fort och sakta, räknar till tre och ser en ring |
| **Favoriter** | 🐰 kanin · ⛸️ skridskor · 🐥 ankunge · ❄️ is |

**Så skiljer den sig från 064 och 066:** ingen snögubbe, inga snöbollar, ingen pulka, inga vantar, inget pannband, inga fåglar, ingen fika. Kylan är inget problem här: problemet är att isen är hal och att det går för fort.

## Uppslaget – korten

Bakifrån och fram. Luftigt som 064 efter 28/11: inga granar eller buskar som fyllnad.

| Kort | Bild | Finns? |
|---|---|---|
| Vinterhimlen, molnen på fasta platser, solen | 064:s uppsättning, `sol-bok.png` med ansiktet i kod | finns |
| Kullarna med snö | 064:s kod | finns |
| Det kala trädet med snö, höger bak | `kaltTrad({ sno: 1 })` ur 064 | finns |
| Ett lövträd utan löv eller en sten, vänster | `trad-var-*` avlövat eller `sten.png` | finns |
| **Dammen, frusen** | 062:s damm med den upphöjda kanten. Vattnet byts mot ljusblå is med en glansrand som glider långsamt. Isen är stor nog för tre glidturer | finns + kod |
| **Ankungen** bakom snödrivan | 067:s ankunge, vänd åt höger, gömd bakom drivans bakre halva tills rad 27 | finns |
| **Snödrivan** vid dammens högra kant | `snotuss` uppskalad eller vit kritkulle i kod, delad i bakre och främre halva så att kaninen kan försvinna **in** i den | kod |
| **Skridskorna** | på fötterna läggs de på i kod och följer fotens vridpunkt | **ny** |
| **Sparken** | står på isen, kaninen bakom med tassarna på handtaget | **ny** |
| Kaninen | v2-riggen, sist upp | finns |

## Så rör det sig

Rörelsen börjar före Malin (0,4–0,8 s), frågorna kommer före. Riktiga steg på snön, inga steg på isen: där glider hela figuren.

| Rörelse | Hur |
|---|---|
| Kaninen halkar | Kaninen skuttar ut på isen, fötterna glider fram 0,3 s när den landar, kroppen lutar bakåt, **dunsar ner på rumpan** (sittposen som i 066:s pulka). Öronen svänger efter. Stora ögon, **paus 1 s utan ord** |
| Knackar på isen | Kaninen böjer sig fram, tassen knackar på isen två gånger, `knack` på varje. Tassen går aldrig **genom** isen |
| Skridskorna på | Kaninen lyfter ena foten, skridskon poppar på (`pop`), sedan den andra. Fötterna står stilla på marken medan det händer |
| Glida | Hela figuren flyttas, benen stilla, kroppen lutar 4° framåt, öronen släpar efter. Spåret ritas efter skenorna. **Ansats:** hukar och gungar en gång innan första glidningen |
| In i drivan | Glidningen tar inte slut: kaninen glider in mellan drivans halvor, **puff** (snötussar i kod), bara öronspetsarna syns. Paus 1 s. Sedan kommer den upp med en snötuss på öronen och skakar den av sig (två små vickningar, snön faller **utanför** kroppen) |
| Sparken | Kaninen står på medarna bakom stolen, båda tassarna framåt mot handtaget (`rikt`, `bada 1`, som när kaninen knuffar snöbollarna i 064). Kaninen och sparken är **en grupp** som glider som ett stycke. Tassarna ligger **framför** handtaget |
| Stopp | sparken saktar in, kaninen gungar fram en gång och tillbaka. Ingen studs |
| Ankungen | vaggar fram bakom snödrivan med korta steg (vänd åt höger, speglas aldrig), sätter foten på isen, fötterna glider 0,3 s och den sätter sig på stjärten. Paus 0,8 s. Den försöker resa sig, fötterna glider isär. Kritan ritar de små skridskorna bredvid den, de läggs på fötterna i kod som kaninens. Sedan glider ankungen bredvid sparken, lite efter, och gungar vid stoppen |
| Ringen | spåren efter tre glidturer bildar tillsammans en sluten ring. På *"ring"* glittrar den runt, ett varv |

**Prov S1 (stillbilder, före allt annat):** kaninen med tassarna på sparkens handtag i tre lägen (står, glider, stannar). Handtagets höjd mäts ur riggen i 064:s knuffpose och **sparken görs efter armarna**, inte tvärtom. **Reserv:** kaninen sitter på sparkens stol (sitta i ett fordon, `lk-figur`) och sparken glider av sig själv, lätt nedför.

**Inget går genom något:** täta bilder (6/s) vid halkningen, tassen mot isen, skridskorna på fötterna, drivan, handtaget och stoppen.

## Uppslagen

| # | Bild (en rörelse) | Malin säger | Kaninen svarar, ljud |
|---|---|---|---|
| 01 | Helbild, skrivbordet: den stängda blå boken med skridskorna i siluett | Titta! En bok. | matta lågt, `glimt`, musik E |
| 02 | Pärmen slås upp, korten fälls upp, kameran glider in (ca 4 s), snö på kullarna | Oj! Det är vinter i boken! | `prassel-tyg`, `pop` mjukt |
| 03 | Kameran glider ner till dammen, glansen glider över isen **först** | Titta, en damm. Den är alldeles blank. | `glimt` |
| 04 | Kaninen skuttar in från vänster på snön, stannar vid kanten, vinkar | Hej, kaninen! Hej, hej! | `kanin-hej-4` |
| 05 ✱ | Halvbild: kaninen tittar på dammen, sedan på oss. *Pausen:* förtjust, nick | Vill du leka på dammen, kaninen? | `kanin-ny-ja-1` |
| 06 | Kaninen sätter foten på isen, glider, **dunsar ner på rumpan**. Paus 1 s | Oj! Kaninen halkade! | `glid`, `landa-mjuk` |
| 07 | Närbild: kaninen blinkar, tittar ner på isen | Dammen har frusit. Det är is. | – |
| 08 | Kaninen böjer sig fram och knackar med tassen på isen två gånger **först** | Knack, knack. Isen är hård. | `knack` × 2 |
| 09 | Kaninen reser sig försiktigt, en fot glider lite | Och den är kall och hal. | `kanin-ny-fragande-1` svagt |
| 10 ✱ | Halvbild, kaninen tittar på isen och på oss. *Pausen:* ledsen, sänker huvudet | Hm … hur ska kaninen leka på isen? | `kanin-ny-fragande-2` |
| 11 | Kritan kommer in och ritar en lång, rak skena på snön bredvid kaninen. Repliken 0,5 s in | Titta, kritan ritar något långt och rakt. | `krita-ritar` |
| 12 | Kritan ritar en skena till och kängorna. Kritan svajar. **Gisspaus 3 s**, kaninen lägger huvudet på sned | Två … Vad blir det nu? | `krita-ritar` |
| 13 | Skridskorna fylls i, klara 0,4 s före namnet. Kaninen stora glada ögon | Skridskor! Varsågod, kaninen. | `glitter`, `pop`, `kanin-ny-fortjust-1` |
| 14 | Närbild, kaninen nickar | Tack, kritan! | `kanin-ny-ja-1` |
| 15 | Kaninen lyfter ena foten, skridskon poppar på, sedan den andra | Kaninen tar på sig skridskorna. | `pop` × 2 |
| 16 | Ansats: huka, gunga en gång. **Sedan** glider kaninen ut på isen, spåret syns efter | Titta! Kaninen åker skridskor! | `glid` |
| 17 | Halvbild: det går fortare, kaninen vickar, fortare … | Oj, oj, det går fort! | `glid`, `kanin-ny-ja-1` |
| 18 | Kaninen glider rakt in i snödrivan, **puff**, bara öronspetsarna syns. **Paus 1 s** | Oj! Rakt in i snön! | `puff-1` |
| 19 | Kaninen kommer upp med snö på huvudet, skakar av den | Ha ha! Kaninen har snö på öronen. | `kanin-ny-fniss-1` |
| 20 ✱ | Närbild: kaninen tittar på isen, sedan på oss. *Pausen:* skakar på huvudet | Det går för fort. Kan du inte stanna, kaninen? | `kanin-ny-fragande-2` |
| 21 | Kritan ritar två långa medar, sedan stolen och handtaget. **Gisspaus 3 s** | Kritan ritar något att hålla i. Vad blir det? | `krita-ritar` |
| 22 | Sparken fylls i, står klar 0,4 s före namnet | En spark! Varsågod, kaninen. | `glitter`, `pop`, `kanin-ny-fortjust-1` |
| 23 | Kaninen nickar och ställer sig bakom sparken, tassarna på handtaget | Tack för sparken, kritan! | `kanin-ny-ja-1` |
| 24 | Halvbild: kaninen står stadigt, blicken mot isen | Nu kan kaninen hålla i sig. | – |
| 25 | Ansats, sedan glider sparken lugnt, saktar in och **stannar på "stopp"**. Klistermärket 1 | Glid, glid … stopp! | `glid` |
| 26 | Kaninen står stilla. Det piper bakom snödrivan, kaninen tittar dit. **Gisspaus 3 s**, en liten gul stjärt syns ovanför drivan efter 2 s | Pip, pip. Vem är det som piper? | ankungens pip (067) |
| 27 | Ankungen vaggar fram, sätter foten på isen, glider och sätter sig på stjärten. **Paus 0,8 s** | En ankunge! Den halkar också! | ankungens pip, `kanin-ny-fniss-1` |
| 28 | Kaninen vinkar, ankungen skakar på sig | Hej, ankungen! En liten gul ankunge. | `kanin-ny-hej-2` |
| 29 | Ankungen försöker resa sig, fötterna glider isär **först**. Kaninen tittar | Ankungen vill också åka skridskor. | ankungens pip |
| 29b | Kritan ritar två små, små skenor bredvid ankungen. **Gisspaus 3 s** | Kritan ritar något litet, litet. Vad blir det? | `krita-ritar` |
| 29c | De små skridskorna fylls i och poppar på ankungens fötter | Små skridskor! Varsågod, ankungen. | `glitter`, `pop`, ankungens pip |
| 29d | Ankungen gungar glatt, kaninen nickar | Tack, kritan! *(rad 14:s tagning)* | `kanin-ny-ja-1` |
| 30 | Kaninen glider igen, ankungen glider bredvid. **Stopp**. Klistermärket 2 | Glid, glid … stopp! | `glid` |
| 31 | Halvbild: ankungen glider förbi kaninen och stannar | Ankungen åker också skridskor! | ankungens pip |
| 32 | Kaninen glider runt dammens andra sida. **Stopp**. Klistermärket 3 | Glid, glid … stopp! | `glid`, `kanin-ny-fortjust-1` |
| 33 | Kameran glider upp, helbild över dammen: spåren bildar en ring som glittrar ett varv **på "ring"** | Titta! Kaninen har ritat en stor ring i isen. | `glitter` |
| 34 | Halvbild: kaninen tittar på ringen, två små skutt | – | `kanin-ny-fniss-1` |
| 35 | Helbild, allt lugnt, glansen glider | Åh, vilken härlig vinterdag! | – |
| 36 ✱ | Halvbild: kaninen gäspar lite. *Pausen:* pip och nick | Vad sa du, kaninen? Ska du gå hem och värma tassarna? | `kanin-ny-ja-1` |
| 37 | Samma | Ja, gör det! | – |
| 38 | Kameran glider ut lite | Då säger vi hej då. | – |
| 39 | Ankungen på sina små skridskor, piper | Hej då, ankungen! | ankungens pip |
| 40 | Sparken, glimt | Hej då, sparken! | `glimt` |
| 41 | Dammen, glansen | Hej då, dammen! | `glimt` |
| 42 | Halvbild, kaninen vinkar, armen bakom kroppen snett ut förbi kanten | Och hej då, kaninen! Vi ses! | `kanin-ny-fortjust-1` |
| 43 | Kameran glider ut, korten fälls ner, kaninen först, pärmen slås igen (`SLUTET`, 3,05 s) | – | `prassel-tyg`, `landa-mjuk`, musik E |

## Gissa, lära, lugnt

- **Gissa:** fyra gisspauser på 3 s: skridskorna (*"något långt och rakt"*), sparken (*"något att hålla i"*), vem som piper och de små skridskorna (*"något litet, litet"*). Ankungens stjärt syns ovanför drivan i slutet av pausen.
- **Lära, en gång var:** is är hal (06), hård (08) och kall (09) · fort och sakta (17, 25) · en liten gul ankunge (28) · räkna till tre (klistermärkena 1, 2, 3 på stoppen) · en ring (33).
- **Lugnt:** `GLES` 1,0 s. Glidningarna är lugna utom den för snabba (17–18). Andra halvan blir lugnare, ankungen åker med.
- **Visa, vänta, säg:** foten glider före *"halkade"*, knackningen före *"Knack, knack"*, ansats före varje glidning, tystnad efter dunsen och efter drivan.

## Malins repliker att klistra in (ElevenLabs)

Malin – Professional Swedish Narration, **Eleven v4** (`eleven_v4`, språk sv), stability 0,5, similarity 0,75. Ett block, en tagning. 43 repliker (29d återanvänder rad 14). Hej då-raderna (35–42) följer receptet från 2026-12-02.

```
[warmly] Titta! En bok.
[happy] Oj! Det är vinter i boken!
[warmly] Titta, en damm. Den är alldeles blank.
[happy] Hej, kaninen! Hej, hej!
[curious] Vill du leka på dammen, kaninen?
[surprised] Oj! Kaninen halkade!
[warmly] Dammen har frusit. Det är is.
[playfully] Knack, knack. Isen är hård.
[warmly] Och den är kall och hal.
[curious] Hm … hur ska kaninen leka på isen?
[warmly] Titta, kritan ritar något långt och rakt.
[curious] Två … Vad blir det nu?
[happy] Skridskor! Varsågod, kaninen.
[happy] Tack, kritan!
[warmly] Kaninen tar på sig skridskorna.
[happy] Titta! Kaninen åker skridskor!
[surprised] Oj, oj, det går fort!
[surprised] Oj! Rakt in i snön!
[chuckles] Ha ha! Kaninen har snö på öronen.
[curious] Det går för fort. Kan du inte stanna, kaninen?
[curious] Kritan ritar något att hålla i. Vad blir det?
[happy] En spark! Varsågod, kaninen.
[happy] Tack för sparken, kritan!
[warmly] Nu kan kaninen hålla i sig.
[playfully] Glid, glid … stopp!
[curious] Pip, pip. Vem är det som piper?
[surprised] En ankunge! Den halkar också!
[happy] Hej, ankungen! En liten gul ankunge.
[warmly] Ankungen vill också åka skridskor.
[curious] Kritan ritar något litet, litet. Vad blir det?
[happy] Små skridskor! Varsågod, ankungen.
[playfully] Glid, glid … stopp!
[happy] Ankungen åker också skridskor!
[playfully] Glid, glid … stopp!
[happy] Titta! Kaninen har ritat en stor ring i isen.
[warmly] Åh, vilken härlig vinterdag!
[curious] Vad sa du, kaninen? Ska du gå hem och värma tassarna?
[cheerfully] Ja, gör det!
[warmly] Då säger vi hej då.
[warmly] Hej då, ankungen!
[warmly] Hej då, sparken!
[warmly] Hej då, dammen!
[happy] Och hej då, kaninen! Vi ses!
```

**Lyssna extra på:** *"skridskor"*, *"sparken"* (inte "sparkar"), *"Knack, knack"* (två korta, inte utdragna) och *"stopp"*. Ord att mäta: *"stopp"* (25, 30, 32) och *"ring"* (33).

## Längd, uppskattad

43 repliker (ca 100 s röst) + luft 1,0 s × 43 + rörelser, ansatser och reaktionsslag (ca 70 s) + fyra gisspauser (12 s) + stängningen ≈ **3:50–4:10**, före prenumerera-kortet och outrot. Kortare om det behövs: stryk 24 och 31.

## Regelkoll

- [x] En riggad figur, en statist som redan finns (ankungen från 067), en plats
- [x] Två nya saker (skridskorna, sparken), högst två
- [x] Tre kritteckningar, alla saker som löser ett problem, aldrig figuren. De små skridskorna är samma bild som de stora
- [x] Inga djurnamn i repliker eller filnamn
- [x] Alla 43 repliker har v4-tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*, *"Vad säger man?"*, *"Ska vi säga tack?"*. *"Varsågod"* och *"Tack, kritan!"* direkt
- [x] Ingen uppmaning till barnets kropp, inget gömt att leta efter, inga utdragna ord
- [x] Fras tre gånger: *"Glid, glid … stopp!"*, räknat till tre
- [x] Hej då i receptets ordning (2026-12-02)
- [x] Raka armar i ett stycke, ingen spegling, ingen snurr: kaninen glider, den piruettar inte
- [x] Inget läskigt: halkningen och drivan är mjuka och följs av skratt. Ingen ny musik
- [ ] **Avsteg: huvudsaken.** Ingenting saknas från början, som i 066 och 069: isen finns, och kritans första teckning är skridskorna, som också är siluetten
- [ ] **Avsteg: två små problem** (isen är hal, det går för fort), som 059, 063 och 069
- [ ] **Kaninen på is** är rigg-risken: sparken måste passa armarnas höjd (prov S1). Mindre risk än med ankan: 064:s knuffpose finns

## Rad till `harriets-favoriter.md` (läggs in när Sanna säger till)

`| **Kaninen och isen i boken** → 072 (plan, grind 1) | Kritans bok, den tredje vinterboken: dammen har frusit, kaninen halkar, kritan ritar skridskor och en spark, "Glid, glid … stopp!", ankungen som halkar och får små skridskor, en stor ring i isen. | Kanel | Vinteruppslaget med dammen | – |`

## Öppet (förslag i parentes)

1. **Sparken eller något annat att hålla i?** (Sparken: svensk, rolig, går att glida med. Alternativ: ett räcke längs dammkanten, enklare för armarna men tråkigare.)
2. **Ankungen eller en uggla?** (Ankungen: den finns från 067, den hör hemma vid dammen, och 073 har redan en fågel.)
3. **Ringen eller ett hjärta?** (Ringen: en form småbarn känner igen, och den blir av sig själv efter tre glidturer.)
4. **Ska kaninen bada till sist?** Kritan kunde rita ett hål i isen. (Nej: ett hål i isen är inget att visa små barn.)
