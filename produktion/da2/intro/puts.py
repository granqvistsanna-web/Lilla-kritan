"""Finputsen av intro J (Sanna 26/12: "review design and polish look for improvement areas. light, contrast and such. aim for rich beautiful intro").
Ett enda ljus: en låg varm sol till höger. Kantljus och långa mjuka skuggor på dinorna, himmel och strand speglade i dammen, dis på de bortre kullarna,
djupare grönt närmast och lite lugnare kanter. Används av rikare.py j2 (bara ljus och kontrast, samma dalbild) och j3 (dalbilden omljussatt i Flow, kritmoln bakom titeln)."""
import cv2, numpy as np
W, H = 1920, 1080
SX, SY = -.8, .2                                   # slagskuggan: bildpunkter åt vänster och nedåt per bildpunkt höjd (solen lågt till höger, lite bakom)
VARM = np.array([150, 214, 255], np.float32) / 255   # solens färg (BGR)
SKUGG = np.array([.60, .72, .64], np.float32)        # skuggans ton på gräset, samma sorts sval grönviolett som kontaktskuggan i rikare.py
PERSIKA = np.array([205, 228, 252], np.float32)      # diset vid horisonten
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
mjuk = lambda m, s: cv2.GaussianBlur(np.asarray(m, np.float32), (0, 0), s)
steg = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
klocka = lambda cx, cy, rx, ry: np.exp(-((X - cx) / rx) ** 2 - ((Y - cy) / ry) ** 2)

def masker(dal, rok=None, flow=None):
    """himmel och vatten (0–1) och vattenlinjen per kolumn, ur dalbilden. flow: den omljussatta bilden (j3), där de bortre kullarna har himlens färg:
    himlen är då det som sitter ihop med överkanten utan att korsa en linje, och som också är himmel i den första dalbilden"""
    g = cv2.GaussianBlur(dal, (0, 0), 1.5).astype(np.uint8); hsv = cv2.cvtColor(g, cv2.COLOR_BGR2HSV); h, s, v = (hsv[..., i].astype(int) for i in range(3))
    m = np.zeros((H + 2, W + 2), np.uint8); m[1:-1, 1:-1] = ~((v > 225) & ((h < 24) | (h > 140)) & (s < 130)); m[0, 1:-1] = 0   # himlen: ljus rosa till persika, sammanhängande från överkanten
    cv2.floodFill(np.zeros((H, W), np.uint8), m, (5, 5), 255, flags=4 | (255 << 8)); him = (m[1:-1, 1:-1] == 255).astype(np.uint8)
    if flow is not None:
        dal = flow; gf = cv2.GaussianBlur(flow, (0, 0), 1.2).astype(np.uint8); m = np.zeros((H + 2, W + 2), np.uint8)
        for x in range(5, W, 40): cv2.floodFill(gf, m, (x, 3), 0, (2,) * 3, (2,) * 3, flags=4 | (255 << 8) | cv2.FLOODFILL_MASK_ONLY)
        f = cv2.morphologyEx(cv2.morphologyEx(m[1:-1, 1:-1], cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)), cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)) // 255
        him = f & cv2.dilate(him, np.ones((17, 17), np.uint8)); hsv = cv2.cvtColor(gf, cv2.COLOR_BGR2HSV); h, s, v = (hsv[..., i].astype(int) for i in range(3))
    if rok is not None: him &= ~rok.astype(bool)
    vat = ((((h > 82) & (h < 135) & (s > 35)) | (flow is not None) & (Y > 905)) & (Y > 780)).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(vat); vat = (lab == 1 + st[1:, 4].argmax()).astype(np.uint8)
    tat = cv2.morphologyEx(vat, cv2.MORPH_CLOSE, np.ones((61, 61), np.uint8))   # vassen står i vattnet: linjen dras bakom den
    yw = np.where(tat.any(0), tat.argmax(0), H).astype(np.float32); yw = cv2.blur(cv2.medianBlur(yw.reshape(1, -1), 5), (81, 1)).ravel()
    vat = cv2.morphologyEx(vat, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    return dict(himmel=him, himmel_mjuk=mjuk(him, 2), mark=1 - mjuk(him, 2), vatten=mjuk(vat, 1.6), yw=yw)

def gradera(dal, M):
    """j2: djup och ljus i den färdiga dalbilden. Himlen rörs inte (den ska stämma med klippets himmel i lyftet)."""
    hsv = cv2.cvtColor(cv2.GaussianBlur(dal, (0, 0), 1).astype(np.uint8), cv2.COLOR_BGR2HSV); h, s, v = (hsv[..., i].astype(int) for i in range(3))
    land = M['mark'] * (1 - M['vatten'])
    fjarr = mjuk((h > 56) & (h < 90) & (v > 150) & (Y < 660), 2.5) * land          # de blågröna kullarna längst bort
    b = dal + (PERSIKA - dal) * (fjarr * .34)[..., None]
    gron = mjuk((h > 30) & (h < 56) & (s > 70), 3) * land
    b = b + (PERSIKA - b) * (gron * .16 * steg((640 - Y) / 110))[..., None]       # mellankullarna: en aning dis längst bort
    n = (gron * steg((Y - 660) / 200))[..., None]                                  # stranden närmast: djupare och mättare
    gra = b.mean(2, keepdims=True); b = (gra + (b - gra) * (1 + .22 * n)) * (1 - .10 * n)
    pol = (klocka(1010, 700, 560, 250) * land)[..., None]; b = b * (1 + pol * np.array([.0, .045, .085], np.float32))   # en varm ljuspöl där dinorna går
    kant = ((klocka(120, 930, 430, 330) + klocka(1800, 560, 330, 330)) * M['mark'])[..., None]                       # vassen och berget lite lugnare, i svag sval skugga
    b = b * (1 - kant * np.array([.05, .085, .11], np.float32))
    gra = b.mean(2, keepdims=True); return b + (b - gra) * .07 * M['mark'][..., None]   # en aning mer färg i marken

def solsken(M, styrka=1.):
    """varmt sken i himlen lågt till höger. Läggs bakom marken och följer med den när kameran lyfts."""
    g = klocka(1700, 540, 760, 300) * np.clip((Y - 40) / 200, 0, 1) * M['himmel_mjuk']
    return (g * 46 * styrka)[..., None] * np.array([.10, .62, 1.], np.float32)

def himmel_utan_mark(dal, M):
    """dalbildens egen himmel fortsatt ner bakom marken (j3), så att himlen inte byter ton när kameran lyfts"""
    w = M['himmel'].astype(np.float32); rad = (dal * w[..., None]).sum(1) / np.maximum(w.sum(1), 1)[:, None]; n = int(np.nonzero(w.sum(1) > 300)[0].max()); rad[n:] = rad[n - 6:n].mean(0)
    fyll = np.repeat(cv2.GaussianBlur(rad[:, None], (1, 61), 0).reshape(H, 1, 3), W, 1); a = mjuk(cv2.erode(M['himmel'], np.ones((9, 9), np.uint8)), 4)[..., None]
    b = (cv2.GaussianBlur(dal * a, (0, 0), 28) + fyll * .03) / (mjuk(a, 28)[..., None] + .03)   # bara himlens stora toner, fortsatta in bakom marken: inget av markens kant följer med upp
    tex = dal[8:208] - cv2.GaussianBlur(dal[8:208], (0, 0), 25)                                                      # kritkornet ur himlens överkant, lagt i rader som i rikare.py
    for y in range(0, H, 200): n = min(200, H - y); b[y:y + n] += tex[:n] if (y // 200) % 2 == 0 else tex[::-1][:n]
    return b

def moln_ur(fil):
    """kritmolnen ur Flows himmelsbild (moln på slät rosa himmel): förmultiplicerat BGRA 0–1 i 1920 × 1080"""
    g = cv2.resize(cv2.imread(fil), (W, H), interpolation=cv2.INTER_AREA).astype(np.float32); bak = np.median(g[:, 700:1220], axis=1)[:, None, :]; bak = cv2.GaussianBlur(np.repeat(bak, W, 1), (0, 0), 12)
    d = cv2.GaussianBlur(g - bak, (0, 0), 2); a = np.clip((d[..., 1] - 9) / 26, 0, 1)                                # molnen är ljusare och gulare än himlen: grönt skiljer mest
    n, lab, st, _ = cv2.connectedComponentsWithStats((a > .25).astype(np.uint8)); stora = np.isin(lab, 1 + np.nonzero(st[1:, 4] > 2500)[0]).astype(np.uint8)
    a = a * mjuk(cv2.dilate(stora, np.ones((25, 25), np.uint8)), 6); return np.dstack([g / 255 * a[..., None], a])

def kantljus(l, s):
    """figurens lager (BGRA 0–1, rakt alfa): varm kant mot solen, svag sval skugga på andra sidan. s = lagrets skala i bild."""
    a = l[..., 3]; d = 8 / s; hh, ww = a.shape; flytt = lambda dx, dy: cv2.warpAffine(a, np.array([[1, 0, dx], [0, 1, dy]], np.float32), (ww, hh))
    kant = mjuk(a * (1 - flytt(-d, .5 * d)), d * .3)[..., None] * a[..., None]
    skugga = mjuk(a * (1 - flytt(2.4 * d, -1.3 * d)), d * 1.1)[..., None] * a[..., None]
    f = l[..., :3] * (1 - .42 * skugga * (1 - SKUGG)); f = 1 - (1 - f) * (1 - kant * .8 * VARM); return np.dstack([f, a])

def slagskugga(b, alfa, yf, M, mork=.72):
    """lång mjuk skugga på marken, åt vänster och lite mot oss, ur figurens alfa i bild"""
    T = np.array([[1, -SX, SX * yf], [0, -SY, yf * (1 + SY)]], np.float32); m = mjuk(cv2.warpAffine(alfa, T, (W, H)), 5) * (1 - M['vatten']) * mork
    return b * (1 - m[..., None] * (1 - SKUGG))

def spegelkartor(M):
    """dammen speglar stranden närmast kanten och himlen längre ut: fasta kartor, så vattnet står still"""
    d = np.maximum(Y - M['yw'][None, :], 0); sy = M['yw'][None, :] - d * (1.25 + d / 105); sx = X + 3 * np.sin(Y / 9 + 3 * np.sin(X / 95)) * np.clip(d / 40, 0, 1)
    a = M['vatten'] * steg(d / 22) * (.46 - .12 * np.clip(d / 200, 0, 1))
    return sx.astype(np.float32), np.clip(sy, 0, H - 1).astype(np.float32), a[..., None]

def spegla(b, kartor, styrka=1.):
    sx, sy, a = kartor; r = cv2.GaussianBlur(cv2.remap(b, sx, sy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT), (0, 0), sigmaX=5, sigmaY=13)
    return b + (r - b) * a * styrka
