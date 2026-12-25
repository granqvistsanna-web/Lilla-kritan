#!/bin/bash
# Tunnare vit kant i 113 (Sanna 2026-12-24: "make white rim thinner"): den inbakade kanten blir 0,5 % av höjden i stället för 1 %.
# Skriver kopior till media/; de låsta originalen i assets/ rörs inte. Nosarna har ingen kant och är länkar.
set -e
cd "$(dirname "$0")"; ROT="$(cd ../../.. && pwd)"; T="$(mktemp -d)"; trap 'rm -r "$T"' EXIT
for k in lejonet-lage/premium-v3 zebran-zebbe/premium alligatorn-allie/premium; do
  C="$ROT/assets/karaktarer/$k/cut"; mkdir -p "$T/$k" "$T/ut"; F=()
  for f in media/*.png; do n="$(basename "$f")"; [ -f "$C/$n" ] || continue; [[ $n = *-nos.png || $n = *-gang.png ]] && continue; ln -s "$C/$n" "$T/$k/$n"; F+=("$n"); done
  ls "$T/$k"/*body-tom.png >/dev/null 2>&1 || ln -s "$C/allie-body.png" "$T/$k/x-body-tom.png"   # rigg_tunn mäter höjden i body-tom
  python3 "$ROT/verktyg/rigg_tunn.py" "$T/$k" "$T/ut" 0.005 "${F[@]}"
done
cp "$ROT/assets/rekvisita/handfatet/cut/handfatet-utan-kran.png" "$ROT/assets/rekvisita/handduk/cut/handduk-krok.png" "$T/ut/"
python3 "$ROT/verktyg/tunn_kant.py" 4 "$T/ut/handfatet-utan-kran.png"
python3 "$ROT/verktyg/tunn_kant.py" 8 "$T/ut/handduk-krok.png"
for f in "$T"/ut/*.png; do rm -f "media/$(basename "$f")"; cp "$f" media/; done   # rm först: media/ kan ha en länk till originalet
python3 "$ROT/produktion/fframes-bok/prov/gangarm/lejonarm.py" media   # lejonets arm i gången (lage-arm-*-gang.png), ur den tunnare armen
