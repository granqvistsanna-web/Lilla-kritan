#!/bin/bash
# Stillbilder ur de korta mattefilmerna som kontaktark. Kör: bash prov.sh [mapp] [tid …]   utan tider: STILL i main.rs
set -e
cd "$(dirname "$0")"
export PATH="$HOME/.cargo/bin:$PATH"
UT=${1:-prov}; shift || true
mkdir -p "${UT:?}"; rm -f "${UT:?}"/*.png
TIDER=${*:-$(cargo run --release -q -- still)}
cargo run --release -q -- frame "$(echo $TIDER | tr ' ' ',')" -o "$UT"
uv run -q --no-project --with pillow python3 - "$UT" <<'P'
import sys, glob, os; from PIL import Image
u = sys.argv[1]; f = sorted(glob.glob(f'{u}/*.png'), key=lambda p: float(os.path.basename(p)[:-5])); k = 3; r = -(-len(f) // k)
a = Image.new('RGB', (k * 804 + 4, r * 454 + 4), '#cfc8b8')
for i, p in enumerate(f): a.paste(Image.open(p).convert('RGB').resize((800, 450)), (4 + i % k * 804, 4 + i // k * 454))
a.save(f'{u}/ark.jpg', quality=90); print(len(f), 'bilder →', f'{u}/ark.jpg')
P
