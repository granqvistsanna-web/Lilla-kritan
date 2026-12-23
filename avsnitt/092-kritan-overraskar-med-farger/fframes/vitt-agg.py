# /// script
# dependencies=["pillow", "numpy"]
# ///
"""Färgar om ägget till vitt (QA 23/12: "Vit!" men ägget var beige bredvid den vita färgpricken): assets/rekvisita/agg-abc → media/agg-abc.png.
Ytan vit, skuggan och konturen kallt grå, så att ägget syns mot det gräddvita papperet. Källbilden rörs inte.   uv run fframes/vitt-agg.py"""
from pathlib import Path
import numpy as np
from PIL import Image
HAR = Path(__file__).resolve().parent
im = Image.open(HAR / '../../../assets/rekvisita/agg-abc/cut/agg-abc.png').convert('RGBA'); a = np.array(im).astype(float)
bla = a[..., 2]                                            # blå kanalen: ytan 216, skuggan ca 190, konturen ca 165
steg = [0, 150, 172, 190, 204, 213, 255]
ut = np.stack([np.interp(bla, steg, v) for v in ([116, 136, 164, 215, 240, 253, 255], [120, 141, 170, 219, 242, 253, 255], [130, 152, 182, 228, 247, 254, 255])], -1)
a[..., :3] = ut
Image.fromarray(a.round().astype('uint8')).save(HAR / 'media/agg-abc.png')
