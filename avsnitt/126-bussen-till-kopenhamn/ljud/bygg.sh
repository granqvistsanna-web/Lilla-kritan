#!/bin/bash
# Måsens läte ur original-mas-263786.mp3 (CC0): ett enda mjukt rop. mas-1 = två rop (det andra svagare och lite lägre), mas-2 = ett rop. Djupare än originalet (0,9), dovt upptill och en kort rumsklang.
set -e; cd "$(dirname "$0")"
F="aresample=48000,asetrate=48000*0.9,aresample=48000,highpass=f=500,lowpass=f=5200,afade=t=in:d=0.02,afade=t=out:st=0.33:d=0.1,apad=pad_dur=0.6"; K="aecho=0.9:0.5:45|90:0.18|0.08"
ffmpeg -v error -y -i original-mas-263786.mp3 -filter_complex "[0:a]$F,asplit=2[a][b];[b]asetrate=48000*0.94,aresample=48000,volume=-4dB,adelay=470:all=1[c];[a][c]amix=inputs=2:normalize=0,$K,volume=11.7dB,alimiter=limit=0.6,atrim=0:1.3,afade=t=out:st=1.1:d=0.2" -ac 2 -c:a aac -b:a 192k mas-1.m4a
ffmpeg -v error -y -i original-mas-263786.mp3 -af "$F,$K,volume=11.7dB,alimiter=limit=0.6,atrim=0:0.8,afade=t=out:st=0.6:d=0.2" -ac 2 -c:a aac -b:a 192k mas-2.m4a
# Bussens tut ur original-busstut-558842.mp3 (CC0): ett riktigt tvåtonstut från en bil, kort–långt, två halvtoner lägre (som en buss), mjuk början, dovt upptill och en kort gatuklang. Lika starkt som leksakstut-2.
T="afade=t=in:d=0.03"; B="0.8909"
ffmpeg -v error -y -i original-busstut-558842.mp3 -filter_complex "[0:a]aformat=channel_layouts=mono,aresample=48000,asetrate=48000*$B,aresample=48000,asplit[a][b];[a]atrim=0.527:0.707,asetpts=PTS-STARTPTS,$T,afade=t=out:st=0.12:d=0.06[k];[b]atrim=2.144:2.594,asetpts=PTS-STARTPTS,$T,afade=t=out:st=0.33:d=0.12,adelay=270[l];[k][l]amix=inputs=2:duration=longest:normalize=0,highpass=f=120,lowpass=f=2600:p=1,lowpass=f=4500,apad=pad_dur=0.3,aecho=0.9:0.5:45|90:0.14|0.07,volume=8.6dB,alimiter=limit=0.66:level=false,atrim=0:0.95,afade=t=out:st=0.75:d=0.2" -ac 2 -c:a aac -b:a 192k busstut-1.m4a
for f in mas-1 mas-2 busstut-1; do echo $f; ffmpeg -hide_banner -nostats -i $f.m4a -af volumedetect -f null - 2>&1 | grep -o "[a-z]*_volume.*"; done
