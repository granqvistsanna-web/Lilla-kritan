# Städer 2: manus till de tio nya spelen

**Status:** utkast av Claude 2026-12-30. Sakerna är valda av Sanna 30/12 (*"Ta dina förslag"*). Bilderna är gjorda 30/12 på hennes ord (*"Gör bilderna"*). Manuset, bilderna och inspelningen väntar på hennes ja. Planen för mixen står i [`resa-mixar-plan.md`](../resa-mixar-plan.md), receptet i [Städer 1](../stader-mix/manus.md).

Malin, ElevenLabs v4. Öppningarna (*"Ett nytt pussel!"* med flera), *"Hmm … vad blir det?"* och jublet finns redan.

## Var spelen ligger

| Efter | Ordning i mellanrummet |
|---|---|
| Köpenhamn | pussel **barnvagnen**, teckning **brödrosten**, ljud flöjten |
| Berlin | teckning **kylskåpet**, pussel **brevlådan**, ljud pianot |
| Oslo | pussel **linbanan**, ljud xylofonen, teckning **tekannan** |
| Brasilia | teckning **speldosan**, pussel **rullskridskon**, ljud maracasen |
| Helsingfors | pussel **termosen**, teckning **såpbubblorna**, ljud trumpeten |

- Pusslet ligger aldrig sist, så att jublet klingar ut över nästa klipp.
- Speldosan spelar en melodi. Den ligger därför före maracasen, som bara är rytm, och pusslet ligger emellan.
- Brödrosten kommer efter bageriet i Köpenhamn, brevlådan är gul som i Berlin, linbanan och den varma tekannan kommer efter snön i Oslo.

## Pusslen: fem helt nya saker

Frågan kommer efter bit 3 och det som avgör kommer sist. Snitten läggs efter bilderna, så ordningen på bitarna kan ändras då.

| Efter | Sak | Bit 1 | Bit 2 | Bit 3 | Bit 4 | Bit 5 | Svar |
|---|---|---|---|---|---|---|---|
| Köpenhamn | barnvagnen | *Något blått.* | *Ett stort hjul.* | *Ett litet hjul.* | *Ett handtag.* | *Ett runt tak!* | *En barnvagn!* |
| Berlin | brevlådan | *Något gult.* | *En stolpe.* | *Ett lock.* | *En smal lucka.* | *Ett brev sticker ut!* | *En brevlåda!* |
| Oslo | linbanan | *Något rött.* | *Ett fönster.* | *Ett fönster till.* | *En krok på taket.* | *En lång lina!* | *En linbana!* |
| Brasilia | rullskridskon | *Något lila.* | *Gula snören.* | *En hög sko.* | *Ett hjul.* | *Ett hjul till!* | *En rullskridsko!* |
| Helsingfors | termosen | *Något grönt.* | *Något långt.* | *Ett handtag.* | *En gul rand.* | *En liten kopp på toppen!* | *En termos!* |

Fem saker i fem färger. Barnvagnen är tom, ingen ligger i den.

## Teckningarna: fem saker där något händer

När svaret är sagt blir teckningen levande. Malin säger sin rad när det har hänt, inte före.

| Efter | Sak | Ritas i ordningen, frågan före | Svar | Det händer | Malin | Ljud |
|---|---|---|---|---|---|---|
| Köpenhamn | brödrosten | lådan, spaken, **frågan**, de två brödskivorna som sticker upp | *En brödrost!* | Spaken åker ner och brödet sjunker. Paus i 2 s. Brödet hoppar upp, gyllenbrunt. | *Brödet åker ner.* … *Hopp! Nu är det varmt.* | `lampa-klick` när spaken åker ner, `kiosk-pling` när brödet kommer upp |
| Berlin | kylskåpet | det höga skåpet, strecket mellan dörrarna, **frågan**, de två handtagen | *Ett kylskåp!* | Den stora dörren öppnas. Ett mjukt sken tonas in, och på hyllan står en mjölkflaska och ett äpple. Dörren stängs. | *Dörren öppnas. Det lyser!* … *Här är det kallt.* | `gissa-dorr` lågt, `surr` mycket lågt |
| Oslo | tekannan | den runda kannan, locket, handtaget, **frågan**, pipen | *En tekanna!* | Ånga stiger ur pipen, och locket skallrar lite. | *Vattnet är varmt. Nu ryker det!* | `blubb` lågt |
| Brasilia | speldosan | lådan, locket, **frågan**, veven | *En speldosa!* | Veven snurrar, locket öppnas och små kritringar stiger i takt med melodin. | *Veven snurrar. Speldosan spelar!* | ca 6 s ur en melodi vi har (förslag: `godnatt-vaggvisa`). Mellanrummets musik tonas ner så länge, som vid högtalaren i Städer 1 |
| Helsingfors | såpbubblorna | flaskan, pinnen med ringen, **frågan**, en stor rund bubbla | *Såpbubblor!* | Bubblor stiger ur ringen, en efter en. Den största svävar högst och spricker. | *Bubblorna flyger upp.* … *Plopp!* | `plopp` |

- **Skenet i kylskåpet** tonas in och ut på minst 0,3 s. Det är mixens enda sak som lyser, Städer 1 hade tre.
- **Tekannan visslar inte.** En vissling blir lätt gäll, så den bara ryker. Vill Sanna ha visslingen görs den låg och mjuk.
- **Inga nya ljud eller ny musik behövs** om förslagen ovan duger. Alla sju filerna finns i `assets/ljud/effekter/` och `assets/ljud/musik/`.

## Bilderna

Gjorda 2026-12-30 i Flow (Nano Banana 2.1, 0 krediter), två varianter per sak, med ryggsäcken som stilreferens och samma promptslut som Städer 1. Variant 1 är vald för alla nio. Väntar på Sannas ja.

- Original: `assets/rekvisita/stader-mix-2/original/`, utklippta med kant: `cut/`, alla tio på ett ark: [`oversikt.jpg`](../../../../assets/rekvisita/stader-mix-2/oversikt.jpg).
- Brevlådan är reservbilden från 29/12 (`assets/rekvisita/stader-mix/cut/brevlada.png`).
- Klipps ut med `MAPP=../stader-mix-2 python3 bygg.py` i `assets/rekvisita/stader-mix/`.
- De andra varianterna ligger kvar i `~/flow-mcp-out/stader-mix-2/` (`scene-NN-v2.jpeg`).
- **Kvar att göra när teckningarna byggs:** kylskåpet med öppen dörr (mjölkflaskan och äpplet på hyllan) och speldosan med öppet lock. Brödskivorna klipps ur brödrostens bild.

## Repliker att spela in

43 repliker. *"Något rött."*, *"Något gult."*, *"Något blått."*, *"Ett hjul."* och *"Ett hjul till."* finns från Städer 1, men spelas in igen så att varje pussel är en hel tagning i samma ton.

```
[curious] Något blått.
[curious] Ett stort hjul.
[curious] Ett litet hjul.
[curious] Ett handtag.
[happy] Ett runt tak!
[happy] En barnvagn!
[curious] Något gult.
[curious] En stolpe.
[curious] Ett lock.
[curious] En smal lucka.
[happy] Ett brev sticker ut!
[happy] En brevlåda!
[curious] Något rött.
[curious] Ett fönster.
[curious] Ett fönster till.
[curious] En krok på taket.
[happy] En lång lina!
[happy] En linbana!
[curious] Något lila.
[curious] Gula snören.
[curious] En hög sko.
[curious] Ett hjul.
[happy] Ett hjul till!
[happy] En rullskridsko!
[curious] Något grönt.
[curious] Något långt.
[curious] Ett handtag.
[curious] En gul rand.
[happy] En liten kopp på toppen!
[happy] En termos!
[happy] En brödrost!
[curious] Brödet åker ner.
[happy] Hopp! Nu är det varmt.
[happy] Ett kylskåp!
[happy] Dörren öppnas. Det lyser!
[warm] Här är det kallt.
[happy] En tekanna!
[warm] Vattnet är varmt. Nu ryker det!
[happy] En speldosa!
[happy] Veven snurrar. Speldosan spelar!
[happy] Såpbubblor!
[warm] Bubblorna flyger upp.
[happy] Plopp!
```
