# QA av allt under Att granska, 2026-12-23

Gemensam brief för alla QA-sessioner. Varje session har sin egen grupp filmer och skriver en egen rapport här i mappen.

## Ramar
- **Bara granska.** Ändra ingen kod, inget ljud, ingen film, inget manus och ingen feedbackdata (inte `feedback.py fixad/video/status`). Andra sessioner bygger om flera av filmerna just nu. Committa och pusha inte, byt inte gren, generera inget (Flow, ElevenLabs, Suno).
- De enda filerna du skriver i repot är din rapport och dina bilder i `produktion/qa/2026-12-23/`. Arbetsfiler läggs i en egen mapp under `/tmp/lk-qa-<grupp>/`. Ta bort den när du är klar.
- Kopiera varje film till arbetsmappen först (`cp -L`) och granska kopian. Skriv filens mtime i rapporten, så syns det vilken version som granskats. Har filen ändrats när du är klar: titta om på de ändrade ställena eller skriv att den är nyare.
- Högst två tunga jobb på datorn: kör `qa-film.sh` genom `bash verktyg/rendera-plats.sh bash verktyg/qa-film.sh <film> <utmapp>`, en film i taget, i bakgrunden. Ge originalets sökväg som film (då hittar `qa-scen.py` avsnittets kod och `rader.json`) och din arbetsmapp som utmapp.

## Läs först
`format/regler.md`, `format/regelbok.md`, formatfilen för din grupp, och minnena i `~/.claude/projects/-Users-sannagranqvist-Documents-Lilla-kritan/memory/` som rör gruppen (`MEMORY.md` är index). Läs också den gamla feedbacken för filmerna och deras syskon: `git show origin/data:feedback.json` (fälten `ep`, `time`, `note`, `fixed`). Ett fel Sanna redan påpekat och som är tillbaka väger tyngst. Ett val hon godkänt är inte ett fel. Hennes öppna noter står på sidan: räkna inte upp dem som nya fynd, men skriv om de är åtgärdade i filmen du granskar.

## Så granskas varje film
1. `qa-film.sh`: längd, ljudnivå, svart, fryst, tystnad, line boil, avklippt röst.
2. Hela filmen i bild: kontaktark med en bild i sekunden (tidsstämplade), och täta bilder (6 per sekund) där något når fram till, lämnar eller rör något annat, vid klipp och vid övergångar. Titta på bilderna själv.
3. Det som sägs: transkribera med whisper och jämför med manus. Kolla repliker som krockar, ord som klipps och att bilden visar det som sägs när det sägs. Du kan inte höra, så skriv "behöver lyssnas på" när ett fynd om ljudets karaktär bara vilar på mätning.
4. Regler: inga djurnamn i tal, titel eller sång, inget går genom något, figurer och kanter, texter och stavning, intro, prenumerera-kort och outro enligt formatet, inget läskigt.
5. Tempo och innehåll för 1–4 år: döda partier, för långa pauser, för snabba händelser, saknade reaktioner, otydliga bilder.

## Rapporten
`produktion/qa/2026-12-23/<grupp>.md` på svenska. Per film: ett omdöme (**klar**, **klar efter småfix** eller **behöver åtgärdas**), mtime, mätvärden på en rad och en tabell: tid (m:ss) | vad som är fel eller kan bli bättre | förslag | sort | säkerhet.
- Sort: **fel** (måste rättas), **förbättring** (lyfter filmen), **finputs** (litet).
- Säkerhet: **sett** (syns i bild), **mätt** eller **misstänkt**.
- Öppna bilden på nytt innan du skriver "sett". Hellre fem säkra fynd än femton gissningar. Skriv ut det du inte kunnat kontrollera.
- Spara en bild för varje **fel** som `<grupp>-<ep>-<m>m<ss>.jpg` (högst 640 px bred).
- Sist: mönster som återkommer i flera filmer och de tre viktigaste åtgärderna i gruppen.

Avsluta med ett kort svar: omdöme per film, alla **fel** med tid, och länk till rapporten.
