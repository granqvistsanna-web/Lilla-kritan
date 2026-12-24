//! Älgens rörelser i 109, porterade ur scener/papperet/alg.js (raderna, kameran, världen, effekterna) och det alg.js anropar i älgens riggsida
//! (assets/karaktarer/algen-ella/premium/uttryck.html och verktyg/rigg-motor.js). Funktionerna heter som i JS, så att de går att läsa bredvid
//! varandra. Det som är lika för alla figurer (steg, vila, satt, vinka, liv …) ligger i kritan::rigg.
//!   alg(t): en bildruta (window.data) · varld(): världens fasta delar (VARLD) · ljud(): röst och effekter (index.html window.LJUD)
//! Testet längst ner jämför allt med JS-scenens tal i data/ (exportera.mjs).
use crate::rader::{self, LANGD, RADER, S, SANDY, rad, rad_vid};
use crate::video::{Alg, Bit, Kam, Varld};
use kritan::ella::{Ansikte, FOTTER, Pose};
use kritan::rigg::{self, Rigg, StegTal, in_ut, kl, liv, mix, mix2, mjuk, puls};
use serde_json::{Value, json};
use std::{f64::consts::PI, sync::LazyLock};

type Fp = (Ansikte, Pose);
static R: LazyLock<Rigg> = LazyLock::new(Rigg::ella);
static P0: LazyLock<Pose> = LazyLock::new(|| R.pose_som("neutral"));
const NEU: [f64; 2] = [8., 8.];      // NEUTRAL.armar
const MARK: f64 = 900.;
const W: f64 = 270.;                 // gångfart px/s
const STEG: f64 = 112.5;             // px per steg (2,4 steg/s)

#[allow(non_snake_case)] fn T0(id: &str) -> f64 { rad(id).t }
#[allow(non_snake_case)] fn D(id: &str) -> f64 { rad(id).d }
fn e(x: f64, a: f64, b: f64) -> f64 { mjuk((x - a) / (b - a)) }
fn stund(x: f64, a: f64, b: f64, d: f64) -> f64 { e(x, a, a + d) * (1. - e(x, b - d, b)) }
fn mix3(a: [f64; 3], b: [f64; 3], k: f64) -> [f64; 3] { std::array::from_fn(|i| mix(a[i], b[i], k)) }

// ---- riggen: genvägar till kritan::rigg med älgens större pose ----
fn p0() -> Pose { P0.clone() }
fn param(u: &str) -> Ansikte { R.uttryck(u) }
fn blanda(a: &Ansikte, u: &str, k: f64) -> Ansikte { R.blanda(a, &param(u), k) }
fn neutral(u: &str, k: f64) -> Ansikte { blanda(&R.neutral(), u, k) }           // blanda('neutral', u, k)
fn blanda_pose(a: &Pose, b: &Pose, k: f64) -> Pose { R.blanda_som(a, b, k) }
fn pose(namn: &str) -> Pose { R.pose_som(namn) }
fn blinka(f: Ansikte, t: f64) -> Ansikte { R.blinka(&f, t) }
/// en rörelse ur kritan::rigg på älgens pose: bara basen ändras
fn bas((f, p): Fp, rorelse: impl Fn(&Ansikte, &rigg::Pose) -> (Ansikte, rigg::Pose)) -> Fp { let (f, b) = rorelse(&f, &p.bas); (f, Pose { bas: b, ..p }) }
fn vinka(fp: Fp, tl: f64, k: f64) -> Fp { bas(fp, |f, p| R.vinka(f, p, tl, k, 1)) }

// ---- rigg-motor.js: sätta sig, lägga sig, plocka upp, äta ----
/// sattaSig(f, p, tl, d, upp) med KROPPROR0.satta (huk 0,05, landa 0,025, stot 0,03)
fn satta_sig(f: &Ansikte, p: &Pose, tl: f64, d: f64, upp: bool) -> Fp {
    let u = 1.6 * kl(0., d, tl) / d;
    let (s, v, blick, ner, huk, landa) = if !upp {
        let x = kl(0., 1., (u - 0.3) / 0.85);
        (mjuk(x), 6. * x * (1. - x) / 1.5, mjuk(u / 0.25) * (1. - mjuk((u - 1.05) / 0.35)), 1., puls(u, 0.1, 0.6), puls(u, 1.0, 1.55))
    } else {
        let x = kl(0., 1., (u - 0.4) / 0.75);
        (1. - mjuk(x), -6. * x * (1. - x) / 1.5, mjuk(u / 0.25) * (1. - mjuk((u - 1.1) / 0.4)), -0.6, 0.7 * puls(u, 0.15, 0.6), -(0.03 / 0.025) * puls(u, 0.85, 1.45))
    };
    let (mut f, mut q) = (f.clone(), blanda_pose(p, &R.pa_som(p, "sitter"), s));
    f.titt[1] += 7. * ner * blick;
    let b = &mut q.bas;
    b.upp -= 0.25 * ner * blick; b.strack -= 0.05 * huk + 0.025 * landa; b.bred += 0.6 * (0.05 * huk + 0.025 * landa);
    b.armar = b.armar.map(|a| a + 8. * (PI * s).sin() * if upp { 0.5 } else { 1. });
    b.oron = b.oron.map(|o| o - 6. * v + 4. * landa.max(0.));
    (f, q)
}
/// laggaSig(f, p, tl, 4) med RORELSE.lagga: sätter sig, blundar och lägger sig på sidan, ligger sedan och andas
fn lagga_sig(f: &Ansikte, p: &Pose, tl: f64) -> Fp {
    let u = tl.max(0.);
    let mut ligg: Pose = R.pa_som(p, "sitter");
    let l = &mut ligg.bas; (l.armar, l.fram, l.hand, l.klapp, l.arm_y, l.upp, l.oron) = ([0., -84.], [0., 1.], 1., 78., -6., -0.3, [-14., 6.]);
    let (f, q) = satta_sig(&blanda(f, "somnig", mjuk(u - 0.2)), p, u.min(1.6), 1.6, false);
    let f = blanda(&f, "sover", mjuk((u - 1.9) / 0.5));
    let x = kl(0., 1., (u - 2.2) / 1.4);
    let w = 6. * x * (1. - x) / 1.4;
    let and = (1. - (2. * PI * (u - 3.4).max(0.) / 4.).cos()) / 2.;
    let mut q = blanda_pose(&q, &ligg, mjuk(u - 1.4));
    q.ligg = -90. * mjuk(x);
    q.bas.strack += 0.02 * and; q.bas.bred += 0.012 * and; q.bas.oron = q.bas.oron.map(|o| o + 5. * w - 3. * and);
    (f, q)
}
/// plockaDel('upp', tl, 2.2, { fri: [150, FOTTER, 0], boj: HAND.golv }): vänster hand hämtar äpplet på marken bredvid
fn plocka_upp(tl: f64) -> Fp {
    const DL: f64 = 2.2;
    let e = |a: f64, b: f64| e(tl, a, b);
    let kontakt = 0.46 * DL;
    let ner = e(0.18 * DL, kontakt) * (1. - e(kontakt + 0.1 * DL, 0.92 * DL));
    let mot = [kl(-10., 10., (150. - 512.) / 25.), kl(-4., 10., (FOTTER - 430.) / 25.)];
    let mut f = neutral("glad", e(0.6 * DL, 0.85 * DL));
    f.titt = mix2([0., 0.], mot, e(0., 0.12 * DL) * (1. - 0.6 * e(0.6 * DL, 0.9 * DL)));
    let mut p = p0();
    p.rack[0] = e(0.26 * DL, kontakt) * (1. - e(kontakt + 0.12 * DL, 0.9 * DL)); p.sak_fri = [150., FOTTER, 0.]; p.sak_lager = 0.;
    let b = &mut p.bas;
    b.hall[0] = mjuk((tl - kontakt) / 0.15); b.luta = -5. * ner; b.boj = -7. * ner;
    b.strack = -0.1 * ner - 0.012 * (PI * kl(0., 1., (tl - kontakt + 0.05) / 0.3)).sin(); b.bred = 0.05 * ner; b.armar[0] = -22. * ner; b.oron = [4. * ner; 2];
    (f, p)
}
const FRAM: [f64; 3] = [-130., 118., 22.];   // HAND.fram: greppet framför magen
/// ataDel('bit', tl, 4.6, { bett }): en tugga ur saken i vänster hand
fn ata_del(tl: f64, bett: f64) -> Fp {
    let e = |a: f64, b: f64| e(tl, a, b);
    let (a, ner0, mums) = (1.2, 1.2 + 0.3, 1.2 + 0.3 + 1.3);
    let upp = e(0.3, a) * (1. - e(ner0, ner0 + 0.8));
    let tugg = if tl > a && tl < mums { ((tl - a) * 2. * PI / ((mums - a) / 2.)).sin().abs() } else { 0. };
    let titt = [-6., 9.];
    let f = R.blanda(&R.neutral(), &Ansikte { titt, ..R.neutral() }, e(0., 0.25));
    let mun = if tl < a { [15., 16., 0., 468.] } else { [12., 4. + 9. * tugg, 0., 468.] };
    let f = R.blanda(&f, &Ansikte { titt: mix2(titt, [0., 4.], 0.6), mun, streck: 0., kind: 1., ..f.clone() }, e(a - 0.45, a - 0.1) * (1. - e(mums - 0.1, mums + 0.25)));
    let f = blanda(&f, "jatteglad", e(mums, mums + 0.35));
    let klunk = if tl > ner0 { tugg } else { 0. };
    let glad = (PI * kl(0., 1., (tl - mums) / 0.5)).sin();
    let mut p = p0();
    p.sak_grepp = 1.; p.sak_mun = upp; p.sak_bett = bett + e(a + 0.2, a + 0.4);
    let b = &mut p.bas;
    b.hall[0] = 1.; b.fram[0] = 1.; b.hand = 1.; b.klapp = FRAM[1]; b.armar[0] = FRAM[0] - 10. * upp; b.arm_y = FRAM[2];
    b.strack = -0.015 * klunk + 0.02 * glad; b.bred = 0.012 * klunk; b.oron = [-6. * glad + 3. * upp; 2];
    (blinka(f, tl), p)
}

// ---- uttryck.html: älgens egna rörelser (ROR) ----
/// ROR.grava: gravDel(t % 4,4, n) med GRAV, ett tag med spaden på 4,4 s, tre tag
fn grava(t: f64) -> Fp {
    let (tl, n) = (t % 4.4, (t / 4.4).floor() % 3.);
    let e = |a: f64, b: f64| e(tl, a, b);
    let (lyft, ner) = (e(0.1, 0.65) * (1. - e(0.7, 0.98)), e(0.7, 0.98) * (1. - e(1.75, 2.3)));
    let band = (PI * kl(0., 1., (tl - 1.15) / 0.6)).sin();
    let (upp, sv) = (e(1.75, 2.3) * (1. - e(3.2, 3.8)), e(2.15, 2.75) * (1. - e(3.2, 3.8)));
    let tipp = e(2.75, 2.98) * (1. - e(3.2, 3.7));
    let glad = e(3.1, 3.4) * (1. - e(4.1, 4.4));
    let mut f = blanda(&neutral("glad", 0.45), "jatteglad", if glad > 0.5 { kl(0., 1., (glad - 0.5) * 4.) } else { 0. });
    f.titt = mix2(mix2([0., 12.], [11., 8.], sv), [0., 0.], glad); f.armar = NEU;
    let mut p = p0();
    p.sak_v = 7. * band - 46. * sv - 22. * tipp;
    p.jord = if tl > 1.7 && tl < 2.88 { 1. } else { 0. }; p.kast = kl(0., 1., (tl - 2.88) / 0.36); p.hog = (n + mjuk((tl - 3.2) / 0.25)) / 3.;
    let v = p.sak_v.to_radians();
    p.hand2 = [-47. - 40. * v.sin(), -36. + 40. * v.cos()];
    let b = &mut p.bas;
    b.hall = [1., 0.]; b.fram = [1., 1.]; b.armar = [-123., -88.]; b.klapp = 162.; b.arm_y = -20. - 16. * lyft - 4. * ner - 8. * upp;
    b.strack = 0.025 * lyft - 0.095 * ner + 0.02 * upp; b.bred = 0.035 * ner; b.upp = -0.35 * ner;
    b.boj = -1.5 * band + 4. * sv; b.luta = 1.5 * sv; b.rikt = 0.35 * sv; b.oron = [5. * ner - 4. * upp; 2];
    (f, p)
}
/// appleSlinga: plockar upp äpplet från marken, tar det framför magen, två tuggor
fn apple_slinga(t: f64) -> Fp {
    let t = t % 13.6;
    if t < 2.2 { return plocka_upp(t); }
    if t < 3.2 {   // sakFramVag(T - 2.2), HAND.utanpa: hela vägen framför kroppen
        let u = t - 2.2;
        let (w, fram) = (mjuk(u), if u > 0.04 { 1. } else { 0. });
        let (mut f, mut p) = (plocka_upp(2.2).0, p0());
        f.titt = mix2(f.titt, [-6., 9.], w);
        p.sak_grepp = mjuk((u - 0.25) / 0.6);
        let b = &mut p.bas;
        b.hall[0] = 1.; b.armar[0] = FRAM[0] * w; b.fram[0] = fram; b.hand = 1.; b.klapp = (FRAM[1] * mjuk((u - 0.1) / 0.9)).max(0.01); b.arm_y = -20. * fram + FRAM[2] * w;
        return (f, p);
    }
    if t < 7.8 { ata_del(t - 3.2, 0.) } else { ata_del((t - 7.8).min(4.6), 1.) }
}

// Rutschkanan med stegen (LEK, bildens px) och gungan (GUNGA)
struct Lek { s: f64, k: f64, x: f64, golv: f64, r: f64, takt: f64, w: f64, bredd: f64, fot: f64, sid: f64 }
const L: Lek = Lek { s: 0.5, k: 0.62, x: 150., golv: 1045., r: 262., takt: 1.1, w: 1340., bredd: 1863., fot: 1133., sid: 85. };
const START: f64 = L.x + (L.bredd - 1582.) * L.k;   // LEK.start: stegens mitt
const fn pinne(y: f64) -> f64 { (L.fot - y) * L.k / L.s - 6. }
const PINNAR: [f64; 6] = [-50., pinne(951.), pinne(775.), pinne(601.), pinne(426.), pinne(236.)];   // LEK.steg
const H: f64 = PINNAR[5];                            // LEK.H: plattformen
/// LEK.vag(u): kroppens mitt längs rännan [x, y, grader], en cirkel som rullar på den uppmätta kanten, i lika långa bitar
fn vag(u: f64) -> [f64; 3] {
    static BANA: LazyLock<(Vec<[f64; 3]>, Vec<f64>)> = LazyLock::new(|| {
        let bad = [[1255., 138.], [1140., 161.], [1040., 209.], [940., 287.], [840., 405.], [740., 555.], [640., 704.], [540., 819.], [440., 893.], [340., 929.], [240., 939.], [140., 942.]]
            .map(|[x, y]: [f64; 2]| [L.x + (L.bredd - x) * L.k, L.golv - (L.fot - y) * L.k + 16.]);
        let r = L.s * L.r;
        let mut c: Vec<[f64; 3]> = (0..bad.len()).map(|i| { let (a, b) = (bad[i.max(1) - 1], bad[(i + 1).min(bad.len() - 1)]);
            let v = (b[1] - a[1]).atan2(b[0] - a[0]); [bad[i][0] + v.sin() * r, bad[i][1] - v.cos() * r, v.to_degrees()] }).collect();
        for _ in 0..4 {
            let mut ny = vec![c[0]];
            for q in c.windows(2) { ny.extend([mix3(q[0], q[1], 0.25), mix3(q[0], q[1], 0.75)]); }
            ny.push(c[c.len() - 1]); c = ny;
        }
        let mut s = vec![0.];
        for q in c.windows(2) { s.push(s[s.len() - 1] + (q[1][0] - q[0][0]).hypot(q[1][1] - q[0][1])); }
        (c, s)
    });
    let (c, s) = &*BANA;
    let s1 = u * s[s.len() - 1];
    let i = s.iter().position(|&v| v >= s1).unwrap_or(1).max(1);
    let d = s[i] - s[i - 1];
    mix3(c[i - 1], c[i], (s1 - s[i - 1]) / if d == 0. { 1. } else { d })
}
// RT: rutschkanans tider
const UPP: f64 = 0.6 + 5. * L.takt;
const GA: f64 = UPP + 0.3;
const SITT: f64 = GA + 1.;
const AK: f64 = SITT + 1.3;
const SLUT: f64 = AK + 2.5;
const RES: f64 = SLUT + 0.5;
const HOPP: f64 = RES + 0.4;
const RT_LANGD: f64 = HOPP + 0.6 + 1.6;
/// klattraUpp: pinnen k, delen u av den och kroppens höjd Y
fn klatt(tl: f64) -> (usize, f64, f64) {
    let t = kl(0., 5. * L.takt, tl) / L.takt;
    let k = (t.floor() as usize).min(4);
    let u = t - k as f64;
    (k, u, mix(PINNAR[k], PINNAR[k + 1], e(u, 0.24, 0.86)))
}
/// klattraUpp(f, p, tl): en pinne per takt, ena handen upp längs stolpen, motsatta klöven ut åt sidan och upp på nästa pinne
fn klattra_upp(mut f: Ansikte, mut p: Pose, tl: f64) -> Fp {
    const UPPE: f64 = 112.; const GREPP: f64 = 84.;   // KLATTER
    let (k, u, y) = klatt(tl);
    let e = |a: f64, b: f64| e(u, a, b);
    let (a, b, s) = (PINNAR[k], PINNAR[k + 1], k % 2);
    let sid = if s == 1 { 1. } else { -1. };
    let mut by = [0.; 2];
    by[1 - s] = y - mix(a, b, e(0.1, 0.56)); by[s] = y - mix(a, b, e(0.46, 0.94)).max(y - 40.);
    let lyft = by.map(|v| kl(0., 1., -v / 160.));
    let (ner, in0) = (if k == 4 { 1. - e(0.7, 1.) } else { 1. }, if k > 0 { 1. } else { e(0., 0.3) });
    let arm = [0, 1].map(|j| ner * if j == s { mix(if k > 0 { GREPP } else { 0. }, UPPE, e(0., 0.3)) } else if k > 0 { mix(UPPE, GREPP, e(0.2, 0.8)) } else { GREPP * in0 });
    let sd = mix(if k > 0 { -sid } else { 0. }, sid, e(0., 0.35)) * ner;
    let res = puls(u, 0.24, 0.86);
    f.titt = [3. * sd, -8. * ner];
    p.golv = vec![y, PINNAR[0], 1. - mjuk((y - PINNAR[0]) / 200.)]; p.ben_x = [-125. * lyft[0], 125. * lyft[1]];
    let q = &mut p.bas;
    q.ben_y = by; q.ben = lyft.map(|v| 30. * v); q.armar = arm; q.klapp = (46. * in0 * ner).max(0.01);
    q.strack = 0.014 * res - 0.018 * puls(u, 0.12, 0.34); q.boj = 1.5 * sd; q.oron = [5. * res; 2];
    (f, p)
}
/// rutschBen(lut) → [ben, benX, benY]: sittande ben, båda klövarna framåt nerför backen (sittBen, R 226)
fn rutsch_ben(lut: f64) -> [[f64; 2]; 3] {
    sitt_ben([-46. + 0.0072 * lut * lut, 67. - 0.13 * lut])
}
/// sittBen(v, h) → [ben, benX, benY]
fn sitt_ben(v: [f64; 2]) -> [[f64; 2]; 3] {
    let ut = v.map(|g| 78. - 226. * g.to_radians().sin());
    [v, [ut[0], -ut[1]], v.map(|g| -240. + 226. * g.to_radians().cos())]
}
fn rutsch_u(t: f64) -> f64 { 1. - (1. - kl(0., 1., (t - AK) / 2.5).powf(1.9)).powf(1.7) }
fn topp() -> Pose { Pose { golv: vec![H, H, 0.], ..p0() } }
/// rutschSlinga(t): klättrar upp, sätter sig, åker, reser sig och hoppar av
fn rutsch_slinga(t0: f64) -> Fp {
    let t = t0 % RT_LANGD;
    let e = |a: f64, b: f64| e(t, a, b);
    let f0 = neutral("glad", 0.5);
    let b = Pose { golv: vec![PINNAR[0], PINNAR[0], 1.], ..p0() };
    if t < 0.6 { return (blinka(Ansikte { titt: [0., -8. * e(0.15, 0.45)], ..f0 }, t0), b); }
    if t < UPP { let (f, p) = klattra_upp(f0, b, t - 0.6); return (blinka(f, t0), p); }
    if t < AK {
        let se = e(UPP, UPP + 0.3);
        let f = Ansikte { titt: [10. * se, 6. * se], ..blanda(&f0, "jatteglad", puls(t, SITT + 0.5, AK - 0.1)) };
        let (g, mut q) = satta_sig(&f, &topp(), t - SITT, 0.9, false);
        let st = |i: f64| 34. * puls(t, GA + 0.4 * i, GA + 0.4 + 0.4 * i);
        let (s, [ben, ben_x, ben_y]) = (e(SITT + 0.1, SITT + 0.6), rutsch_ben(0.));
        q.ben_x = mix2(q.ben_x, ben_x, s);
        let b = &mut q.bas;
        b.ben = mix2(b.ben, ben, s); b.ben_y = mix2([b.ben_y[0] - st(1.), b.ben_y[1] - st(0.)], ben_y, s);
        b.strack -= 0.04 * puls(t, SITT - 0.18, SITT + 0.12) + 0.03 * puls(t, SITT + 0.55, SITT + 0.95);
        return (blinka(g, t0), q);
    }
    if t < RES {
        let k = e(AK + 0.35, AK + 0.75) * (1. - e(SLUT, SLUT + 0.45));
        let f = Ansikte { titt: mix2([10., 8.], [0., 0.], e(AK + 0.4, AK + 0.8)), ..f0 };
        let (g, mut q) = satta_sig(&f, &topp(), 9., 1.4, false);
        let (fart, u) = ((PI * kl(0., 1., (t - AK) / 2.5)).sin(), rutsch_u(t));
        let lut = vag(u)[2];
        let [ben, ben_x, ben_y] = rutsch_ben(lut.min(vag((u + 0.12).min(1.))[2]) * e(AK, AK + 0.4));
        q.ben_x = ben_x;
        let b = &mut q.bas;
        b.ben = ben; b.ben_y = ben_y; b.armar = mix2(b.armar, [80. + 0.75 * lut, 80.], k); b.oron = [-10. * fart; 2]; b.boj = -3. * fart;
        b.strack -= 0.02 * puls(t, SLUT - 0.35, SLUT + 0.3);
        return (blanda(&g, "jatteglad", k), q);
    }
    let (g, mut q) = satta_sig(&f0, &topp(), t - RES, 1.1, true);
    let (land, huk) = (puls(t, HOPP + 0.55, HOPP + 0.95), puls(t, HOPP - 0.25, HOPP + 0.1));
    let (ut, [ben, ben_x, ben_y]) = (1. - e(RES, HOPP + 0.35), rutsch_ben(vag(1.)[2]));
    q.ben_x = mix2(q.ben_x, ben_x, ut); q.golv[2] = e(HOPP + 0.4, HOPP + 0.6);
    let b = &mut q.bas;
    b.ben = mix2(b.ben, ben, ut); b.ben_y = mix2(b.ben_y, ben_y, ut); b.bred += 0.035 * land;
    b.strack += -0.05 * huk - 0.06 * land + 0.03 * puls(t, HOPP, HOPP + 0.6);
    (blinka(blanda(&g, "jatteglad", e(HOPP + 0.3, HOPP + 0.6)), t0), q)
}
/// rutschSlinga.flytt(t): hela figuren flyttad [dx, dy, grader]
fn flytt(t: f64) -> [f64; 3] {
    let t = t % RT_LANGD;
    let hem = [START, L.golv - L.s * (H + L.r)];
    if t < GA { return [0.; 3]; }
    if t < AK {
        let gick = L.sid * (mjuk((t - GA) / 0.4) + mjuk((t - GA - 0.4) / 0.4)) / 2.;
        let (upp, v0) = (kl(0., 1., (t - SITT) / 0.65), vag(0.));
        return [mix(gick, v0[0] - hem[0], mjuk(upp)), (v0[1] - hem[1]) * mjuk(upp) - 26. * (PI * upp).sin(), 0.35 * v0[2] * mjuk(upp)];
    }
    let (c, hu) = (vag(rutsch_u(t)), kl(0., 1., (t - HOPP) / 0.6));
    let h = mjuk(hu);
    [c[0] - hem[0] + 215. * h, mix(c[1] - hem[1], L.s * (H + 14.), h) - 75. * (PI * hu).sin(), 0.35 * c[2] * (1. - mjuk((t - SLUT + 0.4) / 0.5))]
}
struct Gunga { x: f64, b: f64, by: f64, y0: f64, sits: f64, l: f64, s: f64, bas: f64, max: f64, t: f64 }
const G: Gunga = Gunga { x: 909., b: 2.07, by: 1.5, y0: 170., sits: 985., l: 815., s: 0.84, bas: 830., max: 30., t: 2.6 };

const GLADHOPP: [[f64; 3]; 2] = [[0.8, 1.1, 250.], [2.25, 0.75, 95.]];   // [start, tid i luften, höjd]
fn glad_hojd(t: f64) -> f64 { GLADHOPP.iter().map(|[t0, d, h]| { let l = kl(0., 1., (t - t0) / d); 4. * h * l * (1. - l) }).sum() }
fn gladhopp(t0: f64) -> Fp {
    let t = t0 % 4.8;
    let e = |a: f64, b: f64| e(t, a, b);
    let luft = GLADHOPP.map(|[t0, d, _]| { let l = kl(0., 1., (t - t0) / d); mjuk(l / 0.15) * mjuk((1. - l) / 0.15) });
    let l = luft[0] + 0.45 * luft[1];
    let huk = 0.11 * puls(t, 0.35, 0.85) + 0.085 * puls(t, 1.86, 2.3) + 0.05 * puls(t, 2.96, 3.35);
    let fart = glad_hojd(t - 0.03) - glad_hojd(t - 0.13);
    let slap = kl(-12., 12., 0.13 * fart);
    let (upp, jubel) = (e(0.8, 1.05) * (1. - e(3.05, 3.35)), e(0.68, 0.83) * (1. - e(3.95, 4.1)));
    let gung = (2. * PI * 1.25 * (t - 3.1)).sin() * e(3.1, 3.3) * (1. - e(3.9, 4.3));
    let sikt = e(0.05, 0.22) * (1. - e(0.68, 0.8));
    let mut f = blanda(&neutral("glad", e(0.15, 0.4) * (1. - e(4.2, 4.6))), "jatteglad", jubel);
    f.titt = [0., -9. * sikt];
    let mut p = Pose { horn: [0.28 * slap; 2], ..p0() };
    let b = &mut p.bas;
    b.lyft = -glad_hojd(t); b.strack = -huk + 0.035 * l * (fart.abs() / 50.).min(1.); b.bred = 0.7 * huk - 0.02 * l; b.armar = [92. * upp - 14. * puls(t, 0.35, 0.85); 2];
    b.ben = [23. * l; 2]; b.ben_y = [-24. * l; 2]; b.upp = 0.35 * sikt + 0.3 * luft[0]; b.oron = [slap; 2]; b.boj = 2.5 * gung;
    (blinka(f, t0), p)
}
/// stund(T, ut)(efter, d) i uttryck.html
fn minstund(t: f64, ut: f64, efter: f64, d: f64) -> f64 { mjuk((t - 0.3 - efter) / d) * (1. - mjuk((t - ut - 0.5 * efter) / 0.45)) }
fn klurig(t0: f64) -> Fp {
    let t = t0 % 4.4;
    let k = |efter, d| minstund(t, 3.2, efter, d);
    let (o, lyft) = (k(0.6, 0.4), puls(t, 1.7, 2.05) + puls(t, 2.15, 2.5));
    let mut f = neutral("klurig", k(0.2, 0.3));
    f.titt = mix2([0., 0.], [15., 1.], k(0., 0.2)); f.bryn_y[1] -= 9. * lyft; f.oron = [4. * o, -6. * o];
    let mut p = p0();
    let b = &mut p.bas;
    b.boj = 3. * k(0.4, 0.5); b.luta = k(0.4, 0.5); b.rikt = 0.4 * k(0.3, 0.45); b.oron = [0., -5. * lyft]; b.svans = -14. * o + 5. * lyft;
    (blinka(f, t0), p)
}
fn mallig(t0: f64) -> Fp {
    let t = t0 % 4.8;
    let k = |efter, d| minstund(t, 3.7, efter, d);
    let b = k(0.4, 0.55);
    let sv = (2. * PI * 0.5 * (t - 1.)).sin() * b;
    let mut f = neutral("mallig", k(0.2, 0.18));
    f.titt = [0., -8. * k(0., 0.2)];
    let mut p = blanda_pose(&P0, &pose("stolt"), b);
    let q = &mut p.bas;
    q.strack = 0.06 * b; q.bred = 0.03 * b; q.boj = 2.6 * sv; q.oron = [-3. * b + 2. * sv, -3. * b - 2. * sv]; q.svans = -12. * k(0.6, 0.4);
    (blinka(f, t0), p)
}
/// ROR.rutschkana före medSvans: svansen ut på vänster sida när den sitter
fn rutschkana(t0: f64) -> Fp {
    let (f, mut p) = rutsch_slinga(t0);
    let t = t0 % RT_LANGD;
    let k = mjuk((t - SITT) / 0.5) * (1. - mjuk((t - HOPP - 0.5) / 0.5));
    p.svans_v = k; p.bas.svans -= 18. * k;
    (f, p)
}
/// medSvans: vilsvansen, eftersläpet och viften ovanpå en rörelse
fn med_svans(rorelse: fn(f64) -> Fp, t: f64) -> Fp {
    let (f, mut p) = rorelse(t);
    let lage = |u: f64| { let q = rorelse((t - u).max(0.)).1; (q.golv[0] - q.bas.lyft + 300. * q.bas.strack, q.bas.luta + q.bas.boj) };
    let (a, b, vaken) = (lage(0.04), lage(0.2), 1. - f.sov);
    let upp = if (a.0 - b.0).abs() > 250. { 0. } else { a.0 - b.0 };
    p.bas.svans += kl(-20., 20., 0.15 * upp - 1.2 * (a.1 - b.1)) + vaken * 3. * (3. * t).sin() + 9. * f.glad[0].min(f.glad[1]) * vaken * (4. * PI * t).sin();
    (f, p)
}

// ==== alg.js ====
const K: f64 = 1.5;                               // rutschkanans skala i världen
const STEGE: f64 = S.kana + (START - 960.) * K;   // stegens mitt i världen
const PLATS_KANA: &str = "translate(5900 900) scale(1.5) translate(-960 -1045)";
const PLATS_GUNGA: &str = "translate(8500 900) translate(-960 -1000)";
const Q: f64 = 0.86;
static GPL: LazyLock<String> = LazyLock::new(|| format!("translate({} {}) scale({Q})", 960. - 906. * Q, 1000. - 1175. * Q));
fn plats(fig: &str, x: f64, y: f64) -> String {
    match fig {
        "apple" => format!("translate({} {MARK}) scale(-1 1) translate(-960 -1000)", S.apple),   // speglad: äpplet ligger framför älgen när den kommer från vänster
        "spade" => format!("translate({} {}) translate(-960 -1000)", S.sand - 425., SANDY - 24.),
        "kana" => PLATS_KANA.into(),
        "gunga" => PLATS_GUNGA.into(),
        _ => format!("translate({x:.2} {y:.2}) translate(-960 -1000)"),
    }
}

// ---- världen ----
/// VARLD: marklinjens bitar och sakernas platser. Kaninens högar (hog1, hog2) kommer ur kanin.js och är tomma här.
pub fn varld() -> Varld {
    let slump = |n: f64| { let x = (n * 127.1).sin() * 43758.5; x - x.floor() };
    let utom = [(S.kana - 1250., S.kana + 1250.), (S.gunga - 800., S.gunga + 800.), (S.sand - 880., S.sand + 860.)];   // UTOM: inga tuvor bakom sakerna
    // markBit(x0): marklinjen och tuvorna i en bit på 1920 px
    let mark_bit = |x0: f64| {
        let mut d = vec![(0..=32).map(|i| { let x = x0 + 60. * i as f64; format!("{}{x} {:.1}", if i > 0 { "L" } else { "M" }, MARK + 4. * (slump(x) - 0.5)) }).collect::<String>()];
        let mut i = (x0 / 430.).floor() - 1.;
        while i * 430. < x0 + 2350. {
            let (x, k) = (i * 430. + 170. * slump(i + 3.), 0.8 + 0.5 * slump(i + 9.));
            i += 1.;
            if x < x0 || x >= x0 + 1920. || utom.iter().any(|&(a, b)| x > a && x < b) { continue; }
            for (dx, h) in [(-26., 36.), (-9., 52.), (9., 52.), (27., 36.)] {
                d.push(format!("M{} {MARK} Q{} {} {} {}", x + dx * 0.5 * k, x + dx * 0.6 * k, MARK - 24. * k, x + dx * 1.25 * k, MARK - h * k));
            }
        }
        Bit { x: x0, d }
    };
    const LADW: f64 = 1640.;
    const LADX: f64 = S.sand - 10.;
    const KUDDE: f64 = 900.;   // den stora kudden älgen sover på
    const AS: f64 = 0.19 * 0.75;
    Varld {
        mark: (-2..).map(|i| i as f64 * 1920.).take_while(|&x| x < S.slut + 1920.).map(mark_bit).collect(),
        kana: PLATS_KANA.into(), gunga: PLATS_GUNGA.into(), gpl: GPL.clone(),
        halva: format!("translate({} {}) scale({} {})", L.x + L.bredd * L.k, L.golv - L.fot * L.k, -L.k, L.k), w: L.w,
        apple: [S.apple + 271. - 729. * AS / 2., MARK + 30. * AS - 836. * AS, 729. * AS, 836. * AS],
        lada: [LADX - LADW / 2., 912. - 640. * LADW / 1858., LADW, LADW * 658. / 1858.],
        kudde: [S.slut - 20. - KUDDE / 2., MARK + 6. - KUDDE * 681. / 1763., KUDDE, KUDDE * 681. / 1763.],
        ..Default::default()
    }
}
/// gl(vn): gungans storlek k och sitsens höjd y ur repets vinkel vn (−1 … 1 av GUNGA.max, + = mot tittaren)
fn gl(vn: f64) -> (f64, f64) { let r = vn * G.max * PI / 180.; (1. / (1. - r.sin() / 4.), G.sits - G.l * (1. - r.cos())) }
/// gungRita(vn): repen och sitsen
fn gung_rita(vn: f64) -> [String; 3] {
    const U0: f64 = 634.;
    let (k, y) = gl(vn);
    let (b, by) = (G.b * k, G.by * k);
    let yr = y + (800. - 906.) * by;
    let rep = |x: f64| { let sy = (yr - G.y0) / (800. - G.y0); let sh = (x - U0) * (b - G.b) / (yr - G.y0) * sy;
        format!("translate({} {}) matrix(1.7 0 {sh} {sy} 0 0) translate({} {})", G.x + (x - U0) * G.b, G.y0, -x, -G.y0) };
    [rep(489.), rep(781.), format!("translate({} {y}) scale({b} {by}) translate({} -906)", G.x, -U0)]
}
/// gungPose(v, ut, t): riggsidans gungSlinga med egen vinkel och styrka
fn gung_pose(v: f64, ut: f64, t: f64) -> Fp {
    let (fr, ba) = (v.max(0.), (-v).max(0.));
    let f = blanda(&param("glad"), "jatteglad", kl(0., 1., (ut - 0.75) / 0.2) * kl(0., 1., (v + 0.2) * 2.5));
    let mut p = Pose { golv: vec![0.; 3], ..p0() };
    let b = &mut p.bas;
    b.svans = 20.; b.armar = [86.; 2]; b.upp = 0.35 * fr - 0.3 * ba; b.ben = [4. + 10. * fr; 2]; b.ben_y = [14. - 20. * fr; 2]; b.ben_s = [0.1 * fr - 0.25 * ba; 2];
    b.strack = 0.02 * fr - 0.02 * ba; b.oron = [-7. * v; 2];
    (blinka(f, t), p)
}

// ---- byggstenar ----
/// Läget i en bildruta (lage(t) i alg.js), före liv(). fig "" = ingen älg.
#[derive(Default)]
struct Lage { fig: &'static str, fp: Option<Fp>, x: f64, y: Option<f64>, kam: Kam,
    /// gången: antal steg och stegens styrka · tyst: långsamma steg · hopp: rörelsen lämnar marken (effekterna) · klipp: nytt utsnitt mitt i raden
    n: Option<f64>, amp: f64, tyst: bool, hopp: bool, klipp: bool,
    /// rutschkanans tid T · gungans vinkel vn
    tk: f64, vn: f64 }
const HEL: f64 = 0.78;
/// kam(x, z, fot): z zoom, foten på skärmens y
fn kam(x: f64, z: f64, fot: f64) -> Kam { Kam { x, y: MARK - (fot - 540.) / z, z, ark: None } }
fn kam1(x: f64) -> Kam { kam(x, 1., 930.) }
fn kxy(x: f64, y: f64, z: f64) -> Kam { Kam { x, y, z, ark: None } }
fn ror(rorelse: fn(f64) -> Fp, t: f64) -> Fp { let (f, p) = med_svans(rorelse, t); (Ansikte { armar: NEU, ..f }, p) }
/// star(u, pose, { rikt }, { titt })
fn star(u: &str, po: &str, rikt: f64, titt: Option<[f64; 2]>) -> Fp {
    let (mut f, mut p) = (param(u), pose(po));
    p.bas.rikt = rikt; if let Some(v) = titt { f.titt = v; }
    (f, p)
}
fn bl(a: Fp, b: Fp, k: f64) -> Fp { if k <= 0. { a } else if k >= 1. { b } else { (R.blanda(&a.0, &b.0, k), blanda_pose(&a.1, &b.1, k)) } }
/// lev: står och väntar, ser sig om, blinkar
fn lev(fp: Fp, t: f64) -> Fp { let (f, p) = bas(fp, |f, p| R.vila(f, p, t)); (blinka(f, t), p) }
fn lin(s: f64, n: &[(f64, f64)]) -> f64 {
    let mut i = 0;
    while i < n.len() - 2 && s >= n[i + 1].0 { i += 1; }
    let ((a, va), (b, vb)) = (n[i], n[i + 1]);
    va + (vb - va) * kl(0., 1., (s - a) / (b - a))
}
fn ser() -> Fp { star("glad", "neutral", 0.55, Some([12., 1.])) }    // SER: ser åt höger
fn glad(t: f64) -> Fp { lev(star("glad", "neutral", 0., None), t) }  // GLAD
fn till() -> Fp { star("glad", "neutral", 0.3, Some([9., 0.])) }     // TILL: tittar på kaninen
/// fard: sträckan x0 → x1 på T s, med mjuk start (in_ s) och mjukt stopp (ut s)
fn fard(s: f64, x0: f64, x1: f64, t: f64, in_: f64, ut: f64) -> f64 {
    let v = (x1 - x0) / (t - in_ / 2. - ut / 2.);
    let u = kl(0., t, s);
    let r = (u - (t - ut)).max(0.);
    x0 + v * (if in_ > 0. { u.min(in_).powi(2) / (2. * in_) } else { 0. } + kl(0., t - in_ - ut, u - in_) + if ut > 0. { r - r * r / (2. * ut) } else { 0. })
}
fn ga(s: f64, x0: f64, x1: f64, t: f64, in_: f64, ut: f64) -> Lage { ga_o(s, x0, x1, t, in_, ut, STEG, 1.) }
/// ga med { px, amp }: stegen räknas ur sträckan; där den startar eller stannar vänder den sig mot tittaren
#[allow(clippy::too_many_arguments)]
fn ga_o(s: f64, x0: f64, x1: f64, t: f64, in_: f64, ut: f64, px: f64, styrka: f64) -> Lage {
    let x = fard(s, x0, x1, t, in_, ut);
    let n = (x - x0).abs() / px;
    let start = |d: f64| if in_ > 0. { e(s, 0., d) } else { 1. };
    let stopp = |a: f64, b: f64| if ut > 0. { 1. - e(s, t - a, t - b) } else { 1. };
    let (amp, vand) = (styrka * start(0.4).min(stopp(0.4, 0.03)), start(0.5).min(stopp(0.5, 0.05)));
    let ts = n * 0.4167;
    let (f, mut p) = R.steg(ts, amp, (x1 - x0).signum() * vand, (ts * 5.).sin(), &StegTal { luta: 4., boj: true });
    p.svans = 8. * (n * PI).sin() * amp;
    Lage { fig: "fri", x, n: Some(n), amp, fp: Some((blinka(f, s + 0.01 * x0), Pose { bas: p, ..p0() })), ..Default::default() }
}
fn fri(x: f64, fp: Fp, kam: Kam) -> Lage { Lage { fig: "fri", x, fp: Some(fp), kam, ..Default::default() } }
/// rutschkanan: riggens tid T, med ett annat ansikte ovanpå (fx)
fn kana(t: f64, kam: Kam, fx: impl FnOnce(Ansikte, Pose) -> Fp) -> Lage { let (f, p) = ror(rutschkana, t); Lage { fig: "kana", tk: t, fp: Some(fx(f, p)), kam, ..Default::default() } }
fn som(f: Ansikte, p: Pose) -> Fp { (f, p) }
/// byt(f, u, k): ett annat ansikte, med armarna och kroppen kvar
fn byt_f(f: Ansikte, u: &Ansikte, k: f64) -> Ansikte { if k > 0. { Ansikte { armar: f.armar, luta: f.luta, strack: f.strack, ..R.blanda(&f, u, k) } } else { f } }
fn byt(f: Ansikte, u: &str, k: f64) -> Ansikte { byt_f(f, &param(u), k) }
/// kmitt(T): kroppens mitt i världen. Höjden är rutschSlinga(T) golv[0].
fn kmitt(t: f64) -> [f64; 2] {
    let tt = t % RT_LANGD;
    let golv = if tt < 0.6 { PINNAR[0] } else if tt < UPP { klatt(tt - 0.6).2 } else { H };
    let [dx, dy, _] = flytt(t);
    [S.kana + (START + dx - 960.) * K, MARK + (-L.s * (golv + L.r) + dy) * K]
}
/// BAK(T): sitter nere på kanan, kroppen lutar bakåt
fn bak(t: f64) -> f64 { -13. * e(t, SLUT - 0.3, SLUT + 0.3) * (1. - e(t, RES, RES + 0.35)) }
/// medel: mjuk kamera, medel av platsen 0,7 s före och efter
fn medel(plats: impl Fn(f64) -> [f64; 2], s: f64, lo: f64, hi: f64) -> [f64; 2] {
    (0..15).fold([0.; 2], |m, i| { let q = plats(kl(lo, hi, s + (i as f64 - 7.) * 0.1)); [m[0] + q[0] / 15., m[1] + q[1] / 15.] })
}
fn kfolj(s: f64, d: f64, tf: impl Fn(f64) -> f64, z: f64, dx: f64, dy: f64) -> Kam { let [x, y] = medel(|u| kmitt(tf(u)), s, 0., d); kxy(x + dx, y + dy, z) }
fn kh() -> Kam { kxy(S.kana - 180., 350., 0.64) }   // KH: helbild på rutschkanan
fn kland() -> [f64; 2] { [S.kana + (START + flytt(13.1)[0] - 960.) * K, MARK + 7. * K] }   // KLAND: där älgen står när den har hoppat av
// gungan: går hela tiden från rad 22, lågt först, högt i rad 25, stannar i 25s
fn g_styrka(t: f64) -> f64 { let g0 = T0("22"); let (a, h, ner) = (t - g0, T0("25") - g0, T0("25s") - g0);
    mix(mix(0.45, 0.6, e(a, 0., 3.)), 1., e(a, h - 0.2, h + 1.5)) * (1. - e(a, ner + 0.1, ner + 2.9)) }
fn g_vn(t: f64) -> f64 { -g_styrka(t) * (2. * PI * (t - T0("22")) / G.t + 0.6).sin() }
fn gung(t: f64, kam: Kam, fx: impl FnOnce(Ansikte) -> Ansikte) -> Lage { let vn = g_vn(t); let (f, p) = gung_pose(vn, g_styrka(t), t); Lage { fig: "gunga", vn, fp: Some((fx(f), p)), kam, ..Default::default() } }
const VID: f64 = S.sand - 1040.;
/// gravT: två tag med spaden, ett per rad (32 och 33)
fn grav_t(t: f64) -> f64 { let (a, d1, d2) = (t - T0("32"), D("32"), D("33")); if a < d1 { 4.4 * a / d1 } else if a < d1 + d2 { 4.4 + 4.39 * (a - d1) / d2 } else { 8.79 } }
const HX: f64 = S.sand + 1250.;                    // hoppen bredvid sandlådan
fn somn(k: f64) -> Ansikte { blanda(&param("glad"), "somnig", k) }
/// gasp(s, a, b): gäspningen, munnen 0–1 och ögonen 0–1
fn gasp(s: f64, a: f64, b: f64) -> [f64; 2] { [e(s, a, a + 0.35) * (1. - e(s, b - 0.4, b)), e(s, a + 0.1, a + 0.25) * (1. - e(s, b - 0.25, b - 0.1))] }
fn gasp_fp((mut f, mut p): Fp, [m, q]: [f64; 2]) -> Fp {
    f.lock = mix2(f.lock, [0.; 2], q); f.sov = q; f.ogon_y = mix(f.ogon_y, -3., q); f.streck = mix(f.streck, 0., e(m, 0., 0.3));
    let oppen = [24., 30., 0., 472.];
    f.mun = std::array::from_fn(|i| mix(f.mun[i], oppen[i], m)); f.oron = mix2(f.oron, [14.; 2], m); f.armar = mix2(f.armar, [4.; 2], m);
    p.bas.strack += 0.04 * m; p.bas.upp += 0.3 * m;
    (f, p)
}
/// HANDEN: handen mot mulen (armen ur äpplets väg till munnen)
fn handen() -> Pose {
    let mut p = med_svans(apple_slinga, 4.5).1;
    p.sak_bett = 0.; p.sak_mun = 0.;
    let b = &mut p.bas; (b.armar, b.klapp, b.arm_y, b.strack, b.upp) = ([-146., 0.], 128., -58., 0.03, 0.25);
    p
}
/// sover(t): lägger sig 0,3 s in i rad 43 och ligger sedan och andas till filmens slut
fn sover(t: f64) -> Fp {
    const LIGGV: f64 = 0.84;
    let (f, mut p) = lagga_sig(&somn(1.), &P0, t - (T0("43") + 0.3));
    let k = p.ligg / -90.;
    let [ben, ben_x, ben_y] = sitt_ben([58., -22.]);   // LIGGBEN: benen vilar mot kudden
    p.ligg *= LIGGV; p.ben_x = mix2(p.ben_x, ben_x, k); p.bas.ben = mix2(p.bas.ben, ben, k); p.bas.ben_y = mix2(p.bas.ben_y, ben_y, k);
    (f, p)
}
/// sovY(t): ett litet hopp upp på kudden (KUDDLYFT 132), sedan sätter den sig
fn sov_y(t: f64) -> f64 { let k = e(t - (T0("43") + 0.3), 0.15, 0.75); MARK - 132. * k - 46. * (PI * k).sin() }
/// en bildruta med den sovande älgen
fn sov(t: f64, fp: Fp, kam: Kam) -> Lage { Lage { y: Some(sov_y(t)), ..fri(S.slut, fp, kam) } }
fn ata3(tl: f64) -> Fp { let (f, p) = ata_del(tl, 2.); (Ansikte { armar: NEU, ..f }, p) }   // ATA3: tredje tuggan
const UPP_ARK: f64 = 1500.;
fn ark_kam(k: f64) -> Kam { let h = kam(S.slut, HEL, 930.); Kam { y: h.y - UPP_ARK * k, ark: Some(k), ..h } }   // arket: kameran glider upp till tomt papper
/// SOVMITT: den sovande älgens mitt i världen (kameran i rad 44, 45 och 47). alg.js mäter den i webbläsaren (.kropp getBoundingClientRect i
/// sover(SOV0 + 8)); talen är lästa ur data/lagen.json: rad 44:s kamera är [x, y − 60]. Ändras sovställningen: läs av dem igen.
const SOVMITT: [f64; 2] = [15678.3047, 591.0371];

/// gungande fniss: kroppen skakar lite (0,014 × sin 3 Hz)
fn fniss(p: &mut Pose, s: f64, k: f64) { p.bas.strack += 0.014 * (2. * PI * 3. * s).sin() * k; }

// ---- raderna ---- (s sekunder in i raden, d radens längd, t filmens tid)
fn lage(t: f64) -> (&'static str, Lage) {
    let r = rad_vid(t);
    let (s, d) = (t - r.t, r.d);
    let x03 = W * (D("03") - 0.25);   // gången i rad 03–06 hänger ihop
    let x04 = x03 + W * D("04");
    let x05 = x04 + W * D("05");
    let x06 = x05 + 82. * D("06");
    let (gh, gm, gn) = (|| kxy(S.gunga + 200., 420., 0.92), || kxy(S.gunga, 420., 0.92), || kxy(S.gunga - 10., 500., 1.2));
    let (sh, sn, sb, sv) = (|| kam(S.sand, 0.8, 960.), || kxy(S.sand + 180., SANDY - 165., 1.2), || kxy(S.sand - 30., SANDY - 145., 0.95), || kam(S.sand - 330., 0.78, 960.));
    let hk = || kam(S.sand + 1550., 0.82, 960.);
    let hopp = |t: f64, kam: Kam| Lage { hopp: true, ..fri(HX, ror(gladhopp, t), kam) };
    let spade = |g: f64, kam: Kam| Lage { fig: "spade", fp: Some(ror(grava, g)), kam, ..Default::default() };
    let apple = |fp: Fp, kam: Kam| Lage { fig: "apple", fp: Some(fp), kam, ..Default::default() };
    let stilla = || Ansikte { titt: [0., 0.], ..R.neutral() };
    let l = match r.id.as_str() {
        "00" => Lage { kam: kam1(0.), ..Default::default() },
        "01" if s < 3.3 => Lage { kam: kam1(0.), ..ga_o(s, -1200., 0., 3.3, 0., 0.6, 150., 1.) },   // går in, stannar, vinkar på "Hej, älgen!"
        "01" => { let (f, p) = bl((neutral("glad", 0.6), p0()), glad(t), e(s, 3.3, 3.6));
            fri(0., vinka((blanda(&f, "jatteglad", stund(s, 3.9, 5.1, 0.15)), p), s - 3.8, in_ut(s - 3.8, 2.3, 0.4)), kam1(0.)) }
        "02" => fri(0., ror(klurig, 0.3 + 1.3 * s), kam(0., 1.25, 1035.)),
        // 1 går
        "03" => { let g = ga(s, 0., x03, d, 0.5, 0.); Lage { kam: kam1(g.x + 160.), ..g } }
        "04" => { let g = ga(s, x03, x04, d, 0., 0.); Lage { kam: kam(g.x + 100., HEL, 930.), ..g } }
        "05" => { let g = ga(s, x04, x05, d, 0., 0.); Lage { kam: kam(g.x, 2.9, 900.), ..g } }
        "06" => { let g = ga_o(s, x05, x06, d, 0., 0., 70., 1.3); Lage { tyst: true, kam: kam1(g.x + 40.), ..g } }   // långsamma, höga steg
        "06s" => { let s0 = 3.6;   // mallig, ser äpplet (kameran glider dit), går fram till det
            if s < s0 { fri(x06, bl(ror(mallig, 0.4 + 1.6 * s.min(2.6)), ser(), e(s, 2.6, 3.0)), kam1(mix(x06 + 40., S.apple - 280., e(s, 2.6, 3.6)))) }
            else { let mut g = ga(s - s0, x06, S.apple, d - s0, 0.4, 0.5); g.fp = g.fp.map(|fp| bl(ser(), fp, e(s - s0, 0., 0.3)));
                Lage { kam: kam1(mix(S.apple - 280., S.apple, e(s - s0, 0.3, d - s0))), ..g } } }
        // 2 äter: plockar upp äpplet (lite fortare), tuggan vid 3,85 s
        "07" => apple(ror(apple_slinga, if s < 2.4 { s * 3.2 / 2.4 } else { 0.8 + s }), kam1(S.apple)),
        "08" => apple(ror(apple_slinga, 6.4 + 1.4 * s / d), kam(S.apple + 60., 0.95, 930.)),
        "09" => apple(ror(apple_slinga, 8.85 + s), kxy(S.apple, 500., 2.)),   // närbild, andra tuggan vid 0,4 s
        "10" => apple(ata3(s), kam1(S.apple)),                                // resten av äpplet
        "10s" => { let s0 = 3.1;   // klappar magen, ser rutschkanan och går hela vägen fram till stegen, utan klipp
            if s < s0 {
                let bett = |(f, p): Fp| (f, Pose { sak_bett: 3., ..p });
                let (f, mut p) = bl(bl(ata3(D("10")), bett(star("mallig", "magen", 0., None)), e(s, 0., 0.5)), bett(star("glad", "neutral", -0.55, Some([-12., 1.]))), e(s, 2.1, 2.5));   // speglad figur: − är höger i bild
                p.bas.strack += 0.012 * (2. * PI * 1.6 * s).sin() * stund(s, 0.5, 2.0, 0.3);
                apple((blinka(f, t), p), kam1(S.apple + 420. * e(s, 2.1, 3.0)))
            } else { let mut g = ga_o(s - s0, S.apple, STEGE, d - s0, 0.4, 0.5, 140., 1.); g.fp = g.fp.map(|fp| bl(ser(), fp, e(s - s0, 0., 0.3)));
                Lage { kam: kam1(g.x + mix(420., 250., e(s - s0, 0., d - s0))), ..g } } }
        // 3 klättrar: en pinne i taget (T 0,6 + 1,1 k), stannar på pinne 2
        "11" => { let tf = |u| lin(u, &[(0., 0.25), (0.4, 0.6), (1.5, 1.7), (1.9, 1.7), (3.0, 2.8), (99., 2.8)]);
            Lage { klipp: s >= 1.7, ..kana(tf(s), if s < 1.7 { kh() } else { kfolj(s, d, tf, 0.95, 220., 0.) }, som) } }
        "12" => kana(2.8, kfolj(s, d, |_| 2.8, 1., 120., 0.), |f, p| (byt_f(f, &stilla(), e(s, 0., 0.3)), p)),   // tittar på barnet
        "13" => kana(2.8, kfolj(s, d, |_| 2.8, 1.15, 100., 0.), |f, p| {   // skeptisk, skakar på huvudet, fnissar
            let mut fp = (byt(byt_f(f, &stilla(), 1.), "skeptisk", stund(s, 0., 2.35, 0.2)), p);
            if s > 0.35 && s < 1.6 { fp = bas(fp, |f, p| R.skaka_huvud(f, p, s - 0.35, 1.25, 1.5)); }
            fniss(&mut fp.1, s, stund(s, 2.4, 3.4, 0.3));
            (byt(fp.0, "fnissig", e(s, 2.3, 2.45)), fp.1) }),
        "14" => kana(lin(s, &[(0., 2.8), (0.2, 2.8), (1.3, 3.9), (99., 3.9)]), kh(), som),
        "15" => { let tf = |u| lin(u, &[(0., 3.9), (0.3, 3.9), (1.9, 5.0), (99., 5.0)]); kana(tf(s), kfolj(s, d, tf, 1.7, 0., 130.), som) }   // närbild klövarna
        "16" => { let tf = |u| lin(u, &[(0., 5.0), (0.2, 5.0), (1.3, 6.1), (2.6, 7.4), (99., 7.4)]);   // upp på toppen
            kana(tf(s), kfolj(s, d, tf, 1., 120., 0.), |f, p| (byt(f, "jatteglad", e(s, 2.6, 2.75)), p)) }
        // 4 åker: sätter sig (lite fortare), åker 1,0–3,5 s, sitter nere och ler
        "17" => { let tf = |u| lin(u, &[(0., 7.4), (1.0, 8.7), (3.5, 11.2), (3.9, 11.6), (99., 11.6)]);
            kana(tf(s), kfolj(s, d, tf, 1., 120., 0.), |f, p| (byt(f, "jatteglad", mix(1. - e(s, 0., 0.15), 1., e(s, 3.55, 3.7))), p)) }
        "18" => kana(11.6, kh(), |f, p| (byt(f, "jatteglad", 1.), p)),
        "19" => kana(11.6, kfolj(s, d, |_| 11.6, 1.15, -60., -30.), |f, p| (byt(f, "glad", 1.), p)),
        "20" if s < 1.5 => kana(11.6 + s, kh(), som),   // reser sig, hoppar av och går tillbaka mot stegen
        "20" => { let [x, y] = kland(); Lage { y: Some(mix(y, MARK, e(s, 1.5, 2.3))), kam: kh(), ..ga(s - 1.5, x, x - W * (d - 1.7), d - 1.5, 0.4, 0.) } }
        "21" => { let tf = |u| lin(u, &[(0., 8.3), (0.4, 8.7), (2.9, 11.2), (3.3, 11.6), (99., 11.6)]);   // klipp: toppen, en gång till
            kana(tf(s), kfolj(s, d, tf, 1., 120., 0.), |f, p| (byt(f, "jatteglad", e(s, 2.95, 3.1)), p)) }
        "21s" => { let (s1, s2, s3) = (1.5, 3.3, 4.4);   // reser sig och hoppar av, glada hoppet, ser gungan och går dit, utan klipp
            if s >= s3 { let mut g = ga(s - s3, kland()[0], S.gunga - 1050., d - s3, 0.4, 0.5); g.fp = g.fp.map(|fp| bl(ser(), fp, e(s - s3, 0., 0.3)));
                Lage { kam: kam(g.x + mix(500., 380., e(s - s3, 0., d - s3)), 0.92, 930.), ..g } }
            else {
                let [x, y] = kland();
                let [cx, cy] = medel(|u| if u < s1 { kmitt(11.6 + u) } else { [x, MARK - L.s * L.r * K] }, s, 0., s3);
                let ser_k = e(s, s2 + 0.1, s3);
                let z = mix(1., 0.92, ser_k);
                let k = kxy(cx + mix(120., 500., ser_k), mix(cy, MARK - 390. / z, e(s, 0.6, 2.0)), z);
                if s < s1 { kana(11.6 + s, k, som) }
                else { Lage { y: Some(mix(y, MARK, e(s, s1, s1 + 0.8))), hopp: true, ..fri(x, bl(ror(gladhopp, 0.25 + s - s1), ser(), e(s, s2, s2 + 0.35)), k) } }
            } }
        // 5 gungar
        "22" | "23" => gung(t, gh(), |f| f),
        "24" => gung(t, gn(), |f| f),
        "25" => gung(t, gm(), |f| f),
        "25s" => { let s0 = 3.8;   // gungan stannar, älgen fnissar, hör något till höger; klipp: går till sandlådan där kaninen gräver
            if s < s0 { gung(t, gn(), |f| byt_f(byt(f, "fnissig", stund(s, 0.2, 2.6, 0.2)), &Ansikte { titt: [11., 0.], ..param("overraskad") }, e(s, 2.6, 2.8))) }
            else { let g = ga(s - s0, VID - 900., VID, d - s0, 0., 0.5); Lage { klipp: true, kam: kam(g.x + 630., 0.78, 960.), ..g } } }
        // 6 gräver: älgen står vid sandlådans kant och tittar på, sedan gräver den själv
        "26" => { let mut fp = bl(bl(glad(t), star("overraskad", "neutral", 0.4, Some([11., 0.])), e(s, 0., 0.3)), till(), e(s, 1.9, 2.3));
            let k = in_ut(s - 2.3, 2.1, 0.4);
            if k > 0. { fp = vinka(fp, s - 2.3, k); }
            fri(VID, (blinka(fp.0, t), fp.1), sv()) }
        "27" | "28" => fri(VID, lev(till(), t), sn()),
        "29" if s < 2.17 => fri(VID, lev(till(), t), sn()),   // klipp ut: älgen fnissar med händerna på magen
        "29" => { let mut fp = star("fnissig", "magen", 0.3, None); fniss(&mut fp.1, s, 1.); Lage { klipp: true, ..fri(VID, fp, sv()) } }
        "30" => fri(VID, lev(till(), t), kam(S.sand - 130., 0.8, 960.)),   // lite åt vänster, så att älgen får plats
        "31" => fri(VID, lev(till(), t), kxy(S.sand + 300., SANDY - 115., 2.)),
        "32" => spade(grav_t(t), sb()),
        "33" => spade(grav_t(t), sh()),
        "33s" => { let (mut l, k) = (spade(8.79, sb()), e(s, 0.15, 0.3));   // tittar på kaninen och ler
            l.fp = l.fp.map(|(f, mut p)| { p.bas.boj += 2. * k; (blinka(Ansikte { titt: [9. * e(s, 0., 0.25), 0.], armar: NEU, ..blanda(&f, "jatteglad", k) }, t), p) }); l }
        // 7 hoppar
        "34" => hopp(0.1 + 4.7 * s / d, hk()),
        "35" => hopp(0.3 + s, hk()),
        "36" => hopp(0.45 + s, kam(HX, 2.6, 920.)),   // närbild klövarna
        "37" => { let [a, b] = rader::HOPP37;   // två hopp i takt med kaninen: 1 s i luften, lämnar marken samtidigt
            let del = |tau: f64| ror(gladhopp, kl(0.3, 2.0, 0.8 + (s - tau) * 1.1));
            Lage { hopp: true, ..fri(HX, bl(bl(del(a), del(b), e(s, a + 1.12, b - 0.47)), lev(star("jatteglad", "neutral", 0., None), t), e(s, b + 1.1, b + 1.35)), hk()) } }
        "38" => { let c = 2.92;   // vinkar hej då; klipp: går vidare
            if s < c { fri(HX, vinka(lev(till(), t), s - 0.3, in_ut(s - 0.3, 2.45, 0.4)), hk()) }
            else { let g = ga(s - c, S.slut - 176. - W * (d - c), S.slut - 176., d - c, 0., 0.); Lage { klipp: true, kam: kam1(g.x + 160.), ..g } } }
        // 8 gäspar: går långsammare, stannar, gäspar; frågan; en gäspning till
        "39" if s < 1.3 => { let mut g = ga(s, S.slut - 176., S.slut, 1.3, 0., 1.3);
            g.fp = g.fp.map(|(f, p)| (byt(f, "somnig", 0.5 * e(s, 0., 0.9)), p));
            Lage { tyst: true, kam: kam1(g.x + 160. * (1. - e(s, 0., 1.3))), ..g } }
        "39" => { let (a, b) = (gasp(s, 1.35, 2.85), gasp(s, 3.85, 5.3));
            fri(S.slut, gasp_fp((blinka(somn(mix(0.5, 1., e(s, 1.3, 3.2))), t), p0()), [a[0] + b[0], a[1] + b[1]]), kam1(S.slut)) }
        "40" => fri(S.slut, gasp_fp((blinka(somn(1.), t), p0()), gasp(s, 0.55, 2.35)), kam(S.slut + 60., 0.95, 930.)),
        "41" => fri(S.slut, gasp_fp((Ansikte { armar: NEU, ..blinka(somn(1.), t) }, handen()), gasp(s, 1.2, 2.6)), kxy(S.slut, 490., 1.9)),   // närbild, handen framför mulen
        "42" => fri(S.slut, bl((blinka(somn(1.), t), p0()), (blinka(somn(1.), t), pose("huka")), e(s, 0.2, 1.5)), kam1(S.slut)),   // sjunker ihop lite
        // 9 sover
        "43" => sov(t, bl((somn(1.), pose("huka")), sover(t), e(s, 0., 0.5)), kam1(S.slut)),
        "44" => sov(t, sover(t), kxy(SOVMITT[0], SOVMITT[1] - 60., 1.2)),
        "45" => { let ((f, mut p), r) = (sover(t), puls(s, 0.9, 1.3)); p.bas.oron[0] += 14. * r; p.bas.oron[1] -= 4. * r;   // ett öra rycker
            sov(t, (f, p), kxy(SOVMITT[0], SOVMITT[1] - 60., 1.2)) }
        "46" => sov(t, sover(t), kam1(S.slut)),
        "47" => sov(t, sover(t), kxy(SOVMITT[0] - 130., SOVMITT[1], 1.8)),
        "48" => sov(t, sover(t), kam(S.slut, HEL, 930.)),
        "49" => sov(t, sover(t), ark_kam(e(s, 0., 0.9))),
        "59" => sov(t, sover(t), ark_kam(1. - e(s, 0.2, 1.9))),
        _ => sov(t, sover(t), ark_kam(1.)),   // rad 50–58: arket
    };
    (&r.id, l)
}

/// sandkornen när älgen tippar spaden (kornL): [x, y, r, täckning]
fn korn_l(k: f64) -> Vec<[f64; 4]> {
    if k <= 0. || k >= 1. { return vec![]; }
    (0..8).map(|i| { let i = i as f64; let (a, r) = (-0.5 - i * 0.3, (40. + 70. * ((i * 0.618) % 1.)) * (0.3 + 0.7 * k));
        [S.sand - 240. + a.cos() * r * 1.2, SANDY - 150. + a.sin() * r + 150. * k * k, 6. + (i % 3.) * 3., 1. - k * k] }).collect()
}
/// window.data(t): bildrutan i filmens sekund t
pub fn alg(t: f64) -> Alg {
    let (_, st) = lage(t);
    let k = st.kam;
    let ark = k.ark.map_or(0., |a| (1. - a) * UPP_ARK * k.z);
    let boil = [2.5 / (k.z * if st.fig == "kana" { K } else { 1. }), (t * 6.).floor() % 50. + 1.];   // boil(t, z) i uttryck.html
    let mut ut = Alg { gunga: gung_rita(st.vn), ranna_bak: st.fig != "kana", apple: t < T0("07"), korn: st.fp.as_ref().map_or(vec![], |(_, p)| korn_l(p.kast)), boil, ark, kam: k, ..Default::default() };
    if let Some((f, p)) = st.fp {
        let p = Pose { bas: liv(&f, &p.bas, t), ..p };
        ut.tr = Some(match st.fig {
            "kana" => { let [dx, dy, v] = flytt(st.tk);
                format!("translate({dx} {dy}) rotate({} {START} {}) translate({START} {}) scale({}) translate(-512 {})", v + bak(st.tk), L.golv - L.s * (p.golv[0] + L.r), L.golv, L.s, -FOTTER) }
            "gunga" => { let (k, y) = gl(st.vn); format!("{} translate({} {}) scale({}) translate(-512 {})", *GPL, G.x, y + 6., G.s * k, -G.bas) }
            _ => format!("translate(960 1000) scale(0.75) translate(-512 {})", -FOTTER),
        });
        ut.plats = Some(plats(st.fig, st.x, st.y.unwrap_or(MARK)));
        (ut.fig, ut.f, ut.p) = (Some(st.fig.into()), Some(f), Some(p));
    }
    ut
}

// ---- effekterna ---- [fil under assets/ljud/effekter/ utan .m4a, s in i raden, vol]
/// LJ ersätter radens lista där ljudet ska ligga på rörelsen. Övriga rader behåller animatikens, utom stegen och hoppen.
fn lj(id: &str) -> Option<&'static [(&'static str, f64, f64)]> {
    Some(match id {
        "01" => &[("brum-glad/brum-glad-2", 5.05, 0.3)],
        "06s" => &[("brum-glad/brum-glad-4", 0.3, 0.3)],
        "07" => &[("bett-saftigt/bett-saftigt-1", 3.8, 0.35), ("mums/mums-6", 4.6, 0.3)],
        "09" => &[("bett-saftigt/bett-saftigt-2", 0.35, 0.35), ("mums/mums-5", 1.7, 0.25)],
        "10" => &[("bett-saftigt/bett-saftigt-1", 1.4, 0.35), ("mums/mums-7", 2.35, 0.28)],
        "10s" => &[("brum-gullig/brum-gullig-4", 0.3, 0.32)],
        "11" => &[("tra-knarr/tra-knarr-1", 0.7, 0.18), ("tra-knarr/tra-knarr-2", 2.2, 0.18)],
        "14" => &[("pop/pop-2", 0.42, 0.32), ("tra-knarr/tra-knarr-1", 0.5, 0.18)],
        "15" => &[("tra-knarr/tra-knarr-2", 0.8, 0.2)],
        "16" => &[("tra-knarr/tra-knarr-2", 0.5, 0.18), ("brum-gullig/brum-gullig-2b", 2.7, 0.3)],
        "17" => &[("wiii/wiii-1", 1.05, 0.3), ("landa-mjuk/landa-mjuk-2", 3.45, 0.3)],
        "20" => &[("hopp-mjuk/hopp-mjuk-2", 0.5, 0.26), ("landa-mjuk/landa-mjuk-3", 1.1, 0.26)],
        "21" => &[("wiii/wiii-2", 0.45, 0.28), ("landa-mjuk/landa-mjuk-4", 2.85, 0.3)],
        "21s" => &[("hopp-mjuk/hopp-mjuk-2", 0.5, 0.26), ("landa-mjuk/landa-mjuk-3", 1.1, 0.26), ("brum-glad/brum-glad-2", 2.1, 0.3)],
        "25s" => &[("brum-fniss/brum-fniss-1", 0.2, 0.28), ("sand/sand-1", 2.4, 0.25)],
        "27" => &[("grav/grav-1", 0.1, 0.25), ("sand/sand-2", 2.1, 0.28)],
        "32" => &[("grav/grav-1", 0.5, 0.25), ("sand/sand-2", 2.3, 0.25)],
        "33" => &[("grav/grav-1", 0.5, 0.22), ("sand/sand-4", 2.25, 0.25)],
        "39" => &[("gaspning/gaspning-2", 1.35, 0.3), ("gaspning/gaspning-2", 3.85, 0.28)],
        "41" => &[("gaspning/gaspning-2", 1.2, 0.22)],
        "43" => &[("lagga-sig/lagga-sig-1", 1.9, 0.2)],
        _ => return None,
    })
}
/// window.LJUD: rösten och musiken ur rader.json, sedan EFFEKTER() gånger TOPP. Samma poster som data/ljud.json ({ fil, t, vol, langd, ss … }).
pub fn ljud() -> Vec<Value> {
    let post = |f: &str, t: f64, v: f64, langd: Option<&Value>| {
        let runt = |x: f64| (x * 1000.).round() / 1000.;
        let topp = rader::TOPP.get(f).unwrap_or_else(|| panic!("ljudet saknas: {f}"));
        let mut p = json!({ "fil": format!("assets/ljud/effekter/{f}.m4a"), "t": runt(t), "vol": runt(v * topp / 0.4) });
        if let Some(l) = langd { p["langd"] = l.clone(); }
        p
    };
    let mut ut = rader::LJUD.to_vec();
    for r in RADER.iter() {
        if let Some(l) = lj(&r.id) { ut.extend(l.iter().map(|&(f, o, v)| post(f, r.t + o, v, None))); continue; }
        let arket = ("50"..="58").contains(&r.id.as_str());   // raderna utan egen rörelse i A behåller alla ljud
        for l in &r.ljud {
            let f = l[0].as_str().expect("ljudets fil");
            if !arket && ["steg/", "hopp-mjuk/", "landa-mjuk/"].iter().any(|b| f.starts_with(b)) { continue; }
            ut.push(post(f, r.t + l[1].as_f64().expect("ljudets tid"), l[2].as_f64().unwrap_or(0.4), l[3].get("langd")));
        }
    }
    // stegen och hoppen ur rörelsen: ett steg varje gång en klöv sätts ner, hopp och landning när älgen lämnar och når marken
    let (mut fr, mut nh, mut t): (Option<(&str, Lage, bool)>, usize, f64) = (None, 0, 0.);
    while t < *LANGD {
        let (rad, st) = lage(t);
        let luft = st.hopp && st.fp.as_ref().is_some_and(|(_, p)| -p.bas.lyft > 15.);
        if let Some((frad, f, fluft)) = &fr && *frad == rad && f.fig == st.fig && f.klipp == st.klipp {
            if let (Some(n), Some(m)) = (st.n, f.n) && st.amp > 0.35 && n.floor() > m.floor() {
                ut.push(post(&format!("steg/steg-{}", 1 + n.floor() as usize % 4), t, if st.tyst { 0.2 } else { 0.22 }, None));
            }
            if luft && !fluft { ut.push(post(&format!("hopp-mjuk/hopp-mjuk-{}", 1 + nh % 6), t, 0.3, None)); }
            if !luft && *fluft { ut.push(post(&format!("landa-mjuk/landa-mjuk-{}", 1 + nh % 6), t, 0.28, None)); nh += 1; }
        }
        fr = Some((rad, st, luft));
        t += 1. / 60.;
    }
    ut
}

#[cfg(test)]
mod test {
    use super::*;
    use std::collections::BTreeMap;

    fn las(f: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("{}/data/{f}", env!("CARGO_MANIFEST_DIR"))).expect("kör node exportera.mjs")).unwrap() }
    /// strängen med talen utbytta mot #, och talen
    fn tal(s: &str) -> (String, Vec<f64>) {
        let (mut skelett, mut ut, b, mut i) = (String::new(), vec![], s.as_bytes(), 0);
        while i < b.len() {
            let start = i;
            if b[i] == b'-' { i += 1; }
            while i < b.len() && (b[i].is_ascii_digit() || b[i] == b'.' || (b[i] == b'e' && i > start) || (b[i] == b'-' && b[i - 1] == b'e')) { i += 1; }
            if let Ok(v) = s[start..i].parse() { ut.push(v); skelett.push('#'); } else { i = start + 1; skelett.push(b[start] as char); }
        }
        (skelett, ut)
    }
    /// jämför två JSON-värden; tol ger toleransen för fältet (sökvägen utan index). Största avvikelsen per fält samlas i max.
    fn jamfor(vag: &str, vantat: &Value, fick: &Value, tol: &dyn Fn(&str) -> f64, max: &mut BTreeMap<String, f64>, fel: &mut Vec<String>) {
        let mut avvik = |d: f64| { let m = max.entry(vag.into()).or_default(); *m = m.max(d); d <= tol(vag) };
        match (vantat, fick) {
            (Value::Number(a), Value::Number(b)) => if !avvik((a.as_f64().unwrap() - b.as_f64().unwrap()).abs()) { fel.push(format!("{vag}: väntat {a}, fick {b}")) },
            (Value::Array(a), Value::Array(b)) if a.len() == b.len() => a.iter().zip(b).for_each(|(a, b)| jamfor(vag, a, b, tol, max, fel)),
            (Value::Object(a), Value::Object(b)) if a.keys().eq(b.keys()) => a.iter().for_each(|(k, a)| jamfor(&format!("{vag}.{k}"), a, &b[k], tol, max, fel)),
            (Value::String(a), Value::String(b)) => { let ((sa, ta), (sb, tb)) = (tal(a), tal(b));
                if sa != sb || !ta.iter().zip(&tb).all(|(x, y)| avvik((x - y).abs())) { fel.push(format!("{vag}: väntat {a}, fick {b}")) } }
            (a, b) => if a != b { fel.push(format!("{vag}: väntat {a}, fick {b}")) },
        }
    }
    fn klart(namn: &str, max: BTreeMap<String, f64>, fel: Vec<String>) {
        println!("{namn}: {} fel. Största avvikelse per fält: {}", fel.len(), max.iter().map(|(k, v)| format!("{} {v:.1e}", k.trim_start_matches('.'))).collect::<Vec<_>>().join(", "));
        assert!(fel.is_empty(), "{namn}: {} fel\n{}", fel.len(), fel.iter().take(40).cloned().collect::<Vec<_>>().join("\n"));
    }

    #[test]
    fn varje_bildruta_som_i_js() {
        let d = las("lagen.json");
        let rutor = d["rutor"].as_array().unwrap();
        assert_eq!(rutor.len(), 6957);
        let (mut max, mut fel) = (BTreeMap::new(), vec![]);
        for (i, r) in rutor.iter().enumerate() {
            // facit genom samma structar, så att bara det Rust läser jämförs
            let vantat = serde_json::to_value(serde_json::from_value::<Alg>(r["alg"].clone()).unwrap()).unwrap();
            let mut fick = serde_json::to_value(alg(i as f64 / 30.)).unwrap();
            let mut f = vec![];
            // kornen: x och y (0,11) skilda från täckningen (0,011)
            let (ka, kb) = (vantat["korn"].as_array().unwrap(), fick["korn"].as_array().unwrap().clone());
            if ka.len() != kb.len() { f.push(format!(".korn: väntat {} korn, fick {}", ka.len(), kb.len())); }
            for (a, b) in ka.iter().zip(&kb) { for j in 0..4 { jamfor([".korn.x", ".korn.y", ".korn.r", ".korn.o"][j], &a[j], &b[j], &|v| match v { ".korn.o" => 0.011, ".korn.r" => 0., _ => 0.11 }, &mut max, &mut f); } }
            fick["korn"] = vantat["korn"].clone();
            // boil är exakt i JS, men facit är avrundat till fyra decimaler
            let tol = |v: &str| if v.starts_with(".kam") || v == ".ark" { 1e-3 } else if v == ".boil" { 5.1e-5 } else if v.starts_with(".f.") || v.starts_with(".p.") { 2e-3 } else if [".plats", ".tr", ".gunga"].contains(&v) { 0.02 } else { 0. };
            jamfor("", &vantat, &fick, &tol, &mut max, &mut f);
            fel.extend(f.into_iter().map(|x| format!("ruta {i}, rad {} {x}", r["rad"])));
        }
        klart(&format!("alg(t), {} bildrutor", rutor.len()), max, fel);
    }
    #[test]
    fn varlden_som_i_js() {
        let (mut vantat, mut max, mut fel) = (las("lagen.json")["varld"].clone(), BTreeMap::new(), vec![]);
        let mut fick = serde_json::to_value(varld()).unwrap();
        for v in [&mut vantat, &mut fick] { for h in ["hog1", "hog2"] { v.as_object_mut().unwrap().remove(h); } }   // kanin.js
        jamfor("", &vantat, &fick, &|v| if v == ".mark.d" { 0.11 } else { 1e-3 }, &mut max, &mut fel);
        klart("varld()", max, fel);
    }
    #[test]
    fn ljudlistan_som_i_js() {
        let (vantat, fick) = (las("ljud.json"), ljud());
        assert_eq!(vantat.as_array().unwrap().len(), fick.len(), "antal ljud");
        let (mut max, mut fel) = (BTreeMap::new(), vec![]);
        for (i, (a, b)) in vantat.as_array().unwrap().iter().zip(&fick).enumerate() {
            let mut f = vec![];
            if a["fil"] != b["fil"] { f.push(format!("fil: väntat {}, fick {}", a["fil"], b["fil"])); }
            jamfor("", a, b, &|v| if v == ".t" || v == ".vol" { 0.002 } else { 0. }, &mut max, &mut f);
            fel.extend(f.into_iter().map(|x| format!("ljud {i} {x}")));
        }
        klart(&format!("ljud(), {} ljud", fick.len()), max, fel);
    }
}
