# God natt-mixen (2026-12-22, UTKAST 3): sovvideorna nyast först (Sanna 22/12: "newest videos first", "inkl pussel och gissa teckningen", "exkl kaninen sover").
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# Ingen del säger "Vi ses snart!": klippen ligger efter Malins sista hej då (whisper 22/12). Sist vaggvisan 105 Blunda, blunda (Kritans musik, förhandsvisning --snabb 22/12, granska): hela sången, kritringen stänger till svart, sedan kortet.
#  - 026: till 230,0, efter "Hej då." (227,6), före "Hej då. Vi ses snart." (234,2).
#  - 093: slutfilmen (granska 21/12) till kritirisen (194,63, verktyg/iris-start.py på scenen).
#  - 073: boken till 233,0, efter "Hej då, ekorren!" (232,2), före "Och hej då, kaninen! Vi ses!" (233,4) och stängningen.
#  - 016: kallor/016-fryst.mp4 (frys.sh: bilden fryst före irisen 151,87, sången orörd), 9,9–146,1 som i jul-mixen.
#  - 056: till 183,2, före "Hej då! Vi ses snart!" (183,44).
#  - Gissa: de nya med sovtema (22/12, Sanna valde pyjamasen, kudden och sängen; granska). Sängen före 056, där räven hoppar upp i sängen.
#  - Pussel: mix 6 (badankan, paraplyet, tandborsten: kvällsrutinen) och mix 9 (fåret, hönan, kycklingen: djuren ur 093).
DELAR=(
  "intro|$INTROMAPP/intro.mp4|||||Intro"
  "gissa|$G/godnatt/pyjamas/pyjamas-liggande-mix.mp4|a-8e44c9||||Gissa teckningen: pyjamasen"
  "sang|$A/093-god-natt-bondgarden-i-boken/film/avsnitt-093.mp4|a-2b3a8f-h|194.63|194.63|0.5|God natt, bondgården"
  "gissa|$G/godnatt/kudde/kudde-liggande-mix.mp4|a-8e44c9-h||||Gissa teckningen: kudden"
  "bok|$A/073-kaninen-och-stjarnorna-i-boken/scener/boken/boken|a-2e78d2|233.0|233.0|0.4|Kaninen och stjärnorna i boken"
  "pussel|$PU/pussel-mix-6.mp4|c-000000|114.2|114.2|0.4|Pussel: badankan, paraplyet, tandborsten"
  "sang|kallor/016-fryst.mp4|a-3b8fe0|146.10|146.10|0.5|Blinka lilla stjärna|9.9"
  "gissa|$G/godnatt/sang/sang-liggande-mix.mp4|a-8e44c9||||Gissa teckningen: sängen"
  "djur|$A/056-raven-gar-och-lagger-sig/scener/sovrummet/sovrummet|a-2b3a8f-h|183.2|183.2|0.4|Räven går och lägger sig"
  "pussel|../mix-9/kallor/pussel-mix-9.mp4|c-000000-h||||Pussel: fåret, hönan, kycklingen"
  "djur|$A/026-zebran-gar-och-lagger-sig/scener/sovrummet/sovrummet|a-2e78d2-h|230.0|230.0|0.5|Zebran går och lägger sig"
  "sang|$A/105-blunda-blunda/scener/natten/natten.mp4|a-2b3a8f-h||||Blunda, blunda"
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera"
)
