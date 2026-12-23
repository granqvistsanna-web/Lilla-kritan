# Gissa ljudet: hemma (16:9, sv + en)

Tio saker hemifrån i formatet `format/gissa-ljudet.md`. Texterna i `plan.md`, `rost(-en).txt`, `youtube.md`. Kod, musik och ihopsättning följer `../gissa-ljudet-v2/`.

```bash
bash produktion/youtube/mix/gissa-ljudet-hemma/fframes/rendera.sh && bash verktyg/rendera-plats.sh bash produktion/youtube/mix/gissa-ljudet-hemma/satt-ihop.sh
```

| Vad | Var |
|---|---|
| Bilderna | `assets/rekvisita/gissa-ljudet-hemma/` (`bygg.py` gör vit kant och kritsiluett ur `original/`) |
| Rösterna | `assets/ljud/roster/gissa-ljudet-hemma(-en)/`, godkända av Sanna 2026-12-22. "Vad låter så?" är `roster/vad-later-sa-1` |
| Gissningsljuden | `ljud.py` jämnar `effekter/gissa-<sak>/` till `ljud/` och skriver `ljud.json`. Sannas val 2026-12-22 (`VAL` i `ljud.py`): nycklar och tandborste Ny A, kran, tvättmaskin, bok och säng Ny B (ElevenLabs, `lyssna.html`); dörr, klocka och dammsugare är kvar från Openverse. Telefonen är en mobilsignal gjord i kod, `ringsignal.py` (Sanna 2026-12-23: *"make more modern"*). Alla i rad: `provlyssna-ljud.m4a` |
| Introt | `../gissa-ljudet-liggande/intro-v2/` (sångintro v2-stilen, med jingel och eget kritsvep) |
| Outrot | `prenumerera/render.sh`: det gemensamma prenumerera-kortet, men irisen öppnas och sluts i filmens papper (`papper.png`) i stället för svart. Sedan tittar tre saker upp (`outro/`) |
| Hur sakerna lämnar bilden | `sak_info` i `fframes/src/lib.rs` |

- `prep.py` och `musik.py` läses från v2: ändras de där gäller det också här. `lib.rs` och `satt-ihop.sh` är kopior.
- Engelskan när kritan fyller (Sanna 2026-12-23: *"i wonder lines are a bit odd sounding"*): *"Hmm, what could it be?"*, *"Can you guess?"* eller *"What do you think it is?"* (`roster/en/undrar-1`–`3`, Shanny v4) i stället för *"Mmm. I wonder."*. Vilken sak som får vilken står i `undrar()` i `lib.rs`.
- `hor-du-2` säger "Hör du? Vem är det?" och används därför inte om saker.
- Tvättmaskinen (QA 2026-12-23): bilden är delad i lager i `tvatt/` (`bygg.py`), så att luckan stängs efter svaret och tvätten snurrar i vattnet när Malin säger det (`tvattmaskin()` i `lib.rs`). Siluetten är oförändrad.
- Avviker från `plan.md`: boken glider ut öppen (ingen bild på stängd bok), dörren glider ut i stället för att svänga, dammsugaren åker ut åt höger, tandborsten borstar fram och tillbaka och lyfter ut uppåt. Efter sängens "God natt!" sägs inget "Hej då!".
