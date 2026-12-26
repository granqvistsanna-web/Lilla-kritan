#!/bin/bash
# stillar.sh <bokstav> <ut.jpg> <bredd> <kolumner> slag+s …   (bygger inte)
b=$1; ut=$(cd "$(dirname "$2")" && pwd)/$(basename "$2"); w=$3; k=$4; shift 4; R=$(git -C "$(dirname "$0")" rev-parse --show-toplevel); cd $R/produktion/youtube/alfabet/abc-vaska/$b
P=$R/target-rust/release/abc_vaska_$b; d=$(mktemp -d); T=$($P tid "$@" | awk '{printf "%s%.4fs",(NR>1?",":""),$2}')
bash $R/verktyg/rendera-plats.sh $P frame $T -o $d >$ut.log 2>&1 || tail -3 $ut.log; grep -q "Compilation took longer" $ut.log && echo "VARNING: Compilation took longer, figurer kan saknas"
uv run -q --with pillow python - $d $ut $w $k "$@" <<'P'
import sys,glob,os
from PIL import Image,ImageDraw
d,ut,w,k=sys.argv[1:5];w=int(w);k=int(k);n=sys.argv[5:]
f=sorted(glob.glob(d+"/*.png"),key=lambda x:float(os.path.basename(x)[:-5]));h=w*9//16
def sl(x): return x
A=Image.new("RGB",(w*k,(h+0)*((len(f)+k-1)//k)),"white");D=ImageDraw.Draw(A)
for i,x in enumerate(f):
    A.paste(Image.open(x).convert("RGB").resize((w,h),Image.LANCZOS),(i%k*w,i//k*h));D.text((i%k*w+w-70,i//k*h+4),n[i] if i<len(n) else "",fill="black")
A.save(ut,quality=88)
P
