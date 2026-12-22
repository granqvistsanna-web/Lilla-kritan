# Gissa ljudet: hemma (16:9, sv + en)

Tio saker hemifrån i formatet `format/gissa-ljudet.md`. Texterna i `plan.md`, `rost(-en).txt`, `youtube.md`. Kod, musik och ihopsättning följer `../gissa-ljudet-v2/`.

```bash
bash produktion/youtube/mix/gissa-ljudet-hemma/fframes/rendera.sh && bash verktyg/rendera-plats.sh bash produktion/youtube/mix/gissa-ljudet-hemma/satt-ihop.sh
```

| Vad | Var |
|---|---|
| Bilderna | `assets/rekvisita/gissa-ljudet-hemma/` (`bygg.py` gör vit kant och kritsiluett ur `original/`) |
| Rösterna | `assets/ljud/roster/gissa-ljudet-hemma(-en)/`, godkända av Sanna 2026-12-22. "Vad låter så?" är `roster/vad-later-sa-1` |
| Gissningsljuden | `ljud.py` jämnar `effekter/gissa-<sak>/` till `ljud/` och skriver `ljud.json`. Sannas val 2026-12-22 (`VAL` i `ljud.py`): nycklar och tandborste Ny A, kran, tvättmaskin, bok och säng Ny B (ElevenLabs, `lyssna.html`); dörr, telefon, klocka och dammsugare är kvar från Openverse. Alla i rad: `provlyssna-ljud.m4a` |
| Introt | `../gissa-ljudet-liggande/intro-v2/` (sångintro v2-stilen, med jingel och eget kritsvep) |
| Outrot | `prenumerera/render.sh`: det gemensamma prenumerera-kortet, men irisen öppnas och sluts i filmens papper (`papper.png`) i stället för svart. Sedan tittar tre saker upp (`outro/`) |
| Hur sakerna lämnar bilden | `sak_info` i `fframes/src/lib.rs` |

- `prep.py` och `musik.py` läses från v2: ändras de där gäller det också här. `lib.rs` och `satt-ihop.sh` är kopior.
- `hor-du-2` säger "Hör du? Vem är det?" och används därför inte om saker.
- Avviker från `plan.md`: boken glider ut öppen (ingen bild på stängd bok), dörren glider ut i stället för att svänga, dammsugaren åker ut åt höger, tandborsten borstar fram och tillbaka och lyfter ut uppåt. Efter sängens "God natt!" sägs inget "Hej då!".
