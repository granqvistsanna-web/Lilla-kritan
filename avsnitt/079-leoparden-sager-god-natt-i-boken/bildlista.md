# 079 – bildlista (grind 2)

Rendera om från repots rot: `bash verktyg/rendera-plats.sh node avsnitt/079-leoparden-sager-god-natt-i-boken/grind2/p.mjs`. Alla sex på ett ark: [`grind2/p1-p2.jpg`](grind2/p1-p2.jpg).

## Prov (2026-12-17, dagsljus: kvällen är P3)

| Bild | Prov | Rad | Visar |
|---|---|---|---|
| `p1-kycklingen-i-hatten` | P1 | 16 | leoparden med kycklingen i halmhatten, hönan sitter med två kycklingar under vingen, halmbalen |
| `p1-narbild-hatten` | P1 | 17 | närbild: kycklingen sitter i hattens kulle, underdelen bakom bandet och brättet |
| `p2-grisen-sover` | P2 | 23–26 | grisen ligger och sover i halmen, höstacken bakom, pinnen i gräset |
| `p2-narbild-grisen` | P2 | 27–28 | närbild på grisen |
| `p2-lammet-sover` | P2 | 38 | lammet ligger med gosedjursleoparden |
| `p2-narbild-lammet` | P2 | 39 | närbild: lammet och den lilla leoparden |

## Så är de gjorda

- **Liggande djur** (`liggBild()` i `grind2/boken.js`): de godkända riggarna ur `assets/rekvisita/<djur>-fyra/`, inga nya bilder. Benen dras upp under kroppen, huvudet lutar ner 8–12°, slutna ögon som bågar. Hönan sitter med öppna ögon och har två kycklingar som tittar fram under vingen.
- **Kycklingen i hatten:** kycklingen ur 075 ritas in i leopardbilden, och hattens band och brätte ritas om ovanpå, så att den sitter *i* hatten. I scenen blir den ett eget lager.
- **Gosedjursleoparden** (046) med nallens kodansikte, sovande. Halmbädden är en platt halmbit (`hotuss`) under grisen, i stället för lerpölen.

## Kvar

- P3 (kvällsljuset med och utan lyktan) och P4 (nattpanoramat) när lyktan är vald.
- Hönan är liten i P1; i scenen står kameran närmare hönshuset.
- Inget är provat i rörelse: kycklingens hopp, grisens öga som öppnas, lammet som reser sig.
