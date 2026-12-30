#!/usr/bin/env python3
"""Alla klippta lager på mellangrön botten, för granskning: python3 lager/kontakt.py ut.jpg [namn …]"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
H = Path(__file__).resolve().parent; f = [H / f'{n}.png' for n in sys.argv[2:]] or sorted(H.glob('*.png')); n = 5; R = 380; W = Image.new('RGB', (n * R, (R + 20) * -(-len(f) // n)), '#c9a6c4'); d = ImageDraw.Draw(W)
for k, p in enumerate(f): im = Image.open(p).convert('RGBA'); im.thumbnail((R - 20, R - 20)); x, y = k % n * R, k // n * (R + 20); W.paste(im, (x + (R - im.width) // 2, y + (R - im.height) // 2), im); d.text((x + 8, y + R), f'{p.stem} {Image.open(p).size}', fill='black')
W.save(sys.argv[1], quality=92)
