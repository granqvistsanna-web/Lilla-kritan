#!/bin/bash
# Hjältebilden: filmen 4:36 (älgen på gunghästen), 1,1 gånger större och 100 px åt vänster, så att hela hästen, höet och hinken syns bredvid strimman.
#   bash hjalte.sh <ruta.png>   (rutan: ../../abc-vaska/h/film/abc-vaska-h.mp4 vid 276 s)
cd "$(dirname "$0")" && ffmpeg -v error -y -i "$1" -vf "scale=1408:792:flags=lanczos,crop=1280:720:100:52" -frames:v 1 miniatyr-utan-text.png
