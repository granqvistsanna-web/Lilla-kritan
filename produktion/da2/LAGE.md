# Dinoland: läget 26/12 (för nästa session)

**Uppdaterat 27/12 kl. 16.25: fyra nya filmer ligger under Att granska** (kontrollerade med `qa-film.sh`): Dinoland 4 `dinorna-gungar-omg10.mp4` (inget vajar i bakgrunden), Dinoland 2 `dinon-sitter-fast-snabb-j6.mp4` (båda tittar mot kameran 1:04) och Dinoland 3 `dinon-gommer-sig-omg8.mp4` (Sannas sex punkter 26/12, **utan** de 17 rader Malin spelar in 28/12: de står som text i bild, så 3:an renderas om efter inspelningen). Även Dinoland 5 är omrenderad (`dinon-vill-bada-dalen-j7.mp4`). Inget vajar längre i bakgrunden i 2, 3, 4 och 5 (`DALEN.vind(0)` i avsnittets `film.js`); 1 och 6 har kvar vinden.

**Uppdaterat 27/12 kl. 13.30: Dinoland 4 har Sannas två punkter från 0:58 och 1:22** (`dinorna-gungar/dinorna-gungar-omg9.mp4`, samma längd och kapitel, under Att granska som `dinoland-4-dal`). **Dinoland 5 har ny öppning** (`dinon-vill-bada/dinon-vill-bada-dalen-j6.mp4`, 3:53, `dinoland-5-dal`): rosa dinon sitter och fläktar sig med svansen i stället för att gå och springa, "oj" är rensat, kapitlen flyttade 3,6 s. `dinon-oj-1` med det lösa "o" i början finns kvar i Dinoland 2, 3, 4 och 7 (`fran: 0.2` rättar det).

**Uppdaterat 27/12: Dinoland 4 är omrenderad med klippet vid 0:41 rättat** (`dinorna-gungar/dinorna-gungar-omg8.mp4`, 3:31 med kortet, under Att granska som `dinoland-4-dal`, kapitlen flyttade). Det som står om 4:an nedan är läget före.

**Uppdaterat 26/12 kl. 13.20: köjobbet är klart.** Dinoland 1 (sv, en), 2, 5 och 6 har J5, är kontrollerade och ligger under Att granska; 6:ans sju punkter är avbockade och filen heter `god-natt-dinon-dalen.mp4` (den förra: `…-fore-sju-punkter.mp4`). Dinoland 4 är omrenderad med punkten vid 0:34 (`dinorna-gungar/dinorna-gungar-sju-punkter.mp4`), kapitlen i dess `youtube.md` är flyttade 2 s. **Men den filmen (201,5 s) är från före rättningen av klippet vid 0:40.** Koden i `dinorna-gungar/film.js` ger 204,1 s, så 4:an måste renderas om en gång till, och kapitlen efter 0:36 flyttas då ca 2,6 s till. **Kvar: Dinoland 3** (hela filmen, efter Malins inspelning 28/12) och 7 (inspelning 28/12). `-j5.mp4` av 3 och 4 är inaktuella och inte upplagda. Resten av filen är läget före renderingen.

Renderpausen gäller sedan 13.15 allt utom bondgården (`/tmp/lk-render-paus`): starta inget annat förrän Sanna säger till.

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
| 3 | Gäller inte längre, se *Dinoland 3 och 4* nedan. `dinon-gommer-sig/dinon-gommer-sig-omg7-j5.mp4` är den gamla filmen med J5 | `dinoland-3-dal` |
| 4 | Gäller inte längre, se *Dinoland 3 och 4* nedan. `dinorna-gungar/dinorna-gungar-dalen-j5.mp4` är den gamla filmen med J5 | `dinoland-4-dal` |
| 5 | `dinon-vill-bada/dinon-vill-bada-dalen-j5.mp4` | `dinoland-5-dal` |
| 1 svenska | `stenar-till-frukten/kritig/dinoland-stenar-till-frukten-uttryck.mp4` (J5 med de nya ansiktsuttrycken, schemalagd på YouTube 26/12 kl. 18.50) | `dinoland-1` |
| 1 engelska | `stenar-till-frukten/kritig/dinoland-stenar-till-frukten-en-uttryck.mp4` (26/12 kväll: en-j5 med de nya ansiktsuttrycken, schemalagd på Tiny Crayon TV 18/1 kl. 09:00, https://youtu.be/YWsLYdUQo54; `…-en-j5.mp4` finns kvar) | `dinoland-1-en` |

**Behövs lokalt, ligger inte i git:** `intro/flyg/flygturen-j5.mp4` (görs om: `cd produktion/da2/intro; node lager.mjs j5; uv run rikare.py j5 -o flyg/flygturen-j5.mp4`), filmerna och `*-bild.mp4`, `*-effekter.wav` i avsnitt 2–4. Byt eller städa inte bort dem före renderingen.

Dinoland 7 är ett grovklipp utan intro och ska inte röras; det får J5 av sig självt när introt läggs på.

## Dinoland 3 och 4: hela filmerna måste renderas om

Sannas sju punkter 26/12 är rättade i koden och kollade i stillbilder, inte renderade. `alla-intron.sh` lägger bara J5 på de gamla filmerna av 3 och 4, så dess `-j5.mp4` har inte rättningarna. Båda `-j5`-filerna fanns redan 26/12 kl. 13. Längderna är nya (3: 263,8 s, 4: 204,1 s före kortet, även klippet vid 0:40 rättat), så `--i` med en ändrad bit går inte: allt från 0:00 till slutet renderas. Kör från repots rot, i bakgrunden, när Sanna har släppt pausen. `hel.py` ställer sig själv i kön och skriver aldrig över en film.

Dinoland 4 (alla repliker är inspelade, kan renderas direkt):

```bash
LK_KODA=1 python3 produktion/da2/hel.py dinorna-gungar --ut produktion/da2/dinorna-gungar/dinorna-gungar-sju-punkter.mp4 --snabb --intro
```

Dinoland 3 (helst efter inspelningen 28/12, då nya längder ändå flyttar tidslinjen):

```bash
LK_KODA=1 python3 produktion/da2/hel.py dinon-gommer-sig --ut produktion/da2/dinon-gommer-sig/dinon-gommer-sig-omg8.mp4 --snabb --intro --fraga dal
```

Slutfilm i 1920 × 1080: samma kommandon utan `--snabb` och med ett nytt filnamn. Mät om kapitlen i båda `youtube.md` på de nya filmerna. Vad som ändrats per punkt, med före och efter, står sist i avsnittens README.

## Kontroll efteråt

1. **Alla sju filmer:** stillbilder 0–8 s (titeln och rätt "Avsnitt N", "Episode 1" i engelska, ingen spökbild av den gamla titeln), inga plopp 0–1,5 s, ingen hörbar skarv vid 2 s, samma längd som förut i 1, 2 och 5.
2. **Dinoland 6:** `bash verktyg/qa-film.sh`, täta bilder (6/s) vid 0:22–0:43, 0:54–1:02, 2:10–2:15, 2:50–2:56. `rorelsekoll.mjs` och `ljudkoll.mjs` är redan körda på koden: inga nya fel, två överlapp (c01, c09) som fanns förut.
3. **Dinoland 6, filnamn:** flytta gamla `god-natt-dinon-dalen.mp4` och `-bild.mp4` till `…-fore-sju-punkter….mp4`, sedan `dalen-ny*.mp4` till de vanliga namnen.
4. **Upp på feedbacksidan:** `python3 verktyg/feedback.py video <nyckel> <fil> --not "…"`, och för 6:an `python3 verktyg/feedback.py fixad <de sju id:na>`. Alla sju är fortfarande öppna där.

## Frågor till Sanna

- Dinoland 3: öppningens repliker sägs nu i ordningen "Lilla dinon blundar.", "Rosa dinon och lilla dinon leker kurragömma!", "Rosa dinon vill gömma sig. Men var?". Bra så?
- När får renderingen starta?
- ~~Dinoland 1 på YouTube med J5?~~ **Bytt 26/12** (*"Replace it"*): https://youtu.be/OVCs3nMFlUQ är schemalagd 8/1 kl. 12:00, den gamla är privat. Den nyare beskrivningen (rosa dinon, lilla dinon) är inlagd. **Bytt igen 26/12 kl. 18.50** (*"Ja, byt ut"*): filmen med de nya ansiktsuttrycken, https://youtu.be/2kR4SfnXRjk, är schemalagd samma tid; OVCs3nMFlUQ är privat. De övriga språken och avsnitt 2–6 har inte uttrycken.
