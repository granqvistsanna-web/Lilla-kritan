# Avsnitt 082 – Traktorn kör (musikvideo i papperslandet)

Andra musikvideon i **Kritans bok**, efter receptet [`format/kritans-musik.md`](../../format/kritans-musik.md) (utkast, prövas på [081 Lilla morot](../081-lilla-morot-i-boken/manus.md)). Sannas idé 2026-12-13: *"mata hästen med morot"*, *"köra traktor"*. Sången är hennes egen (`sang.m4a`, tagning 2, 2:06, oförändrad). Filmen blir ca 2:10, före prenumerera-kort och outro.

**Utan bok (Sanna 2026-12-13: *"kritans bok style but no book"*):** samma papperskort och djup som i Kritans bok (neutralt ljus och en skugga per sak), men ingen bok. Landet fyller hela bilden, ingen öppning eller stängning.

## Status

| Grind | Status |
|---|---|
| 0 · Plan | ✅ kaninen kör, släp 4 (Sanna 2026-12-13, *"Ja, kör"*) |
| 1 · Körprov och stillbilder | körprovet (refräng 1): `film/korprov.mp4`. Röken gjordes om efter Sannas *"smoke from tractor overlaps weird"* (2026-12-13). 25 stillbilder för hela sången: [`stillbilder-1.jpg`](storyboard/stillbilder-1.jpg), [`stillbilder-2.jpg`](storyboard/stillbilder-2.jpg), ✅ Sanna 2026-12-13 (*"Ja, rendera"*). Hela sången byggs i `scener/landet/` |
| 2 · Förhandsvisning och `--kontroll` | kontrollen klar 2026-12-13 (inga krockar), förhandsvisningen av hela sången: `film/forhandsvisning-082.mp4`, upplagd på feedbacksidan (`#082`), **väntar på Sanna**. Rättat i scenen efteråt: moroten kastas från tassen i stället för framför ansiktet, och klippet efter *mums* ligger 0,5 s tidigare så att hästens öron inte skärs av. **Feedbackrunda 1 (Sanna 2026-12-13) inlagd:** moroten sitter i tassen och räcks fram, hästen äter ur släpet stående bakom det, ny dans, hästen springer i förväg före *Sakta ner*, nytt slut. **Feedbackrunda 2 (Sanna 2026-12-13) inlagd:** introt börjar i himlen och följer Fia fjäril ner, kaninen och hästen tar sig till släpet i bild i stället för ett klipp, ätandet är omgjort, kritringar in i och ut ur dansen, hästen travar med knän, kaninen hurrar, mjukare slutring. Ny förhandsvisning, **väntar på Sanna** |
| Ljus och skuggor | inlagt 2026-12-13 efter Sannas *"looks a bit too yellow"* och *"shadows are a bit double"*: neutralt dagsljus (`DAGSLJUS`), bara kontaktskuggan under varje sak. **Väntar på Sanna.** Miniatyrerna omgjorda i samma ljus 2026-12-13 |
| Titel i himlen | ✅ inlagd 2026-12-13, **Traktorn kör** bokstav för bokstav med 081:s `titeln()` (Sanna 2026-12-13: *"Ja, i alla"*, gäller alla Kritans musik). En färg (röd) och mitt i bild, inlagt i scenen 2026-12-13 (*"one color song title"*, *"always center text"*), inte i förhandsvisningen än |
| Feedbackrunda 3 | Sanna 2026-12-14: *"polish intro we need some music"*, *"some sound effect and music fade in"* → introt har musik ur sångens eget mellanspel (`intro-musik.m4a`, de fyra takterna före refräng 3, tonar in och går på slaget över i sången, som är orörd), fåglar, vingfladder, popp på bokstäverna och ett svisch när kameran åker ner. Titeln kommer på slagen. *"soften shadows"* → ljusare och större kontaktskuggor, träd och staket tar inte emot traktorns skugga. *"polish horse legs"* och två galoppförlagor → benen ritas i kod med böjda knän, kontur och hovar som står still på vägen, och hästen galopperar (`benen()` och `travet()` i `landet.js`). **Väntar på Sanna** |
| Miniatyr | ✅ Sanna 2026-12-13: `thumbnail/miniatyr-strimma.png` (hjälten: `thumbnail/hjalte.mjs`; byt `tid` när slutfilmens längd är klar). Engelsk: `thumbnail/miniatyr-strimma-en.png` ("Tractor Song"), ✅ Sanna 2026-12-13. Not som klistermärke tillagd på båda 2026-12-14 (*"A, note sticker"*) |
| YouTube-text | ✅ Sanna 2026-12-13: [`youtube.md`](youtube.md) (kapitlen stäms av mot slutfilmen) |
| ✅ Godkänd | Sanna 2026-12-15 (*"swedish is approved"*) |
| Engelska (Tractor Song) | Sannas engelska tagning `en/sang.m4a` (1:33). Bilden räknas om med `storyboard/takt-en.mjs`, `--en`, se [`en/sang.md`](en/sang.md). Förhandsvisning 2026-12-15, **väntar på Sanna** |
| 3 · Slutrendering | ✅ 2026-12-16 i molnet, `film/avsnitt-082.mp4` (satt-ihop-musik.sh), privat på YouTube |

## Kort

| | |
|---|---|
| **Figur** | kaninen ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md)), **förslag**. Moroten är skördad i 081, nu körs morötterna till hästen. Leoparden kör redan grön traktor i 014 |
| **Statist** | hästen ([`hast-fyra`](../../rekvisita/hast-fyra.md), från 076). Hönan får stå vid vägen |
| **Platser** | gården med röda ladugården → hästens hage med stallet → gården |
| **Saker** | gröna traktorn ([`traktor-gron-v2`](../../rekvisita/traktor-gron-v2.md)), morötterna, stallet, ladugården (alla finns), **släpet (nytt)** |
| **I kod** | vägen, backarna, vattenpölen, plasket, vita avgaspuffar |
| **Takt** | ca 96 slag per minut. Den glider lite, så bilden följer de uppmätta slagen i `storyboard/takt.mjs` |

## Det nya: landet rullar

Traktorn står nästan still i bild och **landet rullar åt vänster** (`scener/landet/landet.js`). Vägen, ängen och sakerna vid vägen går lika fort som hjulen, kullarna långsammare ju längre bort de ligger, himlen nästan still. Marken och kullarna är remsor där bilden speglas i varje skarv, så de kan rulla hur länge som helst.

- Hjulen rullar lika långt som vägen flyttas, annars ser det ut som att de slirar.
- Traktorn gungar mjukt på slaget. Släpet följer efter en aning senare, och morötterna skumpar lite.
- I backarna lutar traktorn och släpet var för sig efter vägen.

## Refrängens koreografi

Samma varje gång, så att barnet kan härma:

| Rad | Rörelse |
|---|---|
| *Kör, kör, traktorn kör* | kaninen lutar sig: vänster på första *kör*, höger på andra. Ingen ratt (Sanna 2026-12-13, *"remove ratt"*) |
| *Brum, brum, hör hur den gör* | två avgaspuffar, en på varje *brum*, närmare bild så att hjulet och röken syns |

**Det som förändras:** refräng 1 kör kaninen ensam förbi gården. Refräng 2 syns stallet längre och längre fram. Refräng 3 travar hästen bredvid, och släpet är tomt.

## Bild för bild (sångens tid)

Radernas tider är ungefärliga. Varje handling följer ordets uppmätta tid (`ORD` i `storyboard/takt.mjs`).

| Tid | Sången | Bilden |
|---|---|---|
| före (6 s) | (mellanspelet tonar in) | Himlen med moln. Titeln **Traktorn kör** kommer bokstav för bokstav medan Fia fjäril flyger in ovanför den, kameran följer henne ner till gården, kaninen följer henne med blicken och hon flyger vidare |
| 0:02 | Lasta på, lasta på | En morot i släpet på varje *lasta på* |
| 0:06 | Morötter, stora och små | Närbild på släpet: en stor morot på *stora*, en liten på *små* |
| 0:12 | Hoppa upp, sätt dig här | Kaninen tar sats, hoppar upp och landar i sätet |
| 0:16 | Nu ska vi se vart det bär! | Kaninen tittar framåt, traktorn puffar igång och rullar |
| 0:21 | **Refräng 1** | Koreografin. Ladugården, träden och hönan åker förbi |
| 0:34 | Upp och ner, upp och ner | Två backar: upp på *upp*, ner på *ner* |
| 0:39 | Titta vad vi ser! | Kaninen får stora ögon, vattenpölen kommer in från höger |
| 0:42 | En liten pöl, ett litet plask | Närbild på hjulen, vattnet stänker på *plask* |
| 0:48 | Traktorn åker ganska raskt! | Helbild, landskapet rullar lite fortare |
| 0:53 | **Refräng 2** | Koreografin. Stallet syns långt bort och kommer närmare, traktorn saktar in på sista raden |
| 1:04 | Hej lilla häst, hej på dig! | Hästen tittar fram bakom stallet, **närbild** på kaninen som vinkar från sätet (Sanna 2026-12-13), hästen igen |
| 1:06 | Här får du en morot av mig | Kaninen har hoppat ner och räcker fram en stor morot |
| 1:09 | Mums, mums, vad det är gott | Närbild, en tugga på varje *mums* |
| 1:11 | Tänk så mycket du har fått! | Hästen ser alla morötterna i släpet och får stora ögon |
| ca 1:14 | (instrumentalt, ca 20 s) | Kaninen skuttar och hästen travar bakom traktorn bort till släpet, kameran följer med. Hästen äter från höger till vänster i fyra tag på slaget (två små, den stora, två, den sista): lyfter moroten på sned, tre tuggor med smulor, blasten sist. Kaninen hejar. Kritring in i dansen, där de dansar i takt: fyra slag med armarna i tur och ordning, fyra med båda uppe och små skutt |
| 1:33 | **Refräng 3** | Kritring ut ur dansen. Koreografin. Hästen travar före, och springer i förväg ur bild på slutet |
| 1:44 | Sakta ner, ett litet stopp | Ingen häst i bild (Sanna 2026-12-13). Landskapet saktar in och stannar vid ladugården på *stopp* |
| 1:48 | Nu är vi hemma, hoppa opp! | Kaninen hurrar med båda armarna i sätet, hoppar ur traktorn på *opp* och gör två glada skutt. Hästen kommer travande, de dansar, kameran glider närmare och kaninen vinkar. Kritirisen sluter sig runt båda och sist runt kaninen när sången tonat ut (mjuk, nästan rund ring) |

Hästen travar före traktorn, på vägens bortre kant, så att den syns hela tiden och aldrig går genom traktorn eller släpet.

## Ljud

Bara sången, plus några svaga effekter som finns: `plask`, `gnagg-gullig`, `hast-ater`, `knaper-morot`, `hopp-mjuk`, `jippi-4`. Inget motorljud, eftersom kören sjunger *brum*.

## Släpet (ny sak, förslag)

Ett lågt rött släp med öppet flak och två hjul, sett från sidan. Det ska vara högt nog att gömma morötternas nedre halva. Gjort i Flow 2026-12-13 (Nano Banana 3, 0 krediter, traktorns bild som stilreferens). Fyra tagningar i `assets/rekvisita/slap-rott/original/`, sida vid sida i `jamforelse.jpg`. **Vald: tagning 4** (Sanna 2026-12-13). Urklipp i `cut/`, hjulens mitt och radie i `slap-rott-rigg.json`. Den sitter med kaninen och traktorn i [`storyboard/skiss-ekipaget.jpg`](storyboard/skiss-ekipaget.jpg), bara en skiss av storlekarna.

```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain and soft crayon strokes, soft toddler picture-book look, no dark outline, thick clean even white sticker border). Draw ONE small simple toy farm trailer seen exactly from the side, made to be pulled by the tractor in image 1. A low, wide, empty open cargo box in warm red (#E5402F) with rounded corners and a thick straight top rim, two equal round dark grey wheels with light grey hubs under it, and one short straight dark grey tow bar sticking out to the RIGHT at the height of the wheel hubs. No load, no driver, no face, no text, no ground, no shadow. The whole trailer is visible and centred with wide space around it on a plain white background. 16:9.
```

## Ordning

1. Sanna godkänner planen, föraren och släpet.
2. Körningen provas i en kort snabb bit: 10 s av refräng 1.
3. Stillbilder, en per rad → Sanna.
4. Förhandsvisning med sång och `--kontroll`, sedan slutrendering i molnet, prenumerera-kort, outro, miniatyr och YouTube-text.
