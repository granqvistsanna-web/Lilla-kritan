#!/bin/bash
# Renderar ett stopp ruta för ruta med `frame` i stället för `render`: bash ../../../verktyg/rendera-plats.sh bash rendera-rutor.sh sengangaren ut.mp4 [skala]
# `render` (flera GPU-kontexter samtidigt) förväxlade djungeldockornas delar i många rutor (107, 2026-12-23); `frame` gör det inte. 107 renderas numera med `render` och EN_KONTEXT=1 (../nalle-flow/rendera-djungel.sh), som ger samma bild. Stoppen är kedjade: ge antalet rutor med RUTOR=n.
set -e; cd "$(dirname "$0")"; s=$1; ut=$2; k=${3:-1}; T=$(mktemp -d); trap 'rm -r "$T"' EXIT
slut=$(STOPP=$s TIDER=1 cargo run --release -q -- frame 0s --scale 0.1 -o $T/tid 2>&1 | sed -n 's/.* slut \([0-9.]*\) .*/\1/p' | head -1); n=${RUTOR:-$(python3 -c "print(int($slut*30))")}
for ((a=0;a<n;a+=250)); do
  UTAN_NALLE=${UTAN_NALLE-1} STOPP=$s cargo run --release -q -- frame $(python3 -c "print(','.join('%.4fs'%(i/30+.001) for i in range($a,min($n,$a+250))))") --scale $k -o $T/b 2>&1 | grep -v linker | grep -iE "error|panic" && exit 1
  python3 - $T $a <<'P'
import sys,os;T,a=sys.argv[1],int(sys.argv[2])
for i,f in enumerate(sorted(os.listdir(T+'/b'),key=lambda f:float(f[:-5]))): os.rename(f'{T}/b/{f}',f'{T}/{a+i:05d}.png')
P
done
m=$(ls $T/*.png | wc -l | tr -d ' '); echo "$s $m av $n rutor"; [ $m = $n ]
ffmpeg -v error -y -framerate 30 -i $T/%05d.png -c:v libx264 -crf 18 -preset medium -tune animation -pix_fmt yuv420p -movflags +faststart "$ut"
