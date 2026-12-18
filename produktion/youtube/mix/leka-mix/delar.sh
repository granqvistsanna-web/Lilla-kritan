# Leka-mixen, "Leka med djuren" (2026-12-18, UTKAST 2: Sanna "Klipp bort de 10 stilla sekunderna i slutet av Hunden leker och byt Gissa cykeln mot en annan Gissa"): ordningen i ../lara-och-leka-plan.md, plus lekssånger (Sanna 18/12: "also some play songs?",
# "former och fordon är väl också lite leka?"): Lila sången (008), Frukten dansar (094), Fyrkant, trekant, cirkel (085) och Båten guppar (089).
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# Varje Gissa ligger före den första video där saken syns. Sluttiderna (18/12): verktyg/iris-start.py och bilder var 0,2 s.
#  - 021, 028: gamla bilderböcker, hela filmen efter kortet (3,3 s) till irisen (212,33 / 236,23). Deras hej då är kvar.
#  - 058: slutar efter "Hej då, gunganden!", före "Hej då! Vi ses snart!" (rad 29). 067: före stängningen (som Mix 9). 061: som Mix 7.
#  - 100: bara förhandsvisningen (960×540, --snabb 17/12), till irisen 110,87. 062 sist, hel med hej då och bokens slutmusik.
#  - 091: fframes v4 (18/12 20:53, granska) till irisen 258,0. Tittut med fordonen (granska) till kritringen 143,17. 094 (granska) till 173,8.
#  - 085, 089: kallor/*-fryst.mp4 (frys.sh), sången spelar klart på fryst bild, slutar före prenumerera-kortet i filmen.
KA=kallor; TT=$R/produktion/youtube/tittut/bondgarden/fordon/fframes/film/fordon.mp4
DELAR=(
  "intro|$INTROMAPP/intro.mp4|||||Intro"
  "gissa|$G/lekplatsen/boll/boll-liggande-mix.mp4|a-de4b2b||||Gissa teckningen: bollen"
  "sang|$A/021-hunden-leker/film/avsnitt-021.mp4|a-8e44c9|197.0|197.0|0.5|Hunden leker|3.3"   # utkast 2: slutar 200,3 i filmen, före närbilden där hunden står still i 10 s
  "gissa|$G/lekplatsen/hink/hink-liggande-mix.mp4|a-3b8fe0||||Gissa teckningen: hinken"
  "sang|$A/028-leoparden-bygger-i-sanden/film/avsnitt-028.mp4|a-f2c230-h|232.93|232.93|0.5|Leoparden bygger i sanden|3.3"
  "gissa|$G/fordon/tag/tag-liggande-mix.mp4|a-2fb5a8||||Gissa teckningen: tåget"   # utkast 2: i stället för cykeln (008 ritar själv en cykel direkt efter); tåget syns ingen annanstans i mixen
  "sang|$A/008-lila-cykeln/film/avsnitt-008-final.mp4|a-8e44c9-h|225.0|225.0|0.3|Lila sången|9.0"
  "gissa|$G/lekplatsen/gunga/gunga-liggande-mix.mp4|a-f28d3c||||Gissa teckningen: gungan"
  "bok|$A/067-grodan-och-badbollen-i-boken/scener/boken/boken|b-4fae4a|258.50|258.50|0.4|Grodan och badbollen i boken"
  "sang|$KA/085-fryst.mp4|a-f3a1bb-h|153.0|153.0|0.5|Fyrkant, trekant, cirkel"
  "gissa|$G/lekplatsen/gungbrada/gungbrada-liggande-mix.mp4|a-2fb5a8||||Gissa teckningen: gungbrädan"
  "bok|$A/100-kulan-rullar-i-boken/scener/boken/boken|b-3b8fe0|110.8|110.8|0.5|Kulan rullar i boken"
  "gissa|$G/lekplatsen/sandlada/sandlada-liggande-mix.mp4|a-f7c225||||Gissa teckningen: sandlådan"
  "sang|$TT|a-e5302a|143.1|143.1|0.5|Tittut med fordonen i sandlådan"
  "djur|$A/058-pandan-leker-ute/scener/lekplatsen/lekplatsen|a-f7c225-h|340.6|340.6|0.5|Pandan leker ute"
  "sang|$A/094-frukten-dansar/scener/frukten/frukten.mp4|a-de4b2b-h|173.8|173.8|0.5|Frukten dansar"
  "sang|$A/091-leoparden-bygger-en-lekplats-i-boken/fframes/film/091-1218-v4.mp4|b-f28d3c|258.0|258.0|0.5|Hunden bygger en lekplats"
  "gissa|$G/fordon/bat/bat-liggande-mix.mp4|a-3b8fe0-h||||Gissa teckningen: båten"
  "djur|$A/061-tvattbjornen-bygger-i-sanden/scener/stranden/stranden|a-2fb5a8-h|206.5|206.5|0.5|Tvättbjörnen bygger i sanden"
  "sang|$KA/089-fryst.mp4|a-43aad5-h|118.3|118.3|0.5|Båten guppar"
  "bok|$A/062-sommaren-i-boken/scener/boken/boken|b-4fae4a||||Sommaren i boken"
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera"
)
