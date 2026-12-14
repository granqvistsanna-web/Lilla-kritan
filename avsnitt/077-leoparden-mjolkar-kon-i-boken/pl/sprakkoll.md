# Språkkoll, polska: 077 Leoparden mjölkar kon i boken

14 dec 2026, Claude. Gäller `pl/rost.txt` (48 repliker), röstfilerna (Julia) och `film/avsnitt-077-pl.mp4`.

**Resultat: inga repliker behöver ändras och inga omtagningar behövs före slutrenderingen.** Claude kan inte höra ljudet. Ljudet är bara mätt, och det ersätter inte en polsktalande. Det som en polsktalande bör lyssna på står längst ner.

## Repliker som behöver ändras

| Replik | Grad | Nu | Förslag | Betyder | Varför |
|---|---|---|---|---|---|
| – | – | – | – | – | Inga: Fel 0, Översatt 0, Uttal 0, Klippt 0 |

Två granskningar var för sig, min och en subagents som inte fick se min, gav samma svar: kasus, genus, aspekt och tilltalsformer är rätt, och raderna låter som en polsk förälder. Båda är gjorda av Claude, så de kan ha samma blinda fläckar.

### Smaksaker (ändra bara om raden ändå spelas in igen)

| Replik | Nu | Möjligt | Betyder | Varför |
|---|---|---|---|---|
| 49 | Hmm… a do czego nalejemy mleko? | Hmm… a do czego nalejemy mleka? | Hm … vad ska vi hälla mjölken i? | *mleka* (lite mjölk) är vanligt efter *nalać*, men *mleko* (just den mjölken) är också rätt |
| 20 | Świetnie! Krówka stoi spokojnie. | Świetnie! Teraz krówka stoi spokojnie. | Bra! Nu står kon still. | *teraz* (nu) visar att något ändrats, men raden blir längre |
| 38 | Och! Masz mleko na nosku! | Oj! Masz mleko na nosku! | Oj! Du har mjölk på nosen! | *Oj* är lite vardagligare än *Och* |

## Omtagningar

**Rekommenderade: inga, 0 tecken.**

Om en polsktalande hör fel nedan blir kostnaden ungefär så här, med taggen inräknad och tre tagningar av varje:

| Grupp | Repliker | Tecken per tagning | Tre tagningar |
|---|---|---|---|
| *lamparciku* | 03, 10, 45, 51 | ca 160 | ca 480 |
| *Cześć* och *policzymy* | 04, 14, 52 | ca 100 | ca 300 |

## Röstkollen

`qa-uttal.py --sprak pl` gav 12 repliker med röda larm och 27 med gula (en del har båda). Jag har gått igenom dem och bedömer att larmen är falska eller osäkra:

- **Klippt, 10 röda:** inget är klippt. Larmen ligger på vanliga *p-, t-, k-* och *g*-ljud (06, 10, 15, 33, 34, 41, 42, 45) eller där rösten klingar av i slutet (20, 38). Alla slut tonar ner till tystnad.
- **I filmen:** ingen replik är avklippt. Whisper hörde rätt ord i alla repliker, utklippta ur den färdiga filmen med musik, effekter och djurläten.
- **Betoning, inga röda, många gula:** verktyget har bara en polsk jämförelseröst (Macens Zosia), så gränsen blir snäv. 064 och 065 har också många låga värden (22 och 21 % av orden, 077 har 28 %).
  - ***lamparciku*** larmar i alla fyra repliker. Det ska vara *lam-par-CI-ku*. *CI* är svagt i styrka, men ungefär dubbelt så långt som stavelserna före. Zosia har samma mönster, och *króliczku* i 064 mäter likadant. Troligen är det mätningen som luras av Julias svaga *i*.
  - *Ojej* och *Aha* larmar för att tonen går upp i utrop. *okrągłego* och *stodoły* har rätt stavelse längst.
- **Uttal, 2 röda:** *Cześć* (04) och *zjeść* (53). Slutljudet *ć* mäts som ett *t*. Samma sak händer i alla sju *Cześć* i 064, 065 och 077, och ibland med Zosia. Julias värden är sämre än Zosias, så 04 och 14 står med i listan nedan.

## Pauser i filmen

Repliktiderna i filmen stämmer med planen på 0,01 s när.

- **Mellan repliker:** kortast 0,9 s (42 → 43) och 1,0 s (48 → 49). Inget går ihop. Alla luckor är högst 0,8 s längre eller kortare än i den svenska filmen. De längsta är 10,2 s (26 → 27, sidan vänds) och 9,2 s (36 → 38, katterna dricker), och de är ungefär lika långa på svenska.
- **Inne i repliker:** mellan två meningar är det 0,1–0,4 s, oftast 0,2. Det är som på svenska, men kortare än på tyska (oftast 0,3–0,4). Snabbast känns troligen 03 *A to lamparcik! / Cześć, lamparciku!* (0,18 s) och 45 (0,19 s). Det är inget skäl till omtagning. Vill ni ha mer luft kan tystnaden förlängas i röstfilen utan ny inspelning.

## Djurläten

Whisper hittade inga svenska ord i katternas, kons eller leopardens läten. `mjau-gullig-1` och `-8`, som säger *hej*, används inte här. På de ljudlösaste filerna hittade whisper på textningsfraser på båda språken, så där säger provet inget.

- `mjau-gullig-5` (rad 05) hörs som *"Mer?"* eller *"Merk?"*. För en polack är det bara ett jam.
- Ett jam (`mjau-oj-2`, halv styrka) börjar i pausen i 44 och fortsätter under *Pa, pa, maluszki!*. Orden hörs ändå.

## Osäkert: be en polsktalande lyssna på

1. **03, 10, 45, 51** (0:10, 0:56, 4:19, 2:01): är betoningen *lam-par-CI-ku*?
2. **04 och 14** (0:18, 1:16): är *Cześć* tydligt, särskilt sista ljudet?
3. **52** (3:37): är betoningen *po-li-CZY-my*? Här är den stavelsen inte längre än de andra, så mätningen ger inget svar.
4. **53** (1:39): är *najpierw coś zjeść* tydligt, eller går det för fort?
5. **16** (1:30): låter *a dokąd to?* lekfullt? Sagt strängt kan det låta som en tillsägelse.

## Förslag till ordlistan

`ordlista.md` är inte ändrad. Båda granskningarna tycker:

- *lamparciku*: rätt och naturligt, bildat som *kotek → kotku*. "(osäker)" kan bytas mot "(grammatiken säker, uttalet inte avlyssnat)".
- Nya rader: ladan = *stodoła*, mjölka = *doić / wydoić krówkę*, hö = *sianko*, hage = *łąka*, kattens lilla skål = *miseczka*, stor skål = *miska*, kattungarna i tilltal = *maluszki*.
- *mleko* och *mleczko* får växla: *mleko* om mjölk i allmänhet, *mleczko* när katterna får den.
