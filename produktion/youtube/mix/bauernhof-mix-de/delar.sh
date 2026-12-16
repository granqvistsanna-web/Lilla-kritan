# Auf dem Bauernhof (tyska mixen till Kleine Kreide), 2026-12-16. Bygg: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/bauernhof-mix-de/satt-ihop.sh
# typ | scen (utan .mp4) | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i scenen (s)
# De fyra bondgårdsböckerna med leoparden (plan omgång 7 i kanal-de/plan.md): 077 → 075 → 076 → 080, sedan Abonnieren-kortet.
# Böckerna är scenerna (boken-de + effekter, bokens intromusik läggs av motorn), klippta där stängningsraden börjar, efter leopardens
# Tschüss … Bis bald! (render.mjs --de --tider): 077 rad 49 271,3, 075 rad 44 398,9, 076 rad 44 368,0. 080 sist och hel med bokens slutmusik.
# Sanna 16/12 (feedback 5:22): "we need to mix in some gissa teckning and puzzles in between". Varje skarv får ett Rate mal och två pussel,
# omväxlande ordning. Rate mal (liggande mixläge, --de): kon efter kobok 077, hästen före 076 (där hästen bor), katten efter 076:s katter.
# Tiergeschichten-mixen har traktorn, hunden och ankan. Pusslen är mix 9:s sex bondgårdspussel på tyska (pussel-prov.py pussel-bauernhof-N --de --hd,
# Mama, pussel/de/rost.txt), två per film. Ingen ny musik. Byts en boks timing: mät om.
bok() { ls -d $A/$1-*/scener/boken | head -1; }
DELAR=(
  "bok|$(bok 077)/boken-de||271.3|271.3|0.4|Wir melken die Kuh"
  "gissa|$G/bondgarden/ko/ko-liggande-mix-de.mp4|a-4fae4a||||Rate mal: Kuh"
  "pussel|$PU/pussel-bauernhof-1-de.mp4|c-000000||||Puzzle: Schaf und Huhn"
  "bok|$(bok 075)/boken-de|a-f7c225|398.9|398.9|0.4|Der Leopard füttert die Tiere"
  "pussel|$PU/pussel-bauernhof-2-de.mp4|c-000000-h||||Puzzle: Küken und Traktor"
  "gissa|$G/bondgarden/hast/hast-liggande-mix-de.mp4|a-a8784e-h||||Rate mal: Pferd"
  "bok|$(bok 076)/boken-de|b-f28d3c|368.0|368.0|0.4|Der Leopard besucht die Tiere"
  "gissa|$G/bondgarden/katt/katt-liggande-mix-de.mp4|a-e5302a||||Rate mal: Katze"
  "pussel|$PU/pussel-bauernhof-3-de.mp4|c-000000||||Puzzle: Vogelscheuche und Scheune"
  "bok|$(bok 080)/boken-de|a-3b8fe0||||Der Leopard pflanzt Möhren"
  "kort|$R/produktion/youtube/prenumerera/prenumerera-de.mp4|||||Abonnieren"
)
