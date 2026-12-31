# Plan för filmerna i pipelinen, 30 december

Skriven 30/12 kl. 12 på Sannas ord: *"make plan to work on videos in pipeline"*. Inget är startat. Bygger på feedbacksidan (grenen `data`), manusens statustabeller och filerna på datorn.

**Läget:** 98 kort under Att granska, 170 klara, 241 schemalagda. Uppladdningen sköts redan i sessionen *Uppladdning 30 dec* efter `uppladdningsplan-2026-12-30.md` och ingår inte här.

## 0. Före nästa rendering: disken
14 GB ledigt, och nattplanens gräns är 20 GB. `target-rust` är borttagen, så varje Rust-film byggs om och behöver ännu mer plats. Frigör plats först (skillen `stada-disk`).

## 1. Sanna granskar, i den här ordningen
| Ordning | Vad | Antal | Vad ett ja leder till |
|---|---|---|---|
| 1 | Slutfilmerna 091, 092, 094, 105, 109 (`-ny`) och miniatyrerna | 5 + 8 | uppladdning. 105 låser upp God natt-mixen, 091 och 094 Leka-mixen |
| 2 | Dinoland 2–7 | 6 | 2–6 är redan i 1080p. 7 behöver slutrendering |
| 3 | Kritans resa: 110, 120, 122, 123, 124, 126, 127, 129, 131, 132, 135, 136, 137 (134 efter steg 2) | 14 | slutrendering, sedan engelska, tyska och polska |
| 4 | 112, 115, 125 (114 efter steg 2) | 4 | slutrendering |
| 5 | ABC väska: K, S, T först, sedan B, D, F, G, H, L, M, N, P, R, V | 14 | K, S, T är i 1080p, resten behöver nytt slut och slutrendering |
| 6 | Spelen till städmixarna och kartorna till ländermixen | 6 | mixarna kan byggas |
| 7 | Engelska 092, 106, 107 | 3 | uppladdning på Tiny Crayon TV |
| 8 | Shorts, svenska 24 och engelska 11 | 35 | uppladdning |

Tre äldre stillbildskort ligger också kvar (`114-klocka`, `115-stillbild`, `116-provbilder`). Filmerna finns, så korten kan troligen arkiveras.

## 2. Rätta
- **114 Kaninens dag:** ombyggd efter Sannas sju anteckningar, ny film kl. 11.23. Kortet visar filmen från 01.21 och anteckningarna står som öppna. Kontrollera filmen, lägg upp den och bocka av.
- **134 London, fyra anteckningar:** husens storlek (1:30), teckningen (2:39), säg också *fish and chips* (2:45), teckningen (2:55). Den nya repliken kräver Sannas ja till inspelning.

## 3. Slutrendera det som fått ja
Kritans resa i omgångar per program, så att varje program byggs en gång: till och med 129, sedan 130–132, sedan 134–137. Vänta med 134–137 tills 134 är rättad. En film i taget genom `rendera-plats.sh`, jämför med den godkända förhandsvisningen.

## 4. Bygg nya filmer: två spår, en film i taget per spår
Alla har godkänt manus och inspelad röst.

| Ordning | Kritans resa | Papperet (samma form som 109) |
|---|---|---|
| 1 | **141 Polen:** bilder, drake och röst godkända, scenerna återstår | **133 Räven:** animatiken har gått igenom flera varv, scenen återstår |
| 2 | **119 Sydpolen:** djur och läten klara, scenerna återstår | **117 Tvärtom:** rörelserna godkända, animatik och scen återstår |
| 3 | **138 Australien, 139 Indien, 140 Kuba:** inga bilder än | **118 Elefanten:** nysljudet finns, animatik och scen återstår |

141 först: mest är klart, och ländermixen behöver Polen, Australien, Indien och Kuba.

## 5. Språk
- **Nya tagningar:** 046 de, 058 de, 063 pl, 092 de, 092 pl har rader som låter fel. Kräver Sannas ja.
- **Nya översättningar:** bara resor som fått ja i steg 1.

## 6. Vilar
079, 095, 096 och 102 (pågår sedan 17–19/12), Gissa bokstaven (fyra frågor till Sanna i `format/gissa-bokstaven.md`), 009, 010, 088, 100 en. Förslag: ta inte upp dem förrän 141 och 133 är klara.
