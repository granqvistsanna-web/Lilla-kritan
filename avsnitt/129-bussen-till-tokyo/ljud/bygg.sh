#!/bin/bash
# Tågets ljud i 129, ur vårt eget bibliotek: bash bygg.sh  ->  signal-1.m4a (mjuk tvåtonssignal), svisch-1.m4a (tåget som drar iväg)
set -e; cd "$(dirname "$0")"; E=../../../assets/ljud/effekter
# två xylofontoner en oktav ner (e, sedan c), rundade och med lite rum
ffmpeg -v error -y -i $E/xylofon/xylofon-e.m4a -i $E/xylofon/xylofon-c.m4a -filter_complex "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asetrate=24000,aresample=48000[a];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,asetrate=24000,aresample=48000,adelay=620:all=1[b];[a][b]amix=inputs=2:duration=longest:normalize=0,lowpass=f=2600,aecho=0.9:0.5:60|110:0.18|0.1,afade=t=in:d=0.01,afade=t=out:st=2.4:d=0.5,atrim=0:2.9" -c:a aac -b:a 192k signal-1.m4a
# suset växer i 2,3 s medan tåget drar iväg, är starkast när sista vagnen går ut och dör bort. Inget tuff
ffmpeg -v error -y -i $E/sus/sus-1.m4a -filter_complex "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=1:5,asetpts=N/SR/TB,asplit[l][h];[l]lowpass=f=700,volume='0.35+0.65*min(1,pow(t/2.3,2))':eval=frame[l2];[h]highpass=f=700,volume='min(1,pow(t/2.3,3))':eval=frame[h2];[l2][h2]amix=inputs=2:normalize=0,afade=t=in:d=0.3,afade=t=out:st=2.4:d=1.3:curve=qsin,atrim=0:3.8" -c:a aac -b:a 192k svisch-1.m4a
for f in signal-1 svisch-1; do echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f.m4a) $(ffmpeg -i $f.m4a -af volumedetect -f null - 2>&1 | grep -o '[a-z]*_volume.*' | tr '\n' ' ')"; done
