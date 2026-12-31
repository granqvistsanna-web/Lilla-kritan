# A-mixen, "Bokstaven A" (2026-12-30, godkänd av Sanna samma dag). Planen: ../abc-vaska-mix-plan.md. Kör: bash ../../../../verktyg/rendera-plats.sh bash ../scenmix.sh abc-a-mix
# Från ett arbetsträd utan filmerna: HUVUD=<huvudmappen> före kommandot, då läses filmer, effekter och övergångar därifrån.
# typ | film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
#  - Introt: bash produktion/youtube/sang-intro-v2/fframes/render.sh rod "Bokstaven A" …/abc-a-mix/intro/intro-a.mp4 --utan-svep   (8,7 s, eget ljud)
#  - ABC väska A till 279,3 (slaget h1, bildklippet till bokstaven i helbild). Malins sista rad, "Nu åker älgen!", börjar 276,7.
#  - Pusslet: ambulansen ur pussel-abc-mix, till 39,2, precis innan brickan glider ut. Rakt klipp till ankungen, båda på samma papper.
#  - Apan till 253,5: hela A-dansen, mixens enda "Hej då! Vi ses snart!" och kritirisen (svart 253,0–253,57), sedan mixens kort ur svart.
H=${HUVUD:-$R}; Y=$H/produktion/youtube; E=$H/assets/ljud/effekter; KO=$H/verktyg/kritovergang
DELAR=(
  "kort|intro/intro-a.mp4|||||Intro"
  "sang|$Y/alfabet/abc-vaska/a/film/abc-vaska-a-klar.mp4|a-e5302a|279.3|279.3|0.4|ABC väska: älgen ska till simhallen"
  "pussel|$Y/pussel/pussel-abc-mix.mp4|a-f7c225|39.2|39.2|0.5|Pussel: ambulansen"
  "gissa|$Y/shorts/gissa/bokstaver/ankunge/ankunge-liggande-mix.mp4|||||Gissa teckningen: ankungen"
  "sang|$Y/alfabet/abc-a-recept-3/abc-a-recept-3.mp4|a-3b8fe0|253.5|253.5|0.2|Apan är hungrig"
  "kort|$Y/prenumerera/prenumerera.mp4|||||Prenumerera"
)
