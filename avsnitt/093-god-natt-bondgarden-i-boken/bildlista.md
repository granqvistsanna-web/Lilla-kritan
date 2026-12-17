# 093 – bildlista (grind 2)

Alla stillbilder: [`grind2/stillbilder.jpg`](grind2/stillbilder.jpg). Rendera om från repots rot: `bash verktyg/rendera-plats.sh node avsnitt/093-god-natt-bondgarden-i-boken/grind2/p.mjs`. Sovproven: `python3 avsnitt/093-god-natt-bondgarden-i-boken/grind2/p1_sovande.py`.

## Saker

| Sak | Fil | Status |
|---|---|---|
| **Lampan på stolpen** (en vid varje djur, kritan släcker den) | [`rekvisita/lampa-stolpe.md`](../../rekvisita/lampa-stolpe.md), `assets/rekvisita/lampa-stolpe/cut/lampa-stolpe.png` | **ny**, ✅ tagning 1 vald av Sanna 2026-12-17 ([`jamforelse.jpg`](../../assets/rekvisita/lampa-stolpe/original/jamforelse.jpg)) |
| **Sovande kon, grisen och lammet** | `grind2/kort/<djur>-sover.png` ur 075:s riggar (`assets/rekvisita/<djur>-fyra/`), prov P1 | **ny** i kod, inga nya bilder. ✅ **läge A** (benen under kroppen) valt av Sanna 2026-12-17 |
| Ladugården med det runda fönstret, staketet, träden, traktorn, halmbalen, hinken | 075:s uppslag 6 (`avsnitt/075-…/storyboard/uppslaget.js`), utan hönan | finns |
| Månen | `assets/rekvisita/manen/cut/manen.png`, på pärmens insida där solen var | finns |
| Stjärnorna (fem), lampornas sken, fönstrets sken, traktorns lampor, det släckta glaset | kod (`grind2/boken.js`) | kod |
| Pärmen | nattblå `#2F3A6B` med månen i siluett | kod |

## Proven

| Prov | Bild | Visar |
|---|---|---|
| **P1 sovande** | [`grind2/p1-sovande.jpg`](grind2/p1-sovande.jpg) | stående (075) bredvid två liggande lägen: **A** benen under kroppen, **B** hovarna syns. Kroppen sänkt till marken, huvudet lite ner, öronen lite ner, ögonen slutna (en båge nedåt). Förslag: **A** |
| **P2 kvällsljuset** | stillbild 1, 3, 4, 6, 7, 9 | himlen och hela gården ett steg mörkare och blåare per god natt, steg 0 till 5. Natten är nattblå, aldrig svart, med månen och stjärnorna |
| **P3 kritan släcker** | stillbild 5 | kritan vid lyktans glas. I scenen färgar den glaset nattblått inifrån och ut, och skenet tonas bort |

## Stillbilder i boken

| Bild | Rad | Steg | Visar |
|---|---|---|---|
| 1 | 02–04 | 0 | helbild i kvällsljus, alla lampor och fönstret tända, djuren står |
| 2 | 06 | 0 | traktorn med lamporna tända |
| 3 | 09 | 1 | traktorn släckt, första stjärnan |
| 4 | 12 | 1 | kon ligger, lyktan lyser |
| 5 | 13a · **P3** | 1 | kritan vid kons lykta |
| 6 | 16 | 3 | grisen sover, lyktan släckt |
| 7 | 19–20 | 4 | lammet ligger intill kon |
| 8 | 21 | 4 | ladugården, bara fönstret lyser |
| 9 | 24–30 | 5 | helbild, alla sover, fem stjärnor och månen |

## Ändrat mot manuset

- **Gården är 075:s uppslag 6** (ladugården i mitten, traktorn till vänster bakom kon, grisen, lammet), så att inga nya landskapskort behövs. Hönan är borta.
- **Lammet lägger sig framför kon,** inte bredvid, annars skymmer grisen det.
- **Lamporna är lyktor på stolpar** (tagning 1), inte hängande i luften.
- **Traktorns sken** sitter mitt på traktorn och är grönaktigt i stillbilderna; strålkastarna placeras och färgas i scenen. I traktorbilderna skymmer kon, kameran för stopp 1 sätts i animatiken.

## Kvar till scenen

- Djuren är platta kort här. I scenen ligger riggarna ner med en mjuk rörelse och andas.
- Kritans färgning av glaset och skenet som tonas bort provas i rörelse i grind 6.
