# Packa väskan K – Älgen ska på kalas

Kritans ABC recept 4 (`format/abc-recept-4-packa-vaskan.md`), bokstav två efter B (`../packa-b/manus.md`). **Utkast natten till 2026-12-25, inte sett av Sanna.** Receptet och B-manuset är inte godkända än, så det här är bara manuset: ingen scen är byggd och inget är inspelat. Formen är densamma som B, rad för rad, så att det Sanna ändrar i B går att föra över.

**Meningen:** Älgen ska på kalas. I väskan får bara saker på K följa med: kakan och kolan. Paketet börjar inte på K och får stanna hemma. Två fack är tomma: klossarna och kudden. Framme har älgen inget att ge bort, och kritan ritar en krona, också på K.

Orden är **kaka, kola, klossar, kudde** och **krona**, alla med hårt k (som i *kaka*). Ord där k låter som tj (*kex*, *kyckling*, *kärra*) är inte med.

## Figurer och bilder

Inga nya bilder behövs.

| Vad | Bild | Finns |
|---|---|---|
| Älgen | `kritan::ella`, som i B | ja |
| Väskan | `rekvisita/resvaska`, samma delar som B | ja |
| Sak 1 | kakan `rekvisita/kaka-abc` | ja |
| Sak 2 | kolan `rekvisita/kola` (karamellen, v2) | ja |
| Fel sak | paketet `rekvisita/paket` (hör till kalaset, börjar på P). Inte fel sak i någon annan bokstav (ballongen är Ä:s, bollen, bilen och glassen är upptagna) | ja |
| Sak 3 | klossarna `rekvisita/klossar` (tre i en liten hög) | ja |
| Sak 4 | kudden `rekvisita/kudde` | ja |
| Sak 5, kritan ritar | kronan `rekvisita/krona-abc`, konturen finns (`cut/krona-abc-kontur.json`) | ja |
| Lappen | samma runda lapp, bokstaven K i K:s färg ur recept 3 | görs i `bygg-media.py` |
| Lappens toner | K:s toner ur recept 3 (`assets/ljud/roster/alfabet/abc-k-recept-3/`), bara bokstaven | ja |

Gul kaka och gyllene krona är ljusa mot persikobotten: prova dem mot bakgrunden, och byt botten till en ljus blå om de försvinner (regeln om ljusa saker).

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. *Sidan* = älgen och väskan från sidan, *uppifrån* = väskan uppifrån.

| Del | Bild (en rörelse) | Malin | K-lappen |
|---|---|---|---|
| 1 Öppning | Sidan. Väskan står stängd. Älgen går in från vänster, stannar och vinkar | [happy] Hej hej! · [warm] Hej, älgen! | |
| | Älgen puffar på väskan med nosen, locket fälls upp | [happy] Älgen ska på kalas! · [warm] Nu packar älgen väskan. | |
| | Närbild på lappen. Kritan ritar K:et, det fylls i | [warm] Titta, kritan ritar en bokstav. · [happy] Bokstaven K! | `x-glad` |
| | Sidan. Lappen vickar. Älgen nickar | [warm] Bara saker på K får följa med. | `x-halsar` |
| | Uppifrån. Fyra fack med fyra siluetter | [curious] Titta, väskan är tom. | |
| 2 Kakan | Sidan. Kakan glider in från höger och stannar med en liten studs | [happy] En kaka! | |
| | Älgen tittar på lappen. Kakan vickar. Paus 3 s | [curious] Börjar kaka på K? | |
| | Lappen hoppar två gånger. Älgen blir glad | [happy] Ja! Kaka börjar på K. | `x-ja` |
| | Uppifrån. Kakan landar på sin siluett, *duns*. Ordet *kaka* | [warm] Kakan ligger i väskan. | |
| | Sidan. Älgen gör ett glatt hopp | | |
| 3 Kolan | Sidan. Kolan rullar in och stannar. Älgen sniffar | [happy] En kola! · [warm] Mmm, den är söt. | |
| | Älgen tittar på lappen. Paus 2,5 s | [curious] Börjar kola på K? | |
| | Lappen hoppar två gånger | [happy] Ja! Kola börjar också på K. | `x-ja` |
| | Uppifrån. Kolan landar, *duns*. Ordet *kola* | [warm] Kolan ligger i väskan. | |
| 4 Paketet | Sidan. Paketet glider in med sitt snöre. Älgen blir glad | [happy] Ett paket! | |
| | Älgen tittar på lappen. Paus 3 s | [curious] Börjar paket på K? | |
| | Lappen vickar sakta. Älgen skakar på huvudet | [thoughtful] Nej. Paket börjar på P. | `x-nej` |
| | Uppifrån. Paketet svävar över väskan, är för stort för varje fack, lyfter igen | [curious] Paketet har inget fack. | `x-undrar` |
| | Sidan. Paketet glider ut åt höger. Älgen tittar efter det | [warm] Paketet får stanna hemma. | |
| 5 Vad fattas? | Uppifrån. Två fack är tomma | [curious] Två fack är tomma. | |
| | Närbild på klossarnas siluett. Paus 3 s | [curious] Vad fattas här? | |
| | Klossarna trillar in över kanten, en i taget, *duns, duns, duns*. Ordet *klossar* | [happy] Klossar! · [warm] Klossar börjar på K. | `x-ja` |
| | Närbild på kuddens siluett. Paus 3 s | [curious] Och här? | |
| | Kudden dimper ner, mjukt. Ordet *kudde* | [happy] En kudde! · [warm] Kudde börjar också på K. | `x-ja` |
| | Sidan. Älgen gör sitt glada hopp | | |
| 6 Full väska | Uppifrån. Varje sak poppar på sitt ord | [warm] Vad ligger i väskan? · [happy] Kaka. · Kola. · Klossar. · Kudde. | |
| | Lappen studsar | [happy] Alla börjar på K! | `x-glad` |
| | Sidan. Locket fälls ner, *klick*. Älgen går åt höger, väskan rullar bredvid | [happy] Nu går älgen på kalas! | |
| 7 Framme | Älgen stannar. Locket fälls upp. Älgen tittar i väskan och runt sig | [curious] Men vad ska älgen ge bort? · [warm] Paketet är ju hemma. | |
| | Kritan kommer fram, litet hopp | [warm] Kritan, kan du rita något att ge bort? · [happy] På K, tack! | |
| | Kritan ritar kronan: bågen, spetsarna, pärlorna sist (frågan på pärlorna). Paus 2,5 s | [thoughtful] Hmm … · [curious] Vad blir det? | |
| | Kronan fylls i. Lappen hoppar | [happy] En krona! · [warm] Krona börjar också på K. | `x-ja` |
| | Kudden hoppar ur väskan och lägger sig på marken. Älgen sätter sig på den, klövarna sticker ut | [happy] Tack, kritan! | |
| | Kakan, kolan och klossarna hoppar ur väskan och ställer sig bredvid, en i taget på sitt ord | [warm] Kaka, kola, klossar och kudde. | |
| | Kronan svävar ner och landar på älgens huvud, mellan hornen. Älgen blir jätteglad | [happy] En krona till kalaset! | |
| 8 Hej då | Älgen vinkar med armen bakom kroppen. Lappen vickar | [warm] Hej då, älgen! · [happy] Hej då! Vi ses! | `x-hejda` |

49 repliker, ungefär lika långt som B (3:24 utan intro och outro).

## Skillnader mot B, och varför

- **Slutet:** i B ritar kritan något att sitta på (bänken). Här sitter älgen på kudden ur väskan, och kritan ritar det som saknas i stället: något att ge bort. Ingen annan figur är med (receptet har bara älgen), så kronan landar på älgens huvud: älgen bär den till kalaset. Vill Sanna att älgen ger bort den i bild behövs en figur till.
- **Ingen tugga:** kakan äts inte, för B slutar redan med bullen. Slutbilden är kronan.
- **Klossarna** landar en i taget (tre dunsar), det enda stället med mer än en sak i ett fack, som blåbären i B.

## Kvar att göra, i ordning

1. Sanna godkänner receptet och B (formen), sedan det här manuset.
2. Scenen: B:s `video.rs` görs om så att sakerna, orden, lappen och slutet läses ur en tabell per bokstav. Det görs först när B:s form är godkänd, annars byggs samma sak om två gånger.
3. Malins tagningar (v4), ca 1 300 tecken.
