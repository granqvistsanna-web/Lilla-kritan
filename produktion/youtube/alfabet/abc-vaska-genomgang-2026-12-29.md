# ABC väska: genomgång av alla femton filmer (29/12)

Sanna: *"review all abc väska for improvement areas based on updates in recept, a bit faster pacing and more guessing or suprises to keep them fun and not too much learning"*. Förslag, inget är byggt. Mätt ur slagtiderna i `abc-vaska/<b>/src/film.rs`, röstfilerna och en bild var fjärde sekund ur varje film. Ingen har lyssnat. Kompletterar *Mer gissa, mindre lära* i [receptet](../../../format/abc-recept-4-packa-vaskan.md) och *Gissningar per bokstav* i [planen](abc-vaska-plan.md).

## Det som är fel i alla

1. **Väskan avslöjar gissningarna.** Bilden uppifrån efter sak 1 (47–61 s in) visar alla fyra siluetterna. Den kommer igen efter sak 2 och vid *"Vad fattas här?"*. När Malin frågar *"Vem är det som ryter?"* har barnet redan sett lejonet två eller tre gånger. Att bara stryka `4r`, som receptet föreslår, räcker inte.
2. **Gisspausen är för kort.** Frågan medan älgen är borta (`1b`–`5b`) har i de flesta filmer 0,4–1,5 s kvar innan bilden byts till svaret. Bokstavsfrågan får 3–4,5 s.
3. **Samma skarv fyra gånger.** Saken landar, älgen dansar, funderar och springer ut: ca 6 s utan röst och utan något nytt, i varje film. Det är där det känns långsamt. Rörelserna i skämten är lagom.
4. **För många meningar om bokstaven.** 10–12 *"börjar"* per film. Bara T är nere på 7.
5. **Överraskningarna ligger på samma plats.** Sak 3 är alltid den som är fel, älgen hämtar alltid själv, och de första ca 25–29 sekunderna har ingen gissning efter *"Vart ska älgen?"*.

## Tempot: ca 20 s kortare, samma rösttempo

Kapa väntan, inte rörelser eller Malins röst.

| Kapning | Sparar |
|---|---|
| Gladdansen bara efter sak 1 och 5 (`2i`, `4i` bort) | 5 s |
| Uppräkningen i den fulla väskan bort, bara *"Väskan är full."* (`f1`) | 6 s |
| Sak 4 och 5 (`4e`, `5e`): ingen mening om bokstaven, tonen kommer när saken landar | 7 s |
| Sak 2: ingen bokstavsfråga, bokstaven svarar själv (`2e`) | 2 s |
| *"Vad fattas här?"* en gång i stället för två (`4q`, `4r`) | 6 s |
| Älgen springer direkt ur regeln (`1a` in i `a4`) | 2 s |
| **Tillbaka:** 3 s paus på två gissningar och en liten överraskning | +9 s |

*"Börjar"* blir ungefär sju.

**Två ändringar i motorn behövs:** ett fack är tomt tills saken landar (utom det som Malin frågar om), och bokstavens ja får komma vid landningen när slaget `e` saknas. B ska fortfarande bli lika i `jamfor.py`.

## Överraskningarna: en per film, aldrig samma i två filmer intill varandra

- **Någon annan kommer med saken:** hunden, ett fordon, eller bokstaven.
- **Fel sak byter plats:** som sak 2 eller 4 i några filmer. Kräver mer i motorn, så det passar bäst i de fyra oinspelade.
- **Väskan gör något:** hoppar, vägrar öppna sig, spottar ut en sak.
- **Fel svar först:** ljudet låter som en sak och är en annan (lastbilen i L).

## Per bokstav

"Nu" är koden i dag, "Efter" är kapningarna plus 9 s.

| | Nu | Efter | Bästa gissningen | Överraskningen, och det som är särskilt för filmen |
|---|---|---|---|---|
| **B** | 4:19 | 3:57 | klumpen under filten | Tippbilen med blåbär. Äldst: älgen hälsar inte, *"Vart ska älgen?"* saknas och 13 s är tysta efter `4q`. **Byggd 29/12** (3:56), se `packa-b/manus.md` |
| **K** | 5:27 | 5:15, mål 4:45 | klockan som ringer | Nallen i väskan. Längst: korven tar 24 s (`2x`–`2z`) och tältet 9 s innan något sägs. Korta dem till ca 14 och 5 s |
| **S** | 5:04 | 4:42 | smasket | Hornen bakom sandhögen. Smörgåsens siluett avslöjar smasket. Stranden är 53 s, korta uppackningen |
| **P** | 4:38 | 4:18 | poppandet | Pottan som hatt är seriens bästa skämt, men siluetten i närbild avslöjar den precis före. Stryk den först |
| **T** | 4:39 | 4:35 | tåget | Redan gjord enligt riktningen: bra mall. Kvar: skarvarna och facken |
| **M** | 4:30 | 4:08 | blasten som smyger | Cykeln plingar. Melonen: 12 s mellan frågan och nästa replik |
| **R** | 4:41 | 4:20 | ryggsäcken på ryggen | Stegen som aldrig tar slut. Siluetten säger *ryggsäck* före *"Hittar älgen ryggsäcken?"* |
| **L** | 4:36 | 4:16 | rytandet | Lastbilen låter jättestor och är pytteliten. Rytandet har 0,4 s gisspaus |
| **V** | 4:33 | 4:12 | våfflan som fräser | Hunden med den andra vanten. Våfflans siluett är bara en rund fläck |
| **G** | 4:41 | 4:20 | grävskopan | Grävskopan tar kepsen. Gråast av alla: brun väska, beige vägg, brun älg. Prova en varmare vägg |
| **D** | 4:31 | 4:11 | dynan som piper | Hunden med dynan. 12 s mellan frågan och nästa replik vid diademet |
| **F** | 4:42 | 4:22 | det som nappar | Stöveln, och ljusfläcken som flyr (0,6 s gisspaus) |
| **N** | 5:03 | 4:43 | noshörningen bakom locket | N:et som somnar. 9–11 s utan replik vid näsduken och noshörningen |
| **H** | 4:58 | 4:37 | ekot i hinken | H:et i lassot. Hinken är 43 s, korta till ca 33 |
| **A** | 4:56 | 4:36 | armbanden som klirrar | Madrassen som lyfter älgen ur bild är bäst i serien |

## Ordningen

1. **N, H och A före inspelning.** (Rättat 29/12: B:s röst spelades in 28/12, 57 repliker i `packa-b`.) Rösten finns inte, så repliker kan strykas och bytas utan omtagningar.
2. **Motorändringarna**, prövade i P: där syns skillnaden tydligast (pottan). P behöver inga nya repliker.
3. När P är godkänd: **S, R, M, L, G** (inga nya repliker), sedan **F, D, V** (en till fyra nya var) och skarvarna i **T**.
4. **K** har redan en egen session med Sannas tempoanteckning. Den bör få punkt 1 och 3 ovan.
