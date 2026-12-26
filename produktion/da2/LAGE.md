# Dinoland: läget 26/12 (för nästa session)

Inget renderas. Sanna har pausat renderingen (`/tmp/lk-render-paus`): starta inget förrän Sanna säger till. Koden är committad (`68b73c15c`, `b2b8fc43c`, `9027bf45d`, `ec9bca891`), inte pushad av den här sessionen.

## Sannas önskemål

1. Sju punkter på Dinoland 6 (feedbacksidan, `dinoland-6-dal`). Sanna såg en stum provfilm (`god-natt-dinon/prov-sju-punkter.mp4`, bara lokalt) och svarade *"Ja, lägg upp"*.
2. *"commit and add intro to all videos dinoland"*, *"but ofc also the title in the intro"*: nya introt J5 med "Dinoland" och "Avsnitt N" på alla filmer.

## Rättat i kod, kollat i stillbilder, INTE renderat

| Feedback-id | Punkt | Rättat i |
|---|---|---|
| `qk03p8r1ofmy47yfuf` | ploppljuden bort, trollsländan flyger in utifrån | `god-natt-dinon/film.js`, `intro/lager.js` (`troll-5`) |
| `jma0w40pbsmy47ywlo` | 0:04 flygödlan tittar ner på ordet | `intro/lager.js` (`flyg-5`, `NED`) |
| `57gncx5jdjmy480mch` | 0:28 mer rörelse när gräset samlas | `film.js` (`knuff`, `gaR` med `rot`) |
| `88ga7o66xomy47zqqm` | 0:37 ansiktet mot kameran | `film.js` (`MOTK`, `motOss`) |
| `jwwi2qra5vmy4818re` | 0:56 mjukare klipp (nu 1:00,8) | `film.js` (`PLR`, `PLL`, `framRikt`), `plats.js` |
| `l9rpmkyu81my482wrq` | 2:08 tänderna i gäspningen (nu ca 2:12) | `saker.js` (`MUN6`, `ansR`) |
| `bz2euazac7my483zya` | 2:49 tänderna när hon ligger (nu ca 2:54) | `saker.js` (`MUN6`) |

Ploppen är borta ur koden i avsnitt 1–6. Kapitlen i `god-natt-dinon/youtube.md` är flyttade (filmen är 4,35 s längre, ca 3:28). Detaljer: sist i `god-natt-dinon/README.md` och `intro/README.md`.

## Kvar att rendera: ett enda köjobb

```bash
bash verktyg/rendera-plats.sh bash produktion/da2/intro/alla-intron.sh
```

Kör från repots rot, i bakgrunden. Färdiga filer hoppas över, så det går att köra om. Skriptet är inte provkört i sin helhet; ljudskarven (`intro/skarv.py`) är mätt mot alla sex filmerna och passar.

| Film | Blir (under `produktion/da2/`) | Feedbacknyckel |
|---|---|---|
| Dinoland 6, hela | `god-natt-dinon/dalen-ny.mp4` | `dinoland-6-dal` |
| 2 | `dinon-sitter-fast/dinon-sitter-fast-snabb-j5.mp4` | `dinoland-2` |
| 3 | `dinon-gommer-sig/dinon-gommer-sig-omg7-j5.mp4` | `dinoland-3-dal` |
| 4 | `dinorna-gungar/dinorna-gungar-dalen-j5.mp4` | `dinoland-4-dal` |
| 5 | `dinon-vill-bada/dinon-vill-bada-dalen-j5.mp4` | `dinoland-5-dal` |
| 1 svenska | `stenar-till-frukten/kritig/dinoland-stenar-till-frukten-j5-kort.mp4` | `dinoland-1` |
| 1 engelska | `stenar-till-frukten/kritig/dinoland-stenar-till-frukten-en-j5.mp4` | `dinoland-1-en` |

**Behövs lokalt, ligger inte i git:** `intro/flyg/flygturen-j5.mp4` (görs om: `cd produktion/da2/intro; node lager.mjs j5; uv run rikare.py j5 -o flyg/flygturen-j5.mp4`), filmerna och `*-bild.mp4`, `*-effekter.wav` i avsnitt 2–4. Byt eller städa inte bort dem före renderingen.

Dinoland 7 är ett grovklipp utan intro och ska inte röras; det får J5 av sig självt när introt läggs på.

## Kontroll efteråt

1. **Alla sju filmer:** stillbilder 0–8 s (titeln och rätt "Avsnitt N", "Episode 1" i engelska, ingen spökbild av den gamla titeln), inga plopp 0–1,5 s, ingen hörbar skarv vid 2 s, samma längd som förut i 1–5.
2. **Dinoland 6:** `bash verktyg/qa-film.sh`, täta bilder (6/s) vid 0:22–0:43, 0:54–1:02, 2:10–2:15, 2:50–2:56. `rorelsekoll.mjs` och `ljudkoll.mjs` är redan körda på koden: inga nya fel, två överlapp (c01, c09) som fanns förut.
3. **Dinoland 6, filnamn:** flytta gamla `god-natt-dinon-dalen.mp4` och `-bild.mp4` till `…-fore-sju-punkter….mp4`, sedan `dalen-ny*.mp4` till de vanliga namnen.
4. **Upp på feedbacksidan:** `python3 verktyg/feedback.py video <nyckel> <fil> --not "…"`, och för 6:an `python3 verktyg/feedback.py fixad <de sju id:na>`. Alla sju är fortfarande öppna där.

## Frågor till Sanna

- När får renderingen starta?
- Dinoland 1 på svenska är schemalagd på YouTube till 8/1 2027 med det gamla introt. Ska den laddas upp på nytt med J5? Gör inget på YouTube utan svar.
