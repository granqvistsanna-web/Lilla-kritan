#!/bin/bash
# Gissa ljudet: musikinstrument (16:9, sv + en), kopia av ../gissa-ljudet-v2/satt-ihop.sh. DJUR och FORDON är här första och andra halvan. Kritsvep bara efter introt, mitt i och
# före outrot, och ett enda musikspår under hela filmen (musik.py, här jämnt och lägre än i de andra: NIVA). Mellan teckningarna: raka skarvar på samma tomma papper.
# Först: bash fframes/rendera.sh    Sedan, från repots rot:
#   bash verktyg/rendera-plats.sh bash produktion/youtube/mix/gissa-ljudet-musikinstrument/satt-ihop.sh
# Prov: DJUR="trumma piano" FORDON="dragspel xylofon" SPRAKEN=sv NAMN=prov/musik-prov (MUSIK=<annan fil>)
set -e -o pipefail
cd "$(dirname "$0")"
R=../../../..; G=../gissa-ljudet-liggande; SV=../mix-1/kritsvep/bilder; E=$R/assets/ljud/effekter
NAMN=${NAMN:-gissa-ljudet-musikinstrument}
DJUR=(${DJUR:-trumma piano gitarr trumpet flojt})
FORDON=(${FORDON:-fiol triangel maracas dragspel xylofon})
FARG=(f28d3c 3b8fe0 4fae4a)   # kritsvepens färger: in i djuren, in i fordonen, in i outrot
MAL=-14.5                     # varje klipps ljudstyrka (LUFS), innan musiken läggs under
MER=0.7                       # tomt papper till före ett svep, så att saken hinner ut innan svepet kommer
V="-c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 -color_range tv -colorspace smpte170m -video_track_timescale 15360 -an"
AU="-ar 48000 -ac 2 -c:a pcm_s16le -vn"
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
lufs() { ffmpeg -nostats -i "$1" -vn -af ebur128 -f null - 2>&1 | grep -A3 Summary | awk '/I:/{print $2}'; }
rakna() { awk "BEGIN{printf \"%.4f\", $1}"; }
T=.tmp; rm -rf $T; mkdir -p $T "$(dirname "$NAMN")"; trap 'rm -rf $T' EXIT

# outrot med filmens egna djur, och dess effekter utan den gamla musiken (outro/index.html)
for S in "" -en; do [ -s outro/outro$S.mp4 ] || node $R/avsnitt/004-bussen-badar/scener/render.mjs outro ${S:+--en}; done

# kritsvepets ljud (1,8 s), samma som i gissa-bygg.sh
ffmpeg -loglevel error -y -i $E/skrrrrt-kort/skrrrrt-kort-1.m4a -i $E/skrrrrt-kort/skrrrrt-kort-2.m4a -i $E/skrrrrt-kort/skrrrrt-kort-3.m4a \
  -i $E/skrrrrt-kort/skrrrrt-kort-4.m4a -i $E/swoosh/swoosh-1.m4a -filter_complex \
  "[0]adelay=0:all=1[a];[1]adelay=117:all=1[b];[2]adelay=234:all=1[c];[3]adelay=351:all=1[d];[0]adelay=450:all=1[e];[1]adelay=576:all=1[f];[2]adelay=702:all=1[g];[4]adelay=900:all=1,volume=0.6[h];[a][b][c][d][e][f][g][h]amix=inputs=8:normalize=0,volume=-10dB,aformat=sample_rates=48000:channel_layouts=stereo" \
  $AU $T/svep.wav

# en del: n, ord, svep in (färg), svep ut (färg); skriver $D/<n>.mp4, .wav och .rad
del() {
  local n=$1 ord=$2 in=$3 ut=$4 fil ljud mat g L0 L ex=() fk sist=b0 k=1 mer=0 mat_sist=klipp/${FORDON[$((${#FORDON[@]}-1))]}$S.mp4
  case $ord in
    intro) fil=$G/intro-v2/intro$S.mp4; ljud=$fil; mat=$fil;;
    prenumerera) fil=../gissa-ljudet-hemma/prenumerera/prenumerera$S.mp4; ljud=$fil; mat=$mat_sist; mer=$MER;;   # ../gissa-ljudet-hemma/prenumerera/render.sh: irisen ur papper i stället för svart
    outro) fil=outro/outro$S.mp4; ljud=outro/outro$S-effekter.wav; mat=$mat_sist;;   # samma förstärkning som sista klippet
    *) fil=klipp/$ord$S.mp4; ljud=$fil; mat=$fil; [ -n "$ut" ] && mer=$MER;;
  esac
  L0=$(rakna "$(langd $fil)+$mer")
  fk="[0:v]tpad=stop_mode=clone:stop_duration=$mer[b0]"
  if [ -n "$in" ]; then
    ex+=(-framerate 30 -start_number 27 -i $SV/$in/%04d.png); fk="$fk;[$sist][$k:v]overlay=eof_action=pass[b$k]"; sist=b$k; k=$((k+1))
  fi
  if [ $n = 01 ]; then   # introt slutar med sitt eget orange svep: dess sista bild tonas över i det här svepet på 6 bildrutor
    ex+=(-loop 1 -framerate 30 -t 0.2 -i $D/introslut.png); fk="$fk;[$k:v]format=rgba,fade=t=out:st=0:d=0.2:alpha=1[i$k];[$sist][i$k]overlay=eof_action=pass[b$k]"; sist=b$k; k=$((k+1))
  fi
  if [ -n "$ut" ]; then
    ex+=(-itsoffset $(rakna "$L0-0.9") -framerate 30 -i $SV/$ut/%04d.png); fk="$fk;[$k:v]trim=end_frame=27[t$k];[$sist][t$k]overlay=eof_action=pass[b$k]"; sist=b$k
  fi
  fk="$fk;[$sist]scale=out_range=tv,format=yuv420p[ut]"   # introt och outrot är pc-omfång, klippen tv: allt till tv
  ffmpeg -nostdin -loglevel error -y -i $fil ${ex[@]+"${ex[@]}"} -filter_complex "$fk" -map "[ut]" $V $D/$n.mp4
  L=$(langd $D/$n.mp4); g=$(rakna "$MAL-($(lufs $mat))")
  ffmpeg -nostdin -loglevel error -y -i $ljud -af "volume=${g}dB,alimiter=limit=0.84:attack=5:release=50:level=disabled,apad,atrim=0:$L" $AU $D/$n.wav
  echo "$ord|$in|$L|$g" > $D/$n.rad
  # STAD=1 (lite diskutrymme): klippet tas bort när det är inlagt, utom det sista, som outrots nivå mäts på
  [ -n "$STAD" ] && [ "$fil" = klipp/$ord$S.mp4 ] && [ "$fil" != "$mat_sist" ] && rm -f $fil || true
}

for SPRAK in ${SPRAKEN:-sv en}; do
  [ $SPRAK = sv ] && S="" || S=-en
  UT=$NAMN$S.mp4; D=$T/$SPRAK; mkdir -p $D
  ORD=(intro "${DJUR[@]}" "${FORDON[@]}" prenumerera outro); IN=()
  for i in "${!ORD[@]}"; do IN[$i]=""; done
  IN[1]=${FARG[0]}; IN[$((1+${#DJUR[@]}))]=${FARG[1]}; IN[$((${#ORD[@]}-1))]=${FARG[2]}
  ffmpeg -nostdin -loglevel error -y -sseof -0.2 -i $G/intro-v2/intro$S.mp4 -update 1 $D/introslut.png
  # fyra delar åt gången
  pid=(); for i in "${!ORD[@]}"; do
    del $(printf %02d $i) ${ORD[$i]} "${IN[$i]}" "$([ $i = 0 ] || echo "${IN[$((i+1))]:-}")" & pid+=($!)
    if [ ${#pid[@]} = 4 ]; then for p in "${pid[@]}"; do wait $p; done; pid=(); fi
  done; for p in ${pid[@]+"${pid[@]}"}; do wait $p; done
  cat $D/[0-9][0-9].rad > $D/delar.txt
  for x in mp4 wav; do ls $D/[0-9][0-9].$x | sed "s#.*/#file '#; s#\$#'#" > $D/$x.txt; done
  ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $D/wav.txt -c copy $D/hel.wav && rm $D/[0-9][0-9].wav

  # tiderna i filmen: kapitel, undertexter, var musiken sänks och var svepen låter
  python3 - $D "$S" $NAMN$S.srt "$(dirname "$NAMN")/kapitel$S.txt" <<'PY'
import re, sys
D, S, srt, kap = sys.argv[1:]
ms = lambda t: (lambda h, m, s, f: ((int(h) * 60 + int(m)) * 60 + int(s)) * 1000 + int(f))(*re.split('[:,]', t.strip()))
ut = lambda x: '%02d:%02d:%02d,%03d' % (x // 3600000, x // 60000 % 60, x // 1000 % 60, x % 1000)
j, rader, kapitel, tyst, svep = 0., [], [], [], []; UTAN = ('intro', 'prenumerera', 'outro')
for rad in open(f'{D}/delar.txt'):
    ord_, farg, L, _ = rad.strip().split('|')
    s = int(j + .5); kapitel.append(f'{s // 60}:{s % 60:02d} {ord_ if ord_ in UTAN else "gissa-" + ord_ + S}')
    if farg and len(kapitel) > 2: svep.append(j - .9)   # introts svep har sitt eget ljud
    if ord_ not in UTAN:
        for b in open(f'klipp/{ord_}{S}.srt', encoding='utf-8').read().strip().split('\n\n'):
            l = b.strip().split('\n'); a, e = l[1].split('-->'); o = round(j * 1000)
            rader.append(f'{len(rader) + 1}\n{ut(ms(a) + o)} --> {ut(ms(e) + o)}\n' + '\n'.join(l[2:]) + '\n')
        for r in open(f'klipp/{ord_}{S}.tyst'): a, b = map(float, r.split()); tyst.append(f'{a + j:.3f} {b + j:.3f}\n')
    if ord_ == 'intro': start = j + float(L) - .3
    j += float(L)
open(srt, 'w', encoding='utf-8').write('\n'.join(rader)); open(kap, 'w').write('\n'.join(kapitel) + '\n')
open(f'{D}/tyst.txt', 'w').write(''.join(tyst)); open(f'{D}/tider.txt', 'w').write(f'{start:.3f} {j:.3f} ' + ' '.join(str(round(x * 1000)) for x in svep))
PY
  read -r START SLUT SVEP <<< "$(cat $D/tider.txt)"
  NIVA=-33.5 python3 ../gissa-ljudet-v2/musik.py $D/tyst.txt $START $SLUT $D/musik.wav
  k=0; x=""; a=""; s=""; for m in $SVEP; do k=$((k+1)); x="$x[x$k]"; a="$a[x$k]adelay=$m:all=1[s$k];"; s="$s[s$k]"; done
  # NED: hela mixen ner till ca -17 LUFS (receptets nivå), musiken och lätena lika mycket
  ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $D/mp4.txt -i $D/hel.wav -i $D/musik.wav -i $T/svep.wav -filter_complex \
    "[3]asplit=$k$x;$a[1][2]${s}amix=inputs=$((k+2)):duration=first:normalize=0,alimiter=limit=0.80:level=disabled,volume=${NED:--1.5}dB[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart $UT
  echo "$UT $(langd $UT) s, $k svep + introts, $(lufs $UT) LUFS, förstärkning per del (dB): $(cut -d'|' -f1,4 $D/delar.txt | tr '\n' ' ')"
  [ -n "$BEHALL" ] && cp $D/hel.wav $D/musik.wav $D/tyst.txt "$(dirname "$NAMN")/" || true
  rm -rf $D
done
