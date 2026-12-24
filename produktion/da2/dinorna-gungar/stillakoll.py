"""Vem rör varken huvudet eller kroppen på 3 s medan hen syns? uv run --with numpy python stillakoll.py X-glid.json X-huvud.json   (svansen och ansiktet mäts inte, titta där det står något)"""
import json, sys, numpy as np
U = json.load(open(sys.argv[1]))['ut']; Q = json.load(open(sys.argv[2]))['ut'][::2]; t = np.array([u['t'] for u in U]); n = int(3 / np.median(np.diff(t)))
for namn, h, syns, o in (('ROSA', 'rh', None, 1), ('GUL', 'lh', 'lv', 4)):
    P = np.array([u[h][0] for u in U]); vis = (abs(P[:, 3]) < 1) & (abs(P[:, 4]) < 1) & (np.array([u[syns] for u in U]) if syns else True); s = P[:, 3:5] * [960, 540]; q = np.array([u[o] for u in Q]); print(namn); i = 0
    while i + n < len(t):
        px = np.ptp(s[i:i + n], axis=0).max(); gr = 2 * np.degrees(np.arccos(np.clip(abs(q[i:i + n] @ q[i + n // 2]), 0, 1))).max()
        if vis[i:i + n].all() and px < 4 and gr < 2: print(f'  still {t[i]:.1f}–{t[i+n]:.1f} s ({px:.1f} px, {gr:.1f}°)'); i += n
        else: i += 5
