# Städer och länder (Kritans resa, UTKAST 1, 2027-01-01): Sannas val 1/1 (två länder och fyra städer, de två färdiga flaggorna, nya pussel), se plan.md.
# Först kartorna, flaggorna och pusslen, sedan spel.sh, sedan ../scenmix.sh stader-lander-mix.
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# Intro: bash produktion/youtube/sang-intro-v2/fframes/render.sh bla "Städer och länder" …/intro/intro-stader-lander.mp4 --utan-svep   (8,7 s, eget ljud).
#  Stockholm får en blå kritövergång (a-2e78d2) över introts sista 0,9 s, som 098 i fordon-mixen.
# De fem första resorna slutar på gruppbilden, 0,2 s före klippet till nallens närbild (mätt i bild 1/1, se plan.md):
#  127: 303,20 -> 303,0.   141: 295,33 -> 295,1.   124: 276,93 -> 276,7.   134: 294,70 -> 294,5.   138: 294,23 -> 294,0.
#  "Hej då, <platsen>!" är slut ca 2 s före klippet i alla fem. "Och hej då, nallen! Vi ses!" hörs bara i Tokyo, som spelas hel med resans prenumerera-kort.
# 138 är förhandsvisningen från 31/12 ur arbetskopian rest-138 (halv upplösning), kopierad till kallor/. 141 är också i halv upplösning.
DELAR=(
  "kort|intro/intro-stader-lander.mp4|||||Intro"
  "sang|$A/127-bussen-till-stockholm/film/avsnitt-127-forhandsvisning.mp4|a-2e78d2|303.0|303.0|0.5|Bussen till Stockholm"
  "pussel|kallor/spel-1.mp4|a-f28d3c||||Pussel, gissa ljudet och kartan: ryggsäcken, bussen och Polen"
  "sang|$A/141-bussen-till-polen/film/avsnitt-141-forhandsvisning.mp4|a-4fae4a-h|295.1|295.1|0.5|Bussen till Polen"
  "pussel|kallor/spel-2.mp4|a-de4b2b||||Gissa flaggan och ljudet: Polens flagga och tåget"
  "sang|$A/124-bussen-till-paris/film/avsnitt-124-forhandsvisning.mp4|a-8e44c9-h|276.7|276.7|0.5|Bussen till Paris"
  "pussel|kallor/spel-3.mp4|a-f7c225||||Pussel och gissa ljudet: kepsen och cykeln"
  "sang|$A/134-bussen-till-london/film/avsnitt-134-forhandsvisning.mp4|a-de4b2b-h|294.5|294.5|0.5|Bussen till London"
  "pussel|kallor/spel-4.mp4|a-3b8fe0||||Pussel, gissa ljudet och kartan: kompassen, bilen och Australien"
  "sang|kallor/avsnitt-138-forhandsvisning.mp4|a-f28d3c-h|294.0|294.0|0.5|Bussen till Australien"
  "pussel|kallor/spel-5.mp4|a-2fb5a8||||Gissa flaggan och ljudet: Australiens flagga och flygplanet"
  "sang|$A/129-bussen-till-tokyo/film/avsnitt-129-forhandsvisning.mp4|a-d8719c-h||||Bussen till Tokyo"
)
