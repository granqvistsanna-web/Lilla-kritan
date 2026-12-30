//! 141 Bussen till Polen: de fyra stoppen (storken, det målade huset, visenten, draken). Som london.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/141-bussen-till-polen/dockor/bygg.py, lagren och måtten: ../klipp-polen.py. Alla mått i fönstrets px (1640 × 923, ca 834 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 385. `pp(y)` är hur fort en punkt på höjden y glider (1 vid djuren). Klippen utifrån (byn, slottet) ritas av polen_vag.rs med samma landskap.
//! Draken är en staty och rör sig aldrig: bara glimten, lågan och röken (avsnitt/141-bussen-till-polen/prov/lagan-2.py, valt av Sanna 30/12).
use crate::{blink, bump, fonster, gulkrita, kopenhamn::{bild, i_fonstret_av, krus}, mjuk, paris::{defs, dis, liv_sak, mul, narbild, pa, senare, skugga, stall, vrid, Mat, Pose}, paris_matt::Bild, paris_vag::glimt, polen_matt::*, polen_rader::*, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Stork, Hus, Visent, Drake }
use Djur::*;

pub const POLEN: Land = Land { bakgrund: "polen.jpg", nara: Some(("", 1.)), saker: &[(BUSKE.0, BUSKE.1, 0.001, 0.)], liv: Some((gatan, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 450.;
pub const MARKEN: f64 = 806.;
const HORISONT: f64 = 640.;

// ---- landskapet: samma i fönstret, vägen in och fikapausen, räknat ur hur långt bussen kört. `gata` ligger 40 px högre än stoppens landskap (savann-prov: BG_Y) ----
fn pp(y: f64) -> f64 { 0.15 + 0.85 * ((y - HORISONT) / (MARKEN - HORISONT)).max(0.).powf(0.343) }
/// x i bild för en punkt på marken, `xw` = platsen räknad vid djurens linje
fn mark_x(xw: f64, y: f64, s: f64) -> f64 { 820. + (xw - s - 820.) * pp(y) }
pub const HUS_Y: f64 = 716.;
const HUS_H: f64 = 560.;
/// stadens slut, från storken: den främre husraden, den bakre och kullerstenen
const STAD: [f64; 3] = [-770., -860., -590.];
/// husraden är genomskinlig någon px i varje ände: nästa bit läggs så här långt bort
pub const OMLOTT: f64 = 0.985;
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let f = crate::polen_vag::stoppen(); let s = f[3].s(f[3].t.slut) * 0.15 + BG_FAS; if s > 3280. { eprintln!("polen: bakgrunden hinner runt ett varv {s:.0}"); } f.map(|f| f.lag_x) }) }
fn gatan<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { gata(t, bx, HUS_Y, ctx) }
/// en husrad utan avbrott, från högra kanten x1 och åt vänster
fn husrad<'a>(b: Bild, x1: f64, y: f64, h: f64, n: usize, ctx: &FFramesContext<'a, '_>) -> Vec<Svgr<'a>> {
    let w = h * b.1; (0..n).filter_map(|i| { let x = x1 - w - w * OMLOTT * i as f64; if !(-w - 1300. ..2900.).contains(&x) { return None; }
        ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - h} width={w + 1.} height={h} preserveAspectRatio="none" />)) }).collect()
}
/// papperstuppen som hänger i ett upplyst fönster i stadens sista hus (husraden.png: fönstret 1437–1498 × 247–353 av 1542 × 720)
fn tuppen<'a>(x1: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = HUS_H / 720.; let p = |x: f64, y: f64| (x1 - HUS_H * RAD.1 + x * k, hus_y - HUS_H + y * k); let (x, y) = p(1467.5, 337.); if !(-1300. ..2900.).contains(&x) { return Svgr::empty(); } let (_, y0) = p(0., 250.);
    fframes::svgr!(<g><rect x={x - 23.} y={y0} width="46" height={101. * k} fill="#FBE9B4" /><path d={format!("M{x:.1} {y0:.1} L{x:.1} {:.1}", y - 46.)} stroke="#8A6A4A" stroke-width="1.2" />{bild(TUPP_LITEN, x, y, 48., false, ctx)}</g>)
}
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit. hus_y: husens fot (lägre tal = längre bort, i helbilden utifrån)
pub fn gata<'a>(t: f64, bx: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen();
    let (x1, x2) = (mark_x(l[0] + STAD[0], HUS_Y, s), mark_x(l[0] + STAD[1], 690., s)); let g0 = hus_y + 20.;
    let stad = if x1 < -60. && mark_x(l[0] + STAD[2], 1000., s) < -60. { Svgr::empty() } else {
        let kant = |xw: f64, y: f64| mark_x(xw, y, s).min(3400.); let form = |y0: f64, y1: f64, xw: f64| format!("M-1300 {y0:.1} L{:.1} {y0:.1} L{:.1} {y1:.1} L-1300 {y1:.1} Z", kant(xw, y0), kant(xw, y1)); let m = l[0] + STAD[2];
        fframes::svgr!(<g><g filter="url(#pl-dis)">{husrad(RAD, x2, hus_y - 26., 0.81 * HUS_H, 6, ctx)}</g><path d={form(hus_y - 4., 1100., m)} fill="#D8C7B0" />{husrad(RAD, x1, hus_y, HUS_H, 5, ctx)}{tuppen(x1, hus_y, ctx)}<path d={format!("M-1300 {:.1} L{x1:.1} {:.1} L{:.1} {g0:.1} L-1300 {g0:.1} Z", hus_y - 3., hus_y - 3., x1 + 12.)} fill="#E6DCCB" /><rect x="-1300" y={g0 - 1.} width={(x1 + 1312.).max(0.)} height="5" fill="#B9A992" /></g>) };
    // storkens tomma bo på sin stolpe, långt bort på ängen efter stopp 1
    let bo = stall(t, BO_LITEN, mark_x(l[0] + 1130., 688., s), 688., 250., false, 0., ctx);
    // skogen: en rad blågröna granar längst bort och de höga närmare, i en och samma fart
    let w = 293. * GRANAR_LANGT.1 - 75.; let langt: Vec<Svgr<'a>> = (0..5).map(|i| bild(GRANAR_LANGT, mark_x(l[2] - 1400., 706., s) + w * (i as f64 + 0.5), 710., 293., i % 2 == 1, ctx)).collect();
    let granar: Vec<Svgr<'a>> = GRANAR.iter().map(|&(dx, b, h)| stall(t, b, mark_x(l[2] + dx, 802., s), 802., h, false, 0., ctx)).collect();
    fframes::svgr!(<g>{defs()}{dis("pl-dis", 0.32)}{dis("pl-dis2", 0.18)}<rect x="-1300" y="920" width="5300" height="200" fill="#96BB7C" />{bo}{taget(t, ctx)}{langt}{stad}{granar}{floden(t, l[3] - s - DRAKEN.x, ctx)}</g>)
}
const GRANAR: [(f64, Bild, f64); 7] = [(-1010., GRAN_2, 690.), (-700., GRAN_1, 730.), (-150., GRAN_2, 660.), (560., GRAN_2, 690.), (900., GRAN_1, 740.), (1240., GRAN_2, 680.), (1560., GRAN_1, 710.)];
/// tåget långt bort bakom vallmofältet, efter att byn tagit slut. Möter bussen, en gång. (s efter tutet, px/s, foten, höjd). Malin nämner det inte
const TAGET: [f64; 4] = [0.9, 230., 660., 52.];
fn taget<'a>(t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    static T0: std::sync::OnceLock<f64> = std::sync::OnceLock::new(); let u = t - T0.get_or_init(|| { let f = &crate::polen_vag::stoppen()[1]; f.start.t0 + f.t.tut + TAGET[0] }); if !(0. ..10.).contains(&u) { return Svgr::empty(); }
    let [_, v, y, h] = TAGET; let w = h * TAG.1; let x = 1650. + w / 2. - v * u; fframes::svgr!(<g>{skugga(x, y, 0.45 * w, 0.6)}{bild(TAG, x, y + 0.5 * (TAU * 1.6 * t).sin(), h, true, ctx)}</g>)
}
// ---- floden: u = hur långt draken är från sin plats (fönstrets px i djurens lager) ----
/// allt bortom muren glider så här fort: slottet, husen på andra sidan, kajen och draken
const FLOD_P: f64 = 0.35;
fn drake_x(u: f64) -> f64 { DRAKEN.x + FLOD_P * u }
/// de nära husen före stopp 4 döljer flodens kant och draken: högra kanten
fn nara_x(u: f64) -> f64 { 329. + 1.15 * u }
const SLOTT_H: f64 = 466.;
fn floden<'a>(t: f64, u: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let v = nara_x(u) - 600.; if v > 1700. { return Svgr::empty(); } let v0 = v.max(-1300.); let x = drake_x(u);
    let remsa = |b: Bild, y: f64, h: f64| -> Vec<Svgr<'a>> { let w = 1640.; let x0 = (x + 4000.).rem_euclid(2. * w) - 2. * w; (0..5).filter_map(|i| { let a = x0 + i as f64 * w; if !(-w - 1300. ..2900.).contains(&a) { return None; }
        ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} transform={if i % 2 == 1 { format!("translate({:.1} 0) scale(-1 1)", a + w + 1.5) } else { format!("translate({a:.1} 0)") }} y={y} width={w + 3.} height={h} preserveAspectRatio="none" />)) }).collect() };
    let sand = nara_x(u) - 1260.;
    fframes::svgr!(<g><clipPath id="pl-flod"><rect x={v0} y="-400" width="5000" height="1600" /></clipPath><path d={format!("M{sand:.1} 838 L4000 838 L4000 1100 L{:.1} 1100 Z", sand - 90.)} fill="#EDD6B6" />
        <g clip-path="url(#pl-flod)">{remsa(VATTEN, 535., 204.)}{krus(t, 4000. - x, 580., 730., 1920., 0.62)}{remsa(KAJ, 738., 62.)}<rect x="-1300" y="799" width="5300" height="301" fill="#EDD6B6" />
            <g filter="url(#pl-dis2)">{husrad(RAD_LITEN, x + 1500., 556., 208., 8, ctx)}</g>{bild(SLOTT, x - 520., 563., SLOTT_H, false, ctx)}</g></g>)
}

/// kioskens fönster (vänster, topp, höger, disken), och fatets mitt, fot och höjd på disken, i delar av kioskens ruta
const LUCKA: [f64; 4] = [0.198, 0.335, 0.805, 0.664];
pub(crate) const PA_DISKEN: [f64; 3] = [0.65, 0.682, 0.20];
/// kiosken där kafémannen säljer pierogi. vink: när han vinkar, en gång. mat: fatet på disken; i återblicken ritas det för sig (slut_polen.rs)
pub(crate) fn kiosken<'a>(id: &str, t: f64, vink: f64, x: f64, y: f64, h: f64, mat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * KIOSK.1; if !(-w..1950. + w).contains(&x) { return Svgr::empty(); } let p = |a: f64, b: f64| (x + (a - 0.5) * w, y - (1. - b) * h); let [v, topp, ho, disk] = LUCKA;
    // som washington::kiosken: han är ritad i kafékvinnans fönster
    let k = 0.00074 * h; let (mx, dy) = p(0.35, disk); let ((x0, y0), (x1, _)) = (p(v, topp), p(ho, topp)); let [bx, by, bh] = PA_DISKEN; let (px, py) = p(bx, by);
    let han = i_fonstret_av(Some(KAFEMAN), id, if (0. ..6.).contains(&(t - vink)) { t - vink } else { t.rem_euclid(9.) + 1800. }, mx + 126. * k, dy + 235. * k, 1341. * k, false, false, ctx);
    let fat = if mat { fframes::svgr!(<g><ellipse cx={px} cy={py - 2.} rx={0.42 * bh * h * PIEROGI_LITEN.1} ry={0.012 * h} fill="#7A4A18" opacity="0.35" />{bild(PIEROGI_LITEN, px, py, bh * h, false, ctx)}</g>) } else { Svgr::empty() };
    fframes::svgr!(<g>{stall(t, KIOSK, x, y, h, false, 0., ctx)}<clipPath id={format!("{id}-lucka")}><rect x={x0} y={y0} width={x1 - x0} height={dy - y0} /></clipPath><g clip-path={format!("url(#{id}-lucka)")}>{han}</g>{fat}</g>)
}
/// kiosken glider förbi nära bussen under avfärden: mitten från storken, fart, fot, höjd. Den är utanför bild när bussen syns utifrån och bakom nallen vid stopp 1
const KIOSKEN: [f64; 4] = [-945., 1.25, 830., 400.];

// ---- klippen utifrån ----
/// byn: ut, 14, närbilden på fönstret, luckorna, 15, in igen
#[derive(Clone, Copy)]
pub struct Byn { pub ut: f64, pub m14: f64, pub nar: f64, pub luckor: f64, pub m15: f64, pub inn: f64 }
pub fn byn(namn: f64) -> Byn { let ut = namn + R13 + 1.; let m14 = ut + 0.7; let nar = m14 + R14 + 0.8; let m15 = nar + 2.2; Byn { ut, m14, nar, luckor: nar + 0.5, m15, inn: m15 + R15 + 1.3 } }
/// elden: närbilden på draken, 42, ut, 43, första lågan, 44, in till nallen, halvbilden, andra lågan, 45, helbilden
#[derive(Clone, Copy)]
pub struct Elden { pub nar: f64, pub m42: f64, pub ut: f64, pub m43: f64, pub eld: [f64; 2], pub m44: f64, pub inn: f64, pub halv: f64, pub m45: f64, pub hel: f64 }
pub fn elden(namn: f64) -> Elden { let nar = namn + R41 + 1.; let m42 = nar + 1.; let ut = m42 + R42 + 1.1; let m43 = ut + 0.7; let e1 = m43 + R43 + 2.; let m44 = e1 + 0.35; let inn = m44 + R44 + 0.6; let halv = inn + 3.; let e2 = halv + 1.5; let m45 = e2 + 0.35; Elden { nar, m42, ut, m43, eld: [e1, e2], m44, inn, halv, m45, hel: m45 + R45 + 0.9 } }
pub(crate) fn utifran(djur: Djur, tt: &Tider, t: f64) -> bool { let t = t + 1e-3; match djur { Hus => { let m = byn(tt.namn); t >= m.ut && t < m.inn } Drake => { let m = elden(tt.namn); t >= m.ut && t < m.inn } _ => false } }

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Polen(Stork), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// storken: reser sig ur det höga gräset och går fram
pub const STORKEN: Stopp = Stopp { djur: "stork", rigg: include_str!("../../../../avsnitt/141-bussen-till-polen/dockor/stork/stork-rigg.json"), hojd: 600., fot: STORK_FOT, nos_x: 60., x: 1130.,
    kliv: 380., kliv_d: 2.6, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// det målade huset: x är dess mitt när äppelträdet har glidit undan
pub const HUSET_S: Stopp = Stopp { djur: "malat-hus", x: 960., kliv_d: 2.7, kryp: 700., handling: Handling::Polen(Hus), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// visenten: kliver fram ur de små granarna
pub const VISENTEN: Stopp = Stopp { djur: "visent", rigg: include_str!("../../../../avsnitt/141-bussen-till-polen/dockor/visent/visent-rigg.json"), hojd: 690., fot: VISENT_FOT, nos_x: 60., x: 990.,
    kliv: 680., kliv_d: 3.4, handling: Handling::Polen(Visent), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// draken bakom muren. repliker: 40, 41, 42, 43, 46, 47 (44 och 45: `Elden`)
pub const DRAKEN: Stopp = Stopp { djur: "drake", x: 1180., kliv_d: 2.7, kryp: 540., handling: Handling::Polen(Drake), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    match djur {
        Stork => { let a = t.m_handl + R07 + 0.9; let rad = a + KLAPP2[0] + KLAPP2[1] + 0.2; let b = rad + R08 + 1.3; narbild(&mut t, a, rad, b, b + 0.4); }
        Hus => { let m = byn(t.namn); t.handl = m.ut; t.m_handl = m.m14; narbild(&mut t, m.nar, m.m15, m.inn, m.inn + 0.2); let d = m.inn + 0.9 - t.hejda; let n = t.nick; senare(&mut t, d); t.nick = n; }
        Visent => {
            let d = (t.kliv[1] + 0.3 - t.pop).max(0.); for v in [&mut t.pop, &mut t.namn, &mut t.handl, &mut t.m_handl] { *v += d; }
            let a = t.m_handl + R20 + 1.; let b = a + 0.6 + R21 + 1.2; narbild(&mut t, a, a + 0.6, a, b); }          // ingen närbild: 21 sägs i helbilden medan den äter
        Drake => {
            t.pop = t.kliv[1] + 0.3; t.namn = t.pop + 0.4; let m = elden(t.namn);
            t.handl = m.nar; t.m_handl = m.m42; t.k2 = m.ut; t.harm = m.ut; t.m_harm = m.m43; t.k3 = m.hel; t.nick = m.hel + 0.2; t.hejda = m.hel + 1.4; t.tut = t.hejda + R46 + 1.;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R47 + 4.8;
        }
    }
    t
}
/// lugn vila, samma i fönstret, i fikan och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Stork => Pose { v: vec![("huvud", 1.6 * s(3.6, 0.)), ("vinge", 1. * s(2.9, 0.2))], ..Default::default() },
        Visent => Pose { v: vec![("huvud", 1.3 * s(4.1, 0.)), ("svans", 7. * s(2.6, 0.3))], ..Default::default() },
        _ => Pose::default(),
    }
}

// ---- 1: storken ----
/// (s in, hur länge): klappret i halvbilden från handlingen, det korta i närbilden från k2
pub const KLAPP1: [f64; 2] = [0.1, 1.5]; pub const KLAPP2: [f64; 2] = [0.35, 0.9];
/// näbbens öppning i grader (0–13) när den klapprar. u: s sedan klappret började, d: hur länge
pub fn klapp(u: f64, d: f64) -> f64 { if !(0. ..d).contains(&u) { return 0.; } 6.5 * (1. - (TAU * 7. * u).cos()) * (mjuk(u / 0.1) - mjuk((u - d + 0.12) / 0.12)) }
/// lugna steg med benen mot varandra
fn gar(p: &mut Pose, fas: f64, grad: f64, par: [(&'static str, f64); 4]) { let q = (PI * fas).sin(); for (d, tecken) in par { if !d.is_empty() { p.v.push((d, tecken * grad * q)); } } }
/// så långt sjunker storken i gräset, huvudets vridning så att näbben pekar uppåt, och hur mycket högre huvudet är då (riggens px), så att bara näbben syns
const GOM: [f64; 3] = [290., 96., -190.];

/// det som glider förbi före och efter stoppet: x från djurets slutplats, botten, höjd. `buske` vid stadens slut döljer kullerstenens kant
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Stork => &[(BUSKE, -640., 800., 130.), (VALLMO, -190., 768., 105.), (VALLMO, 700., 768., 105.), (VALLMO, 1290., 780., 115.), (GRAS_LAGT, 1650., 812., 190.), (VALLMO, 2010., 770., 105.)],
        Hus => &[(BUSKE, 1180., 806., 150.), (VALLMO, 1530., 764., 100.), (VALLMO, 2060., 782., 120.)],
        Visent => &[(ORMBUNKE, -370., 812., 110.), (SMAGRAN_1, 1120., 806., 270.), (ORMBUNKE, 1420., 812., 110.)],
        Drake => &[],
    }
}

// ---- 2: huset ----
const HUS_FOT: f64 = 790.; const HUS_S: f64 = 568.;
/// äppelträdet nära bussen: mitten när bussen har rullat fram, fart, fot, höjd
const TRADET: [f64; 4] = [250., 2.05, 830., 700.];
// ---- 3: visenten ----
/// skakningen efter handlingen: början, slut
const SKAKAR: [f64; 2] = [0.1, 1.9];
/// de små granarna den kliver ur, från dess slutplats
const SMA: [(Bild, f64, f64, f64); 2] = [(SMAGRAN_1, 705., 824., 360.), (SMAGRAN_2, 425., 828., 600.)];
// ---- 4: draken ----
const DRAKE_Y: f64 = 815.; const DRAKE_H: f64 = 432.;
/// muren nära bussen: högra kanten när bussen har rullat fram, fart, fot, höjden på ett varv (två varv på varandra)
const MUREN: [f64; 4] = [424., 1.9, 880., 255.];
const LAGOR: [f64; 2] = [1.15, 0.85];

/// drakens mun, nos och panna i delar av höjden, från bildens övre vänstra hörn (mätta i Flow-bilden, som i lagan-2.py)
const MUN: [f64; 2] = [0.180, 0.3065]; const NOS: [f64; 2] = [0.055, 0.247]; const PANNA: [f64; 2] = [0.2455, 0.134];
fn drakens(x: f64, y: f64, h: f64, p: [f64; 2]) -> [f64; 2] { [x - h * DRAKE.1 / 2. + p[0] * h, y - h + p[1] * h] }
/// lågan ur munnen, 1,1 s: växer på 0,28 s och släpper på 0,38 s. Åt vänster och lite uppåt. u: s sedan den började, st: storleken
fn laga<'a>(id: &str, [mx, my]: [f64; 2], h: f64, u: f64, st: f64) -> Svgr<'a> {
    if !(0. ..1.2).contains(&u) { return Svgr::empty(); }
    let g = st * h / 793.; let (vaxt, slapp) = (mjuk(u / 0.28), mjuk((u - 0.72) / 0.38)); let lang = 290. * g * vaxt; let styrka = vaxt * (1. - slapp);
    let punkt = |w: f64| { let v = slapp * 0.55 + (1. - slapp * 0.55) * w; ([mx - lang * v, my - lang * (0.34 * v.powf(2.2) - 0.05 * v) + 7. * g * (5. * v - 13. * u).sin() * v], v) };
    let form = |k: f64| -> String { let n = 28; let mut upp = vec![]; let mut ner = vec![];
        for i in 0..=n { let w = i as f64 / n as f64; let (p, v) = punkt(w); let (a, b) = (punkt((w - 0.01).max(0.)).0, punkt((w + 0.01).min(1.)).0); let (dx, dy) = (b[0] - a[0], b[1] - a[1]); let q = dx.hypot(dy) + 1e-6;
            let z = if k == 1. { w } else { (w / (0.62 + 0.38 * k)).min(1.) }; let r = 62. * g * vaxt * (1. - slapp).powf(0.8) * k * ((PI * z.powf(1.25)).sin().max(0.).powf(1.15) + 0.16 * (1. - z)) * (1. + 0.07 * (11. * v - 17. * u).sin() * v) * (1. + 0.16 * (9. * v - 15. * u + k).sin() * v);
            upp.push(format!("{:.1} {:.1}", p[0] + dy / q * r, p[1] - dx / q * r)); ner.push(format!("{:.1} {:.1}", p[0] - dy / q * r, p[1] + dx / q * r)); }
        ner.reverse(); format!("M{} L{} Z", upp.join(" L"), ner.join(" L")) };
    let lager: Vec<Svgr<'a>> = [(1., "#F07830"), (0.68, "#FAAC3C"), (0.38, "#FFE28C"), (0.17, "#FFF7D4")].iter().map(|&(k, f)| fframes::svgr!(<path d={form(k)} fill={f} stroke={f} stroke-width={3. * g} stroke-linejoin="round" />).into()).collect();
    // fem gnistor som lossnar från spetsen och stiger
    let gnistor: Vec<Svgr<'a>> = (0..5).map(|i| { let q = |j: i32| ((i * 37 + j * 71) as f64 * 0.618).fract(); let a = u - 0.42 - 0.1 * i as f64; if !(0. ..0.75).contains(&a) { return Svgr::empty(); }
        fframes::svgr!(<circle cx={mx - (290. * (0.62 + 0.4 * q(1)) + (20. + 30. * q(3)) * a) * g} cy={my - (290. * (0.3 + 0.16 * q(2)) + (70. + 50. * q(4)) * a) * g} r={(3.2 + 2.4 * q(1)) * g} fill="#FFDE82" opacity={(PI * a / 0.75).sin()} />).into() }).collect();
    let m = punkt(0.45).0; let r = 250. * g;
    fframes::svgr!(<g><radialGradient id={format!("{id}-sken")}><stop offset="0" stop-color="#FFBE6E" stop-opacity="0.75" /><stop offset="0.5" stop-color="#FFBE6E" stop-opacity="0.3" /><stop offset="1" stop-color="#FFBE6E" stop-opacity="0" /></radialGradient><ellipse cx={m[0]} cy={m[1]} rx={1.15 * r} ry={0.8 * r} fill={format!("url(#{id}-sken)")} opacity={styrka} />{lager}{gnistor}</g>)
}
/// tre runda, vita rökpuffar som stiger från nosen, en efter en
fn rok<'a>([nx, ny]: [f64; 2], h: f64, u: f64, st: f64) -> Svgr<'a> {
    let g = st * h / 793.; let v: Vec<Svgr<'a>> = (0..3).map(|j| { let j = j as f64; let p = (u - 0.38 * j) / 1.35; if !(0. ..1.).contains(&p) { return Svgr::empty(); }
        let e = p.powf(0.85); let ut = mjuk((p - 0.62) / 0.38); let r = (9. + 25. * mjuk(p / 0.7)) * g * (1. - 0.2 * ut); let (cx, cy) = (nx - (92. * e + 8. * (3. * p + 2. * j).sin()) * g, ny - 225. * e * g);
        let puff = |ox: f64, oy: f64, f: &str| fframes::svgr!(<g fill={f.to_string()}><circle cx={cx + ox * r} cy={cy + oy * r} r={r} /><circle cx={cx + (ox - 0.72) * r} cy={cy + (oy + 0.28) * r} r={0.62 * r} /><circle cx={cx + (ox + 0.7) * r} cy={cy + (oy + 0.3) * r} r={0.6 * r} /></g>);
        fframes::svgr!(<g opacity={(p / 0.12).min(1.) * (1. - ut) * 0.95}>{puff(0.16, 0.24, "#BAC7D9")}{puff(0., 0., "#FDFBF7")}</g>).into() }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// draken på sin sten, samma i fönstret, utifrån och i slutet. eld: (s sedan lågan började, storleken), glans: s sedan glimten började, puff: s sedan ett rökmoln utan låga
#[allow(clippy::too_many_arguments)]
pub fn draken<'a>(id: &str, x: f64, y: f64, h: f64, eld: &[(f64, f64)], glans: f64, puff: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * DRAKE.1; let b = if h < 270. { DRAKE_LITEN } else { DRAKE }; let (m, n, pn) = (drakens(x, y, h, MUN), drakens(x, y, h, NOS), drakens(x, y, h, PANNA));
    let ljus = eld.iter().map(|&(u, st)| if (0. ..1.2).contains(&u) { st * mjuk(u / 0.28) * (1. - mjuk((u - 0.72) / 0.38)) * (1. + 0.06 * (23. * u).sin()) } else { 0. }).fold(0., f64::max); let gl = (glans / 0.95).clamp(0., 1.);
    // det varma ljuset från lågan och glansbandet ligger bara på draken: hans egen bild är masken
    let over = if ljus <= 0. && (gl <= 0. || gl >= 1.) { Svgr::empty() } else { let bx = x - 0.75 * w + 1.5 * w * mjuk(gl);
        fframes::svgr!(<g><mask id={format!("{id}-mask")} maskUnits="userSpaceOnUse" x={x - w} y={y - 1.2 * h} width={2. * w} height={1.4 * h}><g filter="url(#vitt)">{bild(b, x, y, h, false, ctx)}</g></mask><radialGradient id={format!("{id}-ljus")}><stop offset="0" stop-color="#FFC670" stop-opacity="0.8" /><stop offset="1" stop-color="#FFC670" stop-opacity="0" /></radialGradient>
            <linearGradient id={format!("{id}-glans")}><stop offset="0" stop-color="#FFFDEE" stop-opacity="0" /><stop offset="0.5" stop-color="#FFFDEE" stop-opacity="0.85" /><stop offset="1" stop-color="#FFFDEE" stop-opacity="0" /></linearGradient>
            <g mask={format!("url(#{id}-mask)")}><ellipse cx={m[0] - 0.06 * h} cy={m[1] - 0.02 * h} rx={0.5 * h} ry={0.46 * h} fill={format!("url(#{id}-ljus)")} opacity={ljus.min(1.)} /><rect x={bx - 0.09 * h} y={y - 1.2 * h} width={0.18 * h} height={1.4 * h} transform={format!("rotate(24 {bx:.1} {:.1})", y - 0.5 * h)} fill={format!("url(#{id}-glans)")} opacity={0.8 * (PI * gl).sin()} /></g></g>) };
    let lagor: Vec<Svgr<'a>> = eld.iter().enumerate().map(|(i, &(u, st))| fframes::svgr!(<g>{laga(&format!("{id}-l{i}"), m, h, u, st)}{rok(n, h, u - 0.95, st)}</g>).into()).collect();
    fframes::svgr!(<g>{skugga(x, y - 6., 0.5 * w, 1.)}{bild(b, x, y, h, false, ctx)}{over}{glimt(pn[0], pn[1], 0.1 * h, glans - 0.1)}{lagor}{rok(n, h, puff, 0.9)}</g>)
}

impl StoppFilm {
    /// var riggens fot är (lagret), skalan och posen
    fn pl_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let mut p = vila(djur, t); p.kring = self.stopp.fot; let u = t - tt.kliv[0];
        match djur {
            Stork => {
                // näbben sticker upp ur gräset och vickar till. Sedan reser den sig och går fram
                let upp = mjuk(u / 1.1); let v = mjuk((u - 0.75) / (self.stopp.kliv_d - 0.75)); p.glid.push(("huvud", [0., GOM[2] * (1. - upp)])); let a = fonster(u, 0.75, self.stopp.kliv_d - 0.1, 0.25); let strack = v * self.stopp.kliv;
                p.v.push(("huvud", GOM[1] * (1. - upp) + 5. * (TAU * 1.4 * (t - tt.vem)).sin() * fonster(t, tt.vem + 0.2, tt.vem + 1.7, 0.25)));
                gar(&mut p, strack / 105., 15. * a, [("ben", 1.), ("ben-bort", -1.), ("huvud", 0.12), ("", 0.)]);
                let (k1, k2) = (t - tt.handl - KLAPP1[0], t - tt.k2 - KLAPP2[0]); p.v.push(("nabb", klapp(k1, KLAPP1[1]) + klapp(k2, KLAPP2[1])));
                p.v.push(("huvud", 9. * fonster(k1, -0.35, KLAPP1[1], 0.35) + 5. * fonster(k2, -0.2, KLAPP2[1], 0.25) - 9. * bump(t, tt.nick, 0.9)));          // näbben lyfts när den klapprar, och en nick
                ([self.lag_x + self.stopp.kliv * (1. - v), MARKEN + GOM[0] * (1. - upp) - 4. * (PI * strack / 105.).sin().abs() * a], rs, p)
            }
            Visent => {
                let v = mjuk(u / self.stopp.kliv_d); let a = fonster(t, tt.kliv[0], tt.kliv[1] - 0.1, 0.35); let strack = v * self.stopp.kliv;
                gar(&mut p, strack / 105., 12. * a, [("ben-fram", 1.), ("ben-fram-bort", -1.), ("ben-bak", -1.), ("ben-bak-bort", 1.)]); p.v.push(("huvud", 1.5 * (TAU * strack / 210.).sin() * a));
                if u < 0. { p.hel = 1.1 * (TAU * 0.8 * (t - tt.vem)).sin() * fonster(t, tt.vem + 0.1, tt.vem + 2.4, 0.3); }          // ryggen rör sig lite bakom granarna
                let w = t - tt.handl; let sk = fonster(w, SKAKAR[0], SKAKAR[1], 0.3); p.hel += 1.8 * (TAU * 4. * w).sin() * sk; p.v.push(("huvud", 5. * (TAU * 4. * w - 0.9).sin() * sk)); p.v.push(("svans", 16. * (TAU * 4. * w - 1.6).sin() * sk));
                let ater = mjuk((t - tt.k2 + 0.4) / 0.9) - mjuk((t - tt.nick + 0.9) / 0.7); p.v.push(("huvud", -(13. + 2.5 * (TAU * 1.1 * t).sin()) * ater)); p.glid.push(("huvud", [-6. * ater, 62. * ater])); p.v.push(("huvud", -7. * bump(t, tt.nick, 1.)));          // äter gräs, och nickar
                self.pl_ben_kvar(&mut p); ([self.lag_x + self.stopp.kliv * (1. - v), MARKEN - 3. * (TAU * strack / 210.).sin().abs() * a], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// kroppen skakar kring fötterna, men benen står kvar lodrätt på samma ställe
    pub(crate) fn pl_ben_kvar(&self, p: &mut Pose) { for d in ["ben-fram", "ben-fram-bort", "ben-bak", "ben-bak-bort"] { let c = [self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])]; let g = pa(vrid(-p.hel, p.kring), c[0], c[1]); p.v.push((d, -p.hel)); p.glid.push((d, [g[0] - c[0], g[1] - c[1]])); } }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn pl_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.pl_lage(djur, t); if matches!(djur, Hus | Drake) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn pl_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3; let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        if djur == Drake { let m = elden(tt.namn); if t >= m.nar && t < m.ut { return (Prov::i_bild([x - 110., 520.]), 2.5); } if t >= m.halv && t < m.hel { return (Prov::i_bild([x - 150., 560.]), 1.75); } }
        if matches!(djur, Stork | Visent) && t >= tt.handl - 0.25 && t < tt.k2 { return if djur == Stork { (Prov::i_bild([x - 90., 420.]), 1.8) } else { (Prov::i_bild([x - 50., 600.]), 1.6) }; }
        if djur == Stork && t >= tt.k2 && t < tt.k3 { return (Prov::i_bild([x - 190., 345.]), 2.9); }
        if t < tt.k1 || t >= tt.kliv[1] + 0.2 { return hel; }
        let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let (del, z) = match djur { Stork => ([x + 335., 480.], 2.3), Hus => ([x + 560., 610.], 2.2), Visent => ([x + 490., 480.], 2.2), Drake => ([1540., 700.], 2.5) }; let del = Prov::i_bild(del);
        ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], f64::powf(z, 1. - u))
    }
    pub(crate) fn pl_mat(&self, p: &Pose, d: &str) -> Mat { let g = p.dx(d); mul(vrid(p.hel, p.kring), mul([1., 0., 0., 1., g[0], g[1]], vrid(p.g(d), [self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])]))) }
    /// dockan i riggens px, som lo_docka: ytterkanten längst bak, delarna utan vit kant, den mjuka skuggan där en del ligger på en annan, och ansiktet i kod. En kopplad del (näbbens underdel) följer sin förälder
    fn pl_docka<'a>(&self, l: &Lage, p: &Pose, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        let tr = |d: &str| match self.rigg["kopplad"][d].as_str() { Some(f) => format!("{} {}", vr(f), vr(d)), None => vr(d) };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, tr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("polen-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, "")); if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i fikan och slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn pl_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.pl_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &format!("fri-{}{id}", self.stopp.djur), ctx) }

    pub(crate) fn pl_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s); if !(-6500. ..6500.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.pl_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x); let fot = self.stopp.fot; let mut l = self.lage(t); l.gul[1] = 13. / rs; l.gl = 1.;
        let docka = |id: &str| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.4 * l.andas), -fot[0], -fot[1])}>{self.pl_docka(&l, &p, id, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, 0., ctx); let g = t - tt.pop; let gul_nu = (0. ..2.8).contains(&g);
        let scen = match djur {
            Stork => {
                let nere = q[1] > MARKEN + 6.; let stork = if !syns { Svgr::empty() } else if nere { fframes::svgr!(<g><clipPath id="pl-gras"><rect x={x - 900.} y="-300" width="1800" height={300. + MARKEN + 8.} /></clipPath><g clip-path="url(#pl-gras)">{docka("stork")}</g></g>) } else { fframes::svgr!(<g>{skugga(x + 8., MARKEN - 1., 74., 1.)}{docka("stork")}</g>) };
                let vick = 2.4 * bump(t, tt.kliv[0] + 0.1, 0.9) + 1.2 * bump(t, tt.vem + 0.3, 0.7); let [kx, kp, ky, kh] = KIOSKEN;
                fframes::svgr!(<g>{stork}{stall(t, GRAS_HOGT, x0 + 440., 836., 372., false, vick, ctx)}{i(GRAS_LAGT, -400., 848., 180.)}{kiosken("pl-kiosk", t, -0.4, 820. + (x0 + kx - 820.) * kp, ky, kh, true, ctx)}</g>)
            }
            Hus => {
                let w = HUS_S * HUSET.1; let form = || bild(HUSET, x0, HUS_FOT, HUS_S, true, ctx); let pop = 1. + 0.02 * bump(t, tt.pop, 0.45);
                let gul = if gul_nu { gulkrita::kontur("malathus", vec![form()], g, 14., [x0, HUS_FOT - HUS_S / 2.], [x0 - w / 2. - 50., HUS_FOT - HUS_S - 50., w + 100., HUS_S + 100.]) } else { Svgr::empty() };
                let granne = |dx: f64, vand: bool| stall(t, GRANNHUS, 820. + (x0 + dx - 820.) * 0.92, 722., 355., vand, 0., ctx); let [a, fart, y, h] = TRADET;
                let sol = if t >= tt.k3 { glimt(x0 + 0.1 * w, HUS_FOT - 0.33 * HUS_S, 60., t - tt.k3 - 0.25) } else { Svgr::empty() };
                fframes::svgr!(<g>{granne(-1010., false)}{granne(800., true)}{skugga(x0, HUS_FOT - 4., 0.47 * w, 1.)}{gul}<g transform={format!("translate({x0:.1} {HUS_FOT}) scale({pop:.4}) translate({:.1} {:.1})", -x0, -HUS_FOT)}>{form()}</g>{sol}{i(BUSKE, 500., 818., 120.)}{stall(t, APPELTRAD, a + (x0 - self.stopp.x) * fart, y, h, false, 0., ctx)}</g>)
            }
            Visent => {
                let w = t - tt.handl;          // lite damm yr runt den när den skakar
                let damm: Vec<Svgr<'a>> = (0..9).map(|j| { let q = |n: i32| ((j * 41 + n * 73) as f64 * 0.618).fract(); let u = (w - 0.2 - 0.17 * j as f64) / 1.1; if !(0. ..1.).contains(&u) { return Svgr::empty(); } let (a, b) = (-300. + 520. * q(1), 170. + 260. * q(2)); let ut = 1. + 0.28 * mjuk(u);
                    fframes::svgr!(<circle cx={x + a * ut} cy={MARKEN - b * ut - 24. * u} r={(9. + 9. * q(3)) * (0.6 + 0.6 * u)} fill="#E4D2B4" opacity={0.75 * (PI * u).sin()} />).into() }).collect();
                let sma: Vec<Svgr<'a>> = SMA.iter().enumerate().map(|(j, &(b, dx, y, h))| stall(t, b, x0 + dx, y, h, false, 1.6 * bump(t, tt.kliv[0] + 0.15 + 0.25 * j as f64, 1.) + 0.7 * bump(t, tt.vem + 0.5, 0.8), ctx)).collect();
                fframes::svgr!(<g>{if syns { fframes::svgr!(<g>{skugga(x - 20., MARKEN - 2., 265., 1.)}{docka("visent")}</g>) } else { Svgr::empty() }}{damm}{sma}{i(GRAS_LAGT, -300., 836., 92.)}</g>)
            }
            Drake => {
                let u = x0 - self.stopp.x; let dx = drake_x(u); let m = elden(tt.namn); let w = DRAKE_H * DRAKE.1;
                let gul = if gul_nu { gulkrita::kontur("drake", vec![bild(DRAKE, dx, DRAKE_Y, DRAKE_H, false, ctx).into()], g, 13., [dx, DRAKE_Y - DRAKE_H / 2.], [dx - w / 2. - 50., DRAKE_Y - DRAKE_H - 50., w + 100., DRAKE_H + 100.]) } else { Svgr::empty() };
                let drake = if !(-600. ..2300.).contains(&dx) { Svgr::empty() } else { fframes::svgr!(<g>{gul}{draken("drake", dx, DRAKE_Y, DRAKE_H, &[(t - m.eld[0], LAGOR[0]), (t - m.eld[1], LAGOR[1])], t - m.nar - 0.7, t - m.hel - 0.3, ctx)}</g>) };
                let nx = nara_x(u); let nara = fframes::svgr!(<g>{skugga(nx - 600., 800., 600., 0.6)}{husrad(RAD, nx, 802., HUS_H, 1, ctx)}</g>);
                let [a, fart, y, h] = MUREN; let mx = a + fart * u - h * MUR.1 / 2.; let mur = |n: f64| bild(MUR, mx + if n > 0. { 0. } else { 3. }, y - n * (h - 24.), h, n > 0., ctx);
                fframes::svgr!(<g>{drake}{nara}{skugga(mx, y - 3., 0.5 * h * MUR.1, 0.8)}{mur(1.)}{mur(0.)}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// blinkningarna i slutet
pub fn blinkar(t: f64) -> f64 { 1. - blink(t, &[2.2, 6.1, 10.4, 15.3, 19.6, 24.2, 28.8, 33.1, 37.]) }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("polen-rutor.json")).expect("polen-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn pl_skarven_inte_i_mitten() { let mut ok = true; for f in crate::polen_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn pl_tiderna_gar_framat() {
        for (d, s) in [(Stork, STORKEN), (Hus, HUSET_S), (Visent, VISENTEN), (Drake, DRAKEN)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
    }
    /// draken syns aldrig före stopp 4: den är utanför rutan, bakom de nära husen eller bakom muren (utom svansen)
    #[test]
    fn pl_draken_gomd() {
        let b = DRAKE_H * DRAKE.1; let mut u = 2400.;
        while u >= DRAKEN.kryp { let (v, h) = (drake_x(u) - b / 2., drake_x(u) + b / 2. - 0.36 * b); let mur = MUREN[0] + MUREN[1] * u; let hus = nara_x(u); let (m0, h0) = (mur - MUREN[3] * MUR.1, hus - HUS_H * RAD.1);
            let gomd = v > 1640. || (m0 <= v && mur >= h.min(1640.)) || (h0 <= v && hus >= h.min(1640.)) || (h0 <= v && hus >= m0 && mur >= h.min(1640.)); assert!(gomd, "u {u}: draken {v:.0}–{h:.0}, muren {m0:.0}–{mur:.0}, husen {h0:.0}–{hus:.0}"); u -= 5.; }
    }
}
