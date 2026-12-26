#!/bin/bash
# Prov för Gissa ljudet: bokstäver (format/gissa-ljudet-bokstaver.md): renderar omgångarna med bokstavssteget (v2:s kod,
# BOKSTAVER=1, sakerna i bokstaver.json) och sätter ihop dem med filmens musik på jämn låg nivå. Repliker som inte är
# inspelade visas som textremsa. Från repots rot:
#   bash produktion/youtube/mix/gissa-ljudet-bokstaver/prov.sh anka bil dammsugare far grashoppa hast flygplan
set -e -o pipefail
cd "$(dirname "$0")"
R=$(cd ../../../.. && pwd); V=../gissa-ljudet-v2
export PATH=$HOME/.cargo/bin:$PATH
SAKER=${@:-far}
HEMMA=" dammsugare "   # de här sakerna ligger i hemma-filmens kod (egna rörelser), resten i v2
mkdir -p prov; T=$(mktemp -d); trap 'rm -rf $T' EXIT
for s in $SAKER; do [[ $HEMMA == *" $s "* ]] || NYA="$NYA $s"; done
(cd $V/fframes && python3 prep.py $NYA && cargo build --release 2>&1 | grep -E '^error' -A8 && exit 1 || true)
(cd ../gissa-ljudet-hemma/fframes && cargo build --release 2>&1 | grep -E '^error' -A8 && exit 1 || true)
: > $T/lista.txt
for s in $SAKER; do
  [[ $HEMMA == *" $s "* ]] && B=$R/target-rust/release/gissaljud-hemma || B=$R/target-rust/release/gissaljud-v2
  BOKSTAVER=1 SAK=$s SPRAK=sv SIST= bash $R/verktyg/rendera-plats.sh $B render -o prov/$s.mp4 > $T/$s.log 2>&1 || { tail -20 $T/$s.log; exit 1; }
  grep -hE 'gamla ljudet|ljudet saknas' $T/$s.log || true
  echo "file '$PWD/prov/$s.mp4'" >> $T/lista.txt
done
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $T/lista.txt -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a pcm_s16le -ar 48000 $T/hel.mov
L=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $T/hel.mov)
: > $T/tyst.txt; python3 $V/musik.py $T/tyst.txt 0 $L $T/musik.wav
# som satt-ihop.sh: klippen till -14,5 LUFS, musiken under, hela mixen ner 1,5 dB
G=$(ffmpeg -nostats -i $T/hel.mov -vn -af ebur128 -f null - 2>&1 | grep -A3 Summary | awk '/I:/{printf "%.2f", -14.5 - $2}')
ffmpeg -nostdin -loglevel error -y -i $T/hel.mov -i $T/musik.wav -filter_complex \
  "[0:a]volume=${G}dB,alimiter=limit=0.84:attack=5:release=50:level=disabled[a];[a][1:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.80:level=disabled,volume=-1.5dB[ut]" \
  -map 0:v -map "[ut]" -c:v copy -c:a aac -b:a 192k -movflags +faststart prov/prov.mp4
echo "prov/prov.mp4 $(ffprobe -v error -show_entries format=duration -of csv=p=0 prov/prov.mp4) s"
