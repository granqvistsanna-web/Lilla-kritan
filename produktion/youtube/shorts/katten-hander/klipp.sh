#!/bin/bash
# Katten tvättar händerna (057) som Shorts, stående 1080×1920 renderat ur avsnittets egen kodscen (staende.sh). Scenen börjar 3,307 s in i filmen (bilderboksintrot).
# Klippen börjar och slutar på radskarvar, mellan Malins repliker. Rad: namn|start|slut (filmtid, s)[|fast][|motiv][|kam]. Short 2: fönstret låst på örat med fläcken, och egen kamera när bubblorna spricker.
# Kör från repots rot: bash produktion/youtube/shorts/katten-hander/klipp.sh
F=avsnitt/057-katten-tvattar-handerna/film/avsnitt-057.mp4; O=produktion/youtube/shorts/katten-hander
SCENER=("avsnitt/057-katten-tvattar-handerna/scener/badet 3.307")
source produktion/youtube/shorts/staende.sh <<L
katten-hander-1-skumskagg|108.0|144.25
katten-hander-2-bla-flacken|144.35|179.9|148.4-166:935||166.03-173.4:1.1,1275,480;173.4-175:1.1,1275,480>1.9,1120,420;175-176.66:1.9,1120,420
L
