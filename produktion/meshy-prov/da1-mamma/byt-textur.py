# Byter färgtexturen i en GLB mot en bild (samma UV), t.ex. mamma-lila.png in i mamma3-rigg.glb (Sanna 19/12).
# Användning: python3 byt-textur.py mamma3-rigg.glb mamma-lila.png mamma3-lila-rigg.glb
import json,struct,sys
src,bild,dst=sys.argv[1:4]
b=open(src,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n])
bin_=b[20+n+8:20+n+8+struct.unpack('<I',b[20+n:24+n])[0]]
ti=j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']; im=j['images'][j['textures'][ti]['source']]
ny=open(bild,'rb').read(); bvi=im['bufferView']
# bygg om binärdelen: varje bufferView i ordning, den bytta får den nya bilden, allt justerat till 4 byte
ut=bytearray()
for i,bv in enumerate(j['bufferViews']):
    data=ny if i==bvi else bin_[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']]
    while len(ut)%4: ut.append(0)
    bv['byteOffset']=len(ut); bv['byteLength']=len(data); ut+=data
while len(ut)%4: ut.append(0)
im['mimeType']='image/png'; j['buffers'][0]['byteLength']=len(ut)
js=json.dumps(j,separators=(',',':')).encode()
while len(js)%4: js+=b' '
out=struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(ut))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(ut),0x004E4942)+bytes(ut)
open(dst,'wb').write(out); print(dst,len(out)//1024,'kB')
