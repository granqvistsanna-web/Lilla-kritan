#!/usr/bin/env python3
"""Färgar om boll-rod till cykelns lila (de gula ränderna kvar) och 006 v2:s disco och discokula till lila. Kör från repots rot."""
from PIL import Image
import numpy as np
def las(f):
    im = Image.open(f).convert('RGBA'); return np.asarray(im.convert('RGB').convert('HSV')).astype(float) / 255, im.getchannel('A')
def spara(h, a, f):
    o = Image.fromarray((h.clip(0, 1) * 255).round().astype('uint8'), 'HSV').convert('RGB'); o.putalpha(a); o.save(f)
h, a = las('assets/rekvisita/boll-rod/cut/boll-rod.png')
rod = ((h[..., 0] < .055) | (h[..., 0] > .93)) & (h[..., 1] > .05)
h[..., 0][rod] = .763; h[..., 1][rod] *= .66; h[..., 2][rod] *= .98
spara(h, a, 'assets/rekvisita/boll-lila/cut/boll-lila.png')
UT = 'avsnitt/008-lila-cykeln/storyboard-v2/lager/'
for s, v in (('disco', .86), ('discokula', .85)):
    h, a = las(f'avsnitt/006-orange-baten/v2/scener/lager/{s}-orange.png')
    m = h[..., 1] > .04; h[..., 0][m] = .757; h[..., 1] *= .56; h[..., 2] *= v
    if s == 'disco': h[:690, :, 1] *= .48; h[:690, :, 2] = np.minimum(1, h[:690, :, 2] * 1.18)   # ljus vägg, så att de lila sakerna syns
    spara(h, a, f'{UT}{s}-lila.png')
