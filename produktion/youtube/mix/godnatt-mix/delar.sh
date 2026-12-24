# God natt-mixen (2026-12-22, UTKAST 5 2026-12-23: sångintro v2, nya prenumerera-kortet och färdiga 105): sovvideorna nyast först (Sanna 22/12: "newest videos first", "inkl pussel och gissa teckningen", "exkl kaninen sover").
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s) | delens mål i LUFS (tomt = -15)
# Ingen del säger "Vi ses snart!": klippen ligger efter Malins sista hej då (whisper 22/12). Sist vaggvisan 105 Blunda, blunda (Kritans musik, färdig 1080p ur fframes 22/12): hela sången, kritringen stänger till svart, sedan kortet.
#  - 026: till 230,0, efter "Hej då." (227,6), före "Hej då. Vi ses snart." (234,2).
#  - 093: slutfilmen (granska 21/12) till kritirisen (194,63, verktyg/iris-start.py på scenen).
#  - 073: boken till 233,0, efter "Hej då, ekorren!" (232,2), före "Och hej då, kaninen! Vi ses!" (233,4) och stängningen.
#  - 016: kallor/016-fryst.mp4 (frys.sh: bilden fryst före irisen 151,87, sången orörd), 9,9–146,1 som i jul-mixen.
#  - 056: till 183,2, före "Hej då! Vi ses snart!" (183,44).
#  - Gissa: de nya med sovtema (22/12, Sanna valde pyjamasen, kudden och sängen; granska). Sängen före 056, där räven hoppar upp i sängen.
#  - Gissa ur Codex (22/12, Sanna: "bring more gissa teckning from codex session", hårborsten och tre till; granska): badkaret, tandkrämen, hårborsten, boken.
#    Täcket och månen är inte med: de syns redan i 093 och 073. Tandkrämen före pusslet med tandborsten, boken före 026 (godnattsagan).
#  - Pussel: mix 6 (badankan, paraplyet, tandborsten: kvällsrutinen) och mix 9 (fåret, hönan, kycklingen: djuren ur 093).
# Intro: sang-intro-v2/fframes/render.sh morkbla "God natt" (8,7 s), typ kort = filens eget ljud. Det slutar i sitt eget kritsvep, så första Gissa öppnas ur samma blå (kallor/oppna.sh). Gamla introt: intro-v1/
# UTKAST 6 (2026-12-23, granskning-utkast-5.md): ny ordning (Sanna: "Ny ordning") efter bondgården kommer kudden, fårpusslet och pyjamasen, så att sista tredjedelen
# bara har två korta Gissa på ljust papper. Räven och zebran ur kallor/*-sover.mp4 (kallor/sover.sh): djuret sover ca 5 s i bild, "Vi ses snart" utsläckt, typ sang = filens eget ljud.
# Nedtrappning i ljud: zebran -16, vaggvisan -17 (nionde fältet). Kvällsvariant av intro och kort (Sanna 23/12: "make the evening intro and card too", sang-intro-v2/fframes render.sh --kvall).
# Skarven intro → badkaret: kallor/oppna.sh intro/intro-kvall.mp4 tonar introts svep över i övergångens täckbild (not 0:09).
# UTKAST 7 (2026-12-24): bara 105:s bild är ny (mjukare rörelse och blundande, nya kaninriggen). Bilden före 23:10,2, kortet och hela ljudet är kopierade ur utkast 6.
# kallor/badkar-oppnad.mp4 är nyare (23/12 22:48) än utkast 6 och 7: nya badkaret kommer med först när mixen byggs om från början.
DELAR=(
  "kort|intro/intro-kvall.mp4|||||Intro"
  "gissa|kallor/badkar-oppnad.mp4|||||Gissa teckningen: badkaret"
  "sang|$A/093-god-natt-bondgarden-i-boken/film/avsnitt-093.mp4|a-2b3a8f-h|194.63|194.63|0.5|God natt, bondgården"
  "gissa|$G/godnatt/kudde/kudde-liggande-mix.mp4|a-8e44c9-h||||Gissa teckningen: kudden"
  "pussel|../mix-9/kallor/pussel-mix-9.mp4|c-000000-h||||Pussel: fåret, hönan, kycklingen"
  "gissa|$G/godnatt/pyjamas/pyjamas-liggande-mix.mp4|a-8e44c9-h||||Gissa teckningen: pyjamasen"
  "bok|$A/073-kaninen-och-stjarnorna-i-boken/scener/boken/boken|a-2e78d2|233.0|233.0|0.4|Kaninen och stjärnorna i boken"
  "gissa|$G/godnatt/tandkram/tandkram-liggande-mix.mp4|a-8e44c9||||Gissa teckningen: tandkrämen"
  "pussel|$PU/pussel-mix-6.mp4|c-000000|114.2|114.2|0.4|Pussel: badankan, paraplyet, tandborsten"
  "gissa|$G/godnatt/harborste/harborste-liggande-mix.mp4|a-8e44c9-h||||Gissa teckningen: hårborsten"
  "sang|kallor/016-fryst.mp4|a-3b8fe0|146.10|146.10|0.5|Blinka lilla stjärna|9.9"
  "gissa|$G/godnatt/sang/sang-liggande-mix.mp4|a-8e44c9||||Gissa teckningen: sängen"
  "sang|kallor/056-sover.mp4|a-2b3a8f-h|188.4|188.4|0.4|Räven går och lägger sig"
  "gissa|$G/godnatt/bok/bok-liggande-mix.mp4|a-8e44c9||||Gissa teckningen: boken"
  "sang|kallor/026-sover.mp4|a-2e78d2-h|238.4|238.4|0.8|Zebran går och lägger sig||-16"
  "sang|$A/105-blunda-blunda/film/blunda-blunda.mp4|a-2b3a8f-h||||Blunda, blunda||-17"
  "kort|kallor/prenumerera-kvall.mp4|||||Prenumerera"
)
