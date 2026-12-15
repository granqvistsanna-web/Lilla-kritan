# Color Songs (engelska färgsångsmixen på Tiny Crayon TV), 2026-12-15: sju färdiga engelska färgsånger, hela och oklippta, inget nytt ljud.
# Motorn är ../scenmix.sh (som mix-8): ett engelskt intro (jingel-en, 9 s), kritövergång (skillen kritovergang) i varje skarv, prenumerera-en sist.
# typ | film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# Början = första bilden efter filmens eget intro-svep (paper, kritan ritar). Slutet = där kritirisen blivit svart (blackdetect), räknat från delens början.
# 012 och 006 v2 har prenumerera-kortet direkt efter scenen: 012 slutar vid sin kritiris (186,7), 006 v2 vid sista scenbilden (266,4).
# 005, 007, 014 har kortintrot (kortet blir papper ca 10,8 s); 011 och 006 v2 öppnar ur sitt svep ca 9,6; 012 ca 8,3; 019 har 11,3 s intro.
# Rosa kommer två gånger (005 först, 019 sist). Aldrig samma färg två gånger i rad.
INTROMAPP=intro
DELAR=(
  "intro|$INTROMAPP/intro.mp4|||||Intro"
  "sang|$A/005-rosa-bilen/film/avsnitt-005-en.mp4|a-e93c8f-h|201.95|201.95|0.5|The Pink Song|11.0"
  "sang|$A/011-gula-helikoptern/film/avsnitt-011-en.mp4|a-f7c225|230.15|230.15|0.5|The Yellow Song|10.0"
  "sang|$A/012-bla-mopeden/film/avsnitt-012-en-final.mp4|a-3b8fe0-h|178.20|178.20|0.5|The Blue Song|8.5"
  "sang|$A/006-orange-baten/v2/film/avsnitt-006-v2-en.mp4|a-f28d3c|256.40|256.40|0.5|The Orange Song|10.0"
  "sang|$A/014-grona-traktorn/film/avsnitt-014-en.mp4|a-4fae4a-h|200.70|200.70|0.5|The Green Song|11.0"
  "sang|$A/007-bruna-ladbilen/film/avsnitt-007-en.mp4|a-a8784e|186.75|186.75|0.5|The Brown Song|11.0"
  "sang|$A/019-rosa-favoritfarg/film/avsnitt-019-en.mp4|a-e93c8f-h|187.30|187.30|0.5|Pink Is My Favorite Color|11.3"
  "kort|$R/produktion/youtube/prenumerera/prenumerera-en.mp4|||||Subscribe|0.75"
)
