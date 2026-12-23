# Leka-mixen, "Leka med djuren" (2026-12-23, UTKAST 3: Sanna "place the newer videos first and old last. remove hunden leker. panda playing last."). Utkast 1 och 2 (18/12): se git och ../lara-och-leka-plan.md.
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# Nyast först: tittut med fordonen, 100, 094, 091, 089, 085, 067, 062, 061, 028, 008 och sist 058. 021 Hunden leker är borttagen.
# Varje Gissa ligger före den första video där saken syns, och aldrig två i rad (kollat i bilder var 9 s, 23/12):
#  - Sandlådan och hinken syns båda redan i tittut med fordonen, bollen och gungbrädan båda i 100. Bara två av dem får plats, så Gissa hinken och Gissa gungbrädan är borttagna.
#  - Båten före 089. Tåget syns ingen annanstans. Gungan (ingen gunga syns i de andra) före 058.
# Intro: sångintro v2 (sang-intro-v2/fframes/render.sh gul "Leka med djuren", 8,7 s), typ kort = filens eget ljud, orört. Det slutar i sitt eget gula kritsvep,
#   så första Gissa har ingen övergång här: kallor/sandlada-oppnad.mp4 (oppna.sh) börjar helt gul och öppnas.
# Slut (23/12, verktyg/iris-start.py, whisper och bilder):
#  - 091 v6 (19/12) irisen 258,0. 100 (slutrendering 21/12) irisen 110,83. 094 irisen 173,8. Tittut med fordonen (23/12, långsammare musik): kritringen 152,6.
#  - "Hej då! Vi ses snart!" klipps mitt i mixen: 061 slutar 206,5, 028 slutar 228,4 i filmen (repliken börjar 230,05). 062 slutar före stängningen, 259,1 (som Mix 7). 067: 258,5 (som Mix 9).
#  - 058 ligger sist och spelas till sitt eget "Hej då! Vi ses snart!" och sin kritiris; prenumerera-kortet öppnas ur svart.
#  - 085, 089: kallor/*-fryst.mp4 (frys.sh), sången spelar klart på fryst bild. Sångerna är hela.
# UTKAST 4 (23/12, QA): sandlådan och gungan omrenderade ("Vad blir det?" i stället för "Vad kan det vara?"), 008 utan sin egen kritiris (kallor/008-utan-iris.sh).
KA=kallor; TT=$R/produktion/youtube/tittut/bondgarden/fordon/fframes/film/fordon.mp4
DELAR=(
  "kort|intro/intro-v2.mp4|||||Intro"
  "gissa|$KA/sandlada-oppnad.mp4|||||Gissa teckningen: sandlådan"
  "sang|$TT|a-4fae4a|152.6|152.6|0.5|Tittut med fordonen i sandlådan"
  "gissa|$G/lekplatsen/boll/boll-liggande-mix.mp4|a-de4b2b||||Gissa teckningen: bollen"
  "bok|$A/100-kulan-rullar-i-boken/scener/boken/boken|b-3b8fe0|110.8|110.8|0.5|Kulan rullar"
  "sang|$A/094-frukten-dansar/scener/frukten/frukten.mp4|a-de4b2b-h|173.8|173.8|0.5|Frukten dansar"
  "sang|$A/091-leoparden-bygger-en-lekplats-i-boken/fframes/film/091-1219-v6.mp4|b-f28d3c|258.0|258.0|0.5|Hunden bygger en lekplats"
  "gissa|$G/fordon/bat/bat-liggande-mix.mp4|a-3b8fe0-h||||Gissa teckningen: båten"
  "sang|$KA/089-fryst.mp4|a-f7c225-h|118.3|118.3|0.5|Båten guppar"
  "sang|$KA/085-fryst.mp4|a-f3a1bb-h|153.0|153.0|0.5|Fyrkant, trekant, cirkel"
  "bok|$A/067-grodan-och-badbollen-i-boken/scener/boken/boken|b-4fae4a|258.50|258.50|0.4|Grodan och badbollen i boken"
  "gissa|$G/fordon/tag/tag-liggande-mix.mp4|a-2fb5a8||||Gissa teckningen: tåget"
  "bok|$A/062-sommaren-i-boken/scener/boken/boken|b-f28d3c|259.1|259.1|0.5|Sommaren i boken"
  "djur|$A/061-tvattbjornen-bygger-i-sanden/scener/stranden/stranden|a-2fb5a8-h|206.5|206.5|0.5|Tvättbjörnen bygger i sanden"
  "sang|$A/028-leoparden-bygger-i-sanden/film/avsnitt-028.mp4|a-f2c230-h|225.1|225.1|0.5|Leoparden bygger i sanden|3.3"
  "sang|$KA/008-utan-iris.mp4|a-8e44c9-h|225.0|225.0|0.3|Lila sången|9.0"
  "gissa|$G/lekplatsen/gunga/gunga-liggande-mix.mp4|a-f28d3c||||Gissa teckningen: gungan"
  "djur|$A/058-pandan-leker-ute/scener/lekplatsen/lekplatsen|a-f7c225-h|348.6|348.6|0.3|Pandan leker ute"
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera"
)
