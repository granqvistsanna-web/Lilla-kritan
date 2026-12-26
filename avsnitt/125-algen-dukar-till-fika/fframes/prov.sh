#!/bin/bash
# 125 Älgen dukar till fika: en stillbild mitt i varje slag (eller på tiderna som ges), som kontaktark.
# Kör: bash prov.sh [mapp] [tid tid …]   t.ex. bash prov.sh /tmp/prov 12.5s 40s
set -e
cd "$(dirname "$0")"
export PATH="$HOME/.cargo/bin:$PATH"
UT=${1:-prov}; shift || true
mkdir -p "$UT"; rm -f "$UT"/*.png
TIDER=${*:-$(cargo run --release -q -- slag | awk '$1 != "slut" { printf "%.2fs ", $2 + $3 * 0.6 }')}
cargo run --release -q -- frame "$(echo $TIDER | tr ' ' ',')" -o "$UT" 2>&1 | grep -v "tandborsten" || true
uv run -q --with pillow python3 - "$UT" <<'P'
import sys, glob, os; from PIL import Image
u = sys.argv[1]; f = sorted(glob.glob(f'{u}/*.png'), key=lambda p: float(os.path.basename(p)[:-5])); k = 5; r = -(-len(f) // k)
a = Image.new('RGB', (k * 484 + 4, r * 274 + 4), '#cfc8b8')
for i, p in enumerate(f): a.paste(Image.open(p).convert('RGB').resize((480, 270)), (4 + i % k * 484, 4 + i // k * 274))
a.save(f'{u}/ark.jpg', quality=88); print(len(f), 'bilder →', f'{u}/ark.jpg')
P
