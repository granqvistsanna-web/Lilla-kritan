#!/usr/bin/env python3
"""Utseendeprovet 20/12 (KORN): samma svaga kritkorn som i hjältens textur på mamman och syskonen.

    python3 korn-textur.py

Kornet är bake-krita.py:s kritkorn() (läses därifrån, oförändrad), lagt på figurens egen färgtextur: mammans och det gula
syskonets ur deras glb, det blå syskonets ur farg/syskon-bla.jpg (omfärgad). Skriver farg/korn-mamma.jpg, korn-bla.jpg, korn-gul.jpg.
"""
import importlib.util, io, json, struct, os
import numpy as np
from PIL import Image

HAR = os.path.dirname(os.path.abspath(__file__))
MP = os.path.join(HAR, '../../../produktion/meshy-prov')
spec = importlib.util.spec_from_file_location('bake', os.path.join(MP, 'da1-dino/textur/bake-krita.py'))
bake = importlib.util.module_from_spec(spec); spec.loader.exec_module(bake)


def glb_bild(fil):
    b = open(fil, 'rb').read()
    n = struct.unpack('<I', b[12:16])[0]
    j = json.loads(b[20:20 + n]); B = 20 + n + 8
    # färgtexturen (materialets baseColorTexture; bild 0 är normalkartan)
    src = j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']
    im = j['images'][src]; bv = j['bufferViews'][im['bufferView']]; o = B + bv.get('byteOffset', 0)
    return Image.open(io.BytesIO(b[o:o + bv['byteLength']])).convert('RGB')


for namn, kalla in [('mamma', glb_bild(os.path.join(MP, 'da1-mamma/mamma3-lila-rigg.glb'))),
                    ('bla', Image.open(os.path.join(HAR, 'farg/syskon-bla.jpg')).convert('RGB') if os.path.exists(os.path.join(HAR, 'farg/syskon-bla.jpg'))
                     else glb_bild(os.path.join(MP, 'da1-syskon-bla/syskon-bla3-rigg.glb'))),
                    ('gul', glb_bild(os.path.join(MP, 'da1-syskon-gul/syskon-gul3-rigg.glb')))]:
    t = np.asarray(kalla).astype(np.float32) / 255
    ut = np.clip(bake.kritkorn(t) * 255, 0, 255).astype(np.uint8)
    Image.fromarray(ut).save(os.path.join(HAR, f'farg/korn-{namn}.jpg'), quality=92)
    print(namn, kalla.size)
