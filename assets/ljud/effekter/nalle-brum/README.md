# Nallens ljud (Kritans resa)

**Kartan för alla filmer.** Välj ljud efter reaktion här, så låter nallen likadan i varje resa. Lyssna i [`verktyg/nalleljud.html`](../../../../verktyg/nalleljud.html). Kartan byggs ur `verktyg/nalleljud.json` (`python3 verktyg/nalleljud.py`), så ändra där, inte i tabellen.

<!-- karta -->
| Reaktion | När | Filer (dB i mixen) |
|---|---|---|
| **Hej** | nallen vinkar på "Hej, nallen!" | `brum-hej-2` −8,2 · `nalle-hej-1` −4,4 · `nalle-hej-2` −4,0 |
| **Hej då** | avsked: djuret nickar, slutet av filmen | `nalle-hejda-1` −6,3 · `nalle-hejda-2` −5,2 · `nalle-hejda-3` −8,4 |
| **Ooo** | kritan flyger in och börjar rita, något syns långt bort | `nalle-ooo-1` −16,3 · `nalle-ooo-2` −16,3 · `nalle-ooo-3` −11,7 |
| **Hmm** | nallen tittar på strecken och funderar | `nalle-hmm-1` −11,2 · `nalle-hmm-2` −15,5 · `nalle-hmm-3` −16,7 · `nalle-hmm-4` −17,6 |
| **Undrar** | en längre fråga: vad är det där? | `nalle-undrar-1` −18,3 · `nalle-undrar-2` −19,3 · `nalle-undrar-3` −17,4 |
| **Åh** | bilden fylls i, något poppar fram | `nalle-ah-1` −6,4 · `nalle-ah-2` −10,0 |
| **Aaa** | nallen förstår: "aha, en sol!" (efter Malins ord) | `nalle-aaa-1` −16,2 · `nalle-aaa-2` −14,7 · `nalle-aaa-3` −7,7 |
| **Wow** | det stora: ett berg, en val, en vacker teckning | `nalle-wow-1` −15,9 · `nalle-wow-2` −8,6 |
| **Oj** | nallen rycker till, vatten på rutan | `nalle-oj-5` −7,6 · `nalle-oj-4` −7,6 · `nalle-oj-1` −15,2 · `nalle-oj-2` −18,7 · `nalle-oj-3` −15,4 |
| **Ja** | ANVÄNDS INTE (Sanna 23/12: "sound very odd"). Ta Glad när nallen svarar på en fråga | `nalle-ja-3` −6,3 · `nalle-ja-1` −6,3 · `nalle-ja-2` −9,0 |
| **Glad** | nallen ler eller gungar, utan ord | `nalle-glad-1` −10,1 · `nalle-glad-2` −15,0 |
| **Fniss** | något roligt, efter det stora ögonblicket | `nalle-fniss-4` −2,7 · `nalle-fniss-5` −2,2 · `nalle-fniss-1` −12,4 · `nalle-fniss-2` −15,1 · `nalle-fniss-3` −12,9 |
| **Tack** | efter Malins "Tack, kritan!" | `nalle-tack-1` 0,2 · `nalle-tack-2` −3,4 · `nalle-tack-3` −1,7 |
| **Mums** | nallen dricker varm mjölk, efter klunken | `nalle-mums-1` −12,7 |
| **Nöjd** | mysigt, varmt, nos mot nos | `nalle-nojd-1` −14,0 · `nalle-nojd-2` −18,2 · `nalle-nojd-3` −19,2 |
| **Brr** | kallt: isen, snön, vinden | `nalle-brr-1` −7,9 |
| **Gäspar** | nallen är trött eller härmar en gäspning | `nalle-gasp-3` −15,3 · `nalle-gasp-1` −17,7 |
| **Ledsen** | något är lite tråkigt (sällan) | `nalle-gasp-2` −13,9 |
| **Brum** | nallen nynnar för sig själv medan bussen kör | `nalle-brum-4` −10,5 · `nalle-brum-6` −12,3 · `nalle-brum-3` −7,6 · `nalle-brum-7` −16,6 |
<!-- /karta -->

**Så används de**
- **dB-talet är volymen i mixen.** Med det talet hamnar alla på samma styrka (starkaste 0,4 s på −23 LUFS). Vill du ha nallen starkare eller svagare i en film, lägg till samma tal på alla.
- **Första filen i raden är förstahandsvalet.** Ta nästa när reaktionen kommer igen, aldrig samma fil två gånger i rad.
- **En reaktion per händelse**, och aldrig ovanpå Malin: 0,4 s efter hennes replik eller innan den börjar. Nallen säger aldrig svaret före barnet.
- **När kritan ritar** (en sak i fikapausen): *Ooo* när kritan börjar → *Hmm* mitt i ritandet → tyst i gisspausen → *Åh* eller *Wow* när bilden fylls i → Malin säger ordet → *Aaa* eller *Glad*. Välj två eller tre av dem per sak och byt mellan sakerna. *Tack* kommer efter Malins *"Tack, kritan!"*.
- **Rösten är låg och mjuk** (ca 100–300 Hz). `brum-gullig` 2, 3, 5 och 7 är en ljusare björnunge. De finns kvar i 104, som är godkänd, men tas inte i nya resor: använd *Glad*, *Fniss* och *Hmm*.
- `nalle-ledsen-1` och `nalle-undrar-4` är också ljusa och är inte med i kartan.

## Nya ljud 2026-12-22

Sanna: *"low cute teddy sound lik hej ooo hmm aaa wwow"*, *"map them collect them so they are easy to use consistant for all videos"*. 12 nya mappar och nya tagningar i `nalle-oj` (4) och `nalle-fniss` (4–5). Orden och utropen är **en fast röst**: Bengt i ElevenLabs v4 (`kkwvaJeTPw4KK0sBdyvD`), taggen `[cute cartoon teddy bear voice]`, stability 0,4. Hummandet är ElevenLabs Sound Effects, influence 0,55. Vill du ha ett nytt ord till nallen, gör det med samma röst och tagg. Prompterna och alla tagningar ligger i `produktion/ljud-original/effekter/nalle-reaktioner/` (bara lokalt, inte i git); `valj.py` visar vilken tagning som blev vilken fil. Valda på tonhöjd, whisper och blindlyssning med Gemini 4 Hydrogen. **Godkända av Sanna 2026-12-22** (*"Sounds good"*).

Lärdomar: "small and cute" i en SFX-prompt ger en ljus barnröst (300–600 Hz), "deep bass" ger morr. `[softly]` i v4 ger viskning. Kolla alltid *Tack*: två tagningar lät som ett engelskt svärord och är bortvalda.

## Nya ja och oj 2026-12-23

Sanna: *"nallens ja and oj should sound more like cartoon cute teddy low voice"*, *"made for teddy cartoon"*, *"use sound effects"*, och valde par 2 (*"deep"*). `nalle-oj-5` är nallens fasta oj i alla resor. `nalle-ja-3` var det fasta ja:et men togs bort samma kväll (*"this ja sound effect sound very odd"*), ta `nalle-glad-1`; i filmerna spelas de i röst A (`nallerost-a/`), där "ja" är höjt till ca 130 Hz som "hej hej" (Sanna 23/12). ElevenLabs Sound Effects (`eleven_text_to_sound_v2`, influence 0,55, 1,2 s), lika starka som `nalle-ja-1` och `nalle-oj-4`. Tonhöjd ca 155 och 137 Hz (de gamla ca 220). Prompterna: *Big chubby cartoon teddy bear, very deep low cute voice, one short happy Swedish yes: "Jaa!", open round aaa sound, plush and smiling, close dry recording, no music, no background* och *… one short surprised "oj!" (sounds like "oy!"), round and plush, …*. Originalen: `produktion/ljud-original/effekter/nalle-reaktioner/sfx-ja-oj-3/r2-ja-rund6.mp3` och `oj-stor3.mp3`.

## Kartläggningen 21/12

Kartlagt 21/12 (*"just map these and make more teddy sounds to use later"*). Känslan är satt efter lyssning med Gemini 4 Hydrogen via OpenRouter, blint utan filnamn för de nya. Inget av ljuden säger ord och inget låter skrämmande. Ett morr som kunde skrämma och ett glatt som sa "hi" är kastade. Ljudstyrkan varierar mycket (-4 till -19 LUFS): ställ volymen så att brummet hamnar runt -23 LUFS i mixen, som hejet.

| Mapp | Fil | Känsla | LUFS | Källa |
|---|---|---|---|---|
| `nalle-brum/` | 1 | mysigt, lågt nynnande | -10,9 | Sanna (Muffled teddy #2) |
| | 2 | mysigt, lugnt dovt nynnande | -15,6 | Sanna (Muffled teddy #3) |
| | 3 | mysigt, djupt varmt nynnande | -18,6 | Sanna (Muffled teddy #4) |
| | 4 | vänligt brum | -15,6 | Sanna (Muffled bear #3) |
| | 5 | rullande mjukt brum | -17,4 | Sanna (Soft warm bear #2) |
| | 6 | varmt "ooh" | -13,1 | Sanna (Soft warm bear #3) |
| | 7–9 | mysigt tvåtonigt nynnande, gosigt | -9,8 / -5,7 / -8,6 | ElevenLabs |
| | 10–11 | lugnt lågt brum | -3,9 / -7,8 | ElevenLabs |
| `nalle-fniss/` | 1–3 | fniss, djupt och lekfullt (3 är minst) | -13,1 / -10,9 / -16,2 | ElevenLabs |
| `nalle-oj/` | 1–3 | förvånat "oj" (3 är dubbelt) | -11,0 / -5,8 / -9,2 | ElevenLabs |
| `nalle-undrar/` | 1–4 | frågande nynnande som går upp | -7,6 / -5,8 / -10,3 / -8,7 | ElevenLabs |
| `nalle-nojd/` | 1–3 | nöjt "mm, gott" (äta, få något) | -12,8 / -7,0 / -6,0 | ElevenLabs |
| `nalle-gasp/` | 1, 3 | gäspning, trött suck (1 lite raspig) | -9,7 / -10,5 | ElevenLabs |
| | 2 | trött, lite sorgset stön | -12,4 | ElevenLabs |
| `nalle-ledsen/` | 1 | ljust, lite ledset klagande | -16,0 | ElevenLabs |
| `brum-hej/` | 1–2 | "hej" (Vägen in använder 1) | -23,3 / -17,9 | Sanna |

Det glada brummet som saknades finns nu: `nalle-glad` (22/12).
