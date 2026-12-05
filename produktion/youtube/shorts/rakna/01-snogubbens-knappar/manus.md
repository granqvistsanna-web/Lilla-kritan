# Räkna-short 01 – Snögubbens knappar (prov)

Första provet av den nya räkneformen (Sanna 2026-12-05: *"current räkna is too boring, we need to rethink it"*): räkningen händer **inne i en liten berättelse** i stället för på en tom scen. Byggd på **Kritans bok** ([`format/kritans-bok.md`](../../../../../format/kritans-bok.md)): vinterboken, kaninen (vinter = kaninen) och snögubben av tre bollar från [064](../../../../../avsnitt/064-vintern-i-boken/manus.md). Stående 9:16, ca 50 s, går runt. [`format/rakna.md`](../../../../../format/rakna.md) skrivs om först när provet är godkänt.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ⏳ väntar på Sanna | den här filen |
| 2 · Rekvisita | – inga nya bilder: knapparna ritas i kod, allt annat finns (064) | |
| 3 · Röst | 15 repliker i tagning 1; tagning 2 (5/12, Sanna ja): 8 nya, intro och fåglarna, v4, delad vid pauserna (18, 22, 23 klippta för hand). Räkneorden för fåglarna är 02–06 igen. Omgång 3 (5/12 kväll): 24 "Hur många knappar ska snögubben få?" och 25 "Hej då, kaninen! Hej då, fåglarna!" (snöflingornas två repliker spelades in men togs bort med snöflingorna), en fil per replik med `eleven-repliker.py`, whisper rätt på alla fyra | [`rost.txt`](rost.txt), [`rost-2.txt`](rost-2.txt), [`rost-3.txt`](rost-3.txt), `produktion/ljud-original/roster/rakna-snogubbens-knappar/malin-tagning-2.mp3` |
| 4 · Ljud | – bara befintliga (kaninens familj, `pop`, `glimt`, `krita-ritar`, `vinterljud-2`) | |
| 6a · Stillbilder | ⏳ väntar på Sanna (omgång 3, 5/12 kväll): fåglarna landar och räknas i trädet (närbild), hej då med kaninen och fåglarna i bild, "Hur många knappar ska snögubben få?" före ritandet, närbilder i introt, snöhögen med knappen längre bort, lätt snöfall, fyra granar till. Snöflingorna att räkna provades och togs bort ("not very clear"). Omgång 2 (16:9, intro, räknaren, fåglarna) var godkänd | `scen/` |
| 6b · Förhandsvisning | ⏳ väntar på Sanna: 16:9 `--snabb`, ca 100 s, kaninens ljud ett i taget (aldrig ovanpå varandra eller under Malin). Omgång 2 (85,4 s) var godkänd | `scen/scen.mp4`, `scen/scen-qa.jpg` |

**Sannas ändringar 5/12 kväll (omgång 3):** *"lots of overlapping bunny sound effects"* → ett kaninljud i taget, efter Malin; *"zoom in more on birds … birds sitting in tree and not fly in spot"* → fåglarna landar på grenarna och räknas i en närbild på trädet; *"hej då bunny and birds too"* → Malin säger *"Hej då, kaninen! Hej då, fåglarna!"*, alla i bild, fåglarna viftar med vingarna; *"ask bunny how many knappar ska snögubben få?"* → ny rad före kritan; *"another counting element?"* → fem snöflingor på granen, sedan bort igen (*"snowflakes are not very clear, lets skip it"*); *"place stone further away for better composition"* → snöhögen med knappen längre till höger, kaninen går dit; *"add light falling snow"* → 70 flingor över hela uppslaget; *"more green trees to bg"* → fyra granar till, två vid varje sida. Kontaktarket en bild per rad (`kontaktark-rader.jpg`) är från omgång 2.

Grind 5 (animatiken) hoppas över: filmen är så kort att stillbilderna i 6a visar samma sak.

## Kärnan

| | |
|---|---|
| **Talet** | fem (räknas 1–5, sedan 4, sedan 5 igen) |
| **Figur, plats** | kaninen med pannbandet, vinteruppslaget i boken |
| **Någon vill något** | snögubben har inga knappar |
| **Tre räkningar, tre olika händelser** | 1. **Kommer:** kritan ritar knapparna en i taget, ett ord per knapp. 2. **Kollar:** kaninen hoppar av glädje, en knapp ploppar av, *"Hur många knappar nu?"* och vi räknar om: fyra. 3. **Används:** kaninen hämtar knappen i snön och sätter tillbaka den: fem |
| **Siffran** | en gång, som poäng i slutet: klistermärket **5** slås upp på *"Fem!"* |
| **Barnet** | räknar med tre gånger, gissar en gång (4 s), hittar knappen som ligger synlig i snön |
| **Det roliga** | knappen som ploppar av när kaninen hoppar, och snögubben som blinkar på slutet |

Borta jämfört med `rakna.md` och provet med sju äpplen: den tomma scenen, femramen med prickar, samma räkning tre gånger och *"Och så här ser sju ut"*.

## Så går det till (ca 50 s)

Malin säger talet **efter** att knappen är ritad (0,4 s in). Tiderna för räkneorden mäts med whisper ur tagningen, och bilden följer rösten.

| # | Tid | Bild (9:16) | Malin | Ljud |
|---|---|---|---|---|
| 1 | 0–2,5 | Den stängda blå boken (snöflingan på pärmen). Pärmen slås upp direkt, korten reser sig, kameran glider in mot snögubben. Snögubben står mitt i bild med ögon, morot och halsduk men **utan knappar**. Kaninen står till höger och tittar på snögubbens mage | – | `prassel-tyg`, `pop`, `vinterljud-2` lågt under allt |
| 2 | 2,5–5,5 | Halvbild: snögubben och kaninen. Kaninen pekar med en arm på magen och ser bekymrad ut | Oj! Snögubben har inga knappar. | frågande pip |
| 3 | 5,5–13 | Närmare snögubben. Kritan kommer in och ritar **en röd knapp i taget**, uppifrån och ner: ring, två hål, fylls i. Varje knapp studsar till och glimtar **på sitt ord**. Kaninen följer kritan med blicken | Ett … två … tre … fyra … fem. | `krita-ritar`, `glimt` per knapp |
| 4 | 13–15 | Kritan lyfter ut uppe till höger. Alla fem knapparna glimtar tillsammans | Fem knappar! | `tindra` |
| 5 | 15–19 | Kaninen laddar (huka, armarna bak) och gör två glada skutt. På det andra skuttet **ploppar den nedersta knappen av**, rullar i en båge i snön och blir liggande synlig framför en liten snödriva till vänster. Stora ögon på kaninen. **Paus utan ord 1 s** | – | förtjust pip, `landa-mjuk` ×2, `pop` (plopp), förvånat pip |
| 6 | 19–22 | Samma bild. Kaninen tittar på tomrummet på magen | Hoppsan! En knapp ramlade av. | |
| 7 | 22–28 | Närmare snögubben, bara knapparna och tomrummet. **Gisspaus 4 s**: knapparna gungar svagt, snön faller glest | Hur många knappar nu? *(4 s)* | |
| 8 | 28–33,5 | Samma. Varje knapp studsar på sitt ord, sedan alla fyra | Ett, två, tre, fyra. Fyra knappar! | `glimt` per knapp |
| 9 | 33,5–37 | Halvbild med snödrivan. Knappen i snön skimrar efter 1,5 s. Kaninen ser sig om | Var är knappen? *(2,5 s)* | `glimt` |
| 10 | 37–43 | Kaninen går dit med små steg, böjer sig, tar knappen i tassen, går tillbaka och **sätter den på plats** | Där är den! | glatt pip, `knarr-sno` per steg, `pop` när knappen sitter |
| 11 | 43–47 | Närmare. Den femte knappen studsar på *"Fem!"*, och **klistermärket 5** slås upp snett ovanför snögubben på samma ord. Snögubben blinkar. Kaninen klappar | Fem! Fem knappar! | `tindra`, `klapp`, fniss |
| 12 | 47–50,5 | Kaninen vinkar (armen framför kroppen, som i boken sedan 5/12). Klistermärket släcks, korten fälls ner, pärmen slår igen. Sista bilden = första bilden, så Shorten går runt | Hej då, snögubben! | `prassel-tyg`, `landa-mjuk` |

## Malins repliker (`rost.txt`, ElevenLabs v4, en tagning, delas vid pauserna)

```
01-inga-knappar  [surprised] Oj! Snögubben har inga knappar.
02-ett-till-fem  [warmly] Ett … två … tre … fyra … fem.
03-fem-knappar  [happy] Fem knappar!
04-ramlade-av  [playfully] Hoppsan! En knapp ramlade av.
05-hur-manga-nu  [curious] Hur många knappar nu?
06-ett-till-fyra  [warmly] Ett, två, tre, fyra.
07-fyra-knappar  [happy] Fyra knappar!
08-var-ar-knappen  [curious] Var är knappen?
09-dar-ar-den  [happy] Där är den!
10-fem-fem-knappar  [happy] Fem! Fem knappar!
11-hej-da-snogubben  [warmly] Hej då, snögubben!
```

## Knapparna (i kod, ingen ny rekvisita)

Fem runda **röda** knappar (`#D9382E`, samma röda som halsduken) med två hål, kritkorn och en svag mörkare kant, ritade i kod som 064:s stenar. Röda i stället för kolbitar: de syns tydligt mot den vita snön i mobilstorlek och går att räkna på håll. Tre sitter på mellanbollen och två på den stora bollen, i en rak rad uppifrån och ner. Kritan ritar dem genom `verktyg/kritan-ritar.js` (ring + två hål, linjen i mörkrött).

## Regelkoll

- [x] Inga djurnamn: *kaninen*, *snögubben*.
- [x] 1 figur, 1 plats. Snögubben är en sak utan rigg (blinkar bara, som i 064).
- [x] Aldrig *"Vad kan det vara?"*, inga utdragna ord, inget tomt beröm, inget *"du"* i berättelsen.
- [x] Malin efter handlingen: talet kommer när knappen är ritad, *"Hoppsan!"* efter pausen.
- [x] Varje räkning slutar med antalet och saken: *"Fem knappar!"*, *"Fyra knappar!"*.
- [x] Barnet letar inte efter något gömt: knappen ligger synlig i snön hela tiden och skimrar.
- [x] Saker flyttar sig inte själva: kaninen går, böjer sig, tar knappen och sätter dit den.
- [x] Anticipation före skutten, chock och paus efter ploppet.
- [x] Ingen ny musik, inga nya bilder, inga nya ljud.
- [x] Ingen jul i bilden (snögubben har bara halsduk), så Shorten håller hela vintern.

**Avsteg, medvetna:**

- Boken öppnas på 2,5 s (avsnitten: ca 10 s) och det finns inget *"Hej, kaninen!"*. En Short behöver börja direkt.
- Kritan ritar fem små saker utan gisspaus. Regeln om minst 15 % av bildhöjden gäller teckningar som ska gissas; här är poängen att räkna dem.
- Inget prenumerera-kort och inget outro (som Gissa teckningen).
- Ramsan säger *"ett"* och antalet *"en knapp"*, som i `rakna.md`.

## Teknik

- Ny liten scen i den här mappen, som importerar bokmotorn (`produktion/three-rum/popupbok/uppslag.js`) och lånar 064:s vinteruppslag och snögubbe. 064 ändras inte.
- Motorn får ett stående läge (`?short`, 1080 × 1920) som inte påverkar avsnitten. Kontrolleras med stillbilder före och efter i ett bokavsnitt (skillnaden ska vara 0).
- Siffran **5** finns inte i `verktyg/klistermarke.js` än (bara 1, 2, 3 och 7). Den läggs till som en bana i samma 100 × 140-ruta.
- Inget viktigt under 75 % av höjden (Shorts-knapparna).

## Öppet (Sannas val i grind 1)

1. **Fem** som första tal, eller ett lägre (tre) för allra första provet?
2. **Röda knappar** i stället för kolbitar?
3. Det är **kaninens glada skutt** som får knappen att ploppa av. Alternativet är att kritan busar och ritar en för lite.
