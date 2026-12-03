#!/bin/bash
# Räven borstar tänderna (055) som Shorts, stående 1080×1920 renderat ur avsnittets egen kodscen (staende.sh). Scenen börjar 3,307 s in i filmen (bilderboksintrot).
# Klippen börjar och slutar på radskarvar, mellan Malins repliker. Rad: namn|start|slut (filmtid, s)[|fast][|motiv][|kam]. Short 1: kameran glider till det kritan ritar, så att hela jätteborsten syns.
# Kör från repots rot: bash produktion/youtube/shorts/raven-tander/klipp.sh
UTAN_IN=1   # ingen toning in: Malin börjar direkt efter skarven
F=avsnitt/055-raven-borstar-tanderna/film/avsnitt-055.mp4; O=produktion/youtube/shorts/raven-tander
SCENER=("avsnitt/055-raven-borstar-tanderna/scener/badet 3.307")
source produktion/youtube/shorts/staende.sh <<L
raven-tander-1-lagom-tandborste|71.71|108.5|83.62-88.73:990,88.73-90.92:830,90.92-92.6:920,92.6-93.3:1080,93.3-98.6:1240,98.6-99.2:1030,99.2-102.35:790,102.35-106:900||68-70.4:1.25,1108,432;70.4-71.6:1.25,1108,432>0.9,1585,432;71.6-78.6:0.9,1585,432;78.6-79.5:0.9,1585,432>1.25,1072,432;79.5-83.62:1.25,1072,432
raven-tander-2-borsta-ett-tva-tre|159.4|186.9
L
