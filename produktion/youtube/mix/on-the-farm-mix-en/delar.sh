# On the Farm (engelska bondgårdsmixen till Tiny Crayon TV), 2026-12-22. Bygg: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/on-the-farm-mix-en/satt-ihop.sh
# typ | film eller scen (utan .mp4) | övergång in i delen | bilden slutar (s efter start) | ljudet slutar | uttoning | kapitel | delens början (s)
# Tre leopardböcker (077, 075, 076) och tre sånger (082, 031, 081) med fem Guess the drawing, var och en före videon där saken syns.
# 077 och 075 klipps där stängningsraden börjar (render.mjs --en --tider: 077 rad 49 273,38; 075 rad 44 402,15). 076 sist och hel med bokens slutmusik.
# kallor/: sångerna hela, utan intro (031), prenumerera-kort och kritiris (sista rena bilden fryst), görs med klipp-sanger.sh. 080 är inte inspelad på engelska.
bok() { ls -d $A/$1-*/scener/boken | head -1; }
DELAR=(
  "gissa|$G/bondgarden/ko/ko-liggande-mix-en.mp4|||||Guess the drawing: cow"
  "bok|$(bok 077)/boken-en|b-4fae4a|273.3|273.3|0.4|Milking the Cow"
  "gissa|$G/bondgarden/traktor/traktor-liggande-mix-en.mp4|a-e5302a||||Guess the drawing: tractor"
  "sang|kallor/082.mp4|a-4fae4a-h||||Tractor Song"
  "bok|$(bok 075)/boken-en|b-f28d3c|402.1|402.1|0.4|The Leopard Feeds the Animals"
  "gissa|$G/bondgarden/far/far-liggande-mix-en.mp4|a-3b8fe0||||Guess the drawing: sheep"
  "sang|kallor/031.mp4|a-2fb5a8-h||||Brush Your Teeth on the Farm"
  "gissa|$G/lekplatsen/spade/spade-liggande-mix-en.mp4|a-e5302a||||Guess the drawing: shovel"
  "sang|kallor/081.mp4|b-f28d3c||||Little Carrot"
  "gissa|$G/bondgarden/hast/hast-liggande-mix-en.mp4|a-a8784e-h||||Guess the drawing: horse"
  "bok|$(bok 076)/boken-en|b-3b8fe0||||The Leopard Visits the Animals"
  "kort|$R/produktion/youtube/prenumerera/prenumerera-en.mp4|||||Subscribe"
)
