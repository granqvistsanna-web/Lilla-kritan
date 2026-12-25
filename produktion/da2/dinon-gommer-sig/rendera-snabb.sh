#!/bin/bash
# Förhandsvisning av hela filmen (960 × 540, 30 bilder/s): bild och ljud för sig, ljudnivån som i avsnitt 1 och 2, sist prenumerera-kortet.
#   bash produktion/da2/dinon-gommer-sig/rendera-snabb.sh          hela, i Skogsbrynet (RFRAGA=rost ger den gamla ängen; LK_KODA=1 går fortare)
# Filmen hamnar i dinon-gommer-sig-ny.mp4. När den är kontrollerad: mv dinon-gommer-sig-ny.mp4 dinon-gommer-sig-snabb.mp4
#   bash produktion/da2/dinon-gommer-sig/rendera-snabb.sh ljud     bara nytt ljud på den senaste bilden (bild.mp4)
set -euo pipefail
cd "$(dirname "$0")/../../.."; S=produktion/da2/dinon-gommer-sig; N=dinon-gommer-sig; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
[ "${1:-}" = ljud ] || LK_FPS=30 bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs $S --snabb --fraga "${RFRAGA:-rost&dal}" --ut "$PWD/$S/bild.mp4"
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs $S --bara-ljud --fraga "${RFRAGA:-rost&dal}"
ffmpeg -y -loglevel error -i $S/bild.mp4 -i "$(ls -t $S/*effekter*.wav | head -1)" -i produktion/da2/outro/prenumerera-dinoland.mp4 -filter_complex "[1:a]volume=${DB:-9.1}dB,alimiter=limit=0.72:attack=5:release=80:level=false,aresample=48000,aformat=channel_layouts=stereo[a0];[0:v]fps=30,format=yuv420p,setsar=1[v0];[2:v]scale=960:540,fps=30,format=yuv420p,setsar=1[v1];[2:a]volume=10dB,alimiter=limit=0.72:level=false,aresample=48000,aformat=channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 192k -movflags +faststart "$T/ny.mp4"
mv "$T/ny.mp4" $S/$N-ny.mp4; echo klar
