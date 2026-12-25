# ABC väska P – Älgen ska leka i snön

Utkast 1, 2026-12-25, ur [`abc-vaska-plan.md`](../abc-vaska-plan.md), i samma form som K ([`../packa-k/manus.md`](../packa-k/manus.md)). **Ej godkänt.** Ingen bild är beställd, ingen scen är byggd och inget är inspelat.

**Meningen:** Älgen ska leka i snön och packar väskan. Bara saker på P får följa med. Päronet, popcornen, pottan och pepparkakan får följa med. Skridskorna börjar på S och får stanna hemma. Framme finns en snöig backe men inget att åka på, och kritan ritar en pulka.

Orden är **päron, popcorn, potta, pepparkaka** och **pulka**, alla med ett rent p. Inget av dem finns i P:s recept 3-film (pandan, paraplyet, pingvinen, grisen som fel), och där regnar det. Ingen annan bokstav har skridskorna som fel. Pulkan och pottan har varit kritans fel i Å och I, men här är de rätt.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Älgen | riggen `kritan::ella`, i **stickat pannband** | **ny Flow-bild** på älgen. Det gröna i `rekvisita/pannband` är en båge gjord för kaninens huvud |
| Väskan | `assets/rekvisita/resvaska/cut/rod/`, röd (förslag `#D6453D`): stängd, uppifrån och den **nya öppna väskan** i tre lager (lock, låda, framvägg), där man ser ner i fodret | ja, omfärgad 25/12 med `skript/farga.py` |
| P:et | P-märket ur recept 3, indigo (`#5B5FC7`), uppe till vänster. Tonerna i `assets/ljud/roster/alfabet/abc-p-recept-3/` (`x-glad`, `x-ja`, `x-nej`, `x-hejda`) | ja |
| Päronet | `assets/rekvisita/paron/cut/paron.png`, ljusgrönt | ja |
| Popcornen | en randig bägare full av popcorn, och tre lösa popcorn. Ljusa, får `tonkant` | **två nya Flow-bilder** |
| Fel sak | skridskorna: `assets/rekvisita/skridskor/cut/skridskor.png` (paret) och `skridsko-l`/`-r` (på fötterna) | ja, men fotbilderna är gjorda för kaninen och provas om på älgen |
| Pottan | `assets/rekvisita/potta/cut/potta-v2.png`, röd, hålet syns. Som hatt: `potta-v3.png` upp och ner, då blir stänkskyddet en liten skärm | ja |
| Pepparkakan | `assets/rekvisita/pepparkaksgubbe/cut/pepparkaksgubbe.png`, utan ansikte, med armarna rakt ut | ja (planen räknade den som ny) |
| Pulkan, kritan ritar | `assets/rekvisita/pulka/cut/pulka.png`, röd träpulka med medar, konturen finns | ja |
| Snön | en vit backe som lutar neråt åt höger, vinterhimmel, några stora snöflingor | i kod |

**Väskan (25/12):** samma väska som i B efter ombygget. Det som kastas faller ner i öppningen och försvinner bakom framväggen, och framme kommer sakerna upp bakom den. Koden är `vaskan()` i `packa-b/fframes/src/video.rs`, måtten i `resvaska-oppen.json`. Byts färgen görs väskan om med ett kommando, se `rekvisita/resvaska.md`.

**Färgen (förslag):** ljust varmrosa vägg (`#F9DDD6`) med svaga ljusa prickar, ännu ljusare golv (`#FDF0EC`). Det gröna päronet, den bruna pepparkakan och det indigoblå P:et syns tydligt mot den. De röda sakerna har sin vita kant. I snön blir himlen ljusblå, och den röda väskan och pulkan lyser mot det vita.

**Pannbandet gör något:** päronet studsar på det, så att det blir en mjuk duns och inte ett slag i huvudet.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Slingans steg (a idén, b letar, c in, d närbild på saken, e frågan, f ansiktet, g kastet, h väskan uppifrån, i glad) är desamma som i B. *Pe* och *Ess* skrivs ut så att Malin säger bokstavens namn.

| Del | Bild | Malin |
|---|---|---|
| **Öppning** `a1` | Väskan står stängd. Älgen springer in från höger i pannband, bromsar och vinkar | [happy] Hej, älgen! |
| `a2` | Locket fälls upp, älgen tittar ner i väskan | [happy] Älgen ska leka i snön! · [curious] Väskan är tom. |
| `a3` | Ren rosa bild. Kritan ritar ett stort P. Det fylls i, får ögon och säger sin ton. Märket flyger upp i hörnet | [warm] Kritan ritar en bokstav. · [happy] Bokstaven Pe! |
| `a4` | Älgen tittar upp på P:et och nickar | [warm] Bara saker på Pe får följa med. |
| **1 Päronet** `1a`–`1b` | Ut åt höger. Ett träd skakas, det prasslar och knakar. Gröna löv singlar in i den tomma bilden | [curious] Vad letar älgen efter? |
| `1c` | Älgen kommer tillbaka med tomma händer och ett löv på hornet, stannar och rycker på sig | [curious] Hittade älgen något? |
| `1x` | Paus. Ett päron faller rakt ner uppifrån, *bonk*, mitt på pannbandet. Det studsar i en båge ner i handen. Älgen tittar upp, på päronet, och upp igen | [surprised] Oj! Var kom det ifrån? |
| `1d`–`1i` | Slingan: närbild, frågan, ja, kastet, väskan uppifrån, glatt hopp | [happy] Ett päron! · [curious] Börjar päron på Pe? · [happy] Ja! Päron börjar på Pe. · [warm] Päronet ligger i väskan. |
| **2 Popcornen** `2a`–`2b` | Ut åt vänster. *Popp.* Paus. *Popp … popp, popp, popp!* Popcorn hoppar in i den tomma bilden och väskan skakar | [curious] Vad är det som poppar? |
| `2x` | Ett sista popcorn far i en hög båge och landar på P-märket. P:et tittar upp, skakar på sig, och popcornet trillar ner | [surprised] Oj! Titta på Pe! |
| `2c`–`2i` | Älgen kommer in med bägaren högt i handen. Slingan. Älgen är mallig efteråt | [happy] Popcorn! · [curious] Börjar popcorn på Pe? · [happy] Ja! Popcorn börjar också på Pe. · [warm] Popcornen ligger i väskan. |
| **3 Skridskorna** `3a`–`3b` | Ut åt höger. *Klonk, klonk.* Sedan ett långt glid, *schhh* | [curious] Vad är det för ljud? |
| `3c`–`3x` | Älgen glider in med armarna rakt ut och vill stanna. Klövarna springer på stället, fram och tillbaka, men älgen kommer ingenstans. *Duns*, älgen sitter på rumpan med skridskorna rakt fram mot oss | [surprised] Oj! Så halt det var! |
| `3d`–`3f` | Närbild på skridskorna på klövarna, som vickar. Frågan, P:et skakar på sig. Närbild: älgen är tveksam och skakar på huvudet | [happy] Skridskor! · [curious] Börjar skridskor på Pe? · [thoughtful] Nej. Skridskor börjar på Ess. |
| `3g` | Skridskorna är av. Älgen ger dem en liten knuff, och de glider ut åt höger av sig själva. Älgen ser efter dem och rycker på sig | [warm] Skridskorna får stanna hemma. |
| **4 Pottan** `4q`–`4r` | Uppifrån: två fack är tomma. Närbild på pottans siluett. Paus 3 s | [curious] Vad fattas här? |
| `4a`–`4b` | Ut åt vänster. En dörr knarrar, något skramlar till på ett kakelgolv. Sedan stolta, långsamma steg | |
| `4c`–`4x` | Älgen skrider in med pottan upp och ner på huvudet och nickar fint mot P:et. Pottan åker ner över ögonen. Älgen skjuter upp den igen | [curious] Har älgen en ny hatt? |
| `4d`–`4i` | Älgen tar av pottan och vänder den rätt. Närbild, påståendet (P:et svarar ja), kastet, väskan uppifrån | [happy] Det är ju en potta! · [warm] Potta börjar på Pe. · [warm] Pottan ligger i väskan. |
| **5 Pepparkakan** `5q` | Uppifrån, närbild på pepparkakans siluett. Paus 3 s | [curious] Och vad fattas här? |
| `5a`–`5b` | Ut åt höger. En ugnslucka öppnas, *pling*. P:et sniffar | [curious] Vad är det som luktar så gott? |
| `5c`–`5d` | Älgen bär in pepparkaksgubben och ställer den på golvet bredvid sig. Närbild | [happy] En pepparkaka! |
| `5x` | Gubben står med armarna rakt ut. Älgen tittar på den och sträcker ut sina. De står likadant, alldeles stilla. Gubben börjar luta, och älgen fångar den | [happy] Älgen gör likadant! |
| `5e`–`5i` | Påståendet, kastet, väskan uppifrån, glatt hopp | [warm] Pepparkaka börjar på Pe. · [warm] Pepparkakan ligger i väskan. |
| **Full väska** `f1` | Uppifrån. Varje sak poppar på sitt ord. P:et säger sin ton | [curious] Vad ligger i väskan? · [happy] Päron. · [happy] Popcorn. · [happy] Potta. · [happy] Pepparkaka. · [happy] Alla börjar på Pe! |
| `f2` | Locket fälls ner, *klick*. På golvet ligger ett popcorn kvar. Älgen tittar åt ena hållet, åt andra, och stoppar det i munnen, *knaper*. P:et tittar. Älgen ser oskyldig ut | [warm] Väskan är full. |
| `f3` | Älgen går ut åt höger, väskan rullar efter | [happy] Nu går älgen ut i snön. |
| **Snön** `g1`–`g2` | Överst på en snöig backe. Älgen och väskan kommer in från vänster. Älgen tittar ner för backen, på sina klövar och åt båda håll | [happy] Framme! · [curious] Men vad ska älgen åka på? · [warm] Skridskorna är ju hemma. |
| `g3`–`g4` | Kritan ritar pulkan: sitsen, stolparna, medarna, snöret sist (frågan på medarna). Pulkan fylls i, P:et svarar ja | [warm] Kritan ritar något på Pe. · [thoughtful] Hmm. · [curious] Vad blir det? · [happy] En pulka! · [warm] Pulka börjar på Pe. · [happy] Tack, kritan! |
| `g5`–`g6` | Locket fälls upp. Päronet och popcornen hoppar ur väskan och ställer sig i snön. Pepparkaksgubben ställer sig bredvid med armarna ut. Pottan far i en båge och landar på älgens huvud | [happy] Päron. · [happy] Popcorn. · [happy] Pepparkaka. · [happy] Och en potta! |
| `g7` | Älgen sitter på pulkan med pottan som hjälm och klövarna framåt. Pulkan glider nerför backen, i två bilder. Längst ner, *poff*, en snödriva | |
| `g8` | Snön lägger sig. Älgen är vit från hornen till klövarna, bara ögonen och munnen syns. Älgen lyfter på pottan: under den är det torrt och brunt. Sedan skakar älgen av sig all snö | [surprised] Oj! Älgen är alldeles vit! |
| `g9` | Älgen skrattar, sträcker armarna rakt ut som pepparkakan och tittar upp mot backen | [happy] En gång till! |
| **P:et i helbild** `h1` | Ren rosa bild, P:et stort i mitten. De fem sakerna poppar fram runt det med ordet under | [warm] Bokstaven Pe. · [happy] Päron. · [happy] Popcorn. · [happy] Potta. · [happy] Pepparkaka. · [happy] Pulka. · [happy] Alla börjar på Pe! |
| **Hej då** `h2` | Älgen sitter på pulkan överst på backen, med pottan på huvudet, och vinkar. P:et säger `x-hejda` | [warm] Hej då, älgen! · [happy] Hej då, Pe! |

68 repliker, varav 8 är samma ord igen: 60 att spela in, 1 722 tecken (räknat som i K, med taggar). Uppskattad längd: 4:30–4:40, lite längre än B (4:21), före prenumerera-kortet och outrot.

**I en mix** klipps filmen efter *"En gång till!"* (slutet av `g9`).

## Skämten hänger ihop

- **Pottan** är en hatt hemma och en hjälm i backen, och under den är älgen torr.
- **Popcornen** landar på P:et, och det sista på golvet slinker ner i smyg.
- **Pepparkaksgubbens armar:** älgen gör likadant hemma och en gång till i snön.
- **Skridskorna** var för hala inomhus och stannar hemma, och därför behövs pulkan.

Inget av skämten finns i B, K, S eller T. K:s karta går *förbi* väskan. Här kommer älgen ingenstans alls.

## Att lösa i bygget

- **Skridskorna på klövarna:** prova `skridsko-l`/`-r` på älgens ben i en stillbild. Sitter de fel får paret stå framför klövarna när älgen sitter.
- **Älgen på rumpan** med klövarna fram: riggen har sittande ben (`sittBen`) och rutschkanans framåtben. Samma pose används på pulkan.
- **Pulkan pekar åt höger och vänds aldrig**, så backen lutar neråt åt höger.
- **Pottan på huvudet** ligger framför hornens rot, mellan hornen. Den täcker ögonen högst 1 s.
- **Pottans siluett** kan se ut som en gryta. Prova `potta-v2` tidigt. Går den inte att känna igen behövs en bild till.
- **Den vita älgen:** ett snölager i kod över kroppen, med ansiktet fritt. Det ska inte likna klumpen under filten i B.
- **Popcornen i luften** är de tre lösa bilderna, högst fem samtidigt.

## Nya bilder

Tre nya bilder, en mer än `format/regler.md` tillåter (K har sju). Inget är beställt. Samma inställningar som K (Google Flow, Nano Banana, 0 krediter, två tagningar). Bild 1 har `assets/karaktarer/algen-ella/klader/algen-utan-ansikte.png` som enda referens. Bild 2 och 3 har `assets/rekvisita/kudde/kudde-v2.jpeg` och `assets/rekvisita/bank/original/bank-2-2k.jpeg` som stilreferenser, och bild 3 får den valda bild 2 som tredje referens.

### 1. Pannbandet på älgen

```prompt
Edit Image 1. Keep the little moose exactly as it is: the same shape, size, position, colours, soft wax-crayon texture and white sticker border, and still NO face (no eyes, no mouth, no nostrils). The ONLY change: add one thick, soft knitted winter headband going straight around the forehead just below the two antlers: a wide, slightly puffy band in warm sunny yellow (#F5BE3B) with a few short simple knit ribs and one narrow cream stripe (#FFF4E2) along the middle. The antlers and ears stay completely free and visible. The headband is drawn in the same soft wax-crayon picture-book style as the moose: simple round shapes, very few details, gentle soft depth, no dark outline. Plain pure solid white background, no shadow, no snow, no text.
```

### 2. Popcornbägaren

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE paper cup full of popcorn for a toddler picture book, seen exactly from the front: a chunky cup that is wider at the top, with five broad vertical stripes in tomato red (#E0533D) and cream (#FFF4E2), and a big rounded heap of fluffy popcorn on top in warm butter yellow (#FBE08A) with a few soft golden shadows (#E9B84A), so that the bumpy heap is clearly visible in the silhouette. Big, simple popcorn shapes for 2-year-olds, few details. No loose popcorn, no text, no logo, no face, no hands. Centered with space around, pure solid white background, no shadow.
```

### 3. Tre lösa popcorn

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border around each shape like a die-cut vinyl sticker), not their subjects. Image 3 is the popcorn cup: use exactly the same popcorn colours. Draw THREE single pieces of popcorn for a toddler picture book, in a row with wide empty space between them, each one a different simple shape: a fluffy piece with three or four big round bumps in warm butter yellow (#FBE08A) with a small soft golden shadow (#E9B84A) in the middle. Very simple, chunky shapes for 2-year-olds. No cup, no text, no faces, no hands. Pure solid white background, no shadow.
```

## Kvar att välja

1. **Pulkan** har medar och liknar en kälke. Rekommendation: behåll den, samma bild heter pulka i Å och i 039.
2. **Pottan i väskan.** Rekommendation: behåll den, den är filmens roligaste sak och blir hjälm i backen.
3. **Pottan som hjälm** kan ses som ett säkerhetsskämt. Rekommendation: behåll, Malin säger aldrig *hjälm*.
