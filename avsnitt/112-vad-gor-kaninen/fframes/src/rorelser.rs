//! Rörelserna: var figurerna och sakerna är i varje klipp (ett per ord). Bara tal, ingen ritning (video.rs ritar).
//! Varje funktion får två tider: s = var i händelsen vi är (film.rs håller den stilla medan Malin pratar och barnet gissar) och
//! u = filmens tid, som andningen, gnuggandet, blicken och allt annat som ska fortsätta går efter.
//! Världen i varje klipp: x fritt, marken på y 900, 1 px = 1 px i bild vid zoom 1. Riggpunkter ([x, y] i figurens 1024-ruta) flyttas till
//! världen med `Fig::varld`. En tass framför kroppen (`Hand`) ritas av scenen, ovanpå saken den håller, och riggens egen arm göms.
use crate::film::{BLAD, KLUNK, SLAG};
use kritan::{ella_ror::fard, rigg::{Ansikte, Pose, Rigg, StegTal, kl, liv, mix, mix2, mjuk, vink}};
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
    Hand { mal: mix2(runt, mal.mal, e(k, 0.35, 1.)), rikt, k: (k / 0.15).min(1.) }   // in ur vilan, så att armen framför kroppen tonas in (armar i video.rs)
}
pub fn hmix(a: Hand, b: Hand, k: f64) -> Hand { Hand { mal: mix2(a.mal, b.mal, k), rikt: mix(a.rikt, b.rikt, k), k: mix(a.k, b.k, k) } }

#[derive(Clone)]
pub struct Fig { pub gris: bool, pub f: Ansikte, pub p: Pose, pub x: f64, pub y: f64, pub hand: [Hand; 2],
    /// 0 står, 1 ligger på sidan med huvudet åt vänster
    pub ligg: f64,
    /// öronen är våta och hänger utåt (grader)
    pub vat: P2, pub tand: f64,
    /// nallen i famnen eller under armen: mitten i världen och lutningen
    pub nalle: Option<(P2, f64)> }
impl Fig {
    pub fn ny(f: Ansikte, p: Pose, x: f64, y: f64) -> Self { Self { gris: false, f, p, x, y, hand: [Hand::default(); 2], ligg: 0., vat: [0.; 2], tand: 0., nalle: None } }
    pub fn rigg(&self) -> &'static Rigg { if self.gris { &GRIS } else { &KANIN } }
    pub fn fot(&self) -> f64 { self.rigg().fotter }
    /// figurens ruta → världen, utan figurens egen lutning (det som ligger utanför ritningen i kritan)
    pub fn plats(&self) -> M {
        let bas = mul(mul(fl(self.x, self.y), sk(K, K)), fl(-512., -self.fot()));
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
    /// riktningen (`Hand::rikt`) från axeln till målet: armens rot hamnar vid axeln
    pub fn fran_axeln(&self, i: usize, mal: P2) -> f64 { let a = self.arm(i).0; let g = (mal[1] - a[1]).atan2(mal[0] - a[0]).to_degrees(); if i == 0 { -g } else { g - 180. } }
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

pub fn utt(n: &str) -> Ansikte { let mut f = kritan::kanel::ny_uttryck(&KANIN, n); f.armar = [8., 8.]; f }
pub fn bl(a: &Ansikte, b: &Ansikte, k: f64) -> Ansikte { if k <= 0. { a.clone() } else if k >= 1. { b.clone() } else { KANIN.blanda(a, b, k) } }
/// ansiktet genom en lista [(från s, uttryck)]: varje byte tar 0,15 s, så att inget blir stående halvvägs
fn ansikten(s: f64, l: &[(f64, &str)]) -> Ansikte { l.iter().skip(1).fold(utt(l[0].1), |f, (a, n)| bl(&f, &utt(n), e(s, *a, a + 0.15))) }
fn p0() -> Pose { KANIN.pose0() }
fn huk(p: &mut Pose, k: f64) { p.strack -= 0.08 * k; p.bred += 0.05 * k; }
/// Skarven mellan två rörelser: från a till b (samma figur). En tass som bara den ena styr går till eller från riggens egen arm.
pub fn bland(a: &Fig, b: &Fig, k: f64) -> Fig {
    if k <= 0. { return a.clone(); } else if k >= 1. { return b.clone(); }
    let r = a.rigg();
    let h = |i: usize| { let (x, y) = (a.hand[i], b.hand[i]);
        if y.k == 0. { Hand { k: x.k * (1. - k), ..x } } else if x.k == 0. { Hand { k: y.k * k, ..y } } else { hmix(x, y, k) } };
    Fig { gris: a.gris, f: r.blanda(&a.f, &b.f, k), p: r.blanda_rak(&a.p, &b.p, k), x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), hand: [h(0), h(1)],
        ligg: mix(a.ligg, b.ligg, k), vat: mix2(a.vat, b.vat, k), tand: mix(a.tand, b.tand, k),
        nalle: match (a.nalle, b.nalle) { (Some(p), Some(q)) => Some((mix2(p.0, q.0, k), mix(p.1, q.1, k))), (p, q) => q.or(p) } }
}
/// Går från x0 till x1 på d s, 130 px per steg (figur 0,7), med mjuk start och mjukt stopp
pub fn gar(s: f64, x0: f64, x1: f64, d: f64, u: f64) -> Fig {
    let x = fard(s, x0, x1, d, 0.4, 0.4);
    let (n, amp) = ((x - x0).abs() / STEG, e(s, 0., 0.4) * (1. - e(s, d - 0.4, d - 0.03)));
    let (f, mut p) = KANIN.steg(n * 0.4167, amp, (x1 - x0).signum() * e(s, 0., 0.7) * (1. - e(s, d - 0.5, d - 0.03)), (n * 2.).sin(), &StegTal { luta: 4., boj: true });
    p.svans = 8. * (n * PI).sin() * amp;
    p = liv(&f, &p, u);
    Fig::ny(Ansikte { armar: [8.; 2], ..f }, p, x, MARK)
}
pub const STEG: f64 = 130.;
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
pub const VID_HF: f64 = HX - 38.;
/// handfatets bild → världen
pub fn vid_hf() -> M { mul(mul(fl(HX, MARK), sk(HF, HF)), fl(-401., -772.)) }
pub fn tvattar(s: f64, u: f64) -> Fig {
    let (inn, skolj, upp) = (e(s, 0.3, 0.9), e(s, 3.5, 4.0), e(s, 4.9, 5.5));
    let mut f = ansikten(s, &[(0., "glad"), (5.4, "jatteglad"), (6.5, "glad")]);
    let mut p = liv(&f, &p0(), u);
    let ner = inn * (1. - upp);
    f.titt = [mix(1., 7., skolj) * ner, 7. * ner]; p.upp = -0.25 * ner + 0.45 * upp; p.rikt = 0.22 * skolj * (1. - upp);
    let g = sv(1.7, u) * (stund(s, 0.9, 3.6, 0.4) + 0.5 * stund(s, 3.8, 4.9, 0.3));
    p.boj = 0.9 * g * ner + 2.5 * skolj * (1. - upp); p.oron = [2. * g, -2. * g]; p.strack += 0.02 * upp;
    let gnugga = [hand(462. + 17. * g, 508. - 6. * g, -348., 1.), hand(562. + 17. * g, 508. + 6. * g, -348., 1.)];
    let visa = [hand(388., 498. + 3. * sv(0.6, u), -278., 1.), hand(636., 498. + 3. * sv(0.6, u), -278., 1.)];
    let mut fig = Fig::ny(f, p, VID_HF + 16. * skolj * (1. - upp), MARK);
    let under = [(-46., -350.), (22., -288.)].map(|(dx, rikt)| { let q = fig.nar([PIP[0] + dx + 6. * g, LAPP - 34.]); hand(q[0], q[1], rikt, 1.) });
    // tassarna är nere igen innan kaninen börjar gå: gångens armar ritas av riggen, och två par armar syns annars samtidigt
    fig.hand = std::array::from_fn(|i| { let h = hmix(hmix(gnugga[i], under[i], skolj), visa[i], upp); if s < 6. { Hand { k: inn, ..h } } else { sving(&fig, i, h, 1. - e(s, 6.2, 6.95)) } });
    fig
}
/// skummet på tassarna 0–1
pub fn tvatt_skum(s: f64) -> f64 { e(s, 1.0, 3.2) * (1. - e(s, 3.9, 4.8)) }

// ---- 2 dricker ----
pub const DX: f64 = 60.;
pub const FS: f64 = 0.19;   // flaskan 163 px hög
pub const PALL: (f64, P2) = (0.362, [-455., MARK - 547. * 0.362]);   // skala, bildens hörn
pub const PALLTOPP: f64 = MARK - 543. * 0.362;
/// kaninen håller i flaskan (annars står den på pallen, bakom armen)
pub fn haller_flaskan(s: f64) -> bool { (1.0..7.2).contains(&s) }
/// flaskan: bottnens mitt i världen, lutning, hur tom den är. När kaninen dricker sitter nappen i munnen och flaskan lutar, mer ju tommare den är
pub fn flaska(s: f64, u: f64) -> (P2, f64, f64) {
    let tom: f64 = KLUNK.iter().map(|t| e(u, *t, t + 0.5) / KLUNK.len() as f64).sum();
    let klunk: f64 = KLUNK.iter().map(|t| stund(u, *t, t + 0.55, 0.25)).sum();
    let v = (mix(42., 66., tom) + 3. * klunk) * e(s, 1.3, 1.95) * (1. - e(s, 4.35, 4.95));
    let fig = dricker_kropp(s, u);
    let m = pa(fig.plats(), pa(fig.grupp(), pa(fig.ansikte(), MUN_FLASKA)));
    let d = pa(vr(v), [0., (855. - NAPP) * FS]);
    let (sta, mun, visa) = ([-247., PALLTOPP], [m[0] + d[0], m[1] + d[1]], [-236., 649.]);
    let (a, b, c) = (e(s, 1.0, 1.85), e(s, 4.4, 5.2), e(s, 6.5, 7.2));
    let mut q = mix2(mix2(mix2(sta, mun, a), visa, b), sta, c);
    q[1] -= 46. * (PI * a).sin() + 34. * (PI * b).sin() + 16. * (PI * c).sin();
    (q, v - 6. * stund(s, 4.9, 6.8, 0.5) * sv(0.5, u - 5.2).max(0.), tom)
}
/// munnen runt nappen, och så långt ner på nappen (bildens y) som munnen når
const MUN_FLASKA: P2 = [512., 468.]; const NAPP: f64 = 48.;
fn dricker_kropp(s: f64, u: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (2.1, "mums"), (4.25, "glad"), (5.1, "jatteglad"), (6.4, "glad"), (7.5, "jatteglad")]);
    let mut p = liv(&f, &p0(), u);
    let ser = stund(s, -1., 1.4, 0.4);
    f.titt = mix2(f.titt, [-11., 3.], ser); p.rikt = -0.3 * ser - 0.25 * stund(s, 4.7, 7.2, 0.4);
    // huvudet bakåt och munnen öppen runt nappen
    let dr = stund(s, 1.6, 4.55, 0.35);
    p.upp = 0.8 * dr; p.luta += 2.5 * dr;
    f.mun = std::array::from_fn(|i| mix(f.mun[i], [21., 16., 0.95, 459.][i], dr)); f.streck *= 1. - dr;
    let klunk: f64 = KLUNK.iter().map(|t| stund(u, *t, t + 0.55, 0.25)).sum();
    p.strack -= 0.016 * klunk; p.bred += 0.012 * klunk; p.oron = [5. * klunk; 2]; p.nick = [0.18 * klunk * dr, 0.];
    Fig::ny(f, p, DX, MARK)
}
pub fn dricker(s: f64, u: f64) -> Fig {
    let mut fig = dricker_kropp(s, u);
    let (q, lut, _) = flaska(s, u);
    // en punkt på flaskan: ox från mitten, h upp från botten, i flaskans egen lutning
    let grepp = |ox: f64, h: f64| { let d = pa(vr(lut), [ox, -h * 857. * FS]); fig.nar([q[0] + d[0], q[1] + d[1]]) };
    let (a, b) = (e(s, 1.0, 1.85), e(s, 4.4, 5.2));
    let dk = a * (1. - b);
    let v = grepp(mix(24., -4., dk), mix(0.4, 0.14, dk));   // vänster tass under bottnen när den dricker, på sidan annars
    let ner = 1. - e(s, 8.05, 8.5);   // tassarna är nere innan kaninen går
    let mage = 13. * sv(1.5, u);
    let k2 = e(s, 7.45, 7.9);
    let vh = hand(v[0], v[1], mix(mix(mix(-178., (fig.fran_axeln(0, v) + 180.).rem_euclid(360.) - 540., a), -224., b), -180., e(s, 6.5, 7.2)), 1.);
    let h = grepp(40., 0.5);
    fig.hand = [if s < 7.45 { Hand { k: e(s, 0.35, 0.95) * (1. - e(s, 7.2, 7.45)), ..vh } } else { sving(&fig, 0, hand(402., 650. + mage, 0., 1.), k2 * ner) }, if s < 6. { hand(h[0], h[1], -26., e(s, 1.4, 1.95) * (1. - e(s, 4.3, 4.8))) } else { sving(&fig, 1, hand(620., 650. - mage, 0., 1.), k2 * ner) }];
    fig
}

// ---- 3 badar, 4 plaskar ----
/// badkaret (blått med kran): mitten, skalan, kantens överkant (bildens 240, fötterna 660)
pub const TX: f64 = 150.; pub const TS: f64 = 0.66; pub const KANT: f64 = MARK - (660. - 240.) * TS;
const IKAR: P2 = [90., 888.];
/// klippet till närbilden i badet, och tillbaka till helbilden
pub const NARA: P2 = [2.35, 6.05];
pub const BREDVID: P2 = [-400., MARK];
pub const HOPP_IN: (f64, f64) = (0.9, 1.15);
fn pa_kanten(fig: &Fig, x: f64) -> Hand { let q = fig.nar([x, KANT + 14.]); hand(q[0], q[1], -84., 1.) }
pub fn badar(s: f64, u: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (0.9, "jatteglad"), (2.6, "glad"), (3.5, "fnissig"), (4.7, "nyfiken"), (5.75, "jatteglad"), (6.6, "stolt"), (6.9, "jatteglad")]);
    let mut p = liv(&f, &p0(), u);
    let ser = stund(s, -1., 0.9, 0.3);
    f.titt = mix2(f.titt, [11., 1.], ser); p.rikt = 0.35 * stund(s, -1., 2.1, 0.4);
    let mut q = hopp(s, HOPP_IN.0, HOPP_IN.1, BREDVID, IKAR, 335., &mut p);
    if s < NARA[0] { p.armar = p.armar.map(|v| v + 45. * e(s, 1.6, 1.95)); }
    let sjunk = stund(s, 4.75, 5.95, 0.5);
    q[1] += 100. * sjunk + 5. * sv(0.45, u) * e(s, 2.2, 3.);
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

pub const HOPP_UR: (f64, f64) = (6.5, 1.15);
/// kaninen är i badkaret (bakom kanten): byter mitt i hoppet, när den är högt över kanten och inte rör den
pub fn i_karet(n: usize, s: f64) -> bool { match n { 2 => s > HOPP_IN.0 + 0.5 * HOPP_IN.1, 3 => s < HOPP_UR.0 + 0.5 * HOPP_UR.1, _ => false } }
pub fn plaskar(s: f64, u: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (0.6, "jatteglad"), (3.0, "glad"), (3.35, "jatteglad"), (3.75, "forvanad"), (4.5, "fnissig"), (5.6, "glad"), (7.75, "fnissig"), (8.6, "glad")]);
    let mut p = liv(&f, &p0(), u);
    let slag: f64 = SLAG.iter().map(|(t, _)| stund(u, t - 0.08, t + 0.24, 0.14)).sum();
    p.strack -= 0.02 * slag; p.bred += 0.014 * slag;
    let upp = stund(s, 3.75, 5.2, 0.3);
    p.upp = 0.8 * upp; f.titt = mix2(f.titt, [0., -6.], upp);
    let nick = stund(s, 5.05, 5.5, 0.2);
    p.nick = [0.7 * nick, 0.5 * nick]; p.luta += 3. * nick;
    let mut q = hopp(s, HOPP_UR.0, HOPP_UR.1, IKAR, BREDVID, 335., &mut p);
    if s > NARA[1] { p.armar = p.armar.map(|v| v + 45. * (1. - e(s, 6.7, 7.1))); }
    p.rikt = -0.35 * stund(s, 6.1, 7.6, 0.3);
    q[1] += 5. * sv(0.45, u) * (1. - e(s, 6.0, 6.4));
    let ruska = stund(s, 7.95, 9.0, 0.22);   // skakar av sig vattnet: kroppen vickar från fötterna, öronen släpar efter
    p.boj += 4.5 * ruska * sv(3.6, u); p.skak = [0.5 * ruska * sv(3.6, u - 0.03), 0.6 * ruska * sv(3.6, u - 0.07)];
    let v = 13. * ruska * sv(3.6, u - 0.07); p.oron = [p.oron[0] + v, p.oron[1] - v];
    let mut fig = Fig::ny(f, p, q[0], q[1]);
    let tass = |i: usize| {
        // upp före slaget, ner i vattnet på slaget
        let (mut h, mut n) = (0., 0.);
        for &(t, j) in SLAG.iter() { if j == i || j == 2 { h += e(u, t - 0.36, t - 0.14) * (1. - e(u, t - 0.13, t)); n += stund(u, t - 0.05, t + 0.3, 0.12); } }
        let y = KANT - 30. - 66. * h + 16. * n;
        let r = fig.nar([fig.x + if i == 0 { -104. } else { 84. }, y]);
        hand(r[0], r[1], -20. + 35. * h - 30. * n, if s < NARA[1] { 1. } else { 0. })
    };
    let h = [tass(0), tass(1)];
    fig.hand = h; fig.vat = [mix(0., 34., e(s, 6.6, 7.4)); 2];
    fig
}
/// badankan: bottnens mitt, lutning och tryck; true = på huvudet (ritas framför allt)
pub fn ankan(s: f64, u: f64) -> (P2, f64, f64, bool) {
    let vatten = [252., KANT + 8. + 60. * (1. - e(s, 0.25, 0.8)) + 5. * sv(0.8, u)];
    let vag: f64 = SLAG.iter().map(|(t, _)| stund(u, *t, t + 0.5, 0.2)).sum();
    let ner = [vatten[0], vatten[1] - 10. * vag];
    let huvud = plaskar(s, u).varld([505., 208. + plaskar(s, u).lyft(208.)]);
    let (a, b) = (kl(0., 1., (s - 3.42) / 0.75), kl(0., 1., (s - 5.3) / 0.7));
    let q = mix2(mix2(ner, huvud, mjuk(a)), ner, mjuk(b));
    let luft = 4. * (a * (1. - a) + b * (1. - b));
    let land = stund(s, 4.13, 4.45, 0.12) + 0.6 * stund(s, 5.96, 6.26, 0.12);
    ([q[0], q[1] - 120. * luft], 5. * sv(0.8, u + 0.3) * (1. - e(s, 3.4, 3.7) + e(s, 6., 6.2)) + 10. * vag * (1. - e(s, 3.3, 3.5)) * sv(1.1, u) - 14. * (a * (1. - a) - b * (1. - b)) * 4., 0.09 * land, a > 0.2 && b < 0.8)   // byter lager när den är ovanför skummet
}

// ---- 5 torkar sig ----
const TOX: f64 = -400.;
pub const KNOPP: P2 = [-128., KANT + 20.];
pub const HS: f64 = 0.24;   // handduken 230 px hög
/// handdukens flyttar (från, till): magen, vänster kind, vänster öra, höger kind (tassarna byter mitt för ansiktet), höger öra, tillbaka på kanten
const TO: [P2; 6] = [[1.0, 1.7], [3.5, 4.0], [4.75, 5.25], [6.6, 7.2], [7.85, 8.35], [9.45, 10.3]];
/// örat är torrt och ploppar upp
pub const PLOPP: P2 = [6.4, 9.25];
/// kaninen håller i handduken (annars hänger den på kanten, bakom armen)
pub fn haller_duken(s: f64) -> bool { (TO[0][0]..TO[5][1]).contains(&s) }
fn to(s: f64, i: usize) -> f64 { e(s, TO[i][0], TO[i][1]) }
/// handduken: fästet uppe (bildens 269, 90) i världen, lutning, höjdens skala (hopkramad), släp i sidled (skevning)
pub fn handduk(s: f64, u: f64) -> (P2, f64, f64, f64) {
    let fig = torkar_kropp(s, u);
    let r = |x: f64, y: f64| fig.varld([x, y + fig.p.sank]);
    let g = sv(0.95, u);
    let mage = r(512. + 34. * g, 556.);
    let kind = |sida: f64| r(512. + sida * (158. + 6. * g), 398. + 12. * sv(1.9, u));
    // det våta örat hänger ner längs huvudet: handduken är vid kinden, inte uppe i luften
    let ora = |sida: f64| r(506. + sida * ORA[0], ORA[1] + 10. * sv(1.7, u));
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
fn torkar_kropp(s: f64, u: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (1.6, "jatteglad"), (3.4, "glad"), (4.0, "mallig"), (4.7, "glad"), (PLOPP[0], "jatteglad"), (PLOPP[0] + 0.3, "glad"), (7.2, "mallig"), (7.8, "glad"), (PLOPP[1] + 0.1, "mallig")]);
    let mut p = liv(&f, &p0(), u);
    let (ser, o0, o1) = (stund(s, -1., 1.2, 0.3), stund(s, TO[2][0], PLOPP[0] + 0.2, 0.4), stund(s, TO[4][0], PLOPP[1] + 0.15, 0.4));
    f.titt = mix2(f.titt, [11., 2.], ser); f.titt[0] += 9. * (o1 - o0);
    p.rikt = 0.3 * ser + 0.3 * (o1 - o0) + 0.2 * (stund(s, 7.0, 7.9, 0.3) - stund(s, 3.6, 4.7, 0.3));
    p.boj = 1.6 * sv(0.95, u) * stund(s, 1.7, 3.6, 0.3); p.upp = 0.3 * e(s, PLOPP[1] + 0.15, PLOPP[1] + 0.45);
    // ett öra i taget: hänger vått, viks ner mot kinden i handduken, ploppar upp när det är torrt
    let plopp = |t0: f64| { let q = (s - t0).max(0.); if q == 0. { 1. } else { (-7. * q).exp() * (2. * PI * 1.7 * q).cos() } };
    let i_duk = [0, 1].map(|i| e(s, TO[2 * i + 2][0] - 0.1, TO[2 * i + 2][1]) * (1. - e(s, PLOPP[i] - 0.35, PLOPP[i] - 0.05)));   // släpper strax före ploppet
    let vat = [plopp(PLOPP[0]) * (60. + 28. * i_duk[0]), plopp(PLOPP[1]) * (60. + 28. * i_duk[1])];
    p.oron = [p.oron[0] + plopp(PLOPP[0]) * (30. + 46. * i_duk[0]), p.oron[1] + plopp(PLOPP[1]) * (30. + 46. * i_duk[1])];
    Fig { vat, ..Fig::ny(f, p, TOX, MARK) }
}
pub fn torkar(s: f64, u: f64) -> Fig {
    let mut fig = torkar_kropp(s, u);
    let (q, _, h, _) = handduk(s, u);
    let pa_duk = |dx: f64, d: f64| fig.nar([q[0] + dx, q[1] + d * h]);
    let hang = 1. - e(s, TO[0][0], TO[0][0] + 0.6) * (1. - to(s, 5));   // på badkarets kant når tassen handdukens topp
    let en = stund(s, TO[2][0], TO[3][0] + 0.2, 0.4) + stund(s, TO[4][0], TO[5][0] + 0.4, 0.4);   // en tass håller den om örat
    let ut = mix(mix(26., 50., stund(s, 1.1, 3.7, 0.5)), 4., en);
    let pa = [pa_duk(-ut, 96.), pa_duk(mix(ut, 0., hang), mix(96., 17., hang))];
    // Tassen som inte har handduken vilar på magen: ingen arm svänger genom luften till och från sidan mitt i klippet.
    let vila = |sida: f64| [506. + sida * 64., 652. + 3. * sv(0.5, u + 0.3 * sida)];
    // höger tass hämtar handduken, vänster har den från magen till vänster öra, höger tar över mitt för ansiktet
    let (v, hg) = (1. - e(s, 6.85, 7.15), 1. - e(s, TO[1][0], TO[1][0] + 0.4) + e(s, 6.7, 7.0));
    // armens riktning räknad från axeln: utåt (−160) → ner (−90) → inåt över magen (−19) → upp mot kinden (80; flackare än så sticker roten ut utanför kroppen) → upp och lite utåt till örat (112, så att roten stannar i kroppen)
    let rv = mix(mix(mix(-19., 80., to(s, 1)), 112., to(s, 2)), -19., e(s, 6.85, 7.15));
    // på väg tillbaka till kanten pekar armen från axeln hela vägen
    let rh = mix(mix(mix(mix(-160., -19., to(s, 0)), 80., e(s, 6.75, 7.2)), 112., to(s, 4)), fig.fran_axeln(1, pa[1]).rem_euclid(360.).max(112.), e(s, TO[5][0] - 0.25, TO[5][0]));
    // höger arm har gått ett helt varv när handduken hänger igen, bytet syns inte
    let rh = if s >= TO[5][1] + 0.1 { rh - 360. } else { rh };
    let (kv, kh) = (e(s, 1.2, 1.85) * (1. - e(s, 9.5, 10.1)), e(s, 0.3, 0.95) * (1. - e(s, 10.5, 10.9)));
    fig.hand = [sving(&fig, 0, Hand { mal: mix2(vila(-1.), pa[0], v), rikt: rv, k: 1. }, kv), Hand { mal: mix2(vila(1.), pa[1], hg), rikt: rh, k: kh }];
    fig
}
/// fluffet på öronen 0–1
pub fn fluff(s: f64) -> P2 { [e(s, PLOPP[0], PLOPP[0] + 0.12), e(s, PLOPP[1], PLOPP[1] + 0.12)] }

// ---- 6 borstar ----
pub const BS: f64 = 0.17;   // tandborsten, 149 px lång
pub const MUGG: P2 = [HX - 150., LAPP + 8.];
const MUN: P2 = [512., 470.];
/// där tassen håller borsten, x i borstens bild (borsthuvudet på 115, skaftets ände på 876)
pub const GREPP: f64 = 620.;
/// borsten: greppet i världen och vinkeln (−90 = i muggen, borsthuvudet uppåt; −20 = i munnen)
pub fn borste(s: f64, u: f64) -> (P2, f64) {
    let fig = borstar_kropp(s, u);
    let i_mugg = [MUGG[0] + 4., MUGG[1] - 88. - (700. - GREPP) * BS];
    let (a, b) = (e(s, 0.95, 1.7), e(s, 6.3, 7.0));
    let gn = stund(s, 1.75, 3.35, 0.2) + stund(s, 4.75, 6.25, 0.2);
    let v = -20. + 3. * gn * sv(2.3, u);
    let mun = pa(fig.plats(), pa(fig.grupp(), pa(fig.ansikte(), [MUN[0] + 26. + 20. * gn * sv(2.3, u), MUN[1] + 6.])));
    let d = pa(vr(v), [(GREPP - 115.) * BS, -40. * BS]);
    let i_mun = [mun[0] - d[0], mun[1] - d[1]];
    let mut q = mix2(mix2(i_mugg, i_mun, a), i_mugg, b);
    q[1] -= 60. * ((PI * a).sin() + (PI * b).sin());
    (q, mix(mix(-88., v, e(s, 1.1, 1.7)), -88., e(s, 6.3, 6.85)))
}
fn borstar_kropp(s: f64, u: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (2.0, "jatteglad"), (3.35, "forvanad"), (3.75, "glad"), (4.75, "jatteglad"), (6.3, "glad"), (7.1, "jatteglad")]);
    let tand = stund(s, 1.6, 6.4, 0.15) + e(s, 7.1, 7.25);
    // tandmunnen: bred och platt upptill (tänderna ritas i den)
    let bred = e(s, 7.1, 7.25);
    f.mun = std::array::from_fn(|i| mix(f.mun[i], [mix(30., 42., bred), mix(17., 23., bred), 0.95, 455.][i], tand)); f.streck *= 1. - tand;
    let mut p = liv(&f, &p0(), u);
    let ser = stund(s, -1., 1.2, 0.3);
    f.titt = mix2(f.titt, [-10., 5.], ser); p.rikt = -0.25 * ser; p.upp = 0.35 * e(s, 7.1, 7.4);
    if s > 3.7 && s < 4.8 { (f, p) = KANIN.skaka_huvud(&f, &p, s - 3.7, 1.1, 1.5); f.titt[1] = 0.; }
    Fig { tand, ..Fig::ny(f, p, VID_HF, MARK) }
}
pub fn borstar(s: f64, u: f64) -> Fig {
    let mut fig = borstar_kropp(s, u);
    let r = fig.nar(borste(s, u).0);
    fig.hand[0] = hand(r[0], r[1], mix(mix(-295., -346., e(s, 0.95, 1.7)), -295., e(s, 6.3, 7.0)), e(s, 0.3, 0.9) * (1. - e(s, 7.05, 7.5)));
    fig
}
pub fn borst_skum(s: f64) -> f64 { e(s, 1.9, 3.2) * (1. - e(s, 6.5, 7.0)) }

// ---- 7 kramar ----
pub const NS: f64 = 0.4;   // nallen i riggpx, 217 px hög i världen
pub const KX: f64 = -150.;
/// nallen: mitten i världen och lutningen. Den lyfts från golvet upp i famnen, och bärs sedan under armen vid sidan, hela tiden framför kroppen
pub fn nallen(fig: &Fig, s: f64) -> (P2, f64) {
    let (a, b) = (e(s, 1.3, 2.1), e(s, 5.7, 6.5));
    let i_famn = fig.varld([mix(530., 806., b), mix(655., 636., b) - 16. * (PI * b).sin()]);
    let mut q = mix2([152., MARK - 0.5 * 777. * NS * K], i_famn, a);
    q[1] -= 34. * (PI * a).sin();
    (q, -7. * a * (1. - b) + 8. * b + a * (fig.p.luta + fig.f.luta))
}
pub fn kramar(s: f64, u: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "forvanad"), (0.35, "jatteglad"), (0.9, "glad"), (2.1, "jatteglad"), (5.5, "glad")]);
    let mut p = p0();
    let (ser, tar, kram) = (stund(s, -1., 1.3, 0.3), stund(s, 0.7, 1.95, 0.45), stund(s, 2.1, 5.6, 0.5));
    f.titt = mix2(f.titt, [11., 5.], ser); p.rikt = 0.45 * ser + 0.3 * kram;
    huk(&mut p, 1.3 * tar); p.luta += 9. * tar; p.boj += 3. * tar;
    // kinden mot nallens huvud och en lugn vaggning
    p.nick = [0.55 * kram, 0.4 * kram]; p.boj += kram * (1.5 + 2.6 * sv(0.42, u)); p.luta += kram * 1.2 * sv(0.42, u);
    p.oron = [5. * kram; 2]; p.strack += 0.01 * (1. - (2. * PI * u / 3.6).cos()) * kram; p.rikt += 0.3 * stund(s, 6.0, 6.9, 0.3);
    let mut fig = Fig::ny(f, p, KX, MARK);
    fig.nalle = Some(nallen(&fig, s));
    med_nallen(&mut fig, s);
    fig
}
/// tassarna på nallen (s som i kramar: 6,9 = under armen)
fn med_nallen(fig: &mut Fig, s: f64) {
    let (q, v) = fig.nalle.expect("nallen");
    // tassens plats på nallen (nallens riggpx från mitten)
    let pa_nallen = |x: f64, y: f64| { let d = pa(vr(v), [x * K, y * K]); fig.nar([q[0] + d[0], q[1] + d[1]]) };
    let (a, b) = (e(s, 1.3, 2.1), e(s, 5.7, 6.5));
    let (l, h) = (pa_nallen(-84., 36.), pa_nallen(mix(mix(-66., 84., a), 4., b), mix(mix(-62., 36., a) + 110. * (PI * a).sin(), 34., b) + 60. * (PI * b).sin()));
    fig.hand = [hand(l[0], l[1], -14., e(s, 1.5, 2.1) * (1. - e(s, 5.55, 5.95))), hand(h[0], h[1], mix(mix(-138., -14., a), -172., b), e(s, 0.7, 1.25))];
}
/// går eller står med nallen: famn 0 under armen (som kramar slutar), 1 i famnen (som de_laser börjar)
pub fn bar(mut fig: Fig, famn: f64) -> Fig {
    fig.nalle = Some(nallen(&fig, 6.9));
    med_nallen(&mut fig, 6.9);
    if famn > 0. {
        let (a, v) = fig.nalle.unwrap();
        let n = [512., 690.]; let mut q = mix2(a, fig.varld(n), famn); q[1] -= 14. * (PI * famn).sin();
        fig.nalle = Some((q, v * (1. - famn)));
        let h = om_nallen(&fig, n);
        fig.hand = [Hand { k: famn, ..h[0] }, hmix(fig.hand[1], h[1], famn)];
    }
    fig
}

// ---- 8 grisen läser, kaninen läser också ----
pub const KUDDE: f64 = 1000.; pub const SITS: f64 = MARK - 150.;
const GX: f64 = 235.; /// kaninen bredvid kudden
pub const LX: f64 = -690.; const KAX: f64 = -225.;
pub const BOK: f64 = 0.43;   // den öppna boken (ca 1000 px bred i egna px) i riggpx
fn sitt(r: &Rigg) -> Pose { let mut p = r.pose("sitter"); p.armar = [0.; 2]; p }
/// boken i grisens ruta: mitten och lutning. mellan: 0 framför grisen, 1 mellan dem
fn boken(mellan: f64, sankt: f64, u: f64) -> (P2, f64) { ([mix(512., 418., mellan), 764. + 12. * sankt + 2. * sv(0.4, u)], mix(0., -5., mellan) + 1.2 * sv(0.3, u)) }
/// bladet som vänds just nu: 0–1 på väg från vänster till höger (för oss), 0 när inget vänds
fn blad(u: f64) -> f64 { BLAD.iter().find(|t| u >= **t && u < **t + 1.2).map_or(0., |t| e(u, *t, t + 1.2)) }
pub struct Las { pub gris: Fig, pub bok: (P2, f64), pub blad: f64 }
fn las(u: f64, mut f: Ansikte, mut p: Pose, bok: (P2, f64), blad: f64, vinkar: f64) -> Las {
    p = liv(&f, &p, u); f.armar = [8.; 2];
    let ([bx, by], v) = bok;
    let hb = 1000. * BOK / 2.;
    let mut fig = Fig { gris: true, ..Fig::ny(f, p, GX, SITS) };
    let y = |q: f64| q - fig.lyft(582.) + fig.p.sank;   // boken sitter i grisens ruta, tassen flyttas inte av andningen
    let kant = |sida: f64, d: f64| { let q = pa(vr(v), [sida * (hb - 8.), d]); [bx + q[0], by + q[1]] };
    let (mut l, h) = (kant(-1., 6.), kant(1., 6.));
    // tassen vid bladet följer med det en bit
    { let m = (PI * blad).sin(); l[0] += 60. * m; l[1] -= 70. * m; }
    fig.hand = [hand(l[0], y(l[1]), -68. + 40. * (PI * blad).sin(), 1. - vinkar), hand(h[0], y(h[1]), -68., 1.)];   // armarna ner från axlarna till bokens kanter
    Las { gris: fig, bok, blad }
}
fn g(n: &str) -> Ansikte { GRIS.uttryck(n) }
fn gbl(a: &Ansikte, b: &Ansikte, k: f64) -> Ansikte { GRIS.blanda(a, b, k) }
/// blicken som följer raden i boken
fn rad(u: f64) -> P2 { let q = (u / 1.5).fract(); [mix(-8., 8., if q < 0.8 { q / 0.8 } else { 1. - mjuk((q - 0.8) / 0.2) }), 14.] }
/// Grisen ensam. upp: tittar upp från boken 0–1, nej: s sedan den började skaka på huvudet (ett skak är 1,3 s), hej: s sedan den började vinka
pub fn grisen_laser(upp: f64, nej: f64, hej: f64, u: f64) -> Las {
    let laser = 1. - upp;
    let mut f = gbl(&gbl(&g("neutral"), &g("glad"), 0.6), &g("glad"), e(hej, -0.3, 0.) * (1. - e(hej, 2.2, 2.4)));
    f = gbl(&f, &g("fnissig"), stund(nej, 0.8, 2.0, 0.15));
    f.titt = mix2(f.titt, rad(u), laser);
    let mut p = sitt(&GRIS);
    p.nick = [0.35 * laser, 0.25 * laser]; p.upp = 0.5 * upp;
    if nej > 0. && nej < 1.3 { (f, p) = GRIS.skaka_huvud(&f, &p, nej, 1.3, 1.5); }
    let mut l = las(u, f, p, boken(0., upp, u), blad(u), 0.);
    grisen_vinkar(&mut l, hej);
    l
}
/// grisen släpper boken med ena klöven och vinkar i 1,8 s (tl = s sedan den började)
fn grisen_vinkar(l: &mut Las, tl: f64) {
    let k = e(tl, -0.3, 0.) * (1. - e(tl, 1.8, 2.1));
    l.gris.hand[0].k *= 1. - k;
    if tl > 0. && tl < 1.8 { let (_, q) = vink(&l.gris.f, &p_ren(&l.gris.p), tl, 1.8, false); l.gris.p.armar[0] = q.armar[0]; l.gris.p.luta += q.luta; }
}
fn p_ren(p: &Pose) -> Pose { Pose { armar: [0.; 2], luta: 0., ..p.clone() } }
/// s går baklänges när kaninen kliver ner igen. hej: s sedan grisen började vinka hej då
pub fn de_laser(s: f64, u: f64, hej: f64) -> (Fig, Las) {
    // kaninen med nallen i famnen: ett lugnt hopp upp på kudden, sätter sig, tassarna ut
    let sitter = e(s, 2.25, 2.75);
    let mut f = ansikten(s, &[(0., "glad"), (1.1, "jatteglad"), (3.0, "glad")]);
    let mut p = KANIN.blanda_rak(&p0(), &sitt(&KANIN), sitter);
    p = liv(&f, &p, u);
    let q = hopp(s, 1.15, 0.9, [LX, MARK], [KAX, SITS], 130., &mut p);
    let las_k = e(s, 3.2, 3.7);
    f.titt = mix2([9., 1.], [mix(7., 12., (rad(u)[0] + 8.) / 16.), 13.], las_k); p.rikt = mix(0.3, 0.5, las_k); p.nick = [0.25 * las_k, 0.2 * las_k];
    p.armar = [0.; 2];
    let mut k = Fig::ny(f, p, q[0], q[1]);
    let n = famnen(s);
    k.hand = om_nallen(&k, n);
    k.nalle = Some((k.varld(n), 0.));
    let mellan = e(s, 2.9, 3.6);
    let ser = stund(s, 0.3, 2.9, 0.3);
    let mut gf = gbl(&gbl(&g("neutral"), &g("glad"), 0.6), &g("glad"), ser);
    gf.titt = mix2(rad(u), [-12., 0.], ser); if mellan > 0. { gf.titt = mix2(gf.titt, [rad(u)[0] * 0.4 - 7., 14.], mellan); }
    let mut gp = sitt(&GRIS);
    gp.rikt = -0.35 * ser.max(mellan); gp.nick = [0.3 * (1. - ser), 0.2 * (1. - ser)];
    // när boken flyttas mellan dem släpper grisen vänsterkanten och kaninen tar den
    let mut gris = las(u, gf, gp, boken(mellan, 0.3 * ser, u), blad(u), e(s, 2.5, 2.9));
    let ([bx, by], v) = gris.bok;
    // tassen om bokens kant snett ut och ner från axeln, nästan som i vilan
    let d = pa(vr(v), [-1000. * BOK / 2. + 12., -78.]);
    let kant = k.nar(pa(gris.gris.plats(), [bx + d[0], by + d[1]]));
    k.hand[1] = hmix(k.hand[1], hand(kant[0], kant[1], k.fran_axeln(1, kant), 1.), e(s, 3.5, 4.0));
    grisen_vinkar(&mut gris, hej);
    (k, gris)
}
/// Tassarna om nallen: armarna går från axlarna snett ner till nallens sidor, inte ut från höften. Nallen ligger i figurens ruta utan
/// kroppens sänkning, så den dras av här.
fn om_nallen(fig: &Fig, n: P2) -> [Hand; 2] { let y = n[1] - 15. - fig.lyft(567.); [hand(n[0] - 98., y, -28., 1.), hand(n[0] + 98., y, -28., 1.)] }
/// nallen i kaninens ruta när den bär den i famnen och har den i knät
pub fn famnen(s: f64) -> P2 { [512., mix(690., 742., e(s, 2.25, 2.75))] }

// ---- 9 blundar ----
pub const SS: f64 = 0.9;   // sängen: 1146 px bred, mitten på x 0; bildens madrass på y 270, fötterna 653
/// främre benens fötter: sängen står en bit in på golvet, så att de bakre benen också gör det (de slutar 48 px högre upp). Samma som i 114 (Sanna 2027-01-01)
pub const SANGFOT: f64 = MARK + 85.;
pub const MADRASS: f64 = SANGFOT - (653. - 262.) * SS;
/// hur långt kaninen tippar när den ligger (1 = 90°)
pub const LIGG: f64 = 0.91;
pub fn blundar(s: f64, u: f64) -> Fig {
    let ligg = e(s, 5.6, 7.1);
    let slut = utt("sover");
    let mut f = bl(&utt("glad"), &slut, e(s, 0.9, 1.05));
    f.oron = [0.; 2];
    let kik = stund(s, 2.2, 3.5, 0.12);
    if kik > 0. {   // kikar med ett öga: vänster öga stängt som i en blinkning, höger öppnas helt
        f = Ansikte { oron: f.oron, strack: f.strack, luta: f.luta, ..utt("glad") }; f.lock = [1., 1. - kik]; f.ogon_s = [1., 1.]; f.titt = [3. * kik, 0.]; f.le = 1.4;
    }
    let mut p = KANIN.blanda_rak(&sitt(&KANIN), &p0(), 0.);
    let a = (1. - (2. * PI * u / 3.8).cos()) / 2.;
    p.strack += 0.014 * a; p.bred += 0.007 * a;
    let sjunk = e(s, 4.2, 5.0);
    p.nick = [0.3 * sjunk * (1. - ligg), 0.2 * sjunk]; p.luta = -2. * sjunk * (1. - ligg) - 5. * stund(s, 5.2, 6.4, 0.5);
    // benen ihop och indragna, öronen faller mjukt ner mot kudden (det undre vilar på den, det övre viker sig över)
    p.bred -= 0.13 * ligg; p.sank *= 1. - 0.6 * ligg; p.ben = mix2(p.ben, [6., -30.], ligg); p.svans = 178. * ligg; p.ben_y = mix2(p.ben_y, [-44., -44.], ligg);
    p.oron = [p.oron[0] + 10. * ligg, p.oron[1] - 22. * ligg];
    let mut fig = Fig::ny(f, p, mix(30., -75., ligg), mix(MADRASS + 46., MADRASS + 104., ligg));
    // inte helt platt: huvudet ligger lite högre, på kudden (82°, som i riggsidornas lägg-sig)
    fig.ligg = LIGG * ligg; fig.vat = [mix(46. * sjunk, 36., ligg), -64. * ligg];
    let n = nalle_sang(s);
    fig.hand = om_nallen(&fig, n);
    fig
}
pub fn nalle_sang(s: f64) -> P2 { [512., mix(742., 700., e(s, 5.6, 7.1))] }
/// täcket: 0 vid fotändan, 1 uppdraget till hakan
pub fn tacket(s: f64) -> f64 { e(s, 7.5, 8.8) }

/// kaninen i klipp n (0 tvättar, 1 dricker, 2 badar, 3 plaskar, 4 torkar, 5 borstar, 6 kramar, 8 läser, 9 blundar), stationens x från 0
pub fn fig(n: usize, s: f64, u: f64) -> Fig { match n { 0 => tvattar(s, u), 1 => dricker(s, u), 2 => badar(s, u), 3 => plaskar(s, u), 4 => torkar(s, u), 5 => borstar(s, u), 6 => kramar(s, u), 8 => de_laser(s, u, -1.).0, _ => blundar(s, u) } }
