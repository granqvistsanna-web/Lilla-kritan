# Översättning av äldre bilderböcker: läget 23 dec 2026, kl. 23.15 (pausat)

Pausat för att datorn var överbelastad. Uppdelningen mot de nya filmerna står i `oversattning-plan-2026-12-23.md`.

| Steg | Klart | Kvar |
|---|---|---|
| Manus, granskade av Claude som polsk/tysk mamma | pl: 022, 023, 029, 046, 052–057, 059–063, 067, 068. de: 022, 026–029, 046, 053, 059 | 058 de: väntar på godkännande av svenska v2 |
| Röst (en tagning, delad, −3 dBFS) | pl: alla i listan utom 046. 068: se `rost-068-pl.log`-raden nedan | pl 046, de: alla åtta |
| Språkväxel, ordtider, röstkoll | pl 057. 022 påstås klar av agenten, inte granskad | pl 023, 029, 052–056 påbörjade, avbrutna mitt i. Resten inte började |
| Film i molnet (gren `claude/sprakversioner`) | 066 de och 057 pl startade | hämtas med `molnrender.sh … --id <körning>` från `~/.cache/lk-sprakversioner`, sedan `satt-ihop.sh`, `qa-film.sh`, `qa-uttal.py` |

- Körningar: 066 de 51441259689, 057 pl 51446655918.
- 068 pl: rad 44 (hej då till kritan) är inte inspelad, den svenska filmen klipper bort den. Den polska filmen behöver ett eget klipp.
- 067 har röstmappen `badbollen-i-boken-pl`.
- Tyska 028, 029 och 053 behöver introt `intro-de-leoparden-lova` (stod i renderkön).
- Brief och skript: `~/.claude/handovers/2026-12-23-oversattning-aldre/`.

## Tillägg kl. 23.25

- Sanna 23.21: *"stoppa renderingar … bara svenska större ingrepp"*. Molnkörningarna 066 de (51441259689) och 057 pl (51446655918) **avbröts** och måste startas om, de går inte att hämta med `--id`. Det tyska leopardintrot är inte renderat.
- Sanna sa sedan, i översättningssessionen: *"Ja, kör kl. 02"*. Nattkörningen är alltså godkänd efter stoppet, och översättningarnas renderingar i molnet får startas då.
- **Gäller före uppgiftens steg 2:** hämta inte de två gamla körningarna. Starta om 066 de (`molnrender.sh avsnitt/066-kaninen-och-vanten-i-boken/scener/boken --de`) och 057 pl (`… avsnitt/057-katten-tvattar-handerna/scener/badet --pl`) från `~/.cache/lk-sprakversioner`.
- 068 pl är klar: 52 röstfiler.
- Svenska fframes-ingrepp går före: står sådana jobb i molnkön eller renderkön, låt dem gå först och starta högst en eller två översättningar i molnet åt gången.
