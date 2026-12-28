#!/bin/bash
# Grovfilmen med Dinolands intro (Avsnitt 7) först. Avsnittet börjar 5,17 s in i filmen: filmtid = scentid (--tider, stills) + 5,17 s.
# Utan röst: replikerna som text i bild, effekter och musik som ljud (960 × 540, 30 bilder/s). LK_ROST=1: Malins filer ur rost/ i stället för texten.
#   bash produktion/da2/dinon-och-flygdinon/rendera-grov.sh      LK_UT=/hel/sökväg.mp4 lägger filmen någon annanstans, LK_FRAGA=utanfond lägger till i sidfrågan, LK_UTAN_INTRO=1 hoppar över introt
set -euo pipefail
cd "$(dirname "$0")/../../.."; SCEN=produktion/da2/dinon-och-flygdinon; Q="${LK_ROST:+rost}"; Q="${Q:-text}${LK_FRAGA:+&$LK_FRAGA}"; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
LK_KODA=1 LK_FPS=${LK_FPS:-30} bash verktyg/rendera-plats.sh bash -c "node produktion/three-rum/render.mjs $SCEN --snabb --fraga '$Q' --ut '$T/bild.mp4' && node produktion/three-rum/render.mjs $SCEN --bara-ljud --fraga '$Q'"
W=$(ls -t $SCEN/*effekter*.wav | head -1)
ffmpeg -y -loglevel error -i "$T/bild.mp4" -i "$W" -filter_complex "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=7.2dB,alimiter=limit=0.8:attack=5:release=80:level=false[l]" -map 0:v -map "[l]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$T/ny.mp4"
[ -n "${LK_UTAN_INTRO:-}" ] || { bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs "$T/ny.mp4" --avsnitt "Avsnitt 7" -o "$T/intro.mp4"; mv "$T/intro.mp4" "$T/ny.mp4"; }
mv "$T/ny.mp4" "${LK_UT:-$SCEN/dinon-och-flygdinon-grov.mp4}"; echo klar
