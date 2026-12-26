#!/bin/bash
# still.sh <bokstav> ut.jpg kolumner slag+s … : stillbilder ur scenen i ett ark, genom renderkön. Bygg först (cargo build --release).
# Ex: bash still.sh v /tmp/v.jpg 4 g2+1.3 g7+1.1
export PATH="$HOME/.cargo/bin:$PATH" CARGO_INCREMENTAL=0
R=$(git -C "$(dirname "$0")" rev-parse --show-toplevel); b=$1; ut=$2; kol=$3; shift 3; D=$(mktemp -d); B=$R/target-rust/release/abc_vaska_$b
cd "$R/produktion/youtube/alfabet/abc-vaska/$b" || exit 1
T=$("$B" tid "$@" 2>/dev/null | awk '{printf "%s%.4fs",(NR>1?",":""),$2}')
bash "$R/verktyg/rendera-plats.sh" "$B" frame "$T" -o "$D" >/dev/null 2>"$D/fel.txt" || tail -5 "$D/fel.txt"
uv run -q --with pillow python - "$D" "$ut" "$kol" <<'P'
import sys,glob,os; from PIL import Image,ImageDraw
d,ut,k=sys.argv[1:]; k=int(k); f=sorted(glob.glob(d+"/*.png"),key=lambda x:float(os.path.basename(x)[:-5]))
w=1920//k; h=w*9//16; W=Image.new("RGB",(w*k,h*((len(f)+k-1)//k)))
for i,x in enumerate(f):
    im=Image.open(x).convert("RGB").resize((w,h)); ImageDraw.Draw(im).text((w-90,h-14),os.path.basename(x)[:-4],fill="red"); W.paste(im,(i%k*w,i//k*h))
W.save(ut,quality=88)
P
