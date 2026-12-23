#!/bin/bash
# God natt-mixen: 056 och 026 med djuret sovande i slutet, utan Malins "Vi ses snart!" (granskning-utkast-5.md, 2026-12-23).
# Bilden är scenens egen, klippt mellan två snarkningar och före irisen (190,0 och 241,3 enligt verktyg/iris-start.py).
# Ljudet är scenens <scen>-effekter.wav med sista repliken utsläckt: samma röstfil läggs på i motfas, på sampeln. Snark, regn,
# syrsor och vaggvisa ligger kvar orörda. Så exporterades repliken: AAC:ns 1024 första sampel bort, 0,02 s intoning,
# vol 2,5 × 0,4 = 1, ÷ 0,95 och +239 sampel (alimiter i render.mjs). En ny export med dagens ffmpeg flyttar ljuden ca 20 ms.
# Kör: bash kallor/sover.sh (från godnatt-mix/)
set -e
A=../../../../avsnitt; RO=../../../../assets/ljud/roster
niva() { ffmpeg -nostdin -ss $2 -t $3 -i "$1" -vn -af volumedetect -f null - 2>&1 | awk '/mean_volume/{print $5}'; }
sover() {   # $1 scen utan ändelse, $2 röstfilen, $3 repliken börjar (s, ur scenens LJUD), $4 slut (s), $5 utfil
  local ad=$(awk -v t=$3 'BEGIN{printf "%d", t*48000+239.5}') n=$(awk -v t=$4 'BEGIN{printf "%d", t*30+0.5}')
  ffmpeg -nostdin -loglevel error -y -i "$1.mp4" -i "$1-effekter.wav" -i "$2" -filter_complex \
    "[2:a]atrim=start_sample=1024,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,afade=t=in:d=0.02,aeval=-val(0)/0.95|-val(1)/0.95,adelay=${ad}S:all=1[r];[1:a][r]amix=inputs=2:normalize=0:duration=first,atrim=0:$4[a]" \
    -map 0:v -map "[a]" -frames:v $n -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -c:a aac -b:a 256k -movflags +faststart "$5"
  local f=$(niva "$1-effekter.wav" $3 2.5) e=$(niva "$5" $3 2.5)   # träffar inte motfasen blir det starkare i stället för tystare
  awk "BEGIN{exit !($e < $f - 6)}" || { echo "$5: repliken är inte borta ($f -> $e dB)" >&2; exit 1; }
  echo "klar $5 (där repliken låg: $f -> $e dB)"
}
sover $A/056-raven-gar-och-lagger-sig/scener/sovrummet/sovrummet $RO/raven-gar-och-lagger-sig/44-vi-ses-snart.m4a 182.44 188.4 kallor/056-sover.mp4 & a=$!
sover $A/026-zebran-gar-och-lagger-sig/scener/sovrummet/sovrummet $RO/zebran-gar-och-lagger-sig/28-hej-ses-snart.m4a 234.77 238.4 kallor/026-sover.mp4 & b=$!
wait $a; wait $b
