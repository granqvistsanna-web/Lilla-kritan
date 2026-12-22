# Avsnitt 105 – Blunda, blunda (Kritans musik)

En vaggvisa i **Kritans musik** ([`format/kritans-musik.md`](../../format/kritans-musik.md)), sorten **saken växer**: allt händer vid den stora ladan på kullen, och det som växer är natten. Den görs för att ligga sist i God natt-mixen (`produktion/youtube/mix/godnatt-mix/`).

## Status

| Grind | Status |
|---|---|
| 0 · Sångtext | ✅ Sanna 2026-12-22 (*"Ja, kör"*). Hon bad sedan om fler rim (*"make sure there are rhymes"*), och Suno-prompten fick blinkar/vinkar i refrängen, men tagningen hon valde sjunger den första refrängen (vän/igen två gånger) |
| Sången | ✅ Sannas Suno-tagning 2026-12-22 (filen hette *Frukten Dansar (2)*), `sang.m4a` (original `sang-original.m4a`), 2:26, oförändrad. Ca 108 slag per minut. Orden och slagen i `storyboard/takt.mjs`. ElevenLabs-tagningarna i `sang/` är reserver |
| Ladan | Sanna 2026-12-22: *"more beautiful scene but open doors and show bed inside, use the big lada"*, *"sheep sleep in hay"*, *"add little lykta next to lamb"*, *"remove yellow house"*. Flow-förlagan `provbild/ladan-natt-1.jpeg`, kortet [`ladan-oppen`](../../rekvisita/ladan-oppen.md) |
| 2 · Förhandsvisning | ⏳ `scener/natten/natten.mp4` (`--snabb`) |
| 3 · Slutrendering | – |

## Kort

| | |
|---|---|
| **Sort** | saken växer: kameran glider, världen står still, natten växer |
| **Figur** | kaninen ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md), v2-riggen, lägger sig med `laggaSig`) med nallen |
| **Vän** | lammet (093:s levande rigg `lamm-fyra`), i höet inne i ladan |
| **Saken** | natten: solen, stjärnorna, månen med ansikte |
| **Plats** | den stora ladan med öppna dörrar på kullen, 093:s himmel, kullar och mark |
| **Refrängens krok** | *Blunda, blunda* |
| **Koreografin** | *blunda* (1): månen och kaninen blundar · *blunda* (2): blundar och lutar huvudet · *god natt*: månen ler och nickar, kaninen vinkar (står) eller ler (ligger) |
| **Det som förändras** | refräng 1: kvällsljus, kaninen står i dörröppningen · refräng 2: lammet sover, kaninen ligger i sängen med täcket uppdraget · refräng 3: alla sover, kaninen blundar hela refrängen och månen somnar sist |
| **Mellanspelet** | fem stjärnor dansar på ren nattblå botten (16 slag), raka klipp på slaget in och ut |
| **Stora ögonblicket** | *En, två, tre små stjärnor till*: tre stora stjärnor tänds med siffrorna 1, 2, 3 som klistermärken |
| **Intro** | titeln **Blunda, blunda** i solnedgångshimlen, kameran glider ner till ladan |
| **Titelns färg** | nattblå `#4B4BB0` |
| **Slutet** | kameran glider in till kaninens sovande ansikte, zzz, kritringen till svart när sången klingat ut (i stället för dans och vink, eftersom det är en vaggvisa) |

## Sångtexten (som den sjungs)

```
[Verse]
Solen går sakta ner,
stjärnorna blir fler och fler.
Månen lyser på vårt hus,
nu släcker vi lampans ljus.

[Chorus]
Blunda, blunda, lilla vän,
god natt, vi ses i morgon igen.
Blunda, blunda, lilla vän,
god natt, god natt, vi ses igen.

[Verse]
Lammet lägger sig på ängen,
kaninen kryper ner i sängen.
Nallen ligger mjuk och varm,
tätt intill i kaninens arm.

[Chorus] …

[Instrumental Break]

[Verse]
En, två, tre små stjärnor till,
alla djuren ligger still.

[Chorus] …
```

## Bild för bild (sångens tid)

| Tid | Rad | Bild |
|---|---|---|
| 0–10 | intro | titeln i solnedgången, kameran glider ner till ladan |
| 10–13 | *Solen går sakta ner* | solen sjunker |
| 13–17 | *stjärnorna blir fler och fler* | upp i himlen, fem stjärnor tänds på orden och slagen |
| 17–21 | *Månen lyser på vårt hus* | månen kommer upp över ladan och lyser upp |
| 21–25 | *nu släcker vi lampans ljus* | ladans runda fönster släcks på *ljus*, lyktan skruvas ner |
| 27–45 | refräng 1 | månen (klipp) → kaninen (klipp) → lågt med båda (glid) |
| 46–53 | *Lammet lägger sig …* | lammet i höet lägger sig |
| 53–57 | *kaninen kryper ner i sängen* | ett hopp upp i sängen, hon lägger sig på sidan |
| 57–67 | *Nallen … tätt intill* | nallen lutar sig och glider intill, täcket dras upp |
| 67–86 | refräng 2 | samma koreografi, kaninen i sängen |
| 86–95 | mellanspel | stjärnorna dansar på ren botten |
| 95–103 | mellanspel | lammet sover, glid till sängen |
| 103–107 | *En, två, tre små stjärnor till* | tre stjärnor och siffror |
| 107–112 | *alla djuren ligger still* | helbild, kaninen somnar på *still* |
| 116–135 | refräng 3 | månen blundar sist och somnar |
| 135–146,6 | utklang | in till kaninens ansikte, kritringen |

## Filerna

| Fil | Vad |
|---|---|
| `sang.m4a` | sången, oförändrad |
| `storyboard/takt.mjs` | `SANG`, `SLAG`, `ORD`, `REFR`, `MELLAN` |
| `scener/natten/natten.js` | scenen |
| `sang/suno.md` | Suno-prompten, `plan.py` och ElevenLabs-reserverna |
| `provbild/` | Flow-förlagan till ladan |
