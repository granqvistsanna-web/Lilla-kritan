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
| `fframes/ansikten.json` | den här filmens ögon, näsborrar, mun och kinder för de tolv djuren, ovanpå `siluett.json` (som är delad och orörd): `nasa` `[x, y, rx, ry, (lutning)]`, `mun` `[x, y, bredd, (lutning)]` |
| `fframes/src/lib.rs` | klippet: tiderna överst, kritan, siluetten, avslöjandet, livet |
| `ljud.json` | gissningsljuden (`fil`, `langd`, valfritt `x`, `ss`, `fade`); nivån mäts och sätts i koden. `buss-kor` är motorn när bussen kör |
| `musik.py` | musiken en gång under hela filmen, jämnt på samma låga nivå (Sanna 2026-12-22: *"keep music at an even low volume"*; `--prov` testar) |
| `satt-ihop.sh` | intro och prenumerera-kort (samma filer som hemma), skarvar, kritsvep, ljudnivå per klipp, musik, undertexter, kapitel |
| `outro/` | outrot med filmens gris, ko och får: `bygg-figurer.py` lägger på ansiktena, `index.html` rörelsen. Utan logotyp (`UTAN_LOGO`, Sanna 2026-12-22). Ta bort `outro(-en).mp4` för att rendera om |
| `rost/tag-saga.m4a` | *"Tåget säger tuff tuff."* (bara svenska), kopplad i `EGEN_SAGA` i `lib.rs` |
| `klipp/` | klippen utan musik, med `.srt` och `.tyst` (när ljuden och rösten hörs) |

**Vem eller vad** (Sanna 2026-12-23): djuren får *"Vem låter så?"*, fordonen *"Vad låter så?"*, *"Hör du? Vad är det?"* (`roster/hor-du-3`) och *"Hmm … vad låter så?"* (`roster/vad-later-sa-2`), samma på engelska (*who* / *what*). Listan är `FORDON` i `lib.rs`. På engelska är *"Mmm. I wonder."* bytt mot *"Can you guess?"* och *"What do you think it is?"* (`undrar()` i `lib.rs`).

**Siluettens stil:** sakens egen färg med svag skuggning (Sanna 2026-12-22: *"egen färg svag skuggning"*). `gissa-siluett/siluett/<sak>.png` (skillen `kritsiluett`) visas som den är genom kritans mask, och kritan får samma färg. En sak som ännu saknar kritsiluett får en mörk reserv, och `prep.py` skriver `OBS` för den.

**Ansiktena, andra genomgången** (Sanna 2026-12-25: *"horse and cow and hen need 2 nostrils"*, *"place nostrols above the mouth"*): kon, fåret, hästen, hönan, ankan, hunden och grodan har två näsborrar, alltid rakt ovanför munnen (på fåglarna ovanför näbbens munlinje). Grisens sitter högre upp på trynet. Kattens nos ligger mitt över munnen i stället för i kanten, och hundens mun under nosen. Huvuden i ren profil har kvar ett öga. Före och efter: `ansikten/alla-djur-fore-efter-2.png` (`ansikten/ark.py`). Bara den svenska filmen, dess klipp och dess outro är omgjorda. Den engelska filmen är uppladdad (12 jan 2027) med de gamla ansiktena, och `klipp/*-en.mp4` och `outro/outro-en.mp4` är från 24/12: rendera om dem först om den engelska filmen ska byggas om.

**Ansiktena och ljuden, tredje genomgången** (Sanna 2026-12-27: *"better 1 eye for cat"*, *"nose should be at tip"*, *"remove frog mouth"*, *"move nose and mouth for sheep more profile"*): katten, fåret och musen har ett öga, eftersom huvudena är i profil. Kattens nos sitter i spetsen, fårets och biets mun längst fram, kons öga närmare mulen, grodan har ingen ritad mun. Ljud: musen 4, traktorn 3, tåget 8, bussen 2 och flygplanet 2 (se `ljud.md`, `gor-ljud.py`). Bara de svenska klippen och `gissa-ljudet-v2.mp4` är omgjorda, inte den engelska filmen. `../fordon-mix` använder klippen härifrån och får de nya fordonsljuden när den byggs om.

**Tre fordon till, för fordon-mixen (2026-12-25, Sanna: *"Gör tre nya"*):** helikoptern, brandbilen och raketen. De är inte med i den här filmen, bara som klipp (`klipp/helikopter.mp4`, `brandbil.mp4`, `raket.mp4`, svenska) till `../fordon-mix/spel.sh`. Bilderna och prompterna ligger i `assets/rekvisita/gissa-siluett/`, lätena är samma som i teckningarna (`helikopter-start`, `siren`, `raket-start`, klippta till 2–2,5 s i `ljud.json`) och replikerna tas ur `shorts/gissa/fordon/<sak>/`. Livet `Lyfta` i `lib.rs` är nytt: helikoptern lyfter, svävar och flyger ut, raketen skakar och åker rakt upp. Rendera om: `SPRAKEN=sv bash fframes/rendera.sh helikopter brandbil raket`. Engelska finns inte för helikoptern och raketen (ingen `en/` i deras mappar).

**Bussen och raketen, 2026-12-26** (Sanna: *"behöver bättre mer passande ljud för buss och raket, samt en raket som är helt silver och så kanske rösten säger rakten åker ut i rymden"*): bussen har `gissa-buss-3` (riktig motor, broms och luftpys, ingen tuta), raketen har Sannas egen raketstart (`raket-start-2`, samma som i 071) och är helt silver. Repliken *"Raketen åker ut i rymden!"* är kopplad i `EGEN_SAGA` men **inte inspelad** (ElevenLabs-krediterna var slut). Tills `rost/raket-saga.m4a` finns säger klippet *"Raketen är silver."* När krediterna är tillbaka: spela in `raket-saga  [excited] Raketen åker ut i rymden!` med `verktyg/eleven-repliker.py … --sprak sv`, lägg filen i `rost/`, kör `SPRAKEN=sv bash fframes/rendera.sh raket` och sedan `../fordon-mix/spel.sh 1`. Bussens ljud byttes igen 2026-12-27, till tagning 2.
