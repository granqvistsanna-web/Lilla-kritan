//! Fryst kopia av 112:s rörelser (d15b7f15b), som 114 är byggd och granskad med. 112:s egna går sedan 25/12 efter dess filmtid och passar inte här.
// Riggprovets rörelser: var figurerna och sakerna är vid tiden s i varje klipp. Bara tal, ingen ritning (video.rs ritar).
// Världen i varje klipp: x fritt, marken på y 900, 1 px = 1 px i bild vid zoom 1. Riggpunkter ([x, y] i figurens 1024-ruta) flyttas till
// världen med `Fig::varld`. En tass framför kroppen (`Hand`) ritas av scenen, ovanpå saken den håller, och riggens egen arm göms.
use kritan::rigg::{Ansikte, Pose, Rigg, StegTal, kl, liv, mix, mix2, mjuk, vink};
use std::f64::consts::PI;
use std::sync::LazyLock;

pub const MARK: f64 = 900.;
pub const K: f64 = 0.7;   // riggpx → världens px, som kaninen i 109
pub type P2 = [f64; 2];
/// matrisen i SVG:s ordning: x' = a x + c y + e, y' = b x + d y + f
pub type M = [f64; 6];
pub fn mul(m: M, n: M) -> M { [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]] }
pub fn fl(x: f64, y: f64) -> M { [1., 0., 0., 1., x, y] }
pub fn sk(x: f64, y: f64) -> M { [x, 0., 0., y, 0., 0.] }
pub fn vr(g: f64) -> M { let (s, c) = g.to_radians().sin_cos(); [c, s, -s, c, 0., 0.] }
pub fn kring(m: M, [x, y]: P2) -> M { mul(mul(fl(x, y), m), fl(-x, -y)) }
pub fn pa(m: M, [x, y]: P2) -> P2 { [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]] }
pub fn svg(m: M) -> String { format!("matrix({:.4} {:.4} {:.4} {:.4} {:.2} {:.2})", m[0], m[1], m[2], m[3], m[4], m[5]) }

/// 0 → 1 mjukt mellan a och b
pub fn e(t: f64, a: f64, b: f64) -> f64 { mjuk((t - a) / (b - a)) }
/// 0 → 1 → 0: upp vid a, ner vid b, r s i kanterna
pub fn stund(t: f64, a: f64, b: f64, r: f64) -> f64 { e(t, a, a + r) * (1. - e(t, b - r, b)) }
pub fn sv(hz: f64, t: f64) -> f64 { (2. * PI * hz * t).sin() }

pub static KANIN: LazyLock<Rigg> = LazyLock::new(Rigg::kanel_sidan);
pub static GRIS: LazyLock<Rigg> = LazyLock::new(|| kritan::v2::rigg("grisen-greta").expect("grisen"));

/// grisens klövar (tassens mitt i armens bild; kaninens står i dess json)
pub const GRIS_HAND: [P2; 2] = [[180., 646.], [838., 645.]];
/// En tass framför kroppen: tassens mitt i figurens ruta och armens riktning (0 inåt, + uppåt, −90 ner, −180 utåt). k 0 = riggens egen arm
/// i vila, 1 = framme vid `mal`; armen är alltid hel och svänger bara från vilan dit.
#[derive(Clone, Copy, Default)]
pub struct Hand { pub mal: P2, pub rikt: f64, pub k: f64 }
pub fn hand(x: f64, y: f64, rikt: f64, k: f64) -> Hand { Hand { mal: [x, y], rikt, k } }
/// En arm som svänger mellan vilan vid sidan (k 0) och ett mål framför kroppen (k 1) kring axeln: tassen går i en båge under axeln, utanför
/// kroppen, och sträcks sedan in mot målet. Scenen ritar armen hela vägen (k 1); vid k 0 är det riggens egen arm.
fn sving(fig: &Fig, i: usize, mal: Hand, k: f64) -> Hand {
    if k <= 0. { return Hand::default(); }
    let (v, (a, h)) = (fig.vila(i), fig.arm(i));
    let rikt = mix(v.rikt, mal.rikt, k);
    let th = |r: f64| (if i == 0 { -r } else { 180. + r }).to_radians();
    let (l, (t0, t1)) = ((h[0] - a[0]).hypot(h[1] - a[1]), (th(v.rikt), th(rikt)));
    let runt = [v.mal[0] + l * (t1.cos() - t0.cos()), v.mal[1] + l * (t1.sin() - t0.sin())];
    Hand { mal: mix2(runt, mal.mal, e(k, 0.35, 1.)), rikt, k: 1. }
}
fn hmix(a: Hand, b: Hand, k: f64) -> Hand { Hand { mal: mix2(a.mal, b.mal, k), rikt: mix(a.rikt, b.rikt, k), k: mix(a.k, b.k, k) } }

#[derive(Clone)]
pub struct Fig { pub gris: bool, pub f: Ansikte, pub p: Pose, pub x: f64, pub y: f64, pub hand: [Hand; 2],
    /// 0 står, 1 ligger på sidan med huvudet åt vänster
    pub ligg: f64,
    /// öronen är våta och hänger utåt (grader)
    pub vat: P2, pub tand: f64,
    /// figurens storlek mot K (gungan: 114)
    pub sk: f64 }
impl Fig {
    pub fn ny(f: Ansikte, p: Pose, x: f64, y: f64) -> Self { Self { gris: false, f, p, x, y, hand: [Hand::default(); 2], ligg: 0., vat: [0.; 2], tand: 0., sk: 1. } }
    pub fn rigg(&self) -> &'static Rigg { if self.gris { &GRIS } else { &KANIN } }
    pub fn fot(&self) -> f64 { self.rigg().fotter }
    /// figurens ruta → världen, utan figurens egen lutning (det som ligger utanför ritningen i kritan)
    pub fn plats(&self) -> M {
        let bas = mul(mul(fl(self.x, self.y), sk(K * self.sk, K * self.sk)), fl(-512., -self.fot()));
        if self.ligg == 0. { return bas; }
        // som kroppRita i rigg-motor.js: vrid kring kroppens ellips, och sänk så att ellipsens lägsta punkt ligger på underlaget
        let ([cx, cy, rx, ry], (sx, sy)) = (self.rigg().kropp, (1. + self.p.bred, self.f.strack + self.p.strack));
        let my = cy - (sy - 1.) * (self.fot() - cy) + self.p.sank;
        let (s, c) = (90. * self.ligg).to_radians().sin_cos();
        let lagst = my + (rx * sx * s).hypot(ry * sy * c);
        let dy = mix(my + ry * sy, self.fot(), self.ligg) - lagst;
        mul(bas, mul(fl(0., dy), kring(vr(-90. * self.ligg), [cx, my])))
    }
    /// figurens grupp i ritningen (.kanel): x, lyft, lutning och boj
    pub fn grupp(&self) -> M {
        let (f, p) = (&self.f, &self.p);
        let fot = [512., self.fot()];
        mul(mul(fl(p.x, p.lyft), kring(vr(f.luta + p.luta + 2. * p.rikt), fot)), kring([1., 0., -p.boj.to_radians().tan(), 1., 0., 0.], fot))
    }
    pub fn varld(&self, q: P2) -> P2 { pa(mul(self.plats(), self.grupp()), q) }
    /// kroppens tryck och sträckning, som y för en punkt på kroppen
    pub fn lyft(&self, y: f64) -> f64 { -(self.f.strack + self.p.strack - 1.) * (self.fot() - y) + self.p.sank }
    /// ansiktets grupp (kropp_tr och drag_tr i kanel.rs), för tänderna, skummet och borsten
    pub fn ansikte(&self) -> M {
        let (p, r) = (&self.p, self.p.rikt);
        let kropp = mul(fl(0., p.sank), kring(sk(1. + p.bred, self.f.strack + p.strack), [512., self.fot()]));
        let huvud = mul(fl(24. * p.skak[0], 20. * p.nick[0]), kring(vr(3. * p.skak[0]), [512., 430.]));
        mul(kropp, mul(huvud, mul(fl(36. * r, 4. * r.abs() - 10. * p.upp), kring(mul(vr(5. * r), sk(1. - 0.08 * r.abs(), 1.)), [512., 430.]))))
    }
    /// världen → målet för en tass (`Hand::mal`), även när figuren lutar eller hukar
    pub fn nar(&self, [x, y]: P2) -> P2 {
        let m = mul(self.plats(), self.grupp());
        let (d, x, y) = (m[0] * m[3] - m[1] * m[2], x - m[4], y - m[5]);
        [(m[3] * x - m[2] * y) / d, (m[0] * y - m[1] * x) / d - self.lyft(if self.gris { 582. } else { 567. })]
    }
    /// tassens [mitt, armens vridning ur bilden] i figurens grupp
    /// armens fäste (axeln) och tassens mitt i vilan, i figurens ruta
    pub fn arm(&self, i: usize) -> (P2, P2) {
        let d = &self.rigg().d;
        let n = if i == 1 { "r" } else { "l" };
        let par = |v: &serde_json::Value| [v[0].as_f64().unwrap(), v[1].as_f64().unwrap()];
        (par(&d["RIGG"][format!("arm-{n}")]), if self.gris { GRIS_HAND[i] } else { par(&d["HAND"][n]) })
    }
    /// armens vila som Hand med k 1: samma plats och vinkel som riggens egen arm
    pub fn vila(&self, i: usize) -> Hand {
        let mut q = self.clone(); q.hand[i] = Hand::default();
        let ((pos, v0), (a, h)) = (q.tass(i), self.arm(i));
        let vila = (h[1] - a[1]).atan2(h[0] - a[0]).to_degrees();
        Hand { mal: [pos[0], pos[1] - self.lyft(a[1])], rikt: if i == 0 { -v0 - vila } else { v0 - 180. + vila }, k: 1. }
    }
    pub fn tass(&self, i: usize) -> (P2, f64) {
        let (a, h) = self.arm(i);
        let vila = (h[1] - a[1]).atan2(h[0] - a[0]).to_degrees();
        let (sg, fa, pa_) = (if i == 1 { -1. } else { 1. }, self.f.armar[i], self.p.armar[i]);
        let v0 = sg * (if self.gris { fa + pa_ } else { 8. + (fa - 8.) * (1. - pa_.abs() / 30.).max(0.) + pa_ });
        let rest = pa(kring(vr(v0), a), h);
        // riktningen som vridning: vänster arm pekar åt −rikt, höger åt 180 + rikt
        let q = self.hand[i];
        let v1 = if i == 0 { -q.rikt - vila } else { 180. + q.rikt - vila };
        let ut = mix2([rest[0] + self.p.bred * (rest[0] - 512.), rest[1]], q.mal, q.k);
        ([ut[0], ut[1] + self.lyft(a[1])], mix(v0, v1, q.k))
    }
}

fn u(n: &str) -> Ansikte { let mut f = kritan::kanel::ny_uttryck(&KANIN, n); f.armar = [8., 8.]; f }
fn bl(a: &Ansikte, b: &Ansikte, k: f64) -> Ansikte { if k <= 0. { a.clone() } else if k >= 1. { b.clone() } else { KANIN.blanda(a, b, k) } }
/// ansiktet genom en lista [(från s, uttryck)]: varje byte tar 0,15 s, så att inget blir stående halvvägs
fn ansikten(s: f64, l: &[(f64, &str)]) -> Ansikte { l.iter().skip(1).fold(u(l[0].1), |f, (a, n)| bl(&f, &u(n), e(s, *a, a + 0.15))) }
fn p0() -> Pose { KANIN.pose0() }
fn huk(p: &mut Pose, k: f64) { p.strack -= 0.08 * k; p.bred += 0.05 * k; }
/// ett lugnt hopp från a till b (d s, h px upp): ger [x, y] och lägger huk, sträckning och landning på posen
fn hopp(s: f64, t0: f64, d: f64, a: P2, b: P2, h: f64, p: &mut Pose) -> P2 {
    let q = kl(0., 1., (s - t0) / d);
    huk(p, stund(s, t0 - 0.35, t0 + 0.08, 0.2) + 0.9 * stund(s, t0 + d - 0.04, t0 + d + 0.36, 0.17));
    let luft = (PI * q).sin();
    p.strack += 0.03 * luft; p.ben_y = [p.ben_y[0] - 26. * luft, p.ben_y[1] - 26. * luft];
    let fall = (1. - 2. * q) * stund(s, t0, t0 + d, 0.12);
    p.oron = p.oron.map(|o| o - 7. * fall); p.armar = p.armar.map(|v| v + 24. * luft);
    [mix(a[0], b[0], mix(q, mjuk(q), 0.4)), mix(a[1], b[1], q) - 4. * h * q * (1. - q)]
}

// ---- 1 tvättar sig ----
/// handfatet: mitten, skalan, läppens y (bildens 177, fötterna 772) och kranens pip (kranen är ritad i kod, högre än bildens)
pub const HF: f64 = 0.45; pub const HX: f64 = 40.; pub const LAPP: f64 = MARK - (772. - 177.) * HF;
pub const PIP: P2 = [HX + (600. - 401.) * HF, LAPP - (177. + 10.) * HF];
const VID_HF: f64 = HX - 38.;
/// handfatets bild → världen
pub fn vid_hf() -> M { mul(mul(fl(HX, MARK), sk(HF, HF)), fl(-401., -772.)) }
pub fn tvattar(s: f64) -> Fig {
    let (inn, skolj, upp) = (e(s, 0.3, 0.9), e(s, 3.5, 4.0), e(s, 4.9, 5.5));
    let mut f = ansikten(s, &[(0., "glad"), (5.4, "jatteglad"), (6.5, "glad")]);
    let mut p = liv(&f, &p0(), s);
    let ner = inn * (1. - upp);
    f.titt = [mix(1., 7., skolj) * ner, 7. * ner]; p.upp = -0.25 * ner + 0.45 * upp; p.rikt = 0.22 * skolj * (1. - upp);
    let g = sv(1.7, s) * (stund(s, 0.9, 3.6, 0.4) + 0.5 * stund(s, 3.8, 4.9, 0.3));
    p.boj = 0.9 * g * ner + 2.5 * skolj * (1. - upp); p.oron = [2. * g, -2. * g]; p.strack += 0.02 * upp;
    let gnugga = [hand(462. + 17. * g, 508. - 6. * g, -348., 1.), hand(562. + 17. * g, 508. + 6. * g, -348., 1.)];
    let visa = [hand(388., 498. + 3. * sv(0.6, s), -278., 1.), hand(636., 498. + 3. * sv(0.6, s), -278., 1.)];
    let mut fig = Fig::ny(f, p, VID_HF + 16. * skolj * (1. - upp), MARK);
    let under = [(-46., -350.), (22., -288.)].map(|(dx, rikt)| { let q = fig.nar([PIP[0] + dx + 6. * g, LAPP - 34.]); hand(q[0], q[1], rikt, 1.) });
    fig.hand = std::array::from_fn(|i| { let h = hmix(hmix(gnugga[i], under[i], skolj), visa[i], upp); Hand { k: inn, ..h } });
    fig
}
/// skummet på tassarna 0–1
pub fn tvatt_skum(s: f64) -> f64 { e(s, 1.0, 3.2) * (1. - e(s, 3.9, 4.8)) }

// ---- 2 dricker ----
const DX: f64 = 60.;
pub const FS: f64 = 0.19;   // flaskan 163 px hög
pub const PALL: (f64, P2) = (0.362, [-455., MARK - 547. * 0.362]);   // skala, bildens hörn
pub const PALLTOPP: f64 = MARK - 543. * 0.362;
/// flaskan: bottnens mitt i världen, lutning, tassens läge i sidled på flaskan, hur tom den är
pub fn flaska(s: f64) -> (P2, f64, f64, f64) {
    let (sta, mun, visa) = ([-247., PALLTOPP], [DX, 571. + 857. * FS], [-236., 649.]);
    let (a, b, c) = (e(s, 1.0, 1.85), e(s, 4.4, 5.2), e(s, 6.5, 7.2));
    let mut q = mix2(mix2(mix2(sta, mun, a), visa, b), sta, c);
    q[1] -= 46. * (PI * a).sin() + 34. * (PI * b).sin() + 16. * (PI * c).sin();
    q[1] += 3. * stund(s, 2.0, 4.3, 0.2) * sv(1.25, s);
    let tom = [2.2, 3.0, 3.8].iter().map(|t| e(s, *t, t + 0.5) / 3.).sum();
    (q, 5. * stund(s, 1.3, 4.8, 0.5) - 6. * stund(s, 4.7, 6.8, 0.5) * sv(0.5, s - 5.2).max(0.), mix(mix(mix(24., -44., a), 28., b), 24., c), tom)
}
pub fn dricker(s: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (2.1, "mums"), (4.25, "glad"), (5.1, "jatteglad"), (6.4, "glad"), (7.5, "jatteglad")]);
    let mut p = liv(&f, &p0(), s);
    let ser = stund(s, -1., 1.4, 0.4);
    f.titt = mix2(f.titt, [-11., 3.], ser); p.rikt = -0.3 * ser - 0.25 * stund(s, 4.7, 7.2, 0.4);
    p.upp = 0.25 * stund(s, 1.7, 4.4, 0.3);
    let klunk: f64 = [2.2, 3.0, 3.8].iter().map(|t| stund(s, *t, t + 0.55, 0.25)).sum();
    p.strack -= 0.016 * klunk; p.bred += 0.012 * klunk; p.oron = [3. * klunk; 2];
    let (q, _, dx, _) = flaska(s);
    let mut fig = Fig::ny(f, p, DX, MARK);
    let grepp = |ox: f64, h: f64| fig.nar([q[0] + ox, q[1] - h * 857. * FS]);
    let (a, b) = (e(s, 1.0, 1.85), e(s, 4.4, 5.2));
    let v = grepp(dx, 0.4);
    let mage = 13. * sv(1.5, s);
    let k2 = e(s, 7.35, 7.8);
    let vh = hmix(hand(v[0], v[1], mix(mix(mix(-178., -336., a), -224., b), -180., e(s, 6.5, 7.2)), 1.), hand(402., 650. + mage, 0., 1.), k2);
    let h = grepp(44., 0.4);
    fig.hand = [Hand { k: e(s, 0.35, 0.95), ..vh }, if s < 6. { hand(h[0], h[1], 24., e(s, 1.4, 1.95) * (1. - e(s, 4.3, 4.8))) } else { hand(620., 650. - mage, 0., k2) }];
    fig
}

// ---- 3 badar, 4 plaskar ----
/// badkaret (blått med kran): mitten, skalan, kantens överkant (bildens 240, fötterna 660)
pub const TX: f64 = 150.; pub const TS: f64 = 0.66; pub const KANT: f64 = MARK - (660. - 240.) * TS;
const IKAR: P2 = [90., 888.];
/// klippet till närbilden i badet, och tillbaka till helbilden
pub const NARA: P2 = [2.35, 6.05];
const BREDVID: P2 = [-470., MARK];
pub const HOPP_IN: (f64, f64) = (0.9, 1.15);
fn pa_kanten(fig: &Fig, x: f64) -> Hand { let q = fig.nar([x, KANT + 14.]); hand(q[0], q[1], -84., 1.) }
pub fn badar(s: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (0.9, "jatteglad"), (2.6, "glad"), (3.5, "fnissig"), (4.7, "nyfiken"), (5.75, "jatteglad"), (6.6, "stolt"), (6.9, "jatteglad")]);
    let mut p = liv(&f, &p0(), s);
    let ser = stund(s, -1., 0.9, 0.3);
    f.titt = mix2(f.titt, [11., 1.], ser); p.rikt = 0.35 * stund(s, -1., 2.1, 0.4);
    let mut q = hopp(s, HOPP_IN.0, HOPP_IN.1, BREDVID, IKAR, 335., &mut p);
    if s < NARA[0] { p.armar = p.armar.map(|v| v + 45. * e(s, 1.6, 1.95)); }
    let sjunk = stund(s, 4.75, 5.95, 0.5);
    q[1] += 100. * sjunk + 5. * sv(0.45, s) * e(s, 2.2, 3.);
    if s > 3.5 && s < 4.6 { let tl = s - 3.5; (f, p) = KANIN.skaka_huvud(&f, &p, tl, 1.1, 2.5); let v = 12. * stund(tl, 0., 1.1, 0.2) * sv(4.5, tl); p.oron = [p.oron[0] + v, p.oron[1] - v]; }
    let lut = e(s, 6.5, 7.2);
    p.luta -= 5. * lut; p.boj -= 4. * lut; p.upp += 0.25 * lut; q[0] -= 18. * lut;
    let mut fig = Fig::ny(f, p, q[0], q[1]);
    let k = if s < NARA[0] { 0. } else { 1. };
    fig.hand = [Hand { k, ..pa_kanten(&fig, mix(-52., -4., sjunk)) }, Hand { k, ..pa_kanten(&fig, mix(mix(230., 186., lut), 184., sjunk)) }];
    fig
}
/// skummet längs kanten och skummet på huvudet och örat
pub fn bad_skum(s: f64) -> (f64, f64) { (0.35 + 0.65 * e(s, 1.95, 3.2), e(s, 5.3, 5.45)) }

/// slagen i vattnet: (tid, hand); det sista är båda tassarna
pub const SLAG: [(f64, usize); 6] = [(0.75, 0), (1.2, 1), (1.65, 0), (2.1, 1), (2.55, 0), (3.35, 2)];
pub const HOPP_UR: (f64, f64) = (6.5, 1.15);
pub fn plaskar(s: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (0.6, "jatteglad"), (3.0, "glad"), (3.35, "jatteglad"), (3.75, "forvanad"), (4.5, "fnissig"), (5.6, "glad"), (7.75, "fnissig"), (8.6, "glad")]);
    let mut p = liv(&f, &p0(), s);
    let slag: f64 = SLAG.iter().map(|(t, _)| stund(s, t - 0.08, t + 0.24, 0.14)).sum();
    p.strack -= 0.02 * slag; p.bred += 0.014 * slag;
    let upp = stund(s, 3.75, 5.2, 0.3);
    p.upp = 0.8 * upp; f.titt = mix2(f.titt, [0., -6.], upp);
    let nick = stund(s, 5.05, 5.5, 0.2);
    p.nick = [0.7 * nick, 0.5 * nick]; p.luta += 3. * nick;
    let mut q = hopp(s, HOPP_UR.0, HOPP_UR.1, IKAR, BREDVID, 335., &mut p);
    if s > NARA[1] { p.armar = p.armar.map(|v| v + 45. * (1. - e(s, 6.7, 7.1))); }
    p.rikt = -0.35 * stund(s, 6.1, 7.6, 0.3);
    if s < 6.4 { q[1] += 5. * sv(0.45, s); }
    let ruska = stund(s, 7.95, 9.0, 0.22);   // skakar av sig vattnet: kroppen vickar från fötterna, öronen släpar efter
    p.boj += 4.5 * ruska * sv(3.6, s); p.skak = [0.5 * ruska * sv(3.6, s - 0.03), 0.6 * ruska * sv(3.6, s - 0.07)];
    let v = 13. * ruska * sv(3.6, s - 0.07); p.oron = [p.oron[0] + v, p.oron[1] - v];
    let mut fig = Fig::ny(f, p, q[0], q[1]);
    let tass = |i: usize| {
        // upp före slaget, ner i vattnet på slaget
        let (mut h, mut n) = (0., 0.);
        for (t, j) in SLAG { if j == i || j == 2 { h += e(s, t - 0.36, t - 0.14) * (1. - e(s, t - 0.13, t)); n += stund(s, t - 0.05, t + 0.3, 0.12); } }
        let y = KANT - 30. - 66. * h + 16. * n;
        let r = fig.nar([fig.x + if i == 0 { -104. } else { 84. }, y]);
        hand(r[0], r[1], -20. + 35. * h - 30. * n, if s < NARA[1] { 1. } else { 0. })
    };
    let h = [tass(0), tass(1)];
    fig.hand = h; fig.vat = [mix(0., 34., e(s, 6.6, 7.4)); 2];
    fig
}
/// badankan: bottnens mitt, lutning och tryck; true = på huvudet (ritas framför allt)
pub fn ankan(s: f64) -> (P2, f64, f64, bool) {
    let vatten = [252., KANT + 8. + 60. * (1. - e(s, 0.25, 0.8)) + 5. * sv(0.8, s)];
    let vag: f64 = SLAG.iter().map(|(t, _)| stund(s, *t, t + 0.5, 0.2)).sum();
    let ner = [vatten[0], vatten[1] - 10. * vag];
    let huvud = plaskar(s).varld([505., 208. + plaskar(s).lyft(208.)]);
    let (a, b) = (kl(0., 1., (s - 3.42) / 0.75), kl(0., 1., (s - 5.3) / 0.7));
    let q = mix2(mix2(ner, huvud, mjuk(a)), ner, mjuk(b));
    let luft = 4. * (a * (1. - a) + b * (1. - b));
    let land = stund(s, 4.13, 4.45, 0.12) + 0.6 * stund(s, 5.96, 6.26, 0.12);
    ([q[0], q[1] - 120. * luft], 5. * sv(0.8, s + 0.3) * (1. - e(s, 3.4, 3.7) + e(s, 6., 6.2)) + 10. * vag * (1. - e(s, 3.3, 3.5)) * sv(1.1, s) - 14. * (a * (1. - a) - b * (1. - b)) * 4., 0.09 * land, a > 0. && b < 0.8)
}

// ---- 5 torkar sig ----
const TOX: f64 = -400.;
pub const KNOPP: P2 = [-128., KANT + 20.];
pub const HS: f64 = 0.24;   // handduken 230 px hög
/// handdukens flyttar (från, till): magen, vänster kind, vänster öra, höger kind (tassarna byter mitt för ansiktet), höger öra, tillbaka på kanten
const TO: [P2; 6] = [[1.0, 1.7], [3.5, 4.0], [4.75, 5.25], [6.6, 7.2], [7.85, 8.35], [9.45, 10.3]];
/// örat är torrt och ploppar upp
pub const PLOPP: P2 = [6.4, 9.25];
fn to(s: f64, i: usize) -> f64 { e(s, TO[i][0], TO[i][1]) }
/// handduken: fästet uppe (bildens 269, 90) i världen, lutning, höjdens skala (hopkramad), släp i sidled (skevning)
pub fn handduk(s: f64) -> (P2, f64, f64, f64) {
    let fig = torkar_kropp(s);
    let r = |x: f64, y: f64| fig.varld([x, y + fig.p.sank]);
    let g = sv(0.95, s);
    let mage = r(512. + 34. * g, 556.);
    let kind = |sida: f64| r(512. + sida * (158. + 6. * g), 398. + 12. * sv(1.9, s));
    // det våta örat hänger ner längs huvudet: handduken är vid kinden, inte uppe i luften
    let ora = |sida: f64| r(506. + sida * ORA[0], ORA[1] + 10. * sv(1.7, s));
    // (mål, höjd, båge neråt i px): till magen i en båge under axeln, så att armen hänger från axeln hela vägen
    let l = [(mage, 0.62, 48.), (kind(-1.), 0.46, 0.), (ora(-1.), 0.5, 0.), (kind(1.), 0.46, 34.), (ora(1.), 0.5, 0.), (KNOPP, 1., 0.)];
    let (mut q, mut h, mut slap) = (KNOPP, 1., 0.);
    for (i, (m, hh, ner)) in l.into_iter().enumerate() { let k = to(s, i); let fore = q; q = mix2(q, m, k); h = mix(h, hh, k);
        let b = (PI * kl(0., 1., (s - TO[i][0]) / (TO[i][1] - TO[i][0]))).sin();
        q[1] += ner * (PI * k).sin(); slap += (m[0] - fore[0]) * -0.05 * b; }
    (q, 0., h, kl(-16., 16., slap) - 5. * g * stund(s, 1.7, 3.6, 0.3))
}
/// där handduken håller om det hängande örat: [ut från kroppens mitt, y] i figurens ruta
const ORA: P2 = [284., 345.];
fn torkar_kropp(s: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (1.6, "jatteglad"), (3.4, "glad"), (4.0, "mallig"), (4.7, "glad"), (PLOPP[0], "jatteglad"), (PLOPP[0] + 0.3, "glad"), (7.2, "mallig"), (7.8, "glad"), (PLOPP[1] + 0.1, "mallig")]);
    let mut p = liv(&f, &p0(), s);
    let (ser, o0, o1) = (stund(s, -1., 1.2, 0.3), stund(s, TO[2][0], PLOPP[0] + 0.2, 0.4), stund(s, TO[4][0], PLOPP[1] + 0.15, 0.4));
    f.titt = mix2(f.titt, [11., 2.], ser); f.titt[0] += 9. * (o1 - o0);
    p.rikt = 0.3 * ser + 0.3 * (o1 - o0) + 0.2 * (stund(s, 7.0, 7.9, 0.3) - stund(s, 3.6, 4.7, 0.3));
    p.boj = 1.6 * sv(0.95, s) * stund(s, 1.7, 3.6, 0.3); p.upp = 0.3 * e(s, PLOPP[1] + 0.15, PLOPP[1] + 0.45);
    // ett öra i taget: hänger vått, viks ner mot kinden i handduken, ploppar upp när det är torrt
    let plopp = |t0: f64| { let q = (s - t0).max(0.); if q == 0. { 1. } else { (-7. * q).exp() * (2. * PI * 1.7 * q).cos() } };
    let i_duk = [0, 1].map(|i| e(s, TO[2 * i + 2][0] - 0.1, TO[2 * i + 2][1]) * (1. - e(s, PLOPP[i] - 0.35, PLOPP[i] - 0.05)));   // släpper strax före ploppet
    let vat = [plopp(PLOPP[0]) * (92. + 58. * i_duk[0]), plopp(PLOPP[1]) * (92. + 58. * i_duk[1])];
    p.oron = [p.oron[0] + plopp(PLOPP[0]) * (15. + 25. * i_duk[0]), p.oron[1] + plopp(PLOPP[1]) * (15. + 25. * i_duk[1])];
    Fig { vat, ..Fig::ny(f, p, TOX, MARK) }
}
pub fn torkar(s: f64) -> Fig {
    let mut fig = torkar_kropp(s);
    let (q, _, h, _) = handduk(s);
    let pa_duk = |dx: f64, d: f64| fig.nar([q[0] + dx, q[1] + d * h]);
    let hang = 1. - stund(s, TO[0][0], TO[5][1] + 0.3, 0.6);   // på badkarets kant når tassen handdukens topp
    let en = stund(s, TO[2][0], TO[3][0] + 0.2, 0.4) + stund(s, TO[4][0], TO[5][0] + 0.4, 0.4);   // en tass håller den om örat
    let ut = mix(mix(26., 50., stund(s, 1.1, 3.7, 0.5)), 4., en);
    let pa = [pa_duk(-ut, 96.), pa_duk(mix(ut, 0., hang), mix(96., 17., hang))];
    // Tassen som inte har handduken vilar på magen: ingen arm svänger genom luften till och från sidan mitt i klippet.
    let vila = |sida: f64| [506. + sida * 64., 652. + 3. * sv(0.5, s + 0.3 * sida)];
    // höger tass hämtar handduken, vänster har den från magen till vänster öra, höger tar över mitt för ansiktet
    let (v, hg) = (1. - e(s, 6.85, 7.15), 1. - e(s, TO[1][0], TO[1][0] + 0.4) + e(s, 6.7, 7.0));
    // armens riktning räknad från axeln: utåt (−160) → ner (−90) → inåt över magen (−19) → upp mot kinden (49) → rakt upp längs sidan (94)
    let rv = mix(mix(mix(-19., 49., to(s, 1)), 94., to(s, 2)), -19., e(s, 6.85, 7.15));
    let rh = mix(mix(mix(mix(-160., -19., to(s, 0)), 49., e(s, 6.75, 7.2)), 94., to(s, 4)), 200., to(s, 5));
    // höger arm har gått ett helt varv när handduken hänger igen: 200 är samma riktning som −160, bytet syns inte
    let rh = if s >= TO[5][1] + 0.1 { rh - 360. } else { rh };
    let (kv, kh) = (e(s, 1.3, 1.8) * (1. - e(s, 9.5, 10.1)), e(s, 0.3, 0.95) * (1. - e(s, 10.5, 10.9)));
    fig.hand = [sving(&fig, 0, Hand { mal: mix2(vila(-1.), pa[0], v), rikt: rv, k: 1. }, kv), Hand { mal: mix2(vila(1.), pa[1], hg), rikt: rh, k: kh }];
    fig
}
/// fluffet på öronen 0–1
pub fn fluff(s: f64) -> P2 { [e(s, PLOPP[0], PLOPP[0] + 0.12), e(s, PLOPP[1], PLOPP[1] + 0.12)] }

// ---- 6 borstar ----
pub const BS: f64 = 0.17;   // tandborsten, 149 px lång
pub const MUGG: P2 = [HX - 158., LAPP + 8.];
const MUN: P2 = [512., 470.];
/// där tassen håller borsten, x i borstens bild (borsthuvudet på 115, skaftets ände på 876)
pub const GREPP: f64 = 620.;
/// borsten: greppet i världen och vinkeln (−90 = i muggen, borsthuvudet uppåt; −20 = i munnen)
pub fn borste(s: f64) -> (P2, f64) {
    let fig = borstar_kropp(s);
    let i_mugg = [MUGG[0] + 4., MUGG[1] - 78. - (700. - GREPP) * BS];
    let (a, b) = (e(s, 0.95, 1.7), e(s, 6.3, 7.0));
    let gn = stund(s, 1.75, 3.35, 0.2) + stund(s, 4.75, 6.25, 0.2);
    let v = -20. + 3. * gn * sv(2.3, s);
    let mun = pa(fig.plats(), pa(fig.grupp(), pa(fig.ansikte(), [MUN[0] + 26. + 20. * gn * sv(2.3, s), MUN[1] + 6.])));
    let d = pa(vr(v), [(GREPP - 115.) * BS, -40. * BS]);
    let i_mun = [mun[0] - d[0], mun[1] - d[1]];
    let mut q = mix2(mix2(i_mugg, i_mun, a), i_mugg, b);
    q[1] -= 60. * ((PI * a).sin() + (PI * b).sin());
    (q, mix(mix(-88., v, e(s, 1.1, 1.7)), -88., e(s, 6.3, 6.85)))
}
/// ler stort med tänderna: 0,5 s senare än i 112, så att tassen har släppt borsten innan Malin frågar efter tänderna (114, rad 92)
pub const LER: f64 = 7.6;
fn borstar_kropp(s: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (2.0, "jatteglad"), (3.35, "forvanad"), (3.75, "glad"), (4.75, "jatteglad"), (6.3, "glad"), (LER, "jatteglad")]);
    let tand = stund(s, 1.6, 6.4, 0.15) + e(s, LER, LER + 0.15);
    // tandmunnen: bred och platt upptill (tänderna ritas i den)
    let bred = e(s, LER, LER + 0.15);
    f.mun = std::array::from_fn(|i| mix(f.mun[i], [mix(30., 42., bred), mix(17., 23., bred), 0.95, 455.][i], tand)); f.streck *= 1. - tand;
    let mut p = liv(&f, &p0(), s);
    let ser = stund(s, -1., 1.2, 0.3);
    f.titt = mix2(f.titt, [-10., 5.], ser); p.rikt = -0.25 * ser; p.upp = 0.35 * e(s, LER, LER + 0.3);
    if s > 3.7 && s < 4.8 { (f, p) = KANIN.skaka_huvud(&f, &p, s - 3.7, 1.1, 1.5); f.titt[1] = 0.; }
    Fig { tand, ..Fig::ny(f, p, VID_HF, MARK) }
}
pub fn borstar(s: f64) -> Fig {
    let mut fig = borstar_kropp(s);
    let r = fig.nar(borste(s).0);
    fig.hand[0] = hand(r[0], r[1], mix(mix(-295., -346., e(s, 0.95, 1.7)), -295., e(s, 6.3, 7.0)), e(s, 0.3, 0.9) * (1. - e(s, 7.05, 7.5)));
    fig
}
pub fn borst_skum(s: f64) -> f64 { e(s, 1.9, 3.2) * (1. - e(s, 6.5, 7.0)) }

// ---- 7 kramar ----
pub const NS: f64 = 0.4;   // nallen i riggpx, 217 px hög i världen
const KX: f64 = -150.;
const GA: (f64, f64, f64) = (6.9, 2.6, 270.);   // går: start, tid, fart
/// nallen: mitten i världen och lutningen. Den lyfts från golvet upp i famnen, och bärs sedan under armen vid sidan, hela tiden framför kroppen
pub fn nallen(fig: &Fig, s: f64) -> (P2, f64) {
    let (a, b) = (e(s, 1.3, 2.1), e(s, 5.7, 6.5));
    let i_famn = fig.varld([mix(530., 806., b), mix(655., 636., b) - 16. * (PI * b).sin()]);
    let mut q = mix2([152., MARK - 0.5 * 777. * NS * K], i_famn, a);
    q[1] -= 34. * (PI * a).sin();
    (q, -7. * a * (1. - b) + 8. * b + a * (fig.p.luta + fig.f.luta))
}
pub fn kramar(s: f64) -> Fig {
    let vag = { let (t0, d, v) = GA; let q = kl(0., d, s - t0); v * if q < 0.5 { q * q } else { q - 0.25 } };
    let amp = e(s, GA.0, GA.0 + 0.6);
    let f0 = ansikten(s, &[(0., "forvanad"), (0.35, "jatteglad"), (0.9, "glad"), (2.1, "jatteglad"), (5.5, "glad")]);
    let mut fig = if amp > 0. {
        let n = vag / 112.5;
        let (f, mut p) = KANIN.steg(n * 0.4167, amp, amp, (n * 2.).sin(), &StegTal { luta: 4., boj: true });
        p.svans = 8. * (n * PI).sin() * amp;
        Fig::ny(bl(&f0, &f, amp), p, KX + vag, MARK)
    } else {
        let mut f = f0;
        let mut p = p0();
        let (ser, tar, kram) = (stund(s, -1., 1.3, 0.3), stund(s, 0.7, 1.95, 0.45), stund(s, 2.1, 5.6, 0.5));
        f.titt = mix2(f.titt, [11., 5.], ser); p.rikt = 0.45 * ser + 0.3 * kram;
        huk(&mut p, 1.3 * tar); p.luta += 9. * tar; p.boj += 3. * tar;
        // kinden mot nallens huvud och en lugn vaggning
        p.nick = [0.55 * kram, 0.4 * kram]; p.boj += kram * (1.5 + 2.6 * sv(0.42, s - 2.1)); p.luta += kram * 1.2 * sv(0.42, s - 2.1);
        p.oron = [5. * kram; 2]; p.strack += 0.01 * (1. - (2. * PI * s / 3.6).cos()) * kram; p.rikt += 0.3 * stund(s, 6.0, 6.9, 0.3);
        Fig::ny(f, p, KX, MARK)
    };
    let (q, v) = nallen(&fig, s);
    // tassens plats på nallen (nallens riggpx från mitten)
    let pa_nallen = |x: f64, y: f64| { let d = pa(vr(v), [x * K, y * K]); fig.nar([q[0] + d[0], q[1] + d[1]]) };
    let (a, b) = (e(s, 1.3, 2.1), e(s, 5.7, 6.5));
    let (l, h) = (pa_nallen(-84., 36.), pa_nallen(mix(mix(-66., 84., a), 4., b), mix(mix(-62., 36., a) + 110. * (PI * a).sin(), 34., b)));
    fig.hand = [hand(l[0], l[1], -14., e(s, 1.5, 2.1) * (1. - e(s, 5.55, 5.95))), hand(h[0], h[1], mix(mix(-138., -14., a), -172., b), e(s, 0.7, 1.25))];
    fig
}

// ---- 8 grisen läser, kaninen läser också ----
pub const KUDDE: f64 = 1000.; pub const SITS: f64 = MARK - 150.;
const GX: f64 = 235.; const KAX: f64 = -225.;
pub const BOK: f64 = 0.45;   // boken i riggpx
fn sitt(r: &Rigg) -> Pose { let mut p = r.pose("sitter"); p.armar = [0.; 2]; p }
/// boken i grisens ruta: mitten och lutning. mellan: 0 framför grisen, 1 mellan dem
fn boken(mellan: f64, sankt: f64, s: f64) -> (P2, f64) { ([mix(512., 318., mellan), 712. + 38. * sankt + 2. * sv(0.4, s)], mix(0., -5., mellan) + 1.2 * sv(0.3, s)) }
/// bladet: 0–1 på väg från höger till vänster bakom pärmen (None = inget blad i luften)
fn blad(s: f64, t0: f64) -> Option<f64> { let k = (s - t0) / 0.95; (0. ..1.).contains(&k).then(|| mjuk(k)) }
pub struct Las { pub gris: Fig, pub bok: (P2, f64), pub blad: Option<f64> }
fn las(s: f64, mut f: Ansikte, mut p: Pose, bok: (P2, f64), blad: Option<f64>, vinkar: f64) -> Las {
    p = liv(&f, &p, s); f.armar = [8.; 2];
    let ([bx, by], v) = bok;
    let hb = 636. * BOK / 2.;
    let mut fig = Fig { gris: true, ..Fig::ny(f, p, GX, SITS) };
    let y = |q: f64| q - fig.lyft(582.) + fig.p.sank;   // boken sitter i grisens ruta, tassen flyttas inte av andningen
    let kant = |sida: f64, d: f64| { let q = pa(vr(v), [sida * (hb - 8.), d]); [bx + q[0], by + q[1]] };
    let (l, mut h) = (kant(-1., -44.), kant(1., -44.));
    // höger tass följer bladet en bit
    if let Some(k) = blad { let m = (PI * k).sin(); h[0] -= 40. * m; h[1] -= 62. * m; }
    fig.hand = [hand(l[0], y(l[1]), -16., 1. - vinkar), hand(h[0], y(h[1]), -16., 1.)];
    Las { gris: fig, bok, blad }
}
fn g(n: &str) -> Ansikte { GRIS.uttryck(n) }
fn gbl(a: &Ansikte, b: &Ansikte, k: f64) -> Ansikte { GRIS.blanda(a, b, k) }
/// blicken som följer raden i boken
fn rad(s: f64) -> P2 { let q = (s / 1.5).fract(); [mix(-8., 8., if q < 0.8 { q / 0.8 } else { 1. - mjuk((q - 0.8) / 0.2) }), 8.] }
pub fn grisen_laser(s: f64) -> Las {
    let laser = 1. - stund(s, 3.1, 5.6, 0.25) - e(s, 6.4, 6.65);
    let mut f = gbl(&g("neutral"), &g("glad"), 0.6);
    let nej = stund(s, 4.1, 5.5, 0.15);
    f = gbl(&f, &g("fnissig"), nej * e(s, 4.9, 5.05)); f = gbl(&f, &g("glad"), e(s, 6.4, 6.6));
    f.titt = mix2(f.titt, rad(s), laser);
    let mut p = sitt(&GRIS);
    p.nick = [0.35 * laser, 0.25 * laser]; p.upp = 0.5 * (1. - laser);
    if s > 4.1 && s < 5.4 { (f, p) = GRIS.skaka_huvud(&f, &p, s - 4.1, 1.3, 1.5); }
    let mut l = las(s, f, p, boken(0., 1. - laser, s), blad(s, 1.5), 0.);
    if s > 6.4 {
        let k = e(s, 6.4, 6.7) * (1. - e(s, 8.5, 8.8));
        l.gris.hand[0].k = 1. - k;
        if s > 6.7 && s < 8.5 { let (_, q) = vink(&l.gris.f, &p_ren(&l.gris.p), s - 6.7, 1.8, false); l.gris.p.armar[0] = q.armar[0]; l.gris.p.luta += q.luta; }
    }
    l
}
fn p_ren(p: &Pose) -> Pose { Pose { armar: [0.; 2], luta: 0., ..p.clone() } }
pub fn de_laser(s: f64) -> (Fig, Las) {
    // kaninen med nallen i famnen: ett lugnt hopp upp på kudden, sätter sig, tassarna ut
    let sitter = e(s, 2.25, 2.75);
    let mut f = ansikten(s, &[(0., "glad"), (1.1, "jatteglad"), (3.0, "glad"), (6.3, "fnissig"), (7.3, "glad")]);
    let mut p = KANIN.blanda_rak(&p0(), &sitt(&KANIN), sitter);
    p = liv(&f, &p, s);
    let q = hopp(s, 1.15, 0.9, [-690., MARK], [KAX, SITS], 130., &mut p);
    let las_k = e(s, 3.2, 3.7);
    f.titt = mix2([9., 1.], [mix(7., 12., (rad(s)[0] + 8.) / 16.), 7.], las_k); p.rikt = mix(0.3, 0.5, las_k); p.nick = [0.25 * las_k, 0.2 * las_k];
    p.armar = [0.; 2];
    let mut k = Fig::ny(f, p, q[0], q[1]);
    let n = famnen(s);
    k.hand = om_nallen(&k, n);
    let mellan = e(s, 2.9, 3.6);
    let ser = stund(s, 0.3, 2.9, 0.3);
    let mut gf = gbl(&gbl(&g("neutral"), &g("glad"), 0.6), &g("glad"), ser);
    gf.titt = mix2(rad(s), [-12., 0.], ser); if mellan > 0. { gf.titt = mix2(gf.titt, [rad(s)[0] * 0.4 - 7., 8.], mellan); }
    let mut gp = sitt(&GRIS);
    gp.rikt = -0.35 * ser.max(mellan); gp.nick = [0.3 * (1. - ser), 0.2 * (1. - ser)];
    // när boken flyttas mellan dem släpper grisen vänsterkanten och kaninen tar den
    let gris = las(s, gf, gp, boken(mellan, 0.3 * ser, s), blad(s, 5.2), e(s, 2.5, 2.9));
    let ([bx, by], v) = gris.bok;
    let d = pa(vr(v), [-636. * BOK / 2. + 10., 10.]);
    let kant = k.nar(pa(gris.gris.plats(), [bx + d[0], by + d[1]]));
    k.hand[1] = hmix(k.hand[1], hand(kant[0], kant[1], -176., 1.), e(s, 3.5, 4.0));
    (k, gris)
}
/// Tassarna om nallen: armarna går från axlarna snett ner till nallens sidor, inte ut från höften. Nallen ligger i figurens ruta utan
/// kroppens sänkning, så den dras av här.
fn om_nallen(fig: &Fig, n: P2) -> [Hand; 2] { let y = n[1] - 15. - fig.lyft(567.); [hand(n[0] - 98., y, -28., 1.), hand(n[0] + 98., y, -28., 1.)] }
/// nallen i kaninens ruta när den bär den i famnen och har den i knät
pub fn famnen(s: f64) -> P2 { [512., mix(690., 742., e(s, 2.25, 2.75))] }

// ---- 9 blundar ----
pub const SS: f64 = 0.74;   // sängen: 942 px bred, mitten på x 0; bildens madrass på y 270, fötterna 653
/// främre benens fötter: sängen står en bit in på golvet, så att de bakre benen också gör det (de slutar 53 px högre upp i bilden, 39 px i världen).
/// Sanna 2027-01-01, *"place bed more on floor"*: förr stod främre benen på golvlinjen och de bakre på väggen
pub const SANGFOT: f64 = MARK + 85.;
pub const MADRASS: f64 = SANGFOT - (653. - 262.) * SS;
/// hur långt kaninen tippar när den ligger (1 = 90°)
pub const LIGG: f64 = 0.91;
pub fn blundar(s: f64) -> Fig {
    let ligg = e(s, 5.6, 7.1);
    let slut = u("sover");
    let mut f = bl(&u("glad"), &slut, e(s, 0.9, 1.05));
    f.oron = [0.; 2];
    let kik = stund(s, 2.2, 3.5, 0.12);
    if kik > 0. {   // kikar med ett öga: vänster öga stängt som i en blinkning, höger öppnas helt
        f = u("glad"); f.lock = [1., 1. - kik]; f.ogon_s = [1., 1.]; f.titt = [3. * kik, 0.]; f.le = 1.4;
    }
    let mut p = KANIN.blanda_rak(&sitt(&KANIN), &p0(), 0.);
    let a = (1. - (2. * PI * s / 3.8).cos()) / 2.;
    p.strack += 0.014 * a; p.bred += 0.007 * a;
    let sjunk = e(s, 4.2, 5.0);
    p.nick = [0.3 * sjunk * (1. - ligg), 0.2 * sjunk]; p.luta = -2. * sjunk * (1. - ligg) - 5. * stund(s, 5.2, 6.4, 0.5);
    // benen ihop och indragna, öronen faller mjukt ner mot kudden (det undre vilar på den, det övre viker sig över)
    p.bred -= 0.13 * ligg; p.sank *= 1. - 0.6 * ligg; p.ben = mix2(p.ben, [6., -30.], ligg); p.svans = 178. * ligg; p.ben_y = mix2(p.ben_y, [-44., -44.], ligg);
    p.oron = [p.oron[0] + 10. * ligg, p.oron[1] - 22. * ligg];
    let mut fig = Fig::ny(f, p, mix(30., -55., ligg), mix(MADRASS + 46., MADRASS + 14., ligg));
    // inte helt platt: huvudet ligger lite högre, på kudden (82°, som i riggsidornas lägg-sig)
    fig.ligg = LIGG * ligg; fig.vat = [mix(46. * sjunk, 36., ligg), -64. * ligg];
    let n = nalle_sang(s);
    fig.hand = om_nallen(&fig, n);
    fig
}
pub fn nalle_sang(s: f64) -> P2 { [512., mix(742., 700., e(s, 5.6, 7.1))] }
/// täcket: 0 vid fotändan, 1 uppdraget till hakan
pub fn tacket(s: f64) -> f64 { e(s, 7.5, 8.8) }

/// klippen i manusordning: (ord, längd). 8 är två klipp: grisen ensam, sedan båda.
pub const KLIPP: [(&str, f64); 10] = [("1 tvättar sig", 7.2), ("2 dricker", 8.8), ("3 badar", 8.2), ("4 plaskar", 9.4), ("5 torkar sig", 11.2), ("6 borstar", 8.4), ("7 kramar", 9.4), ("8 läser (grisen)", 9.), ("8 läser (båda)", 8.), ("9 blundar", 11.)];
/// (klippets nummer, tiden i klippet)
pub fn klipp(t: f64) -> (usize, f64) { let mut a = 0.; for (i, (_, d)) in KLIPP.iter().enumerate() { if t < a + d { return (i, t - a); } a += d; } (KLIPP.len() - 1, KLIPP[KLIPP.len() - 1].1 - 1e-3) }
pub fn start(n: usize) -> f64 { KLIPP[..n].iter().map(|k| k.1).sum() }
/// kaninen (eller grisen, klipp 7) i klippet
pub fn fig(n: usize, s: f64) -> Fig { match n { 0 => tvattar(s), 1 => dricker(s), 2 => badar(s), 3 => plaskar(s), 4 => torkar(s), 5 => borstar(s), 6 => kramar(s), 7 => grisen_laser(s).gris, 8 => de_laser(s).0, _ => blundar(s) } }

#[cfg(test)]
mod test {
    use super::*;
    /// inget hoppar mellan två bildrutor, och varje sak är där den ska när något når fram till den
    #[test]
    fn mjukt_och_pa_plats() {
        let mut fel = vec![];
        for (n, (ord, d)) in KLIPP.iter().enumerate() {
            let tal = |s: f64| { let q = fig(n, s); let ([a, b], v0) = q.tass(0); let ([c, d], v1) = q.tass(1); let p = &q.p;
                [("x", q.x, 26.), ("y", q.y + K * p.lyft, 46.), ("tass v x", a, 60.), ("tass v y", b, 60.), ("tass h x", c, 60.), ("tass h y", d, 60.), ("arm v", v0, 26.), ("arm h", v1, 26.),
                    ("luta", q.f.luta + p.luta, 3.), ("boj", p.boj, 4.6), ("strack", q.f.strack + p.strack, 0.04), ("rikt", p.rikt, 0.12), ("ligg", q.ligg, 0.05), ("ora", q.vat[0] + p.oron[0], 46.)] };
            for i in 1..(d * 30.) as usize { let s = i as f64 / 30.;
                if (n == 2 && (s - NARA[0]).abs() < 0.04) || (n == 3 && (s - NARA[1]).abs() < 0.04) { continue; }   // bildklippen i badet
                for (a, b) in tal(s - 1. / 30.).iter().zip(tal(s)) { let d = if b.0.starts_with("arm") { ((a.1 - b.1 + 540.).rem_euclid(360.) - 180.).abs() } else { (a.1 - b.1).abs() }; if d > b.2 { fel.push(format!("{ord} {s:.2} {}: {:.2} -> {:.2}", b.0, a.1, b.1)); } } }
        }
        // hoppet i och ur badet: fötterna (±95 px) är över kanten när de passerar badkarets vänstra ände
        for (n, (t0, d)) in [(2, HOPP_IN), (3, HOPP_UR)] { for i in 0..=60 { let q = fig(n, t0 + d * i as f64 / 60.);
            let ande = TX - 500. * TS;
            if q.x - 95. < ande && q.x + 95. > ande && q.y > KANT { fel.push(format!("fötterna genom badkarets ände, klipp {n}: x {:.0} y {:.0}", q.x, q.y)); } } }
        assert!(fel.is_empty(), "{}", fel.join("\n"));
    }
}
