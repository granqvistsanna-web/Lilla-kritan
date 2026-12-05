#!/bin/bash
# Sätter ihop avsnitt 019 (efter film/rendera.sh): introt med jingeln, sedan scenen (kritan ritar utan musik i FORSPEL s,
# sedan hela sången oklippt, se ../scener/index.html), med sången, scenens effekter och skogsljud som i 005:
# skogsljudet från 0:09 genom kritans ritande och 1,2 s in i sången. Mixen som 005: effekter +6 dB, allt +1,3 dB, limiter.
set -e
cd "$(dirname "$0")/.."
UT=film/avsnitt-019.mp4; X=; SANG=sang.m4a; JINGEL=intro/jingel.m4a
# Engelska versionen (Pink Is My Favorite Color): `film/satt-ihop.sh en` efter `node ../../verktyg/render-delat.mjs scener --en` och
# `node ../005-rosa-bilen/scener/render.mjs intro --en` → film/avsnitt-019-en.mp4, med en/sang.m4a (oförändrad) tajmad via en/rader.txt.
[ "$1" = en ] && { X=-en; SANG=en/sang.m4a; JINGEL=../../format/jingel-en.m4a; UT=film/avsnitt-019-en.mp4; }
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
FORSPEL=12   # kritan ritar blomman i 12 s, sedan börjar sången (tagning 6)
SLUTT=189.5; TONA=4.5   # sången (och effekterna) tonas ut mjukt efter "Hej då!" till sångens slut 194,0 (granskningen 2026-11-09 punkt 12); sången är annars oklippt
if [ -n "$X" ]; then   # engelska: sången börjar där kartan lägger sångtid 0 (före första paret går bilden i 1:1), tonas ut sista 4,5 s
  read EN1 SV1 < <(python3 -c "import re;t=lambda s:sum(float(x)*60**i for i,x in enumerate(reversed(s.split(':'))));m=re.search(r'^(\d+:\d+(?:\.\d+)?)≈?\s.*\[sv (\d+:\d+(?:\.\d+)?)\]',open('en/rader.txt').read(),re.M);print(t(m[1]),t(m[2]))")
  FORSPEL=$(awk "BEGIN{print $FORSPEL+$SV1-$EN1}"); SLUTT=$(awk "BEGIN{print $(langd en/sang.m4a)-$TONA}")
fi
# introt: jingelns första 9,9 s med introts effekter
ffmpeg -loglevel error -y -i intro/intro$X.mp4 -i $JINGEL -i intro/intro$X-effekter.wav -filter_complex \
  "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:9.9,afade=t=out:st=9.5:d=0.4,apad[j];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,afade=t=out:st=9.5:d=0.4,volume=6dB[e];[j][e]amix=inputs=2:duration=first:normalize=0[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest intro/intro-med-jingel$X.mp4
T=film/.tmp; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i intro/intro-med-jingel$X.mp4 -vf scale=1920:1080 $V $T/00.mp4
ffmpeg -loglevel error -y -i scener/scener$X.mp4 -vf scale=1920:1080 $V $T/01.mp4
printf "file '00.mp4'\nfile '01.mp4'\n" > $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
IN=$(langd $T/00.mp4); TOT=$(langd $T/bild.mp4)
MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); MSS=$(awk "BEGIN{printf \"%d\", ($IN+$FORSPEL)*1000}")
KV=$(awk "BEGIN{print $IN-9+$FORSPEL+1.2}")
ffmpeg -loglevel error -y -i $T/bild.mp4 -i intro/intro-med-jingel$X.mp4 -i $SANG -i scener/scener$X-effekter.wav -i ../../assets/ljud/effekter/skogsljud/skogsljud-1.m4a -filter_complex \
  "[1:a]apad[j];[2:a]afade=t=out:st=$SLUTT:d=$TONA:curve=qsin,adelay=$MSS|$MSS[s];[3:a]volume=6dB,afade=t=out:st=$(awk "BEGIN{print $FORSPEL+$SLUTT}"):d=$TONA:curve=qsin,adelay=$MS|$MS[e];[4:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:$KV,afade=t=in:d=1,afade=t=out:st=$(awk "BEGIN{print $KV-1.6}"):d=1.6,volume=0.4,adelay=9000|9000[k];[j][s][e][k]amix=inputs=4:duration=longest:normalize=0,volume=1.3dB,alimiter=limit=0.95[m];[m]atrim=0:$TOT[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
# prenumerera-kortet sist (regeln 2026-11-25): filmen slutar i svart, kortet öppnar sig ur svart
PREN=../../produktion/youtube/prenumerera/prenumerera$X.mp4
ffmpeg -loglevel error -y -i $UT -i $PREN -filter_complex "[0:v]setsar=1[v0];[1:v]setsar=1[v1];[v0][0:a][v1][1:a]concat=n=2:v=1:a=1[v][a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k ${UT%.mp4}-kort.mp4
mv ${UT%.mp4}-kort.mp4 $UT
langd $UT
