# Läget för ABC väska D

## Börja här (27/12, kl. 22.30)

**Rösten 28/12:** Sanna 28/12: *"Ja, spela in ABC väska V, D, G och F med Malin i dag, lägg dem i kön före 16.20"*. Sex tagningar (61 repliker, 1696 tecken) ligger sist i `alla.py`, en gång var, omtagningar kräver ett nytt ja. Tagningarna hamnar i `produktion/ljud-original/roster/alfabet/abc-vaska-d/`. Nästa steg: dela, kontrollera och lägga rösten i filmen. Inget jobb är schemalagt för det.

**Läge:** ny förhandsvisning renderad 27/12 (4:28, ren logg, tomma rader i `qa-film.sh`). Rättningarna är sedda i täta bilder och ser rätt ut. En vit glipa vid kullens högra kant (`g6`–`h2`) hittades och är rättad i `film.rs`. Uppladdad som `ABC-d4` med status *pagar*, eftersom rösten saknas. **Nästa steg:** Malins röst när Sanna säger ja. Ingen har lyssnat på ljuden. Allt nedanför är historik från 26/12.

---

Uppdaterad 2026-12-26 kl. 12.15. Scenen är byggd. **Renderingspaus** (Sannas ord), inget jobb ligger i kön. **Inte uppladdad.** Ingen röst. Det mesta är med i managerns samlade commits från 26/12, de sista ändringarna tar manager-sessionen i sin nästa. Committa inte själv.

- [x] manus, `rost.txt`, `bilder.md`
- [x] `ljud.md` (ingen har lyssnat på ljuden)
- [x] Flow-bilderna: alla sex beställda och klara, två tagningar av varje, **`Nano Banana 2.1`**, 0 krediter. Ligger i `~/flow-mcp-out/abc-vaska-d/scene-NN-v{1,2}.jpeg` (NN = numret i `bilder.md`)
- [x] kontaktark, val av tagning, original och urklipp i `assets/`, rekvisitatexter och rader i `rekvisita/README.md`
- [x] provbild (`d-prov.jpg`), granskad
- [x] scenen på motorn (`../abc-vaska/d/`), 4:28, bygger
- [x] första utkastet granskat av en ny subagent: 12 fynd, alla rättade i koden (inte sedda i bild än)
- [ ] nytt helt utkast renderat, sett, `qa-film.sh`
- [ ] uppladdad som `ABC-d4`

## Rättat i koden men inte sett i bild

Titta särskilt på det här i utkastet (slag + s in i slaget):

- `1f`, `2f`, `3f`: utzoomat, så att D-märket inte ligger på saken.
- `2x`: dominoraden ligger bakom älgen. Klövarna ska synas, och raden ska se ut att luta mot väskan.
- `3x` 0,9–4,0: blåspuffen går bakom huvudet mot snurran. Munnen går från blåsmun till överraskad utan leende emellan.
- `4x`: halvnära. Hjärtana guppar mer. 8,2–8,85 tonas diademet över på väg till handen, det får inte hoppa eller synas dubbelt.
- `4q`, `5q`: röda siluetter, dynans med knapp och veck.
- `5x`: halvnära, ratten högre upp och större svängar. Den får inte täcka munnen, och halsdukens ände ska hänga åt sidan.
- Halsduken utblåst (`a1`, `3x`, kullen): ingen vit spricka vid knuten.
- `g1`–`h2`: rundad kulle, lutande träd. Älgen, väskan och trädet ska stå på marken.
- `g5` 0–0,3: dukhörnet sitter kvar tills locket öppnas. Klippet `g5`→`g6`: draken står likadant.
- `g7` 0,7–2,9: älgen lyfter 150 px. Snöret ska följa handen.
- Handpositionerna är uppmätta och inlagda, men inte sedda.

**Sett och bra** (stillbilder före granskningen): duken hel i `1x`, ansiktet fritt i `g5`, älgen sitter på dynan, snöret når handen, hela duken syns på kullen.

**Granskning:** gjord på första utkastet av en ny subagent. Ingen ny krävs om punkterna ovan ser rätt ut. Första utkastet hade ren logg och tomma rader i `qa-film.sh`.

## Att rendera när Sanna säger till

**Ett jobb: hela utkastet av D.** Från `abc-vaska/`:

```bash
bash d/utkast.sh
```

Det går genom `rendera-plats.sh`, sparar hela loggen i `film/abc-vaska-d-snabb.log` och renderar om en gång om `Compilation took longer` finns där. Inga lösa stillbilder: allt kontrolleras i utkastet.

**Efter renderingen:** titta på hela filmen i kontaktark och tätt runt kast, landningar och klipp, `bash verktyg/qa-film.sh`, ladda upp från repots rot: `python3 verktyg/feedback.py video ABC-d4 produktion/youtube/alfabet/abc-vaska/d/film/abc-vaska-d-snabb.mp4 --namn "…" --status granska` (namnet som för R och L). Uppdatera sedan den här filen och raden i `abc-vaska-plan.md`.

## Verktyg

Alla körs från `produktion/youtube/alfabet/`.

- **Kontaktark ur en färdig film** (ingen renderingsplats): `uv run -q --with pillow --with numpy python abc-vaska-d/skript/film-ark.py <film> <ut-prefix> <bilder/s> <start s> <slut s> [kolumner] [rader] [bildbredd]`
- **Enstaka bilder ur scenen** (tar en plats i kön, inte under pausen): `bash abc-vaska-d/skript/stillar.sh d <ut.jpg> 640 4 1x+2.5 g5+0.7 …`. Hela loggen hamnar i `<ut.jpg>.log`.
- Kör aldrig två program för samma bokstav samtidigt, de kan krascha på den delade ljudmappen.

## Frågor till Sanna

Inga som stoppar arbetet. Röst, commit och YouTube väntar på hennes ord.


## Malins röst och älgens ljud inlagda 2026-12-29

- Rösten (61 filer i `assets/ljud/roster/alfabet/abc-vaska-d/`) ligger i filmen genom motorns krok `rost`, och älgens stämningsljud (`verktyg/algljud.json`) genom kroken `algljud` (`../abc-vaska/MOTORN-KLAR.md`). Textremsan är borta. Repliker flyttade och slag förlängda av `motor/rost-ratta.py` där rösten inte fick plats; `python3 motor/rost-tider.py d` från `../abc-vaska/` visar läget.
- Ny förhandsvisning `../abc-vaska/d/film/abc-vaska-d-rost-snabb.mp4` (4:31), `qa-film.sh` utan anmärkning, upplagd som `ABC-d4` under Att granska. De förra ligger i `film/aldre/`.
- Ingen människa har lyssnat på Malins röst i filmen (älgens ljud har Sanna lyssnat på var för sig). Täta bilder (6/s) är inte genomgångna, bara kontaktarket.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan) kommer med under 0,6 s paus, de följer motorns takt. Slutrendering i full upplösning är inte gjord. Inte committat.
