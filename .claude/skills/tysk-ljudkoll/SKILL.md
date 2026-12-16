---
name: tysk-ljudkoll
description: Checks the recorded German narration (Kleine Kreide) for what Sanna hears but whisper misses - wrong word stress (LE-o-pard instead of leo-PARD), mispronounced sounds, and words cut off or chopped in the middle, both in the voice files and in the finished film. Runs verktyg/qa-uttal.py (a local phoneme model, stress measured against German Wiktionary, waveform checks, whisper) and gives a listening page where each suspicious line sits next to a recording of a real German speaker, so Sanna can judge without knowing German. Use when the user says "tysk ljudkoll", "korra tyskan", "kolla tyska rösten", "kolla uttalet", "fel betoning", "fel uttal", "ordet klipps", "hackigt", "check the German audio", "German pronunciation", after every German recording (assets/ljud/roster/*-de), and before a German film is shown or uploaded. For the German text itself, before recording, use tysk-putsning.
---

# Tysk ljudkoll

Manuset putsas med `tysk-putsning` **före** inspelningen. Den här skillen lyssnar på det som spelades in.

Whisper räcker inte: den gissar hela ord och skriver rätt ord även när det uttalas fel eller är halvt bortklippt.

## Kör

```bash
uv run verktyg/qa-uttal.py avsnitt/NNN-namn film/avsnitt-NNN-de.mp4
```

Utan film: bara röstfilerna, direkt efter inspelningen. Med film: också att varje replik hörs hel i den. Enstaka filer: en tsv med `ljudfil<tab>text`. Ca 1,5 min per avsnitt, allt lokalt och gratis.

Rapporten hamnar i `avsnitt/NNN-namn/de/granskning.html`.

## Fyra kontroller

| Kontroll | Hur | Prov 2026-12-13 (inlagda fel) |
|---|---|---|
| **Betoning** | styrka och tonhöjd i den vokal Wiktionary säger ska vara betonad, mot ordets andra vokaler. Ser det lågt ut läser Macens nio tyska röster samma replik, och det larmar bara om Mama ligger under alla | 11 av 15 hittade, inga falsklarm på originalen. Ett av de missade stod sist i en fråga, och de hoppas över |
| **Uttal** | en modell som skriver ljud, inte ord | 7 av 9 hittade, dessutom svensk och amerikansk brytning. Missade *Küh* och *swei* |
| **Klippt** | filen börjar eller slutar mitt i ljudet, tystnad mitt i ett ord, hack i vågen | början 10 av 10, slut 10 av 10, lucka 9 av 10. En snygg skarv där en bit av ordet fattas: 5 av 10 |
| **I filmen** | letar upp varje röstfil i filmens ljud och ser om något fattas | 3 av 3, inga falsklarm på 153 repliker |

**Röd** = troligt fel. **Gul** = lyssna. Modellen hör barnsliga, ljusa och lekfulla tonlägen sämre, så ungefär var femte rad blir gul utan att något är fel.

## Gör så här

1. Kör verktyget.
2. Sortera fynden. Läs `betoning` och `klipp` först, de är säkrast och det Sanna hör mest. Ett **uttal**-fynd väger tungt när whisper också hör fel på raden, när flera ljud i samma ord är flaggade eller när samma ord flaggas i flera repliker. Ensamma gula ljud i *die, der, eine* och ljudord (*knirsch, plopp, mampf, gluck*) är oftast brus.
3. Säg aldrig att tyskan är godkänd. Säg vad som är kollat och vad som är kvar att lyssna på. Du kan inte själv höra ljudet.
4. **Be aldrig Sanna avgöra om tyskan låter rätt.** Hon kan inte bedöma det (Sanna 2026-12-13: *"jag kan inte bedöma om det är rätt eller fel"*, *"om du tror att det är fel, skapa nya lines"*). Du bestämmer: tror du att en replik är fel görs den om enligt nedan.
5. Svara kort: vilka repliker som var fel, vad som gjordes och hur nya tagningen mätte mot den gamla. Skriv betoningen så att en svensk kan läsa den: *le-o-PARD, ka-ROT-te, ma-RI-en-kä-fer*. Säg rakt ut vad som fortfarande är osäkert. Är något osäkert även efter omtagning är svaret en tysktalande, inte Sanna.

## Rätta

Omtagningar av enstaka repliker som du tror är fel görs utan att fråga (Sanna 2026-12-13). Hela avsnitt kostar mer: fråga först. Samla omtagningarna i en omgång, gör tre tagningar av varje och välj den som mäter bäst i kollen.

- **Klippt i röstfilen:** dela om originaltagningen med `verktyg/dela-tagning.py` (`SPRAK=de`) och flytta snittet. Finns inte slutet i tagningen: spela in repliken igen.
- **Klippt i filmen:** filen är hel, felet är tiden. Rätta i `storyboard/` så att repliken hinner klart före nästa rad eller bildklippet.
- **Betoning eller uttal:** spela in raden igen med grannraderna i samma tagning, så att tonen hänger ihop, och kör kollen på den nya filen. Blir det fel två gånger: prova en annan ordning i meningen eller ett annat ord ur `tysk-putsning/ordlista.md`. Accent i texten (*Leopárd*, *Maríenkäfer*) hjälpte inte på åtta försök (2026-12-13). Kolla filslutet på den nya tagningen: ett andetag före nästa replik kan följa med.
- **Larmar alla tagningar på samma ord** är det troligen mätningen som har fel, inte rösten. Så var det med *Marienkäfer*.
- **Byt i filmen utan att rendera om bilden:** samma start, styrka (−3 dBFS) och ungefär samma längd, `render.mjs <scen> --de --bara-ljud`, sedan mixen ur `satt-ihop.sh`
- Ett ord som blir fel gång på gång antecknas under "Svåra ord" nedan.

## Ordboken

`verktyg/uttal-de.json` fylls på från tyska Wiktionary när ett nytt ord dyker upp. Saknas ordet där kollas inte betoningen, och det står sist i rapporten. Lägg då in det för hand, t.ex. `"Karottennase": {"ipa": ["kaˈʁɔtn̩ˌnaːzə"], "ljud": ""}`. I sammansatta ord ligger tyngden nästan alltid på första ledets betonade stavelse. Säger ordboken fel sak om ett ord (fel uppslag): rätta raden, den skrivs inte över.

## Svåra ord

| Ord | Vad | Var |
|---|---|---|
| Leopard | ska vara le-o-PARD, blir ofta LE-o-pard sist i en replik | 077, replik 03 och 45, omtagna 2026-12-13 |
| zur Kuh | lät som *so cool* | 077, replik 12, omtagen 2026-12-13 |
| Malstift | ska vara MAL-stift. Larmar svagt (−3,7 mot tyska rösternas −2,6) i 076 replik 66 och i alla tagningar av 080 replik 25, troligen mätningen | 077, replik 33, omtagen 2026-12-13; 076/080 kvar 2026-12-16 |
| Eimer | whisper hör *einmal*, uttalet mäter rätt | 077, replik 42 |
| Knirsch | *sch* blir *s* i alla Mamas tagningar, inte hos de tyska rösterna | bytt till *Stapf, stapf!* i 064, replik 12 |
| Stöcke | *ö* blir *ä* i alla Mamas tagningar, inte hos de tyska rösterna | bytt till *Äste* i 064, replik 45 |
| rauskommen, umdreht | betoningen larmar i alla fyra tagningar (−12 till −14 dB, −4 till −8 dB), troligen mätningen | 076 replik 34, 080 replik 17 (2026-12-16) |
| Tschüss | *ü* blir *i* ibland, sist i ett par hej då | 075 replik 42, 43, omtagna 2026-12-16 |

**Hack 0,05 s in och 0,1 s före slutet** i filer delade före 2026-12-16 (bl.a. 067–069) är ett nollställt sampel från ffmpeg:s `silenceremove`, inte ett klipp i rösten. `dela-tagning.py` trimmar sedan dess själv och gör inte felet (080: 18 filer med hack blev 1, och det satt i tagningen). Ett hack som finns kvar: kolla om det finns i tagningen.

## Provat och bortvalt (2026-12-13)

- **Gemini som lyssnare:** Flash godkände en svensk och en amerikansk röst som läste tyska, och Flash och Pro gav motsatta svar om samma *Leopard*. Den läser manuset mer än den lyssnar. Krediterna tog slut innan det blinda betoningsprovet hann köras, så det är inte avgjort.
- **ElevenLabs Scribe** är också tal till text och gissar ord som whisper. Inte provat.
- **Azure Pronunciation Assessment** finns för tyska och ger poäng per ljud, men kräver ett konto. Nästa steg om den här kollen missar för mycket.

En tysktalande som lyssnar en gång på varje ny sorts avsnitt är fortfarande den säkraste kontrollen.
