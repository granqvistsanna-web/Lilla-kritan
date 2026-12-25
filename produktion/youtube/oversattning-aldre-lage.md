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

## Läget 24 dec kl. 07 (efter nattkörningen, se `nattlogg-2026-12-24.md`)

| Avsnitt | Polska | Tyska |
|---|---|---|
| 022 | **film klar**, under Att granska (`022-pl`) | röst inspelad 24/12, kod klar och pushad, ej renderad |
| 023 | **film klar** (`023-pl`) | fanns redan (`023-de`) |
| 026 | fanns | röst inspelad, kod klar (ej granskad av huvudsessionen, ej pushad) |
| 027 | – | röst inspelad, kod klar (ej granskad, ej pushad) |
| 028 | – | röst inspelad, ingen kod; `intro-de-leoparden-lova` saknas |
| 029 | film renderad men **inte klar** (QA-flagga vid 242,9 s), inte upplagd | röst inspelad, ingen kod; leopardintrot saknas |
| 046 | röst inspelad 24/12, ingen kod | röst inspelad, ingen kod |
| 052 | kod klar (ej granskad av huvudsessionen, ej pushad) | fanns |
| 053 | kod klar och pushad, ej renderad | röst inspelad (5 rader omtagna), ingen kod; leopardintrot saknas |
| 054 | **film klar** (`054-pl`) | fanns |
| 055 | **film klar** (`055-pl`) | fanns |
| 056 | **film klar** (`056-pl`) | fanns |
| 057 | **film klar** (`057-pl`) | fanns |
| 059 | kod klar och pushad, ej renderad | röst inspelad, kod klar och pushad, ej renderad |
| 060 | kod klar (ej granskad, ej pushad) | fanns |
| 061, 062, 063, 067, 068 | röst finns, ingen kod | – |
| 066 | fanns | kod och röst klara sedan förut, **inte renderad** (3D-bok, ca 80 min i molnet; startades inte i natt) |
| 090, 093 | röst inspelad 24/12, ingen kod | röst inspelad 24/12, ingen kod |

- Koden för de pushade avsnitten ligger på `claude/sprakversioner` (arbetskopian `~/.cache/lk-sprakversioner`, gles utcheckning) och ocommittad i huvudrepot. Molnet renderar en 2D-bilderbok på 11–20 min: `cd ~/.cache/lk-sprakversioner && bash verktyg/molnrender.sh avsnitt/NNN-…/scener/<scen> --bitar 10 --pl`. Filmen hamnar i arbetskopian; `klar-pl.sh` i nattens scratchpad kopierade den till huvudrepot, körde `film/satt-ihop.sh --pl`, `qa-film.sh` och `qa-uttal.py … --sprak pl`.
- `skicka.sh` i handover-mappen fungerar inte längre som den är (den polska koden är committad på huvudgrenen, så `git diff HEAD` är tom). Nattens `skicka2.sh` kopierar avsnittets filer och röstmapp i stället.
- ElevenLabs 24/12: 26 431 tecken (tak 30 000).

## Läget 24 dec kl. 13 (spår A, se `daglogg-2026-12-24-a.md`)

| Avsnitt | Polska | Tyska |
|---|---|---|
| 022 | klar (`022-pl`) | **film klar** (`022-de`) |
| 026, 027 | fanns / – | renderade i molnet, ska klippas ihop och kontrolleras |
| 028 | – | kod klar och granskad, stillbilder kvar |
| 029 | **film klar** (`029-pl`) | kod klar och granskad, stillbilder kvar |
| 046 | kod granskad, i molnkön | kod granskad, i molnkön |
| 052, 060 | i molnkön (052 renderas) | fanns |
| 053 | **film klar** (`053-pl`) | kod granskad, i molnkön |
| 059 | renderad, ska klippas ihop | renderad, ska klippas ihop |
| 061, 062, 063, 067, 068 | kod klar, stillbilder och röstkoll kvar | fanns |
| 066 | fanns | sist i molnkön |

Inga ElevenLabs-omtagningar före 28/12 (krediterna slut). Tyska leopardintrot finns nu: `bilderbok-intro/intro-de-leoparden-lova.mp4`.

## Läget 25 dec på morgonen (spår A, efter natten)

Detta ersätter tabellerna ovan. Kontrollerna per film står i `sprakkontroller-2026-12-24-a.md`, steg för steg i `daglogg-2026-12-24-a.md`. Inget är uppladdat till YouTube.

| Avsnitt | Polska | Tyska |
|---|---|---|
| 022 | klar | klar |
| 023 | klar | fanns |
| 026, 027 | fanns / – | klara |
| 028 | – | klar |
| 029 | klar | klar |
| 046 | klar | film gjord, **en rad tas om 28/12** ("Ärztin", 1:48) |
| 052 | klar | fanns |
| 053 | klar | klar |
| 054–057 | klara | fanns |
| 059 | film gjord, **en rad tas om 28/12** ("Pyk", 0:37) | klar |
| 060, 061, 062 | klara | fanns |
| 063 | film gjord, **en rad tas om 28/12** ("Grzybek", 3:05) | fanns |
| 066 | fanns | klar |
| 067 | renderas i molnet (25/12 kl. 06.50) | fanns |
| 068 | kod och bilder klara, fyra rader spelas in 28/12 (*krecik* → *kret*) | fanns |

Inspelningen den 28/12: texter, kommandon och teckenantal står i dagloggen under "Väntar på krediter (28/12)".

## Den schemalagda nattkörningen startade ett dygn sent (25 dec kl. 09.33)

Den gjorde ingenting nytt: allt i dess uppgift var redan gjort av spår A eller väntar på något. Den startade inte 067 pl, eftersom tyska och polska körs på natten (Sanna 24/12) och 067 ligger i managersessionens plan för kvällen den 25/12.

Rättelser till tabellen ovan:
- **022 pl är inte klar.** Kortet står på `pagar`, och rad 27 (*pełniutki*, 2:47) tas om 28/12.
- **067 pl är färdigrenderad** i molnet och hämtad till arbetskopian. Klippning, QA och extrakontroll återstår (stegen sist i `daglogg-2026-12-24-a.md`).
