#!/bin/bash
# Ljuden till 131: bash bygg.sh. Tukanens rop, kapybarans mjuka pip och sjöns små vågor ur originalen. Topp −6 dBFS. Se README.md.
set -e; cd "$(dirname "$0")"; T=$(mktemp -d); trap 'rm -r "$T"' EXIT
klipp() { # original, från, längd, filter, ut
  ffmpeg -v error -y -ss "$2" -t "$3" -i "$1" -af "$4,afade=t=in:d=0.02,afade=t=out:st=$(python3 -c "print($3-.15)"):d=0.15,aformat=channel_layouts=mono:sample_rates=48000" -c:a pcm_f32le "$T/a.wav"
  p=$(ffmpeg -hide_banner -i "$T/a.wav" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \([-0-9.]*\).*/\1/p')
  ffmpeg -v error -y -i "$T/a.wav" -af "volume=$(python3 -c "print(-6-($p))")dB" -c:a aac -b:a 160k "$5"
}
klipp original-tukan-toco.ogg 7.98 1.55 "highpass=f=350,lowpass=f=4200" tukan-1.m4a
klipp original-tukan-toco.ogg 1.30 0.5 "highpass=f=350,lowpass=f=4200" tukan-2.m4a
klipp original-marsvin-583078.mp3 44.60 1.1 "highpass=f=350,lowpass=f=4500" pip-1.m4a
klipp original-vatten-568819.mp3 29.00 4.6 "highpass=f=250,lowpass=f=5000" klucka-1.m4a
