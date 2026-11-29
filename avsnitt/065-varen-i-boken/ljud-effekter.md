# 065 – ljudeffekter (grind 4)

**Inga nya ljud** (som 062 och 060: befintliga ljud räcker). Musens röst är familjen från 034 (`mus-*`, röstläge, inte de gamla fågelliknande `mus-pip`), se [`034/ljud-effekter.md`](../034-musen-pyntar-granen/ljud-effekter.md) och [`kanslor.md`](../../assets/ljud/effekter/kanslor.md). Förvåningen lånas från kompisljuden (`oj-oj`, `ooh`), eftersom musen saknar ett eget *oj*.

Provlyssning: [`ljud/provlyssna-mus.m4a`](ljud/provlyssna-mus.m4a), musens svar i radordning, 1 s tystnad efter varje, sedan alternativen:

```
  0.0 s  06 hej  mus-hej-1
  2.0 s  06b förtjust  mus-fortjust-3
  3.8 s  08 nyfiken  mus-nyfiken-3
  5.3 s  08b pratar  mus-pratar-3
  7.1 s  10 förtjust  mus-fortjust-1
  8.9 s  11 glatt  mus-hej-3
 10.9 s  12 förvånad  oj-oj-1
 12.5 s  12b fniss  mus-fniss-4
 16.3 s  13 glatt  mus-fortjust-2
 18.1 s  15b glatt  mus-hej-2
 20.1 s  16 frågande  mus-nyfiken-1
 21.6 s  18 förtjust  mus-fortjust-3
 23.3 s  20 förtjust  mus-fortjust-4
 25.0 s  20b mysig  mus-suck-2
 27.4 s  22 nyfiken  mus-nyfiken-3
 28.9 s  23 förvånad  ooh-1
 31.3 s  23b fniss  mus-fniss-kort-1
 33.0 s  24b förtjust  mus-fortjust-1
 34.8 s  24d pratar  mus-pratar-1
 36.6 s  25 mysig suck  mus-suck-1
 39.0 s  26 hej då  mus-hejda-1
 40.9 s  27 hej då  mus-hejda-3
 42.9 s  ALT förvånad  oj-oj-2
 44.6 s  ALT förvånad  oj-oj-3
 46.1 s  ALT förvånad  ooh-2
 48.5 s  VATTEN porl  porl-1
 51.1 s  VATTEN regn-droppar  regn-droppar-1
 57.5 s  VATTEN regn-droppar  regn-droppar-2
 66.5 s  VATTEN fötterna droppar  droppar-1
 67.8 s  FAGEL  fagel-pip-1
 69.2 s  FAGEL  fagel-pip-2
 70.5 s  FAGEL  fagel-pip-3
```

## Musens svar per rad (godkänt av Sanna 2026-11-27, *"Ta dina förslag"*)

Aldrig samma fil två gånger i rad. Förtjust varvas mellan tagning 1–4.

| Rad | Malin | Känsla | Ljud |
|---|---|---|---|
| 06 | Hej, musen! Hej, hej! | hej | `mus-hej-1` |
| 06b | Tycker du om blommorna? *(paus)* | förtjust | `mus-fortjust-3` |
| 08 | De är törstiga. | nyfiken, lite orolig | `mus-nyfiken-3` |
| 08b | Hm … vad gör vi nu? *(paus)* | pratar | `mus-pratar-3` |
| 10 | En vattenkanna! Varsågod, musen. | förtjust | `mus-fortjust-1` |
| 11 | Tack, kritan! | glatt pip | `mus-hej-3` |
| 12 | Oj! Vatten på fötterna! | förvånad | `oj-oj-1` |
| 12b | Ha ha, blöta fötter! | långt fniss | `mus-fniss-4` |
| 13 | Ska du vattna blommorna? *(paus)* | glatt pip, nick | `mus-fortjust-2` |
| 15b | Den gula. Två! | glatt pip | `mus-hej-2` |
| 16 | En blomma hänger fortfarande ner. | frågande | `mus-nyfiken-1` |
| 18 | Ja, den lila! | förtjust | `mus-fortjust-3` |
| 20 | En, två, tre. … | förtjust (med `klapp`) | `mus-fortjust-4` |
| 20b | Vatten och sol. … | mysigt pip | `mus-suck-2` |
| 22 | En fjäril! | nyfiken | `mus-nyfiken-3` |
| 23 | Fjärilen sitter på huvudet! | förvånad | `ooh-1` |
| 23b | Ha ha, det kittlas! | kort fniss | `mus-fniss-kort-1` |
| 24b | Ett fågelbo! | förtjust | `mus-fortjust-1` |
| 24d | På våren lägger fåglarna ägg. | pratar (mysigt) | `mus-pratar-1` |
| 25 | Var det en fin vårdag, musen? *(paus)* | mysig suck | `mus-suck-1` |
| 26 | Hej då, musen! | hej då | `mus-hejda-1` |
| 27 | Hej då! Vi ses snart! | hej då | `mus-hejda-3` |

## Effekterna

| Ljud | Fil | Rader |
|---|---|---|
| vattnandet (*"Vattna, vattna"*) | **förslag `regn-droppar-1`** (en båge av droppar på blomman), lågt. Alternativ: `porl-1` (mycket tyst porl, 1,6 s) | 14, 15, 19 |
| dropparna på fötterna | `droppar-1`, 3 st i följd | 12 |
| ungarna i boet (Sanna 28/11) | `knack`, `knaster`, `pop`, `fagelunge-pip-1..3` (ljusare `fagel-pip`, CC0), `vingflax`, `slurp` | 24e, 24f2, 24g, 26d |
| fågeln i trädet | `fagel-pip-1` (CC0; inte 5, den kräver kredit) | 24, 24d, 26d |
| matta | `fagelkvitter-1` lågt under hela scenen | hela |
| övriga | `pop`, `prassel-tyg`, `glimt`, `glitter`, `tindra`, `krita-ritar`, `landa-mjuk`, `swoosh`, `klapp` som i manuset | – |
