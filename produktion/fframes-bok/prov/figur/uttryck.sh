#!/bin/bash
# Nya stilens sex uttryck i Rust, alla figurer på ett ark: bash produktion/fframes-bok/prov/figur/uttryck.sh → uttryck-ark/<mapp>.png (neutral + sex)
export PATH="$HOME/.cargo/bin:$PATH"
cd "$(dirname "$0")" || exit 1
[ -n "$LK_I_PLATS" ] || { LK_I_PLATS=1 exec bash ../../../../verktyg/rendera-plats.sh bash "$PWD/uttryck.sh" "$@"; }
FEATS=$(grep -oE '"[a-z_]+" [a-z_]+ "[a-z-]+"' ../../src/v2/mod.rs | sed -E 's/"([a-z_]+)".*/kritan\/\1/' | paste -sd, -)
python3 - <<'P'
import json, glob, os
for p in glob.glob('../../figurer/*.json'):
    m = os.path.basename(p)[:-5]; d = json.load(open(p)); N, U = d['NEUTRAL'], d['UTTRYCK']
    f = lambda n: {**N, **{k: v for k, v in U[n].items() if k in N}}
    json.dump({'s': 0.5, 'fall': [{'n': n, 'f': f(n), 'p': d['POSE0'], 'utanfor': []} for n in 'neutral klurig skeptisk overraskad mallig uttrakad busig'.split()]}, open(f'fall/{m}-nya.json', 'w'))
P
cargo build --release --features "$FEATS" 2>&1 | grep -E '^(warning: unused|error)|-->|Finished' | tail -30
[ "${PIPESTATUS[0]}" = 0 ] || exit 1
mkdir -p uttryck-ark
for p in ../../figurer/*.json; do m=$(basename "$p" .json); [ -d "media/$m" ] || { echo "$m saknar media (kör facit.mjs)"; continue; }
  mkdir -p "rust/$m-nya"; FIGUR=$m FALL=$m-nya cargo run -q --release --features "$FEATS" -- frame 0,1,2,3,4,5,6 -o "rust/$m-nya" >/dev/null 2>&1 || echo "$m FEL"
done
python3 - <<'P'
import glob, os
from PIL import Image
for r in sorted(glob.glob('rust/*-nya')):
    ims = []
    for i in range(7):
        im = Image.open(f'{r}/{i}.png').convert('RGBA'); b = Image.new('RGBA', im.size, 'white'); b.alpha_composite(im); ims.append(b.crop((420 + 100, 560 + 60, 420 + 924, 560 + 760)).resize((330, 280)))
    a = Image.new('RGB', (330 * 7, 280), 'white')
    for i, im in enumerate(ims): a.paste(im, (330 * i, 0))
    a.save(f'uttryck-ark/{os.path.basename(r)[:-4]}.png')
P
