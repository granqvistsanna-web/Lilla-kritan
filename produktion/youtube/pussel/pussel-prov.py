"""Pusselprov 3: tjocka 3D-bitar i en pusselbricka. Snitten är lagda för hand per bild så att varje bit har en ledtråd,
bitarna kommer i bestämd ordning, Malin säger ledtråden när biten visas i närbild, frågar "Vad blir det?" efter bit 3,
och sist blir bilden levande (äpplet studsar, bilen kör en runda, kaninen skuttar).

Malins repliker hämtas ur assets/ljud/roster/pussel/<id>.m4a. Saknas en fil blir det tyst där (längden uppskattas)
och repliken står som text nederst i bild, så att provet går att titta på innan rösterna är inspelade.
Kör: python3 produktion/youtube/pussel/pussel-prov.py [filmnamn | pusselnamn ...] [--hd] | --remsa namn ... | --rost   (rost.txt i samma mapp är listan till ElevenLabs)"""
import os, sys, math, random, subprocess
from PIL import Image, ImageFilter, ImageDraw, ImageFont, ImageOps
import numpy as np

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'))
UT = os.path.dirname(os.path.abspath(__file__))
S = 1.5 if '--hd' in sys.argv else 1      # --hd: 1920×1080, samma mått × 1,5 (mixar, 2026-11-30). Alla pixelmått nedan är i 1280×720 och skalas med px()
def px(v): return round(v * S)
W, H, FPS = px(1280), px(720), 30
SS = 2                                  # översampling för rena kanter
PAPPER = (251, 247, 238)
BRADA_W, BRADA_H = px(600), px(450)             # bildytan
MITT = (W // 2, H // 2 - px(6))
DJUP = px(14)                               # bitens tjocklek i px
E = 'assets/ljud/effekter/'
ROST = 'assets/ljud/roster/pussel/'

# Malins repliker (ElevenLabs v3, känslotagg först). Samma text i flera filer = olika tagningar, varje fil används en gång.
REPLIKER = {
    'ska-vi-lagga':     '[excited] Ska vi lägga ett pussel?',
    **{f'nytt-pussel-{n}': '[warm] Ett nytt pussel!' for n in range(1, 11)},
    **{f'dar-{n}': '[pleased] Där!' for n in range(1, 12)},
    **{f'den-passar-{n}': '[pleased] Den passar!' for n in range(1, 12)},
    **{f'vad-blir-det-{n}': '[curious] Hmm … vad blir det?' for n in range(1, 12)},
    'applet-rott':      '[curious] Något rött.',
    'applet-runt':      '[curious] Något runt.',
    'applet-blanker':   '[curious] Det blänker!',
    'applet-rott-runt': '[curious] Rött och runt …',
    'applet-blad':      '[excited] Ett blad!',
    'ett-apple':        '[excited] Ett äpple!',
    'bilen-rott':       '[curious] Något rött.',
    'bilen-gult':       '[curious] Något gult.',
    'bilen-fonster':    '[excited] Ett fönster!',
    'bilen-hjul':       '[excited] Ett hjul!',
    'bilen-hjul-till':  '[excited] Ett hjul till!',
    'en-bil':           '[excited] En bil!',
    'en-kanin':         '[excited] En kanin!',
    'sa-fint-hej-da':   '[warm] Så fint! Hej då!',
}
# Sanna 2026-11-18: julfilmen öppnar varje pussel på sitt eget sätt, med ett "Ja!" i stället för samma "Ett nytt pussel!"
JUL_OPPNA = ['[excited] Ska vi lägga ett pussel? … Ja!', '[excited] Ett pussel till? … Ja!', '[warm] Här kommer ett nytt pussel!',
             '[excited] Ska vi ta ett till? … Ja!', '[curious] Oj, ett nytt pussel!', '[excited] Ett till? … Ja, ett till!',
             '[warm] Titta, ett nytt pussel!', '[excited] Ska vi lägga ett till? … Ja!', '[warm] Nu kommer nästa pussel!',
             '[excited] Ett sista pussel? … Ja!']
REPLIKER.update({f'jul-oppna-{n + 1}': txt for n, txt in enumerate(JUL_OPPNA)})
OPPNA = {'pussel-jul': [f'jul-oppna-{n + 1}' for n in range(len(JUL_OPPNA))],
         'pussel-lucka-13': ['jul-oppna-1', 'jul-oppna-2', 'jul-oppna-10'],
         'pussel-lucka-10': ['jul-oppna-1', 'jul-oppna-4', 'jul-oppna-10']}   # lucka 10: QA 27/11 egen mittreplik, så att den inte låter exakt som lucka 5   # lucka 5: samma som julfilmen   # film -> öppningsreplik per pussel
OPPNA_LISTA = None                      # sätts i main

# Bitarna: 0 överst till vänster, 1 överst till höger, 2 nederst till vänster, 3 nederst i mitten, 4 nederst till höger.
# snitt (andelar av bildytan): y = vågräta skarven, topp = lodräta skarven överst, botten = de två nederst.
# ordning: (bit, ledtrådens replik). Det som avgör kommer sist. levande: vad saken gör när den är klar.
PUSSEL = [
    dict(namn='applet', bild='assets/rekvisita/applet-rott/cut/applet-rott-v3-tunn.png', bg=(190, 222, 240), hojd=1.12, yfast=0.0,
         snitt=dict(y=0.58, topp=0.38, botten=(0.33, 0.67), agare=dict(topp=1)),
         # 3: botten (rött)  2: vänstra rundningen  0: glansen  4: högra rundningen  1: skaftet och bladet
         ordning=[(3, 'applet-rott'), (2, 'applet-runt'), (0, 'applet-blanker'), (4, 'applet-rott-runt'), (1, 'applet-blad')],
         svar='ett-apple', levande='studsa'),
    dict(namn='bilen', bild='assets/rekvisita/bil-rod/cut/bil-rod.png', bg=(246, 226, 150), hojd=1.0,
         snitt=dict(y=0.70, topp=0.49, botten=(0.40, 0.62), agare=dict(b1=2, b2=4, h0=2)),
         # 3: rött mellan hjulen  1: främre fönstret och lyktan  0: bakre fönstret  2: bakhjulet  4: framhjulet (frågan före hjulen)
         ordning=[(3, 'bilen-rott'), (1, 'bilen-gult'), (0, 'bilen-fonster'), (2, 'bilen-hjul'), (4, 'bilen-hjul-till')],
         svar='en-bil', levande='kora'),
    dict(namn='kaninen', bild='assets/karaktarer/kaninen-kanel/v2/cut/kanel.png', bg=(196, 230, 186), hojd=1.0,
         snitt=dict(y=0.33, topp=0.50, botten=(0.36, 0.64)),
         # 1: högra (vikta) örat  2: vänster arm  4: höger arm och fot  0: vänstra örat  3: ansiktet och magen
         ordning=[(1, 'kaninen-langt'), (2, 'kaninen-rosa'), (4, 'kaninen-fot'), (0, 'kaninen-ora'), (3, 'kaninen-ogon')],
         svar='en-kanin', levande='skutta'),
]
# filmer: filmnamn -> pusslen i ordning (högst 11)
FILMER = {'pussel-prov-3': ['applet', 'bilen', 'kaninen']}
import sys as _sys; _sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from liv_extra import Extra; import pusseldata; pusseldata.anslut(PUSSEL, REPLIKER, FILMER)   # Vanliga och Jul
# --en (2026-12-04): Shannys engelska repliker ur en/rost.txt (samma id, delade repliker utan tagningsnummer) och
# roster/pussel-en/; filmen blir <namn>-en.mp4. Bara pusslen som finns i en/rost.txt har engelska.
# --pl (2026-12-13): likadant på polska (Julia) ur pl/rost.txt och roster/pussel-pl/, filmen blir <namn>-pl.mp4.
SPR = next((x[2:] for x in ('--en', '--pl', '--de') if x in sys.argv), '')
EN_IDS = set()
if SPR:
    ROST = f'assets/ljud/roster/pussel-{SPR}/'
    en_text = dict(l.split(None, 1) for l in open(os.path.join(UT, f'{SPR}/rost.txt')) if l.strip() and not l.startswith('#'))
    for rid in REPLIKER:
        bas = rid if rid in en_text else rid.rsplit('-', 1)[0]
        if bas in en_text: REPLIKER[rid] = en_text[bas].strip(); EN_IDS.add(rid)
# --de (2026-12-16): likadant på tyska (Mama) ur de/rost.txt och roster/pussel-de/. Tre korta filmer till mixen Auf dem Bauernhof,
# med mix 9:s inställningar, egen öppningsreplik per pussel och egna frågor per film (inget sägs likadant två gånger i mixen).
BAUERNHOF = ('pussel-bauernhof-1', 'pussel-bauernhof-2', 'pussel-bauernhof-3')
OPPNA.update(zip(BAUERNHOF, (['ska-vi-lagga', 'nytt-pussel-1'], ['nytt-pussel-2', 'nytt-pussel-3'], ['nytt-pussel-4', 'nytt-pussel-5'])))
FRAGOR_TAGNA = {f: {f'vad-blir-det-{n}' for n in range(1, 2 * i + 1)} for i, f in enumerate(BAUERNHOF)}   # frågorna som de tidigare filmerna har använt
# polska vintermixen (2026-12-16): ett pussel per skarv, egen öppning och fråga per film
OPPNA.update({'pussel-zima-1': ['ska-vi-lagga'], 'pussel-zima-2': ['nytt-pussel-1']})
FRAGOR_TAGNA.update({'pussel-zima-2': {'vad-blir-det-1'}})
# resa-mixen (2026-12-23): ett pussel per film, egen öppning och fråga så att inget sägs likadant två gånger i mixen
RESA = [f'pussel-resa-{n}' for n in range(1, 7)]
OPPNA.update(zip(RESA, [[x] for x in ('ska-vi-lagga', 'jul-oppna-2', 'nytt-pussel-1', 'jul-oppna-4', 'jul-oppna-5', 'jul-oppna-8')]))
FRAGOR_TAGNA.update({f: {f'vad-blir-det-{n}' for n in range(1, i + 1)} for i, f in enumerate(RESA)})
# fordon-mixen (2026-12-25): sex fordonspussel på samma sätt (RESA nedan gäller därför båda mixarna)
FORDON = [f'pussel-fordon-{n}' for n in range(1, 7)]
OPPNA.update({f: OPPNA[r] for f, r in zip(FORDON, RESA)}); FRAGOR_TAGNA.update({f: FRAGOR_TAGNA[r] for f, r in zip(FORDON, RESA)})
STADER = [f'pussel-stader-{n}' for n in range(1, 6)]     # städmixen (2026-12-29), likadant
OPPNA.update({f: OPPNA[r] for f, r in zip(STADER, RESA)}); FRAGOR_TAGNA.update({f: FRAGOR_TAGNA[r] for f, r in zip(STADER, RESA)})
STADER2 = [f'pussel-stader2-{n}' for n in range(1, 6)]   # Städer 2 (2026-12-30), likadant
OPPNA.update({f: OPPNA[r] for f, r in zip(STADER2, RESA)}); FRAGOR_TAGNA.update({f: FRAGOR_TAGNA[r] for f, r in zip(STADER2, RESA)})
LANDER = [f'pussel-lander-{n}' for n in range(1, 4)]     # Städer och länder (2027-01-01), likadant
OPPNA.update({f: OPPNA[r] for f, r in zip(LANDER, RESA)}); FRAGOR_TAGNA.update({f: FRAGOR_TAGNA[r] for f, r in zip(LANDER, RESA)})
RESA += FORDON + STADER + STADER2 + LANDER
SVARARE = ('pussel-svarare-prov', 'pussel-svarare-prov-12')       # prov 2026-12-25: ladan i 16 bitar med fina snitt och det raskare tempot (snabb), mix 9:s inställningar
# tider (s)
IN, VISA, LAGG, MELLAN = 0.8, 1.3, 0.8, 0.8      # lugnare: biten visas längre, längre paus mellan bitarna
FRAGA = 4.0                             # tyst gissningspaus efter frågan
TAKTER = {'dar': [0, 2, 4]}             # efter vilka bitar Malin säger "Där!"/"Den passar!"
UTAN_DEN_PASSAR = {'pussel-vanliga', 'pussel-mix-5', 'pussel-mix-5b'}    # Sanna 2026-11-18: bara "Där!" efter bit 1, inget "Den passar!" efter bit 3
TYST_FORSTA = {'pussel-jul', 'pussel-lucka-13', 'pussel-lucka-10'}            # Sanna 2026-11-18: filmens allra första bit får ingen kommentar
TEMPO = {'pussel-jul': 0.88, 'pussel-lucka-13': 0.88, 'pussel-lucka-10': 0.88, 'pussel-mix-6': 0.75, 'pussel-mix-6b': 0.75, 'pussel-abc-mix': 0.75, 'pussel-abc-e-h': 0.75, 'pussel-abc-i-l': 0.75, 'pussel-mix-9': 0.75, 'pussel-mix-9b': 0.75, **{f: 0.75 for f in BAUERNHOF}, **{f: 0.75 for f in RESA}, 'pussel-zima-1': 0.75, 'pussel-zima-2': 0.75, **{f: 0.75 for f in SVARARE}}           # Sanna 2026-11-18: julfilmen lite raskare (bitarnas rörelser och pauserna, inte gissningspausen)
K = 1.0                                 # sätts i main
TYSTA_BITAR = {'pussel-jul', 'pussel-lucka-13', 'pussel-lucka-10'}            # Sanna 2026-11-18: bit 1–2 tysta (svåra att se), bit 3–4 kommenteras när de ligger, bit 5 i närbild; inget "Där!"/"Den passar!"
LIGG_KOMMENTAR = False                  # sätts i main
LIGG_ALLA = {'pussel-vanliga'}          # Sanna 2026-11-18: bit 1–4 sägs när biten har landat (i stället för i närbild), bit 5 i närbild
FORSTA_TYST = False                     # sätts i main
BIT_PA_JA = {'pussel-lucka-13', 'pussel-lucka-10'}         # QA 26/11 (J05): första biten kommer in på "Ja!" i stället för efter repliken (ingen tom bricka)
JA = {'jul-oppna-1': 1.83, 'jul-oppna-2': 1.22, 'jul-oppna-4': 1.21, 'jul-oppna-10': 1.27}   # s in i röstfilen där "Ja!" börjar (silencedetect −35 dB)
ANDAS_FILMER = {'pussel-lucka-10', 'pussel-lucka-13'}      # QA 27/11 (J10), lucka 13 QA 9/12 (julmixen): hela bilden andas svagt (1,000–1,010 på 4 s), så att den aldrig står helt still i gissningspauserna
UTAN_DAR = {'pussel-mix-6', 'pussel-mix-6b', 'pussel-abc-mix', 'pussel-abc-e-h', 'pussel-abc-i-l', 'pussel-mix-9', 'pussel-mix-9b', *BAUERNHOF, 'pussel-zima-1', 'pussel-zima-2', *RESA, *SVARARE}            # Sanna 2026-12-02 (mix 7): för många ord, inget "Där!"/"Den passar!" i de nya pusslen; TEMPO 0,75 = lite raskare
UTAN_BOKSTAV = {'pussel-mix-9', 'pussel-mix-9b', *BAUERNHOF, 'pussel-zima-1', 'pussel-zima-2', *RESA, *SVARARE}             # mix 9 (bondgården): fåret och hönan utan ABC-mixens bokstavsmärke
UTAN_HEJDA = {'pussel-abc-mix', 'pussel-abc-e-h', 'pussel-abc-i-l', 'pussel-mix-9', 'pussel-mix-9b', *BAUERNHOF, 'pussel-zima-1', 'pussel-zima-2', *RESA, *SVARARE}                # ABC-mixen fortsätter med alfabetssången: inget hej då sist (2026-12-08)
VAGGA_FILMER = {'pussel-mix-6', 'pussel-mix-6b', 'pussel-abc-mix', 'pussel-abc-e-h', 'pussel-abc-i-l', 'pussel-mix-9', 'pussel-mix-9b', *BAUERNHOF, 'pussel-zima-1', 'pussel-zima-2', *RESA, *SVARARE}      # Sanna 1/12: brickan vaggar svagt (±0,5°, 3 s) i gissapausen, så att bilden aldrig står still
NAMN = ''                               # sätts i main


def ease_ut_bak(x, c=1.7):
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2


def gnistor(ram, cx, cy, rx, ry, age, n=14, seed=0, liten=False):
    """Krit-gnistor som sprätter ut från (cx, cy) och tonas bort på 0,7 s."""
    if not 0 <= age < 0.7: return
    rng = random.Random(seed); d = ImageDraw.Draw(ram)
    e = ease(age / 0.7); a = int(255 * (1 - age / 0.7) ** 1.3)
    for i in range(n):
        v = 2 * math.pi * (i + rng.random() * 0.6) / n
        ut = S * (50 if liten else 110) * e * (0.7 + 0.6 * rng.random())   # börjar på brickans kant och sprätter utåt
        x, y = cx + (rx + ut) * math.cos(v), cy + (ry + ut) * math.sin(v)
        st = S * ((3 if liten else 5) + 3 * rng.random())
        col = rng.choice([(245, 197, 66), (240, 150, 80), (242, 160, 181), (140, 196, 232)])
        if i % 3 == 0:                                 # liten fyruddig stjärna
            d.polygon([(x, y - st * 1.8), (x + st * 0.5, y - st * 0.5), (x + st * 1.8, y), (x + st * 0.5, y + st * 0.5),
                       (x, y + st * 1.8), (x - st * 0.5, y + st * 0.5), (x - st * 1.8, y), (x - st * 0.5, y - st * 0.5)], fill=col + (a,))
        else:
            d.ellipse((x - st, y - st, x + st, y + st), fill=col + (a,))


def ease(x):
    x = min(max(x, 0), 1); return 1 - (1 - x) ** 3

def easeio(x):
    x = min(max(x, 0), 1); return x * x * (3 - 2 * x)

def easein(x):
    x = min(max(x, 0), 1); return x * x * x


_langd = {}
def langd(fil):
    if fil not in _langd:
        r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', fil],
                           capture_output=True, text=True)
        _langd[fil] = float(r.stdout.strip() or 0)
    return _langd[fil]


def replik(rid):
    """(fil eller None, längd i s, text utan tagg)"""
    fil = os.path.join(REPO, ROST, rid + '.m4a')
    text = REPLIKER[rid].split('] ', 1)[1]
    if os.path.exists(fil):
        return fil, langd(fil), text
    return None, 0.5 + 0.06 * len(text), text


def rutnat(w, h, snitt):
    """Svåra pussel (Sanna 2026-12-13, mix 9): rutnät med fler bitar, 0 överst till vänster, radvis. snitt: x och y = de inre snitten.
    agare: {(a, b): a eller b} = vem knoppen mellan bit a och b hör till, annars varannan.
    fin (ett frö, 2026-12-25, svårare pussel med 12–16 bitar): vågiga skarvar, och varje knopp får egen plats, storlek (efter bitens
    minsta sida) och ägare. Knopparna flyttas runt som en vindsnurra (åt vartannat håll i varannan bit), så två knoppar aldrig möts
    i samma hörn. Utan fin blir snitten exakt som förr."""
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    fin = snitt.get('fin'); rng = np.random.default_rng(fin)
    if fin:
        f1, f2 = rng.uniform(0, 6.28, 2)
        xx, yy = xx + h * 0.012 * np.sin(yy / h * 8 + f1), yy + h * 0.012 * np.sin(xx / h * 8 + f2)
    X, Y = [0, *[v * w for v in snitt['x']], w], [0, *[v * h for v in snitt['y']], h]
    nx, ny = len(X) - 1, len(Y) - 1
    lab = sum((xx >= v).astype(int) for v in X[1:-1]) + nx * sum((yy >= v).astype(int) for v in Y[1:-1])
    for j in range(ny):
        for i in range(nx):
            a = j * nx + i; cw, ch = X[i + 1] - X[i], Y[j + 1] - Y[j]; jamn = (i + j) % 2 == 0
            for b, cx, cy, dx, dy in ([(a + 1, X[i + 1], Y[j] + (Y[j + 1] - Y[j]) * (0.42 if i % 2 else 0.58), 1, 0)] if i < nx - 1 else []) + \
                                     ([(a + nx, (X[i] + X[i + 1]) / 2, Y[j + 1], 0, 1)] if j < ny - 1 else []):
                if (a, b) in snitt.get('utan', ()): continue      # rak skarv: ihopslagna rutor, eller där knoppen skulle bita i ledtråden
                r, vem = h * 0.058, jamn
                if fin:
                    d, stor, vem = rng.uniform(0.05, 0.12), rng.uniform(0.88, 1.08), rng.random() < 0.5
                    if dx: cy, r = Y[j] + ch * (0.5 - d if jamn else 0.5 + d), 0.17 * stor * min(cw, ch, X[i + 2] - X[i + 1])
                    else:  cx, r = X[i] + cw * (0.5 + d if jamn else 0.5 - d), 0.17 * stor * min(cw, ch, Y[j + 2] - Y[j + 1])
                ag = snitt.get('agare', {}).get((a, b), a if vem else b)
                if ag == b: dx, dy = -dx, -dy
                hx, hy = cx + dx * r * 1.15, cy + dy * r * 1.15
                u, v = ((xx - cx) * dx, yy - cy) if dx else ((yy - cy) * dy, xx - cx)
                lab[((xx - hx) ** 2 + (yy - hy) ** 2 < r * r) | ((np.abs(v) < r * 0.55) & (u > -2) & (u < r * 1.15))] = ag
    for fran, till in snitt.get('ihop', {}).items(): lab[lab == fran] = till     # bitar utan motiv slås ihop med grannen
    return lab


def etiketter(w, h, snitt):
    """5 bitar efter snitten. Klassiska knoppar (hals + runt huvud) på varje inre kant."""
    if 'x' in snitt: return rutnat(w, h, snitt)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    sy, st = snitt['y'] * h, snitt['topp'] * w
    b1, b2 = snitt['botten'][0] * w, snitt['botten'][1] * w
    lab = np.where(yy < sy, (xx >= st).astype(int), np.where(xx < b1, 2, np.where(xx < b2, 3, 4)))
    r = h * 0.075
    def knopp(cx, cy, dx, dy, agare):
        hx, hy = cx + dx * r * 1.15, cy + dy * r * 1.15
        huvud = (xx - hx) ** 2 + (yy - hy) ** 2 < r * r
        if dx:
            hals = (np.abs(yy - cy) < r * 0.55) & ((xx - cx) * dx > -2) & ((xx - cx) * dx < r * 1.15)
        else:
            hals = (np.abs(xx - cx) < r * 0.55) & ((yy - cy) * dy > -2) & ((yy - cy) * dy < r * 1.15)
        lab[huvud | hals] = agare
    # vem knoppen hör till (sticker ut ur): snitt['agare'] kan byta, så att biten med ledtråden behåller hela saken
    ag = dict(topp=0, b1=3, b2=3, h0=None, h1=3, h2=4); ag.update(snitt.get('agare', {}))
    c0 = b1 / 2
    if ag['h0'] is None: ag['h0'] = 0 if c0 < st else 1
    knopp(st, sy / 2, +1 if ag['topp'] == 0 else -1, 0, ag['topp'])
    knopp(b1, sy + (h - sy) * 0.38, -1 if ag['b1'] == 3 else +1, 0, ag['b1'])   # olika höjd: mittbiten snörs aldrig av
    knopp(b2, sy + (h - sy) * 0.68, +1 if ag['b2'] == 3 else -1, 0, ag['b2'])
    knopp(c0, sy, 0, +1 if ag['h0'] in (0, 1) else -1, ag['h0'])
    knopp((b1 + b2) / 2, sy, 0, +1 if ag['h1'] in (0, 1) else -1, ag['h1'])
    knopp((b2 + w) / 2, sy, 0, +1 if ag['h2'] in (0, 1) else -1, ag['h2'])
    return lab


def bildyta(p):
    w, h = BRADA_W * SS, BRADA_H * SS
    yta = Image.new('RGBA', (w, h), p['bg'] + (255,))
    rng = np.random.default_rng(1)
    korn = (rng.normal(0, 6, (h // px(4), w // px(4)))).astype(np.int16)
    korn = np.array(Image.fromarray(np.clip(korn + 128, 0, 255).astype(np.uint8)).resize((w, h), Image.BILINEAR)).astype(np.int16) - 128
    a = np.array(yta).astype(np.int16); a[:, :, :3] += korn[:, :, None]; yta = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    tom = yta.copy()
    im = Image.open(os.path.join(REPO, p['bild'])).convert('RGBA'); im = im.crop(im.getbbox())
    s = min(h * p['hojd'] / im.height, w * p.get('bredd', 0.92) / im.width)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    pos = (round((w - im.width) * p.get('xfast', 0.5)), round((h - im.height) * p.get('yfast', 1.0)))
    yta.alpha_composite(im, pos)
    return yta, tom, im, pos


def mjuk(mask_bool):
    m = Image.fromarray((mask_bool * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7 * SS * S))
    return m.resize((m.width // SS, m.height // SS), Image.LANCZOS)


def bygg(p):
    yta, tom, sak, pos = bildyta(p)
    w, h = yta.size
    lab = etiketter(w, h, p['snitt'])
    yta_s = yta.resize((w // SS, h // SS), Image.LANCZOS)
    bitar = []
    for i in range(lab.max() + 1):
        if not (lab == i).any(): bitar.append(None); continue      # ihopslagen bit
        alfa = mjuk(lab == i)
        topp = yta_s.copy(); topp.putalpha(alfa)
        ys, xs = np.where(np.array(alfa) > 0)
        bb = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
        bitar.append(dict(alfa=alfa.crop(bb), topp=topp.crop(bb), pos=(bb[0], bb[1])))
    for b in filter(None, bitar):
        b['sprite_lyft'] = sprite(b, DJUP)
        b['sprite_ligg'] = sprite(b, px(4))
    sak_s = sak.resize((sak.width // SS, sak.height // SS), Image.LANCZOS)
    sak_mitt = ((pos[0] + sak.width / 2) / SS, (pos[1] + sak.height / 2) / SS)
    return yta_s, tom.resize((w // SS, h // SS), Image.LANCZOS), sak_s, sak_mitt, bitar


def sprite(b, djup):
    """Tjock bit: sidan (mörkare kopia staplad nedåt), toppen med fasad kant (ljus uppe till vänster, skugga nere till höger)."""
    pad = djup + px(4)
    tw, th = b['topp'].size
    ut = Image.new('RGBA', (tw + 2 * pad, th + 2 * pad))
    a = np.array(b['alfa']).astype(np.float32) / 255
    tc = np.array(b['topp']).astype(np.float32)
    sida = tc.copy(); sida[:, :, :3] *= 0.62
    sida_im = Image.fromarray(sida.clip(0, 255).astype(np.uint8))
    for d in range(djup, 0, -1):
        ut.alpha_composite(sida_im, (pad, pad + d))
    # mörk kontur längs sidans nederkant
    # fasning på toppen
    ab = Image.fromarray((a * 255).astype(np.uint8))
    blur = np.array(ab.filter(ImageFilter.GaussianBlur(3 * S))).astype(np.float32) / 255
    inre = np.clip((a - blur) * 2.2, 0, 1)                   # band längs kanten
    gy, gx = np.gradient(np.array(ab.filter(ImageFilter.GaussianBlur(2 * S))).astype(np.float32))
    ljus = np.clip((-gx - gy) * S / 40, -1, 1)                   # uppe/vänster = ljust, nere/höger = mörkt
    top = tc.copy()
    top[:, :, :3] += (inre * ljus * 70)[:, :, None]
    top[:, :, :3] += (np.clip(1 - blur, 0, 1) * a * 10)[:, :, None]   # lite glans i kanten
    kant = np.clip(a - np.array(ab.filter(ImageFilter.MinFilter(3))).astype(np.float32) / 255, 0, 1)
    top[:, :, :3] *= (1 - 0.35 * kant)[:, :, None]           # tunn mörk skarv runt biten
    ut.alpha_composite(Image.fromarray(top.clip(0, 255).astype(np.uint8)), (pad, pad))
    return ut, pad


SKUGGMARG = px(40)     # luft runt skuggorna (3 × största oskärpan), annars huggs de av med rak kant vid bildens kant
_sk = {}
def skugga(sprite_im, lyft):
    lyft = round(lyft, 2)
    k = (id(sprite_im), lyft)
    if k not in _sk: _sk[k] = _skugga(sprite_im, lyft)
    return _sk[k]

def _skugga(sprite_im, lyft):
    a = sprite_im.getchannel('A').point(lambda v: int(v * (0.32 - 0.12 * lyft)))
    a = ImageOps.expand(a, SKUGGMARG).filter(ImageFilter.GaussianBlur(S * (4 + 10 * lyft)))
    s = Image.new('RGBA', a.size, (70, 50, 35, 0)); s.putalpha(a)
    return s


def bricka():
    """Pusselbrickan: en tjock kartongplatta med försänkt ruta."""
    m, k = px(26), px(20) + SKUGGMARG
    bw, bh = BRADA_W + 2 * m, BRADA_H + 2 * m
    ut = Image.new('RGBA', (bw + px(40) + 2 * SKUGGMARG, bh + px(50) + 2 * SKUGGMARG))
    d = ImageDraw.Draw(ut)
    sk = Image.new('L', ut.size, 0); ImageDraw.Draw(sk).rounded_rectangle((k, k + px(14), k + bw, k + px(14) + bh), px(30), fill=90)
    sk = sk.filter(ImageFilter.GaussianBlur(14 * S))
    s = Image.new('RGBA', ut.size, (70, 50, 35, 0)); s.putalpha(sk); ut.alpha_composite(s)
    d.rounded_rectangle((k, k + px(10), k + bw, k + px(10) + bh), px(30), fill=(214, 168, 112))        # kanten (sidan)
    d.rounded_rectangle((k, k, k + bw, k + bh), px(30), fill=(236, 198, 146))        # ovansidan
    d.rounded_rectangle((k + m, k + m, k + m + BRADA_W, k + m + BRADA_H), px(10), fill=(196, 150, 98))  # hålet
    # inre skugga i hålet (uppe och vänster)
    hs = Image.new('L', ut.size, 0)
    ImageDraw.Draw(hs).rounded_rectangle((k + m, k + m, k + m + BRADA_W, k + m + BRADA_H), px(10), fill=255)
    inner = Image.new('L', ut.size, 0)
    ImageDraw.Draw(inner).rounded_rectangle((k + m + px(7), k + m + px(9), k + m + BRADA_W + px(20), k + m + BRADA_H + px(20)), px(10), fill=255)
    inner = inner.filter(ImageFilter.GaussianBlur(6 * S))
    skug = np.clip(np.array(hs).astype(int) - np.array(inner).astype(int), 0, 255).astype(np.uint8)
    s2 = Image.new('RGBA', ut.size, (90, 60, 30, 0)); s2.putalpha(Image.fromarray((skug * 0.6).astype(np.uint8)))
    ut.alpha_composite(s2)
    return ut, (k + m, k + m)


def lagg(ram, im, x, y, skala=1.0, vrid=0.0):
    if skala != 1 or vrid:
        im = im.resize((max(1, round(im.width * skala)), max(1, round(im.height * skala))), Image.BICUBIC)
        if vrid: im = im.rotate(vrid, Image.BICUBIC, expand=True)
    ram.alpha_composite(im, (int(round(x - im.width / 2)), int(round(y - im.height / 2))))



def lagg2(ram, im, x, y, sx=1.0, sy=1.0, vrid=0.0, botten=False):
    """Som lagg men med olika skala i x och y (squash). botten=True: (x, y) är bildens nederkant i mitten."""
    im = im.resize((max(1, round(im.width * sx)), max(1, round(im.height * sy))), Image.BICUBIC)
    if vrid: im = im.rotate(vrid, Image.BICUBIC, expand=True)
    yy = y - im.height if botten else y - im.height / 2
    ram.alpha_composite(im, (int(round(x - im.width / 2)), int(round(yy))))


_saksk = {}
def sakskugga(sak, lyft):
    """Sakens skugga, SKUGGMARG större än saken på alla sidor."""
    k = (id(sak), round(lyft, 2))
    if k not in _saksk:
        a = Image.new('L', (sak.width + 2 * SKUGGMARG, sak.height + 2 * SKUGGMARG))
        a.paste(sak.getchannel('A').point(lambda v: int(v * (0.30 - 0.12 * lyft))), (SKUGGMARG, SKUGGMARG))
        a = a.filter(ImageFilter.GaussianBlur(S * (5 + 8 * lyft)))
        s = Image.new('RGBA', a.size, (70, 50, 35, 0)); s.putalpha(a); _saksk[k] = s
    return _saksk[k]


LYFT, LAND = 0.5, 0.75   # popp ut ur bilden; sats + snäpp ner + fjädring
HALL = 0.6          # still före och efter rörelsen (reaktionsslag)
PASSA = 0.80        # lyft sak får högst så här stor del av skärmens höjd


def levande(typ, u):
    """Sakens rörelse u s efter att den lyfts ur bilden. Ger (dx, dy, sx, sy, vrid, lyft) och total längd.
    Urklipp vänds och snurrar aldrig (minnet Figurer snurrar inte): bara hopp, gupp, lutning och körning framåt."""
    if u < 0.1:                                        # hukar lite: laddar
        q = math.sin(math.pi / 2 * u / 0.1); return (0, 0, 1 + 0.05 * q, 1 - 0.07 * q, 0, 0)
    if u < LYFT:                                       # poppar ut med en liten översväng
        v = (u - 0.1) / (LYFT - 0.1); e = ease_ut_bak(v)
        s = 1 + 0.06 * e + 0.08 * math.sin(math.pi * v)
        return (0, -14 * e, s * (1 + 0.05 * (1 - v) ** 2), s * (1 - 0.07 * (1 - v) ** 2), 0, ease(v))
    u -= LYFT
    s0 = 1.06
    if u < HALL: return (0, -14, s0, s0, 0, 1)        # står still en stund: barnet hinner se hela saken
    u -= HALL
    def hopp(u, hojder, tid=0.62):
        for n, hh in enumerate(hojder):
            if u < tid:
                v = u / tid
                if v < 0.12:                           # sätter av: hukar
                    q = math.sin(math.pi * v / 0.12); return (0, -14, s0 * (1 + 0.06 * q), s0 * (1 - 0.08 * q), 0, 1)
                v2 = (v - 0.12) / 0.88
                return (0, -14 - hh * math.sin(math.pi * v2), s0 * (1 - 0.03 * math.sin(math.pi * v2)),
                        s0 * (1 + 0.05 * math.sin(math.pi * v2)), 0, 1)
            u -= tid
        return None
    if typ == 'studsa':                                # äpplet studsar tre gånger, allt lägre
        r = hopp(u, [70, 45, 25])
        if r: return r
        u -= 3 * 0.62
    elif typ == 'skutta':                              # kaninen skuttar två gånger och vickar glatt
        r = hopp(u, [80, 80], 0.7)
        if r: return r
        u -= 1.4
        if u < 1.6:
            return (0, -14, s0, s0, 5 * math.sin(u * math.pi * 2) * min(1, (1.6 - u) / 0.4 + 0.2), 1)
        u -= 1.6
    elif typ == 'kora':                                # bilen tutar, guppar, kör ut åt höger och in från vänster
        if u < 0.9:
            return (0, -14 + 3 * math.sin(u * 40), s0, s0, 0, 1)
        u -= 0.9
        if u < 1.1:
            e = easein(u / 1.1); return (e * (W / S / 2 + 420), -14 + 2 * math.sin(u * 40), s0, s0, -2 * e, 1)
        u -= 1.1
        if u < 1.4:
            e = ease(u / 1.4); return (-(W / S / 2 + 420) * (1 - e), -14 + 2 * math.sin(u * 40), s0, s0, 2 * (1 - e), 1)
        u -= 1.4
        if u < 0.3:                                    # bromsar: lutar fram lite
            return (0, -14, s0, s0, -3 * math.sin(math.pi * u / 0.3), 1)
        u -= 0.3
    elif typ == 'flyga':                               # flygplanet stiger snett uppåt höger, kommer in från vänster och glider ner
        if u < 1.2:
            e = easein(u / 1.2); return (e * (W / S / 2 + 420), -14 - e * 260, s0, s0, 5 * e, 1)
        u -= 1.2
        if u < 1.6:
            e = ease(u / 1.6); return (-(W / S / 2 + 420) * (1 - e), -14 - 200 * (1 - e), s0, s0, 5 * (1 - e), 1)
        u -= 1.6
        if u < 0.3:                                    # lite landningsguppet
            return (0, -14 + 4 * math.sin(math.pi * u / 0.3), s0, s0, 0, 1)
        u -= 0.3
    elif typ == 'gunga':                               # lugn gungning, lutar +-4 grader två gånger
        if u < 3.0:
            return (0, -14 + 3 * math.sin(u * math.pi * 2), s0, s0, 4 * math.sin(u * math.pi * 2), 1)
        u -= 3.0
    elif typ == 'singla':                              # flingan flyter upp och singlar ner
        if u < 0.8:
            e = easeio(u / 0.8); return (0, -14 - 40 * e, s0, s0, 0, 1)
        u -= 0.8
        if u < 2.0:
            e = easeio(u / 2.0)
            return (25 * math.sin(u * math.pi), -14 - 40 * (1 - e), s0, s0, 4 * math.sin(u * math.pi * 1.5), 1)
        u -= 2.0
    if u < HALL: return (0, -14, s0, s0, 0, 1)        # still igen före den sjunker tillbaka
    u -= HALL
    if u < 0.15:                                       # tar sats uppåt
        e = ease(u / 0.15); return (0, -14 - 22 * e, s0 * (1 - 0.03 * e), s0 * (1 + 0.04 * e), 0, 1)
    u -= 0.15
    if u < 0.25:                                       # snäpper ner i hålet
        e = easein(u / 0.25); return (0, -36 * (1 - e), s0 - 0.06 * e, s0 - 0.06 * e, 0, 1 - e)
    u -= 0.25
    if u < LAND - 0.4:                                 # landar: trycks ihop och fjädrar tillbaka
        v = u / (LAND - 0.4); q = math.sin(math.pi * v) * (1 - v)
        return (0, 0, 1 + 0.08 * q, 1 - 0.10 * q, 0, 0)
    return None


LEVANDE_LANGD = {k: LYFT + v + 2 * HALL + LAND for k, v in {
    'studsa': 3 * 0.62, 'skutta': 1.4 + 1.6, 'kora': 0.9 + 1.1 + 1.4 + 0.3,
    'flyga': 1.2 + 1.6 + 0.3, 'gunga': 3.0, 'singla': 0.8 + 2.0}.items()}


PLATSHALLARE = {'tindra-1.m4a', 'tindra-2.m4a'}   # "använd inte" enligt README
MAXLANGD = {'tuff-tuff': 2.5, 'bjallror': 2.5, 'vagor': 2.5, 'mums': 1.8, 'jubel': 1.5}   # s, tonas ut 0.4 s


MUSIK = {'pussel-vanliga': ('assets/ljud/musik/stada-radion-slinga.m4a', 0.13),
         'pussel-jul': ('assets/ljud/musik/jul/karol-up-on-the-housetop-slinga.m4a', 0.13),   # Sanna 2026-11-18: raskare julmusik (7,5 LU starkare än förra, samma nivå)
         'pussel-lucka-13': ('assets/ljud/musik/jul/karol-up-on-the-housetop-slinga.m4a', 0.13),
         'pussel-lucka-10': ('assets/ljud/musik/jul/karol-up-on-the-housetop-slinga.m4a', 0.13)}   # Sanna 2026-11-18: lucka 5 följer julfilmen


def svans(ljud, total, ut, kvar=1.4):
    """Resten av sista jublet, som filmens slut annars hugger av (Sanna 2026-12-27: "yaaay is a bit clipped"). Mixen lägger filen ovanpå
    nästa dels tysta början, med start 0,2 s FÖRE pusselfilmens slut: där fylls också toningen som redan ligger i filmen."""
    import wave
    fil, t0, vol = [x for x in ljud if '/jubel/' in x[0]][-1]; sr = 48000; u = total - int(t0 * 1000) / 1000     # så långt in i jublet slutar filmen
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', os.path.join(REPO, fil), '-f', 'f32le', '-ac', '2', '-ar', str(sr), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2); i0 = round((u - 0.2) * sr); a = a[i0:i0 + round((0.2 + kvar) * sr)]
    t = (i0 + np.arange(len(a))) / sr; L = MAXLANGD['jubel']; slut = u + kvar
    w = 0.5 + 0.5 * np.cos(np.pi * np.clip((t - L) / (slut - L), 0, 1))                 # hel till 1,5 s, sedan mjukt ut
    w -= np.where(t < u, np.clip((L - t) / 0.4, 0, 1), 0)                               # det som redan hörs i filmen
    with wave.open(ut, 'wb') as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(sr); f.writeframes((np.clip(a * w[:, None] * vol, -1, 1) * 32767).astype('<i2').tobytes())


def musikbadd(fil, langd, ut, mjuk=96):
    """Slingan upprepad exakt (takten glider aldrig) till langd s; sista 2 ms före varje skarv glider mot nästa varvs början."""
    import numpy as np, wave
    sr = 48000
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', fil, '-f', 'f32le', '-ac', '2', '-ar', str(sr), '-'],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    r = np.linspace(0, 1, mjuk)[:, None]
    a[-mjuk:] = a[-mjuk:] * (1 - r) + a[0] * r
    bed = np.tile(a, (int(langd * sr) // len(a) + 2, 1))[:int(langd * sr) + sr]
    with wave.open(ut, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(bed, -1, 1) * 32767).astype('<i2').tobytes())


ORDIGA = {'mjau-gullig-1.m4a', 'mjau-gullig-8.m4a', 'mjau-gullig-3.m4a', 'mjau-gullig-7.m4a'}   # säger "Hej, miau!", "Hej då!", skratt och "tjau" (whisper 2026-12-10, Sanna: "fel ljud med hej"); nya renderingar får ett rent mjau
def ljudfil(mapp, n=0):
    """Fil nr n (roterar) i assets/ljud/effekter/<mapp>/, relativt repot."""
    filer = sorted(f for f in os.listdir(os.path.join(REPO, E, mapp)) if f.endswith('.m4a') and f not in PLATSHALLARE and f not in ORDIGA)
    return f'{E}{mapp}/{filer[n % len(filer)]}'


def levande_ljud(p, t0, k=0):
    """Ljuden till rörelsen: (fil, tid, volym). p['ljud'] = ljudmapp, annars de gamla fasta ljuden."""
    typ, lj = p['levande'], p.get('ljud')
    ut = []
    t = t0 + LYFT + HALL
    if typ == 'studsa':
        for n, v in enumerate([0.6, 0.45, 0.3]):
            ut.append((E + f'studs/studs-{n + 2}.m4a', t + 0.62 * (n + 1) - 0.02, v))
    elif typ == 'skutta':
        ut.append((ljudfil(lj, k) if lj else E + 'kanin-gullig/kanin-gullig-3.m4a', t - 0.3, 0.8))
        for n in range(2):
            ut.append((E + f'hopp-mjuk/hopp-mjuk-{n + 1}.m4a', t + 0.7 * n + 0.08, 0.3))
            ut.append((E + f'landa-mjuk/landa-mjuk-{n + 1}.m4a', t + 0.7 * (n + 1) - 0.02, 0.4))
    elif typ == 'kora':
        if lj:                                         # eget ljud: vid utkörning och vid inkomst, inget brum
            ut.append((ljudfil(lj, k), t + 0.9, 0.6))
            ut.append((ljudfil(lj, k), t + 0.9 + 1.1, 0.6))
        else:
            ut.append((E + 'tuta-tut/tuta-tut-1.m4a', t, 0.8))
            ut.append((E + 'brum/brum-1.m4a', t + 0.5, 0.35))
            ut.append((E + 'tuta-tut/tuta-tut-2.m4a', t + 0.9 + 1.1 + 1.4 + 0.1, 0.6))
    elif typ == 'flyga':
        ut.append((ljudfil(lj, k), t, 0.8))
    elif typ == 'gunga':
        ut.append((ljudfil(lj, k), t, 0.7))
        ut.append((E + 'glitter/glitter-2.m4a', t + 1.0, 0.25))
    elif typ == 'singla':
        ut.append((ljudfil(lj, k), t, 0.7))
    return ut


TYPSNITT = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf', 30)
def textrad(ram, text):
    d = ImageDraw.Draw(ram)
    tw = d.textlength(text, font=TYPSNITT)
    d.rounded_rectangle((W / 2 - tw / 2 - 18, H - 62, W / 2 + tw / 2 + 18, H - 16), 20, fill=(255, 255, 255, 230))
    d.text((W / 2 - tw / 2, H - 56), text, font=TYPSNITT, fill=(90, 70, 60))


class Tagningar:
    """Varje röstfil används högst en gång per film. Tar slut tagningarna blir det tyst."""
    def __init__(self):
        self.anv = set(FRAGOR_TAGNA.get(NAMN, ()))
        self.n = 0          # pusslets nummer i filmen, för att rotera ljuden
    def ta(self, *prefix):
        for pre in prefix:
            for rid in REPLIKER:
                if (rid == pre or rid.startswith(pre + '-')) and rid not in self.anv and rid[len(pre):].lstrip('-').isdigit():
                    self.anv.add(rid); return rid
        return None


TIDER, BARA_TID = [], False     # BARA_TID: räkna bara ut tiderna (för stillbilder), rita inget


MARKE_D = px(165)
MARKE_XY = (round((W / 2 + BRADA_W / 2 + W) / 2) + px(10), px(125))   # uppe till höger om brickan, inte i sakens väg
_marken = {}
def marke_rutor(b):
    """Bokstavsmärkets rutor (verktyg/klistermarke.js via bokstav-marke.mjs), landar 0,2 s in, 14 s gung."""
    if b not in _marken:
        mapp = os.path.join(UT, f'marke-{b}-{MARKE_D}')
        if not os.path.isdir(mapp) or len(os.listdir(mapp)) < 14 * FPS:
            subprocess.run(['node', os.path.join(UT, 'bokstav-marke.mjs'), b, str(MARKE_D), '14', mapp], check=True)
        _marken[b] = [Image.open(os.path.join(mapp, x)).convert('RGBA') for x in sorted(os.listdir(mapp))]
    return _marken[b]


def rendera(p, rd, f0, ljud, tagn, forsta, sista):
    k = tagn.n; tagn.n += 1
    _sk.clear(); _saksk.clear()     # cachen nycklas på id(): förra pusslets bitar får annars ge sina skuggor åt de nya
    yta, tom, sak, sak_mitt, bitar = bygg(p)
    ext = Extra(p, sak, LEVANDE_LANGD[p['levande']])
    br, hal = bricka()
    bx, by = MITT[0] - br.width // 2, MITT[1] - br.height // 2
    ox, oy = bx + hal[0], by + hal[1]
    T0 = f0 / FPS
    rader = []                                         # (start, slut, text) för textraden

    def sag(rid, t):
        if not rid: return 0
        fil, d, text = replik(rid)
        if fil: ljud.append((fil, T0 + t, 1.0))
        rader.append((t, t + d + 0.3, text))
        return d

    t = 0.4
    oppna = OPPNA_LISTA[k] if OPPNA_LISTA else ('ska-vi-lagga' if forsta else tagn.ta('nytt-pussel'))
    d0 = sag(oppna, t)
    snabb = p.get('snabb')     # svårare pussel (2026-12-25): lite raskare från början, kort närbild i mitten, och efter frågan flyger de tysta bitarna rakt i, tätt efter varandra
    t += JA[oppna] if NAMN in BIT_PA_JA and oppna in JA else d0 + (0.5 if snabb else 0.9 * K)
    plan = []
    SIST = len(p['ordning']) - 1; FRAGA_EFTER = 2 if SIST == 4 else SIST // 2      # svåra pussel (9 bitar): frågan efter den femte
    if snabb: FRAGA_EFTER = (SIST + 1) * 9 // 16 - 1                                # 16 bitar: efter den nionde, 12: efter den sjätte
    for n, (i, rid) in enumerate(p['ordning']):
        sida = -1 if n % 2 == 0 else 1
        in_, lagg_, mellan = IN, LAGG, MELLAN
        if snabb:       # (in, närbild för en tyst bit, luft efter ledtråden, lägg, paus); rakt i = ingen närbild, nästa bit startar 0,55 s efter denna
            in_, visa0, luft, lagg_, mellan = (0.6, 0, 0.6, 0.6, 0) if n == SIST else (0.55, 0.8, 0.5, 0.55, 0.5) if n < 4 else \
                (0.5, 0.45, 0.4, 0.5, 0.35) if n <= FRAGA_EFTER or rid else (0.7, 0, 0, 0, 0.3 if n == SIST - 1 else -0.15)
        fram = t + in_
        if forsta and n == 0 and FORSTA_TYST: rid = None
        ligg = None
        if LIGG_KOMMENTAR and n < 4:                    # tyst i närbild; bit 3–4 sägs när biten har landat (alla fyra i LIGG_ALLA)
            ligg, rid = (rid if n >= 2 or NAMN in LIGG_ALLA else None), None
        fil, d, _ = replik(rid) if rid else (None, 0, '')
        visa = max(VISA, 0.2 + d + (0.7 * K if NAMN in UTAN_DAR else 0.7))   # 2/12: nya pusslen kortare luft efter ledtråden
        if snabb: visa = 0.2 + d + luft if rid else visa0
        land = fram + visa + lagg_
        plan.append({'i': i, 't': t, 'sida': sida, 'visa': visa, 'in': in_, 'lagg': lagg_})
        sag(rid, fram + 0.2)
        ljud.append((E + f'swoosh/swoosh-{(k + n) % 4 + 1}.m4a', T0 + t, 0.2 if lagg_ else 0.12))
        if lagg_: ljud.append((E + f'hopp-mjuk/hopp-mjuk-{n % 6 + 1}.m4a', T0 + fram + visa, 0.25))
        ljud.append((E + f'knack/knack-{n % 3 + 1}.m4a', T0 + land - 0.01, 0.55))
        if n == SIST:
            ljud.append((E + 'ding/ding-1.m4a', T0 + land + 0.05, 0.4))
        t = land
        if ligg:
            t += 0.4 * K + sag(ligg, t + 0.4 * K) + 0.6 * K
        elif n in TAKTER['dar'] and n != 4:
            d2 = sag(tagn.ta('dar', 'den-passar') if n == 0 else tagn.ta('den-passar', 'dar'), t + 0.45)
            t += 0.45 + d2 + 0.7
        else:
            t += mellan
        if n == FRAGA_EFTER:
            vagga0 = land + 0.2
            t += sag(tagn.ta('vad-blir-det'), t + 0.1) + 0.1 + (3.5 if snabb else FRAGA)     # 3,5 s i de svårare: förslag, inte bestämt av Sanna
            vagga1 = t
    klar = t + 0.2
    ljud.append((E + f'glitter/glitter-{k % 4 + 1}.m4a', T0 + klar, 0.35))
    svar_t = klar + 1.1
    d = sag(p['svar'], svar_t)
    liv_t = svar_t + d + 0.5
    bok = None if NAMN in UTAN_BOKSTAV else p.get('bokstav')                             # ABC-mixen: bokstavsmärket landar, säger bokstaven, Malin säger vad saken börjar på
    if bok:
        mk_t = svar_t + d + 0.3
        ljud.append((E + f'klistra/klistra-{k % 2 + 1}.m4a', T0 + mk_t, 0.5))
        ljud.append((bok[1], T0 + mk_t + 0.05, 1.0))
        t2 = mk_t + 0.05 + langd(os.path.join(REPO, bok[1])) + 0.4
        liv_t = t2 + sag(bok[2], t2) + 0.6
    ljud.extend((f, T0 + tt, v) for f, tt, v in levande_ljud(p, liv_t, k))
    ljud.append((E + f'pop/pop-{k % 4 + 1}.m4a', T0 + liv_t + 0.08, 0.6))
    ljud.append((E + 'glitter/glitter-3.m4a', T0 + liv_t + 0.1, 0.2))
    ljud.append((E + f'duns/duns-{k % 4 + 1}.m4a', T0 + liv_t + LEVANDE_LANGD[p['levande']] - LAND + 0.38, 0.5))
    liv_slut = liv_t + LEVANDE_LANGD[p['levande']]
    if k % 2 == 0:
        ljud.append((E + f'jubel/jubel-{k // 2 % 4 + 1}.m4a', T0 + liv_slut - 0.6, 0.4))
    else:                                              # varannan gång tre små klapp i stället
        for j in range(3):
            ljud.append((E + f'klapp/klapp-{j % 2 + 1}.m4a', T0 + liv_slut - 0.6 + 0.28 * j, 0.5))
    slut = liv_slut + (0.8 * K if NAMN in UTAN_DAR else 0.8)
    if sista and NAMN not in UTAN_HEJDA:
        slut += sag('sa-fint-hej-da', liv_slut + 0.3) + 0.9

    n_rutor = int(slut * FPS)
    TIDER.append((p['namn'], T0 + liv_t, T0 + liv_slut))
    if BARA_TID: return n_rutor
    sx0, sy0 = ox + sak_mitt[0], oy + sak_mitt[1] + sak.height / 2      # sakens nederkant i mitten
    passa = min(1.0, PASSA * H / sak.height, 0.8 * W / sak.width)
    yfit = H / 2 + sak.height * passa / 2 + 40 * S           # nederkant när den är lyft; luft ovanför för hoppen
    for f in range(n_rutor):
        tt = f / FPS
        ram = Image.new('RGBA', (W, H), PAPPER + (255,))
        ram.alpha_composite(br, (bx, by))
        if bok and tt >= mk_t - 0.2:                   # märket ligger på papperet: saken rör sig över det
            rutor = marke_rutor(bok[0]); m = rutor[min(len(rutor) - 1, round((tt - mk_t + 0.2) * FPS))]
            ram.alpha_composite(m, (MARKE_XY[0] - m.width // 2, MARKE_XY[1] - m.height // 2))
        q = tt - klar
        if q < 0:
            flyg = []
            for pl in plan:
                b = bitar[pl['i']]
                u = tt - pl['t']
                if u <= 0: continue
                malx = ox + b['pos'][0] + b['topp'].width / 2
                maly = oy + b['pos'][1] + b['topp'].height / 2
                IN_, LAGG_ = pl['in'], pl['lagg']
                if u >= IN_ + pl['visa'] + LAGG_:
                    spr, _ = b['sprite_ligg']
                    v = u - (IN_ + pl['visa'] + LAGG_)
                    s = 1 + 0.035 * math.sin(math.pi * v / 0.22) if v < 0.22 else 1
                    lagg(ram, skugga(spr, 0), malx + 2 * S, maly + 3 * S, s)
                    lagg(ram, spr, malx, maly, s)
                else:
                    flyg.append((b, pl, u, malx, maly))
            for b, pl, u, malx, maly in flyg:
                IN_, LAGG_ = pl['in'], pl['lagg']
                spr, _ = b['sprite_lyft']
                visx, visy = W / 2, MITT[1] - 10 * S
                fx = W / 2 + pl['sida'] * (W / 2 + 300 * S)
                if not LAGG_:                              # rakt i: från sidan i en båge ner i hålet
                    e = easeio(u / IN_); x = fx + (malx - fx) * e; y = visy + (maly - visy) * e - math.sin(math.pi * e) * 60 * S
                    s, lyft, vr = 1.35 - 0.35 * e, 1 - e, pl['sida'] * -10 * (1 - e)
                elif u < IN_:
                    e = ease(u / IN_); x = fx + (visx - fx) * e; y = visy - math.sin(math.pi * e) * 30 * S
                    s, lyft, vr = 1.35, 1, pl['sida'] * -10 * (1 - e)
                elif u < IN_ + pl['visa']:
                    v = (u - IN_) / pl['visa']
                    x, y = visx, visy + math.sin(v * math.pi * 2) * 4 * S
                    s, lyft, vr = 1.35, 1, math.sin(v * math.pi * 2) * 3
                else:
                    e = easeio((u - IN_ - pl['visa']) / LAGG_)
                    x = visx + (malx - visx) * e; y = visy + (maly - visy) * e - math.sin(math.pi * e) * 60 * S
                    s, lyft, vr = 1.35 - 0.35 * e, 1 - e, 0
                lagg(ram, skugga(spr, lyft), x + S * (10 + 26 * lyft), y + S * (14 + 34 * lyft), s, vr)
                lagg(ram, spr, x, y - 10 * S * lyft, s, vr)
        else:
            # klar: skarvarna tonas bort, sedan lyfter saken ur bilden och blir levande
            liv = levande(p['levande'], tt - liv_t) if tt >= liv_t else None
            if liv:
                ram.alpha_composite(tom, (ox, oy))
                dx, dy, sx, sy, vr, lyft = liv; dx *= S; dy *= S
                rk = p.get('riktning', 1); dx *= rk; vr *= rk          # kälken kör åt vänster, dit den pekar
                bild, _ = ext.bild(tt - liv_t)
                # lyft: krymper så hela saken syns och flyttar till mitten av skärmen
                g = 1 + (passa - 1) * lyft
                bx_ = sx0 + (W / 2 - sx0) * lyft + dx
                by_ = sy0 + (yfit - sy0) * lyft
                gnistor(ram, MITT[0], MITT[1], BRADA_W * 0.5 + 10 * S, BRADA_H * 0.5 + 10 * S, tt - liv_t - 0.12, 18, seed=k)   # bakom saken
                lagg2(ram, sakskugga(sak, lyft), bx_ + S * (8 + 14 * lyft), by_ + S * (6 + 10 * lyft) + SKUGGMARG * g, sx * g, g, 0, botten=True)
                lagg2(ram, bild, bx_, by_ + dy * g, sx * g, sy * g, vr, botten=True)
                ext.ovanpa(ram, tt - liv_t, bx_, by_ + dy * g, sak.width * sx * g, sak.height * sy * g)
            else:
                # små skarvar kvar i 0,5 s, sedan hel bild
                for pl in plan:
                    b = bitar[pl['i']]; spr, _ = b['sprite_ligg']
                    lagg(ram, spr, ox + b['pos'][0] + b['topp'].width / 2, oy + b['pos'][1] + b['topp'].height / 2)
                a = min(1, q / 0.5)
                hel = yta.copy(); hel.putalpha(Image.new('L', yta.size, int(255 * a)))
                ram.alpha_composite(hel, (ox, oy))
        if q >= 0:                                     # gnistor när saken poppar ut och när den snäpper tillbaka
            uu = tt - liv_t; TL = LEVANDE_LANGD[p['levande']]
            gnistor(ram, MITT[0], MITT[1], BRADA_W * 0.5 + 20 * S, BRADA_H * 0.5 + 20 * S, uu - (TL - LAND + 0.38), 12, seed=k + 50, liten=True)
        if VISA_TEXT:
            for a_, b_, text in rader:
                if a_ <= tt < b_: textrad(ram, text)
        if NAMN in VAGGA_FILMER and vagga0 < tt < vagga1:
            mj = easeio(min(1, (tt - vagga0) / 0.8)) * easeio(min(1, (vagga1 - tt) / 0.8))
            ram = ram.rotate(0.5 * mj * math.sin(2 * math.pi * (tt - vagga0) / 3.0), Image.BICUBIC, center=MITT, fillcolor=PAPPER + (255,))
        if NAMN in ANDAS_FILMER:
            sa = 1.005 - 0.005 * math.cos(2 * math.pi * (T0 + tt) / 4.0)
            ram = ram.resize((round(W * sa), round(H * sa)), Image.BICUBIC)
            ram = ram.crop(((ram.width - W) // 2, (ram.height - H) // 2, (ram.width - W) // 2 + W, (ram.height - H) // 2 + H))
        ram.convert('RGB').save(f'{rd}/{f0 + f:05d}.png')
    return n_rutor


VISA_TEXT = True     # sätts till False när alla röster finns


def skriv_rost():
    """Skriver rost.txt ur REPLIKER: delade repliker först, sedan per pussel, sist hejdå."""
    delade = ['ska-vi-lagga', 'nytt-pussel', 'dar', 'den-passar', 'vad-blir-det']
    ids = [r for r in REPLIKER if r.rsplit('-', 1)[0] in delade or r == 'ska-vi-lagga']
    ids += [r for r in REPLIKER if r not in ids and r != 'sa-fint-hej-da'] + ['sa-fint-hej-da']
    with open(os.path.join(UT, 'rost.txt'), 'w') as f:
        for r in ids: f.write(f'{r:<21}{REPLIKER[r]}\n')


def remsa(p):
    """remsor/remsa-<namn>.png: hela bilden med snitten, sedan de 5 bitarna i ordning med ledtråd (snabbt, ingen video)."""
    yta, tom, sak, sak_mitt, bitar = bygg(p)
    HH, pad = 300, 16
    sk = HH / yta.height
    hel = yta.resize((round(yta.width * sk), HH), Image.LANCZOS)
    lab = etiketter(yta.width * SS, yta.height * SS, p['snitt'])[::SS, ::SS]
    kant = (lab[:, 1:] != lab[:, :-1])[:-1, :] | (lab[1:, :] != lab[:-1, :])[:, :-1]
    kk = Image.fromarray((kant * 255).astype(np.uint8)).resize(hel.size, Image.BILINEAR).point(lambda v: v // 3)
    hel.paste((60, 40, 30), mask=kk)
    ft = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf', 16)
    spr = [(n, i, replik(rid)[2] if rid else '(tyst)') for n, (i, rid) in enumerate(p['ordning'])]
    celler = [(hel, 'hela bilden')] + [(bitar[i]['sprite_ligg'][0], f'{n + 1}. {text}') for n, i, text in spr]
    skal = [min(1, (HH - 30) / c.height) for c, _ in celler]
    bredd = [max(round(c.width * k), 150) for (c, _), k in zip(celler, skal)]
    ut = Image.new('RGBA', (sum(bredd) + pad * (len(celler) + 1), HH + 50), PAPPER + (255,))
    d = ImageDraw.Draw(ut); x = pad
    for (c, txt), k, bw in zip(celler, skal, bredd):
        c2 = c.resize((max(1, round(c.width * k)), max(1, round(c.height * k))), Image.LANCZOS)
        ut.alpha_composite(c2, (x + (bw - c2.width) // 2, 10 + (HH - 30 - c2.height) // 2))
        d.text((x + bw / 2, HH - 6), txt, font=ft, fill=(90, 70, 60), anchor='mm')
        x += bw + pad
    mapp = os.path.join(UT, 'remsor'); os.makedirs(mapp, exist_ok=True)
    fil = os.path.join(mapp, f"remsa-{p['namn']}.png"); ut.convert('RGB').save(fil); print(fil)


if __name__ == '__main__':
    import shutil
    a = [x for x in sys.argv[1:] if x not in ('--hd', '--en', '--pl', '--de', '--rust')]
    svansfil = a.pop(a.index('--svans') + 1) if '--svans' in a else None; a = [x for x in a if x != '--svans']     # --svans <ut.wav>: bara resten av sista jublet, ingen bild
    tider = '--tider' in a or bool(svansfil); a = [x for x in a if x != '--tider']     # --tider: räkna bara tiderna och kolla Malins repliker (verktyg/qa-scen.py)
    if '--rost' in a:
        skriv_rost(); sys.exit()
    if a and a[0] == '--remsa':
        for p in PUSSEL:
            if p['namn'] in a[1:]: remsa(p)
        sys.exit()
    if not a: namn = 'pussel-prov-3'
    elif a[0] in FILMER: namn = a[0]
    else: namn = 'pussel-test'
    lista = FILMER[a[0]] if a and a[0] in FILMER else (a or FILMER['pussel-prov-3'])
    val = [next(p for p in PUSSEL if p['namn'] == n) for n in lista]
    VISA_TEXT = any(replik(r)[0] is None for r in ([r for r in EN_IDS if r in {q['svar'] for q in val} | {x for q in val for _, x in q['ordning']}] if SPR in ('pl', 'de') else EN_IDS if SPR else [r for q in val for r in [q['svar'], *(x for _, x in q['ordning'] if x)]]))   # bara filmens egna repliker
    if namn in UTAN_DEN_PASSAR: TAKTER['dar'] = [0]
    FORSTA_TYST = namn in TYST_FORSTA
    NAMN = namn; LIGG_KOMMENTAR = namn in TYSTA_BITAR or namn in LIGG_ALLA
    OPPNA_LISTA = OPPNA.get(namn)
    K = TEMPO.get(namn, 1.0); IN, VISA, LAGG, MELLAN = IN * K, VISA * K, LAGG * K, MELLAN * K
    if LIGG_KOMMENTAR or namn in UTAN_DAR: TAKTER['dar'] = []
    if tider:
        BARA_TID, f0, ljud, tagn = True, 0, [], Tagningar()
        for k, p in enumerate(val): f0 += rendera(p, None, f0, ljud, tagn, k == 0, k == len(val) - 1)
        if svansfil: svans(ljud, f0 / FPS, svansfil); sys.exit()
        rost = sorted((t, langd(f), os.path.basename(f)[:-4]) for f, t, _ in ljud if ROST in f)
        fel = [f'{a[2]} ({a[0]:.1f}s) slutar {a[0] + a[1] - b[0]:.2f}s inne i {b[2]}' for a, b in zip(rost, rost[1:]) if a[0] + a[1] > b[0] + 0.02]
        fel += [f'{n} ({t:.1f}s) går förbi filmens slut' for t, d, n in rost if t + d > f0 / FPS + 0.02]
        print(f'{len(rost)} repliker, {f0 / FPS:.0f}s', '; '.join(fel)); sys.exit()
    if '--rust' in sys.argv:                          # snabba motorn (2026-12-25): exportera.py spelar in rutorna, fframes/ renderar <namn>-rust.mp4
        import exportera; exportera.rendera_i_rust(globals(), namn, val, namn + (SPR and '-' + SPR) + ('-hd' if S != 1 else '')); sys.exit()
    rd = os.path.join(UT, 'rutor-' + namn + (SPR and '-' + SPR)); os.makedirs(rd, exist_ok=True)
    for x in os.listdir(rd): os.remove(os.path.join(rd, x))
    ljud, f0, tagn = [], 0, Tagningar()
    starter = []
    for k, p in enumerate(val):
        starter.append(f0)
        f0 += rendera(p, rd, f0, ljud, tagn, k == 0, k == len(val) - 1)
    total = f0 / FPS
    # Sanna 2026-11-22 valde "Brickan glider vidare" (inte kritsvepet): vid varje skarv glider det färdiga pusslet ut åt vänster
    # och nästa tomma bricka in från höger, 1,3 s, ett mjukt swoosh. Nästa pussels första 1,3 s (tom bricka, öppningsrepliken) glider in.
    if not BARA_TID:
        GLID = int(1.3 * FPS)
        for fb in starter[1:]:
            forra = Image.open(os.path.join(rd, f'{fb - 1:05d}.png')).convert('RGB')
            for s in range(GLID):
                ruta = os.path.join(rd, f'{fb + s:05d}.png')
                if not os.path.exists(ruta): break
                x = round(W * easeio((s + 1) / GLID))
                ram = Image.new('RGB', (W, H), PAPPER)
                ram.paste(forra, (-x, 0)); ram.paste(Image.open(ruta).convert('RGB'), (W - x, 0))
                ram.save(ruta)
            ljud.append((E + f'swoosh/swoosh-{len(ljud) % 4 + 1}.m4a', fb / FPS, 0.2))
    args, filt, lab = [], [], []
    musik, mvol = MUSIK.get(namn, MUSIK['pussel-vanliga'])
    if namn in RESA: mvol = 0      # mixen lägger ett enda spår under pussel och Gissa ljudet
    badd = os.path.join(UT, f'badd-{namn}.wav'); musikbadd(os.path.join(REPO, musik), total, badd)
    args += ['-i', badd]
    filt.append(f'[1:a]volume={mvol},afade=t=out:st={max(total - 1.5, 0)}:d=1.5[m]')
    lab.append('[m]')
    for k, (fil, tid, vol) in enumerate(ljud):
        args += ['-i', fil if fil.startswith('/') else os.path.join(REPO, fil)]
        L = MAXLANGD.get(os.path.basename(os.path.dirname(fil)))
        kort = f'atrim=0:{L},afade=t=out:st={L - 0.4}:d=0.4,' if L else ''
        filt.append(f'[{k + 2}:a]aformat=channel_layouts=stereo,{kort}adelay={int(tid * 1000)}:all=1,volume={vol}[a{k}]')
        lab.append(f'[a{k}]')
    filt.append(''.join(lab) + f'amix=inputs={len(lab)}:normalize=0,apad,atrim=0:{total}[ut]')
    film = os.path.join(UT, namn + (SPR and '-' + SPR) + '.mp4')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{rd}/%05d.png', *args,
                    '-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[ut]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
                    '-crf', '18', '-c:a', 'aac', '-shortest', film], check=True)
    shutil.rmtree(rd); os.remove(badd)
    print(film, round(total, 1), 's', '(textrad: rösterna saknas)' if VISA_TEXT else '')
