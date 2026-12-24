#!/bin/bash
# Förhandsvisning av hela filmen (960 × 540, 30 bilder/s) med röst, ljud och prenumerera-kortet sist.
# Skriver god-natt-dinon-ny.mp4. Kontrollera den och byt sedan ut god-natt-dinon-snabb.mp4 för hand.
#   bash produktion/da2/god-natt-dinon/rendera-snabb.sh          DAL=1 före: platsen i den långa dalen, skriver god-natt-dinon-dalen.mp4
set -euo pipefail
cd "$(dirname "$0")/../../.."; SCEN=produktion/da2/god-natt-dinon; KORT=produktion/youtube/prenumerera/prenumerera.mp4; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; FRAGA="rost${DAL:+&dal}"; [ -n "${DAL:-}" ] && UT=dalen || UT=ny
bash verktyg/rendera-plats.sh bash -c "LK_FPS=30 node produktion/three-rum/render.mjs $SCEN --snabb --fraga '$FRAGA' --ut '$T/bild.mp4' && node produktion/three-rum/render.mjs $SCEN --bara-ljud --fraga '$FRAGA'"
ffmpeg -y -loglevel error -i "$T/bild.mp4" -i "$(ls -t $SCEN/*effekter*.wav | head -1)" -map 0:v -map 1:a -af "volume=9.1dB,alimiter=limit=0.79:attack=5:release=80:level=false" -c:v copy -c:a pcm_s16le -shortest "$T/film.mov"
# kortet läggs på samma nivå som filmens sista minut (den är tyst, så inte de vanliga +10 dB)
lufs() { ffmpeg -hide_banner "$@" -af ebur128 -f null - 2>&1 | awk '/I:/{v=$2} END{print v}'; }
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$T/film.mov"); A=$(lufs -ss "$(echo "$D - 60" | bc)" -i "$T/film.mov"); B=$(lufs -i $KORT); G=$(echo "$A - ($B)" | bc); echo "filmens sista minut $A LUFS, kortet $B LUFS, ändras $G dB"
ffmpeg -y -loglevel error -i "$T/film.mov" -i $KORT -filter_complex "[0:v]setsar=1,format=yuv420p[a];[1:v]scale=960:540,fps=30,setsar=1,format=yuv420p[b];[0:a]aresample=48000,aformat=channel_layouts=stereo[x];[1:a]volume=${G}dB,aresample=48000,aformat=channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][m];[m]alimiter=limit=0.75:attack=5:release=80:level=false[l]" -map "[v]" -map "[l]" -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 192k -movflags +faststart "$T/ny.mp4"
mv "$T/ny.mp4" $SCEN/god-natt-dinon-$UT.mp4; echo klar
