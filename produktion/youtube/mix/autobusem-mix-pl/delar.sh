# Autobusem w świat (polska resa-mixen till Mała Kredka), 2027-01-01. Samma ordning och spel som ../resa-mix (plan där), på polska.
# Bygg från repots rot: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/autobusem-mix-pl/satt-ihop.sh   (spelen först, se satt-ihop.sh)
# typ | film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning | kapitel
# De tre första resorna slutar på gruppbilden, 0,2 s före klippet till nallens närbild ("Pa, pa, misiu!" hörs bara i djungeln, som spelas hel med kortet):
#   108-pl: klippet 307,93 -> 307,7 (+0,4 för öppningen ur introts svep = 308,1)   104-pl: 260,40 -> 260,2   106-pl: 277,33 -> 277,1   (mätt 2027-01-01)
N=$R/produktion/kritans-resa/nalle-flow/film
DELAR=(
  "kort|intro/intro.mp4|||||Intro"
  "sang|kallor/108-oppnad.mp4||308.1|308.1|0.5|Autobusem na wieś"
  "pussel|kallor/spel-1.mp4|a-4fae4a||||Puzzle i zgadywanki: piesek, konik, kwiatek, kotek, kaczka"
  "sang|$N/avsnitt-104-pl.mp4|a-f28d3c-h|260.2|260.2|0.5|Autobusem na sawannę"
  "pussel|kallor/spel-2.mp4|a-f7c225||||Puzzle i zgadywanki: nosorożec, wąż, samolot, struś, hipopotam"
  "sang|$N/avsnitt-106-pl.mp4|a-3b8fe0-h|277.1|277.1|0.5|Autobusem na biegun północny"
  "pussel|kallor/spel-3.mp4|a-2fb5a8||||Puzzle i zgadywanki: sanki, statek, bałwanek, rękawiczka, mors"
  "sang|$N/avsnitt-107-pl.mp4|a-4fae4a-h||||Autobusem do dżungli"
)
