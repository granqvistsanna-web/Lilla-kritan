#!/bin/bash
# Borsta, borsta jul (038) som Shorts, stående 1080×1920 renderat ur avsnittets egna kodscener (figuren i mitten, hela skärmen; staende.sh).
# Filmtid = sångtid + 8,6 s (rader.txt). Ett djur per klipp, pandans med dansmellanspelet, sist alla önskar god jul. Scenen börjar 8,6333 s in i filmen (mätt mot filmen).
# Skarvarna ligger i luckan mellan "Hurra!" och nästa "Här kommer"/"Alla" (mätt på ljudet): 60,3/60,4→60,7/60,5, 91,4→91,9/91,8, 142,3→142,5.
# Fasta fönster (scentid, 2026-11-28, efter 038:s omrendering 27/11): kaninens munnärbilder (munnen sitter på x 1150), kaninens och pandans
# entré, och gruppbilderna, där tre djur inte ryms i 9:16: fönstret klipper mellan djuren på dansens rader (2,4 s) och sångens rader.
# Rad: namn|start|slut (filmtid, s). Kör från repots rot: bash produktion/youtube/shorts/borsta-jul/klipp.sh
F=avsnitt/038-borsta-borsta-jul/film/avsnitt-038.mp4; O=produktion/youtube/shorts/borsta-jul
SCENER=(
  "avsnitt/038-borsta-borsta-jul/scener/badet 8.6333"
)
source produktion/youtube/shorts/staende.sh <<L
borsta-jul-1-katten|23.6|60.7
borsta-jul-2-kaninen|60.5|91.9|52.1-52.8:720,52.8-53.3:850,53.3-55.2:960,65.4-67.2:1150,73.9-81.1:1150
borsta-jul-3-pandan|91.8|142.5|83-83.9:720,83.9-84.4:870,84.4-86.5:960,93.5-95.9:1459,95.9-98.3:960,98.3-100.7:461,100.7-103.1:1545,103.1-105.5:960,105.5-107.9:376,107.9-110.3:960,110.3-112:1545
borsta-jul-4-alla-god-jul|142.5|177.5|134.2-136.5:960,136.5-138.35:461,138.35-140.15:1459,143.6-145.9:960,145.9-147.7:412,147.7-149.5:1480,152.4-158.6:960,166-168.6:960
L
