#!/bin/bash
# 071 Silverracet (sången byttes igen 2026-12-03 till "Supersnabba Silver Raket", 174,0 s; förut 187,4 s; delarna i plan-silverracet.md), grovklipp: sångintrot (8,7 s, hela jingeln), kritan-ritar med förspelet under, scenerna i sångordning, och slutet.
# Avsnittstid = sångtid + 8,7. Sången (../sang.m4a) oklippt. Effekterna +3 dB, introts +6 dB, −14 LUFS / −1,5 dBTP (som 012).
# Kritövergångar (skillen kritovergang, storyboarden "Kritövergångar"): bild 0–26 över slutet av delen före, bild 27–62 över början av nästa,
# ljudet (fyra kritdrag + swoosh, −10 dB) 0,9 s före skarven.
# Kritirisen och prenumerera-kortet: tar delarna om de finns, annars svart platshållare med samma längd (sången går vidare).
# Kör efter: node scener/render.mjs intro   och   node scener/render.mjs scener/<scen> --snabb för varje scen.
set -e
cd "$(dirname "$0")/.."
UT=${1:-film/avsnitt-071-grovklipp.mp4}; BREDD=${2:-1280}; HOJD=$((BREDD*9/16))
R=../..; KV=$R/verktyg/kritovergang; E=$R/assets/ljud/effekter; PREN=$R/produktion/youtube/prenumerera
# del:längd[:övergång ut[:fart]]  (övergången ligger på skarven efter delen; fart < 1 = kortare, t.ex. 0.6 = 1,26 s i stället för 2,1 s;
# Sanna 2026-12-03 17:25, 0:47 "shorter transition" mellan resan och månen)
# Supersnabba Silver Raket (2026-12-03, 174,0 s): längderna ur scenerna (scener/ny-sang.js och de nya konstanterna). Kortare slut (Sanna):
# landningen 7,1 s (158,8–165,9: hunden och ugglan väntar, katten vinkar i fönstret, går ut och alla tre vinkar hej då), kritirisen 2 s runt dem,
# prenumerera-kortet sist 167,9–174,0 till sångens slut. Inget outro (Sanna 2026-12-03 12:28, 2:54 och 3:00 "this scene not needed"; avviker
# från format/regler.md, som har det vanliga outrot sist). Summa 8,7 + 174,0.
DELAR=(intro/intro:8.7 scener/kritan-ritar/kritan-ritar:8.8 scener/kullen/kullen:11.77:b-9aa1b0:0.6 scener/cockpit/cockpit:1.73
  scener/resan/resan:16.4:b-9aa1b0:0.6 scener/racet-manen/racet-manen:26.6 scener/refrang2/refrang2:15.4:b-9aa1b0
  scener/racet-manen/mellan/mellan:8.9 scener/discot/discot:30.6:b-9aa1b0 scener/slutet/slutet-dans:38.6
  scener/racet-start/landning/landning:7.1 scener/kritiris/kritiris:2.0 $PREN/prenumerera:6.1)
# Dansen i raketen (Sanna 2026-12-03 15:10, 2:12 "maybe dancing inside ship here", 2:22 "too jagged and short clips"): inte längre inklippt i samlingen,
# utan i stället för närbilden på fönstret i sista refrängen (09a2, slutets scentid 2,451–4,191 = ny sångtid 122,65–124,39). cockpit-dans börjar på
# ny sångtid 135,4; den förskjuts 24 slag (24 × 0,54671 = 13,121 s) så att dansen ligger i takt: dansens tid = slutets tid − 2,079.
S=scener/slutet; if [ -f scener/cockpit-dans/cockpit-dans.mp4 ] && [ -f $S/slutet.mp4 ]; then
  ffmpeg -loglevel error -y -i $S/slutet.mp4 -i scener/cockpit-dans/cockpit-dans.mp4 -filter_complex \
    "[1:v]scale=1920:1080,setpts=PTS+2.079/TB[d];[0:v]scale=1920:1080[s];[s][d]overlay=eof_action=pass:enable='between(t,2.451,4.191)'" \
    -c:v libx264 -preset veryfast -crf 18 -an $S/slutet-dans.mp4
  ln -sf slutet-effekter.wav $S/slutet-dans-effekter.wav; fi
for d in "${DELAR[@]}"; do f=${d%%:*}; [ -f $f.mp4 ] || continue   # en del som renderas just nu (ingen moov) ger en film som slutar för tidigt
  ffprobe -v error -show_entries format=duration -of csv=p=0 $f.mp4 >/dev/null 2>&1 || { echo "trasig eller ofärdig del: $f.mp4 (renderas den?)" >&2; exit 1; }; done
T=film/.tmp; rm -rf $T; mkdir -p $T; ST="aformat=sample_rates=48000:channel_layouts=stereo"
for d in "${DELAR[@]}"; do o=$(echo $d | cut -d: -f3); [ -z "$o" ] || [ -f $KV/bilder/$o.mov ] || node $KV/render.mjs $o >&2; done
ffmpeg -loglevel error -y -i $E/skrrrrt-kort/skrrrrt-kort-1.m4a -i $E/skrrrrt-kort/skrrrrt-kort-2.m4a -i $E/skrrrrt-kort/skrrrrt-kort-3.m4a -i $E/skrrrrt-kort/skrrrrt-kort-4.m4a -i $E/swoosh/swoosh-1.m4a -filter_complex \
 "[1]adelay=185:all=1[b];[2]adelay=370:all=1[c];[3]adelay=555:all=1[d];[4]adelay=980:all=1,volume=0.6[h];[0][b][c][d][h]amix=inputs=5:normalize=0,volume=-10dB,$ST" $T/kritdrag.wav
ffmpeg -loglevel error -y -f lavfi -i anullsrc=r=48000:cl=stereo -t 1 $T/tyst.wav
vin=(); vf=""; vl=""; ain=(); fx=""; al=""; vi=0; ai=0; k=0; t=0; inn=""; saknas=""
for d in "${DELAR[@]}"; do f=$(echo $d | cut -d: -f1); l=$(echo $d | cut -d: -f2); ut=$(echo $d | cut -d: -f3); fa=$(echo $d | cut -d: -f4); fa=${fa:-1}; ms=$(python3 -c "print(round($t*1000))")
  if [ -f $f.mp4 ]; then vin+=(-i $f.mp4); else vin+=(-f lavfi -t $l -i color=c=black:s=${BREDD}x${HOJD}:r=30); saknas="$saknas ${f##*/}"; fi
  vf="$vf[$vi:v]scale=$BREDD:$HOJD:out_range=tv,fps=30,tpad=stop_mode=clone:stop_duration=1,trim=0:$l,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[s$k];"; lab=s$k; vi=$((vi+1))
  if [ -n "$inn" ]; then vin+=(-i $KV/bilder/$inn.mov); vf="$vf[$vi:v]scale=$BREDD:$HOJD,trim=start_frame=27,setpts=(PTS-STARTPTS)*$innf[i$k];[$lab][i$k]overlay=eof_action=pass[t$k];"; lab=t$k; vi=$((vi+1)); fi
  e=""; case $f in intro/*) db=6 e=",afade=t=out:st=8.35:d=0.35";; *prenumerera) db=0;; *) db=3;; esac
  if [ -n "$ut" ]; then S=$(python3 -c "print($l-0.9*$fa)"); vin+=(-i $KV/bilder/$ut.mov)
    vf="$vf[$vi:v]scale=$BREDD:$HOJD,trim=end_frame=27,setpts=PTS*$fa+$S/TB[u$k];[$lab][u$k]overlay=eof_action=pass[w$k];"; lab=w$k; vi=$((vi+1))
    sm=$(python3 -c "print(round(($t+$l-0.9*$fa)*1000))"); ain+=(-i $T/kritdrag.wav); fx="$fx[$ai:a]atempo=$(python3 -c "print(1/$fa)"),adelay=$sm|$sm[a$ai];"; al="$al[a$ai]"; ai=$((ai+1))
    e="$e,afade=t=out:st=$(python3 -c "print($l-0.5)"):d=0.5"; fi
  vf="$vf[$lab]format=yuv420p,setsar=1[v$k];"; vl="$vl[v$k]"; inn=$ut; innf=$fa
  [ -f $f-effekter.wav ] && w=$f-effekter.wav || w=$T/tyst.wav
  ain+=(-i $w); fx="$fx[$ai:a]$ST,apad,atrim=0:$l$e,volume=${db}dB,adelay=$ms|$ms[a$ai];"; al="$al[a$ai]"; ai=$((ai+1))
  k=$((k+1)); t=$(python3 -c "print(round($t+$l,3))"); done
ffmpeg -loglevel error -y "${vin[@]}" -filter_complex "${vf}${vl}concat=n=$k:v=1:a=0[v]" -map "[v]" -r 30 -c:v libx264 -preset veryfast -crf 20 $T/bild.mp4
ffmpeg -loglevel error -y "${ain[@]}" -i intro/jingel.m4a -i sang.m4a -filter_complex "${fx}[$ai:a]$ST,atrim=0:8.7,afade=t=out:st=8.35:d=0.35[j];[$((ai+1)):a]$ST,adelay=8700|8700[s];${al}[j][s]amix=inputs=$((ai+2)):duration=longest:normalize=0,apad,atrim=0:$t[a]" -map "[a]" -c:a pcm_s24le $T/mix.wav
VL=$(ffprobe -v error -select_streams v -show_entries stream=duration -of csv=p=0 $T/bild.mp4 | tr -d ,)
python3 -c "import sys; sys.exit(abs($VL-$t)>0.1)" || { echo "bilden är $VL s men ljudet $t s: någon del är kortare än sin längd i DELAR" >&2; exit 1; }
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false:attack=2:release=60[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
rm -rf $T; [ -n "$saknas" ] && echo "svart platshållare:$saknas"; ffprobe -v error -show_entries format=duration -of csv=p=0 $UT
