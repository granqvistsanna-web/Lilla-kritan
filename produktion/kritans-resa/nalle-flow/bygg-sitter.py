"""Nallen i introts bussfönster: samma mått som ../intro/media/nalle-sitter.png (711 x 815, huvudet 260 px), av Flow-klippet buss-3.
python3 bygg-sitter.py → intro/media/nalle-sitter.png"""
import importlib.util, numpy as np, cv2
sp=importlib.util.spec_from_file_location('l','lagg-pa.py'); L=importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
d=dict(ute=1,lage=lambda t:(0,371,435,260,0.),blink=[],glad=[],klipp=[]); rgb,al,ka=L.nalle(d,'buss-1',3.5,0.)
a=1-(1-ka)*(1-al); fg=(253*ka*(1-al)+rgb*al)/np.maximum(a,1e-3)
cv2.imwrite('intro/media/nalle-sitter.png',cv2.cvtColor(np.clip(np.dstack([fg,a*255])[:815,:711],0,255).astype(np.uint8),cv2.COLOR_RGBA2BGRA))
