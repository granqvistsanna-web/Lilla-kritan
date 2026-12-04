#!/bin/bash
# Blå sången till Mix 8 (kopia av mix-6/bla-sangen.sh, på 012:s slutfilm 4/12 med blåbären), hela sången oklippt (Sanna 2026-12-01: "the song was shortened"). I avsnittet ligger prenumerera-kortet och outrot under
# det instrumentala slutet. Här får det slutet hejdå-bilderna en gång till, flyttade i hela slag (0,5619 s), och sedan räven med kritirisen.
# Filmtid = sångtid + 19,3. Ljudet: filmens fram till sångtid 149,3, sedan sang.m4a (filmens nivå är +1,8 dB).
set -e; cd "$(dirname "$0")"
A=../../../../avsnitt/012-bla-mopeden; F=$A/film/avsnitt-012-final.mp4; ST=aformat=sample_rates=48000:channel_layouts=stereo
s() { echo "trim=start_frame=$1:end_frame=$2,setpts=PTS-STARTPTS"; }
ffmpeg -nostdin -loglevel error -y -i $F -i $A/sang.m4a -filter_complex "[0:v]split=4[a][b][c][d];[a]$(s 270 5061)[a1];[b]$(s 4522 4675)[b1];[c]$(s 4742 4991)[c1];[d]$(s 5061 5175)[d1];
[a1][b1][c1][d1]concat=n=4:v=1:a=0,tpad=stop_mode=clone:stop=6[v];
[0:a]$ST,atrim=9:168.7,asetpts=PTS-STARTPTS[f];[1:a]$ST,atrim=start=149.3,asetpts=PTS-STARTPTS,volume=1.8dB,alimiter=limit=0.84:level=false[g];[f][g]acrossfade=d=0.1:c1=tri:c2=tri,apad,atrim=0:177.1[u]" \
 -map "[v]" -map "[u]" -c:v libx264 -preset veryfast -crf 16 -color_range tv -c:a aac -b:a 320k bla-sangen.mp4
