#!/usr/bin/env python3
"""Klipper Stockholms lager (127) ur Flows bottnar: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och stockholm.jpg.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 124. Marken (kajen, parkkullen, hällen, rampen) målas i rita.py."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def lager(fil, tal, namn, hal=10 ** 9, kontur=6): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal); K.KONTUR = 9
@ark
def bakgrund():
    """himlen och vattnet. Läggs spegelvänd bredvid sig själv: de yttersta 5 % jämnas ut i sidled, som i 124"""
    J = np.asarray(Image.open(O / '01-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'stockholm.jpg', quality=93)
    r = nd.gaussian_filter1d(J.mean(1), 2, axis=0); d = np.abs(np.diff(r, axis=0)).sum(1); y = int(d[h // 4:3 * h // 4].argmax()) + h // 4; print('stockholm.jpg', J.shape, 'horisont', y, '=', round(y / h * 923), 'av 923')
@ark
def husrad(): lager('02-husrad.jpeg', 24, ['husrad'], hal=150)
@ark
def trad():
    # den gräddvita stammen är nära bottnen: låg gräns. Bottnen mellan tallens grenar tas bort för sig
    lager('03-trad.jpeg', 10, ['bjork', 'bjork-lutar', 'tall', 'gatlykta'], hal=60)
    for n in ('tall',): rosa(n)
def rosa(n):
    """små flikar av den rosa bottnen mellan grenarna"""
    a = np.asarray(Image.open(H / f'{n}.png')).astype(float); m = (a[..., :3].min(2) > 170) & (a[..., 0] - a[..., 1] > 7) & (a[..., 2] > a[..., 1] - 5); m = nd.gaussian_filter(nd.binary_dilation(nd.binary_opening(m), iterations=8 if n == 'tall' else 3).astype(float), 1)
    a[..., 3] *= 1 - m; Image.fromarray(a.clip(0, 255).astype('uint8')).save(H / f'{n}.png', optimize=True)
@ark
def klippor():
    # namnen från vänster (sakernas mitt). Stenarna ur variant a, gräset ur b (färre, bredare strån). Bären på arket ser ut som lingon och används inte
    lager('04-klippor-b.jpeg', 18, ['_', '_', 'grastuva', '_', '_']); lager('04-klippor.jpeg', 18, ['stenar', 'klipphall', '_', 'klippkulle', '_']); (H / '_.png').unlink()
@ark
def kiosk(): lager('05-kiosk.jpeg', 17, ['kiosk', 'bulle-fat'])
@ark
def globen(): lager('06-globen.jpeg', 17, ['globen', 'ockrahus'])
@ark
def farja():
    """färjan med öppna ändar: de höga stävarna kapas till däcket, så att bussen kan rulla ombord. Räcket slutar vid de yttersta stolparna. sida.png och racke.png (fönstrets färja i stopp 4) är utsnitt ur samma bild"""
    lager('07-farja.jpeg', 24, ['farja'], hal=900); im = Image.open(H / 'farja.png'); a = np.asarray(im).astype(float); h, b = a.shape[:2]; al = a[..., 3] > 128; X = lambda u: round(u * b)
    # däcket: skrovets överkant, under räckets öppningar. Räcket: de rader där öppningarna är
    kol = al[:, X(.24)]; y = h - int(np.argmin(kol[:h - 20][::-1])) - 20; o1 = y - 1 - int(np.argmax(kol[:y - 1][::-1])); rack = o1 - int(np.argmin(kol[:o1][::-1])); rack = min(rack, np.nonzero(al[:, X(.05)])[0].min()) - 3; r = np.array([o1, y]); print('räcket', rack, 'däcket', y, 'av', h)
    k = np.nonzero(al[(r.min() + r.max()) // 2])[0]; k = k[(k > b * .165) & (k < b * .845)]; v, ho = k.min() - 2, k.max() + 3
    m = np.ones((h, b)); m[rack:y, :v] = 0; m[rack:y, ho:] = 0; m = nd.gaussian_filter(m, 1.2)
    # rundade hörn på däckets ändar
    for x0, sg in ((np.nonzero(al[y + 6])[0].min(), 1), (np.nonzero(al[y + 6])[0].max(), -1)):
        for i in range(22): k = round(22 - (22 ** 2 - (22 - i) ** 2) ** .5); m[y + i, (slice(0, x0 + k) if sg > 0 else slice(x0 - k, b))] = 0
    a[..., 3] *= m; im = Image.fromarray(a.clip(0, 255).astype('uint8')); im = im.crop(im.getchannel('A').getbbox()); im.save(H / 'farja.png', optimize=True); print('farja', im.size)
    a = np.asarray(im); al = a[..., 3] > 128; b = a.shape[1]; kol = al[:, round(.235 * b)]; dy = len(kol) - 20 - int(np.argmin(kol[:-20][::-1])); ry = np.nonzero(al[:, round(.235 * b)])[0].min() - 4
    st = np.nonzero(np.diff(al[(ry + dy) // 2, :round(.4 * b)].astype(int)) == 1)[0] + 1; p0, p1, p2 = st[:3]; per = p2 - p1; print('däcket', 1 - dy / len(kol), 'stolpar', st)
    sida = np.concatenate([a[ry:, :p1]] + [a[ry:, p1:p2]] * 14, 1); Image.fromarray(sida).save(H / 'sida.png', optimize=True); r = np.concatenate([a[ry:dy + 4, p1:p2]] * 3 + [a[ry:dy + 4, p1:p1 + 12]], 1); Image.fromarray(r).save(H / 'racke.png', optimize=True); print('sida', sida.shape, 'racke', r.shape)
@ark
def oar(): lager('08-oar.jpeg', 17, ['o-tallar', 'o-stor', 'o-liten'], hal=60); [rosa(n) for n in ('o-tallar', 'o-stor')]
@ark
def stadshuset():
    lager('09-stadshuset.jpeg', 24, ['stadshuset'], hal=60, kontur=5); im = Image.open(H / 'stadshuset.png'); im = im.crop((0, 0, im.width, im.height - 16)); a = np.asarray(im)[..., 3]          # marklinjen bort
    im.crop(im.getchannel('A').getbbox()).save(H / 'stadshuset.png', optimize=True)
@ark
def fika():
    lager('10-fika.jpeg', 17, ['bulle', 'smultron', 'hydda'], hal=300, kontur=4)
    # parkens smultron: fikans stjälk, växande bakom de tre stenarna
    st, sm = Image.open(H / 'stenar.png'), Image.open(H / 'smultron.png'); ut = Image.new('RGBA', (900, 620))
    for x, hojd, vand in ((300, 560, False),):
        q = sm.resize((round(sm.width * hojd / sm.height), hojd), Image.LANCZOS); q = q.transpose(Image.FLIP_LEFT_RIGHT) if vand else q; ut.alpha_composite(q, (x - 90, 575 - hojd))
    ut.alpha_composite(st.resize((560, round(st.height * 560 / st.width)), Image.LANCZOS), (170, 618 - round(st.height * 560 / st.width)))
    ut = ut.crop(ut.getchannel('A').getbbox()); ut.save(H / 'smultronsten.png', optimize=True); print('smultronsten', ut.size)
@ark
def gren():
    # lövklungan ur variant 1 (rund runt om), grenen ur variant 2 (rak). Bäverns pinne är samma gren
    lager('11-gren-b.jpeg', 17, ['gren', 'lov'], hal=60, kontur=5); lager('11-gren.jpeg', 10, ['gren', 'lov-b'], hal=60, kontur=3); (H / 'lov-b.png').unlink(); Image.open(H / 'gren.png').save(H / 'gnaggren.png', optimize=True)
@ark
def taget(): lager('15-taget-stort.jpeg', 17, ['tag'], kontur=4)          # tunnelbanetåget i fikapausen och återblicken: större och mer detaljerat (Sanna 28/12), originalet 12-taget.jpeg är det gamla
TB = dict(botten=611, klipp=(80, 1120), tag=(1.05, 600.))          # tunnelbanan, i arkets px: perrongens bakkant, mitten av valvets ben (tåget klipps där) och tågets skala och mitt
@ark
def tunnelbana():
    """tunnelbanestationen i fikapausen och återblicken (Sanna 2/1: "make it look more like tunnelbana"): stationen utan tåg, tåget med två vagnar för sig, och det som står framför tåget (valvets ben och perrongen). tunnelbana.png är allt ihop, det som kritan ritar"""
    lager('16-tunnelbana-station.jpeg', 17, ['tb-station'], kontur=3); lager('17-tunnelbana-tag.jpeg', 17, ['tb-tag'], kontur=3, hal=60)
    J = np.asarray(Image.open(O / '16-tunnelbana-station.jpeg').convert('RGB')).astype(int); st = Image.open(H / 'tb-station.png'); tag = Image.open(H / 'tb-tag.png')
    d = np.linalg.norm(J - np.median(J[:8].reshape(-1, 3), 0), axis=2) > 40; ys, xs = np.nonzero(nd.binary_opening(d, iterations=3)); x0, y0 = (xs.min() + xs.max() - st.width) / 2, (ys.min() + ys.max() - st.height) / 2
    # tåget utan underrede: det som är under dörrarna göms av perrongen
    k, mx = TB['tag']; tag = tag.resize((round(tag.width * k), round(tag.height * k)), Image.LANCZOS); golv = round(tag.height * .803); tag = tag.crop((0, 0, tag.width, golv + 14)); tag.save(H / 'tb-tag.png', optimize=True)
    # valvets insida vid tåget, mätt i förlagan där tåget fyller valvet
    y = np.array([380, 430, 445, 460, 475, 490, 505, 520, 535, 550, 595, 612]); v = np.array([166, 143, 137, 132, 128, 124, 120, 117, 115, 113, 109, 109]); h = np.array([1034, 1056, 1062, 1067, 1071, 1075, 1079, 1082, 1084, 1087, 1090, 1090])
    a = np.asarray(st).astype(float); Y, X = np.mgrid[:a.shape[0], :a.shape[1]]; Y = Y + y0; X = X + x0; V, HO = np.interp(Y, y, v), np.interp(Y, y, h)
    m = np.clip(V - X + .5, 0, 1) + np.clip(X - HO + .5, 0, 1) + np.clip(Y - TB['botten'] + .5, 0, 1); fram = a.copy(); fram[..., 3] *= np.clip(m, 0, 1); skar = round(380 - y0); Image.fromarray(fram[skar:].clip(0, 255).astype('uint8')).save(H / 'tb-fram.png', optimize=True)
    hel = st.copy(); lag = Image.new('RGBA', st.size); tx, ty = round(mx - tag.width / 2 - x0), round(TB['botten'] - golv - y0); lag.paste(tag, (tx, ty)); q = np.asarray(lag).copy(); q[:, :round(TB['klipp'][0] - x0), 3] = 0; q[:, round(TB['klipp'][1] - x0):, 3] = 0
    hel.alpha_composite(Image.fromarray(q)); hel.alpha_composite(Image.open(H / 'tb-fram.png'), (0, skar)); hel.save(H / 'tunnelbana.png', optimize=True)
    import json; M = json.loads((H / 'matt.json').read_text()); w, ho = st.size; M['TB_TAG_RUTA'] = [round(v, 5) for v in (tx / w, ty / ho, tag.width / w, tag.height / ho)]; M['TB_FRAM_Y'] = round(skar / ho, 5); M['TB_KLIPP'] = [round((v - x0) / w, 5) for v in TB['klipp']]
    (H / 'matt.json').write_text(json.dumps(M)); print('tunnelbana', st.size, 'tåget', tag.size, {n: M[n] for n in M if n[:2] == 'TB'})
@ark
def gamlastan(): lager('13-gamlastan.jpeg', 13, ['gamlastan'], kontur=5); rosa('gamlastan')          # andra husraden, med kyrktornet: staden är sammanhängande på två djup (Sanna 28/12). Låg gräns: kyrkan är gräddvit
@ark
def dalahast(): lager('14-dalahast.jpeg', 17, ['dalahast'], hal=300, kontur=4)          # fikapausens dalahäst i stället för smultronen (Sanna 28/12)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
