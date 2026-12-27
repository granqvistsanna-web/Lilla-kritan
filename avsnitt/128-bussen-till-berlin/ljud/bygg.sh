#!/bin/bash
# Ljuden till 128: bash bygg.sh. Spårvagnens klocka (två slag, det gälla nedtonat) och vildsvinets låga grymt ur originalen. Topp −6 dBFS. Se README.md.
set -e; cd "$(dirname "$0")"; T=$(mktemp -d); trap 'rm -r "$T"' EXIT
klipp() { # original, från, längd, filter, ut
  ffmpeg -v error -y -ss "$2" -t "$3" -i "$1" -af "$4,afade=t=in:d=0.02,afade=t=out:st=$(python3 -c "print($3-.15)"):d=0.15,aformat=channel_layouts=mono:sample_rates=48000" -c:a pcm_f32le "$T/a.wav"
  p=$(ffmpeg -hide_banner -i "$T/a.wav" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \([-0-9.]*\).*/\1/p')
  ffmpeg -v error -y -i "$T/a.wav" -af "volume=$(python3 -c "print(-6-($p))")dB" -c:a aac -b:a 160k "$5"
}
klipp original-klocka-497559.mp3 0.84 1.0 "highpass=f=700,lowpass=f=4200,treble=g=-9:f=3000" klocka-1.m4a
klipp original-grymt-612995-48s.mp3 3.02 1.05 "highpass=f=90,lowpass=f=900,lowpass=f=1400" grymt-1.m4a
klipp original-grymt-612995-164s.mp3 4.24 0.8 "highpass=f=90,lowpass=f=900,lowpass=f=1400" grymt-2.m4a
