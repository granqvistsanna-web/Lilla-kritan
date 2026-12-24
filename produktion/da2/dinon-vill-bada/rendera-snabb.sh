#!/bin/bash
# Förhandsvisning av hela filmen (960 × 540, 15 bilder/s) med röst och effekter, ljudnivån som avsnitt 2 (7,2 dB här, topp högst −1,5 dBFS), och prenumerera-kortet sist.
#   bash produktion/da2/dinon-vill-bada/rendera-snabb.sh          LK_FPS=30 före ger 30 bilder/s, LK_UT=/hel/sökväg.mp4 lägger filmen någon annanstans (för kontroll före byte)
#   I dalen:  LK_KODA=1 LK_FPS=30 LK_FRAGA=dal LK_UT=$PWD/produktion/da2/dinon-vill-bada/dinon-vill-bada-dalen.mp4 bash produktion/da2/dinon-vill-bada/rendera-snabb.sh
set -euo pipefail
cd "$(dirname "$0")/../../.."; SCEN=produktion/da2/dinon-vill-bada; KORT=produktion/youtube/prenumerera/prenumerera.mp4; F=${LK_FPS:-15}; Q="rost${LK_FRAGA:+&$LK_FRAGA}"; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
L=$(node produktion/three-rum/render.mjs $SCEN --langd --fraga "$Q" | grep -oE '[0-9]+\.?[0-9]*' | head -1); M=$(python3 -c "print(round($L / 2 * $F) / $F)")
# två halvor samtidigt räknas som ett tungt jobb (en plats)
bash verktyg/rendera-plats.sh bash -c "node produktion/three-rum/render.mjs $SCEN --snabb --fraga '$Q' --fran 0 --till $M --ut '$T/a.mp4' & node produktion/three-rum/render.mjs $SCEN --snabb --fraga '$Q' --fran $M --till $L --ut '$T/b.mp4' & wait; node produktion/three-rum/render.mjs $SCEN --bara-ljud --fraga '$Q'"
W=$(ls -t $SCEN/*effekter*.wav | head -1)
ffmpeg -y -loglevel error -i "$T/a.mp4" -i "$T/b.mp4" -i "$W" -i $KORT -filter_complex "[0:v]fps=$F,setsar=1[a];[1:v]fps=$F,setsar=1[b];[3:v]scale=960:540,fps=$F,setsar=1[k];[a][b][k]concat=n=3:v=1:a=0[v];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=7.2dB,alimiter=limit=0.8:attack=5:release=80:level=false,apad,atrim=0:$L[x];[3:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=10dB,alimiter=limit=0.88:level=false[y];[x][y]concat=n=2:v=0:a=1[l]" -map "[v]" -map "[l]" -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$T/ny.mp4"
mv "$T/ny.mp4" "${LK_UT:-$SCEN/dinon-vill-bada-snabb.mp4}"; echo klar "$L"
