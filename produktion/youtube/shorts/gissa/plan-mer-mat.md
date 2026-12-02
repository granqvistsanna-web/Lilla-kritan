# Gissa teckningen – mer mat (förslag 2026-12-02)

Fortsättning på **Frukt och grönsaker** (päron, paprika, broccoli, majs, ananas, hallon, kiwi, morot, gurka). Tre omgångar, billigast först. Allt görs som hallon–gurka: liggande 16:9, `mjuk: true`, `teckning.js` + `forbered`, skuttar ut på `hopp-mjuk`, samma intro, hmm, fråga, 4 s paus och hej då. Malins svar och saga i **en tagning per omgång** (Eleven v4, API), delad i pauserna. Ingen ny musik.

Ordningen i varje teckning: först det som kan vara flera saker, sedan ledtrådar, sist det som avslöjar. Frågan (`fragaFore`) kommer före det sista.

## Omgång A – bilderna finns redan (ingen bildkostnad)

**Byggd 2026-12-02:** `apelsin/`, `banan/`, `citron/`, `druvor/`, `artskida/`. Konturerna mäts ur urklippen med `bilder/mat-a/spara-konturer.py` (druvorna med Hough-cirklar, ärtorna ur `artskida-arta-1…3`). Malins tagning i `produktion/ljud-original/roster/gissa-teckningen/frukt-och-gronsaker/`. Filmerna liggande, på feedbacksidan som `gissa-<ord>`.

Urklippen ligger i `assets/rekvisita/`, så tecknaren ritas direkt på bilden (`gissa.ruta`, "Existing image first" i skillen). Kostar bara tio repliker.

| Sak | Bild | Ritordning (fråga före **fet**) | Svar | Saga | Blir levande |
|---|---|---|---|---|---|
| apelsin | `apelsin/cut/apelsin.png` (har kontur) | rund kontur → orange fyllning → små prickar i skalet → **litet grönt blad och fäste** | En apelsin! | Apelsinen är rund. | rullar ut (`studsa`, `rull`), som äpplet |
| banan | `banan/cut/banan-ligger.png` | lång båge → gul fyllning → **brun topp och spets** | En banan! | Bananen är gul. | skuttar ut |
| citron | `citron/cut/citron.png` | oval → gul fyllning → **spetsiga små ändar** | En citron! | Citronen är sur. | skuttar ut, lite skakig landning |
| vindruvor | `druvor/cut/druvor.png` | två ringar → fler ringar i en klase → lila fyllning → **stjälk högst upp** | Vindruvor! | Vindruvorna sitter ihop. | skuttar ut |
| ärtskida | `artskida/cut/` | lång grön båge → fyllning → **tre runda ärtor i rad** | En ärtskida! | Ärtorna ligger i rad. | skuttar ut (eller ärtorna hoppar ur, om det är lätt att bygga) |

## Omgång B – nya grönsaker och bär (5 nya bilder)

**Status 2026-12-02:** Malins tio repliker är inspelade och ligger som `svar.m4a`/`saga.m4a` i `tomat/`, `potatis/`, `jordgubbe/`, `melon/` och `svamp/` (tagning i `produktion/ljud-original/roster/gissa-teckningen/frukt-och-gronsaker/`). Bilderna gjordes i Flow samma dag (Nano Banana Pro, 0 krediter), klipptes med `bilder/mat-b/klipp.py` och mättes med `bilder/mat-b/spara-konturer.py` (potatisens ögon, jordgubbens frön och melonens kärnor mäts ur bilden). Filmerna är byggda, liggande, och ligger på feedbacksidan som `gissa-<ord>`. Prompterna (Nano Banana Pro, 1:1, `apelsin.png` som stilreferens, ljusgrå bakgrund, klipps med `cutout.py`) står i `bilder/mat-b/prompter.md`.

Bilderna görs först och visas för Sanna, i samma prompt som hallon och kiwi (`frukt-och-gronsaker/bilder/README.md`), sedan ritas strecken efter bilden.

| Sak | Ritordning (fråga före **fet**) | Svar | Saga |
|---|---|---|---|
| tomat | rund kontur → röd fyllning → **grön stjärna överst** | En tomat! | Tomaten är röd. |
| potatis | knölig oval → ljusbrun fyllning → **små mörka ögon i skalet** | En potatis! | Potatisen växer i jorden. |
| jordgubbe | rundad trekant → röd fyllning → **små gula frön och grön krona** | En jordgubbe! | Jordgubben är söt. |
| melonbit | halvcirkel → röd fyllning → **grönt skal och svarta kärnor** | En melon! | Melonen är saftig. |
| svamp | vit fot → ljusbrun fyllning → **rundad hatt överst** (en vanlig brun svamp, inga prickar) | En svamp! | Svampen växer i skogen. |

## Omgång C – ett nytt tema: Frukosten

**Byggd 2026-12-02** i `frukost/` (se `frukost/README.md`). Smörgåsens saga blev "Smörgåsen har smör." (bilden har smör, inte ost).

Mat som barnet äter, inte bara råvaror. Spellista `Gissa teckningen – Frukosten`. Fyra av bilderna finns redan.

| Sak | Bild | Svar | Saga |
|---|---|---|---|
| smörgås | `smorgas/cut/smorgas-ligger.png` | En smörgås! | Smörgåsen har ost. |
| mjölkglas | `mjolkglas/cut/` (glas + mjölk i lager: mjölken kan fyllas på sist) | Ett glas mjölk! | Mjölken är vit. |
| gröt | `risgrynsgrot/cut/risgrynsgrot.png` | Gröt! | Gröten är varm. |
| kanelbulle | `kanelbulle/cut/kanelbulle-v1.png` | En kanelbulle! | Bullen är snurrig. |
| ägg (ny bild) | – | Ett ägg! | Ägget är vitt. |

Glaset, gröten och bullen hoppar inte ut (de står på bordet): de tonas bort efter en egen liten rörelse (mjölken skvalpar, ånga från gröten). Det behöver en ny `liv`-typ eller `gunga` med bara mjölken i `del`.

## Repliker, Malin / Eleven v4 (omgång A)

En tagning, raderna åtskilda med `...`:

```text
[happy] En apelsin! ... [warm] Apelsinen är rund. ... [happy] En banan! ... [warm] Bananen är gul. ... [happy] En citron! ... [warm] Citronen är sur. ... [happy] Vindruvor! ... [warm] Vindruvorna sitter ihop. ... [happy] En ärtskida! ... [warm] Ärtorna ligger i rad.
```

## Kostnad och ordning

1. **A:** tio repliker (ca 180 tecken i ElevenLabs), inga bilder. Klart för feedbacksidan samma dag.
2. **B:** fem bilder + tio repliker.
3. **C:** en bild + tio repliker + en ny rörelse för det som står kvar på bordet.

Efter A har temat 14 filmer, så det räcker till en samling (alla i rad, sedan tre bredvid varandra: *"Var är bananen?"*).
