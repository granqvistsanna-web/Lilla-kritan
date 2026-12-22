# Na farmie (polska bondgårdsmixen till Mała Kredka), 2026-12-22. Bygg: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/farma-mix-pl/satt-ihop.sh
# typ | film eller scen (utan .mp4) | övergång in i delen | bilden slutar (s efter start) | ljudet slutar | uttoning | kapitel | delens början (s)
# De fyra polska bondgårdsböckerna med leoparden, samma ordning som Auf dem Bauernhof (077, 075, 076, 080), med de två polska bondgårdspusslen.
# 077, 075 och 076 klipps där stängningsraden börjar (render.mjs --pl --tider: 077 rad 49 263,77; 075 rad 44 395,17; 076 rad 44 355,91). 080 sist och hel med bokens slutmusik.
bok() { ls -d $A/$1-*/scener/boken | head -1; }
DELAR=(
  "bok|$(bok 077)/boken-pl||263.7|263.7|0.4|Doimy krówkę"
  "pussel|$PU/pussel-mix-9-pl.mp4|c-000000||||Puzzle: owieczka, kura, kurczaczek"
  "bok|$(bok 075)/boken-pl|a-f7c225|395.1|395.1|0.4|Lamparcik karmi zwierzątka"
  "bok|$(bok 076)/boken-pl|b-f28d3c|355.9|355.9|0.4|Lamparcik odwiedza zwierzątka"
  "pussel|$PU/pussel-mix-9b-pl.mp4|c-000000-h||||Puzzle: strach na wróble, stodoła, traktor"
  "bok|$(bok 080)/boken-pl|a-3b8fe0||||Lamparcik i marchewki"
  "kort|$R/produktion/youtube/prenumerera/prenumerera-pl.mp4|||||Subskrybuj"
)
