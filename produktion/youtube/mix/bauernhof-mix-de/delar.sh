# Auf dem Bauernhof (tyska mixen till Kleine Kreide), 2026-12-16. Bygg: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/bauernhof-mix-de/satt-ihop.sh
# typ | scen (utan .mp4) | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i scenen (s)
# De fyra bondgårdsböckerna med leoparden (plan omgång 7 i kanal-de/plan.md): 077 → 075 → 076 → 080, sedan Abonnieren-kortet. Som Die vier Jahreszeiten.
# Böckerna är scenerna (boken-de + effekter, bokens intromusik läggs av motorn), klippta där stängningsraden börjar, efter leopardens
# Tschüss … Bis bald! (render.mjs --de --tider): 077 rad 49 271,3, 075 rad 44 398,9, 076 rad 44 368,0. 080 sist och hel med bokens slutmusik.
# Inga Rate mal!, inga nya röster, ingen ny musik. Byts en boks timing: mät om.
bok() { ls -d $A/$1-*/scener/boken | head -1; }
DELAR=(
  "bok|$(bok 077)/boken-de||271.3|271.3|0.4|Wir melken die Kuh"
  "bok|$(bok 075)/boken-de|a-f7c225|398.9|398.9|0.4|Der Leopard füttert die Tiere"
  "bok|$(bok 076)/boken-de|b-f28d3c|368.0|368.0|0.4|Der Leopard besucht die Tiere"
  "bok|$(bok 080)/boken-de|a-3b8fe0||||Der Leopard pflanzt Möhren"
  "kort|$R/produktion/youtube/prenumerera/prenumerera-de.mp4|||||Abonnieren"
)
