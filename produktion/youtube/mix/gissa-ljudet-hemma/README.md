# Gissa ljudet: hemma (16:9, sv + en)

Tio saker hemifrån i formatet `format/gissa-ljudet.md`. Texterna i `plan.md`, `rost(-en).txt`, `youtube.md`. Kod, musik och ihopsättning följer `../gissa-ljudet-v2/`.

```bash
bash produktion/youtube/mix/gissa-ljudet-hemma/fframes/rendera.sh && bash verktyg/rendera-plats.sh bash produktion/youtube/mix/gissa-ljudet-hemma/satt-ihop.sh
```

| Vad | Var |
|---|---|
| Bilderna | `assets/rekvisita/gissa-ljudet-hemma/` (`bygg.py` gör vit kant och kritsiluett ur `original/`) |
| Rösterna | `assets/ljud/roster/gissa-ljudet-hemma(-en)/`, godkända av Sanna 2026-12-22. "Vad låter så?" är `roster/vad-later-sa-1` |
| Gissningsljuden | `ljud.py` jämnar `effekter/gissa-<sak>/` till `ljud/` och skriver `ljud.json`. Sannas val 2026-12-22 (`VAL` i `ljud.py`): nycklar och tandborste Ny A, kran, tvättmaskin, bok och säng Ny B (ElevenLabs, `lyssna.html`); dörr, klocka och dammsugare är kvar från Openverse. Telefonen är en klassisk ringklocka med två klockor, "rrrring … rrrring" (Sanna 2026-12-24: *"more classic ring tone rrrr"*), gjord av `ringsignal.py` ur en CC0-inspelning, se `ljud.md`; mobilsignalen från 23/12 är `gissa-telefon-4`. Alla i rad: `provlyssna-ljud.m4a` |
| Introt | `../gissa-ljudet-liggande/intro-v2/` (sångintro v2-stilen, med jingel och eget kritsvep) |
| Outrot | `prenumerera/render.sh`: det gemensamma prenumerera-kortet, men irisen öppnas och sluts i filmens papper (`papper.png`) i stället för svart. Sedan tittar tre saker upp (`outro/`) |
| De rörliga delarna | `delar/bygg.py` skär dem ur bilderna till `delar/<sak>/` (ligger inte i git, `rendera.sh` gör dem om de saknas). `delarna()` i `fframes/src/lib.rs` rör dem |
| Hur sakerna lämnar bilden | `sak_info` i `fframes/src/lib.rs` |

- `prep.py` och `musik.py` läses från v2: ändras de där gäller det också här. `lib.rs` och `satt-ihop.sh` är kopior.
- Engelskan när kritan fyller (Sanna 2026-12-23: *"i wonder lines are a bit odd sounding"*): *"Hmm, what could it be?"*, *"Can you guess?"* eller *"What do you think it is?"* (`roster/en/undrar-1`–`3`, Shanny v4) i stället för *"Mmm. I wonder."*. Vilken sak som får vilken står i `undrar()` i `lib.rs`.
- `hor-du-2` säger "Hör du? Vem är det?" och används därför inte om saker.
- Tvättmaskinen (QA 2026-12-23): bilden är delad i lager i `tvatt/` (`bygg.py`), så att luckan stängs efter svaret och tvätten snurrar i vattnet när Malin säger det (`tvattmaskin()` i `lib.rs`). Siluetten är oförändrad.
- Varje sak rör sina egna delar i takt med sitt ljud (Sanna 2026-12-24: *"add more animation to objects overall"*). Slagen är mätta i `ljud/<sak>.m4a`; saken lämnar bilden först när ljudet är klart.
  - Dörren: stängs, ger efter vid varje knackning, handtaget går ner och den öppnas. Telefonen: skakar medan det ringer, står still i pausen, ringstrecken pulserar.
  - Nycklarna: svänger var för sig i ringen. Klockan: minutvisaren hoppar ett streck per tick, tickljudet spelas två gånger, benen går när den lämnar bilden.
  - Dammsugaren: munstycket går fram och tillbaka, smulor sugs in, slangen buktar. Kranen: tre droppar, handtaget lyfts, vattnet rinner till en pöl.
  - Tandborsten: borstar två drag per sekund, stråna böjs, skumbubblor. Boken: ett blad vänds på varje prassel. Sängen: kudden trycks ner på knarret, täcket höjs och sänks med gäspningen.
  - Tvättmaskinen är oförändrad.
- Boken har kritrader som text i stycken på båda sidorna och en liten bildruta (Sanna 2026-12-24), utan riktiga bokstäver.
- Avviker från `plan.md`: boken glider ut öppen (ingen bild på stängd bok), dörren glider ut, dammsugaren åker ut åt höger, tandborsten lyfter ut uppåt åt höger, kranen och nycklarna sjunker ut nedåt. Efter sängens "God natt!" sägs inget "Hej då!".
