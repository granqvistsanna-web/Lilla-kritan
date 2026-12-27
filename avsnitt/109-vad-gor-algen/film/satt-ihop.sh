#!/bin/bash
# Sätter ihop avsnitt 109: scenfilmen (Malin, effekterna och musiken) + prenumerera-kortet, som är outrot (Sanna 2026-12-22,
# produktion/youtube/intro-outro-kort-status.md). Inget intro, som 103: titeln står på papperet. Mönstret är 103:s och 114:s satt-ihop.sh.
#   bash verktyg/rendera-plats.sh bash avsnitt/109-vad-gor-algen/film/satt-ihop.sh   → film/avsnitt-109.mp4 (en gammal flyttas till film/aldre/)
# Scenen slutar på vitt papper och kortet öppnar ur svart: scenens sista bildruta står kvar 0,5 s och tonas till svart. Själva scenen är orörd.
# Mastring: samma höjning hela vägen + limiter. Loudnorm (som i 103) höjde de tysta gisspauserna 11 dB men Malin bara 6,5.
set -e
cd "$(dirname "$0")/.."
SCEN=scener/papperet/papperet.mp4; UT=film/avsnitt-109.mp4; PREN=../../produktion/youtube/prenumerera
TON=0.5; DB=11.6
SC=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=nw=1:nk=1 "$SCEN")
MS=$(awk "BEGIN{printf \"%d\", ($SC+$TON)*1000}")
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
V="scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,format=yuv420p,setsar=1"; ST=aformat=sample_rates=48000:channel_layouts=stereo
ffmpeg -loglevel error -y -i "$SCEN" -i $PREN/prenumerera.mp4 -i $PREN/prenumerera-effekter.wav -filter_complex \
  "[0:v]$V,tpad=stop_mode=clone:stop_duration=$TON,fade=t=out:st=$SC:d=$TON[s];[1:v]$V[p];[s][p]concat=n=2:v=1:a=0[v];\
[0:a]$ST,apad,atrim=0:$SC[sa];[2:a]$ST,adelay=$MS:all=1[pa];[sa][pa]amix=inputs=2:duration=longest:normalize=0,volume=${DB}dB,alimiter=limit=0.68:level=false:attack=5:release=50[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -crf 18 -color_range tv -colorspace smpte170m -c:a aac -b:a 192k -movflags +faststart "$T/ut.mp4"
if [ -f "$UT" ]; then mkdir -p film/aldre; mv "$UT" "film/aldre/avsnitt-109-$(date +%Y%m%d%H%M%S).mp4"; fi
mv "$T/ut.mp4" "$UT"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of compact "$UT"
ffmpeg -hide_banner -nostats -i "$UT" -vn -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E ' I:|LRA:|Peak:'
