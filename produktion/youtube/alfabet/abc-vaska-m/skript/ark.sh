#!/bin/bash
# ark.sh <bokstav> ut.jpg kolumner bilder/s slag+s längd [bredd] [rader] : tätt bildark ur den färdiga förhandsvisningen (ingen rendering)
# Ex: bash ark.sh v /tmp/v.jpg 8 6 g2+0 6.6 240 6
R=$(git -C "$(dirname "$0")" rev-parse --show-toplevel); b=$1
T=$("$R/target-rust/release/abc_vaska_$b" tid "$5" 2>/dev/null | awk '{print $2}')
ffmpeg -nostdin -v error -y -ss "$T" -t "$6" -i "$R/produktion/youtube/alfabet/abc-vaska/$b/film/abc-vaska-$b-snabb.mp4" -vf "fps=$4,scale=${7:-320}:-1,tile=$3x${8:-8}" -frames:v 1 "$2"
