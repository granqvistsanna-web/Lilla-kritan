#!/bin/bash
# Omtagning 068 pl: "krecik" → "kret" i rad 35, 36, 39 och 43 (Sanna 24/12: "Yes, replace it"). Kräver ElevenLabs-krediter, tidigast 28/12.
#   omtag-2026-12-28.sh spela 1        egen kort tagning av omtag-2026-12-28.txt (de fyra + tre grannrader för tonen). Högst tre tagningar.
#   omtag-2026-12-28.sh dela 1         delar den i en egen mapp, −3 dBFS, jämför rad för rad (kör genom verktyg/rendera-plats.sh)
#   omtag-2026-12-28.sh valj 1         byter ut bara de fyra filerna och mäter om storyboard/rost-pl.mjs
set -euo pipefail; cd "$(dirname "$0")/../../.."
A=avsnitt/068-musen-och-moroten-i-boken; M=musen-och-moroten-i-boken; U=assets/ljud/roster/$M-pl; L=$A/pl/omtag-2026-12-28.txt
N=${2:?vilken tagning, 1–3}; [[ $N = [123] ]] || { echo "högst tre tagningar"; exit 1; }
T=produktion/ljud-original/roster/$M-pl; F=$T/julia-omtag-kret-$N.mp3; D=$T/omtag-kret-$N
case $1 in
  spela) [ -s "$F" ] && { echo "$F finns redan"; exit 1; }
    python3 verktyg/eleven-tagning.py $L "$F" --sprak pl --rost 3U1eLgixPqHuRDH10Wyb;;
  dela) mkdir -p "$D"; [ -z "$(ls "$D")" ] || { echo "$D är inte tom"; exit 1; }
    SPRAK=pl python3 verktyg/dela-tagning.py "$F" $L "$D"
    for f in "$D"/*.m4a; do v=$(ffmpeg -nostdin -hide_banner -i "$f" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(.*\) dB/\1/p')
      ffmpeg -nostdin -v error -y -i "$f" -af "volume=$(awk "BEGIN{print -3-($v)}")dB" -c:a aac -b:a 128k -ar 44100 -ac 1 "$f.tmp.m4a"; mv "$f.tmp.m4a" "$f"; done
    SPRAK=pl python3 verktyg/dela-tagning.py --kolla $L "$D";;
  valj) for r in 35-en-mullvad 36-drar-och-knuffar 39-en-bit-till-dig 43-hej-da-mullvaden; do [ -s "$D/$r.m4a" ] || { echo "$r saknas"; exit 1; }; done
    for r in 35-en-mullvad 36-drar-och-knuffar 39-en-bit-till-dig 43-hej-da-mullvaden; do cp "$D/$r.m4a" $U/$r.m4a; done   # de gamla finns i git
    python3 verktyg/rost-en.py $A $M pl;;
  *) echo "spela, dela eller valj"; exit 1;;
esac
