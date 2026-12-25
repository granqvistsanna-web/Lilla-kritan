# Knäprovet: posen med ägget hos rosa dinon

Mått ur `kna-prov.js` (stillbilder i `stills/kna-prov/`, 25/12). film.js är inte ändrad härifrån.
film.js har i dag en tidigare version av posen (`RPS = [0.3, -0.2, -1.5, 0.9, 0.13]`). Med den blir bakfoten taggig och framfoten tippar på hälen. Det här är den färdiga.

## Benen (radianer, samma `vrid` som i `rosaS`)

| Del | Vinkel | I film.js nu |
|---|---|---|
| lutning (`RPS[0]`) | 0,3 | 0,3 |
| framben, `RPS[1]` | **−0,45** | −0,2 |
| bakben, `RPS[2]` | −1,5 | −1,5 |
| bakfot, `RPS[3]` | **1,8** (platt fot) | 0,9 |
| svans, `RPS[4]` | 0,13 | 0,13 |
| framtassarna isär, `UTAT` | 0,4 | 0,4 |
| framfot, **ny rad** | **0,75** (platt fot) | saknas |

    const RPS = [0.3, -0.45, -1.5, 1.8, 0.13], UTAT = 0.4
    // ny, i rosaS bredvid de andra benen:
    for (const n of ['frontLwr.L', 'frontLwr.R']) vrid(n, 0.75 * k, 0, 0);

## Kroppen och ägget

- Kroppen lutas `-0.3` runt x och sänks tills lägsta punkten ligger 1,2 cm över marken, som `rosaS` redan gör. y blir då −0,033.
- Ägget ska gå **2 cm** in mot magens främsta punkt, inte 10: `az` 0,02 i `SITTZ` (förvalet i film.js är 0,1; tecknet är omvänt mot `az` i kna-prov.js).
- Med 72 cm högt ägg ligger äggets mitt 0,642 m framför kroppens nollpunkt.
- Tassen ligger inte längre framför ägget. Ägget vilar mot bröstet, strax framför platta tassar.

## Huvudet: "blir ett bo"

| Ägg | `agg` | `nick` (`NIB`) | kropp in i ägget, som mest |
|---|---|---|---|
| 54 cm | 0,27 | 68 (mätt med ägget 5 cm in) | 1,5 cm |
| **72 cm** | **0,36** | **38** | 1,3 cm |

`vand: 14`, `UT.glad = 1`. `NIB = 70` går in i det större ägget. Måtten gäller `vand` 14, film.js har 26: mät om där.

## Större ägg

**Beslutat av Sanna 25/12: 72 cm** ("bigger eggs", sedan "Ja, 72 cm" på frågan om äggen ska vara 72 cm höga i filmen). 88 cm (`agg` 0,44) provades: äggen skymmer varandra i boet.

- `agg` 0,36 och `bz` 0,55 (annars står de tre för tätt i boet).
- Kontrollera om i filmen: nosens puttar, mammans näbb, vingen i backen, kritans äggkontur, kameran på boet (provet har 2,4 m bildhöjd, `BOK` 2,0).

## Inte provat

- Rörelsen: `k` mellan 0 och 1, när hon sätter sig och reser sig.
- Scenerna ska vara i profil. Snett framifrån (−0,75) ritas tass och ägg i fel ordning.
- Repliken "Rakt ner i rosa dinons knä!" stämmer sämre nu, eftersom ägget ligger mot bröstet. Förslag: "Rakt ner till rosa dinon!"
