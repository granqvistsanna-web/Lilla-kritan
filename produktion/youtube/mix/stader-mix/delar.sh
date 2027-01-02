# Städer 1 (Kritans resa, UTKAST 2, 2027-01-02): planen godkänd 29/12, se plan.md. Byggd ur förhandsvisningarna från 2/1.
# Först spel.sh, sedan ../scenmix.sh stader-mix.
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# Intro: bash produktion/youtube/sang-intro-v2/fframes/render.sh rod "Städer" …/intro/intro-stader.mp4 --utan-svep   (8,7 s, eget ljud).
#  Stockholm får en röd kritövergång (a-e23b2e) över introts sista 0,9 s, som i Städer och länder.
# De fem första resorna slutar på gruppbilden, 0,2 s före klippet till nallens närbild (mätt i bild 2/1, se plan.md):
#  127: 303,20 -> 303,0.   134: 294,70 -> 294,5.   124: 276,93 -> 276,7.   132: 285,77 -> 285,5.   130: 295,33 -> 295,1.
#  "Och hej då, nallen! Vi ses!" hörs bara i Tokyo, som spelas hel med resans prenumerera-kort.
# 134 och 130 är de godkända slutfilmerna. 127 och 132 är ombyggda efter Sannas noter på utkast 1 (2/1): tunnelbanan, protean och stranden i slutet.
DELAR=(
  "kort|intro/intro-stader.mp4|||||Intro"
  "sang|$A/127-bussen-till-stockholm/film/avsnitt-127-forhandsvisning.mp4|a-e23b2e|303.0|303.0|0.5|Bussen till Stockholm"
  "pussel|kallor/spel-1.mp4|a-3b8fe0||||Pussel och gissa: kikaren, trafikljuset och fiolen"
  "sang|$A/134-bussen-till-london/film/avsnitt-134.mp4|a-4fae4a-h|294.5|294.5|0.5|Bussen till London"
  "pussel|kallor/spel-2.mp4|a-f7c225||||Gissa och pussel: högtalaren, sparkcykeln och klockan"
  "sang|$A/124-bussen-till-paris/film/avsnitt-124-forhandsvisning.mp4|a-8e44c9-h|276.7|276.7|0.5|Bussen till Paris"
  "pussel|kallor/spel-3.mp4|a-f28d3c||||Pussel och gissa: kameran, dragspelet och köket"
  "sang|$A/132-bussen-till-kapstaden/film/avsnitt-132-forhandsvisning.mp4|a-2fb5a8-h|285.5|285.5|0.5|Bussen till Kapstaden"
  "pussel|kallor/spel-4.mp4|a-de4b2b||||Pussel och gissa: solglasögonen, glödlampan och trumman"
  "sang|$A/130-bussen-till-washington/film/avsnitt-130.mp4|a-3b8fe0-h|295.1|295.1|0.5|Bussen till Washington"
  "pussel|kallor/spel-5.mp4|a-4fae4a||||Gissa och pussel: ljuset, taxin och gitarren"
  "sang|$A/129-bussen-till-tokyo/film/avsnitt-129-forhandsvisning.mp4|a-d8719c-h||||Bussen till Tokyo"
)
