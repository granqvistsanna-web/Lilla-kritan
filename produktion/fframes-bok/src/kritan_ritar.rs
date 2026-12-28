//! Kritan ritar: verktyg/kritan-ritar.js (ritBana, kritaFas, kritaBild, fyllMask, linjeOpacitet, gnistor, kritKorn) och kritdelen av
//! produktion/three-rum/popupbok/uppslag.js kritan(cam) (teckning, rita, glimt, RIT), det som 072 använder och inget mer:
//! inga vikt/vila/rund/under/fran/bred/gnista-tillval, standardvärdena som 072 har.
//!
//! JS mäter strecken med webbläsarens getTotalLength/getPointAtLength. Här delas kurvorna upp som i Skias SkContourMeasure, men med
//! toleransen 0,001 px: Chrome mäter i praktiken exakt (med 0,5 px blev längderna 0,6 px för korta och _mjukD:s punkter flyttades).
//! Med 0,001 ger _mjukD samma tal som JS på 0,1 när (avrundningen), och kritans spets står där linjen slutar.
//! Kamerans del (affin: bildens px → skärmen) räknar avsnittet: varje teckning får en funktion t → [a, b, c, d, e, f].
//! Linjens färg (linjeFarg) räknas i JS ur bilden och ges som text (hex eller hsl(h s% l%)).
use fframes::{FFramesContext, Svgr};
use std::f64::consts::PI;

// KRITAN-talen (godkända av Sanna, ändras i kritan-ritar.js först)
const BILD: &str = "krita-rod-tunn.png";   // kritans bild i avsnittets media/ (assets/rekvisita/krita-rod/cut/krita-rod-tunn.png)
const WH: [f64; 2] = [755., 265.];
const SPETS: [f64; 2] = [742., 132.];
const BRED_BOK: f64 = 14.;
const VINKEL_RITAR: f64 = 125.;
const VINKEL_VANTAR: f64 = 140.;
const SKALA_SCEN: f64 = 0.33;
const KS: f64 = SKALA_SCEN * 1.25;   // kritan i närbild (uppslag.js)
const SVAJ: (f64, f64, f64, f64, f64, f64) = (5., 4., 1.2, 1.7, 1.5, 1.0);   // ax, ay, fx, fy, av, fv
const RESA: (f64, f64, f64) = (0.4, 1. / 700., 40.);   // bas, perPx, båge
const RAMP: f64 = 0.12;
const RAMP_MIN: f64 = 0.3;
const RUND: f64 = 0.045;
const DARR: f64 = 0.006;
const FRAN: [f64; 2] = [2100., 60.];

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
fn lerp(a: f64, b: f64, t: f64) -> f64 { a + (b - a) * t }
fn mjuk(t: f64) -> f64 { let t = kl(t); t * t * (3. - 2. * t) }
/// JS toFixed(n)
fn fx(x: f64, n: i32) -> String { let m = 10f64.powi(n); format!("{:.*}", n as usize, (x * m).round() / m) }
fn f1(x: f64) -> String { fx(x, 1) }
/// JS +x.toPrecision(4), skrivet som JS skriver talet
fn p4(v: f64) -> f64 { if v == 0. { return 0.; } let m = 10f64.powf(3. - v.abs().log10().floor()); (v * m).round() / m }
fn ramp(u: f64, r: f64) -> f64 {
    let u = kl(u); let v = 1. / (1. - r);
    if u < r { v * u * u / (2. * r) } else if u > 1. - r { 1. - v * (1. - u) * (1. - u) / (2. * r) } else { v * (u - r / 2.) }
}
/// jämn fart med mjuk start (0,6 linjär + 0,4 mjuk)
pub fn ritfart(k: f64) -> f64 { let k = kl(k); 0.6 * k + 0.4 * mjuk(k) }
/// linjen tonas bort medan bilden fylls
pub fn linje_opacitet(f: f64) -> f64 { 1. - kl((f - 0.15) / 0.75) }

// ---- strecken mätta som i webbläsaren ----
const TOL: f64 = 0.001;
type P = [f64; 2];
#[derive(Clone, Copy)]
enum Seg { Linje(P, P), Kvad(P, P, P), Kub(P, P, P, P) }
impl Seg {
    fn at(&self, t: f64) -> P {
        match *self {
            Seg::Linje(a, b) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)],
            Seg::Kvad(a, b, c) => { let u = 1. - t; [u * u * a[0] + 2. * u * t * b[0] + t * t * c[0], u * u * a[1] + 2. * u * t * b[1] + t * t * c[1]] }
            Seg::Kub(a, b, c, d) => { let u = 1. - t;
                [u * u * u * a[0] + 3. * u * u * t * b[0] + 3. * u * t * t * c[0] + t * t * t * d[0],
                 u * u * u * a[1] + 3. * u * u * t * b[1] + 3. * u * t * t * c[1] + t * t * t * d[1]] }
        }
    }
}
fn langt(p: P, x: f64, y: f64) -> bool { (x - p[0]).abs().max((y - p[1]).abs()) > TOL }
fn halv(a: P, b: P) -> P { [(a[0] + b[0]) / 2., (a[1] + b[1]) / 2.] }
fn avst(a: P, b: P) -> f64 { (a[0] - b[0]).hypot(a[1] - b[1]) }

/// En bana: segmenten och en tabell (sträcka vid slutet, segment, t vid slutet) som getPointAtLength läser.
pub struct Bana { seg: Vec<Seg>, tab: Vec<(f64, usize, f64)>, pub l: f64 }
impl Bana {
    pub fn ny(d: &str) -> Bana {
        let seg = tolka(d);
        let mut b = Bana { seg, tab: vec![], l: 0. };
        for i in 0..b.seg.len() {
            match b.seg[i] {
                Seg::Linje(a, c) => { let d = avst(a, c); if d > 0. { b.l += d; b.tab.push((b.l, i, 1.)); } }
                Seg::Kvad(a, c, e) => b.kvad([a, c, e], 0., 1., i),
                Seg::Kub(a, c, e, f) => b.kub([a, c, e, f], 0., 1., i),
            }
        }
        b
    }
    fn leg(&mut self, a: P, b: P, t1: f64, i: usize) { let d = avst(a, b); if self.l + d > self.l { self.l += d; self.tab.push((self.l, i, t1)); } }
    fn kvad(&mut self, p: [P; 3], t0: f64, t1: f64, i: usize) {
        let (dx, dy) = (p[1][0] / 2. - (p[0][0] + p[2][0]) / 4., p[1][1] / 2. - (p[0][1] + p[2][1]) / 4.);
        if t1 - t0 > 1. / (1 << 20) as f64 && dx.abs().max(dy.abs()) > TOL {
            let (ab, bc) = (halv(p[0], p[1]), halv(p[1], p[2])); let m = halv(ab, bc); let th = (t0 + t1) / 2.;
            self.kvad([p[0], ab, m], t0, th, i); self.kvad([m, bc, p[2]], th, t1, i);
        } else { self.leg(p[0], p[2], t1, i) }
    }
    fn kub(&mut self, p: [P; 4], t0: f64, t1: f64, i: usize) {
        let krokig = langt(p[1], lerp(p[0][0], p[3][0], 1. / 3.), lerp(p[0][1], p[3][1], 1. / 3.))
            || langt(p[2], lerp(p[0][0], p[3][0], 2. / 3.), lerp(p[0][1], p[3][1], 2. / 3.));
        if t1 - t0 > 1. / (1 << 20) as f64 && krokig {
            let (ab, bc, cd) = (halv(p[0], p[1]), halv(p[1], p[2]), halv(p[2], p[3]));
            let (abc, bcd) = (halv(ab, bc), halv(bc, cd)); let m = halv(abc, bcd); let th = (t0 + t1) / 2.;
            self.kub([p[0], ab, abc, m], t0, th, i); self.kub([m, bcd, cd, p[3]], th, t1, i);
        } else { self.leg(p[0], p[3], t1, i) }
    }
    /// getPointAtLength
    pub fn punkt(&self, d: f64) -> P {
        let d = d.clamp(0., self.l);
        let j = self.tab.partition_point(|x| x.0 < d).min(self.tab.len() - 1);
        let (d1, i, t1) = self.tab[j];
        let (d0, t0) = if j > 0 { (self.tab[j - 1].0, if self.tab[j - 1].1 == i { self.tab[j - 1].2 } else { 0. }) } else { (0., 0.) };
        self.seg[i].at(lerp(t0, t1, if d1 > d0 { (d - d0) / (d1 - d0) } else { 0. }))
    }
    /// getBBox (tät ruta: kurvornas extrempunkter)
    fn ruta(&self) -> [f64; 4] {
        let mut r = [f64::MAX, f64::MAX, f64::MIN, f64::MIN];
        let mut med = |p: P| { r[0] = r[0].min(p[0]); r[1] = r[1].min(p[1]); r[2] = r[2].max(p[0]); r[3] = r[3].max(p[1]); };
        for s in &self.seg {
            med(s.at(0.)); med(s.at(1.));
            for k in 0..2 {
                let ts: Vec<f64> = match *s {
                    Seg::Linje(..) => vec![],
                    Seg::Kvad(a, b, c) => { let n = a[k] - 2. * b[k] + c[k]; if n != 0. { vec![(a[k] - b[k]) / n] } else { vec![] } }
                    Seg::Kub(a, b, c, d) => {   // derivatans nollställen: qa t² + qb t + qc
                        let (qa, qb, qc) = (-a[k] + 3. * b[k] - 3. * c[k] + d[k], 2. * (a[k] - 2. * b[k] + c[k]), b[k] - a[k]);
                        if qa.abs() < 1e-12 { if qb != 0. { vec![-qc / qb] } else { vec![] } }
                        else { let disk = qb * qb - 4. * qa * qc; if disk < 0. { vec![] } else { let s = disk.sqrt(); vec![(-qb + s) / (2. * qa), (-qb - s) / (2. * qa)] } }
                    }
                };
                for t in ts { if t > 0. && t < 1. { med(s.at(t)); } }
            }
        }
        r
    }
}

/// SVG-banan (M, L, Q, C, Z i absoluta tal, som kontur.json och _mjukD skriver) som segment
fn tolka(d: &str) -> Vec<Seg> {
    let mut tok: Vec<String> = vec![];
    let mut cur = String::new();
    for ch in d.chars() {
        if ch.is_ascii_alphabetic() { if !cur.is_empty() { tok.push(std::mem::take(&mut cur)); } tok.push(ch.to_string()); }
        else if ch == ' ' || ch == ',' { if !cur.is_empty() { tok.push(std::mem::take(&mut cur)); } }
        else if ch == '-' && !cur.is_empty() && !cur.ends_with('e') { tok.push(std::mem::take(&mut cur)); cur.push(ch); }
        else { cur.push(ch); }
    }
    if !cur.is_empty() { tok.push(cur); }
    let (mut seg, mut i, mut cmd, mut p, mut start) = (vec![], 0, 'M', [0., 0.], [0., 0.]);
    let tal = |i: &mut usize| -> f64 { *i += 1; tok[*i - 1].parse().expect("tal i banan") };
    while i < tok.len() {
        if tok[i].chars().next().unwrap().is_ascii_alphabetic() { cmd = tok[i].chars().next().unwrap(); i += 1; if cmd == 'Z' || cmd == 'z' {
            if avst(p, start) > 0. { seg.push(Seg::Linje(p, start)); } p = start; continue; } }
        match cmd {
            'M' => { p = [tal(&mut i), tal(&mut i)]; start = p; cmd = 'L'; }
            'L' => { let q = [tal(&mut i), tal(&mut i)]; seg.push(Seg::Linje(p, q)); p = q; }
            'Q' => { let b = [tal(&mut i), tal(&mut i)]; let c = [tal(&mut i), tal(&mut i)]; seg.push(Seg::Kvad(p, b, c)); p = c; }
            'C' => { let b = [tal(&mut i), tal(&mut i)]; let c = [tal(&mut i), tal(&mut i)]; let e = [tal(&mut i), tal(&mut i)]; seg.push(Seg::Kub(p, b, c, e)); p = e; }
            'A' => { let (rx, ry, _rot, stor, svep) = (tal(&mut i), tal(&mut i), tal(&mut i), tal(&mut i), tal(&mut i)); let e = [tal(&mut i), tal(&mut i)];
                seg.extend(bage(p, e, rx, ry, stor != 0., svep != 0.)); p = e; }
            c => panic!("kritan_ritar: kommandot {c} i banan stöds inte"),
        }
    }
    seg
}

/// Ett cirkulärt SVG-A (ingen vridning, 099:s prickar på ägget) som kubiska bågar på högst 90°. Felet är 0,03 % av radien,
/// och _mjukD lägger ändå om draget i jämna punkter.
fn bage(a: P, b: P, rx: f64, ry: f64, stor: bool, svep: bool) -> Vec<Seg> {
    let (x1, y1) = ((a[0] - b[0]) / 2., (a[1] - b[1]) / 2.);
    let l = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry);
    let (rx, ry) = if l > 1. { (rx * l.sqrt(), ry * l.sqrt()) } else { (rx, ry) };
    let tal = (rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1).max(0.) / (rx * rx * y1 * y1 + ry * ry * x1 * x1);
    let k = if stor == svep { -tal.sqrt() } else { tal.sqrt() };
    let (cx_, cy_) = (k * rx * y1 / ry, -k * ry * x1 / rx);
    let (cx, cy) = (cx_ + (a[0] + b[0]) / 2., cy_ + (a[1] + b[1]) / 2.);
    let vinkel = |ux: f64, uy: f64, vx: f64, vy: f64| { let d = (ux * vx + uy * vy) / (ux.hypot(uy) * vx.hypot(vy)); let v = d.clamp(-1., 1.).acos(); if ux * vy - uy * vx < 0. { -v } else { v } };
    let t1 = vinkel(1., 0., (x1 - cx_) / rx, (y1 - cy_) / ry);
    let mut dt = vinkel((x1 - cx_) / rx, (y1 - cy_) / ry, (-x1 - cx_) / rx, (-y1 - cy_) / ry);
    if !svep && dt > 0. { dt -= 2. * PI; } else if svep && dt < 0. { dt += 2. * PI; }
    let n = (dt.abs() / (PI / 2.) - 1e-9).ceil().max(1.) as usize;
    let h = dt / n as f64; let kk = 4. / 3. * (h / 4.).tan();
    let pt = |t: f64| [cx + rx * t.cos(), cy + ry * t.sin()];
    let mut ut = vec![]; let mut p0 = a;
    for j in 0..n {
        let (ta, tb) = (t1 + h * j as f64, t1 + h * (j + 1) as f64);
        let p3 = if j == n - 1 { b } else { pt(tb) };
        let c1 = [p0[0] - kk * rx * ta.sin(), p0[1] + kk * ry * ta.cos()];
        let c2 = [p3[0] + kk * rx * tb.sin(), p3[1] - kk * ry * tb.cos()];
        ut.push(Seg::Kub(p0, c1, c2, p3)); p0 = p3;
    }
    ut
}

/// _mjukD: draget lagt om i jämna punkter, hörnen rundade, en svag buktning, skrivet som en mjuk kurva (tal med en decimal, som JS)
fn mjuk_d(e: &Bana, rund: f64) -> String {
    let l = e.l;
    let n = ((l / 4.) + 0.5).floor().max(16.) as usize;
    let slut = avst(e.punkt(0.), e.punkt(l)) < 2.;
    let p: Vec<P> = (0..if slut { n } else { n + 1 }).map(|i| e.punkt(l * i as f64 / n as f64)).collect();
    let m = p.len();
    let (mut x0, mut y0, mut x1, mut y1) = (f64::MAX, f64::MAX, f64::MIN, f64::MIN);
    for q in &p { x0 = x0.min(q[0]); x1 = x1.max(q[0]); y0 = y0.min(q[1]); y1 = y1.max(q[1]); }
    let (kort, lang) = ((x1 - x0).min(y1 - y0), (x1 - x0).max(y1 - y0));
    let sig = ((if slut { kort } else { (if kort != 0. { kort } else { lang }).min(lang) }) * rund / (l / n as f64)).max(1.);
    let r = (3. * sig).ceil() as i64;
    let ix = |i: i64| -> usize { if slut { i.rem_euclid(m as i64) as usize } else { i.clamp(0, m as i64 - 1) as usize } };
    let q: Vec<P> = (0..m).map(|i| {
        if !slut && (i == 0 || i == m - 1) { return p[i]; }
        let (mut sx, mut sy, mut sw) = (0., 0., 0.);
        for j in -r..=r { let w = (-(j * j) as f64 / (2. * sig * sig)).exp(); let pp = p[ix(i as i64 + j)]; sx += w * pp[0]; sy += w * pp[1]; sw += w; }
        [sx / sw, sy / sw]
    }).collect();
    let a = lang * DARR;
    let q: Vec<P> = (0..m).map(|i| {
        let (na, nb) = (q[if slut { (i + 1) % m } else { (i + 1).min(m - 1) }], q[if slut { (i + m - 1) % m } else { i.saturating_sub(1) }]);
        let (tx, ty) = (na[0] - nb[0], na[1] - nb[1]);
        let tl = { let h = tx.hypot(ty); if h != 0. { h } else { 1. } };
        let u = i as f64 / (if slut { m } else { m - 1 }) as f64;
        let o = if slut { a * (0.65 * (6. * PI * u + 1.3).sin() + 0.35 * (14. * PI * u + 4.1).sin()) } else { a * (PI * u).sin() * (0.8 + 0.2 * (5. * PI * u).sin()) };
        [q[i][0] + o * ty / tl, q[i][1] - o * tx / tl]
    }).collect();
    let pt = |i: i64| q[ix(i)];
    let mut d = format!("M{} {}", f1(q[0][0]), f1(q[0][1]));
    for i in 0..(if slut { m } else { m - 1 }) as i64 {
        let (p0, p1, p2, p3) = (pt(i - 1), pt(i), pt(i + 1), pt(i + 2));
        d += &format!(" C{} {} {} {} {} {}", f1(p1[0] + (p2[0] - p0[0]) / 6.), f1(p1[1] + (p2[1] - p0[1]) / 6.),
            f1(p2[0] - (p3[0] - p1[0]) / 6.), f1(p2[1] - (p3[1] - p1[1]) / 6.), f1(p2[0]), f1(p2[1]));
    }
    if slut { d + "Z" } else { d }
}

/// Ett mätt streck (_mat): den mjuka banan, längden, start och slut. bred: strecket × linjens bredd (standard 1; 092:s detaljer är tunnare)
pub struct Drag { pub d: String, pub l: f64, pub a: P, pub b: P, pub bred: f64, bana: Bana }
/// _mat: dragen mjukade och mätta, och rutan runt alla
pub fn mat(drag: &[String]) -> (Vec<Drag>, [f64; 4]) { mat_rund(drag, RUND) }
/// `rund` i kritan-ritar.js: mindre hörnradie (t.ex. 0.006) när konturen har uddar som annars rundas bort (130: lönnlövet)
pub fn mat_rund(drag: &[String], rund: f64) -> (Vec<Drag>, [f64; 4]) {
    let m: Vec<Drag> = drag.iter().map(|d0| { let d = mjuk_d(&Bana::ny(d0), rund); let bana = Bana::ny(&d);
        Drag { a: bana.punkt(0.), b: bana.punkt(bana.l), l: bana.l, bred: 1., d, bana } }).collect();
    let mut r = [f64::MAX, f64::MAX, f64::MIN, f64::MIN];
    for x in &m { let b = x.bana.ruta(); r = [r[0].min(b[0]), r[1].min(b[1]), r[2].max(b[2]), r[3].max(b[3])]; }
    (m, r)
}

/// linjens färg: hsl(h s% l%) (linjeFarg) eller #hex, som #rrggbb (resvg läser inte hsl med mellanslag)
fn farg_hex(f: &str) -> String {
    let Some(inre) = f.strip_prefix("hsl(").and_then(|s| s.strip_suffix(')')) else { return f.to_string() };
    let v: Vec<f64> = inre.split([' ', ',']).filter(|s| !s.is_empty()).map(|s| s.trim_end_matches('%').parse().expect("hsl")).collect();
    let (h, s, l) = (v[0] / 360., v[1] / 100., v[2] / 100.);
    let q = if l < 0.5 { l * (1. + s) } else { l + s - l * s }; let p = 2. * l - q;
    let k = |t: f64| { let t = t.rem_euclid(1.); if t < 1. / 6. { p + (q - p) * 6. * t } else if t < 0.5 { q } else if t < 2. / 3. { p + (q - p) * (2. / 3. - t) * 6. } else { p } };
    format!("#{:02x}{:02x}{:02x}", (k(h + 1. / 3.) * 255.).round() as u8, (k(h) * 255.).round() as u8, (k(h - 1. / 3.) * 255.).round() as u8)
}

// ---- en teckning ----
/// Bildens synliga ruta (ruta() i uppslag.js): ox, oy, w, h i bildens px, W, H hela bilden
#[derive(Clone, Copy, Debug, serde::Deserialize)]
#[allow(non_snake_case)]
pub struct Ruta { pub ox: f64, pub oy: f64, pub w: f64, pub h: f64, pub W: f64, pub H: f64 }
/// Kritans tider i s: { in, rit, vanta, ut }, var och en [start, slut]
#[derive(Clone, Copy, Debug, serde::Deserialize)]
pub struct Tider { #[serde(rename = "in")] pub inn: [f64; 2], pub rit: [f64; 2], pub vanta: [f64; 2], pub ut: [f64; 2] }

/// En registrerad teckning (ett element i RIT)
pub struct Teckning<'f> {
    pub namn: String,
    /// den riktiga bildens namn i media/ (hela W × H-rutan)
    pub bild: String,
    pub r: Ruta,
    pub t: Tider,
    pub fyll: [f64; 2],
    pub vanta: [f64; 2],
    pub tona: f64,
    farg: String,
    affin: Box<dyn Fn(f64) -> [f64; 6] + Send + Sync + 'f>,
    drag: Vec<Drag>,
    ruta: [f64; 4],
    /// krit-gnistornas radie i px när fyllningen kommer (o.gnista, standard 44; 099:s ägg 30)
    pub gnista: f64,
    /// o.fran = förra teckningens sista spets (uppslag.js: fran: () => KR.RIT[i - 1].spets), annars FRAN
    pub fran_forra: bool,
    /// o.under: ljust underlag bakom linjen på mörk botten, o.bred: linjens bredd × BRED_BOK (105:s säng i natten). Sätts efter teckning()
    pub under: Option<Under>,
    pub bred: f64,
}
/// ritBana under: { farg, k, op, blur }: ett mjukt underlag, k × linjens bredd, oskärpa blur × bredden
#[derive(Clone, Debug)]
pub struct Under { pub farg: String, pub k: f64, pub op: f64, pub blur: f64 }

impl Teckning<'_> {
    /// hörnradien ur kontur.json (`hornradie`), efter teckning(): dragen mäts om. `detalj_bred`: detaljstreckens bredd × konturens (131: vassen). Utan nycklarna ändras inget
    pub fn hornradie(&mut self, json: &str) { let j: serde_json::Value = serde_json::from_str(json).expect("kontur.json"); if let Some(r) = j["hornradie"].as_f64() { (self.drag, self.ruta) = mat_rund(&kontur(json), r); }
        if let Some(b) = j["detalj_bred"].as_f64() { for d in self.drag.iter_mut().skip(1) { d.bred = b; } } }
}

/// staende(): teckningen står på sakens fotpunkt i sakens storlek, utan lutning. Ger (m, s).
fn staende(a: [f64; 6], r: &Ruta) -> ([f64; 6], f64) {
    let s = a[0].hypot(a[1]);
    let (fx_, fy_) = (r.ox + r.w / 2., r.oy + r.h);
    let (gx, gy) = (a[0] * fx_ + a[2] * fy_ + a[4], a[1] * fx_ + a[3] * fy_ + a[5]);
    ([s, 0., 0., s, gx - s * fx_, gy - s * fy_], s)
}
fn ap(m: &[f64; 6], p: P) -> P { [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]] }

/// Kritans läge (kritaFas): x, y, vinkel i grader
pub struct Fas { pub x: f64, pub y: f64, pub v: f64 }
/// kritaFas för kritan i en bokscen (skala KS, kommer in uppe till höger)
pub fn krita_fas(t: f64, tt: &Tider, start: P, spets: P, slut: P, vanta: P) -> Option<Fas> { krita_fas_fran(t, tt, start, spets, slut, vanta, FRAN) }
/// kritaFas med fran: var kritan kommer in (standard FRAN uppe till höger; 091: förra teckningens sista spets)
pub fn krita_fas_fran(t: f64, tt: &Tider, start: P, spets: P, slut: P, vanta: P, fran: P) -> Option<Fas> {
    let (ax, ay, fxx, fyy, av, fv) = SVAJ;
    let sv = [vanta[0] + ax * (t * fxx).sin(), vanta[1] + ay * (t * fyy).sin()];
    let vs = VINKEL_VANTAR + av * (t * fv).sin();
    if t < tt.inn[0] { return None; }
    if t < tt.rit[0] { let m = mjuk((t - tt.inn[0]) / (tt.inn[1] - tt.inn[0])); return Some(Fas { x: lerp(fran[0], start[0], m), y: lerp(fran[1], start[1], m), v: VINKEL_RITAR }); }
    if t < tt.vanta[0] { return Some(Fas { x: spets[0], y: spets[1], v: VINKEL_RITAR }); }
    if t < tt.ut[0] { let m = mjuk((t - tt.vanta[0]) / (tt.vanta[1] - tt.vanta[0]));
        return Some(Fas { x: lerp(slut[0], sv[0], m), y: lerp(slut[1], sv[1], m) - 60. * (PI * m).sin(), v: lerp(VINKEL_RITAR, vs, m) }); }
    let m = mjuk((t - tt.ut[0]) / (tt.ut[1] - tt.ut[0]));
    if m >= 1. { None } else { Some(Fas { x: lerp(sv[0], 2100., m), y: lerp(sv[1], 60., m), v: vs }) }
}

/// kritaBild: kritan med spetsen i (x, y), vriden v grader, skala s
pub fn krita_bild<'a>(ctx: &FFramesContext<'a, '_>, x: f64, y: f64, v: f64, s: f64) -> Svgr<'a> {
    let Some(im) = ctx.get_image(BILD) else { return Svgr::empty() };
    let tr = format!("translate({} {}) rotate({}) scale({}) translate({} {})", f1(x), f1(y), f1(v), fx(s, 3), -SPETS[0], -SPETS[1]);
    fframes::svgr!(<image href={im.href()} width={WH[0]} height={WH[1]} transform={tr} />)
}

fn gnista_d(x: f64, y: f64, r: f64) -> String {
    let k = r * 0.18;
    format!("M{} {} Q{} {} {} {} Q{} {} {} {} Q{} {} {} {} Q{} {} {} {}Z", f1(x), f1(y - r),
        f1(x + k), f1(y - k), f1(x + r), f1(y), f1(x + k), f1(y + k), f1(x), f1(y + r),
        f1(x - k), f1(y + k), f1(x - r), f1(y), f1(x - k), f1(y - k), f1(x), f1(y - r))
}
/// gnistor: krit-gnistorna runt (cx, cy), t s sedan de började, n stycken, stor = gnistans radie i px
pub fn gnistor<'a>(cx: f64, cy: f64, r: f64, t: f64, n: usize, stor: f64) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = (0..n).filter_map(|i| {
        let u = (t - 0.25 * i as f64) / 1.4; if !(0. ..=1.).contains(&u) { return None; }
        let a = -PI / 2. + i as f64 * 2. * PI / n as f64 + 0.4;
        let (x, y) = (cx + r * a.cos(), cy + r * 0.8 * a.sin());
        let rr = stor * (PI * (u * 1.6).min(1.)).sin() * (1. - 0.3 * u);
        if rr <= 0.5 { return None; }
        let (sw, tr) = (f1((6. * stor / 44.).max(3.)), format!("rotate({} {} {})", f1(20. * u), f1(x), f1(y)));
        Some(fframes::svgr!(<path d={gnista_d(x, y, rr)} fill="#ffd23f" stroke="#fff" stroke-width={sw} stroke-linejoin="round" paint-order="stroke" transform={tr} />))
    }).collect();
    fframes::svgr!(<g>{v}</g>)
}

/// glimt: krit-gnistor vid en punkt på skärmen (avsnittet räknar skarm(p)), 1,2 s från t0
pub fn glimt<'a>(t: f64, t0: f64, p: P, r: f64, n: usize, stor: f64) -> Svgr<'a> {
    if t < t0 || t > t0 + 1.2 { return Svgr::empty(); }
    gnistor(p[0], p[1], r, t - t0, n, stor)
}

/// Kritans teckningar i en bokscen (kritan(cam) utan kameran). RIT: alla teckningar, i ordning.
#[derive(Default)]
pub struct Kritan<'f> { pub rit: Vec<Teckning<'f>> }

impl<'f> Kritan<'f> {
    pub fn new() -> Self { Kritan { rit: vec![] } }
    /// teckning(namn, href, drag, r, mesh, T, fyll, vanta): drag = konturerna och detaljstrecken (kontur.json, i ritordning),
    /// bild = den riktiga bilden i media/, affin = t → affin(mesh, r).m (bildens px → skärmen), farg = linjeFarg(bilden)
    #[allow(clippy::too_many_arguments)]
    pub fn teckning(&mut self, namn: &str, bild: &str, drag: &[String], r: Ruta, affin: impl Fn(f64) -> [f64; 6] + Send + Sync + 'f, t: Tider, fyll: [f64; 2], vanta: [f64; 2], farg: &str) {
        let (drag, ruta) = mat(drag);
        self.rit.push(Teckning { namn: namn.into(), bild: bild.into(), r, t, fyll, vanta, tona: 0.2, farg: farg_hex(farg), affin: Box::new(affin), drag, ruta, gnista: 44., fran_forra: false, under: None, bred: 1. });
    }

    /// rita(t): #ov:s innehåll (1920 × 1080) för alla teckningar
    pub fn rita<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let mut ut: Vec<Svgr<'a>> = vec![];
        let mut forra: Option<P> = None;   // förra teckningens sista spets i bild (D.spets i uppslag.js)
        for dd in &self.rit {
            let fran = if dd.fran_forra { forra.unwrap_or(FRAN) } else { FRAN };
            if dd.fran_forra || self.rit.iter().any(|x| x.fran_forra) { let (m, _) = staende((dd.affin)(t), &dd.r); forra = Some(ap(&m, dd.drag[dd.drag.len() - 1].b)); }
            let (tt, [f0, f1_], r) = (&dd.t, dd.fyll, &dd.r);
            if t < tt.inn[0] || t > tt.ut[1].max(f1_ + dd.tona.max(0.5)) { continue; }
            let (m, s) = staende((dd.affin)(t), r);
            let f = kl((t - f0) / (f1_ - f0));
            let k = ritfart((t - tt.rit[0]) / (tt.rit[1] - tt.rit[0]));
            let w: f64 = fx(BRED_BOK * dd.bred / s, 2).parse().unwrap();   // linjens bredd i bildens px, avrundad som i JS
            let (cx, cy) = (r.W / 2., r.H / 2.);
            let op = 1. - kl((t - f1_) / dd.tona);
            let mm = format!("matrix({})", m.iter().map(|x| fx(*x, 4)).collect::<Vec<_>>().join(" "));
            let rb = self.rit_bana(dd, k, t, w);
            if f > 0. && op > 0. {
                let id = format!("fy{}", dd.namn);
                let rr = (r.W.hypot(r.H) / 2.) * mjuk(f).powf(1.2);
                let im = ctx.get_image(&dd.bild).map(|im| if f < 1. {
                    fframes::svgr!(<image href={im.href()} width={r.W} height={r.H} opacity={fx(op, 3)} clip-path={format!("url(#{id})")} />)
                } else { fframes::svgr!(<image href={im.href()} width={r.W} height={r.H} opacity={fx(op, 3)} />) });
                ut.push(fframes::svgr!(<g transform={mm.clone()}><clipPath id={id}><circle cx={f1(cx)} cy={f1(cy)} r={f1(rr)} /></clipPath>{Svgr::from(im)}</g>));
            }
            if k > 0. && f < 1. { if let Some(h) = rb.html { ut.push(fframes::svgr!(<g opacity={fx(linje_opacitet(f), 2)}><g transform={mm}>{h}</g></g>)); } }
            let sc = ap(&m, [cx, cy]);
            if let Some(kr) = krita_fas_fran(t, tt, ap(&m, rb.start), ap(&m, rb.spets), ap(&m, rb.slut), [sc[0] + dd.vanta[0], sc[1] + dd.vanta[1]], fran) {
                ut.push(krita_bild(ctx, kr.x, kr.y, kr.v, KS));
            }
            if f > 0. { ut.push(gnistor(sc[0], sc[1], s * (r.w + r.h) / 4. * 1.1, t - f0, 5, dd.gnista)); }
        }
        fframes::svgr!(<g>{ut}</g>)
    }

    /// ritBana för en teckning i boken (linjeFarg, kornet i teckningens namn)
    fn rit_bana<'a>(&self, dd: &Teckning, k: f64, t: f64, w: f64) -> RitBana<'a> { bana_under(&dd.namn, &dd.drag, dd.ruta, &dd.farg, k, t, w, dd.under.as_ref()) }
}

/// ritBana(drag, k, { t, attr }): linjen ritad streck för streck fram till k, med vaxkornet; spetsen där kritan är.
/// drag och ruta ur `mat`, w = linjens bredd i dragens enheter, namn = kornets id (unikt per teckning i bilden). Också för 2D-scener (092).
pub fn bana<'a>(namn: &str, mm: &[Drag], ruta: [f64; 4], farg: &str, k: f64, t: f64, w: f64) -> RitBana<'a> { bana_under(namn, mm, ruta, farg, k, t, w, None) }
#[allow(clippy::too_many_arguments)]
pub fn bana_under<'a>(namn: &str, mm: &[Drag], ruta: [f64; 4], farg: &str, k: f64, t: f64, w: f64, under: Option<&Under>) -> RitBana<'a> {
        let mut upaths: Vec<Svgr<'a>> = vec![];
        enum Steg { Rita(usize), Resa(usize) }
        let mut steg: Vec<(Steg, f64)> = vec![];
        for i in 0..mm.len() {
            if i > 0 { let dist = avst(mm[i - 1].b, mm[i].a); if dist > 4. { steg.push((Steg::Resa(i), RESA.0 + dist * RESA.1)); } }
            steg.push((Steg::Rita(i), mm[i].l / 300.));
        }
        let sum: f64 = steg.iter().map(|x| x.1).sum();
        let (mut acc, mut spets, mut paths) = (0., mm[mm.len() - 1].b, vec![]);
        for (s, sw) in &steg {
            let a = acc / sum; acc += sw; let b = acc / sum;
            match *s {
                Steg::Rita(i) => {
                    let u = ramp((k - a) / (b - a), (RAMP_MIN / sw).max(RAMP).min(0.45));
                    if u > 0. {
                        let l = mm[i].l;
                        let off: f64 = fx(1. - u, 4).parse().unwrap();
                        if let Some(un) = under { upaths.push(fframes::svgr!(<path d={mm[i].d.clone()} fill="none" stroke={un.farg.clone()} stroke-width={f1(w * un.k)} stroke-linecap="round" stroke-linejoin="round"
                            stroke-dasharray={format!("{l} {l}")} stroke-dashoffset={off * l} />)); }
                        paths.push(fframes::svgr!(<path d={mm[i].d.clone()} fill="none" stroke={farg.to_string()} stroke-width={fx(w * mm[i].bred, 2)} stroke-linecap="round" stroke-linejoin="round"
                            stroke-dasharray={format!("{l} {l}")} stroke-dashoffset={off * l} />));
                    }
                    if k >= a && k < b { spets = mm[i].bana.punkt(mm[i].l * u); }
                }
                Steg::Resa(i) => if k >= a && k < b {
                    let u = kl((k - a) / (b - a)); let (p0, p1, m) = (mm[i - 1].b, mm[i].a, mjuk(u));
                    spets = [lerp(p0[0], p1[0], m), lerp(p0[1], p1[1], m) - RESA.2 * (PI * m).sin()];
                },
            }
        }
        let html = if paths.is_empty() { None } else {
            let p = 2. * w; let [x0, y0, x1, y1] = ruta;
            let n = (t * 6.).floor() as i64 % 97;
            let id = format!("kk{namn}-{n}");
            let (q, sd) = (14. / w, 1 + n);
            let bf1 = p4(0.08 * q).to_string();
            let bf2 = format!("{} {}", p4(0.22 * q), p4(0.5 * q));
            let ub = under.map(|un| { let (uid, up) = (format!("{id}u"), w * un.k + 3. * w * un.blur);
                fframes::svgr!(<g>
                    <defs><filter id={uid.clone()} filterUnits="userSpaceOnUse" x={f1(x0 - up)} y={f1(y0 - up)} width={f1(x1 - x0 + 2. * up)} height={f1(y1 - y0 + 2. * up)}><feGaussianBlur stdDeviation={f1(w * un.blur)} /></filter></defs>
                    <g filter={format!("url(#{uid})")} opacity={un.op}>{upaths}</g>
                </g>) });
            Some(fframes::svgr!(<g>
                {Svgr::from(ub)}
                <defs>
                    <filter id={id.clone()} filterUnits="userSpaceOnUse" x={f1(x0 - p)} y={f1(y0 - p)} width={f1(x1 - x0 + 2. * p)} height={f1(y1 - y0 + 2. * p)} color-interpolation-filters="sRGB">
                        <feTurbulence type="fractalNoise" baseFrequency={bf1} numOctaves="2" seed={sd} result="b" />
                        <feDisplacementMap in="SourceGraphic" in2="b" scale={p4(2.5 / q).to_string()} xChannelSelector="R" yChannelSelector="G" result="d" />
                        <feTurbulence type="fractalNoise" baseFrequency={bf2} numOctaves="3" seed={sd + 50} result="k" />
                        <feColorMatrix in="k" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.15" result="m" />
                        <feComposite in="d" in2="m" operator="in" />
                    </filter>
                </defs>
                <g filter={format!("url(#{id})")}>{paths}</g>
            </g>))
        };
        RitBana { html, spets, start: mm[0].a, slut: mm[mm.len() - 1].b }
    }

/// ritBanas svar: linjen (None när inget streck börjat), kritans spets, första strecket start och sista strecket slut
pub struct RitBana<'a> { pub html: Option<Svgr<'a>>, pub spets: P, pub start: P, pub slut: P }

/// kontur.json → konturen + detaljstrecken (kontur() i uppslag.js)
pub fn kontur(json: &str) -> Vec<String> {
    let j: serde_json::Value = serde_json::from_str(json).expect("kontur.json");
    let mut v = vec![j["d"].as_str().expect("d").to_string()];
    if let Some(a) = j["detaljer"].as_array() { v.extend(a.iter().filter_map(|x| x.as_str().map(String::from))); }
    v
}
