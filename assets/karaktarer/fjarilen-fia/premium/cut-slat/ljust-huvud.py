"""Fias kropp med lite ljusare huvud (Sanna 2026-12-01, 008: "a bit lighter head"): fia-body.png -> fia-body-ljus.png. Kör: python3 ljust-huvud.py"""
import os, numpy as np
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); a = np.asarray(Image.open(H + '/fia-body.png').convert('RGBA')).astype(float)
y = np.mgrid[:1024, :1024][0]; k = np.clip((660 - y) / 260, 0, 1); k = 0.25 + 0.75 * k * k * (3 - 2 * k)      # mjukt ner över magen
farg = np.clip((225 - a[..., :3].max(2)) / 60, 0, 1)                                              # inte vita kanten
w = (k * farg)[..., None]; rgb = a[..., :3] + w * (np.array([150, 112, 130]) - np.array([112, 79, 90]))
Image.fromarray(np.dstack([rgb, a[..., 3]]).clip(0, 255).astype(np.uint8)).save(H + '/fia-body-ljus.png')
