#!/bin/bash
S=/private/tmp/claude-501/s/700487329791/scratchpad; d=avsnitt/089-baten-guppar/scener/havet; j() { (cd $S; uv run -q --with numpy --with pillow python jfr2.py $1 $2 $3 </dev/null); }
# ny mot ny är redan gjord i hel089.sh
cd /Users/sannagranqvist/Documents/Lilla-kritan; t=$(date +%s); LK_KODA=1 node produktion/three-rum/render.mjs $d --ut $S/b-089-hel.mp4 2>&1 </dev/null; echo "gammal ritning $(( $(date +%s)-t )) s"; j b-089-hel.mp4 g-089-hel.mp4 jfr-089-gammalny
