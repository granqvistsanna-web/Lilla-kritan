# Gissa ljudet: bädden

Instrumental bädd till 16:9-filmen *Gissa ljudet: djur och fordon* (sv och en). Den läggs **en gång under hela filmen** och startar inte om för varje teckning (Sanna 2026-12-22: *"create a slower more nice soundtrack with longer loop and dont restart for each teckning"*). Godkänd av Sanna 2026-12-22.

| Fil | Vad |
|---|---|
| `gissa-ljudet-bad.m4a` | Slingan, 256,0 s (4:16), 80 takter. Hela filen loopas, från 0 till 256,000 s |
| `gissa-ljudet-bad-prov-12min.m4a` | Slingan upprepad till 12 min (varv vid 4:16 och 8:32). Går att lägga direkt under filmen |
| `gissa-ljudet-bad-original.flac` | Samma slinga utan förlust, 48 kHz/24 bit. Bäst att loopa från |
| `gissa-ljudet-bad-original-tagning-1…3.mp3` | De tre tagningarna orörda, 281,6 s var |
| `gor-tagning-2.py`, `gor-tagning-3.py` | Planen (stilar, uteslutet, 11 delar à 8 takter) som skickades till ElevenLabs |
| `satt-ihop.py` | Fogar tagning 3 och 2 till slingan |

## Glada och neutrala: `glad/` (`gissa-glad-plockig` är standard i alla Gissa-mixar, Sanna 2026-12-22)
Bakgrund till gissandet, glad men inte för pigg, utan stark melodi. ElevenLabs Music `music_v2_5`, en tagning av varje 2026-12-22, C-dur, −20 LUFS, hela filen loopas.

| Fil | Längd | Tempo | Beställt |
|---|---|---|---|
| `gissa-glad-plockig.m4a` | 252,6 s | 76 BPM (sänkt från 80) | ukulele, pizzicato, marimba, kontrabas (song-id `dRaSospUqbC9SUsfEC2h`) |
| `gissa-glad-piano.m4a` | 223,3 s | 86 BPM (sänkt från 96) | filtpiano, gitarr, kontrabas, vispar (song-id `Se7NiXVRuKR2HrVvE6fa`) |

Gjorda med `glad/gor.py` (planen), `glad/slinga.py` (nivå och loop) och `lugn/tempo.py`. Mätt: 4,9 anslag/s i båda, inga tysta hål, inget klick i varvet. Vilka instrument som verkligen hörs är inte kontrollerat.

## Lugnare och längre: `lugn/` (reserv)
`lugn/gissa-ljudet-lugn.m4a`, 315,4 s (5:15), 70 BPM, C-dur, −20 LUFS. Hela filen loopas. För Gissa-mixarna, ett spår över många teckningar.

- ElevenLabs Music `music_v2_5`, tre genereringar à 8 min 2026-12-22. Tagning 1 och 2 kastades: samma fyra takter gick om hela vägen, med tysta hål (en fjärdedel av tiden). Tagning 3 (`witang1ofiGbXo1t3nq5`, `lugn/tagning-3.mp3`) fick egna ackord per del och `context_adherence: low`, och har 80 olika takter av 128. Planen står i `lugn/gor.py`.
- `lugn/satt-ihop.py` väljer de lugnaste delarna, jämnar nivån, tar ner diskanten ca 4 dB och fogar på taktettan. Partierna med mest rörelse ligger 2 dB lägre.
- `lugn/tempo.py` höjer tempot från 64 till 70 BPM med samma tonhöjd (Sanna 2026-12-22: *"now its a bit too slow"*). Annat tempo: samma skript med en annan siffra.
- Mätt: 3,1 anslag/s (den första: 4,1), 51 olika takter av 92, nästan ingen tystnad (0,1 % av tiden). Inga klick i fogarna.

## Musiken
- **ElevenLabs Music**, `music_v2_5`, `composition_plan`, 3 genereringar 2026-12-22. Beställt: filtpiano, nylongitarr, lite varm klarinett, lätt kontrabas, svag borstad shaker. Om alla instrument verkligen hörs är inte kontrollerat.
- **75 BPM**, 4/4, 3,2 s per takt, **C-dur** (samma tonart som den gamla bädden).
- Tagning 1 (song-id `8IRbIHwLZ1kQRcg3gomu`): används inte, halva låten gick i d-moll och klangen var dov.
- Tagning 2 (`RYVFGk5FoPCnKQCVrrLd`): varierar mest, men har sextondelar.
- Tagning 3 (`qhBV5GFO219IfPHSrfz7`): glesast, men samma 4 takter går om hela tiden. Därför är 2 och 3 sammanfogade.

| Tid | Tagning (takter) | Anslag/s |
|---|---|---|
| 0:00–0:51 | 3 (0–16), gles | 2,5 |
| 0:51–2:08 | 2 (64–88), mer rörelse | 5,2 |
| 2:08–2:59 | 3 (16–32), gles | 2,5 |
| 2:59–4:16 | 2 (16–40), mer rörelse | 5,1 |

Tagning 3 har ca 6 dB mindre bas under 110 Hz än originalet. Fogarna och loopvarvet ligger på taktettan med 120 ms överblandning strax före slaget.

## Mätningar
| | Ny | Gammal (`abc-bad-lang.m4a`) |
|---|---|---|
| Längd | 256,0 s | 62,4 s |
| Tempo | 75 BPM | 100 BPM |
| Ljudstyrka | −20,0 LUFS | −14,1 LUFS |
| Topp | −7,1 dBFS | −1,5 dBFS |
| Energi 1–4 kHz | 0,4 % | 6,2 % |
| Anslag/s | 4,1 i snitt | 4,6 |

- **Loopvarvet:** takten före −23,8 dB, takten efter −24,0 dB. Banden 120–4000 Hz skiljer högst 1,5 dB; basen under 120 Hz är 4,4 dB svagare efter. Inget klick (största provsteg 0,009, vanliga taktstreck 0,012). Just före slaget är det 2,6 dB tystare i ett par hundradelar än vid vanliga taktstreck.
- **De andra tre fogarna:** nivån skiljer högst 0,7 dB, inget klick.
- **Sång:** ingen. Röstseparation (demucs) på 80 s ur vardera tagning 2 och 3 gav −77 dB i röstspåret; whisper hör inga riktiga ord i slingan.
- Den avkodade m4a-filen är exakt lika lång som originalet, så loopen får ingen lucka.

Bädden är 6 dB svagare än den gamla. Ta hänsyn till det när nivån sätts i filmen.
