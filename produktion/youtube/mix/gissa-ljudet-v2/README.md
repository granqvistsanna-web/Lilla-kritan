# Gissa ljudet v2: djur och fordon (16:9, sv + en)

Ny version av `../gissa-ljudet-liggande/` (den är publicerad och rörs inte). Sannas önskemål 2026-12-22: *"redraw all with just siluette instead"*, *"dont use the crayon transition for each video it gets repetitive"*, *"create a slower more nice soundtrack with longer loop and dont restart for each teckning"*.

## Bygga hela filmen

Från repots rot. Kräver ca 4 GB ledigt. Tog för fem saker ca 25 s per klipp, två åt gången.

```bash
bash produktion/youtube/mix/gissa-ljudet-v2/fframes/rendera.sh && bash verktyg/rendera-plats.sh bash produktion/youtube/mix/gissa-ljudet-v2/satt-ihop.sh
```

Ger `gissa-ljudet-v2.mp4` och `-en.mp4`, `.srt` och `kapitel(-en).txt`. Bara några saker: `rendera.sh ko bil`. Lite diskutrymme: ett språk åt gången med `SPRAKEN=sv` före båda kommandona och `STAD=1` före `satt-ihop.sh` (klippen tas bort när de är inlagda). Kort prov: se överst i `satt-ihop.sh`.

| fil | vad |
|---|---|
| `fframes/prep.py` | mäter bilderna: `data/<sak>.json` med kontur, hål och fyllningens väg. Nya bilder ur `assets/rekvisita/gissa-siluett/siluett.json`, annars den gamla bilden |
| `fframes/src/lib.rs` | klippet: tiderna överst, kritan, siluetten, avslöjandet, livet |
| `ljud.json` | gissningsljuden (`fil`, `langd`, valfritt `x`, `ss`, `fade`); nivån mäts och sätts i koden. `buss-kor` är motorn när bussen kör |
| `musik.py` | musiken en gång under hela filmen, jämnt på samma låga nivå (Sanna 2026-12-22: *"keep music at an even low volume"*; `--prov` testar) |
| `satt-ihop.sh` | intro och prenumerera-kort (samma filer som hemma), skarvar, kritsvep, ljudnivå per klipp, musik, undertexter, kapitel |
| `outro/` | outrot med filmens gris, ko och får: `bygg-figurer.py` lägger på ansiktena, `index.html` rörelsen. Utan logotyp (`UTAN_LOGO`, Sanna 2026-12-22). Ta bort `outro(-en).mp4` för att rendera om |
| `rost/tag-saga.m4a` | *"Tåget säger tuff tuff."* (bara svenska), kopplad i `EGEN_SAGA` i `lib.rs` |
| `klipp/` | klippen utan musik, med `.srt` och `.tyst` (när ljuden och rösten hörs) |

**Vem eller vad** (Sanna 2026-12-23): djuren får *"Vem låter så?"*, fordonen *"Vad låter så?"*, *"Hör du? Vad är det?"* (`roster/hor-du-3`) och *"Hmm … vad låter så?"* (`roster/vad-later-sa-2`), samma på engelska (*who* / *what*). Listan är `FORDON` i `lib.rs`. På engelska är *"Mmm. I wonder."* bytt mot *"Can you guess?"* och *"What do you think it is?"* (`undrar()` i `lib.rs`).

**Siluettens stil:** sakens egen färg med svag skuggning (Sanna 2026-12-22: *"egen färg svag skuggning"*). `gissa-siluett/siluett/<sak>.png` (skillen `kritsiluett`) visas som den är genom kritans mask, och kritan får samma färg. En sak som ännu saknar kritsiluett får en mörk reserv, och `prep.py` skriver `OBS` för den.
