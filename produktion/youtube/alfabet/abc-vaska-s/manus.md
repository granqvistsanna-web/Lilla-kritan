# ABC väska S – Älgen ska till stranden

Manus 2, 2026-12-26, i samma form som K ([`../packa-k/manus.md`](../packa-k/manus.md)). **Sanna har inte läst det.** Hon sa 2026-12-26 *"plan all abc väskan videos and start building in subsessions. dont ask me for approvasl just go"*, så manuset är granskat av sessionen själv och visas samlat med förhandsvisningen. Ingen scen är byggd och inget är inspelat.

**Charmpasset 26/12** (receptets avsnitt *Humor och charm*; det ersätter, en replik mer än förut):

1. **Öppningen:** älgen simmar in genom luften och glasögonen snäpper ner. *"Vart ska älgen?"* och 2 s paus före svaret. *"Väskan är tom."* är struken.
2. **Det tokiga:** älgen har sandalerna **på händerna** och är mycket nöjd. Paus, så att barnet hinner protestera. På stranden hamnar de rätt, på fötterna.
3. **S:et är med:** vattnet stänker på märket, som blinkar och ruskar på sig. Före varje svar vickar S:et till, i en kort förväntan.
4. **Malin pratar med älgen:** *"Vart ska älgen?"*, *"Sandaler på händerna?"* och *"Har älgen ätit något?"*, och älgen svarar varje gång. Fyra *"Oj!"* blev ett.
5. **Sakerna landar som sig själva:** spaden på bladet, ringen på högkant, sandalerna en i taget, smörgåsen med tuggan uppåt. Sedan **samma lilla glada dans** varje gång.
6. **En blick in i kameran** precis före *gulp*. **Väskan** rullar in i älgen bakifrån när de är framme, *bonk*.

**Ändrat från utkastet 25/12** (läst mot receptet, minnena och de andra bokstäverna i planen):

1. **Simringens skämt är nytt.** *"Den sitter fast"* med ett *plopp* finns redan i M (moroten) och V (korgen), och saker på hornen finns i T (tröjan) och V (vantarna). Nu gungar ringen runt magen som en **rockring** och ramlar ner, *flopp*. Ingen ring far längre upp över hornen, så inget riskerar att gå genom dem.
2. **Smörgåsen är biten resten av filmen.** I utkastet var den hel igen vid S:et i helbild. Nu är första tuggan borta från slinga 5, på stranden blir det en till, och så ser den ut i helbild och i hej då. Älgen äter därför inte upp den: *"Nu är smörgåsen slut!"* blev *"En tugga till!"*.
3. **Två frågor bytta.** *"Vem är det som kommer?"* blev *"Vad är det som klapprar?"* (barnet får lyssna efter ett svar som finns), och *"Vad är det som smaskar?"* blev *"Vem är det som smaskar?"*.
4. **Bokstavskortet** är pappersarket som dras ner och upp, som i receptet, inte ett rakt klipp till en tom bild.
5. **Vägen ut från sandhögen:** älgen går ut åt sidan bakom högen, aldrig genom den.
6. **Lugnare hopp** på stranden, och tomma bilder står högst 3 s.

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
| Sandalerna | ett par gula sandaler, tårna mot oss | **ny Flow-bild 26/12**, se *Nya bilder* |
| Smörgåsen | `assets/rekvisita/smorgas/cut/smorgas.png`. Tuggorna klipps bort ur samma bild: en tugga och två tuggor | ja |
| Sandslottet, kritan ritar | `assets/rekvisita/sandslott/cut/sandslott.png` | ja, konturen görs |
| Sanden | sandkorn, högen och tornet som rinner isär | i kod |
| Stranden | ljus sand, en smal blå rand hav långt bort, slät himmel | i kod |

**Väskan (25/12):** samma väska som i B efter ombygget. Det som kastas faller ner i öppningen och försvinner bakom framväggen, och framme kommer sakerna upp bakom den. Koden är `vaskan()` i `packa-b/fframes/src/video.rs`, måtten i `resvaska-oppen.json`. Byts färgen görs väskan om med ett kommando, se `rekvisita/resvaska.md`.

**Färgen (förslag):** ljusblå vägg (`#D6E8F5`) med svaga ljusa prickar, ännu ljusare golv (`#EBF4FA`). Den röda spaden, den röda simringen och de gula sandalerna syns tydligt mot den. På stranden blir väggen himmel och golvet sand (`#F3E2BF`).

**Simglasögonen gör något:** älgen drar ner dem för ögonen, *snäpp*, när vattenkannan strilar. I slutet drar älgen ner dem en gång till, nöjd.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Slingans steg (a idén, b letar, c in, d närbild på saken, e frågan, f ansiktet, g kastet, h väskan uppifrån, i glad) är desamma som i B. Före varje svar (steg e) vickar S:et till i en kort förväntan, och efter varje landning (steg i) gör älgen samma lilla glada dans. *Ess* och *Ve* skrivs ut så att Malin säger bokstavens namn.

| Del | Bild | Malin |
|---|---|---|
| **Öppning** `a1` | Väskan står stängd. Älgen kommer in från höger och simmar genom luften med lugna armtag, i simglasögon. Älgen bromsar, och glasögonen snäpper ner för ögonen, *snäpp*. Älgen skjuter upp dem och hälsar tillbaka på Malins hej: ett litet skutt, en stor vink och ett eget hej-ljud (29/12). Efter frågan två simtag till och ett fniss, som svar. Paus 2 s | [happy] Hej, älgen! · [curious] Vart ska älgen? |
| `a2` | Älgen blir jätteglad. Locket fälls upp, älgen tittar ner i den tomma väskan | [happy] Älgen ska till stranden! |
| `a3` | Ett ljusblått pappersark dras ner över rummet. Kritan ritar ett stort S. Det fylls i, brickan poppar fram, S:et får ögon och säger sitt ljud. Märket flyger upp i hörnet medan arket dras upp | [warm] Kritan ritar en bokstav. · [happy] Bokstaven Ess! |
| `a4` | Älgen tittar upp på S:et och nickar | [warm] Bara saker på Ess får följa med. |
| **1 Spaden** `1a`–`1b` | Ut åt höger. Det krafsar. Sand far in i en båge i den tomma bilden, en gång till, och en hög växer vid högra kanten | [curious] Vad letar älgen efter? |
| `1x` | Det blir tyst. Upp bakom högen kommer hornen, glasögonen och sist hela ansiktet, med sand på nosen. Älgen ser på högen med stora ögon och fnyser bort sanden | [surprised] Nämen! Så mycket sand! |
| `1c`–`1i` | Älgen går ut åt sidan bakom högen och ställer sig till vänster om den, med spaden högt i handen. Slingan. Spaden landar på bladet med skaftet upp, står så ett ögonblick och välter sakta ner på sin siluett. Högen är borta efter klippet till väskan uppifrån. Den glada dansen | [happy] En spade! · [curious] Börjar spade på Ess? · [happy] Ja! Spade börjar på Ess. · [warm] Spaden ligger i väskan. |
| **2 Simringen** `2a`–`2b` | Ut åt vänster. Någon blåser upp något: *pff, pff, pff* | [curious] Vad hämtar älgen nu? |
| `2c`–`2x` | Älgen går in med simringen runt magen och stannar. Älgen vaggar med höfterna, och ringen gungar runt, runt magen som en rockring, lugnt, tre varv. Älgen är mycket nöjd | [happy] Titta! Den gungar runt magen. |
| `2x` | Ringen hasar ner, *flopp*, och ligger på golvet runt klövarna. Älgen tittar ner på den, tittar upp på S:et och fnissar | [surprised] Hoppsan! Där ramlade den. |
| `2d`–`2i` | Älgen kliver ur ringen och tar upp den. Slingan. Ringen trillar på högkant över väskans kant, vinglar och lägger sig på sin siluett. Den glada dansen | [happy] En simring! · [curious] Börjar simring på Ess? · [happy] Ja! Simring börjar också på Ess. · [warm] Simringen ligger i väskan. |
| **3 Vattenkannan** `3a`–`3b` | Ut åt höger. En kran skruvas på, vatten porlar | [curious] Vad är det som rinner? |
| `3c`–`3x` | In med vattenkannan. Den skvalpar för varje steg. En droppe landar på nosen. Älgen drar ner glasögonen, *snäpp*. Kannan hoppar ur handen upp på hornet, tippar och strilar ner över huvudet. Sedan hoppar den ner i handen igen. Älgen står alldeles stilla, droppande, och skakar sedan av sig. Ett par droppar far upp på S:et, som blinkar och ruskar på sig | [surprised] Oj! Älgen duschar! |
| `3d`–`3f` | Närbild på kannan. Frågan, S:et skakar på sig. Närbild: älgen är tveksam och skakar på huvudet | [happy] En vattenkanna! · [curious] Börjar vattenkanna på Ess? · [thoughtful] Nej. Vattenkanna börjar på Ve. |
| `3g` | Älgen tittar på kannan, lite ledsen, och bär ut den åt höger. Älgen kommer tillbaka, skjuter upp glasögonen och rycker på sig | [warm] Vattenkannan får stanna hemma. |
| **4 Sandalerna** `4q`–`4r` | Uppifrån: två fack är tomma. Närbild på sandalernas siluett. Paus 3 s | [curious] Vad fattas här? |
| `4a`–`4b` | Ut åt vänster. Tom bild. *Klipp, klapp, klipp, klapp*, långt borta och sedan närmare. S:et vickar i takt | [curious] Vad är det som klapprar? |
| `4c`–`4x` | Älgen kommer in med sandalerna **på händerna** och klappar dem mot varandra, *klipp, klapp*, mycket nöjd. Paus 2–3 s. Älgen nickar stolt åt Malins fråga. Sedan tittar älgen på händerna, på fötterna och på händerna igen, och fnissar | [surprised] Sandaler på händerna? · [warm] De ska ju sitta på fötterna! |
| `4d`–`4i` | Älgen håller upp paret i ena handen. Närbild, påståendet (S:et svarar ja), kastet, väskan uppifrån. De landar en i taget: *klipp, klapp*. Den glada dansen | [warm] Sandaler börjar på Ess. · [warm] Sandalerna ligger i väskan. |
| **5 Smörgåsen** `5q` | Uppifrån, närbild på smörgåsens siluett. Paus 3 s | [curious] Och vad fattas här? |
| `5a`–`5b` | Ut åt höger. Tyst. Sedan smaskar det | [curious] Vem är det som smaskar? |
| `5c`–`5x` | Älgen kommer in långsamt med runda, fulla kinder och ena handen bakom ryggen. S:et tittar på älgen. Älgen skakar på huvudet åt Malins fråga. Så en blick rakt in i kameran, och *gulp*. Smörgåsen åker upp i handen: ena hörnet är borta | [curious] Har älgen ätit något? · [laughs] En tugga är borta! |
| `5d`–`5i` | Närbild, påståendet, kastet, väskan uppifrån. Smörgåsen landar med tuggan uppåt, och där den fattas syns en liten bit av siluetten. Den glada dansen, lite generat | [happy] En smörgås! · [warm] Smörgås börjar på Ess. · [warm] Smörgåsen ligger i väskan. |
| **Full väska** `f1` | Uppifrån. Varje sak poppar på sitt ord. S:et säger sitt ljud | [curious] Vad ligger i väskan? · [happy] Spade. · [happy] Simring. · [happy] Sandaler. · [happy] Smörgås. · [happy] Alla börjar på Ess! |
| `f2` | Locket fälls ner, *klick*. Tyst. En rännil sand rinner ut ur springan och blir en liten hög på golvet. Älgen tittar på högen, på väskan, och fnissar | [warm] Väskan är full. |
| `f3` | Älgen går ut åt höger, väskan rullar efter | [happy] Nu går älgen till stranden. |
| **Stranden** `g1` | Sand och himmel, havet långt bort. Älgen kommer in från vänster och stannar. Väskan rullar efter och in i älgen bakifrån, *bonk*, och älgen tar ett litet skutt. Locket fälls upp, och spaden hoppar upp i älgens hand | [happy] Framme! |
| `g2` | Älgen gräver och klappar till ett torn. Det rinner isär. Ett torn till: det rinner också isär. Älgen ser på den tomma sanden, lite ledsen | [curious] Varför går tornet sönder? · [warm] Sanden är för torr. · [warm] Vattenkannan är ju hemma. |
| `g3`–`g4` | Kritan ritar slottet: högen, de tre tornen, flaggan sist (frågan på tornen). Slottet fylls i, S:et svarar ja. Älgen gör ett glatt hopp | [warm] Kritan ritar något på Ess. · [thoughtful] Hmm. · [curious] Vad blir det? · [happy] Ett sandslott! · [warm] Sandslott börjar på Ess. · [happy] Tack, kritan! |
| `g5`–`g6` | Älgen sätter ner spaden i sanden, *tjoff*. Simringen far ur väskan i en båge och lägger sig platt framför slottet. Sandalerna landar en i taget framför älgen, som kliver i dem, *klipp, klapp*: nu sitter de på fötterna. Smörgåsen landar i handen | [happy] Spade. · [happy] Simring. · [happy] Sandaler. · [happy] Och en smörgås! |
| `g7`–`g8` | Älgen sitter i simringen med fötterna i sandalerna utanför kanten. Närbild: en tugga till, kinderna blir runda igen, *gulp*. Älgen drar ner glasögonen, *snäpp*, och är nöjd | [happy] En tugga till! |
| **S:et i helbild** `h1` | Arket dras ner över stranden och S:et flyger från hörnet till mitten. De fem sakerna poppar fram runt det med ordet under (smörgåsen med två tuggor borta) | [warm] Bokstaven Ess. · [happy] Spade. · [happy] Simring. · [happy] Sandaler. · [happy] Smörgås. · [happy] Sandslott. · [happy] Alla börjar på Ess! |
| **Hej då** `h2` | Arket dras upp. Älgen sitter i simringen bredvid slottet med smörgåsen i ena handen och vinkar med den andra, S:et säger `x-hejda` | [warm] Hej då, älgen! · [happy] Hej då, Ess! |

70 repliker, varav 8 är samma ord igen: 62 att spela in, 1 833 tecken (räknat som i B, med taggar och en tom rad mellan replikerna). Uppskattad längd: 4:30–4:40, lite längre än B (4:21), före prenumerera-kortet och outrot.

**I en mix** klipps filmen efter *"En tugga till!"* (slutet av `g8`).

## Skämten hänger ihop

- **Sanden** far in när älgen hittar spaden, rinner ur väskan och rinner isär på stranden.
- **Glasögonen** snäpper ner när älgen simmar i luften, behövs i älgens egen dusch och dras ner i slutet.
- **Tuggan** syns som ett hål i facket, och på stranden blir det en till.
- **Klipp, klapp** hörs när sandalerna är på händerna, när de landar i väskan och när de till sist sitter på fötterna.
- **Vattenkannan** stannar hemma, och därför håller inte tornet.

Inget av skämten finns i B, K, P eller T. Närmast ligger B:s bulle, men där blir det *nästan* en tugga. Här är tuggan redan tagen utanför bild. M, R, L, V, G, D och F är jämförda mot förslagen i planen.

## Att lösa i bygget

- **Simringen runt magen:** `badring-bak` bakom kroppen och `badring-fram` framför, på samma plats och skala. Rockringen är en liten cirkel i ringens läge (ca 14 px i sidled, 6 px i höjdled) och en lutning i samma takt, medan höfterna vaggar åt andra hållet. Kroppen måste synas i hålet hela varvet.
- **Ringen faller** rakt ner längs kroppen och benen till golvet med samma två lager. Älgen kliver ur med ett litet hopp bakåt, över kanten: framdelen byter lager först när klövarna är över den.
- **Glasögonen** är ett eget lager som glider mellan pannan och ögonen. Linsen görs genomskinlig i kod, så att ögonen syns. Prova i en stillbild först.
- **Sandalerna på händerna och fötterna:** sulan bakom klöven och den breda remmen framför (`sandal-v-fram`, `sandal-h-fram`). På händerna följer de armen, i en bit. De klappar mot varandra framför magen, under munnen.
- **Simtagen** görs med hela armarna, en i taget, lugnt. Inga böjda armar.
- **Runda kinder** finns inte i riggen än. Två mjuka bullar i kod räcker.
- **Vattnet** strilar från kannan när den sitter på hornet. Armen är i en bit och når inte upp över huvudet, och en tippad kanna i handen hamnade mitt i ansiktet (26/12).
- **Havet** ska ligga långt bort och litet, annars undrar man varför älgen inte hämtar vatten där.
- **Tornet** som rinner isär är sand i kod: två försök, högst 4 s var.

## Nya bilder

Två nya bilder, **gjorda 2026-12-26** (0 krediter). Valen och läget står under *Läge* sist. Samma inställningar som K (Google Flow, Nano Banana, 0 krediter, två tagningar). Bild 1 har `assets/karaktarer/algen-ella/klader/algen-utan-ansikte.png` som enda referens. Bild 2 har `assets/rekvisita/kudde/kudde-v2.jpeg` och `assets/rekvisita/bank/original/bank-2-2k.jpeg` som stilreferenser.

### 1. Simglasögonen på älgen

```prompt
Edit Image 1. Keep the little moose exactly as it is: the same shape, size, position, colours, soft wax-crayon texture and white sticker border, and still NO face (no eyes, no mouth, no nostrils). The ONLY change: add a pair of simple children's swimming goggles pushed up on the forehead just below the two antlers: two big round lenses in very pale, plain sky blue (#DDF1FA), each with a thick chunky warm orange rim (#F08A3C), joined by a short orange bridge, and one plain wide sea-blue strap (#2F7FC1) going straight around the head. The lenses are plain and empty: no reflections, no eyes behind them. The goggles are drawn in the same soft wax-crayon picture-book style as the moose: simple round shapes, very few details, gentle soft depth, no dark outline. Plain pure solid white background, no shadow, no water, no text.
```

### 2. Sandalerna

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE pair of children's summer sandals for a toddler picture book, seen from the front and slightly from above, standing side by side with a clear gap between them and the open toes pointing toward the viewer: short, wide, chunky soles in warm sunny yellow (#F7C52E), one broad coral red strap (#E8604C) across the front of each sandal and one thinner coral red strap behind the heel. The sandals are empty. Very simple shapes for 2-year-olds, few details. No feet, no buckles, no logo, no pattern, no face, no text, no sand. Centered with space around, pure solid white background, no shadow.
```

## Valt av sessionen (Sanna kan ändra)

1. **Simring, inte badring.** Bilden heter badring i 028, men *badring* börjar på B.
2. **Duschen med vattenkannan är kvar.** Det är glasögonens stora stund.
3. **Smörgåsen får en tugga till på stranden** och äts inte upp, så att den kan vara biten i resten av filmen.

## Inspelningen

Sex hela tagningar, en tom rad mellan replikerna. Replikerna med filnamn och v4-tagg ligger i [`rost.txt`](rost.txt). Samma röst och inställningar som B ([`../packa-b/inspelning.md`](../packa-b/inspelning.md)). Sakernas namn och *"Alla börjar på Ess!"* spelas in en gång och används igen. **Inget är inspelat och tecknen är inte godkända.** S:ets ljud finns redan.

| Tagning | Rader | Repliker | Tecken |
|---|---|---|---|
| 1 · Öppningen och spaden | 01 till 12 | 12 | 365 |
| 2 · Simringen | 13 till 19 | 7 | 240 |
| 3 · Vattenkannan | 20 till 25 | 6 | 211 |
| 4 · Sandalerna och smörgåsen | 26 till 38 | 13 | 416 |
| 5 · Full väska och orden | 39 till 46 | 8 | 191 |
| 6 · Stranden och hej då | 47 till 62 | 16 | 410 |
| **Summa** | | **62** | **1833** |

## Läge

Vad som är klart och nästa steg står i [`LAGE.md`](LAGE.md).

**Valda tagningar (26/12, Claudes val):** simglasögonen båda, tagning 1 uppe i pannan och tagning 2 för ögonen (`assets/karaktarer/algen-ella/klader/simglasogon/original/`). Sandalerna tagning 2, med en bred rem som kan ligga framför klöven (`assets/rekvisita/sandaler-gula/original/`).
