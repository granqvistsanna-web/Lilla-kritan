# 066 – Material till uppslaget

2026-11-28. Sannas senaste riktning: mer av **064 Vintern i boken**, tydlig pulkabacke, fler förgrundsdetaljer, lätt snöfall, vinterkläder och **inget rep på pulkan**.

## Återanvändning från 064

| Del | Källa | Användning i 066 |
|---|---|---|
| Kall vinterhimmel | `popupbok/bilder/himmel.png` och 064:s `frost()` med vit ton | Samma kalla färgbehandling på pärmens insida. |
| Snökullar | `kulle-bak.png`, `kulle-fram.png` och `064/kod/vinter.js` | Två breda åsar. Alfat maskas till originalbildens form för att undvika fyrkanter. |
| Snöiga granar | `assets/bakgrunder/skogen-gron-saker/gran.png`, 064:s `granSno()` | Två granar vid vänstra krönet, med samma snökuddar som 064. |
| Kalt träd med snö | `064/prov/trad/trad.js` | Samma pappersform. Står till höger med en fri kvist för vanten. |
| Snödrivor | `assets/bakgrunder/julskogen-saker/snodriva.png` | Två låga förgrundskort och ett kort bakom figuren, som i 064:s förgrundsarrangemang. |
| Snötuss | `assets/rekvisita/snotuss/cut/snotuss.png` | Ett litet snökort bakom kaninen och den fallande tussen vid vanten. |
| Gul fågel | Småfågelns kropp från 043/064 och `fagelSvg()` | En fågel, samma uttryck och pappersutseende. Sitter i trädet och kommer ner till fröna under fikapausen. |
| Pannband | `039/klader-lager/pannband.png`, samma källa som 064 | På från första bilden med kaninen. Följer kroppen utan ny påklädningsscen. |

## Avsnittets egna saker

| Del | Källa och status |
|---|---|
| Pulka **utan rep** | `assets/rekvisita/pulka/cut/pulka-utan-snore.png` och `pulka-utan-snore-kontur.json`. Samma bild används på pärmen och när kritan ritar. |
| Rosa vantar | Befintliga separata tumvantar från 039. Följer armgrupperna och kopplas loss vid den tappade vanten. |
| Overall och stövlar | Lager från `039/klader-lager/`. På från entrén. Den låsta kaninriggen ändras inte. |
| Pall | Befintlig `pall-tunn.png` och dess kontur. Två målade steg. |
| Mugg | Befintlig `muggen.png`. Chokladyta och ånga i scenen. Lokal kontur i `kod/mugg-kontur.json`. |
| Fågelmat | En liten fröhög i kod. Ritningen har egen kontur. Fröna ligger på sidan; fågeln pickar där. |
| Snötäckta stenar | Befintlig sten med en snökudde i scenens kod. En liten sten i förgrunden och en vid högra kanten. |

## Pulkabacken

`kod/pulkabacke.js` bygger en bred, rundad snökulle som är en del av marken. Uppgången till vänster och den längre åksidan möts i en mjuk krönkurva; hela ytan rundas också i djupled, och foten tonar in i snömarken. Ingen plan eller lodrät rampfront finns kvar. Pulka och kanin följer samma höjdfunktion, och två medspår växer fram bakom dem. Backen står på vänster del av sidan och planar ut före trädet. Den ersätter inte de stående kullarna i bakgrunden. En liten bula nära åksidans slut ger en lätt knyck som får vanten att lossna. Kaninen går uppför vänstersidan och följer dess höjdkurva. Kaninen sitter över den målade sitsens mitt, stövelsulorna hålls mot sitsens ovansida och kaninen lutar med pulkan.

## Förgrund och väder

- Snödrivorna står lågt i bildens vänstra och högra del. De ska synas som förgrund, utan att täcka ansikten, vanten eller fikaplatsen.
- Tolv glest fördelade små flingor driver långsamt ner under tio sekunder per cykel över hela uppslaget. De tonar bort vid snöns yta och syns bara medan boken är öppen.
- Molnen ligger på fasta, åtskilda platser och gungar svagt.
- Alla saker fälls ner före pärmen när boken stängs.

## Kontroll

Stillbilder har renderats i den riktiga boken för entré, pulkåkning, vanten på grenen, pallen, drickandet och fågelns fika. De finns under `scener/boken/stills/` (gitignorerade som projektets andra renderade stillbilder). Rörelseprovet är ett arbetsprov: vantens överlämning till tassen, koppens tvåhandsgrepp och de sista kamerautsiktarna behöver fortsatt puts och Sannas granskning.

Inga nya bilder har genererats och inga delade motorfiler eller filer i 064 har ändrats för 066.

## Senaste putsningen, 2026-11-29

Fyra mindre snöträd står längs den bakre åsens profil, med rötterna förankrade i åsen. Den gemensamma gula boksolen står lågt över snökullarna och är fri från molnen. Kaninens underliggande nakna fötter döljs under stövlarna, som i 039. Stillbilder kontrollerar gång uppför kullen, den centrerade sittställningen och sulornas kontakt genom åket.
