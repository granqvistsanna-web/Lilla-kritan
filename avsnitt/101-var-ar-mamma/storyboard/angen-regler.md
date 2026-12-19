# Ängen med höga blad: regler för stillbilderna och för fframes (utkast 2026-12-19)

Gäller ängen i `angen.js` med `falt` = `salvia` (Sannas referens 5) eller `blommor` (referens 4). Väntar på Sannas val. Samma regler ska gälla när grind 6 byggs i fframes (`produktion/fframes-bok/`), så att scenen ser likadan ut.

## Utseendet

| | salvia (ref 5) | blommor (ref 4) |
|---|---|---|
| Himmel | krämvitt papper `#F7F1E3` → `#F2EAD8`, inga moln | blek blå, små moln |
| Sol | platt gul skiva `#F2C25A` uppe till höger | solen ur boken |
| Berg, kullar | salvia, ljusare längre bort (luftperspektiv) | lila berg, gröna kullar |
| Blad nära | `#2E7A5E #3D8A68 #4E9874 #62A783` | `#4C9240 #6BAD45 #8EC250 #AED364` |
| Blad mitten | `#5E9F80 #6DAB8B #7CB696 #8BC0A0` | `#5FA246 #7DB94C #9CCB58 #B9D96E` |
| Blad långt bort | `#93C2A4 #9FC9AE #ABD0B7 #B7D7C0` | `#9CC96A #ADD274 #BEDB7E #CCE28C` |
| Mark | `#8FBC99` | `#A9CF68` |
| Blommor | några få vita med gul mitt | några få rosa med gul mitt |
| Kritstreck i bladen | nej, platta ytor | ja, streck längs bladet och mörkare kant |

Det enda som lyser är den rosa dinon. Fotspåren är orange (de är berättelsens sak).

## Bladen

- En tuva är 6 breda blad ur en smal rot. Bladet är brett (150–210 px i en tuva på 1100 px), rundat, böjer sig lite utåt och hänger ibland med spetsen.
- Varje blad nära kameran har sin egen vita klistermärkeskant (18 px på 1100 px). Längre bort har bara hela tuvan en kant, annars blir fältet vitt.
- Tuvorna är 0,34–0,47 höga, alltså högre än dinon (0,24), så att hon inte ser över dem. På den stora stenen (y + 0,1) ser hon över.
- Tre djup: nära (z > −0,4), mitten (−1,4 till −0,4) och långt bort (z < −1,4). Ju längre bort, desto ljusare.

## Lager runt figurerna (riggarna)

Alla blad och figurer är plana kort som står parallellt mot kameran. Därför kan inget gå igenom något: ett blad ligger antingen framför eller bakom en figur.

1. **Fältet** står bakom och runt figurerna. Det hålls borta från de fria platserna (cirklar med radie `r`) och från en gång framför varje figur mot kameran (bredd `r + 0,06`, 0,8 djup). Så skymmer fältet aldrig en figur bakifrån.
2. **Blad framför** (`s.gras` i `rader.mjs`, `[x, z, höjd]`): egna tuvor 0,06–0,1 närmare kameran än figuren. De skymmer benen och ibland magen, aldrig ansiktet. Det är så dinon står *i* gräset (provet `i-graset`).
3. **In i gräset:** figuren står mellan fältets tuvor, och 2–3 blad framför skymmer den sida som går in (provet `gar-in`, triceratopsen).
4. **Låga tuvor i förgrunden** (0,06–0,09 höga, z 0,4–0,8) ligger under siktlinjen till figurernas fötter, så fötterna står alltid på marken eller skyms av ett blad framför, och de flyter aldrig.

Fria platser i dag (`LAGE` i `rader.mjs`): dinon `(0,12, 0,32)`, triceratopsen `(0,48, 0,30)`, stenen `(−0,3, 0,34)`, alla med radie 0,15–0,17. När riggarna är klara ska radien vara figurens halva bredd plus 0,04. Triceratopsen är ca 0,709 av riggen. Den rosa dinon kan bli fyrbent, och då blir hon bredare och lägre. Mät om då.

Stigen följer `STIG` i `angen.js`. Den är 0,26 bred (ljus mitt 0,17) med liggande strån längs kanterna, och fältet står minst 0,19 från mittlinjen.

## Rörelsen (bestämd av tiden)

- Varje blad har sin vridpunkt i roten och vajar runt den: vinkel = `0,035 · sin(0,9·t + fas)` radianer, och fasen är bladets plats (x·1,7 + z·2,3), så att vinden går som en våg över fältet. Tuvorna i stillbilderna vajar som en enhet (`lev(t)`); i fframes vajar varje blad för sig.
- När en figur går förbi böjs bladen inom `r + 0,1` undan från figuren: vinkel = `0,35 · (1 − avstånd / (r + 0,1))` bort från figurens mitt, mjukt in på 0,25 s och tillbaka på 0,6 s med en liten efterstudsning. Ett blad framför böjs åt sidan, aldrig genom figuren.
- Ingen slump i rörelsen. Allt räknas ur `t`, så att samma bildruta alltid blir likadan.
