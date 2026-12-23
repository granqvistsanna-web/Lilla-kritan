# Rätta felen från QA 2026-12-23

Sanna har svarat "Alla fel" på frågan vad som ska rättas. Det gäller raderna i tabell 1 i `SAMMANFATTNING.md`. Den ersätter "Bara granska" i `BRIEF.md` för just de felen.

## Ramar
- **Bara felen i din lista.** Förbättringar, finputs och punkterna under "Sanna väljer" görs inte. ABC Y byggs om i en annan session: rör inte `abc-y-recept-3/`.
- Kolla först att filmen och scenkoden inte ändrats sedan granskningen (mtime, `git diff`). Kod som någon annan ändrat och inte committat ska vara kvar: gör små ändringar, återställ aldrig filer med git.
- Delade filer (`assets/karaktarer/`, `verktyg/`, `gissa.js`, mallar) används av andra filmer. Ändra helst i filmens egen mapp. Måste en delad fil ändras: gör ändringen bakåtkompatibel, spara originalet och skriv vilka filmer som påverkas.
- Skapa inget nytt som kostar krediter (Flow, ElevenLabs, Suno, Mureka). Behövs det: gör allt annat klart och skriv exakt vad som saknas.
- Committa och pusha inte, byt inte gren. Molnrendering kräver push, så rendera lokalt: `bash verktyg/rendera-plats.sh …`, i bakgrunden, och bara den korta bit som ändrats när det går. Stoppa bara egna processer.
- Spara den gamla filmen i filmens `aldre/` innan den ersätts. Byt aldrig ut en publicerad film. Skriv den nya filmen på samma sökväg, i samma upplösning och bildtakt som den gamla.
- Följ CLAUDE.md och minnena, precis som vid granskningen.

## Klart betyder
1. Varje fel är rättat, och du har tittat på bilderna: täta bilder (6 per sekund) runt det ändrade stället och runt skarvarna.
2. Hela den nya filmen är kontrollerad: `qa-film.sh` utan nya fel, samma längd som förut (eller en förklarad skillnad), ljud genom hela filmen i synk vid skarvarna, ljudnivå som syskonfilmerna, prenumerera-kortet kvar i slutet.
3. En bild per rättat fel sparas här som `fix-<ep>-<m>m<ss>.jpg` (högst 640 px bred).
4. Din rapport här i mappen får avsnittet `## Rättat` överst: film, ny mtime, fel, vad som ändrats, vilka filer, vad som inte gick.

Ladda **inte** upp till feedbacksidan. Huvudsessionen granskar och laddar upp. Avsluta med ett kort svar: film, sökväg, rättat, inte rättat.
