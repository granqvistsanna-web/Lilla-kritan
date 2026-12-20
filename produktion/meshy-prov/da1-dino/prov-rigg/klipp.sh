#!/bin/bash
# Korta klipp av riggtestet (--snabb, 960×540, 15 fps), ett i taget genom rendera-plats.sh. Kör från repots rot.
D=produktion/meshy-prov/da1-dino/prov-rigg
k() { bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs $D --snabb --fraga "$2" --ut $D/klipp/$1.mp4; }
k nick-film      'svep=nick-film&vy=1&nara&konturdjup=0.03'
k vrid-film      'svep=vrid-film&vy=1&nara&konturdjup=0.03'
k luta-film      'svep=luta-film&vy=1&nara&konturdjup=0.03'
k svans-vift     'svep=svans-vift&vy=0&nara&konturdjup=0.03'
k svans-lyft     'svep=svans-lyft&vy=0&nara&konturdjup=0.03'
k bakV-sving-kontur0    'svep=bakV-sving&vy=0&nara'
k bakV-sving-kontur003  'svep=bakV-sving&vy=0&nara&konturdjup=0.03'
k framH-sving-dino3     'svep=framH-sving&vy=2&nara&konturdjup=0.03'
k framH-sving-dino4     'svep=framH-sving&vy=2&nara&konturdjup=0.03&fil=dino4-rigg.glb'
k framH-ut-dino3        'svep=framH-ut&vy=2&nara&konturdjup=0.03'
k framH-ut-dino4        'svep=framH-ut&vy=2&nara&konturdjup=0.03&fil=dino4-rigg.glb'
k sitta  'svep=sitta&vy=1&konturdjup=0.03&fil=dino4-rigg.glb'
k ligga  'svep=ligga&vy=1&konturdjup=0.03&fil=dino4-rigg.glb'
k strack 'svep=strack&vy=1&konturdjup=0.03&fil=dino4-rigg.glb'
# gången (Dog-Walk som i filmen) på dino3 och dino4, utan konturdjup som filmen i dag; vy 0 profil, 1 trekvart, 2 framifrån
for v in 0 1 2; do
  k gang-dino3-vy$v "gang&vy=$v&nara"
  k gang-dino4-vy$v "gang&vy=$v&nara&fil=dino4-rigg.glb"
done
