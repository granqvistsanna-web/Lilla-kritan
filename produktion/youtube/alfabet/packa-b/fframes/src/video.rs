//! Packa väskan B – Älgen ska på picknick (Kritans ABC recept 4, format/abc-recept-4-packa-vaskan.md, manus i ../manus.md).
//! Två bilder med raka klipp: älgen och väskan från sidan, och väskan uppifrån med fyra fack. Allt ritas här; älgen är kritan::ella med
//! rörelserna ur kritan::ella_ror, kritan ritar B:et och bänken med kritan::kritan_ritar. Bilderna och måtten görs av ../bygg-media.py.
//! FÖRHANDSVISNING: Malins repliker är inte inspelade. De står som textremsa nere i bild, med uppskattad längd (SLAG).
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::ella::{self, Pose};
use kritan::ella_ror::*;
use kritan::kritan_ritar::{self, Kritan, Ruta, Tider};
use kritan::ljud::{self, Ljud};
use kritan::rigg::{kl, liv, mix, mjuk, puls};
use serde_json::json;
use std::{f64::consts::PI, sync::LazyLock};

include_media_dir!(pub struct Bilder, "media");
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
pub const FPS: usize = 30;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../../..");
const BOTTEN: &str = "#FBE8DA";   // ljus persika
const LINJE: &str = "#E2BFA6";    // marklinjen och tuvorna
const TEAL: &str = "#2E8B7A";
const BRUN: &str = "#6B4A3A";
const MARK: f64 = 900.;

// ---- måtten (data/matt.json, bygg-media.py) ----
const VS: f64 = 0.582;                    // väskan från sidan: media-px → bild (1000 px bred bild blir 582)
const V_FOT: f64 = 712.;                  // hjulens underkant i väskans bild
const SKARV: f64 = 473.;                  // skarven mellan lock och låda
const US: f64 = 0.82;                     // väskan uppifrån
const U0: [f64; 2] = [548., 100.];        // dess övre vänstra hörn i bild
const FACK: [[f64; 2]; 4] = [[330., 350.], [870., 350.], [330., 722.], [870., 722.]];   // fackens mitt i väskans bild
const BANK: [f64; 2] = [1200., 625.];     // bänkens bild
const BS: f64 = 0.6;                     // bänken i bild
const BX: f64 = 390.;                     // bänkens mitt
const SITS: f64 = 345.;                   // sitsens ovankant i bänkens bild
const ALG_HEMMA: f64 = 500.;
const VASKA_HEMMA: f64 = 1230.;
const ALG_BORTA: f64 = 935.;
const VASKA_BORTA: f64 = 1580.;
const ALG_BANK: f64 = 230.;               // där älgen sitter
const SAK_IN: f64 = 1680.;                // där en ny sak stannar, hemma

/// sakerna: (bild, storlek i bilden [b, h], ordet, facket)
const SAKER: [(&str, [f64; 2], &str, usize); 4] = [("banan", [420., 389.], "banan", 0), ("bulle", [420., 415.], "bulle", 1), ("blabar", [420., 374.], "blåbär", 2), ("bok", [360., 420.], "bok", 3)];
const FILT: [f64; 2] = [700., 283.];

// ---- slagen: en rörelse var, i ordning ----
#[derive(Clone, Copy, PartialEq)]
enum Vy { Sidan, Uppifran }
use Vy::*;
/// id, bild, längd i s, textremsan [(s in i slaget, repliken)]
struct Slag { id: &'static str, vy: Vy, d: f64, text: &'static [(f64, &'static str)] }
const fn slag(id: &'static str, vy: Vy, d: f64, text: &'static [(f64, &'static str)]) -> Slag { Slag { id, vy, d, text } }
const SLAG: &[Slag] = &[
    // 1 Öppning
    slag("a1", Sidan, 5.6, &[(3.2, "Hej hej!"), (4.2, "Hej, älgen!")]),
    slag("a2", Sidan, 6.0, &[(1.9, "Älgen ska på picknick!"), (3.9, "Nu packar älgen väskan.")]),
    slag("a3", Sidan, 7.4, &[(0.5, "Titta, kritan ritar en bokstav."), (4.6, "Bokstaven B!")]),
    slag("a4", Sidan, 4.6, &[(0.6, "Bara saker på B får följa med.")]),
    slag("a5", Uppifran, 4.6, &[(0.9, "Titta, väskan är tom.")]),
    // 2 Bananen
    slag("b1", Sidan, 4.2, &[(1.9, "En banan!")]),
    slag("b2", Sidan, 5.6, &[(0.7, "Börjar banan på B?")]),
    slag("b3", Sidan, 4.2, &[(1.0, "Ja! Banan börjar på B.")]),
    slag("b4", Uppifran, 5.2, &[(2.4, "Bananen ligger i väskan.")]),
    slag("b5", Sidan, 4.6, &[]),
    // 3 Bullen
    slag("c1", Sidan, 6.0, &[(1.9, "En bulle!"), (3.4, "Mmm, den doftar gott.")]),
    slag("c2", Sidan, 5.0, &[(0.7, "Börjar bulle på B?")]),
    slag("c3", Sidan, 4.4, &[(1.0, "Ja! Bulle börjar också på B.")]),
    slag("c4", Uppifran, 5.2, &[(2.4, "Bullen ligger i väskan.")]),
    // 4 Filten
    slag("d1", Sidan, 4.6, &[(1.9, "En filt!")]),
    slag("d2", Sidan, 5.6, &[(0.7, "Börjar filt på B?")]),
    slag("d3", Sidan, 5.4, &[(1.2, "Nej. Filt börjar på F.")]),
    slag("d4", Uppifran, 6.4, &[(2.6, "Filten har inget fack.")]),
    slag("d5", Sidan, 5.4, &[(1.6, "Filten får stanna hemma.")]),
    // 5 Vad fattas?
    slag("e1", Uppifran, 3.4, &[(0.7, "Två fack är tomma.")]),
    slag("e2", Uppifran, 5.0, &[(0.7, "Vad fattas här?")]),
    slag("e3", Uppifran, 6.0, &[(1.9, "Blåbär!"), (3.3, "Blåbär börjar på B.")]),
    slag("e4", Uppifran, 4.6, &[(0.7, "Och här?")]),
    slag("e5", Uppifran, 6.0, &[(1.9, "En bok!"), (3.3, "Bok börjar också på B.")]),
    slag("e6", Sidan, 4.6, &[]),
    // 6 Full väska
    slag("f1", Uppifran, 9.4, &[(0.6, "Vad ligger i väskan?"), (2.6, "Banan."), (4.1, "Bulle."), (5.6, "Blåbär."), (7.1, "Bok.")]),
    slag("f2", Uppifran, 3.8, &[(0.5, "Alla börjar på B!")]),
    slag("f3", Sidan, 7.6, &[(2.2, "Nu går älgen på picknick!")]),
    // 7 Framme
    slag("g1", Sidan, 7.0, &[(2.0, "Men var ska älgen sitta?"), (4.4, "Filten är ju hemma.")]),
    slag("g2", Sidan, 5.6, &[(0.5, "Kritan, kan du rita något att sitta på?"), (3.6, "På B, tack!")]),
    slag("g3", Sidan, 8.4, &[(3.2, "Hmm …"), (4.6, "Vad blir det?")]),
    slag("g4", Sidan, 5.2, &[(1.1, "En bänk!"), (2.5, "Bänk börjar också på B.")]),
    slag("g5", Sidan, 6.4, &[(4.4, "Tack, kritan!")]),
    slag("g6", Sidan, 7.4, &[(1.8, "Banan,"), (3.0, "bulle,"), (4.2, "blåbär"), (5.4, "och bok.")]),
    slag("g7", Sidan, 5.6, &[(3.4, "Mums!")]),
    // 8 Hej då
    slag("h1", Sidan, 6.6, &[(0.8, "Hej då, älgen!"), (2.8, "Hej då! Vi ses!")]),
];
static START: LazyLock<Vec<f64>> = LazyLock::new(|| SLAG.iter().scan(0., |t, s| { let a = *t; *t += s.d; Some(a) }).collect());
pub static LANGD: LazyLock<f64> = LazyLock::new(|| SLAG.iter().map(|s| s.d).sum());
/// slagets start i filmen
fn t0(id: &str) -> f64 { START[SLAG.iter().position(|s| s.id == id).unwrap_or_else(|| panic!("slaget {id} saknas"))] }
/// slaget som spelas i sekund t, och hur långt in i det
fn slag_vid(t: f64) -> (&'static Slag, f64) { let i = START.iter().rposition(|&a| a <= t + 1e-9).unwrap_or(0); (&SLAG[i], t - START[i]) }
fn fore(t: f64, id: &str) -> bool { t < t0(id) }

// ---- tider som flera delar läser ----
/// saken i landar i sitt fack (bilden uppifrån)
fn landar(i: usize) -> f64 { t0(["b4", "c4", "e3", "e5"][i]) + 1.6 }
/// tiderna då saken i poppar i uppräkningen (f1)
fn pop(i: usize) -> f64 { t0("f1") + 2.6 + 1.5 * i as f64 }
/// saken i hoppar upp på bänken (g6), 0,9 s i luften
fn pa_bank(i: usize) -> f64 { t0("g6") + 0.7 + 1.2 * i as f64 }
/// locket: 0 stängt, 1 uppfällt
fn lock(t: f64) -> f64 {
    let (a, f, g) = (t0("a2"), t0("f3"), t0("g1"));
    if t < f { e(t, a + 1.15, a + 2.05) } else if t < g { 1. - e(t, f + 0.3, f + 1.2) } else { e(t, g + 0.4, g + 1.3) }
}
/// hur långt världen har glidit (marklinjen), och var älgen och väskan står
fn farden(t: f64) -> f64 { let f = t0("f3"); fard(t - f - 1.4, 0., 1., 7.6 - 1.4, 0.5, 0.6) }
fn vaska_x(t: f64) -> f64 { mix(VASKA_HEMMA, VASKA_BORTA, farden(t)) }
fn lapp_plats(t: f64, vy: Vy) -> [f64; 2] { if vy == Uppifran { [372., 236.] } else { [vaska_x(t) - 500. * VS - 84., MARK - 86.] } }
/// lappens hopp (px uppåt) och vickning (grader)
fn lapp_ror(t: f64) -> (f64, f64) {
    let mut hopp = 0.; let mut vick = 2.5 * (1.3 * t).sin();
    for id in ["b3", "c3", "e3", "e5", "g4"] { let s = t - t0(id) - if id.starts_with('e') { 2.2 } else { 0.3 }; hopp += 30. * (puls(s, 0., 0.42) + 0.7 * puls(s, 0.5, 0.86)); }
    for id in ["f2"] { let s = t - t0(id) - 0.2; hopp += 34. * (puls(s, 0., 0.45) + 0.8 * puls(s, 0.55, 0.95) + 0.5 * puls(s, 1.05, 1.35)); }
    for (id, a, b) in [("a4", 0.2, 2.2), ("h1", 3.6, 5.4)] { let s = t - t0(id); vick += 14. * (2. * PI * 1.5 * s).sin() * stund(s, a, b, 0.3); }
    let s = t - t0("d3"); vick += 9. * (2. * PI * 0.6 * s).sin() * stund(s, 0.2, 3.6, 0.5);
    let s = t - t0("d4"); vick += 7. * (2. * PI * 0.8 * s).sin() * stund(s, 2.4, 4.6, 0.4);
    (hopp, vick)
}
/// kameran: mitten i bild och zoomen. Närbilderna är raka klipp
fn kamera(t: f64) -> [f64; 3] {
    let (sl, s) = slag_vid(t);
    let nara = |x: f64, y: f64| [x + 20., y, 1.9];
    match sl.id { "c1" if s >= 3.1 => return nara(ALG_HEMMA, MARK - 330.), "d3" if (0.9..4.4).contains(&s) => return nara(ALG_HEMMA, MARK - 330.), "g7" if s >= 1.2 => return nara(ALG_BANK + 40., MARK - (BANK[1] - SITS) * BS - 300.), _ => {} }
    let fack = |i: usize| [U0[0] + FACK[i][0] * US, U0[1] + FACK[i][1] * US + 10., 1.75];
    match sl.id { "a3" => { let [x, y] = lapp_plats(t, Sidan); [x + 30., y + 20., 2.5] } "e2" => fack(2), "e4" => fack(3), _ => [960., 540., 1.] }
}
/// kamerans matris (a, 0, 0, a, e, f)
fn kam_m(t: f64) -> [f64; 6] { let [x, y, z] = kamera(t); [z, 0., 0., z, 960. - z * x, 540. - z * y] }

// ---- älgen ----
fn star_fp(rikt: f64, titt: [f64; 2], t: f64) -> Fp { lev(star("glad", "neutral", rikt, Some(titt)), t) }
fn min(fp: Fp, u: &str, k: f64) -> Fp { (byt(fp.0, u, k), fp.1) }
/// sitter på bänken, tl s efter att den börjar sätta sig (ett litet hopp upp på sitsen först)
fn sitter(tl: f64, t: f64) -> Fp {
    let hojd = (BANK[1] - SITS - 40.) * BS / 0.75;
    let p = Pose { golv: vec![hojd * e(tl, -0.45, 0.0), 0., 1.], ..p0() };
    let (f, mut q) = satta_sig(&param("glad"), &p, tl, 0.9, false);
    q.bas.lyft -= 70. * puls(tl, -0.5, 0.05);
    (blinka(f, t), q)
}
/// älgen i sekund t: var den står (x) och ansikte och pose. None i bilden uppifrån
fn algen(t: f64) -> Option<(f64, Fp)> {
    let (sl, s) = slag_vid(t);
    if sl.vy == Uppifran { return None; }
    let d = sl.d;
    let hemma = |fp: Fp| (ALG_HEMMA, fp);
    let borta = |fp: Fp| (ALG_BORTA, fp);
    let pa_lappen = || star_fp(0.3, [10., -7.], t);
    let pa_saken = || star_fp(0.5, [14., 3.], t);
    let (x, (f, p)) = match sl.id {
        "a1" => if s < 3.0 { let g = gang(s, -280., ALG_HEMMA, 3.0, 0., 0.5, 112.5, 1.); (g.0, g.3) }
                else { hemma(vinka(star_fp(0., [0., 0.], t), s - 3.0, stund(s, 3.0, 5.2, 0.3))) },
        "a2" => { let k = puls(s, 0.7, 1.6); let (f, mut p) = bl(star_fp(0., [0., 0.], t), star_fp(0.5, [13., mix(2., 8., e(s, 1.8, 2.4))], t), e(s, 0.1, 0.5));
                  p.bas.luta += 7. * k; (ALG_HEMMA + 46. * k, (f, p)) }
        "a3" => hemma(pa_lappen()),
        "a4" => hemma(bas(pa_lappen(), |f, p| R.nicka(f, p, s - 2.2, 1.3, 2.))),
        "b1" | "c1" | "d1" => { let (f, mut p) = bl(star_fp(0.3, [8., 4.], t), pa_saken(), e(s, 0.35, 0.75));
                  if sl.id == "c1" { p.bas.strack += 0.012 * (2. * PI * 3. * s).sin() * stund(s, 3.0, 4.8, 0.3); p.bas.upp += 0.25 * stund(s, 3.0, 4.8, 0.3); }
                  hemma(min((f, p), "jatteglad", if sl.id == "d1" { stund(s, 1.6, 3.8, 0.3) } else { 0. })) }
        "b2" | "c2" | "d2" => hemma(bl(pa_saken(), pa_lappen(), e(s, 0.2, 0.7))),
        "b3" | "c3" => hemma(min(bl(pa_lappen(), pa_saken(), e(s, 2.6, 3.2)), "jatteglad", stund(s, 0.5, 3.4, 0.3))),
        "b5" | "e6" => hemma(gladhopp(s + 0.1)),
        "d3" => hemma(bas(min(pa_lappen(), "skeptisk", stund(s, 0.3, 9., 0.3)), |f, p| R.skaka_huvud(f, p, s - 1.3, 1.7, 2.))),
        "d5" => hemma(min(bl(pa_saken(), star_fp(0.4, [10., 6.], t), e(s, 3.6, 4.2)), "ledsen", stund(s, -1., 3.6, 0.3))),
        "f3" => if s < 1.4 { hemma(star_fp(0.5, [13., 5.], t)) } else { let g = gang(s - 1.4, 0., 270. * (d - 1.4) * 0.9, d - 1.4, 0.5, 0.6, 112.5, 1.); (mix(ALG_HEMMA, ALG_BORTA, farden(t)), g.3) },
        "g1" => { let v = lin(s, &[(0., 1.), (2.0, 1.), (2.7, -1.), (4.0, -1.), (4.7, 1.), (5.6, 1.), (6.2, 0.)]); borta(min(star_fp(0.45 * v, [12. * v, 0.], t), "overraskad", stund(s, 1.9, 6.0, 0.15))) }
        "g2" => borta(min(star_fp(-0.3, [-8., -8.], t), "klurig", stund(s, 0.4, 4.8, 0.4))),
        "g3" => borta(star_fp(-0.5, [-13., 3.], t)),
        "g4" => borta(min(star_fp(-0.5, [-13., 3.], t), "jatteglad", stund(s, 0.6, 4.6, 0.3))),
        "g5" => if s < 2.6 { let g = gang(s, ALG_BORTA, ALG_BANK, 2.6, 0.4, 0.5, 112.5, 1.); (g.0, g.3) } else { (ALG_BANK, min(sitter(s - 3.1, t), "jatteglad", stund(s, 4.2, 6.0, 0.3))) },
        "g6" => (ALG_BANK, { let (mut f, p) = sitter(9., t); f.titt = [13., 2.]; (f, p) }),
        "g7" => (ALG_BANK, { let m = puls(s, 1.5, 1.95) + puls(s, 2.35, 2.8); let (mut f, p) = gasp_fp(sitter(9., t), [0.75 * m, 0.]); f.titt = [10. * (1. - e(s, 3.0, 3.4)), 4.]; min((f, p), "jatteglad", e(s, 3.0, 3.5)) }),
        "h1" => (ALG_BANK, vinka(sitter(9., t), s - 0.5, stund(s, 0.5, 5.6, 0.4))),
        _ => (if fore(t, "f3") { ALG_HEMMA } else { ALG_BORTA }, star_fp(0., [0., 0.], t)),
    };
    let p = Pose { bas: liv(&f, &p.bas, t), ..p };
    Some((x, (f, p)))
}

// ---- ljudet ----
fn ljudlista() -> Vec<serde_json::Value> {
    let fx = |namn: &str, t: f64, vol: f64| json!({ "fil": format!("assets/ljud/effekter/{}/{namn}.m4a", namn.rsplit_once('-').unwrap().0), "t": t, "vol": vol });
    let ton = |n: u8, t: f64| json!({ "fil": format!("assets/ljud/roster/alfabet/abc-b-recept-3/b-ljud-{n}.m4a"), "t": t, "vol": 1.6 });
    let rost = |namn: &str, id: &str, s: f64| json!({ "fil": format!("assets/ljud/roster/alfabet/abc-b-recept-3/{namn}.m4a"), "t": t0(id) + s, "vol": 2.2 });
    let mut l = vec![json!({ "fil": "assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a", "t": 0., "vol": 0.28, "langd": *LANGD, "loop": true, "fade": 2.0 })];
    // de repliker som redan finns inspelade för B (recept 3), ordagrant samma
    l.extend([rost("p-hej-hej", "a1", 3.2), rost("p-bokstaven-b", "a3", 4.6), rost("p-hmm", "g3", 3.2), rost("p-vad-blir", "g3", 4.6)]);
    // stegen
    let steg = |fran: f64, till: f64, l: &mut Vec<serde_json::Value>| { let mut t = fran; let mut i = 0; while t < till { l.push(fx(&format!("steg-{}", 1 + i % 4), t, 0.5)); t += 0.42; i += 1; } };
    steg(0.3, 2.9, &mut l); steg(t0("f3") + 1.7, t0("f3") + 7.2, &mut l); steg(t0("g5") + 0.3, t0("g5") + 2.5, &mut l);
    l.push(fx("lampa-klick-1", t0("a2") + 1.3, 0.8)); l.push(fx("lampa-klick-2", t0("f3") + 0.95, 0.9)); l.push(fx("lampa-klick-1", t0("g1") + 0.55, 0.8));
    // kritan ritar
    l.push(json!({ "fil": "assets/ljud/effekter/krita-ritar/krita-ritar-1.m4a", "t": t0("a3") + 0.8, "vol": 0.7, "langd": 2.6 }));
    l.push(json!({ "fil": "assets/ljud/effekter/krita-ritar/krita-ritar-2.m4a", "t": t0("g3") + 0.9, "vol": 0.7, "langd": 4.7 }));
    l.push(fx("ding-1", t0("a3") + 3.7, 0.6)); l.push(fx("ding-2", t0("g4") + 0.1, 0.6));
    // lappens toner: glad, ja, nej och undrar
    for (id, s, n) in [("a3", 6.0, 1), ("a4", 3.0, 1), ("b3", 0.3, 2), ("c3", 0.3, 2), ("d3", 0.5, 3), ("d4", 4.6, 3), ("e3", 2.2, 2), ("e5", 2.2, 2), ("f2", 0.2, 1), ("g4", 0.3, 2), ("h1", 4.4, 1)] { l.push(ton(n, t0(id) + s)); }
    // sakerna: in från sidan, duns i facket, pop i uppräkningen, hopp upp på bänken
    for (id, n) in [("b1", "plopp-1"), ("c1", "rull-1"), ("d1", "plopp-1")] { l.push(fx(n, t0(id) + 0.5, 0.6)); }
    for i in 0..4 { l.push(fx(&format!("duns-{}", 1 + i), landar(i), 0.8)); l.push(fx(&format!("pop-{}", 1 + i), pop(i), 0.7)); l.push(fx(&format!("boing-{}", 1 + i), pa_bank(i), 0.5)); l.push(fx(&format!("duns-{}", 1 + i), pa_bank(i) + 0.9, 0.5)); }
    for id in ["b5", "e6"] { l.push(fx("jippi-4", t0(id) + 0.75, 0.7)); }
    l
}

pub struct Filmen { ljud: Vec<Ljud>, kritan: Kritan<'static> }

impl Filmen {
    pub fn new() -> Self {
        let mut kritan = Kritan::new();
        // B:et på lappen (a3) och bänken (g3–g4)
        let a = t0("a3");
        kritan.teckning("b", "lapp-b.png", &kritan_ritar::kontur(include_str!("../data/b-kontur.json")), Ruta { ox: 0., oy: 0., w: 400., h: 400., W: 400., H: 400. },
            |t| { let (m, [x, y]) = (kam_m(t), lapp_plats(t, Sidan)); let s = LAPP_D * 0.92 / 400.; [m[0] * s, 0., 0., m[0] * s, m[0] * (x - 200. * s) + m[4], m[0] * (y - 200. * s) + m[5]] },
            Tider { inn: [a + 0.2, a + 0.8], rit: [a + 0.8, a + 3.4], vanta: [a + 3.4, a + 4.7], ut: [a + 4.7, a + 5.5] }, [a + 3.6, a + 4.3], [330., -150.], "#1F6A5C");
        let (g, g4) = (t0("g3"), t0("g4"));
        kritan.teckning("bank", "bank.png", &kritan_ritar::kontur(include_str!("../data/bank-kontur.json")), Ruta { ox: 0., oy: 0., w: BANK[0], h: BANK[1], W: BANK[0], H: BANK[1] },
            |_| [BS, 0., 0., BS, BX - BANK[0] * BS / 2., MARK - BANK[1] * BS],
            Tider { inn: [g + 0.2, g + 0.9], rit: [g + 0.9, g + 5.6], vanta: [g + 5.6, g4 + 0.9], ut: [g4 + 0.9, g4 + 1.7] }, [g4, g4 + 0.8], [-40., -330.], "#8A5A1E");
        Filmen { ljud: ljud::las(&serde_json::to_string(&ljudlista()).unwrap(), ROT), kritan }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "packa-b") }
}
impl Default for Filmen { fn default() -> Self { Self::new() } }

const LAPP_D: f64 = 150.;

/// en bild med mitten i (x, y), bredden b, vriden v grader och skalad (sx, sy) runt mitten
fn bild<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, [w, h]: [f64; 2], x: f64, y: f64, b: f64, v: f64, [sx, sy]: [f64; 2], op: f64) -> Svgr<'a> {
    let Some(im) = ctx.get_image(namn) else { return Svgr::empty() };
    let k = b / w;
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({:.4} {:.4}) translate({:.2} {:.2})", k * sx, k * sy, -w / 2., -h / 2.)} opacity={op}><image href={im.href()} width={w} height={h} /></g>)
}
/// mjuk skugga under något som svävar
fn skugga<'a>(x: f64, y: f64, rx: f64, ry: f64, op: f64) -> Svgr<'a> { svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#7A4E3A" opacity={op} />) }

/// lappen: rund, gräddvit med teal kant, i ett snöre till (sx, sy). B:et syns när kritan har fyllt i det
fn lappen<'a>(ctx: &FFramesContext<'a, '_>, t: f64, vy: Vy, [sx, sy]: [f64; 2]) -> Svgr<'a> {
    let [x, y] = lapp_plats(t, vy); let (hopp, vick) = lapp_ror(t); let (y, r) = (y - hopp, LAPP_D / 2.);
    let klar = t >= t0("a3") + 4.3;
    let b = if klar { bild(ctx, "lapp-b.png", [400., 400.], 0., 0., LAPP_D * 0.92, 0., [1., 1.], 1.) } else { Svgr::empty() };
    svgr!(<g>
        <path d={if vy == Sidan { format!("M{:.1} {:.1} Q{:.1} {:.1} {sx:.1} {sy:.1}", x + 6., y - r + 16., (x + sx) / 2. - 14., sy - 26.) } else { format!("M{:.1} {:.1} Q{:.1} {:.1} {sx:.1} {sy:.1}", x + r * 0.6, y + r * 0.6, (x + sx) / 2. - 20., (y + sy) / 2. + 50.) }} fill="none" stroke="#C9A98F" stroke-width="5" stroke-linecap="round" />
        <g transform={format!("translate({x:.2} {y:.2}) rotate({vick:.2})")}>
            <circle r={r + 7.} fill="#FFFFFF" /><circle r={r} fill="#FFF6E2" stroke={TEAL} stroke-width="9" /><circle cx="4" cy={-r + 17.} r="7" fill={BOTTEN} stroke={TEAL} stroke-width="3" />
            {b}
        </g>
    </g>)
}
/// ordet under saken: första bokstaven i lappens färg
fn ordet<'a>(ord: &'static str, x: f64, y: f64, k: f64) -> Svgr<'a> {
    if k <= 0. { return Svgr::empty(); }
    let forsta: String = ord.chars().take(1).collect();
    let resten: String = ord.chars().skip(1).collect();
    svgr!(<g opacity={k} transform={format!("translate(0 {:.1})", 10. * (1. - k))}>
        <text x={x} y={y} text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="52" fill={BRUN}><tspan fill={TEAL}>{forsta}</tspan>{resten}</text>
    </g>)
}

impl Filmen {
    /// bilden uppifrån: väskan med fyra fack, siluetterna, sakerna som landar, orden, filten och lappen
    fn uppifran<'a>(&'a self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let plats = |i: usize| [U0[0] + FACK[i][0] * US, U0[1] + FACK[i][1] * US - 22.];
        let mut lager: Vec<Svgr<'a>> = vec![];
        let mut ovan: Vec<Svgr<'a>> = vec![];
        for (i, &(namn, wh, ord, fack)) in SAKER.iter().enumerate() {
            let [x, y] = plats(fack); let b = 190. * wh[0] / wh[0].max(wh[1]);
            let (tl, s) = (landar(i), t - landar(i));
            let fraga = match fack { 2 => t - t0("e2"), 3 => t - t0("e4"), _ => t - t0("a5") - 0.4 * i as f64 + 99. * (t >= t0("b1")) as u8 as f64 };
            let tom = t - t0("e1") - 1.2;
            let vick = 6. * (2. * PI * 1.1 * fraga).sin() * stund(fraga, 0.8, 4.4, 0.4) + if fack >= 2 { 5. * (2. * PI * 1.4 * tom).sin() * stund(tom, 0., 1.6, 0.3) } else { 0. };
            let andas = 1. + 0.03 * (2. * PI * 0.45 * t + i as f64).sin();
            lager.push(bild(ctx, &format!("{namn}-siluett.png"), wh, x, y, b, vick, [andas, andas], 0.55 * (1. - e(s, 0., 0.35))));
            if s > -1.2 {
                // in över kanten i en båge: lyft (större, skuggan längre ner), sedan ner i facket med en liten duns
                let u = kl(0., 1., (s + 1.2) / 1.2); let lyft = (PI * u).sin().powf(0.7) * (1. - u * u) * 1.6 + if u < 0.2 { 1. - u / 0.2 } else { 0. } * 0.;
                let lyft = if s < 0. { lyft.max(0.35 * (1. - u)) } else { 0. };
                // bananens fack ligger bakom lappen, så den kommer uppifrån; de andra från sin sida
                let (px, py) = if fack == 0 { (x + 70. * (1. - mjuk(u)), mix(-180., y, mjuk(u))) } else { (mix(if fack % 2 == 1 { 2080. } else { -160. }, x, mjuk(u)), y - 70. * (PI * u).sin()) };
                let duns = puls(s, 0., 0.3); let p = puls(t - pop(i), 0., 0.5);
                let sk = 1. + 0.38 * lyft + 0.16 * p; let sak = bild(ctx, &format!("{namn}.png"), wh, px, py - 12. * p, b, if namn == "bulle" { -160. * (1. - mjuk(u)) } else { 0. }, [sk * (1. + 0.07 * duns), sk * (1. - 0.09 * duns)], 1.);
                let skg = skugga(px + 10. * lyft, py + b * 0.34 + 46. * lyft, b * 0.36 * (1. + 0.2 * lyft), b * 0.09, 0.16 * (1. - 0.5 * lyft));
                if s < 0. { ovan.push(skg); ovan.push(sak); } else { lager.push(skg); lager.push(sak); }
            }
            lager.push(ordet(ord, x, y + 132., e(t, tl + 0.5, tl + 0.9)));
        }
        // filten (d4): svävar in över väskan, täcker facken, vickar och lyfter igen. Den ligger högre än kanterna hela tiden
        let s = t - t0("d4");
        if (0. ..6.4).contains(&s) {
            let (inn, ut) = (e(s, 0.3, 1.8), e(s, 5.0, 6.4));   // lyfter bara: filten åker ut en gång, i d5
            let (x, y) = (mix(2500., U0[0] + 600. * US, inn), U0[1] + 520. * US - 40. * inn - 70. * ut);
            let v = 4. * (2. * PI * 0.5 * s).sin() * inn * (1. - ut);
            ovan.push(skugga(x + 20., y + 250., 470., 90., 0.13));
            ovan.push(bild(ctx, "filt.png", FILT, x, y, 1040., v, [1., 1.35], 1.));
        }
        let [vx, vy] = U0;
        svgr!(<g>
            {bild(ctx, "vaska-uppifran.png", [1200., 971.], vx + 600. * US, vy + 485.5 * US, 1200. * US, 0., [1., 1.], 1.)}
            {lager}
            {lappen(ctx, t, Uppifran, [vx + 40., vy + 330.])}
            {ovan}
        </g>)
    }

    /// bilden från sidan: marklinjen, bänken, väskan i delar, sakerna, älgen och lappen
    fn sidan<'a>(&'a self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = slag_vid(t);
        // marken: en ljus kritlinje och tuvor som glider förbi när älgen går
        let glid = 2100. * farden(t);
        let tuvor: Vec<Svgr<'a>> = (0..9).map(|i| { let x = (i as f64 * 517. + 240. - glid).rem_euclid(4136.) - 300.; let h = 16. + 7. * ((i * 7) % 3) as f64;
            svgr!(<path d={format!("M{:.1} {MARK} l-9 -{h} M{:.1} {MARK} l2 -{:.0} M{:.1} {MARK} l11 -{h}", x - 12., x, h + 9., x + 12.)} fill="none" stroke={LINJE} stroke-width="6" stroke-linecap="round" />) }).collect();
        // väskan
        let (vx, k) = (vaska_x(t), lock(t));
        let rull = 3. * (2. * PI * 2.4 * t).sin() * stund(t - t0("f3"), 1.6, 7.4, 0.4);
        let vaska = format!("translate({:.2} {:.2}) scale({VS})", vx - 500. * VS, MARK - V_FOT * VS - rull.abs());
        let del = |namn: &str, sy: f64| ctx.get_image(namn).map(|im| svgr!(<g transform={format!("translate(0 {SKARV}) scale(1 {sy:.4}) translate(0 {})", -SKARV)}><image href={im.href()} width="1000" height="722" /></g>));
        let lock_in = (k > 0.5).then(|| del("vaska-lock-in.png", mjuk((k - 0.5) * 2.).max(0.12))).flatten();
        let lock_ut = (k <= 0.5).then(|| del("vaska-lock-ut.png", (1. - mjuk(k * 2.)).max(0.12))).flatten();
        // sakerna hemma: glider in från höger, väntar, och är borta när de ligger i väskan
        let mut saker: Vec<Svgr<'a>> = vec![];
        let mut i_vaskan: Vec<Svgr<'a>> = vec![];
        let mut fram: Vec<Svgr<'a>> = vec![];   // framför älgen: bullen när den äts
        for (namn, wh, inn, ut, b) in [("banan", SAKER[0].1, "b1", "b4", 190.), ("bulle", SAKER[1].1, "c1", "c4", 170.), ("filt", FILT, "d1", "d5", 430.)] {
            let (a, z) = (t - t0(inn), t - t0(ut));
            if a < 0. || (namn != "filt" && z >= 0.) || z > 5. { continue; }
            let u = e(a, 0.3, 1.5); let h = b * wh[1] / wh[0];
            let mut x = mix(2150., SAK_IN, u); let mut y = MARK - h / 2. - 6. - 26. * puls(a, 1.5, 1.85);
            let mut v = if namn == "bulle" { 360. * (1. - u) } else { 0. };
            // saken vickar när den får frågan (b2, c2, d2)
            let fraga = t - t0(&format!("{}2", &inn[..1])); v += 7. * (2. * PI * 1.6 * fraga).sin() * stund(fraga, 0.9, 2.6, 0.3);
            if namn == "filt" && z > 0. { x += 700. * e(z, 0.5, 2.6); y -= 10. * (2. * PI * 1.2 * z).sin() * stund(z, 0.5, 2.6, 0.3); }
            saker.push(skugga(x, MARK + 4., b * 0.42, 9., 0.14)); saker.push(bild(ctx, &format!("{namn}.png"), wh, x, y, b, v, [1., 1.], 1.));
        }
        // framme: sakerna hoppar upp ur väskan och ställer sig på bänken, bullen fram till älgens mun (g7)
        let sits_y = MARK - (BANK[1] - SITS) * BS;
        for (i, &(namn, wh, _, _)) in SAKER.iter().enumerate() {
            let a = t - pa_bank(i); if a < 0. { continue; }
            let u = kl(0., 1., a / 0.9); let b = 84.; let h = b * wh[1] / wh[0];
            let mal = [BX + 45. + 84. * i as f64, sits_y - h / 2. + 6.];
            let (mut x, mut y) = (mix(VASKA_BORTA, mal[0], u), mix(MARK - 95., mal[1], u) - 300. * (PI * u).sin());
            let (mut skala, mut bett) = (0.6 + 0.4 * u, 0.);
            if namn == "bulle" { let g = t - t0("g7"); let fram = e(g, 0.3, 1.3); let mun = [ALG_BANK + 34., sits_y - 214.];
                x = mix(x, mun[0], fram); y = mix(y, mun[1], fram) - 70. * (PI * fram).sin(); bett = e(g, 1.7, 1.9) + e(g, 2.55, 2.75); skala *= 1. - e(g, 2.9, 3.3); }
            let duns = puls(a, 0.9, 1.2);
            let sak = bild(ctx, &format!("{namn}.png"), wh, x, y, b, 0., [skala * (1. + 0.08 * duns), skala * (1. - 0.1 * duns)], 1.);
            // tuggorna: två runda bett ur bullens vänstra kant
            let sak = if bett > 0. { let id = format!("bett{i}");
                svgr!(<g><clipPath id={id.clone()}><path clip-rule="evenodd" d={format!("M0 0H1920V1080H0Z M{:.1} {:.1} m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0 {}", x - 38., y - 16.,
                    if bett > 1. { format!("M{:.1} {:.1} m-46 0 a46 46 0 1 0 92 0 a46 46 0 1 0 -92 0", x - 40., y + 2.) } else { String::new() })} /></clipPath><g clip-path={format!("url(#{id})")}>{sak}</g></g>) } else { sak };
            if y + h / 2. > MARK - (V_FOT - SKARV) * VS && u < 0.5 { i_vaskan.push(sak); } else if namn == "bulle" && t >= t0("g7") { fram.push(sak); } else { saker.push(sak); }
        }
        // bänken: när kritan har fyllt i den
        let bank = (t >= t0("g4") + 0.8).then(|| bild(ctx, "bank.png", BANK, BX, MARK - BANK[1] * BS / 2., BANK[0] * BS, 0., [1., 1.], 1.));
        let algen = algen(t).map(|(x, (f, p))| svgr!(<g transform={format!("translate({x:.2} {MARK}) translate(-960 -1000)")} filter="url(#boil-a)">
            <g transform={format!("translate(960 1000) scale(0.75) translate(-512 {})", -ella::FOTTER)}>{ella::rita(ctx, &f, &p, ella::Sak::Ingen)}</g></g>));
        let _ = (sl, s);
        svgr!(<g>
            <path d={format!("M-40 {MARK} C400 {} 900 {} 1300 {MARK} S1800 {} 1960 {MARK}", MARK - 5., MARK + 5., MARK - 4.)} fill="none" stroke={LINJE} stroke-width="7" stroke-linecap="round" />
            {tuvor}
            {bank.is_some().then(|| skugga(BX, MARK + 5., BANK[0] * BS * 0.46, 10., 0.12))}
            {bank}
            {skugga(vx, MARK + 5., 500. * VS * 0.9, 10., 0.13)}
            <g transform={vaska.clone()}>{lock_in}</g>
            {i_vaskan}
            <g transform={vaska}>{del("vaska-bas.png", 1.)}{lock_ut}</g>
            {lappen(ctx, t, Sidan, [vx - 500. * VS + 14., MARK - (V_FOT - SKARV) * VS + 6.])}
            {saker}
            {algen}
            {fram}
        </g>)
    }
}

/// textremsan: Malins replik, tills rösten är inspelad
fn remsa<'a>(t: f64) -> Svgr<'a> {
    let (sl, s) = slag_vid(t);
    let Some(&(a, text)) = sl.text.iter().rev().find(|x| x.0 <= s) else { return Svgr::empty() };
    let d = 1.0 + 0.075 * text.chars().count() as f64;
    let k = e(s, a, a + 0.15) * (1. - e(s, a + d - 0.2, a + d));
    if k <= 0. { return Svgr::empty(); }
    let b = 80. + 23.5 * text.chars().count() as f64;
    svgr!(<g opacity={k}>
        <rect x={960. - b / 2.} y="978" width={b} height="72" rx="36" fill="#FFFFFF" opacity="0.88" />
        <text x="960" y="1029" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill={BRUN}>{text}</text>
    </g>)
}

impl Video for Filmen {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(*LANGD as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = (frame.seconds() as f64 * FPS as f64).round() / FPS as f64;
        let (sl, _) = slag_vid(t);
        let m = kam_m(t);
        let varlden = if sl.vy == Uppifran { self.uppifran(ctx, t) } else { self.sidan(ctx, t) };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs>
                <filter id="boil-a" filterUnits="userSpaceOnUse" x="-100" y="-100" width="2120" height="1280">
                    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={(t * 6.).floor() % 50. + 1.} />
                    <feDisplacementMap in="SourceGraphic" scale={2.5 / m[0]} />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill={BOTTEN} />
            {ctx.get_image("papper-textur.png").map(|im| svgr!(<image href={im.href()} width="1920" height="1920" opacity="0.3" style="mix-blend-mode:soft-light" />))}
            <g transform={format!("matrix({} 0 0 {} {:.2} {:.2})", m[0], m[3], m[4], m[5])}>{varlden}</g>
            {self.kritan.rita(ctx, t)}
            {remsa(t)}
        </svg>)
    }
}
