#!/bin/bash
# stills.sh ut.jpg kolumner tid… → stillbilder ur scenen i ett kontaktark med tiderna
cd "$(dirname "$0")/boken" && rm -f stills/*.jpg; ut=$1; kol=$2; shift 2
node ../render.mjs . "$@" >/dev/null 2>stills.log; grep -v '^$' stills.log | sort | uniq -c | head -5; rm -f stills.log
python3 ../../prov/lucka/ark.py "$ut" $kol $(for t in "$@"; do echo "stills/$t.jpg:$t"; done)
