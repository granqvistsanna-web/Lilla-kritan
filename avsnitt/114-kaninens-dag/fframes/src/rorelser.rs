//! Riggprovets rörelser: klockslaget, solen och månen, och var kaninen och sakerna är vid tiden s i varje klipp. Bara tal (video.rs ritar).
//! Kaninen i världen (`Fig`, `Hand`), handfatet och `borstar` kommer ur 112. Världen: marken på y 900, 1 px = 1 px i bild vid zoom 1.
use kritan::rigg::{Ansikte, Pose, StegTal, kl, liv, mix, mix2, mjuk};
pub use crate::r112::{Fig, Hand, K, KANIN, M, MADRASS, MARK, P2, SS, e, fl, hand, kring, mul, pa, sk, stund, sv, svg, vr};
use crate::r112;
use std::f64::consts::PI;

// ---- klockan ----
/// när visaren börjar glida i klockbilden
pub const T0: f64 = 0.8;
/// klockbilderna: klockslaget före och efter på dygnet (15 = tre på eftermiddagen, 19 = sju på kvällen)
pub const GLID: [P2; 7] = [[5., 7.], [7., 10.], [10., 12.], [12., 15.], [15., 17.], [17., 18.], [18., 19.]];
/// den sista klockbilden, där visaren har gått hela varvet
pub const SIST: usize = GLID.len() - 1;
/// glidningens tid: 0,5 s per timme, minst 1,2 s och högst 3 s
pub fn glidtid([a, b]: P2) -> f64 { (0.5 * (b - a)).clamp(1.2, 3.) }
/// klockslaget, det enda tal som styr visaren, solen och månen
pub fn klockslag(n: usize, s: f64) -> f64 { let g = GLID[n]; mix(g[0], g[1], e(s, T0, T0 + glidtid(g))) }
/// den korta visarens vinkel, medurs från tolv
pub fn visare(h: f64) -> f64 { h * 30. }
/// avståndet från klockans mitt: i bågen, och helt gömd bakom klockan (som går upp och ner som bakom en kulle)
/// 450 (före 480) sedan Sanna 2026-12-30 (*"sun is clipped"*): klockan tolv är strålarna minst 30 px från bildens överkant
pub const BAGE: f64 = 450.; pub const BAKOM: f64 = 195.;
/// solens [vinkel (180 vänster, 90 rakt över), avstånd]: tabellen i receptet, rakt mellan klockslagen
pub fn solen(h: f64) -> P2 {
    if h < 7. { let k = e(h, 5.7, 7.); return [mix(185., 163., k), mix(BAKOM, BAGE, k)]; }
    if h > 18. { let k = e(h, 18., 18.65); return [mix(17., -5., k), mix(BAGE, BAKOM, k)]; }
    let l = [[7., 163.], [10., 125.], [12., 90.], [18., 17.]];
    let i = l.iter().rposition(|p| p[0] <= h).unwrap().min(2);
    [mix(l[i][1], l[i + 1][1], (h - l[i][0]) / (l[i + 1][0] - l[i][0])), BAGE]
}
/// månens [vinkel, avstånd] och hur mycket stjärnan lyser
pub fn manen(h: f64) -> (P2, f64) { let k = 1. - e(h, 5., 6.3) + e(h, 18.35, 19.); ([mix(40., 62., k), mix(BAKOM, BAGE, k)], kl(0., 1., (k - 0.85) / 0.15)) }
/// när visaren är framme
pub fn framme(n: usize) -> f64 { T0 + glidtid(GLID[n]) + 0.05 }
/// När siffran får sin platta (och dinget hörs): när visaren är framme, men vid tre och sex först i svaret. Där frågar Malin innan (rad 60 och
/// 32b), och klippet står stilla medan barnet gissar
pub fn lyser(n: usize) -> f64 { framme(n) + if FRAGA.contains(&n) { 0.3 } else { 0. } }
pub const FRAGA: [usize; 2] = [3, 5];
/// i sista klockbilden (rad 40): plattorna tänds en i taget med start här, 0,5 s mellan, och slocknar
pub const VARV: f64 = 4.0;
pub const VARVET: [usize; 6] = [7, 10, 12, 3, 5, 6];
/// färgen för varje klockslag (Sanna 2026-12-24), i klockbildernas ordning: sju gul, tio grön, tolv orange, tre turkos, fem rosa, sex blå, sju på kvällen lila
pub const FARG: [&str; 7] = ["#FFD84D", "#9AD47A", "#FFAC52", "#6FCFC0", "#F59DB1", "#8CC9EE", "#C6B4F0"];
/// väggens ljusa färg före klockbild 0 (natten) och efter klockbild n (n + 1): samma färg som plattan, ljus
/// En knapp femtedel närmare plattans färg sedan 2026-12-30 (*"polish design"*): ljuset mitt på väggen (video.rs, `ljus`) lyfter mitten tillbaka,
/// så väggen är lika ljus runt kaninen som förut och djupare ut mot kanterna. Före: 231 224 248, 255 243 196, 223 241 211, 255 227 199, 213 241 236, 252 225 230, 216 236 249
pub const VAGG: [[f64; 3]; 8] = [[224., 214., 246.], [255., 237., 170.], [208., 235., 191.], [255., 215., 173.], [191., 234., 226.], [250., 210., 218.], [199., 228., 247.], [224., 214., 246.]];
/// väggens färg följer visaren: den tonar från förra klockslagets till nästas medan visaren glider
pub fn vagg(n: usize, s: f64) -> String { let [r, g, b] = vaggfarg(n, s); format!("rgb({r:.0},{g:.0},{b:.0})") }
/// väggens färg gånger sig själv: samma färg, en ton mörkare (mönstret på väggen)
pub fn vaggton(n: usize, s: f64) -> String { let [r, g, b] = vaggfarg(n, s).map(|c| c * c / 255.); format!("rgb({r:.0},{g:.0},{b:.0})") }
pub fn vaggfarg(n: usize, s: f64) -> [f64; 3] { let ([a, b], h) = (GLID[n], klockslag(n, s)); let k = (h - a) / (b - a);
    std::array::from_fn(|i| mix(VAGG[n][i], VAGG[n + 1][i], k)) }
/// plattans färg bakom siffran i klockbild n
pub fn farg(n: usize, siffra: usize) -> &'static str { if n == SIST && siffra == 7 { FARG[SIST] } else { FARG[VARVET.iter().position(|v| *v == siffra).unwrap_or(0)] } }
/// siffran n:s platta: storlek (0 = ingen) och siffrans hopp 0–1
pub fn platta(n: usize, siffra: usize, s: f64) -> P2 {
    let tim = |h: f64| (h as usize + 11) % 12 + 1;
    let tand = |t: f64| { let u = kl(0., 1., (s - t) / 0.3); [mjuk(u) + 0.14 * (PI * u).sin(), (PI * u).sin()] };
    let [a, b] = GLID[n];
    let mut ut = [0.; 2];
    if n > 0 && tim(a) == siffra { ut[0] = 1. - e(s, T0, T0 + 0.25); }
    if tim(b) == siffra { ut = tand(lyser(n)); }
    if n == SIST && let Some(i) = VARVET.iter().position(|v| *v == siffra) {
        let q = tand(VARV + 0.5 * i as f64);
        // sjuan lyser redan: den pulserar, och är den enda som är tänd kvar
        ut = if i == 0 { [ut[0] * (1. + 0.14 * q[1]), ut[1] + q[1]] } else { let slackt = VARV + 3.4 + 0.15 * i as f64; [q[0] * (1. - e(s, slackt, slackt + 0.3)), q[1]] };
    }
    ut
}
/// ett tick för varje siffra visaren går förbi
pub fn tickar(n: usize) -> Vec<f64> {
    let [a, b] = GLID[n];
    (a as usize + 1..=b as usize).map(|h| (0..3000).map(|i| T0 + i as f64 / 1000.).find(|s| klockslag(n, *s) >= h as f64 - 0.02).unwrap()).collect()
}

// ---- kaninen: samma småhjälpare som i 112 (privata där) ----
pub(crate) fn u(n: &str) -> Ansikte {
    let mut f = if n == "gasp" { let mut f = KANIN.uttryck("sover"); f.streck = 0.; f.kind = 1.; f.strack = 1.; f.bryn = 1.; f.bryn_y = [-10.; 2]; f } else { kritan::kanel::ny_uttryck(&KANIN, n) };
    f.armar = [8.; 2]; f
}
pub(crate) fn bl(a: &Ansikte, b: &Ansikte, k: f64) -> Ansikte { if k <= 0. { a.clone() } else if k >= 1. { b.clone() } else { KANIN.blanda(a, b, k) } }
/// ansiktet genom en lista [(från s, uttryck)]: varje byte tar 0,15 s, så att inget blir stående halvvägs
pub(crate) fn ansikten(s: f64, l: &[(f64, &str)]) -> Ansikte { l.iter().skip(1).fold(u(l[0].1), |f, (a, n)| bl(&f, &u(n), e(s, *a, a + 0.15))) }
pub(crate) fn p0() -> Pose { KANIN.pose0() }
fn sitt() -> Pose { let mut p = KANIN.pose("sitter"); p.armar = [0.; 2]; p }
fn huk(p: &mut Pose, k: f64) { p.strack -= 0.08 * k; p.bred += 0.05 * k; }
/// ett lugnt hopp från a till b (d s, h px upp): laddar först (huk, öronen bakåt), sträcks i luften och tar emot i knäna
pub(crate) fn hopp(s: f64, t0: f64, d: f64, a: P2, b: P2, h: f64, p: &mut Pose) -> P2 {
    let q = kl(0., 1., (s - t0) / d);
    let ladda = stund(s, t0 - 0.5, t0 + 0.08, 0.25);
    huk(p, ladda + 0.9 * stund(s, t0 + d - 0.04, t0 + d + 0.36, 0.17));
    let luft = (PI * q).sin();
    p.strack += 0.03 * luft; p.ben_y = p.ben_y.map(|v| v - 26. * luft);
    let fall = (1. - 2. * q) * stund(s, t0, t0 + d, 0.12);
    p.oron = p.oron.map(|o| o - 7. * fall + 16. * ladda); p.armar = p.armar.map(|v| v + 24. * luft - 8. * ladda);
    [mix(a[0], b[0], mix(q, mjuk(q), 0.4)), mix(a[1], b[1], q) - 4. * h * q * (1. - q)]
}
/// Gången från x0 till x1 med mjuk start och stopp: (hur mycket den går, ansikte, pose, x)
pub(crate) fn gar(s: f64, t0: f64, d: f64, x0: f64, x1: f64) -> (f64, Ansikte, Pose, f64) {
    const R: f64 = 0.45;
    let t = kl(0., d, s - t0);
    let vag = if t < R { t * t / (2. * R) } else if t < d - R { t - R / 2. } else { d - R - (d - t).powi(2) / (2. * R) } * (x1 - x0) / (d - R);
    let (amp, sg, n) = (stund(s, t0, t0 + d, R), (x1 - x0).signum(), vag.abs() / 112.5);
    let (f, mut p) = KANIN.steg(n * 0.4167, amp, sg * amp, (n * 2.).sin(), &StegTal { luta: 4., boj: true });
    p.svans = 8. * (n * PI).sin() * amp;
    (amp, f, p, x0 + vag)
}
// Armen pekar alltid ut från axeln: tassens plats ges som (riktning, avstånd) kring den, så att roten ligger i pälsen och inte syns avklippt.
const AXEL: [P2; 2] = [[212., 567.], [799., 566.]];
/// (rikt som i `Hand`, avståndet från axeln) för punkten q i riggen
fn pol(i: usize, q: P2) -> P2 {
    let (x, y) = ((AXEL[i][0] - q[0]) * if i == 0 { -1. } else { 1. }, q[1] - AXEL[i][1]);
    let v = -y.atan2(x).to_degrees();
    [if v > 90. { v - 360. } else { v }, x.hypot(y)]
}
/// pekar armen neråt lutar den lite inåt upptill, så att roten inte sticker ut vid sidan av kroppen
fn inat(v: f64) -> f64 { if (-180. ..0.).contains(&v) { -18. * v.to_radians().sin().powi(2) } else { 0. } }
fn ur_pol(i: usize, [v, r]: P2) -> Hand { let (sn, c) = v.to_radians().sin_cos(); hand(AXEL[i][0] + if i == 0 { r * c } else { -r * c }, AXEL[i][1] - r * sn, (v + inat(v)).max(-225.), 1.) }
/// tassen i riggens punkt q, dock minst 100 px från axeln
fn tass(i: usize, q: P2) -> Hand { let [v, r] = pol(i, q); ur_pol(i, [v, r.max(100.)]) }
/// tassen svänger från a till b i en båge kring axeln. in_: hur mycket den dras in på vägen
fn svang(i: usize, a: Hand, b: Hand, k: f64, in_: f64) -> Hand { let mut q = mix2(pol(i, a.mal), pol(i, b.mal), k); q[1] *= 1. - in_ * (PI * k).sin(); ur_pol(i, q) }
/// från riggens egen vilande arm (k 0) till h (k 1)
pub(crate) fn fran_vila(fig: &Fig, i: usize, h: Hand, k: f64) -> Hand {
    if k <= 0. { return Hand { k: 0., ..h }; }
    let mut f = fig.clone(); f.hand[i].k = 0.;
    let mut q = svang(i, tass(i, f.nar(f.varld(f.tass(i).0))), h, k, 0.);
    q.rikt -= (1. - k) * inat(pol(i, q.mal)[0]);
    q
}
/// tassarna på magen, klapp: px upp och ner
pub(crate) fn magen(klapp: f64) -> [Hand; 2] { [tass(0, [402., 650. + klapp]), tass(1, [620., 650. - klapp])] }

// ---- armens rot ----
/// muggen i 114 står 14 px till höger om 112:s, så att det finns päls mellan den och kroppens kant där armen kan tona bort
pub const MUGG: P2 = [r112::MUGG[0] + 14., r112::MUGG[1]];
/// punkten d px från tassens mitt mot axeln och w px åt sidan, i figurens grupp (armens bilder pekar åt (0,76, −0,65))
pub(crate) fn pa_armen(q: &Fig, i: usize, d: f64, w: f64) -> P2 {
    let (sg, (m, v)) = (if i == 0 { 1. } else { -1. }, q.tass(i));
    pa(mul(fl(m[0], m[1]), vr(v)), [sg * (0.76 * d - 0.65 * w), -0.65 * d - 0.76 * w])
}
/// Är punkten i figurens grupp minst r px innanför kroppens kant? Kroppen är ett ägg: två halva ellipser, mätta i kanel-body-tom.png
pub(crate) fn i_kroppen(q: &Fig, p: P2, r: f64) -> bool {
    let [x, y] = otryckt(q, p);
    ((x - 506.5) / (272. - r)).hypot((y - 575.) / (if y < 575. { 379. } else { 252. } - r)) < 1.
}
/// äggets kontur, 4 px utanför kanten (dit når kroppens vita kant), och kroppens tryck och sträckning som matris
pub const AGG: &str = "M230.5 575 A276 383 0 0 1 782.5 575 A276 256 0 0 1 230.5 575Z";
pub fn tryck(q: &Fig) -> M { let (sx, sy) = (1. + q.p.bred, q.f.strack + q.p.strack); [sx, 0., 0., sy, 512. * (1. - sx), q.fot() * (1. - sy) + q.p.sank] }
/// punkten utan trycket
fn otryckt(q: &Fig, [x, y]: P2) -> P2 { let m = tryck(q); [(x - m[4]) / m[0], (y - m[5]) / m[3]] }
/// sakerna i klippet v som ligger vid vänster arm: rutan i världen [x0, y0, x1, y1], och om den ligger framför armen (tvättstället och muggen) eller bakom
pub type Saker = Vec<([f64; 4], bool)>;
pub fn vid_armen(v: Klipp, s: f64) -> Saker {
    match v {
        Borstar => vec![([MUGG[0] - 50., r112::LAPP + 2., 1e4, 1e4], true), ([MUGG[0] - 32., MUGG[1] - 62., MUGG[0] + 32., MUGG[1]], true)],
        Bygger => (0..4).map(|i| { let ([x, y], [b, h]) = (kloss(i, s).0, KLOSS[i].2); ([x - b - 4., y - h - 4., x + b + 4., y + h + 4.], false) }).collect(),
        _ => vec![],
    }
}
/// slät päls r px innanför kroppens kant: inte magen, och ingen sak. Det som ligger bakom tvättstället syns inte
pub(crate) fn slat_pals(q: &Fig, p: P2, r: f64, saker: &Saker) -> bool {
    let ([x, y], [mx, my]) = (q.varld(p), otryckt(q, p));
    if let Some((_, framfor)) = saker.iter().find(|([x0, y0, x1, y1], _)| x > *x0 && x < *x1 && y > *y0 && y < *y1) { return *framfor; }
    i_kroppen(q, p, r) && ((mx - 512.) / 160.).hypot((my - 703.) / 158.) > 1.
}
/// Göms tassen (nästan) helt när armen ligger bakom kroppen?
pub(crate) fn gomd_tass(q: &Fig, i: usize) -> bool { i_kroppen(q, q.tass(i).0, -5.) }
/// Var den främre armens rot tonas bort. Över kroppen (`ton` finns): [hel till, borta från], px från tassens mitt mot axeln, helt i slät päls.
/// Annars ligger armen bakom kroppen, och den främre slutar vid kroppens kant (`agg`), över samma arm i lagret bakom.
/// drag: armen sträcks så att den räcker. in_: så långt glider den in mot kroppen om roten ändå skulle sticka ut
pub struct Rot { pub ton: Option<P2>, pub drag: f64, pub in_: f64 }
pub fn rot(q: &Fig, i: usize, saker: &Saker) -> Rot {
    let (tom, borst) = (vec![], matches!(saker.first(), Some((_, true))));
    let saker = if i == 0 { saker } else { &tom };
    // toningens mitt är slät päls, och armens sidor når inte ut till kroppens kant (när den ligger går armen längs kanten, under täcket)
    let vid = |d: f64, w: f64, x: f64| { let p = pa_armen(q, i, d, w); [p[0] + x, p[1]] };
    let pals = |d: f64, x: f64| [-20., -10., 0., 10., 20.].iter().all(|w| slat_pals(q, vid(d, *w, x), 14., saker))
        && (q.ligg > 0.5 || [-38., 38.].iter().all(|w| i_kroppen(q, vid(d, *w, x), 4.) || slat_pals(q, vid(d, *w, x), 4., saker)));
    // klossen täcker nästan hela pälsen mellan tassen och kroppens kant medan den lyfts till magen (0,2 s): då räcker en kort, smal remsa
    let smal = |d: f64| [-8., 0., 8.].iter().all(|w| slat_pals(q, pa_armen(q, i, d, *w), 8.5, saker));
    let sok = |bredd: usize, max: usize, ok: &dyn Fn(f64) -> bool| (60..=if borst { 185 } else { 160 }).rev().map(f64::from).find(|b| (0..=bredd / 4).all(|n| ok(b - 4. * n as f64)))
        .map(|b| [(bredd..=max).map(|n| b - n as f64).take_while(|a| ok(*a)).last().unwrap_or(b - bredd as f64), b]);
    let [tx, ty] = q.varld(q.tass(i).0);
    let haller = saker.iter().any(|([x0, y0, x1, y1], _)| tx > *x0 && tx < *x1 && ty > *y0 && ty < *y1);
    let sg = if i == 0 { 1. } else { -1. };
    // skulle tassen gömmas bakom kroppen kommer armen fram framför den i stället, så långt in (x) att toningen får plats
    let langst = if gomd_tass(q, i) && !haller { 90 } else { 0 };
    if let Some((ton, x)) = (0..=langst).step_by(3).find_map(|x| { let x = sg * x as f64;
        if !i_kroppen(q, vid(0., 0., x), -45.) { return None; }
        sok(24, 45, &|d| pals(d, x)).or_else(|| if haller { sok(4, 20, &smal) } else { None }).map(|ton| (ton, x)) }) {
        return Rot { ton: Some(ton), drag: (ton[1] / 160.).max(1.), in_: x };
    }
    let gomd = |d: f64, x: f64| [(15., -30.), (0., 0.), (15., 30.)].iter().all(|(b, w)| { let p = pa_armen(q, i, d - b, *w); i_kroppen(q, [p[0] + x, p[1]], 4.) });
    if let Some(d) = (188..=270).map(f64::from).find(|d| gomd(*d, 0.)) { return Rot { ton: None, drag: d / 188., in_: 0. }; }
    Rot { ton: None, drag: 1., in_: sg * (0..90).map(f64::from).find(|x| gomd(188., sg * x)).unwrap_or(90.) }
}

// ---- sängen: vaknar och somnar ----
/// där kaninen sitter på sängen, och där den står framför den
const SITT: P2 = [-40., MADRASS + 46.]; pub const FRAMFOR: P2 = [-110., MARK];
/// Kaninen på sängen: ligg 0 sitter, 1 ligger på sidan med huvudet på kudden (112:s blundar, utan nallen). hang: hur mycket [undre, övre] örat hänger
pub(crate) fn i_sangen(f: Ansikte, s: f64, ligg: f64, hang: P2, luta: f64) -> Fig {
    let mut f = f; f.oron = mix2(f.oron, [0.; 2], ligg);
    let mut p = sitt();
    let a = (1. - (2. * PI * s / 3.8).cos()) / 2.;
    p.strack += 0.014 * a; p.bred += 0.007 * a;
    p.luta = luta;
    p.bred -= 0.13 * ligg; p.sank *= 1. - 0.6 * ligg; p.ben = mix2(p.ben, [6., -30.], ligg); p.svans = 178. * ligg; p.ben_y = mix2(p.ben_y, [-44.; 2], ligg);
    p.oron = [10. * ligg * hang[0], -16. * ligg * hang[1]];
    let mut fig = Fig::ny(f, p, mix(SITT[0], -55., ligg), mix(SITT[1], MADRASS + 14., ligg));
    fig.ligg = r112::LIGG * ligg; fig.vat = [36. * ligg * hang[0], -44. * ligg * hang[1]];
    fig
}
/// täckets matris: 0 vikt vid fotändan, 1 uppdraget över magen
pub fn tacke(u: f64) -> (M, f64) {
    let (sx, sy, ner) = (mix(0.2, 0.267, u), mix(0.3, 0.713, e(u, 0., 0.7)), (5. * u).to_radians().tan());
    (mul(mul(mul(fl(436., MADRASS + mix(46., 55., u)), [1., ner, 0., 1., 0., 0.]), sk(sx, sy)), fl(-1310., -470.)), (sx * sy).sqrt())
}
/// tassarna över täckets kant när kaninen ligger: samma två punkter på täcket hur långt upp det än är draget (u)
pub(crate) fn pa_kanten(fig: &Fig, u: f64) -> [Hand; 2] {
    let (y, uppe, x) = (fig.varld([512., 512.])[1], tacke(1.).0, 112.);
    std::array::from_fn(|i| tass(i, fig.nar(pa(tacke(u).0, [x, (y + [105., -82.][i] - pa(uppe, [x, 0.])[1]) / uppe[3]]))))
}
/// Nallen (30/12, *"nallen also v2"*): bildens mitt i världen, lutning, och om den blundar. Den sitter på madrassen till höger om kaninen, och ligger
/// i famnen när kaninen sover. Den studsar till när kaninen hoppar ur sängen och i den
pub const NS: f64 = 0.4;
pub fn nallen(v: Klipp, s: f64, fig: &Fig) -> (P2, f64, f64) {
    let vaknar = v == Vaknar;
    let i_famn = if vaknar { 1. - e(s, 4.5, 5.4) } else { e(s, 4.3, 5.1) };
    let studs = { let q = (s - if vaknar { VAKNA_HOPP[0] + 0.05 } else { SOMNA_HOPP[0] + SOMNA_HOPP[1] }).max(0.); 34. * (-3.2 * q).exp() * (2. * PI * 1.25 * q).sin().abs() };
    let q = mix2([196., MADRASS + 26. - 410. * NS * K - studs], fig.varld([512., mix(742., 706., fig.ligg)]), i_famn);
    ([q[0], q[1] - 26. * (PI * i_famn).sin()], mix(6., fig.p.luta - 90. * fig.ligg, i_famn), if vaknar { 1. - e(s, 3.3, 3.45) } else { e(s, 9.2, 9.35) })
}
pub const VAKNA_HOPP: P2 = [11.2, 0.85];
pub fn vaknar_tacke(s: f64) -> f64 { 1. - e(s, 3.6, 4.3) }
pub fn vaknar(s: f64) -> Fig {
    // ett öra far upp och svänger till, sedan det andra
    let ora = |t: f64| { let q = (s - t).max(0.); if q == 0. { 1. } else { (-6. * q).exp() * (2. * PI * 1.3 * q).cos() } };
    let gasp = stund(s, 5.95, 7.55, 0.5);
    let mut f = ansikten(s, &[(0., "sover"), (3.05, "glad"), (5.8, "gasp"), (7.5, "jatteglad"), (8.7, "glad"), (9.3, "jatteglad"), (10.4, "glad"), (11.3, "jatteglad"), (12.9, "glad")]);
    if s > 5.7 && s < 7.75 { f.mun = [mix(f.mun[0], 27., gasp), mix(f.mun[1], 30., gasp), mix(f.mun[2], 0.2, gasp), mix(f.mun[3], 470., gasp)]; }
    let ligg = 1. - e(s, 4.55, 5.7);
    let mut fig = i_sangen(f, s, ligg, [ora(2.35), ora(1.6)], -5. * stund(s, 4.45, 5.5, 0.5));
    if s < VAKNA_HOPP[0] - 0.7 {
        let str_ = stund(s, 5.75, 7.75, 0.55);
        fig.p.strack += 0.055 * str_; fig.p.bred -= 0.02 * str_; fig.p.armar = [78. * str_; 2]; fig.p.upp = 0.35 * gasp; fig.p.oron = fig.p.oron.map(|o| o + 12. * gasp);
        if s > 9.35 { (fig.f, fig.p) = KANIN.nicka(&fig.f, &fig.p, s - 9.35, 1.15, 2.); }
    } else {
        fig.p = KANIN.blanda_rak(&fig.p, &liv(&fig.f, &p0(), s), e(s, VAKNA_HOPP[0], VAKNA_HOPP[0] + 0.4));
        let q = hopp(s, VAKNA_HOPP[0], VAKNA_HOPP[1], SITT, FRAMFOR, 150., &mut fig.p);
        (fig.x, fig.y) = (q[0], q[1]);
    }
    // som när den somnar, baklänges: övre tassen släpper täckets kant, den nedre skjuter ner det, och båda vilar på magen medan den sätter sig upp
    let (k, m, kant) = ([e(s, 4.25, 4.75), e(s, 3.55, 4.0)], magen(0.), pa_kanten(&fig, vaknar_tacke(s)));
    fig.hand = std::array::from_fn(|i| fran_vila(&fig, i, svang(i, kant[i], m[i], k[i], 0.), 1. - e(s, 5.2, 5.7)));
    fig
}
pub const SOMNA_HOPP: P2 = [2.95, 0.85];
pub const KIK: P2 = [11.9, 13.1];
pub fn somnar_tacke(s: f64) -> f64 { e(s, 6.55, 7.6) }
pub fn somnar(s: f64) -> Fig {
    if s < SOMNA_HOPP[0] + SOMNA_HOPP[1] + 0.5 {
        let (amp, gf, gp, x) = gar(s, -0.6, 2.7, 520., FRAMFOR[0]);
        let mut f = bl(&ansikten(s, &[(0., "glad"), (SOMNA_HOPP[0], "jatteglad"), (3.9, "glad")]), &gf, amp);
        f.titt = mix2(f.titt, [-6., 0.], stund(s, 1.5, 2.6, 0.3));
        let mut p = KANIN.blanda_rak(&KANIN.blanda_rak(&liv(&f, &p0(), s), &gp, if amp > 0. { 1. } else { 0. }), &{ let mut q = sitt(); q.oron = [0.; 2]; q }, e(s, SOMNA_HOPP[0] + 0.4, SOMNA_HOPP[0] + SOMNA_HOPP[1]));
        let q = hopp(s, SOMNA_HOPP[0], SOMNA_HOPP[1], [x, MARK], SITT, 160., &mut p);
        return Fig::ny(f, p, q[0], q[1]);
    }
    let f = ansikten(s, &[(0., "glad"), (8.9, "sover")]);
    // efter "God natt, kaninen.": ett öga kikar, och stängs igen (112:s)
    let kik = stund(s, KIK[0], KIK[1], 0.12);
    let f = if kik > 0. { let mut f = u("glad"); f.lock = [1., 1. - kik]; f.ogon_s = [1.; 2]; f.titt = [3. * kik, 0.]; f.le = 1.4; f } else { f };
    let mut fig = i_sangen(f, s, e(s, 4.9, 6.4), [e(s, 5.6, 6.4), e(s, 9.3, 10.2) * (1. - 0.4 * kik)], -5. * stund(s, 4.5, 5.8, 0.5));
    // nedre tassen tar kanten först och drar upp täcket, den övre tar i när kanten når den
    let (k, m, kant) = ([e(s, 6.0, 6.55), e(s, 6.85, 7.3)], magen(0.), pa_kanten(&fig, somnar_tacke(s)));
    fig.f.titt = mix2(fig.f.titt, [-8., 2.], stund(s, 4.2, 5.4, 0.3));
    fig.hand = std::array::from_fn(|i| fran_vila(&fig, i, svang(i, m[i], kant[i], k[i], 0.), e(s, 4.4, 5.0)));
    fig
}

// ---- bygger tornet ----
pub const KS: f64 = 0.3;   // klossarna ca 109 px höga, så att armen når den översta
/// tornet nerifrån och upp: bilden, bildens mitt, halva bredden och höjden i världen
pub const KLOSS: [(&str, P2, P2); 4] = [("kloss-fyrkant.png", [196., 196.5], [54.6, 54.7]), ("kloss-cirkel.png", [200., 198.], [56.1, 55.5]), ("kloss-fyrkant.png", [196., 196.5], [54.6, 54.7]), ("kloss-trekant.png", [206., 190.], [57.5, 53.1])];
pub const TORN: f64 = 350.;
/// klossarnas mitt i tornet: varje kloss står 3 px in i kanten på den under, så att de vita kanterna går ihop
pub fn torn_y(i: usize) -> f64 { MARK + 2. - (0..i).map(|j| 2. * KLOSS[j].2[1] - 3.).sum::<f64>() - KLOSS[i].2[1] }
/// klippen till närbilden av tornet och till helbilden
pub const BYGG: P2 = [7.0, 12.0];
/// när klossen står: plopp
pub const STALL: [f64; 4] = [6.0, 8.6, 11.2, 14.75];
/// tornets lutning efter sista klossen (grader), hela tornet kring hörnet det står på
pub fn vickar(s: f64) -> f64 { let (q, u) = ((s - STALL[3] - 0.1).max(0.), (s - DUNS).max(0.)); 2. * (-1.6 * u).exp() * (2. * PI * 1.1 * u).sin() * (1. - e(u, 1.6, 2.)) * e(u, 0., 0.12) + 3.4 * (-1.15 * q).exp() * (2. * PI * 0.85 * q).sin() * (1. - e(q, 1.75, 2.15)) * e(q, 0., 0.25) }
/// matrisen för det som står i tornet
pub fn torn_m(s: f64) -> M { let v = vickar(s); kring(vr(v), [TORN + KLOSS[0].2[0] * 0.85 * v.signum(), MARK]) }
/// Trekanten som hatt (30/12, *"more fun with bunny"*): glädjehoppet efter rad 19 landar vid DUNS, trekanten far upp ur tornet och ner på
/// kaninens huvud, sitter där, och glider av när kaninen lutar sig (HATT = [på huvudet, glider, på golvet])
pub const DUNS: f64 = 20.55; pub const HATT: [f64; 3] = [DUNS + 0.8, DUNS + 3.0, DUNS + 3.6]; pub const HATT_SLUT: f64 = DUNS + 4.1;
fn hatten(s: f64) -> (P2, f64) {
    let kropp = bygger_kropp(s);
    let huvud = kropp.varld([506., 208. + kropp.lyft(208.) - 64.]);
    let (a, b) = (kl(0., 1., (s - DUNS) / (HATT[0] - DUNS)), kl(0., 1., (s - HATT[1]) / (HATT[2] - HATT[1])));
    let (fran, golv) = ([TORN, torn_y(3)], [-420., MARK + 2. - KLOSS[3].2[1]]);
    let q = mix2(fran, huvud, a);
    let q = mix2([q[0], q[1] - 4. * 235. * a * (1. - a)], golv, b);
    ([q[0], if b > 0. { mix(huvud[1], golv[1], b * b) } else { q[1] }], kropp.p.luta * a * (1. - b) + 10. * (2. * PI * a).sin() * (1. - a) - 30. * (PI * b).sin())
}
/// när vänster tass hämtar kloss i från golvet och har den framme vid magen (kloss 1 och 3 hämtas mellan klippen)
fn hamtad(i: usize, s: f64) -> f64 { match i { 0 => e(s, 1.7, 2.5), 2 => e(s, 8.9, 9.6), _ => 1. } }
/// klossens mitt och lutning: från golvet till magen, ut till höger om kroppen, upp, in över tornet och rakt ner
pub fn kloss(i: usize, s: f64) -> (P2, f64) {
    let hem = [-272. - 120. * i as f64, MARK + 2. - KLOSS[i].2[1]];
    let plats = [TORN, torn_y(i)];
    if i == 3 && s > DUNS { return hatten(s); }
    if s >= STALL[i] { return (plats, 0.); }
    if (i > 0 && s < BYGG[0]) || (i == 3 && s < BYGG[1]) { return (hem, 0.); }
    let mage = bygger_kropp(s).varld([508., 612.]);
    let a = hamtad(i, s);
    let q = mix2(if i == 2 { [-290., hem[1]] } else { hem }, mage, a);
    let vand = -6. * (PI * a).sin() + if i == 0 { 20. * stund(s, 2.7, 4.9, 0.4) * sv(0.45, s - 2.7) } else { 0. };
    if i == 0 { let (bx, by) = (e(s, 4.95, 5.9), e(s, 4.9, STALL[0])); return ([mix(q[0], plats[0], bx), mix(q[1] - 60. * (PI * a).sin(), plats[1], by)], vand); }
    let t = s - STALL[i];
    // trekanten går längre till vänster och högre upp: den och tassen ska gå fria från översta klossen
    let (vx, hojd) = if i == 3 { (219., 45.) } else { (234., 30.) };
    let (ut, upp, over, ner) = (e(t, -1.4, -0.8), e(t, -1.1, -0.5), e(t, -0.75, -0.28), e(t, -0.34, 0.));
    ([mix(mix(q[0], vx, ut), plats[0], over), mix(q[1] - 30. * (PI * a).sin(), plats[1] - hojd, upp) + hojd * ner], vand - 5. * stund(t, -1.3, -0.1, 0.4))
}
fn bygger_kropp(s: f64) -> Fig {
    let mut f = ansikten(s, &[(0., "glad"), (0.3, "jatteglad"), (1.0, "glad"), (2.5, "glad"), (4.6, "jatteglad"), (5.0, "glad"), (6.2, "jatteglad"), (6.8, "glad"), (STALL[3] + 0.25, "overraskad"), (STALL[3] + 2.65, "jatteglad"), (DUNS + 0.1, "overraskad"), (HATT[0] + 0.75, "fnissig"), (HATT[1] - 0.35, "glad"), (HATT[2], "jatteglad")]);
    let mut p = liv(&f, &p0(), s);
    let (tar, ner) = (stund(s, 0.9, 2.3, 0.5), stund(s, 5.0, 6.7, 0.5));
    huk(&mut p, 1.3 * tar + 1.7 * ner); p.luta += 2.5 * ner - 2. * tar; p.boj += 10. * ner - 8. * tar;   // mest boj och lite lutning: då står fötterna kvar på golvet
    let titta = stund(s, 2.5, 4.6, 0.25);
    f.titt = mix2(mix2(f.titt, [-11., 5.], stund(s, -1., 1.0, 0.3) + stund(s, 1.0, 2.4, 0.2)), [2., 11.], titta);
    p.rikt = -0.35 * stund(s, -1., 2.3, 0.4) + 0.35 * ner; p.nick = [0.35 * titta, 0.25 * titta];
    // närbilden: lutar lite mot tornet när en kloss ställs
    let nara = stund(s, STALL[1] - 0.9, STALL[1] + 0.5, 0.4) + stund(s, STALL[2] - 0.9, STALL[2] + 0.5, 0.4);
    p.luta += 7. * nara; p.rikt += 0.3 * nara;
    // sista klossen: laddar, sträcker sig upp på tå
    let t = s - STALL[3];
    let (ladda, upp) = (stund(t, -1.95, -1.35, 0.25), stund(t, -1.45, 0.45, 0.45));
    huk(&mut p, ladda); p.strack += 0.07 * upp; p.bred -= 0.02 * upp; p.sank -= 6. * upp; { let l = stund(t, -0.85, 0.5, 0.45); p.luta += 9. * l; p.boj += 3. * l; } p.rikt += 0.35 * stund(t, -2.75, 2.15, 0.3); p.upp += 0.6 * upp + 0.35 * stund(t, 0.4, 2.45, 0.3);
    p.oron = p.oron.map(|o| o + 12. * ladda - 5. * upp);
    if s > BYGG[1] && t < 0.25 { f.titt = [9., -5.]; }
    if (0.25..2.65).contains(&t) { f.titt = [8. + 3. * (vickar(s) / 3.4), -4.]; p.oron = p.oron.map(|o| o - 4.); }
    let mut q = hopp(s, SKUTT[0], SKUTT[1], [0., MARK], [-105., MARK], 62., &mut p);
    if s > DUNS - 1.2 { q = hopp(s, DUNS - 0.55, 0.55, q, q, 85., &mut p); }
    // tittar upp på hatten, och lutar sig så att den glider av
    let (upp, av) = (stund(s, DUNS + 0.1, HATT[1] - 0.4, 0.25), stund(s, HATT[1] - 0.45, HATT[2] + 0.3, 0.4));
    f.titt = mix2(mix2(f.titt, [2., -9.], upp), [-10., 6.], av); p.upp += 0.35 * upp; p.luta -= 9. * av; p.oron = p.oron.map(|o| o + 6. * upp);
    Fig::ny(f, p, q[0], q[1])
}
pub const SKUTT: P2 = [17.95, 0.6];
pub fn bygger(s: f64) -> Fig {
    let mut fig = bygger_kropp(s);
    // tassen i på kloss n, d px från klossens mitt
    let vid = |i: usize, n: usize, d: P2| { let (q, v) = kloss(n, s); let d = pa(vr(v), d); tass(i, fig.nar([q[0] + d[0], q[1] + d[1]])) };
    let vila = magen(0.);
    let oj = [tass(0, [440., 575.]), tass(1, [584., 575.])];
    // vänster tass hämtar klossen från golvet och håller den vid magen tills höger tar den
    let vanster = |n: usize, slapp: f64| { let a = hamtad(n, s); svang(0, vid(0, n, [mix(45., -43., a), mix(-22., 47., a)]), vila[0], slapp, 0.) };
    fig.hand = if s < BYGG[0] {
        let b = e(s, 5.35, 5.95);
        let h = vid(1, 0, [mix(43., -46., b), mix(47., -30., b) + 44. * (PI * b).sin()]);
        [fran_vila(&fig, 0, vanster(0, e(s, 4.95, 5.4)), e(s, 0.9, 1.5)), fran_vila(&fig, 1, svang(1, h, vila[1], e(s, 6.1, 6.7), 0.), e(s, 2.0, 2.55))]
    } else {
        let i = if s >= BYGG[1] { 3 } else if s < STALL[1] + 0.8 { 1 } else { 2 };
        let t = s - STALL[i];
        // höger tass: under klossen vid magen och på vägen upp, vid sidan när den sänks. Sedan utåt och ner till magen, inte över ansiktet
        let (a, k) = (e(t, -1.4, -0.8), e(t, -0.75, -0.3));
        let slut = if i == 3 { [-48., 42.] } else { [-56., 6.] };
        let h = vid(1, i, [mix(mix(43., 46., a), slut[0], k), mix(mix(47., 46., a), slut[1], k) + 24. * (PI * k).sin()]);
        let slapp = |till: Hand| svang(1, h, till, e(t, 0.12, 0.8), 0.25);
        let v = match i { 1 => svang(0, vanster(1, e(s, STALL[1] - 1.45, STALL[1] - 1.0)), vanster(2, 0.), e(s, 8.0, 8.75), 0.), 2 => vanster(2, e(t, -1.45, -1.0)), _ => svang(0, vanster(3, e(t, -1.45, -1.0)), oj[0], e(t, 0.2, 0.75), 0.) };
        match i { 1 => [v, slapp(vila[1])], 2 => [v, svang(1, vila[1], slapp(vila[1]), e(t, -1.8, -1.42), 0.)],
            _ => { let bort = 1. - e(s, SKUTT[0] + 0.1, SKUTT[0] + 0.7); [fran_vila(&fig, 0, v, bort), fran_vila(&fig, 1, slapp(oj[1]), bort)] } }
    };
    fig
}

// ---- äter moroten ----
pub const PS: f64 = 0.36;   // pallen: bildens punkt mitt på höga steget hamnar i (0, PALLTOPP), där kaninen sitter
pub const PALL_STEG: P2 = [555., 62.]; pub const PALL_FOT: f64 = 528.;
pub const PALLTOPP: f64 = MARK - (PALL_FOT - PALL_STEG[1]) * PS;
pub const BORD: (f64, P2) = (0.56, [150., MARK - 543. * 0.56]);   // skala, bildens hörn
pub const TALLRIK: P2 = [354., MARK - 482. * 0.56]; pub const TS: P2 = [0.24, 0.12];
pub const MS: f64 = 0.22;   // moroten 195 px lång
const MOROT_SPETS: f64 = 942.; const MOROT_LANG: f64 = 886.;
const PALLEN: P2 = [0., PALLTOPP + 48.];
/// klippen: närbild bordet, närbild när den knaprar, halvnära när den är mätt
pub const AT: [f64; 3] = [9.2, 15.85, 22.6];
pub const AT_HOPP: P2 = [7.55, 0.8];
pub const POPP: f64 = 11.9;
pub const BETT: [f64; 5] = [16.6, 17.8, 19.0, 20.2, 21.3];
/// moroten: bildens mitt (512, 286) i världen, lutning, hur mycket som är uppätet (bildpx från spetsen), storlek (poppar upp)
pub fn morot(s: f64) -> (P2, f64, f64, f64) {
    let fig = ater_kropp(s);
    let u = kl(0., 1., (s - POPP) / 0.35);
    let st = mjuk(u) + 0.16 * (PI * u).sin();
    let (a, b) = (e(s, 13.7, 14.6), e(s, 15.2, 15.8));
    let del = MOROT_LANG / BETT.len() as f64;
    let at = BETT.iter().map(|t| e(s, *t, t + 0.08)).sum::<f64>() * del;          // borta
    let fram = BETT.iter().map(|t| e(s, t + 0.55, t + 1.05)).sum::<f64>() * del;    // förd fram till munnen igen
    let mun = pa(fig.plats(), pa(fig.grupp(), pa(fig.ansikte(), [512., 474.])));
    let v = mix(-4. * a, -90., b);
    let d = pa(vr(v), [mix(-215., 190., a) * MS, mix(70., 130., a) * MS]);
    let t = fig.varld(morot_tass(&fig, a).mal);
    let vid_mun = [mun[0], mun[1] + (MOROT_SPETS - 512. - fram) * MS - 6.];
    (mix2([t[0] - d[0], t[1] - d[1]], vid_mun, b), v, at, st)
}
/// höger tass bär moroten från tallriken (a 0) till famnen (a 1)
fn morot_tass(fig: &Fig, a: f64) -> Hand {
    let tar = tass(1, fig.nar([TALLRIK[0] - 4. - 215. * MS, TALLRIK[1] - 20. + 70. * MS]));
    let famn = fig.varld([516., 628.]);
    svang(1, tar, tass(1, fig.nar([famn[0] + 190. * MS, famn[1] + 130. * MS])), a, 0.)
}
/// tuggar 0–1, och tuggans fas
pub fn tuggar(s: f64) -> P2 { [BETT.iter().map(|t| stund(s, t + 0.12, t + 0.95, 0.12)).sum(), sv(2.6, s)] }
fn ater_kropp(s: f64) -> Fig {
    let sitter = e(s, AT_HOPP[0] + 0.35, AT_HOPP[0] + AT_HOPP[1]);
    let mut f = ansikten(s, &[(0., "glad"), (1.3, "forvanad"), (2.9, "glad"), (4.7, "jatteglad"), (5.2, "glad"), (AT_HOPP[0], "jatteglad"), (8.6, "glad"), (10.0, "ledsen"), (POPP + 0.1, "overraskad"), (12.7, "jatteglad"), (13.5, "glad"), (14.6, "jatteglad"), (15.3, "glad"), (22.2, "jatteglad"), (24.6, "glad")]);
    let (amp, gf, gp, x) = gar(s, 5.2, 1.9, -590., -330.);
    f = bl(&f, &gf, amp);
    let mut p = liv(&f, &p0(), s);
    if amp > 0. { p = gp; }
    p = KANIN.blanda_rak(&p, &liv(&f, &sitt(), s), sitter);
    // magen kurrar: den darrar lite och kaninen tittar ner på den
    let kurr = stund(s, 1.1, 2.8, 0.2);
    p.bred += 0.007 * kurr * sv(5., s); p.strack -= 0.01 * kurr;
    let ner = stund(s, 1.3, 4.5, 0.3);
    f.titt = mix2(f.titt, [0., 11.], ner); p.nick = [0.5 * ner, 0.4 * ner]; p.oron = p.oron.map(|o| o + 10. * ner);
    // den tomma tallriken: tittar dit, öronen sjunker, och far upp när moroten poppar upp
    let tom = stund(s, 9.0, 13.7, 0.3);
    f.titt = mix2(f.titt, [11., 7.], tom + stund(s, 4.6, 5.2, 0.2)); p.rikt += 0.35 * tom + 0.3 * stund(s, 4.6, 5.3, 0.3);
    let sjunk = e(s, 10.0, 10.7) * (1. - e(s, POPP + 0.08, POPP + 0.3));
    p.oron = p.oron.map(|o| o + 22. * sjunk); p.strack -= 0.015 * sjunk;
    let nar = stund(s, 12.9, 14.5, 0.6);
    p.luta += 5. * nar; p.boj += 3. * nar;
    // knaprar: gapar vid bettet, tuggar med munnen stängd
    let gap: f64 = BETT.iter().map(|t| stund(s, t - 0.28, t + 0.12, 0.12)).sum();
    let [t, fas] = tuggar(s);
    if s > AT[1] && s < 22.4 {
        f.mun = [22. * gap + 7. * t * (1. - gap), 20. * gap + (4. + 2. * fas) * t * (1. - gap), 0.5 * gap, 462.]; f.streck = 1. - gap.max(t).min(1.);
        f.le_x = 5. * t * sv(1.3, s); p.strack += 0.006 * t * fas; p.nick = [0.12 * t * fas, 0.08 * t * fas]; p.oron = p.oron.map(|o| o + 2.5 * t * fas);
    }
    let klapp = e(s, 22.6, 23.0); p.upp += 0.3 * klapp;
    let q = hopp(s, AT_HOPP[0], AT_HOPP[1], [x, MARK], PALLEN, 175., &mut p);
    Fig::ny(f, p, q[0], q[1])
}
pub fn ater(s: f64) -> Fig { ater_med(s, 0.) }
/// slapp 0–1: vänster tass har släppt moroten (rad 29: den vinkar med den armen)
pub fn ater_med(s: f64, slapp: f64) -> Fig {
    let mut fig = ater_kropp(s);
    if s < 8.5 { let (m, k) = (magen(6. * sv(0.8, s) * stund(s, 3.5, 4.5, 0.3)), e(s, 2.9, 3.4) * (1. - e(s, 4.6, 5.0))); fig.hand = std::array::from_fn(|i| fran_vila(&fig, i, m[i], k)); return fig; }
    let (q, v, at, _) = morot(s);
    // tassen på moroten (bildpx från mitten)
    let pa_morot = |i: usize, x: f64, y: f64| { let d = pa(vr(v), [x * MS, y * MS]); tass(i, fig.nar([q[0] + d[0], q[1] + d[1]])) };
    let (a, b) = (e(s, 13.7, 14.6), e(s, 15.2, 15.8));
    let kort = |x: f64| x.min(MOROT_SPETS - 512. - at - 150.).max(-400.);   // tassarna flyttar neråt när moroten blir kortare
    let klapp = 12. * sv(1.4, s) * stund(s, 23.0, 25.2, 0.3);
    let (m, slut) = (magen(klapp), e(s, 21.6, 22.3));
    let vl = pa_morot(0, kort(mix(-190., -210., b)), mix(130., -120., b));
    let hl = if b > 0. { pa_morot(1, kort(mix(190., -190., b)), mix(130., 120., b)) } else { morot_tass(&fig, a) };
    fig.hand = [fran_vila(&fig, 0, svang(0, vl, m[0], slut, 0.), e(s, 14.0, 14.6) * (1. - slapp)), fran_vila(&fig, 1, svang(1, hl, m[1], slut, 0.), e(s, 12.9, 13.6))];
    fig
}

// ---- dricker och badar (112:s rörelser) ----
/// 112:s kanin dricker med pallen till vänster. Här kommer den gående från vänster, så talen är speglade kring x 0: blicken, lutningen och
/// tassarna byter sida. Bilderna vänds aldrig.
pub fn dricker(s: f64) -> Fig {
    let mut q = r112::dricker(s);
    q.x = -q.x; q.f.titt[0] = -q.f.titt[0]; q.f.luta = -q.f.luta;
    (q.p.rikt, q.p.luta, q.p.boj) = (-q.p.rikt, -q.p.luta, -q.p.boj);
    q.hand.swap(0, 1); for h in &mut q.hand { h.mal[0] = 1024. - h.mal[0]; }
    q
}
/// flaskan: bottnens mitt, lutning och hur tom den är. Den står på pallens höga steg (`PALL_D` = bildens hörn)
pub fn flaska(s: f64) -> (P2, f64, f64) { let (q, v, _, tom) = r112::flaska(s); ([-q[0], q[1]], -v, tom) }
pub const PALL_D: P2 = [39., r112::PALL.1[1]];
/// här står kaninen när vandringen är slut: vid pallen, och bredvid badkaret
pub const VID_PALL: f64 = -60.; pub const VID_KAR: f64 = -470.;
/// klockan sex ligger pallen så här långt till vänster om handfatet: kaninen går från den ena till den andra utan klipp, och ingen av dem syns i den andras bild
pub const PALL_X: f64 = -1045.;
/// Badkaret är 1,3 gånger 112:s (Sanna 2026-12-25, *"bigger bathtub"*): mitten, skalan och kantens överkant. Vänstra änden står kvar, så att
/// det inte når kaninen som står bredvid
pub const KST: f64 = 1.3; pub const KARS: f64 = r112::TS * KST;
pub const TX: f64 = r112::TX + 502. * r112::TS * (KST - 1.); pub const KANT: f64 = MARK - (660. - 240.) * KARS;
/// så långt flyttas kaninen (och ankan) i badet från 112:s plats: lika långt in från änden, och lika mycket av den över kanten och det
/// större skummet (12 px)
pub const I_BADET: P2 = [TX + KST * (90. - r112::TX) - 90., KANT - r112::KANT - 12.];
/// hoppet är så här mycket högre där fötterna går över badkarets ände (en tredjedel in), för kanten är högre
const HOGRE: f64 = 55.;
/// helbilden i badet: [mitten x, y, zoom], med luft över öronen i hoppet
pub const BAD_VY: [f64; 3] = [-60., 372., 0.94];
/// 112:s anka, på samma plats mot kaninen och kanten
pub fn ankan(s: f64) -> (P2, f64, f64, bool) { let (q, v, b, pa_huvudet) = r112::ankan(s); ([q[0] + I_BADET[0], q[1] + I_BADET[1]], v, b, pa_huvudet) }

// ---- gungar (klockan tre, Sanna 2026-12-30: *"kan vara leker ute på lekplatsen typ gungar"*) ----
// 109:s gunga (alg.rs `G`, `gl`, `gung_rita`), sedd rakt framifrån: ramen står still, repen och sitsen flyttas av repets vinkel, och kaninen
// kommer mot oss och bort. Gungans mitt är världens x 0. Måtten är bildens px (gungstallning.png, 1818 × 1187).
pub const GQ: f64 = 0.86;
const G_MITT: f64 = 909.; const G_B: P2 = [2.07, 1.5]; const G_Y0: f64 = 170.; const G_SITS: f64 = 985.; const G_REP: f64 = 815.; const G_MAX: f64 = 30.; const G_FOT: f64 = 1175.; const G_U0: f64 = 634.;
/// ett varv fram och tillbaka
pub const G_T: f64 = 2.6;
/// repens mitt i bilden
const REP: P2 = [489., 781.];
/// här stannar kaninen och ser gungan, bredvid sitsen
pub const VID_GUNGA: f64 = -560.;
/// kaninen går fram framför sitsen, hoppar rakt upp på den och landar
pub const G_GAR: P2 = [3.1, 2.38]; pub const G_HOPP: P2 = [6.1, 0.8]; pub const G_LAND: f64 = G_HOPP[0] + G_HOPP[1];
/// tassarna tar repen, en i taget
const G_TAR: P2 = [8.75, 9.35];
/// klippen: halvnära när den gungar lågt, helbild när det går högt, halvnära när den stannar
pub const G_KLIPP: [f64; 3] = [10.9, 14.9, 23.9];
/// gungans mitt längst fram, varv n
pub const fn g_fram(n: usize) -> f64 { G_LAND + 0.75 * G_T + G_T * n as f64 }
/// bildens px → världen
pub fn gunga_m() -> M { mul(fl(-G_MITT * GQ, MARK - G_FOT * GQ), sk(GQ, GQ)) }
/// hur högt den gungar 0–1: gungar till när kaninen landar, lågt när båda tassarna håller, högt från rad 85, och stannar i rad 87
pub fn g_styrka(s: f64) -> f64 { mix(mix(0.06 * e(s, G_LAND, G_LAND + 0.3), 0.42, e(s, 9.9, 11.4)), 1., e(s, 15.1, 16.7)) * (1. - e(s, 24.4, 27.4)) }
/// repets vinkel −1–1 av 30 grader, + = mot oss
pub fn g_vn(s: f64) -> f64 { -g_styrka(s) * (2. * PI * (s - G_LAND) / G_T).sin() }
/// storleken och sitsens höjd (bildens px) ur vinkeln
fn g_lage(vn: f64) -> P2 { let r = (vn * G_MAX).to_radians(); [1. / (1. - r.sin() / 4.), G_SITS - G_REP * (1. - r.cos())] }
/// vänster rep, höger rep och sitsen, i bildens px
pub fn g_delar(vn: f64) -> [M; 3] {
    let [k, y] = g_lage(vn);
    let (b, by) = (G_B[0] * k, G_B[1] * k);
    let yr = y + (800. - 906.) * by;
    let rep = |x: f64| { let sy = (yr - G_Y0) / (800. - G_Y0); let sh = (x - G_U0) * (b - G_B[0]) / (yr - G_Y0) * sy;
        mul(mul(fl(G_MITT + (x - G_U0) * G_B[0], G_Y0), [1.7, 0., sh, sy, 0., 0.]), fl(-x, -G_Y0)) };
    [rep(REP[0]), rep(REP[1]), mul(mul(fl(G_MITT, y), sk(b, by)), fl(-G_U0, -906.))]
}
/// repets mitt i världen på höjden y
pub fn repet(vn: f64, i: usize, y: f64) -> f64 { let m = mul(gunga_m(), g_delar(vn)[i]); let (a, b) = (pa(m, [REP[i], 170.]), pa(m, [REP[i], 800.])); mix(a[0], b[0], (y - a[1]) / (b[1] - a[1])) }
pub fn gungar(s: f64) -> Fig {
    let (vn, sitter) = (g_vn(s), e(s, G_HOPP[0] + 0.35, G_LAND));
    let mut f = ansikten(s, &[(0., "glad"), (1.05, "jatteglad"), (2.35, "glad"), (G_HOPP[0], "jatteglad"), (G_LAND + 0.9, "glad"), (18.65, "fnissig"), (20.0, "glad"), (22.1, "fnissig"), (24.0, "glad"), (24.6, "fnissig"), (26.4, "jatteglad"), (27.9, "glad")]);
    // högt: jätteglad varje gång den är längst fram, utom när den redan fnissar
    let fniss = stund(s, 18.4, 20.2, 0.2) + stund(s, 21.9, 24.2, 0.2);
    f = bl(&f, &u("jatteglad"), kl(0., 1., (g_styrka(s) - 0.75) / 0.1) * kl(0., 1., 3. * vn - 0.6) * (1. - fniss));
    let (amp, gf, gp, x) = gar(s, G_GAR[0], G_GAR[1], VID_GUNGA, 0.);
    f = bl(&f, &gf, amp);
    let mut p = KANIN.blanda_rak(&KANIN.blanda_rak(&liv(&f, &p0(), s), &gp, if amp > 0. { 1. } else { 0. }), &liv(&f, &sitt(), s), sitter);
    // ser gungan, öronen upp. Sedan på oss (glädjeskutten efter frågan ligger i film.rs)
    let ser = stund(s, -1., 0.95, 0.3) + stund(s, 2.5, 3.5, 0.3);
    f.titt = mix2(f.titt, [11., -1.], ser); p.rikt += 0.35 * ser; p.oron = p.oron.map(|o| o - 8. * ser);
    // tittar på repet den tar
    f.titt = mix2(mix2(f.titt, [-10., -3.], stund(s, 8.45, 9.2, 0.2)), [10., -3.], stund(s, 9.15, 9.9, 0.2));
    // 109:s gungställning: tittar upp längst fram, fötterna sträcks fram, öronen släpar efter
    let (fr, ba, slap) = (vn.max(0.), (-vn).max(0.), g_vn(s - 0.22));
    p.upp += 0.35 * fr - 0.3 * ba; p.ben = p.ben.map(|b| b + 10. * fr - 6. * ba); p.strack += 0.02 * vn; p.oron = p.oron.map(|o| o - 11. * slap);
    // det kittlar i tassarna: fötterna vickar växelvis
    let vick = 9. * stund(s, 24.3, 26.6, 0.4);
    p.ben = [p.ben[0] + vick * sv(1.6, s), p.ben[1] - vick * sv(1.6, s)];
    let [k, y] = g_lage(vn);
    // sittställningen är sänkt 48 px, som på pallen
    let sits = |y: f64, k: f64| pa(gunga_m(), [0., y])[1] + 48. * k;
    let q = hopp(s, G_HOPP[0], G_HOPP[1], [x, MARK], [0., sits(G_SITS, 1.)], 105., &mut p);
    let mut fig = Fig::ny(f, p, q[0], q[1]);
    if s >= G_LAND { (fig.sk, fig.y) = (k, sits(y, k)); }
    // riggens egna armar, bakom kroppen: vinkeln där tassen ligger på repet
    for i in 0..2 { let tar = e(s, G_TAR[i], G_TAR[i] + 0.5); if tar > 0. {
        // tre steg (Newton) räcker: avståndet från kroppens mitt ändras med armens längd gånger sinus av vinkeln
        let ([a, h], fran) = (<[P2; 2]>::from(fig.arm(i)), fig.p.armar[i]);
        let mut v = 50f64;
        for _ in 0..4 { fig.p.armar[i] = v + 37.; let t = fig.varld(fig.tass(i).0);
            let fel = (t[0] - repet(vn, i, t[1])) * if i == 0 { -1. } else { 1. };
            v = (v + (fel / (K * fig.sk * (h[0] - a[0]).hypot(h[1] - a[1]) * v.to_radians().sin())).to_degrees()).clamp(15., 85.); }
        fig.p.armar[i] = mix(fran, v + 37., tar); } }
    fig
}

// ---- provfilmen ----
#[derive(Clone, Copy, PartialEq)]
pub enum Klipp { Klocka(usize), Vaknar, Bygger, Ater, Gungar, Dricker, Badar, Plaskar, Borstar, Somnar }
use Klipp::*;
/// klippen i manusordning: (skylten, längden, vad)
pub const KLIPP: [(&str, f64, Klipp); 16] = [("klockan fem till sju", 4.0, Klocka(0)), ("vaknar", 13.6, Vaknar), ("klockan sju till tio", 4.3, Klocka(1)), ("bygger tornet", HATT_SLUT, Bygger), ("klockan tio till tolv", 4.0, Klocka(2)), ("äter moroten", 25.8, Ater),
    ("klockan tolv till tre", 4.3, Klocka(3)), ("gungar", 28.2, Gungar), ("klockan tre till fem", 4.0, Klocka(4)), ("badar (112)", r112::NARA[0], Badar), ("plaskar (112)", 9.4, Plaskar),
    ("klockan fem till sex", 4.0, Klocka(5)), ("dricker (112)", 8.8, Dricker), ("borstar tänderna (112)", 8.9, Borstar), ("klockan sex till sju", 8.8, Klocka(6)), ("somnar", 14.0, Somnar)];
/// (klippets nummer, tiden i klippet)
pub fn klipp(t: f64) -> (usize, f64) { let mut a = 0.; for (i, k) in KLIPP.iter().enumerate() { if t < a + k.1 { return (i, t - a); } a += k.1; } (KLIPP.len() - 1, KLIPP[KLIPP.len() - 1].1 - 1e-3) }
pub fn start(v: Klipp) -> f64 { KLIPP.iter().take_while(|k| k.2 != v).map(|k| k.1).sum() }
/// kaninen i klippet (inte i klockbilden)
/// 112:s bad. Armarna hålls högre när kaninen landar i vattnet och innan den hoppar upp, så att tassarna är ovanför kanten och inte sticker ut genom badkarets sida
fn badet(v: Klipp, s: f64) -> Fig {
    let (mut q, k) = if v == Badar { (r112::badar(s), e(s, 1.6, 2.15)) } else { (r112::plaskar(s), if s > r112::NARA[1] { 1. - e(s, 6.7, 7.2) } else { 0. }) };
    q.p.armar = q.p.armar.map(|a| a + 42. * k);
    // i: 0 bredvid badkaret, 1 i det (112:s hopp går från x −470 till 90)
    let i = kl(0., 1., (q.x + 470.) / 560.);
    q.x += I_BADET[0] * i; q.y += I_BADET[1] * mjuk(i) - HOGRE * (PI * i.powf(0.63)).sin().powi(2);
    q
}
pub fn fig(v: Klipp, s: f64) -> Fig { match v { Vaknar => vaknar(s), Bygger => bygger(s), Ater => ater(s), Somnar => somnar(s), Gungar => gungar(s), Dricker => dricker(s), Badar | Plaskar => badet(v, s), _ => r112::borstar(s) } }

#[cfg(test)]
mod test {
    use super::*;
    /// inget hoppar mellan två bildrutor (utom vid bildklippen)
    #[test]
    fn mjukt() {
        let mut fel = vec![];
        for (ord, d, v) in KLIPP { if matches!(v, Klocka(_)) { continue; }
            let klippt: &[f64] = match v { Bygger => &BYGG, Ater => &AT, Plaskar => &r112::NARA, _ => &[] };
            let tal = |s: f64| { let q = fig(v, s); let ([a, b], v0) = q.tass(0); let ([c, d], v1) = q.tass(1); let p = &q.p;
                [("x", q.x, 26.), ("y", q.y + K * p.lyft, 46.), ("tass v x", a, 60.), ("tass v y", b, 60.), ("tass h x", c, 60.), ("tass h y", d, 60.), ("arm v", v0, 26.), ("arm h", v1, 26.),
                    ("luta", q.f.luta + p.luta, 3.), ("boj", p.boj, 4.6), ("strack", q.f.strack + p.strack, 0.04), ("rikt", p.rikt, 0.14), ("ligg", q.ligg, 0.05), ("öra v", q.vat[0] + p.oron[0], 26.), ("öra h", q.vat[1] + p.oron[1], 26.), ("sank", p.sank, 14.)] };
            for i in 1..(d * 30.) as usize { let s = i as f64 / 30.;
                if klippt.iter().any(|t| (s - t).abs() < 0.04) { continue; }
                for (a, b) in tal(s - 1. / 30.).iter().zip(tal(s)) { let d = if b.0.starts_with("arm") { ((a.1 - b.1 + 540.).rem_euclid(360.) - 180.).abs() } else { (a.1 - b.1).abs() }; if d > b.2 { fel.push(format!("{ord} {s:.2} {}: {:.2} -> {:.2}", b.0, a.1, b.1)); } } }
        }
        assert!(fel.is_empty(), "{}", fel.join("\n"));
    }
    /// visaren och solen kommer ur samma klockslag, visaren går bara medurs, och glidningarna är så långa som receptet säger
    #[test]
    fn klockan() {
        assert_eq!(GLID.map(glidtid), [1.2, 1.5, 1.2, 1.5, 1.2, 1.2, 1.2]);
        for (n, g) in GLID.iter().enumerate() {
            let mut fore = g[0];
            for i in 0..=400 { let h = klockslag(n, i as f64 / 60.); assert!(h >= fore, "visaren backar"); fore = h;
                // solen: baklänges ur vinkeln får man tillbaka visarens klockslag, hela dagen
                if (7. ..=18.).contains(&h) { let [v, r] = solen(h); assert_eq!(r, BAGE);
                    let tillbaka = if v >= 125. { 7. + (163. - v) / 38. * 3. } else if v >= 90. { 10. + (125. - v) / 35. * 2. } else { 12. + (90. - v) / 73. * 6. };
                    assert!((visare(tillbaka) - visare(h)).abs() < 1e-6, "solen och visaren i otakt vid {h}"); } }
            assert_eq!(klockslag(n, 7.), g[1]);
            assert_eq!(tickar(n).len(), (g[1] - g[0]) as usize);
        }
        for w in GLID.windows(2) { assert_eq!(w[0][1], w[1][0]); }
        for (h, v) in [(7., 163.), (10., 125.), (12., 90.), (18., 17.)] { assert!((solen(h)[0] - v).abs() < 1e-9); }
        // natt: solen är helt bakom klockan (strålarna 97 + kanten 9 px inom ramens 320), månen framme. Dag: tvärtom.
        for h in [5., 19.] { assert!(solen(h)[1] + 106. < 320. && manen(h).0[1] == BAGE); }
        for h in [7., 10., 12., 15., 17., 18.] { assert!(manen(h).0[1] + 101. < 320.); }
    }
    /// en arm som når utanför kroppen sitter fast i axeln (armen är 188 px lång, och roten får börja 60 px ut i pälsen)
    #[test]
    fn armarna() {
        let mut fel = vec![];
        for (v, d) in [(Vaknar, 13.6), (Bygger, 19.6), (Ater, 25.8), (Somnar, 14.)] { for n in 0..(d * 30.) as usize { let s = n as f64 / 30.; let f = fig(v, s);
            for i in 0..2 { let q = f.hand[i]; let [w, r] = pol(i, q.mal); if q.k > 0. && w < -125. && r > 185. { fel.push(format!("bygger {} {s:.2} arm {i}: {w:.0}° {r:.0} px -> lös", KLIPP.iter().find(|k| k.2 == v).unwrap().0)); } } } }
        assert!(fel.is_empty(), "{}", fel.join("\n"));
    }
    /// klossarna står ovanpå varandra, och klossen som bärs går aldrig genom tornet
    #[test]
    fn tornet() {
        let ruta = |i: usize, s: f64| { let (q, _) = kloss(i, s); let h = KLOSS[i].2; [q[0] - h[0], q[1] - h[1], q[0] + h[0], q[1] + h[1]] };
        for i in 0..4 { let r = ruta(i, 18.); assert!((r[0] + r[2] - 2. * TORN).abs() < 1.);
            let under = if i == 0 { MARK + 2. } else { ruta(i - 1, 18.)[1] + 3. };
            assert!((r[3] - under).abs() < 0.5, "kloss {i} står på {:.1}, inte {under:.1}", r[3]); }
        for n in 0..(19.6 * 30.) as usize { let s = n as f64 / 30.; for i in 1..4 { for j in 0..i { let (a, b) = (ruta(i, s), ruta(j, s));
            let (dx, dy) = (a[2].min(b[2]) - a[0].max(b[0]), a[3].min(b[3]) - a[1].max(b[1]));
            assert!(dx < 4. || dy < 4., "kloss {i} i kloss {j} vid {s:.2}: {dx:.0} × {dy:.0}"); } } }
    }
    /// kaninens fötter går över badkarets ände, inte genom den, både i och ur
    #[test]
    fn badkaret() {
        let ande = TX - 502. * KARS;
        for (v, d) in [(Badar, r112::NARA[0]), (Plaskar, 9.4)] { for n in 0..(d * 30.) as usize { let q = fig(v, n as f64 / 30.);
            if q.x - 95. < ande && q.x + 95. > ande { assert!(q.y < KANT, "fötterna genom badkarets ände vid {:.2}: x {:.0} y {:.0}, kanten {KANT:.0}", n as f64 / 30., q.x, q.y); } } }
        assert!((fig(Plaskar, 1.).y - r112::plaskar(1.).y - I_BADET[1]).abs() < 1e-9);
    }
    /// Gungan: tassarna ligger på repen, fötterna syns under kroppen, kroppen är mellan repen, och hoppet upp går mellan dem
    #[test]
    fn gungan() {
        let rx = |s: f64, i: usize, y: f64| repet(g_vn(s), i, y);
        for n in (G_HOPP[0] * 60.) as usize..(28.2 * 60.) as usize { let s = n as f64 / 60.; let q = gungar(s);
            let (l, h) = (q.varld([234., 575.]), q.varld([779., 575.]));
            assert!(l[0] > rx(s, 0, l[1]) + 20. && h[0] < rx(s, 1, h[1]) - 20., "kroppen i repet vid {s:.2}");
            if s > G_TAR[1] + 0.5 { for i in 0..2 { let t = q.varld(q.tass(i).0); assert!((t[0] - rx(s, i, t[1])).abs() < 8., "tass {i} {:.0} px från repet vid {s:.2}", t[0] - rx(s, i, t[1])); } }
            // foten (mitt i bildens tår) kring benets fäste
            if s > G_LAND { for (i, (b, fot)) in [([435., 839.], [400., 915.]), ([601., 835.], [640., 915.])].into_iter().enumerate() {
                let v = if i == 0 { q.p.ben[0] } else { -q.p.ben[1] };
                let t = pa(mul(fl(0., q.p.sank + q.p.ben_y[i]), kring(vr(v), b)), fot);
                assert!(!i_kroppen(&q, t, -12.), "fot {i} gömd bakom kroppen vid {s:.2}"); } } }
        // Malin säger "Oj, vad högt!" efter första gången längst fram, och gungan står still när rad 87 är slut
        assert!(g_vn(g_fram(3)) > 0.9 && g_vn(g_fram(2)) < 0.45 && g_vn(28.) == 0.);
    }
    /// hoppen: fötterna är över pallens låga steg, och över sängkanten när de landar på madrassen
    #[test]
    fn hoppen() {
        for i in 0..=60 { let k = i as f64 / 60.;
            let q = ater(AT_HOPP[0] + AT_HOPP[1] * k);
            // det låga steget: bildens x 22–352, överkanten på y 232
            if q.x + 95. > (22. - PALL_STEG[0]) * PS && q.x < (352. - PALL_STEG[0]) * PS { assert!(q.y < MARK - (PALL_FOT - 232.) * PS, "fötterna i låga steget: x {:.0} y {:.0}", q.x, q.y); }
        }
        // tassarna ligger på täckets kant när kaninen sover, och den hänger inte i luften
        let f = vaknar(0.5);
        let kant = pa(tacke(vaknar_tacke(0.5)).0, [18., 250.])[0];
        for i in 0..2 { let x = f.varld(f.tass(i).0)[0]; assert!(x > kant - 5. && x < kant + 60., "tassen {i} vid {x:.0}, kanten {kant:.0}"); }
    }
}
