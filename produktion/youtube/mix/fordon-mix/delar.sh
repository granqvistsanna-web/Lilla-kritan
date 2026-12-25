# Fordon-mixen (2026-12-25, UTKAST 4): Sannas ordning 25/12, nyast först, med två eller tre inslag i varje mellanrum (Sanna 25/12: "2-3 mellan varje video"): Gissa ljudet, Gissa teckningen och pussel.
# Mellanrummen är kallor/spel-1 … -9.mp4 (spel.sh, kör den först): raka klipp mellan inslagen, ett musikspår per mellanrum (format/gissa-ljudet.md).
#  Ljuden är v2-klippen (gissa-ljudet-v2/klipp), pusslen pussel-fordon-1 … -6 (pusseldata.py). Samma fordon ligger minst två mellanrum isär. Traktorn och tåget ligger som ljud direkt före Traktorn kör och Blå tåget.
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# Nio mellanrum. Teckningarna (utom traktorn) ligger före den första filmen där saken syns (kollat i bilder var 6 s, 25/12):
#  båten före 089, flygplanet före 087, tåget före 083 (och 012, som har ett blått tåg och ingen moped), raketen före 071, brandbilen före 013, helikoptern före 011.
#  Bilen, bussen och cykeln syns inte i någon film. Traktorn kör redan i 098, så den teckningen och det pusslet är igenkänning.
#  fordon/helikopter är bokstaver/helikopter utan "Helikopter börjar på H!" och utan H-märket.
# Intro (Sanna 2026-12-25: "use the new intro in the fordon mix"): det putsade sångintrot med tåget på kullen och utan eget kritsvep,
#  bash produktion/youtube/sang-intro-v2/fframes/render.sh rod "Fordon" produktion/youtube/mix/fordon-mix/intro/intro-fordon.mp4 --tema fordon --utan-svep   (8,7 s, eget ljud).
#  098 får en vanlig röd kritövergång (a-e23b2e) över introts sista 0,9 s, så att svepet har samma textur när det stänger och öppnar. Scenen tas direkt ur avsnittet;
#  kallor/098 (oppna.sh, öppnad ur introts gamla svep) och intro/intro-v2.mp4 används inte längre.
# Slut:
#  - 098: 125,85, efter "Hej då, traktorn! Hej då, hästen!" och före "Och hej då, kaninen! Vi ses!" (kaninen kommer tillbaka i 082). Tystnad 125,09–125,93.
#  - Tittut med fordonen: kritringen 152,6 (som Leka-mixen).
#  - 087, 083, 082, 071: kallor/*-fryst.mp4 (frys.sh), 089: leka-mix/kallor. Sången spelar klart på fryst bild. Sångerna är hela.
#  - 071, 013, 012: klipptiderna ur mix-10/delar.sh. Fält 4 och 5 räknas från delens början (8:e fältet).
#  - 011 ligger sist och spelar genom sin egen kritiris (filmen är svart från 234,87); prenumerera-kortet öppnas ur svart.
KA=kallor; M10=../mix-10/kallor; TT=$R/produktion/youtube/tittut/bondgarden/fordon/fframes/film/fordon.mp4
DELAR=(
  "kort|intro/intro-fordon.mp4|||||Intro"
  "bok|$A/098-traktorn-drar-loss-vagnen-i-boken/scener/hagen/hagen|a-e23b2e|125.85|125.85|0.3|Traktorn drar loss vagnen"
  "gissa|$KA/spel-1|a-3b8fe0||||Gissa ljudet och teckningen: bussen, bilen och raketen"
  "sang|$TT|a-4fae4a|152.6|152.6|0.5|Tittut med fordonen"
  "gissa|$KA/spel-2|a-f28d3c||||Gissa teckningen och pussel: traktorn, brandbilen och båten"
  "sang|../leka-mix/kallor/089-fryst.mp4|a-f7c225-h|118.3|118.3|0.5|Båten guppar"
  "gissa|$KA/spel-3|a-de4b2b||||Gissa och pussel: cykeln, ambulansen och flygplanet"
  "sang|$KA/087-fryst.mp4|a-3b8fe0-h||||Flygplanet"
  "gissa|$KA/spel-4|a-2fb5a8||||Gissa och pussel: brandbilen, bilen och tåget"
  "sang|$KA/083-fryst.mp4|a-e5302a||||Tåget går"
  "gissa|$KA/spel-5|a-f7c225||||Gissa ljudet och teckningen: helikoptern, bussen och traktorn"
  "sang|$KA/082-fryst.mp4|a-4fae4a-h||||Traktorn kör"
  "gissa|$KA/spel-6|a-9aa1b0||||Gissa och pussel: båten, flygplanet och raketen"
  "sang|$KA/071-fryst.mp4|b-9aa1b0|167.9|167.9|0.6|Silverraketen|8.7"
  "gissa|$KA/spel-7|a-3b8fe0||||Gissa ljudet och teckningen: bilen och brandbilen"
  "sang|$M10/013-fryst.mp4|a-de4b2b-h|149.6|149.6|0.5|Röda brandbilen|9.9"
  "gissa|$KA/spel-8|a-f28d3c-h||||Gissa och pussel: cykeln, traktorn och tåget"
  "sang|$M10/bla-fryst.mp4|a-3b8fe0-h||||Blå tåget"
  "gissa|$KA/spel-9|a-4fae4a||||Gissa och pussel: flygplanet, båten och helikoptern"
  "sang|$A/011-gula-helikoptern/film/avsnitt-011.mp4|a-f7c225-h|225.2|225.2|0.5|Gula helikoptern|9.9"
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera"
)
