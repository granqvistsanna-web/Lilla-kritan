# ABC väska T – Älgen ska på kalas

Utkast 1, 2026-12-25, ur [`abc-vaska-plan.md`](../abc-vaska-plan.md), i samma form som K ([`../packa-k/manus.md`](../packa-k/manus.md)). **Ej godkänt.** Ingen bild är beställd, ingen scen är byggd och inget är inspelat.

**Meningen:** Älgen ska på kalas och packar väskan. Bara saker på T får följa med. Tulpanen, tröjan, tåget och tutan får följa med. Kakan börjar på K och får stanna hemma. Framme är kalasbordet tomt, och kritan ritar en tårta. Och den som fyller år är **T:et**.

Orden är **tulpan, tröja, tåg, tuta** och **tårta**, alla med ett hårt t (inget *tj-*). Inget av dem finns i T:s recept 3-film (tvättbjörnen, trumman, tuppen, grodan som fel), och där spelar de musik. Ingen annan bokstav har kakan som fel. K:s recept 3-film är också ett kalas med en rosa kalaskaka, så lägg inte de två intill varandra i en mix.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Älgen | riggen `kritan::ella`, i **kalashatt** | **ny Flow-bild** på älgen, klipps ut som halmhatten |
| Väskan | `assets/rekvisita/resvaska/cut/lila/`, lila (förslag `#8A63C0`): stängd, uppifrån och den **nya öppna väskan** i tre lager (lock, låda, framvägg), där man ser ner i fodret | ja, omfärgad 25/12 med `skript/farga.py` |
| T:et | T-märket ur recept 3, chokladbrunt (`#8A5A3C`), uppe till vänster. Tonerna i `assets/ljud/roster/alfabet/abc-t-recept-3/` (`x-glad`, `x-ja`, `x-nej`, `x-hejda`). På kalaset får det en egen liten hatt: älgens hatt i mindre storlek | ja |
| Tulpanen | `assets/rekvisita/tulpan-gul/cut/tulpan-gul.png`. Gul, får `tonkant` | ja |
| Tröjan | en stickad barntröja med långa ärmar | **ny Flow-bild** (pyjamasskjortan som finns har korta ärmar och ser ut som en t-shirt) |
| Fel sak | `assets/rekvisita/kaka-abc/cut/kaka-abc.png`, en stor rund kaka med chokladbitar | ja |
| Tåget | `assets/rekvisita/tag-rod/cut/` (`tag-rod` och fem hjul), rött lok med blå vagn, vänt åt höger | ja |
| Tutan | en kalastuta som rullar ut sig: ihoprullad och utrullad | **två nya Flow-bilder** |
| Tårtan, kritan ritar | en hög gräddtårta med jordgubbar, utan ljus, så att den inte liknar kakan i K | **ny Flow-bild**, konturen görs ur den |
| Kalaset | `assets/rekvisita/bordet/cut/bordet.png` (rutig duk), en girland med vimplar i kod, lila vägg och golv | ja |

**Väskan (25/12):** samma väska som i B efter ombygget. Det som kastas faller ner i öppningen och försvinner bakom framväggen, och framme kommer sakerna upp bakom den. Koden är `vaskan()` i `packa-b/fframes/src/video.rs`, måtten i `resvaska-oppen.json`. Byts färgen görs väskan om med ett kommando, se `rekvisita/resvaska.md`.

**Färgen (förslag):** ljuslila vägg (`#E9DFF5`) med svaga ljusa prickar, ännu ljusare golv (`#F5F0FB`). Den gula tulpanen, den turkosa tröjan och det röda tåget syns tydligt mot den. Planen hade rosa, men den väggen blir nästan samma som P:s ljusa rosa.

**Kalashatten gör något:** den skuttar när älgen nyser och åker på sned när älgen tutar.

**T:ets hemlighet:** varje gång någon säger *kalas* hoppar T:et till och ser sig om, lite extra glatt. Ingen säger varför förrän framme.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Slingans steg (a idén, b letar, c in, d närbild på saken, e frågan, f ansiktet, g kastet, h väskan uppifrån, i glad) är desamma som i B. *Te* och *Kå* skrivs ut så att Malin säger bokstavens namn.

| Del | Bild | Malin |
|---|---|---|
| **Öppning** `a1` | Väskan står stängd. Älgen springer in från höger i kalashatt, bromsar och vinkar | [happy] Hej, älgen! |
| `a2` | Locket fälls upp, älgen tittar ner i väskan | [happy] Älgen ska på kalas! · [curious] Väskan är tom. |
| `a3` | Ren lila bild. Kritan ritar ett stort T. Det fylls i, får ögon och säger sin ton. Märket flyger upp i hörnet | [warm] Kritan ritar en bokstav. · [happy] Bokstaven Te! |
| `a4` | Älgen tittar upp på T:et och nickar | [warm] Bara saker på Te får följa med. |
| **1 Tulpanen** `1a`–`1b` | Ut åt höger. Fåglar kvittrar, det prasslar i en rabatt, *snipp*. Två gröna blad singlar in | [curious] Vad letar älgen efter? |
| `1c`–`1d` | In med tulpanen högt i handen. Närbild | [happy] En tulpan! |
| `1x` | Älgen luktar djupt på den. Nosen rycker. Paus. *Atjo!* Hatten skuttar rakt upp och landar på sned. Älgen blinkar, förvånad | [happy] Prosit, älgen! |
| `1e`–`1i` | Slingan från frågan: ja, kastet, väskan uppifrån, glatt hopp | [curious] Börjar tulpan på Te? · [happy] Ja! Tulpan börjar på Te. · [warm] Tulpanen ligger i väskan. |
| **2 Tröjan** `2a`–`2b` | Ut åt vänster. En garderob knarrar, galgar klirrar | [curious] Vad hämtar älgen nu? |
| `2c`–`2x` | Älgen kommer in med tröjan fast på hornen, ärmarna hänger på var sin sida. Älgen vinkar till T:et. Då vinkar en ärm också. Älgen stannar. Ärmen stannar. Älgen vinkar igen, och båda ärmarna vinkar | [curious] Vem är det som vinkar? |
| `2d`–`2i` | Älgen tittar upp, fnissar och tar ner tröjan. Slingan. Älgen är mallig efteråt | [happy] En tröja! · [curious] Börjar tröja på Te? · [happy] Ja! Tröja börjar också på Te. · [warm] Tröjan ligger i väskan. |
| **3 Kakan** `3a`–`3b` | Ut åt höger. Något tungt rullar, närmare och närmare | [curious] Vad är det som rullar? |
| `3c`–`3x` | En stor kaka rullar in på högkant som ett hjul, *dunk* mot väskan, och rullar tillbaka mot mitten. Älgen kommer springande och bromsar. Kakan vinglar runt, runt och lägger sig, *flopp*. Älgen har följt den med hela huvudet och pustar ut | [happy] En kaka! |
| `3d`–`3f` | Älgen håller upp kakan, närbild. Frågan, T:et skakar på sig. Närbild: älgen är tveksam och skakar på huvudet | [curious] Börjar kaka på Te? · [thoughtful] Nej. Kaka börjar på Kå. |
| `3g` | Älgen ställer kakan på högkant, lite ledsen, och ger den en liten knuff. Den rullar ut åt höger. Älgen vinkar efter den | [warm] Kakan får stanna hemma. |
| **4 Tåget** `4q`–`4r` | Uppifrån: två fack är tomma. Närbild på tågets siluett. Paus 3 s | [curious] Vad fattas här? |
| `4a`–`4b` | Ut åt vänster. *Tuff, tuff, tuff.* Älgen backar in i bild igen, med blicken åt vänster | [curious] Vad är det som tuffar? |
| `4x` | Tåget kör in av sig självt från vänster, rakt mot älgen. Älgen hoppar högt, tåget kör under klövarna. Det stannar, *tut*, och backar. Älgen hoppar en gång till | [surprised] Oj! Älgen får hoppa högt! |
| `4d`–`4i` | Tåget stannar. Älgen tar upp det, hjulen snurrar i luften. Närbild, påståendet (T:et svarar ja), kastet, väskan uppifrån | [happy] Ett tåg! · [warm] Tåg börjar på Te. · [warm] Tåget ligger i väskan. |
| **5 Tutan** `5q` | Uppifrån, närbild på tutans siluett. Paus 3 s | [curious] Och vad fattas här? |
| `5a`–`5b` | Ut åt höger. Det blir tyst. En randig pappersremsa rullar ut sig in i den tomma bilden, längre och längre, petar på väskan och rullar snabbt tillbaka | [curious] Vad var det där? |
| `5c`–`5x` | Älgen smyger in med tutan, tar ett djupt andetag och blåser. *Tuut!* Älgen hoppar högt av sitt eget ljud, och hatten åker på sned. Älgen fnissar | [surprised] Oj! Så högt det lät! |
| `5d`–`5i` | Närbild, påståendet, kastet, väskan uppifrån, glatt hopp | [happy] En tuta! · [warm] Tuta börjar på Te. · [warm] Tutan ligger i väskan. |
| **Full väska** `f1` | Uppifrån. Varje sak poppar på sitt ord. T:et säger sin ton | [curious] Vad ligger i väskan? · [happy] Tulpan. · [happy] Tröja. · [happy] Tåg. · [happy] Tuta. · [happy] Alla börjar på Te! |
| `f2` | Locket fälls ner, *klick*. Tyst. *Tuff, tuff* inifrån väskan. Den börjar rulla av sig själv, framför älgen och ut åt höger | [warm] Väskan är full. · [surprised] Oj! Väskan åker iväg! |
| `f3` | Älgen gapar, tittar in i kameran och springer efter | [happy] Nu springer älgen till kalaset! |
| **Kalaset** `g1`–`g2` | Ett bord med rutig duk och vimplar ovanför. Väskan rullar in från vänster och stannar, älgen efter, andfådd. Älgen tittar på bordet: tomt | [happy] Framme! · [curious] Men var är allt det goda? · [warm] Kakan är ju hemma. |
| `g3`–`g4` | Kritan ritar tårtan på bordet: botten, grädden, jordgubbarna sist (frågan på jordgubbarna). Tårtan fylls i, T:et svarar ja | [warm] Kritan ritar något på Te. · [thoughtful] Hmm. · [curious] Vad blir det? · [happy] En tårta! · [warm] Tårta börjar på Te. · [happy] Tack, kritan! |
| `g5` | Älgen tittar till vänster, till höger och sist upp i hörnet. T:et vickar otåligt. Paus 3 s. Märket seglar ner och ställer sig bakom bordet, bredvid tårtan. En liten kalashatt landar på det, *pling*, och T:et säger sin ton. Närbild på T:et | [curious] Vem är det som fyller år? · [happy] Det är Te! · [happy] Grattis, Te! |
| `g6` | Locket fälls upp. Tulpanen hoppar ur väskan och ställer sig framför T:et. Tröjan far i en båge, lägger sig bredvid och vinkar med ärmen. Tåget kör längs bordskanten fram till T:et. Tutan landar i älgens hand | [happy] Tulpan. · [happy] Tröja. · [happy] Tåg. · [happy] Och en tuta! |
| `g7`–`g8` | Älgen blåser. *Tuut!* Remsan rullar ut sig, och allt på bordet skuttar. Den här gången hoppar T:et till och älgen fnissar. Närbild på T:et, jätteglatt. Helbild: alla gungar | [happy] Nu är det kalas! |
| **T:et i helbild** `h1` | Ren lila bild, T:et stort i mitten med hatten på. De fem sakerna poppar fram runt det med ordet under | [warm] Bokstaven Te. · [happy] Tulpan. · [happy] Tröja. · [happy] Tåg. · [happy] Tuta. · [happy] Tårta. · [happy] Alla börjar på Te! |
| **Hej då** `h2` | Kalaset. Älgen står vid bordet med tutan i handen och vinkar, tröjan vinkar också, T:et säger `x-hejda` | [warm] Hej då, älgen! · [happy] Hej då, Te! |

70 repliker, varav 8 är samma ord igen: 62 att spela in, 1 691 tecken (räknat som i K, med taggar). Uppskattad längd: 4:35–4:45, lite längre än B (4:21), före prenumerera-kortet och outrot.

**I en mix** klipps filmen efter *"Nu är det kalas!"* (slutet av `g8`).

## Skämten hänger ihop

- **T:et** hoppar till vid ordet *kalas* från första början, och framme får vi veta varför.
- **Tröjan** vinkar från hornen, på kalaset och vid hej då.
- **Tåget** kör av sig självt, också inne i väskan.
- **Tutan** skrämmer älgen hemma. På kalaset är det T:et som hoppar till.
- **Kakan** stannar hemma, och därför är bordet tomt.

Inget av skämten finns i B, K, S eller P. K:s väska skuttar när klockan ringer. Den här kör sin väg. B:s filt döljer hela älgen. Tröjan sitter ovanför ansiktet, så att älgen syns hela tiden.

## Att lösa i bygget

- **Ärmarna** är egna lager med lång rot, så att de kan vinka. Ärmarna är i en bit, inte böjda.
- **Tåget vänds aldrig.** Det kör in från vänster och backar. Älgen hoppar så högt att klövarna går fria från skorstenen.
- **Älgen vid tåget:** steg `4a`–`4b` är annorlunda, älgen springer ut och backar in igen före tåget.
- **Remsan** på tutan rullas ut i kod mellan de två bilderna. Den petar på väskans utsida och går inte in i den.
- **Tutans ljud** är nytt och mjukt, som en papperstuta, högst 0,8 s och lägre än Malin. Inte `tuta-tut`, som låter som en fågel. Tågets *tut* får vara ett annat, till exempel `leksakstut`.
- **T-märket lämnar hörnet** i `g5` och står kvar vid bordet till `h1`. Det är nytt för serien.
- **Kakan** rullar på högkant. Snurren är kakans, aldrig älgens.
- **Tårtans kontur** provas tidigt, så att den går att gissa medan kritan ritar.

## Nya bilder

Fem nya bilder (planen räknade fyra, men tutan behöver två). Det är fler än `format/regler.md` tillåter, två per avsnitt (K har sju). Inget är beställt. Samma inställningar som K (Google Flow, Nano Banana, 0 krediter, två tagningar). Bild 1 har `assets/karaktarer/algen-ella/klader/algen-utan-ansikte.png` som enda referens. Bild 2–5 har `assets/rekvisita/kudde/kudde-v2.jpeg` och `assets/rekvisita/bank/original/bank-2-2k.jpeg` som stilreferenser, och bild 4 får den valda bild 3 som tredje referens.

### 1. Kalashatten på älgen

```prompt
Edit Image 1. Keep the little moose exactly as it is: the same shape, size, position, colours, soft wax-crayon texture and white sticker border, and still NO face (no eyes, no mouth, no nostrils). The ONLY change: add one small cone-shaped paper party hat standing upright on top of the head, exactly in the middle between the two antlers: a chunky, slightly rounded cone in bright turquoise (#2FB5A8) with five or six big round dots in sunny yellow (#F7C52E) and coral (#EE6B4D), and one fluffy round yellow pompom at the tip. The antlers and ears stay completely free and visible, and the hat does not cover the forehead. The hat is drawn in the same soft wax-crayon picture-book style as the moose: simple round shapes, very few details, gentle soft depth, no dark outline. Plain pure solid white background, no shadow, no string, no confetti, no text.
```

### 2. Tröjan

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE children's knitted sweater for a toddler picture book, seen exactly from the front and laid flat: a short, wide, cosy body in turquoise (#2FA8A0) with two broad sunny yellow stripes (#F7C52E) across the chest, a round ribbed neck, and two long, thick, straight sleeves stretched out to the sides and slightly downward, with a clear gap between each sleeve and the body. Ribbed yellow cuffs. Very simple, chunky shapes for 2-year-olds, few details. No buttons, no picture, no logo, no text, no hanger, no person, no face. Centered with space around, pure solid white background, no shadow.
```

### 3. Tutan, ihoprullad

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE children's party blower for a toddler picture book, seen exactly from the side: a short, thick, round mouthpiece in sunny yellow (#F7C52E) at the right, and at the left a big paper strip rolled up into one clear, round spiral like a snail shell, striped in coral red (#EE6B4D) and cream (#FFF4E2). The spiral is large and easy to see. Very simple, chunky shapes for 2-year-olds, few details. No feather, no fringe, no text, no face, no hands, no sound lines. Centered with space around, pure solid white background, no shadow.
```

### 4. Tutan, utrullad

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Image 3 is the same party blower rolled up: keep exactly the same mouthpiece, colours, stripes and thickness. Draw that SAME party blower fully rolled out, seen exactly from the side: the short yellow mouthpiece at the right, and one long, straight, horizontal paper strip going out to the left, striped in coral red (#EE6B4D) and cream (#FFF4E2), with only a tiny curl at the very tip. Very simple, chunky shapes for 2-year-olds. No feather, no fringe, no text, no face, no hands, no sound lines. Wide picture, centered with space around, pure solid white background, no shadow.
```

### 5. Tårtan

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE tall layer cake for a toddler picture book, seen exactly from the side: two chunky golden sponge layers (#EDBE6B) with one thick strawberry red filling (#E0533D) between them, a thick layer of soft cream (#FFF1D6) on top that hangs down in four big round drips, and three big whole red strawberries standing in a row on top. The cake stands on a simple low turquoise plate (#2FA8A0). Bold, simple silhouette for 2-year-olds, few details. No candles, no flags, no text, no numbers, no face, no table. Centered with space around, pure solid white background, no shadow.
```

## Kvar att välja

1. **Väskan i lila i stället för rosa.** Rekommendation: lila, så att T inte ser ut som P. Då byter R i planen från lila till en annan färg.
2. **T:et som födelsedagsbarn.** Rekommendation: behåll, det är filmens överraskning, och T:et säger ändå bara sin ton.
3. **Tårtan utan ljus.** Rekommendation: utan, för kaninen blåser ut ett ljus i K:s kalasfilm.
4. **Vantarna i V** ska enligt planen också vinka från hornen. Rekommendation: låt tröjan ha skämtet, och ge vantarna ett nytt när V skrivs.
