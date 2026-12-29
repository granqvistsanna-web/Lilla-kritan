# Läget för ABC väska G

## Börja här (28/12, kl. 01.00)

**Rösten 28/12:** Sanna 28/12: *"Ja, spela in ABC väska V, D, G och F med Malin i dag, lägg dem i kön före 16.20"*. Sex tagningar (61 repliker, 1774 tecken) ligger sist i `alla.py`, en gång var, omtagningar kräver ett nytt ja. Tagningarna hamnar i `produktion/ljud-original/roster/alfabet/abc-vaska-g/`. Nästa steg: dela, kontrollera och lägga rösten i filmen. Inget jobb är schemalagt för det.

**Läge:** renderad (4:38, ren logg, tomma rader i `qa-film.sh`), granskad av en ny subagent, åtta fynd rättade i `film.rs` och omrenderad. Rättningarna är sedda i täta bilder. `qa-blixt.py` flaggar fem rutor, alla är väskan som gungar till av en duns. Uppladdad som `ABC-g4` med status *pagar*, eftersom rösten saknas. **Nästa steg:** Malins röst när Sanna säger ja. Ingen har lyssnat på ljuden.

- `g5`: textremsan täcker grävskopans hjul. Remsan försvinner när rösten läggs in.

---

## Historik (26/12, kl. 11.55, inför byte av konto)

**Läge:** scenen är klar och bygger, 4:38. **Aldrig renderad som film, inte uppladdad.**

**Rättat men inte sett i bild** (efter de 77 stillbilderna):
- gurkan vid örat (`LUR`), gaffelns spetsar bakom axeln med armen som rör sig (`2x`)
- klövarna när hängmattan sjunker (`3x`), skopans båge över örat (`4x`)
- glasögonens ljusare glas och större ögon (`5x`–`5z`), ögonen på gungan (`g6`, `h2`)
- parken: eken, kameran, grävskopan i `g7` och `h2`
- toppen av det packade i den öppna väskan (`packat`), armarna snabbare förbi kroppen (`a1`, `5x`)

**1. Rendera en förhandsvisning:**

```bash
mkdir -p produktion/youtube/alfabet/abc-vaska/g/film && cd produktion/youtube/alfabet/abc-vaska/g && CARGO_INCREMENTAL=0 bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-g-snabb.mp4 > film/render.log 2>&1
```

**2. Kontrollera:** hela filmen i täta bilder, sedan `bash verktyg/qa-film.sh` och `verktyg/qa-blixt.py` på filmen.

**3. Granskning:** en ny oberoende Opus-subagent med briefen nedan. Rätta, rendera om vid behov och kontrollera bara de ändrade ställena.

**4. Ladda upp:**

```bash
python3 verktyg/feedback.py video ABC-g4 produktion/youtube/alfabet/abc-vaska/g/film/abc-vaska-g-snabb.mp4 --namn "ABC väska G" --status granska
```

**5. Efter uppladdningen:** ändra G:s rad i `abc-vaska-plan.md` till *att granska*.

**Frågor till Sanna:** inga förrän `ABC-g4` ligger uppe. Sedan godkännande och rösten (61 repliker, 1 774 tecken).

**Inte kontrollerat:** ingen har lyssnat på ljuden.

**Gäller alla:** renderpaus sedan 26/12 kl. 11.45 (Sanna), filen `/tmp/lk-render-paus` låser kön: rendera inget förrän Sanna säger till, och alltid genom `verktyg/rendera-plats.sh`. Ingen ny röst och inget annat som kostar utan Sannas ja (Malins inspelningar tidigast 28/12). Motorn (`abc-vaska/motor/`) och andra bokstäver ändras inte. Kommandona körs från repots rot. Efter varje rendering: sök i hela `film/render.log` efter `Compilation took longer`. Finns raden kan en figur saknas i någon bild: rendera om. `qa-blixt.py` körs med `uv run -q --with pillow --with numpy --with scipy --with opencv-python-headless python verktyg/qa-blixt.py <film>`.

**Hjälpskript:** [`still.sh`](../abc-vaska-m/skript/still.sh) (stillbilder genom kön), [`ark.sh`](../abc-vaska-m/skript/ark.sh) (täta bildark ur en färdig film, ingen rendering) och [`granskarens-brief.md`](../abc-vaska-m/granskarens-brief.md).

---

Uppdaterad 2026-12-26 kl. 11.50. 77 stillbilder granskade och rättade (gurkan, gaffeln, klövarna i hängmattan, grävskopan, ögonen, parken). Förhandsvisningen är inte renderad. Två lärdomar från V:s granskning är inlagda i koden: toppen av det packade syns i den öppna väskan, och armarna försvinner inte bakom kroppen. Renderpaus sedan kl. 11.45 (Sanna, via MANAGER-sessionen): jobben är borttagna ur kön.

- [x] manus, `rost.txt`, `bilder.md`, [`ljud.md`](ljud.md)
- [x] Flow-bilderna: fem bilder, två tagningar av varje, `Nano Banana 2.1`, 0 krediter. Valda, urklippta och inlagda i `assets/` (kepsen, gurkan, gaffeln, glasögonen, hängmattan). Väskan mörkt chokladbrun (`#543324`, `#6E4430` flöt ihop med älgen)
- [x] scenen: `../abc-vaska/g/src/film.rs`
- [x] provbild: [`g-prov.jpg`](g-prov.jpg)
- [x] stillbilder, `mat-hand.py`
- [ ] förhandsvisning
- [ ] `qa-film.sh`, granskning, rättningar, `ABC-g4` på feedbacksidan



## Malins röst och älgens ljud inlagda 2026-12-29

- Rösten (61 filer i `assets/ljud/roster/alfabet/abc-vaska-g/`) ligger i filmen genom motorns krok `rost`, och älgens stämningsljud (`verktyg/algljud.json`) genom kroken `algljud` (`../abc-vaska/MOTORN-KLAR.md`). Textremsan är borta. Repliker flyttade och slag förlängda av `motor/rost-ratta.py` där rösten inte fick plats; `python3 motor/rost-tider.py g` från `../abc-vaska/` visar läget. I G hör whisper *Jaffel* för *Gaffel*: lyssna på den.
- Ny förhandsvisning `../abc-vaska/g/film/abc-vaska-g-rost-snabb.mp4` (4:41), `qa-film.sh` utan anmärkning, upplagd som `ABC-g4` under Att granska. De förra ligger i `film/aldre/`.
- Ingen människa har lyssnat på Malins röst i filmen (älgens ljud har Sanna lyssnat på var för sig). Täta bilder (6/s) är inte genomgångna, bara kontaktarket.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan) kommer med under 0,6 s paus, de följer motorns takt. Slutrendering i full upplösning är inte gjord. Inte committat.
