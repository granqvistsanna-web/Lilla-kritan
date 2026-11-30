#!/bin/bash
# Kritans boks musik (E, Storybook Lullaby, Sanna 2026-11-30), samma i alla böcker: introt 0–9,05 s (borta när kritan börjar rita, tidigast 9,03 s i 063) och slutet, där sista tonen landar
# när pärmen slår igen (SLUTET i uppslag.js: 1,3 s in i de sista 3,05 s av scenen). Sänks under Malin. Scenmixen läggs på −14 LUFS
# först, så att musiken blir lika stark i varje avsnitt; satt-ihop.sh mastrar efteråt.
# musik.sh <mix.wav> <scenens längd i s> <ut.wav>
set -e
IN=$1; SC=$2; UT=$3
MUSIK="$(cd "$(dirname "$0")/../../.." && pwd)/assets/ljud/musik/kritans-bok.m4a"
I=$(ffmpeg -hide_banner -nostats -i "$IN" -af ebur128=framelog=quiet -f null - 2>&1 | awk '$1=="I:"{v=$2} END{print v}')
G=$(awk "BEGIN{print -14-($I)}")
MS=$(awk "BEGIN{printf \"%d\", ($SC-1.75-(28.27-19.24))*1000}")   # 19,24 s = taktslaget där slutet börjar, 28,27 s = sista tonen
SLUT=$(awk "BEGIN{print $SC-2.4}")   # +5,2 dB in i kompressorn = musiken 3 dB lägre under Malin (Sanna 2026-11-30), men inte när boken stängs: sista tonen som förut
F=aformat=sample_rates=48000:channel_layouts=stereo
ffmpeg -loglevel error -y -i "$IN" -t 9.05 -i "$MUSIK" -ss 19.24 -t 10.76 -i "$MUSIK" -filter_complex \
  "[0:a]$F,volume=${G}dB,asplit[r][s0];[s0]volume=5.2dB:enable='lt(t,$SLUT)'[sc];[1:a]$F,volume=-8.5dB,afade=t=out:st=8.2:d=0.85,apad[i];[2:a]$F,volume=-5dB,afade=t=in:d=0.1,afade=t=out:st=10:d=0.76,adelay=$MS|$MS,apad[o];\
[i][o]amix=inputs=2:normalize=0[m];[m][sc]sidechaincompress=threshold=0.06:ratio=3:attack=80:release=500[d];[r][d]amix=inputs=2:normalize=0:duration=first[a]" \
  -map "[a]" -c:a pcm_f32le "$UT"
