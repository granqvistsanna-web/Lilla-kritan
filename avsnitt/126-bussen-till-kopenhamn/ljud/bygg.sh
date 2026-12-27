#!/bin/bash
# Måsens läte ur original-mas-263786.mp3 (CC0): ett enda mjukt rop. mas-1 = två rop (det andra svagare och lite lägre), mas-2 = ett rop. Djupare än originalet (0,9), dovt upptill och en kort rumsklang.
set -e; cd "$(dirname "$0")"
F="aresample=48000,asetrate=48000*0.9,aresample=48000,highpass=f=500,lowpass=f=5200,afade=t=in:d=0.02,afade=t=out:st=0.33:d=0.1,apad=pad_dur=0.6"; K="aecho=0.9:0.5:45|90:0.18|0.08"
ffmpeg -v error -y -i original-mas-263786.mp3 -filter_complex "[0:a]$F,asplit=2[a][b];[b]asetrate=48000*0.94,aresample=48000,volume=-4dB,adelay=470:all=1[c];[a][c]amix=inputs=2:normalize=0,$K,volume=11.7dB,alimiter=limit=0.6,atrim=0:1.3,afade=t=out:st=1.1:d=0.2" -ac 2 -c:a aac -b:a 192k mas-1.m4a
ffmpeg -v error -y -i original-mas-263786.mp3 -af "$F,$K,volume=11.7dB,alimiter=limit=0.6,atrim=0:0.8,afade=t=out:st=0.6:d=0.2" -ac 2 -c:a aac -b:a 192k mas-2.m4a
for f in mas-1 mas-2; do echo $f; ffmpeg -hide_banner -nostats -i $f.m4a -af volumedetect -f null - 2>&1 | grep -o "[a-z]*_volume.*"; done
