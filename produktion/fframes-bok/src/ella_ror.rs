//! Älgens rörelser, delade av avsnitten där den bär filmen (109 Vad gör älgen?, 115 Älgens vecka): det som i JS ligger i älgens riggsida
//! (assets/karaktarer/algen-ella/premium/uttryck.html), i verktyg/rigg-motor.js och i byggstenarna i 109:s alg.js. Allt ger ett ansikte och en
//! pose (Fp) som ella::rita ritar. Flyttat hit ur 109:s alg.rs 2026-12-24; 109:s test (`cargo test --release` där) jämför varje bildruta med JS.
use crate::ella::{Ansikte, FOTTER, Pose};
use crate::rigg::{self, Rigg, StegTal, kl, mix, mix2, mjuk, puls};
use std::{f64::consts::PI, sync::LazyLock};

pub type Fp = (Ansikte, Pose);
pub static R: LazyLock<Rigg> = LazyLock::new(Rigg::ella);
pub static P0: LazyLock<Pose> = LazyLock::new(|| R.pose_som("neutral"));
pub const NEU: [f64; 2] = [8., 8.];      // NEUTRAL.armar
pub fn e(x: f64, a: f64, b: f64) -> f64 { mjuk((x - a) / (b - a)) }
pub fn stund(x: f64, a: f64, b: f64, d: f64) -> f64 { e(x, a, a + d) * (1. - e(x, b - d, b)) }
pub fn mix3(a: [f64; 3], b: [f64; 3], k: f64) -> [f64; 3] { std::array::from_fn(|i| mix(a[i], b[i], k)) }
pub fn p0() -> Pose { P0.clone() }
pub fn param(u: &str) -> Ansikte { R.uttryck(u) }
pub fn blanda(a: &Ansikte, u: &str, k: f64) -> Ansikte { R.blanda(a, &param(u), k) }
pub fn neutral(u: &str, k: f64) -> Ansikte { blanda(&R.neutral(), u, k) }           // blanda('neutral', u, k)
pub fn blanda_pose(a: &Pose, b: &Pose, k: f64) -> Pose { R.blanda_som(a, b, k) }
pub fn pose(namn: &str) -> Pose { R.pose_som(namn) }
pub fn blinka(f: Ansikte, t: f64) -> Ansikte { R.blinka(&f, t) }
/// en rörelse ur kritan::rigg på älgens pose: bara basen ändras
pub fn bas((f, p): Fp, rorelse: impl Fn(&Ansikte, &rigg::Pose) -> (Ansikte, rigg::Pose)) -> Fp { let (f, b) = rorelse(&f, &p.bas); (f, Pose { bas: b, ..p }) }
pub fn vinka(fp: Fp, tl: f64, k: f64) -> Fp { bas(fp, |f, p| R.vinka(f, p, tl, k, 1)) }
/// sattaSig(f, p, tl, d, upp) med KROPPROR0.satta (huk 0,05, landa 0,025, stot 0,03)
pub fn satta_sig(f: &Ansikte, p: &Pose, tl: f64, d: f64, upp: bool) -> Fp {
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
pub fn lagga_sig(f: &Ansikte, p: &Pose, tl: f64) -> Fp {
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
pub fn plocka_upp(tl: f64) -> Fp { plocka(tl, [150., FOTTER]) }
/// plocka_upp från en annan punkt, t.ex. en tallrik (115): kroppen böjer sig mindre ju högre upp saken ligger (0 vid handens vila, 606)
pub fn plocka(tl: f64, fri: [f64; 2]) -> Fp {
    const DL: f64 = 2.2;
    let e = |a: f64, b: f64| e(tl, a, b);
    let kontakt = 0.46 * DL;
    let ner = e(0.18 * DL, kontakt) * (1. - e(kontakt + 0.1 * DL, 0.92 * DL)) * kl(0., 1., (fri[1] - 606.) / (FOTTER - 606.));
    let mot = [kl(-10., 10., (fri[0] - 512.) / 25.), kl(-4., 10., (fri[1] - 430.) / 25.)];
    let mut f = neutral("glad", e(0.6 * DL, 0.85 * DL));
    f.titt = mix2([0., 0.], mot, e(0., 0.12 * DL) * (1. - 0.6 * e(0.6 * DL, 0.9 * DL)));
    let mut p = p0();
    p.rack[0] = e(0.26 * DL, kontakt) * (1. - e(kontakt + 0.12 * DL, 0.9 * DL)); p.sak_fri = [fri[0], fri[1], 0.]; p.sak_lager = 0.;
    let b = &mut p.bas;
    b.hall[0] = mjuk((tl - kontakt) / 0.15); b.luta = -5. * ner; b.boj = -7. * ner;
    b.strack = -0.1 * ner - 0.012 * (PI * kl(0., 1., (tl - kontakt + 0.05) / 0.3)).sin(); b.bred = 0.05 * ner; b.armar[0] = -22. * ner; b.oron = [4. * ner; 2];
    (f, p)
}
pub const FRAM: [f64; 3] = [-130., 118., 22.];   // HAND.fram: greppet framför magen
/// ataDel('bit', tl, 4.6, { bett }): en tugga ur saken i vänster hand
pub fn ata_del(tl: f64, bett: f64) -> Fp {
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
/// ROR.grava: gravDel(t % 4,4, n) med GRAV, ett tag med spaden på 4,4 s, tre tag
pub fn grava(t: f64) -> Fp {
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
pub fn apple_slinga(t: f64) -> Fp { sak_slinga(t % 13.6, [150., FOTTER]) }
/// samma slinga med saken på en annan plats
pub fn sak_slinga(t: f64, fri: [f64; 2]) -> Fp {
    if t < 2.2 { return plocka(t, fri); }
    if t < 3.2 {   // sakFramVag(T - 2.2), HAND.utanpa: hela vägen framför kroppen
        let u = t - 2.2;
        let (w, fram) = (mjuk(u), if u > 0.04 { 1. } else { 0. });
        let (mut f, mut p) = (plocka(2.2, fri).0, p0());
        f.titt = mix2(f.titt, [-6., 9.], w);
        p.sak_grepp = mjuk((u - 0.25) / 0.6);
        let b = &mut p.bas;
        b.hall[0] = 1.; b.armar[0] = FRAM[0] * w; b.fram[0] = fram; b.hand = 1.; b.klapp = (FRAM[1] * mjuk((u - 0.1) / 0.9)).max(0.01); b.arm_y = -20. * fram + FRAM[2] * w;
        return (f, p);
    }
    if t < 7.8 { ata_del(t - 3.2, 0.) } else { ata_del((t - 7.8).min(4.6), 1.) }
}
/// sittBen(v, h) → [ben, benX, benY]
pub fn sitt_ben(v: [f64; 2]) -> [[f64; 2]; 3] {
    let ut = v.map(|g| 78. - 226. * g.to_radians().sin());
    [v, [ut[0], -ut[1]], v.map(|g| -240. + 226. * g.to_radians().cos())]
}
pub const GLADHOPP: [[f64; 3]; 2] = [[0.8, 1.1, 250.], [2.25, 0.75, 95.]];   // [start, tid i luften, höjd]
pub fn glad_hojd(t: f64) -> f64 { GLADHOPP.iter().map(|[t0, d, h]| { let l = kl(0., 1., (t - t0) / d); 4. * h * l * (1. - l) }).sum() }
pub fn gladhopp(t0: f64) -> Fp {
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
pub fn minstund(t: f64, ut: f64, efter: f64, d: f64) -> f64 { mjuk((t - 0.3 - efter) / d) * (1. - mjuk((t - ut - 0.5 * efter) / 0.45)) }
pub fn klurig(t0: f64) -> Fp {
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
pub fn mallig(t0: f64) -> Fp {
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
/// medSvans: vilsvansen, eftersläpet och viften ovanpå en rörelse
pub fn med_svans(rorelse: impl Fn(f64) -> Fp, t: f64) -> Fp {
    let (f, mut p) = rorelse(t);
    let lage = |u: f64| { let q = rorelse((t - u).max(0.)).1; (q.golv[0] - q.bas.lyft + 300. * q.bas.strack, q.bas.luta + q.bas.boj) };
    let (a, b, vaken) = (lage(0.04), lage(0.2), 1. - f.sov);
    let upp = if (a.0 - b.0).abs() > 250. { 0. } else { a.0 - b.0 };
    p.bas.svans += kl(-20., 20., 0.15 * upp - 1.2 * (a.1 - b.1)) + vaken * 3. * (3. * t).sin() + 9. * f.glad[0].min(f.glad[1]) * vaken * (4. * PI * t).sin();
    (f, p)
}
pub fn ror(rorelse: impl Fn(f64) -> Fp, t: f64) -> Fp { let (f, p) = med_svans(rorelse, t); (Ansikte { armar: NEU, ..f }, p) }
/// star(u, pose, { rikt }, { titt })
pub fn star(u: &str, po: &str, rikt: f64, titt: Option<[f64; 2]>) -> Fp {
    let (mut f, mut p) = (param(u), pose(po));
    p.bas.rikt = rikt; if let Some(v) = titt { f.titt = v; }
    (f, p)
}
pub fn bl(a: Fp, b: Fp, k: f64) -> Fp { if k <= 0. { a } else if k >= 1. { b } else { (R.blanda(&a.0, &b.0, k), blanda_pose(&a.1, &b.1, k)) } }
/// lev: står och väntar, ser sig om, blinkar
pub fn lev(fp: Fp, t: f64) -> Fp { let (f, p) = bas(fp, |f, p| R.vila(f, p, t)); (blinka(f, t), p) }
pub fn lin(s: f64, n: &[(f64, f64)]) -> f64 {
    let mut i = 0;
    while i < n.len() - 2 && s >= n[i + 1].0 { i += 1; }
    let ((a, va), (b, vb)) = (n[i], n[i + 1]);
    va + (vb - va) * kl(0., 1., (s - a) / (b - a))
}
pub fn ser() -> Fp { star("glad", "neutral", 0.55, Some([12., 1.])) }    // SER: ser åt höger
pub fn glad(t: f64) -> Fp { lev(star("glad", "neutral", 0., None), t) }  // GLAD
pub fn till() -> Fp { star("glad", "neutral", 0.3, Some([9., 0.])) }     // TILL: tittar på kaninen
/// fard: sträckan x0 → x1 på T s, med mjuk start (in_ s) och mjukt stopp (ut s)
pub fn fard(s: f64, x0: f64, x1: f64, t: f64, in_: f64, ut: f64) -> f64 {
    let v = (x1 - x0) / (t - in_ / 2. - ut / 2.);
    let u = kl(0., t, s);
    let r = (u - (t - ut)).max(0.);
    x0 + v * (if in_ > 0. { u.min(in_).powi(2) / (2. * in_) } else { 0. } + kl(0., t - in_ - ut, u - in_) + if ut > 0. { r - r * r / (2. * ut) } else { 0. })
}
/// byt(f, u, k): ett annat ansikte, med armarna och kroppen kvar
pub fn byt_f(f: Ansikte, u: &Ansikte, k: f64) -> Ansikte { if k > 0. { Ansikte { armar: f.armar, luta: f.luta, strack: f.strack, ..R.blanda(&f, u, k) } } else { f } }
pub fn byt(f: Ansikte, u: &str, k: f64) -> Ansikte { byt_f(f, &param(u), k) }
pub fn somn(k: f64) -> Ansikte { blanda(&param("glad"), "somnig", k) }
/// gasp(s, a, b): gäspningen, munnen 0–1 och ögonen 0–1
pub fn gasp(s: f64, a: f64, b: f64) -> [f64; 2] { [e(s, a, a + 0.35) * (1. - e(s, b - 0.4, b)), e(s, a + 0.1, a + 0.25) * (1. - e(s, b - 0.25, b - 0.1))] }
pub fn gasp_fp((mut f, mut p): Fp, [m, q]: [f64; 2]) -> Fp {
    f.lock = mix2(f.lock, [0.; 2], q); f.sov = q; f.ogon_y = mix(f.ogon_y, -3., q); f.streck = mix(f.streck, 0., e(m, 0., 0.3));
    let oppen = [24., 30., 0., 472.];
    f.mun = std::array::from_fn(|i| mix(f.mun[i], oppen[i], m)); f.oron = mix2(f.oron, [14.; 2], m); f.armar = mix2(f.armar, [4.; 2], m);
    p.bas.strack += 0.04 * m; p.bas.upp += 0.3 * m;
    (f, p)
}
/// HANDEN: handen mot mulen (armen ur äpplets väg till munnen)
pub fn handen() -> Pose {
    let mut p = med_svans(apple_slinga, 4.5).1;
    p.sak_bett = 0.; p.sak_mun = 0.;
    let b = &mut p.bas; (b.armar, b.klapp, b.arm_y, b.strack, b.upp) = ([-146., 0.], 128., -58., 0.03, 0.25);
    p
}
/// gungande fniss: kroppen skakar lite (0,014 × sin 3 Hz)
pub fn fniss(p: &mut Pose, s: f64, k: f64) { p.bas.strack += 0.014 * (2. * PI * 3. * s).sin() * k; }
/// En bit av gången: sträckan x0 → x1 på t s (fard). Ger platsen, antal steg, stegens styrka, ansiktet och posen. Stegen räknas ur sträckan
/// (px per steg); där den startar eller stannar vänder den sig mot tittaren.
#[allow(clippy::too_many_arguments)]
pub fn gang(s: f64, x0: f64, x1: f64, t: f64, in_: f64, ut: f64, px: f64, styrka: f64) -> (f64, f64, f64, Fp) {
    let x = fard(s, x0, x1, t, in_, ut);
    let n = (x - x0).abs() / px;
    let start = |d: f64| if in_ > 0. { e(s, 0., d) } else { 1. };
    let stopp = |a: f64, b: f64| if ut > 0. { 1. - e(s, t - a, t - b) } else { 1. };
    let (amp, vand) = (styrka * start(0.4).min(stopp(0.4, 0.03)), start(0.5).min(stopp(0.5, 0.05)));
    let ts = n * 0.4167;
    let (f, mut p) = R.steg(ts, amp, (x1 - x0).signum() * vand, (ts * 5.).sin(), &StegTal { luta: 4., boj: true });
    p.svans = 8. * (n * PI).sin() * amp;
    (x, n, amp, (blinka(f, s + 0.01 * x0), Pose { bas: p, ..p0() }))
}
/// Sover på golvkudden, tl s efter att den börjar lägga sig: lagga_sig med benen vilande mot kudden, sedan andas den
pub fn sover_pa_kudde(tl: f64) -> Fp {
    const LIGGV: f64 = 0.84;
    let (f, mut p) = lagga_sig(&somn(1.), &P0, tl);
    let k = p.ligg / -90.;
    let [ben, ben_x, ben_y] = sitt_ben([58., -22.]);   // LIGGBEN: benen vilar mot kudden
    p.ligg *= LIGGV; p.ben_x = mix2(p.ben_x, ben_x, k); p.bas.ben = mix2(p.bas.ben, ben, k); p.bas.ben_y = mix2(p.bas.ben_y, ben_y, k);
    (f, p)
}
/// så högt över golvet den är på väg upp på kudden (ett litet hopp, KUDDLYFT 132)
pub fn upp_pa_kudde(tl: f64) -> f64 { let k = e(tl, 0.15, 0.75); 132. * k + 46. * (PI * k).sin() }
/// sandkornen när älgen tippar spaden (kornL), k = posens kast, kring punkten där bladet tippar: [x, y, r, täckning]
pub fn sandkorn(k: f64, [x, y]: [f64; 2]) -> Vec<[f64; 4]> {
    if k <= 0. || k >= 1. { return vec![]; }
    (0..8).map(|i| { let i = i as f64; let (a, r) = (-0.5 - i * 0.3, (40. + 70. * ((i * 0.618) % 1.)) * (0.3 + 0.7 * k));
        [x + a.cos() * r * 1.2, y + a.sin() * r + 150. * k * k, 6. + (i % 3.) * 3., 1. - k * k] }).collect()
}
