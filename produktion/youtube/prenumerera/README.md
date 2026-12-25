# Prenumerera-kortet (standard i alla videor)

6,7 s i sångintro v2:s värld, byggt i fframes: `../sang-intro-v2/fframes/src/kort.rs` (godkänt av Sanna 2026-12-22, putsat som introt och godkänt igen 2026-12-25). Kortet öppnar sig ur svart med **kritirisen** (samma gräddvita vingliga ring som i avsnittens slut) runt knappen och sluter sig på slutet runt Fias ansikte (1400 → 240 på 1,1 s, står 0,35 s, → 0 på 0,5 s), sedan 0,4 s svart. Så passar det mellan avsnittets kritiris och outrot: svart in, svart ut.

- **Bakgrunden** är introts: sol, moln i tre djup, två rader kullar, suddigt gräs i förgrunden, 3 % inåkning. Sedan 2026-12-25 med samma svaga kritstruktur på himlen och kullarna som det putsade introt (ritas i `Varld::bild`, aldrig på knappen, klockan eller Fia).
- **Knappen** klottras med `kritan-ritar` (0,95–2,0 s) och får djup och en mjuk skugga när klottret är klart. Ingen ljus kant på dagen, som introts titel (Sanna 2026-12-25); djupet är kvar, för ytan trycks ner mot det när Fia landar. I kvällsljus går en enda tunn ljus kant runt hela knappen, ytan och djupet, som runt introts bokstäver. Ordet är gräddvitt och poppar tecken för tecken när klottret är klart.
- **Klockan** (2,45 s) är ett gult klistermärke med gräddvit kant och djup.
- **Fia** kommer in från vänster och landar 3,15 s: knappens yta trycks ner mot djupet, klockan ringer med krit-gnistor, och tre blommor poppar (3,45, 3,7 och 3,95 s). Hon tittar på klockan, sedan på tittaren, och ler när irisen stannar runt ansiktet.
- **Kritan** svajar på väntplatsen till höger tills irisen sluter sig.
- **Ingen röst.** Bara ordet, för de vuxna; barnen ser kritan, Fia och klockan. Uppmaningen riktas inte till barnen (innehållet är *Gjort för barn*).
- **Var:** precis före outrot i varje avsnitt och i varje mix (en gång, på slutet). Inte i Shorts (9:16 och för korta), inte i julkalenderns luckor.
- **Filer:** `prenumerera.mp4` (svenska, med effektljud), `prenumerera-en.mp4` (*"Subscribe"*), `prenumerera-de.mp4` (*"Abonnieren"*), `prenumerera-pl.mp4` (*"Subskrybuj"*). Effekterna ligger också för sig i `*-effekter.wav`.
- **Årstid och tema:** samma val som i introt. Årstiden byter färgerna och det som poppar (lila tulpaner, gula blommor, orange löv, snöflingor). Snöflingorna ligger i himlen till vänster om Fia (`flingor` i `kort.rs`), för på introts plats hamnar de bakom knappen. Med ett tema poppar en enda sak på kullen i stället för de tre (tåget, kon eller boken), och bara ett plopp hörs. Standard är sommar med gula blommor.
- **Två andra kort använder samma kod** och har kvar den breda ljusa kanten: Kritans resa (`RESA`, `produktion/kritans-resa/nalle-flow/kort/bygg.sh`) och Gissa ljudet hemma (`KNAPPKANT=bred` i dess `render.sh`). Gissa-kortet får den nya kritstrukturen om det renderas om.
- Line boil 2,5 px och ny brusbild 6 gånger/s, som regeln säger.

```bash
bash produktion/youtube/prenumerera/render.sh sv      # eller en, de, pl; en mapp som andra argument (standard ny/)
bash produktion/youtube/prenumerera/render.sh sv --kvall          # --var, --host, --vinter, --kvall (God natt-mixen) eller --vinterkvall → prenumerera-kvall.mp4
bash produktion/youtube/prenumerera/render.sh en --tema fordon    # fordon, djur eller berattelser → prenumerera-en-fordon.mp4; går att kombinera med årstiden
```

Skriptet lägger filmen och effektfilen i `ny/`; flytta dem hit när de är godkända. `index.html` är den äldre HTML-scenen (2026-11-25, gräs och moln ur sångintro v1) och ligger kvar som förlaga; de äldre filmerna ligger i iCloud (`Flytt/Lilla Kritan/Repo-filmer/produktion/youtube/prenumerera/`). Publicerade avsnitt rörs inte.
