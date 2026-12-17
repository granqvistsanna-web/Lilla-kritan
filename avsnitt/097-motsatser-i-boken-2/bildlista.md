# 097 – bildlista (grind 2, föreslagen 2026-12-17)

**Inget är nytt.** Alla bilder finns, och båda kritans teckningar har redan sina konturer. Ingen Flow-bild behövs.

## Saker

| Sak | Fil | Status |
|---|---|---|
| **Solen**, kritans första teckning | `produktion/three-rum/popupbok/bilder/sol-bok.png` (skivan `sol-bok-skiva.png`, strålarna `sol-bok-stralar.png`), konturen `sol-bok-kontur.json` (062) | finns, kontur finns |
| **Glassen**, kritans andra teckning | `glass-rosa`: `assets/rekvisita/glass-rosa/cut/glass-rosa.png` (tunn kant, 252 × 427), konturen `cut/glass-rosa-kontur.json` med detaljstrecken (skarven och våffelmönstret) | finns, kontur finns (manuset trodde att den var ny) |
| Rutschkanan | `rutschkana-gul` (091), konturen `rutschkana-gul-kontur.json` | finns |
| Sandlådan | `sandlada` (091) | finns |
| Himlen, kullarna, molnen, staketet | `popupbok/bilder/` (`himmel.png`, `kulle-*.png`, `moln-*.png`, `staket.png`), 091:s uppslag | finns |
| Gräsplätten | kod (091) | kod |
| Värmeflimret över sanden, varmare ljus | kod | kod |
| Frostångan från glassen | kod | kod |
| Skuggan under rutschkanan | kod | kod |
| Sanden som yr när kycklingen landar och skakar sig | kod | kod |

**Obs, glassen:** använd `glass-rosa/cut/glass-rosa.png`, inte `popupbok/bilder/glass.png`. Den i popupboken är den gamla med tjock vit kant (samma som `original/glass-rosa-cut-tjock-kant.png`). Konturen är gjord på den tunna, i samma storlek.

## Figurer

| Figur | Fil | Status |
|---|---|---|
| Elefanten | `elefanten-elsa`, v2-riggen i `assets/karaktarer/elefanten-elsa/premium/` (`elsa-rigg.json`, öronen egna delar, snabeln egen kontur) | finns, låst ✅ |
| Kycklingen | `kycklingen-pip`, v2-riggen i `assets/karaktarer/kycklingen-pip/premium/` (`pip-rigg.json`, tofsen egen del) | finns, referensarket inte godkänt (samma fråga som 096) |

### Nya poser (kod, inga bilder)

| Pose | Hur |
|---|---|
| Elefanten fläktar med öronen | öronen vrids fram och tillbaka runt sina vridpunkter, ca 2 gånger/s, kroppen stilla |
| Elefanten springer | 086:s hopp kortare och lägre, lugnt studsigt |
| Elefanten smakar med snabeln | snabeln böjs fram mot glassen, rör den inte (*inget går genom något*) |
| Kycklingen flämtar | `mun` öppen och stängd i takt, vingarna lite ut |
| Kycklingen ryser | snabb skakning i kroppen 0,4 s, tofsen reser sig (`oron` upp), stora ögon |
| Kycklingen håller glassen | glasskortet ligger **på** vingen, framför kroppen, som tassarna håller saker i de andra böckerna |
| Kycklingen springer och går | små snabba steg / långsam vickande gång, lk-figurens `rorelse('ga')` i två tempon |
| Kycklingen på rutschkanan | klättrar upp och åker ner längs kanans ovansida (mäts ur urklippet, som 096) |
| Stor och liten | 086:s *stor* (armarna upp) och *liten* (hukar), kycklingen hoppar upp **på** elefantens huvud |

## Delas med 096

Samma uppslag (091:s lekplats), samma rutschkana och sandlåda och samma två riggar. Allt som görs för 096 i grind 2 (elefantens storlek bredvid kycklingen, kycklingen på rutschkanan, kycklingen på huvudet) används rakt av här. Det enda 097 har för sig är solen och glassen, som båda finns. 096:s hink och handduk behövs inte här.

## Prompt

Ingen. Inga nya bilder.
