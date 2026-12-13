#!/bin/bash
# stillbilder på sångtider: bash stills.sh 12.1 14 …
cd "$(dirname "$0")/../../.."; T=$(for s in "$@"; do awk "BEGIN{printf \"%.2f \", $s+0.5}"; done)
node avsnitt/081-lilla-morot-i-boken/scener/render.mjs avsnitt/081-lilla-morot-i-boken/scener/boken --snabb $T
