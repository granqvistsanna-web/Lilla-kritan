# 096 – bildlista (grind 2, ✅ godkänd av Sanna 2026-12-17: *"Approve, try A"*)

**Ingen ny sak behövs.** Allt finns eller ritas i kod. Två saker byts mot manuset (hinken och handduken, se nedan), och en ny bild är **valfri**: elefantens lyfta snabel, om sprutet i kod inte räcker.

## Saker

| Sak | Fil | Status |
|---|---|---|
| **Hinken**, kritans första teckning | `hink-bla` (`assets/rekvisita/hink-bla/cut/hink-bla.png`) | finns, **konturen finns också** (`hink-bla-kontur.json`, tre drag, gjord för 050). Kanten 0,9 %, ingen `-tunn` behövs |
| **Handduken**, kritans andra teckning | `handduk` rutig rosa utan knopp (`assets/rekvisita/handduk/cut/handduk-rutig-utan-knopp-tunn.png`, 054) | finns, kontur ny ur alfan (`verktyg/kontur.py`) |
| Rutschkanan | `rutschkana-gul` (`cut/rutschkana-gul.png`, kontur finns) | finns |
| Sandlådan | `sandlada` (`cut/sandlada.png`) | finns |
| Himlen, kullarna, solen, molnen, staketet, gräsplätten | 091:s uppslag (`produktion/three-rum/popupbok/bilder/`) | finns när 091 är klart |
| Hinkens insida, sanden i hinken, vattnet, sprutet, dropparna | kod | kod |
| **Sandkakan** | kod: hinkens alfa upp och ner i sandens färg (`popupbok/bilder/sand.png` som textur) | kod, så den har hinkens form |
| Burriga fjädrar | kod: några korta kritstreck runt kycklingen som tonas bort | kod |

### Hinken: `hink-bla` i stället för `popupbok/bilder/hink.png`

Manuset nämner `hink.png`, men den är röd med en **gul spade i**, så den ser aldrig tom ut, och den har ingen kontur. `hink-bla` är tom, blå som pärmen (öppet 7), har handtag och har redan en kontur i tre drag. Kritan ritar `ritBana(K.drag)` som i 050.

Hinken syns från sidan, så öppningen är en **ellips i kod** ovanpå kantbandet (som 100 gör med `hink-gul`):
- **Tom:** ellipsen mörkblå (insidan), kycklingen tittar ner i den.
- **Full med sand:** en sandhög i kod som växer upp över kanten i tre skyfflar.
- **Full med vatten:** en ljusblå vattenyta i ellipsen med glitter, som stiger till kanten.

### Handduken: rosa rutig i stället för den gula

Den gula hopvikta handduken (`handduk-v1.jpeg`, 018) är inte urklippt, och den är **gul som kycklingen**, så handduken försvinner mot fjädrarna när kycklingen torkar sig. Den rosa rutiga (054, utan krokens knopp, 10 px kant) syns mot både den gula kycklingen och den gråblå elefanten och har redan torkat lammet i 054. Konturen görs ur alfan och får 2–3 detaljstreck för rutorna (*teckningen-som-bilden*).

## Figurer och poser

| Figur | Fil | Status |
|---|---|---|
| Elefanten | `elefanten-elsa` v2-rigg (`premium/elsa-rigg.json`) | finns, låst ✅ |
| Kycklingen | `kycklingen-pip` v2-rigg (`premium/pip-rigg.json`) | finns, referensarket inte godkänt (öppet 3) |
| **Kycklingen torkar sig** | kod: vingarna gnuggar, handduken ligger **mot** fjädrarna (aldrig inne i dem) | kod, ingen ny bild |
| **Kycklingen på elefantens huvud** | kod, som 086 | kod |
| **Elefanten sprutar** | se nedan | A i kod, B valfri ny bild |

### Elefanten sprutar (öppet 4)

Snabeln är kritlinjer inne i kroppens siluett (`elsa-nos.png`), så den kan inte lyftas utan en ny bild.

- **A (förslag, prova först):** snabeln står kvar. Elefanten lutar huvudet bakåt, och vattnet kommer i en båge ur snabelns spets (kod). Ingen ny bild, Elsas låsta konst rörs inte.
- **B (bara om A ser fel ut, och bara efter Sannas ja, eftersom Elsa är låst):** en **ny del**, snabeln lyft uppåt ut ur siluetten, gjord som en Flow-redigering av `elsa-forsta-b.jpg`. Den läggs som ett eget kort över `elsa-body-tom.png` och byts in bara när hon sprutar. Allt annat i Elsa är oförändrat.

Prompt för B (Flow, Nano Banana 3, bild 1 = `premium/original/elsa-forsta-b.jpg`, 1:1):

```prompt
Edit Image 1. Keep the little elephant EXACTLY the same: same round egg-shaped grey-blue body (#9FB3C8), same position and size in the frame, same big round ears with pink insides, same arms and legs with pale toenails, same tail with its tuft, same eyes, pink cheeks and small smile, same flat wax-crayon texture with fine paper grain, same thick clean even white sticker border, same pure white background. ONLY change the trunk: instead of hanging down on the face, the short trunk now curves UP and OUT from the middle of the face, like a little elephant about to spray water, the tip pointing up and to the right above the head, a soft rounded tip with a small open end. The raised trunk is drawn in the same grey-blue crayon with the same few soft wrinkle lines, stays short and chubby, and has the same thick white sticker border all around where it leaves the body. No water, no droplets, no shading, no 3D, no outline, no shadow, no ground, no text.
```

Leverans för B: tagningarna i `assets/karaktarer/elefanten-elsa/premium/original/elsa-snabel-upp-*.jpg`. Den valda lyfts till `cut/elsa-snabel-upp.png` med en lång rot in i kroppen (*langa-rotter*) och samma kant (10 px). Raden läggs till i `karaktarer/elefanten-elsa.md` tillsammans med Sanna.

## Kritans två teckningar

1. **Hinken:** `hink-bla-kontur.json`, finns.
2. **Handduken:** `assets/rekvisita/handduk/cut/handduk-rutig-utan-knopp-kontur.json` (gjord 2026-12-17, `--krymp 8 --mitt`, 175 stödpunkter, bbox [13, 65, 513, 956], mitt [269, 764]). Ytterkonturen; 2–3 rutstreck läggs till som egna `drag` i grind 5.

Båda fylls i inifrån enligt `kritan-ritar`.

## Delas med 097 Motsatser i boken 2

- **Uppslaget** (091:s lekplats med sandlådan och rutschkanan) och **båda riggarna** är desamma. Elefantens storlek mot kycklingen (öppet 2) bestäms en gång för båda.
- **Snabeln (B)**: i 097 rad 15 får elefanten smaka glassen med snabeln. Görs B här, kan 097 använda samma del.
- **Konturerna** görs med samma verktyg: 097 behöver glassens kontur (`popupbok/bilder/glass.png`), 096 handdukens.
- Vatten och droppar i kod (096) kan återanvändas för frostångan och värmeflimret i 097, i samma kod-stil.
