#!/usr/bin/env python3
"""python3 spara.py <bild> <avsnittets thumbnail-mapp> [skala]  ->  flow/miniatyr-utan-text.png i 1280x720.
Skala under 1 krymper bilden mot nederkanten till höger och drar ut bakgrundens yttersta kant (utjämnad, bara
kanten, så att inget av figuren smetas ut). Skriver aldrig över en bild som finns."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
b, ut, s = Image.open(sys.argv[1]).convert('RGB'), sys.argv[2] + '/flow/miniatyr-utan-text.png', float((sys.argv[3:] or [1])[0])
if os.path.exists(ut): sys.exit(f'finns redan: {ut}')
w, h = round(1280 * s), round(720 * s); x, y = 1280 - w, 720 - h
b = b.resize((w, h), Image.LANCZOS)
if s < 1:
    jamn = lambda a: np.stack([np.convolve(np.pad(a[:, k], 60, 'edge'), np.ones(121) / 121, 'valid') for k in range(3)], 1)
    a = np.asarray(b).astype(float); topp, sida = jamn(a[:5].mean(0)), jamn(a[:, :5].mean(1))
    bg = np.zeros((720, 1280, 3)); bg[:, x:] = topp; bg[y:, :x] = sida[:, None]; bg[:y, :x] = (topp[0] + sida[0]) / 2
    bg = Image.fromarray(bg.astype('uint8')).filter(ImageFilter.GaussianBlur(6))
    m = Image.new('L', (1280, 720), 0); m.paste(255, (x + 12, y + 12, 1300, 740)); m = m.filter(ImageFilter.GaussianBlur(5))
    hel = bg.copy(); hel.paste(b, (x, y)); b = Image.composite(hel, bg, m)
    hel = np.asarray(hel); b = np.asarray(b).copy(); b[y+30:, x+30:] = hel[y+30:, x+30:]; b = Image.fromarray(b)
os.makedirs(os.path.dirname(ut), exist_ok=True); b.save(ut); print(ut)
