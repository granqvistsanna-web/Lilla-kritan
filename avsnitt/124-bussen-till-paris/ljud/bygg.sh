#!/bin/bash
# Duvans kutter i 124: bash bygg.sh. En fras (tre toner) ur originalet, utan brus över och under rösten. Topp −6 dBFS. Se README.md.
set -e; cd "$(dirname "$0")"; F="atrim=3.08:4.66,asetpts=PTS-STARTPTS,highpass=f=170,lowpass=f=1500,afade=t=in:d=0.04,afade=t=out:st=1.46:d=0.12,aformat=channel_layouts=mono:sample_rates=48000"
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
ffmpeg -v error -y -i original-duva-319512.mp3 -af "$F" -c:a pcm_f32le "$T/a.wav"
p=$(ffmpeg -hide_banner -i "$T/a.wav" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \([-0-9.]*\).*/\1/p')
ffmpeg -v error -y -i "$T/a.wav" -af "volume=$(python3 -c "print(-6-($p))")dB" -c:a aac -b:a 160k duva-1.m4a
