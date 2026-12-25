# ABC väska S – Älgen ska till stranden

Utkast 1, 2026-12-25, ur [`abc-vaska-plan.md`](../abc-vaska-plan.md), i samma form som K ([`../packa-k/manus.md`](../packa-k/manus.md)). **Ej godkänt.** Ingen bild är beställd, ingen scen är byggd och inget är inspelat.

**Meningen:** Älgen ska till stranden och packar väskan. Bara saker på S får följa med. Spaden, simringen, sandalerna och smörgåsen får följa med. Vattenkannan börjar på V och får stanna hemma. Framme är sanden för torr att bygga med, och kritan ritar ett sandslott.

Orden är **spade, simring, sandaler, smörgås** och **sandslott**, alla med ett vanligt s. Inget av dem finns i S:s recept 3-film (sälen, solen, svanen, månen som fel), och ingen annan bokstav har vattenkannan som fel. Där handlar det om att sola. Därför syns ingen sol, säl eller svan på stranden här.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Älgen | riggen `kritan::ella`, i **simglasögon** uppskjutna i pannan | glasögonen **ny Flow-bild** på älgen, klipps ut som halmhatten |
| Väskan | `assets/rekvisita/resvaska/cut/havsbla/`, havsblå (förslag `#2F7FC1`): stängd, uppifrån och den **nya öppna väskan** i tre lager (lock, låda, framvägg), där man ser ner i fodret | ja, omfärgad 25/12 med `skript/farga.py` |
| S:et | S-märket ur recept 3, smaragdgrönt (`#1E9E6A`), uppe till vänster. Det säger ljudet *sss*, aldrig namnet. Tonerna i `assets/ljud/roster/alfabet/abc-s-recept-3/` (`x-glad`, `x-ja`, `x-nej`, `x-hejda`) | ja |
| Spaden | `assets/rekvisita/spade-rod/cut/spade-rod.png`, rött blad och gult skaft. Den andra (`spade`) har smalt blad och blir en otydlig siluett | ja |
| Simringen | `assets/rekvisita/badring/cut/` (`badring`, `badring-bak`, `badring-fram`), röd och vit. Malin säger *simring* | ja |
| Fel sak | `assets/rekvisita/vattenkanna/cut/vattenkanna.png`, blå. Får `tonkant` mot den ljusblå väggen | ja |
| Sandalerna | ett par gula sandaler, tårna mot oss | **ny Flow-bild** |
| Smörgåsen | `assets/rekvisita/smorgas/cut/smorgas.png`. Tuggan klipps bort ur samma bild | ja |
| Sandslottet, kritan ritar | `assets/rekvisita/sandslott/cut/sandslott.png` | ja, konturen görs |
| Sanden | sandkorn, högen och tornet som rinner isär | i kod |
| Stranden | ljus sand, en smal blå rand hav långt bort, slät himmel | i kod |

**Väskan (25/12):** samma väska som i B efter ombygget. Det som kastas faller ner i öppningen och försvinner bakom framväggen, och framme kommer sakerna upp bakom den. Koden är `vaskan()` i `packa-b/fframes/src/video.rs`, måtten i `resvaska-oppen.json`. Byts färgen görs väskan om med ett kommando, se `rekvisita/resvaska.md`.

**Färgen (förslag):** ljusblå vägg (`#D6E8F5`) med svaga ljusa prickar, ännu ljusare golv (`#EBF4FA`). Den röda spaden, den röda simringen och de gula sandalerna syns tydligt mot den. På stranden blir väggen himmel och golvet sand (`#F3E2BF`).

**Simglasögonen gör något:** älgen drar ner dem för ögonen, *snäpp*, när vattenkannan strilar. I slutet drar älgen ner dem en gång till, nöjd.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Slingans steg (a idén, b letar, c in, d närbild på saken, e frågan, f ansiktet, g kastet, h väskan uppifrån, i glad) är desamma som i B. *Ess* och *Ve* skrivs ut så att Malin säger bokstavens namn.

| Del | Bild | Malin |
|---|---|---|
| **Öppning** `a1` | Väskan står stängd. Älgen springer in från höger i simglasögon, bromsar och vinkar | [happy] Hej, älgen! |
| `a2` | Locket fälls upp, älgen tittar ner i väskan | [happy] Älgen ska till stranden! · [curious] Väskan är tom. |
| `a3` | Ren ljusblå bild. Kritan ritar ett stort S. Det fylls i, får ögon och säger sitt ljud. Märket flyger upp i hörnet | [warm] Kritan ritar en bokstav. · [happy] Bokstaven Ess! |
| `a4` | Älgen tittar upp på S:et och nickar | [warm] Bara saker på Ess får följa med. |
| **1 Spaden** `1a`–`1b` | Ut åt höger. Det krafsar. Sand far in i en båge i den tomma bilden, en gång till, och en hög växer vid högra kanten | [curious] Vad letar älgen efter? |
| `1x` | Det blir tyst. Upp bakom högen kommer hornen, glasögonen och sist hela ansiktet, med sand på nosen. Älgen ser på högen med stora ögon och fnyser bort sanden | [surprised] Oj! Så mycket sand! |
| `1c`–`1i` | Älgen kliver fram framför högen med spaden högt i handen. Slingan. Högen är borta efter klippet till väskan uppifrån | [happy] En spade! · [curious] Börjar spade på Ess? · [happy] Ja! Spade börjar på Ess. · [warm] Spaden ligger i väskan. |
| **2 Simringen** `2a`–`2b` | Ut åt vänster. Någon blåser upp något: *pff, pff, pff* | [curious] Vad hämtar älgen nu? |
| `2c`–`2x` | Älgen vaggar in med simringen runt magen och drar i den. Den rör sig inte. Paus | [surprised] Oj! Den sitter fast. |
| `2x` | Älgen drar in magen och hoppar. *Plopp!* Ringen faller ner på golvet, studsar och far i en båge upp över hornen. Den landar på ena hornet och gungar. Älgen tittar upp och fnissar | [happy] Nu hänger den på hornet! |
| `2d`–`2i` | Älgen tar ner ringen. Slingan. Älgen är mallig efteråt | [happy] En simring! · [curious] Börjar simring på Ess? · [happy] Ja! Simring börjar också på Ess. · [warm] Simringen ligger i väskan. |
| **3 Vattenkannan** `3a`–`3b` | Ut åt höger. En kran skruvas på, vatten porlar | [curious] Vad är det som rinner? |
| `3c`–`3x` | In med vattenkannan. Den skvalpar för varje steg. En droppe landar på nosen. Älgen drar ner glasögonen, *snäpp*. Kannan tippar, och vattnet strilar ner över hornen. Älgen står alldeles stilla, droppande, och skakar sedan av sig | [surprised] Oj! Älgen duschar! |
| `3d`–`3f` | Närbild på kannan. Frågan, S:et skakar på sig. Närbild: älgen är tveksam och skakar på huvudet | [happy] En vattenkanna! · [curious] Börjar vattenkanna på Ess? · [thoughtful] Nej. Vattenkanna börjar på Ve. |
| `3g` | Älgen tittar på kannan, lite ledsen, och bär ut den åt höger. Älgen kommer tillbaka, skjuter upp glasögonen och rycker på sig | [warm] Vattenkannan får stanna hemma. |
| **4 Sandalerna** `4q`–`4r` | Uppifrån: två fack är tomma. Närbild på sandalernas siluett. Paus 3 s | [curious] Vad fattas här? |
| `4a`–`4b` | Ut åt vänster. Tom bild. *Klipp, klapp, klipp, klapp*, långt borta och sedan närmare. S:et vickar i takt | [curious] Vem är det som kommer? |
| `4c`–`4x` | Älgen kliver in med höga steg, *klipp, klapp*, stannar och tittar ner. Närbild på klövarna: den ena lyfts, *klipp*, och den andra, *klapp* | [happy] Titta på älgens fötter! |
| `4d`–`4i` | Älgen kliver ur sandalerna och håller upp dem. Närbild, påståendet (S:et svarar ja), kastet, väskan uppifrån. De landar en i taget: *klipp, klapp* | [happy] Sandaler! · [warm] Sandaler börjar på Ess. · [warm] Sandalerna ligger i väskan. |
| **5 Smörgåsen** `5q` | Uppifrån, närbild på smörgåsens siluett. Paus 3 s | [curious] Och vad fattas här? |
| `5a`–`5b` | Ut åt höger. Tyst. Sedan smaskar det | [curious] Vad är det som smaskar? |
| `5c`–`5x` | Älgen kommer in långsamt med runda, fulla kinder. S:et tittar på älgen, älgen tittar på S:et. Paus. *Gulp.* Smörgåsen åker upp i handen: ena hörnet är borta | [surprised] Oj! En tugga är borta. |
| `5d`–`5i` | Närbild, påståendet, kastet, väskan uppifrån. Där tuggan fattas syns en liten bit av siluetten. Älgen ler generat | [happy] En smörgås! · [warm] Smörgås börjar på Ess. · [warm] Smörgåsen ligger i väskan. |
| **Full väska** `f1` | Uppifrån. Varje sak poppar på sitt ord. S:et säger sitt ljud | [curious] Vad ligger i väskan? · [happy] Spade. · [happy] Simring. · [happy] Sandaler. · [happy] Smörgås. · [happy] Alla börjar på Ess! |
| `f2` | Locket fälls ner, *klick*. Tyst. En rännil sand rinner ut ur springan och blir en liten hög på golvet. Älgen tittar på högen, på väskan, och fnissar | [warm] Väskan är full. |
| `f3` | Älgen går ut åt höger, väskan rullar efter | [happy] Nu går älgen till stranden. |
| **Stranden** `g1` | Sand och himmel, havet långt bort. Älgen och väskan kommer in från vänster. Locket fälls upp, och spaden hoppar upp i älgens hand | [happy] Framme! |
| `g2` | Älgen gräver och klappar till ett torn. Det rinner isär. Ett torn till: det rinner också isär. Älgen ser på den tomma sanden, lite ledsen | [curious] Varför går tornet sönder? · [warm] Sanden är för torr. · [warm] Vattenkannan är ju hemma. |
| `g3`–`g4` | Kritan ritar slottet: högen, de tre tornen, flaggan sist (frågan på tornen). Slottet fylls i, S:et svarar ja. Älgen hoppar högt | [warm] Kritan ritar något på Ess. · [thoughtful] Hmm. · [curious] Vad blir det? · [happy] Ett sandslott! · [warm] Sandslott börjar på Ess. · [happy] Tack, kritan! |
| `g5`–`g6` | Älgen sätter ner spaden i sanden, *tjoff*. Simringen far ur väskan i en båge och lägger sig platt framför slottet. Sandalerna ställer sig bredvid, *klipp, klapp*. Smörgåsen landar i handen | [happy] Spade. · [happy] Simring. · [happy] Sandaler. · [happy] Och en smörgås! |
| `g7`–`g8` | Älgen sitter i simringen med klövarna utanför kanten. Närbild: resten av smörgåsen åker in, kinderna blir runda igen, *gulp*. Älgen visar en tom hand och drar ner glasögonen, nöjd | [happy] Nu är smörgåsen slut! |
| **S:et i helbild** `h1` | Ren ljusblå bild, S:et stort i mitten. De fem sakerna poppar fram runt det med ordet under (smörgåsen hel) | [warm] Bokstaven Ess. · [happy] Spade. · [happy] Simring. · [happy] Sandaler. · [happy] Smörgås. · [happy] Sandslott. · [happy] Alla börjar på Ess! |
| **Hej då** `h2` | Älgen sitter i simringen bredvid slottet och vinkar, S:et säger `x-hejda` | [warm] Hej då, älgen! · [happy] Hej då, Ess! |

69 repliker, varav 8 är samma ord igen: 61 att spela in, 1 788 tecken (räknat som i K, med taggar). Uppskattad längd: 4:30–4:40, lite längre än B (4:21), före prenumerera-kortet och outrot.

**I en mix** klipps filmen efter *"Nu är smörgåsen slut!"* (slutet av `g8`).

## Skämten hänger ihop

- **Sanden** far in när älgen hittar spaden, rinner ur väskan och rinner isär på stranden.
- **Glasögonen** behövs hemma, inte i havet: det är älgens egen dusch.
- **Tuggan** syns som ett hål i facket, och i slutet är hela smörgåsen borta.
- **Klipp, klapp** hörs när sandalerna kommer in, när de landar i väskan och när de ställer sig på stranden.
- **Vattenkannan** stannar hemma, och därför håller inte tornet.

Inget av skämten finns i B, K, P eller T. Närmast ligger B:s bulle, men där blir det *nästan* en tugga. Här är tuggan redan tagen utanför bild.

## Att lösa i bygget

- **Simringen runt magen:** `badring-bak` bakom kroppen och `badring-fram` framför. Den ska falla ner förbi klövarna medan älgen är i luften, och älgen landar bredvid. Den åker aldrig upp genom hornen.
- **Ringen på hornet:** den hänger på ett horn och får inte täcka ögonen.
- **Glasögonen** är ett eget lager som glider mellan pannan och ögonen. Linsen görs genomskinlig i kod, så att ögonen syns. Prova i en stillbild först.
- **Sandalerna på klövarna:** sulan bakom klöven och remmen framför, alltså två lager ur samma bild.
- **Runda kinder** finns inte i riggen än. Två mjuka bullar i kod räcker.
- **Vattnet** strilar från en kanna som hålls högt vid sidan, eftersom armarna är i en bit.
- **Havet** ska ligga långt bort och litet, annars undrar man varför älgen inte hämtar vatten där.
- **Tornet** som rinner isär är sand i kod: två försök, högst 4 s var.

## Nya bilder

Två nya bilder. Inget är beställt. Samma inställningar som K (Google Flow, Nano Banana, 0 krediter, två tagningar). Bild 1 har `assets/karaktarer/algen-ella/klader/algen-utan-ansikte.png` som enda referens. Bild 2 har `assets/rekvisita/kudde/kudde-v2.jpeg` och `assets/rekvisita/bank/original/bank-2-2k.jpeg` som stilreferenser.

### 1. Simglasögonen på älgen

```prompt
Edit Image 1. Keep the little moose exactly as it is: the same shape, size, position, colours, soft wax-crayon texture and white sticker border, and still NO face (no eyes, no mouth, no nostrils). The ONLY change: add a pair of simple children's swimming goggles pushed up on the forehead just below the two antlers: two big round lenses in very pale, plain sky blue (#DDF1FA), each with a thick chunky warm orange rim (#F08A3C), joined by a short orange bridge, and one plain wide sea-blue strap (#2F7FC1) going straight around the head. The lenses are plain and empty: no reflections, no eyes behind them. The goggles are drawn in the same soft wax-crayon picture-book style as the moose: simple round shapes, very few details, gentle soft depth, no dark outline. Plain pure solid white background, no shadow, no water, no text.
```

### 2. Sandalerna

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE pair of children's summer sandals for a toddler picture book, seen from the front and slightly from above, standing side by side with a clear gap between them and the open toes pointing toward the viewer: short, wide, chunky soles in warm sunny yellow (#F7C52E), one broad coral red strap (#E8604C) across the front of each sandal and one thinner coral red strap behind the heel. The sandals are empty. Very simple shapes for 2-year-olds, few details. No feet, no buckles, no logo, no pattern, no face, no text, no sand. Centered with space around, pure solid white background, no shadow.
```

## Kvar att välja

1. **Simring eller badring?** Bilden heter badring i 028. Rekommendation: *simring*, annars börjar ordet på B.
2. **Duschen med vattenkannan.** Rekommendation: behåll den, det är glasögonens stora stund.
3. **Smörgåsen äts upp.** B slutar också med en tugga. Rekommendation: behåll, för här är det slutet på tuggskämtet.
