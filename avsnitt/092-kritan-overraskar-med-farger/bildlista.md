# Bildlista – Avsnitt 092 Kritan överraskar med färger

Grind 2. Allt utom ritytan finns redan. Inget görs förrän Sanna har valt.

| # | Typ | Vad | Ny? | Klar |
|---|---|---|---|---|
| 1 | Titelkort | Avsnitt 92 · Kritan överraskar med färger, liten bild: regnbågen eller äpplet | ny text | ☐ |
| 2 | Plats | enkelt rum i kod: ljusblå vägg `#CFE5F4`, vitt golv från y 820 (Sanna 2026-12-17) | i koden | ✅ |
| 3 | Rityta | ett stort ritpapper fasttejpat på väggen (krämvitt, äggets blad ljusblått), ritas i kod och räknas som pynt. Sanna 2026-12-17: *"Papper på väggen"* | kod | ☐ |
| 4 | Sak | regnbåge, fem kritfärgade band i kod med vit kant | kod | ☐ |
| 5 | Pose | kaninen kramar nallen | ny pose | ☐ |
| 6 | Konturer | `kontur.json` finns för alla nio: äpplet (v3), bananen (v2), moroten, hinken, glassen, druvorna och snögubben. grodan (`groda-abc`) och nallen (`nalle-v2-ljus-tunn-kontur.json`, gjord 2026-12-17) finns nu också. Detaljstreck mäts ur bilderna för alla nio | delvis | ☐ |
| 7 | Klistermärken | nio färgklickar (plattan i färgen) + siffrorna 1–3 till druvorna | kod | ☐ |

## Saker (finns)
| Färg | Fil |
|---|---|
| röd | `assets/rekvisita/applet-rott/cut/applet-rott-v3-tunn.png` |
| gul | `assets/rekvisita/banan/cut/banan-v2-tunn.png` |
| grön | `assets/rekvisita/groda-abc/cut/groda-abc.png` (ögat och munnen i kod, som i ABC; `groda-gron` gick inte att känna igen som kontur) |
| orange | `assets/rekvisita/morot/cut/morot.png` |
| blå | `assets/rekvisita/hink-bla/cut/hink-bla.png` |
| rosa | `assets/rekvisita/glass-rosa/cut/glass-rosa.png` |
| lila | `assets/rekvisita/druvor/cut/druvor-tunn.png` |
| brun | `assets/rekvisita/nalle/cut/nalle-v2-ljus-tunn.png` (den som används mest i andra avsnitt) |
| vit | `assets/rekvisita/agg-abc/cut/agg-abc.png` (snögubben bytt 17/12) |

Mät kanten på varje urklipp (ca 1 % av höjden, `tunn_kant.py`) innan de går in i scenen.

## Kamerainställningar (max 6)
1. Helbild: kaninen till vänster, ritytan till höger
2. Detalj: ritytan (kritan ritar, pauserna)
3. Halvnära: kaninen och saken
4. Närbild: kaninens ansikte (reaktionerna)
5. Klistermärkesraden (Minns du?)
6. Helbild med alla saker runt kaninen (regnbågen och hej då)

## Grind 2 – att se upp med
- Kontrollarket: `grind2/saker.jpg` (`saker.html`). Konturen till vänster, bilden till höger.
- **Hinken** saknar handtaget i konturen: handtaget blir ett av detaljstrecken, annars ser den ut som en kruka.
- **Glassen** är liten (252 × 427 px) och blir något uppskalad i detaljbilden (40–60 % av höjden). Syns den suddig i förhandsvisningen: skala upp med Flow eller håll den på ca 40 %.
- **Grodan** tittar åt vänster, mot kaninen. Ögat och munnen ritas i kod (som i ABC G).
- **Ansikten (Sanna 2026-12-17: *"add eye to frog and teddy and other with faces"*):** grodan får öga och mun i kod som i ABC G (`ogon`/`smil` i `produktion/youtube/alfabet/abc-g-recept-3/index.html`), nallen ansiktet ur `nalleBild()` i `avsnitt/026-zebran-gar-och-lagger-sig/scener/sovrummet/rum.js` (som 016). Ögonen blinkar lugnt. Snögubben har redan ögon och mun i bilden; de andra sakerna har inga ansikten. Ansiktet syns när bilden fyllts i, inte i konturen.
