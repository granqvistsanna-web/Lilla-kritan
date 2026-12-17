# Zima w książeczce (polska vintermixen till Mała Kredka), 2026-12-16. Bygg: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/zima-mix-pl/satt-ihop.sh
# typ | scen (utan .mp4) | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i scenen (s)
# De fyra polska vinterböckerna (064, 072, 073, 066), alla med kaninen. Mellan dem två Zgadnij (sanki, bałwanek) och två pussel
# (śnieżynka, rękawiczka; pussel-zima-1/2-pl) som i Auf dem Bauernhof. 066 (rękawiczka) sist och hel med bokens slutmusik, sedan Subskrybuj.
# Böckerna klipps efter kaninens sista "Pa, pa!" före stängningen, som i Jahreszeiten-DE (whisper: 064 316,0, 072 214,4, 073 262,3 i slutfilmen).
# Sanna 16/12: "Winter mix first", "also need gissa teckningen and puzzles". Nya repliker: Julia, 16/12, take 1.
bok() { ls -d $A/$1-*/scener/boken | head -1; }
DELAR=(
  "bok|$(bok 064)/boken-pl||317.0|317.0|0.4|Zima w książeczce: lepimy bałwanka"
  "gissa|$G/arstider/pulka/pulka-liggande-mix-pl.mp4|a-3b8fe0||||Zgadnij: sanki"
  "pussel|$PU/pussel-zima-1-pl.mp4|c-000000||||Puzzle: śnieżynka"
  "bok|$(bok 072)/boken-pl|b-3b8fe0|215.4|215.4|0.4|Lód w książeczce"
  "gissa|$G/arstider/snogubbe/snogubbe-liggande-mix-pl.mp4|a-e5302a||||Zgadnij: bałwanek"
  "bok|$(bok 073)/boken-pl|a-2e78d2|263.0|263.0|0.4|Gwiazdki w książeczce"
  "pussel|$PU/pussel-zima-2-pl.mp4|c-000000-h||||Puzzle: rękawiczka"
  "bok|$(bok 066)/boken-pl|b-f28d3c||||Rękawiczka w książeczce"
  "kort|$R/produktion/youtube/prenumerera/prenumerera-pl.mp4|||||Subskrybuj"
)
