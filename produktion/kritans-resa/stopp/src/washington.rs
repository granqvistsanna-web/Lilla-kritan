//! 130 Bussen till Washington: de fyra stoppen (tvättbjörnen, Vita huset, gåsen, Washingtonmonumentet). Som paris.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/130-bussen-till-washington/dockor/bygg.py, lagren och måtten: ../klipp-washington.py. Alla mått i fönstrets px (1640 × 923, ca 830 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 470. Klippen utifrån vid stopp 2 och 4 ritas av washington_vag.rs, i samma stopp. Tornet och den långa dammen syns inte före stopp 4.
use crate::{bump, fonster, gulkrita, kopenhamn::{bild, flyter, krus, ringar}, mjuk, paris::{defs, dis, liv_sak, mul, narbild, pa, skugga, stall, steg, vind, vrid, Pose}, paris_matt::Bild, washington_matt::*, washington_rader::*, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Tvatt, Hus, Gas, Torn }
use Djur::*;

pub const WASHINGTON: Land = Land { bakgrund: "washington.jpg", nara: Some(("", 1.)), saker: &[(LYKTA.0, LYKTA.1, 0.001, 0.)], liv: Some((staden, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (rakna.py i avsnittet räknar)
pub const BG_FAS: f64 = 465.;
pub const MARKEN: f64 = 806.;

// ---- gatan med tegelhusen: samma i fönstret och vägen in, räknad ur hur långt bussen kört. Den tar slut före parken ----
/// husraden på andra sidan gatan: så fort glider den (1 = som djuren), botten och höjden. 0,85 så att raden fyller bilden när bussen står i staden (Sanna 28/12, vägen in); vid tvättbjörnen slutar den på samma ställe som förut
const HUS_P: f64 = 0.85;
const HUS_Y: f64 = 716.;
const HUS_H: f64 = 400.;
/// husradens högra ände, från tvättbjörnens plats (lagret), och där den möter fönstret
const GATSLUT: [f64; 2] = [-640., 160.];
fn lag1() -> f64 { static L: std::sync::OnceLock<f64> = std::sync::OnceLock::new(); *L.get_or_init(|| StoppFilm::new(TVATTEN, None).lag_x) }
/// kvarteren bortom parkerna, så att staden fortsätter hela vägen (Sanna 28/12: "sometimes too little city"): var bussen är (s) när raden börjar på x, antal husrader, foten och höjden.
/// Det första är gatans egen rad som fortsätter förbi trottoaren: samma höjd, fot och fart, så att ingen skarv syns (Sanna 28/12: "improve skarv of houses"). Det andra ligger bakom gåsens park, kiosken och fikapausen och är borta före den långa dammen. Sist: farten
const KVARTER: [(f64, f64, i32, f64, f64, f64); 2] = [(5113.75, GATSLUT[1] - 0.026 * HUS_H * HUSRAD.1, 2, HUS_Y, HUS_H, HUS_P), (13850., -944., 3, 694., 320., 0.7)];
/// så tätt sitter husraderna: bilden har luft utanför väggarna, här möts vägg och vägg
const HUSSTEG: f64 = 0.974;
/// taken på kvarteret bakom (krav 3, 28/12: husrad på två djup): så långt upp och åt vänster, i delar av husradens höjd och bredd. Samma fart som raden framför, så att inget rör sig för sig
const BAKOM: [f64; 2] = [0.15, 0.37];
/// en husrad med klippt häck framför, från x = a, i fönstrets px (eller bildens, i återblicken). skarv: raden fortsätter en rad till vänster, så taken bakom går över skarven
pub(crate) fn kvarter<'a>(skarv: bool, a: f64, n: i32, y: f64, h: f64, till: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * HUSRAD.1; let sw = HUSSTEG * w; let bred = w + sw * (n - 1) as f64; let hh = 42.0_f64.min(0.14 * h); let hw = hh * HACK.1 * 0.93; let syns = |x: f64, w: f64| x + w > -600. && x < till;
    let hus: Vec<Svgr<'a>> = (0..n).map(|i| a + sw * i as f64).filter(|x| syns(*x, w)).map(|x| ctx.get_image(HUSRAD.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - h} width={w + 1.} height={h} preserveAspectRatio="none" filter="url(#pdis)" />)).into()).collect();
    let bak: Vec<Svgr<'a>> = (if skarv { 0 } else { 1 }..n).map(|i| a + sw * i as f64 - BAKOM[1] * w).filter(|x| syns(*x, w)).map(|x| ctx.get_image(HUSRAD.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y - (1. + BAKOM[0]) * h} width={w + 1.} height={h} preserveAspectRatio="none" filter="url(#wbort)" />)).into()).collect();
    let antal = (bred / hw).round(); let steg = bred / antal;
    let hack: Vec<Svgr<'a>> = (0..antal as i32).map(|i| a + steg * (i as f64 + 0.5)).filter(|x| syns(*x - steg, 2. * steg)).map(|x| bild(HACK, x, y + 0.3 * hh, 1.05 * hh, (x - a) / steg % 2. > 1., ctx)).collect();
    if hus.is_empty() { return Svgr::empty(); }
    fframes::svgr!(<g>{bak}{hus}{hack}<rect x={a} y={y + 0.27 * hh} width={bred} height={0.35 * hh} fill="url(#pner)" opacity="0.6" /></g>)
}
pub(crate) fn staden<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let langre_bort: Vec<Svgr<'a>> = KVARTER.iter().enumerate().map(|(i, &(s0, x, n, y, h, p))| kvarter(i == 0, x + (s0 - s) * p, n, y, h, 2500., ctx)).collect();
    fframes::svgr!(<g>{langre_bort}{stad(t, bx, HUS_Y, ctx)}{tuvorna(s, ctx)}</g>)
}
/// små tuvor och maskrosor i gräset hela vägen: marken syns glida lika fort som träden som står på den (Sanna 28/12: "tree suddenly go away to the left")
fn tuvorna<'a>(s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let fran = lag1() - 440.; let i0 = ((s - 100. - fran) / 390.).floor().max(0.) as i32;
    let r: Vec<Svgr<'a>> = (i0..i0 + 6).map(|i| { let n = i as i64; let x = fran + 390. * i as f64 + 160. * h(3 * n + 2) - s; let (b, ho) = if i % 3 == 1 { (MASKROS, 34.) } else { (GRAS_HOG, 40. + 14. * h(n)) }; bild(b, x, 768. + 56. * h(5 * n + 1), ho, i % 2 == 0, ctx) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit. Husraden har foten på hus_y
pub fn stad<'a>(_t: f64, bx: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let w = HUS_H * HUSRAD.1; let [slut, e] = [lag1() + GATSLUT[0], GATSLUT[1]];
    let hog = e + (slut - e) * HUS_P - s * HUS_P; let nere = slut - s; if hog < -300. && nere < -300. { return fframes::svgr!(<g>{defs()}{dis("wbort", 0.3)}</g>); }
    let hus: Vec<Svgr<'a>> = (0..9).map(|i| hog - w - HUSSTEG * w * i as f64).filter(|x| (-w - 560. ..1660.).contains(x)).map(|x| ctx.get_image(HUSRAD.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={hus_y - HUS_H} width={w + 1.} height={HUS_H} preserveAspectRatio="none" filter="url(#pdis)" />)).into()).collect();
    let bak: Vec<Svgr<'a>> = (0..9).map(|i| hog - w - HUSSTEG * w * i as f64 - BAKOM[1] * w).filter(|x| (-w - 560. ..1660.).contains(x)).map(|x| ctx.get_image(HUSRAD.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={hus_y - (1. + BAKOM[0]) * HUS_H} width={w + 1.} height={HUS_H} preserveAspectRatio="none" filter="url(#wbort)" />)).into()).collect();
    // gatan slutar med en mjukt rundad kant mot gräset; överkanten glider med husen, underkanten med djuren
    let (a, b, y) = ((hog + 26.).min(2600.), (nere + 150.).min(3400.), hus_y + 26.);
    fframes::svgr!(<g>{defs()}{dis("wbort", 0.3)}<path d={format!("M-900 {y} L{:.1} {y} Q{:.1} {y} {:.1} {:.1} L{:.1} 1000 L-900 1000 Z", a, a + 40., a + 52. + 0.12 * (b - a), y + 26., b)} fill="#B9BBBD" />
        <path d={format!("M-900 {y} L{:.1} {y} Q{:.1} {y} {:.1} {:.1} L{:.1} 1000 L-900 1000 Z", a - 16., a + 24., a + 34. + 0.12 * (b - a), y + 26., b - 24.)} fill="#D3D3D0" />
        {bak}{hus}<rect x="-900" y={hus_y - 3.} width={(hog + 926.).max(0.)} height="27" rx="5" fill="#E2DED5" /><rect x="-900" y={hus_y + 19.} width={(hog + 926.).max(0.)} height="7" rx="3" fill="#B3B1AC" />
        <rect x="-900" y={hus_y - 2.} width={(hog + 910.).max(0.)} height="20" fill="url(#pner)" /><rect x="-900" y={hus_y + 26.} width={(hog + 920.).max(0.)} height="14" fill="url(#pner)" opacity="0.7" /></g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Washington(Tvatt), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// tvättbjörnen: x är fötternas mitt vid bäcken. Bakom stammen står den `kliv` px längre bort
pub const TVATTEN: Stopp = Stopp { djur: "tvatt", rigg: include_str!("../../../../avsnitt/130-bussen-till-washington/dockor/tvatt/tvatt-rigg.json"), hojd: TVATT_H, fot: TVATT_FOT, nos_x: 60., x: 800.,
    kliv: TVATT_KLIV, kliv_d: 2.6, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// Vita huset: x är mitten, bussen rullar `kryp` px i gisspausen
pub const HUSET: Stopp = Stopp { djur: "hus", x: 1100., kliv_d: 2.9, kryp: 640., handling: Handling::Washington(Hus), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// gåsen: x är fötterna på gräset till höger om dammen
pub const GASEN: Stopp = Stopp { djur: "gas", rigg: include_str!("../../../../avsnitt/130-bussen-till-washington/dockor/gas/gas-rigg.json"), hojd: GAS_H, fot: GAS_FOT, nos_x: 60., x: 1170.,
    kliv: 290., kliv_d: 2.4, handling: Handling::Washington(Gas), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// repliker: 40, 41, 43, 44, 46, 47 (42 i klippet utifrån, 45 när spegelbilden är tillbaka, se `Spegel`)
pub const TORNET: Stopp = Stopp { djur: "torn", x: 1100., kliv_d: 3.0, kryp: 560., handling: Handling::Washington(Torn), repliker: [("", R40), ("", R41), ("", R43), ("", R44), ("", R46), ("", R47)], ..GRUND };

/// Vita husets klipp: ut till gräsmattan, in på fönsterraderna, in i bussen igen, fontänen
#[derive(Clone, Copy)]
pub struct Klipp { pub ut1: f64, pub ut2: f64, pub m15: f64, pub inn: f64 }
pub fn klipp(namn: f64) -> Klipp { let ut1 = namn + R13 + 0.7; let ut2 = ut1 + 0.5 + R14 + 0.9; let m15 = ut2 + 1.2; Klipp { ut1, ut2, m15, inn: m15 + R15 + 0.9 } }
/// spegelbildens tider: ut, in igen, vindpusten, bilden är borta och vattnet börjar stillna (två sekunder utan ord), bilden är hel, lite längre bort
#[derive(Clone, Copy)]
pub struct Spegel { pub ut: f64, pub inn: f64, pub m43: f64, pub vind: f64, pub tyst: f64, pub hel: f64, pub bort: f64 }
pub fn spegel(namn: f64) -> Spegel { let ut = namn + R41 + 0.9; let inn = ut + 0.5 + R42 + 0.9; let m43 = inn + 0.6; let vind = m43 + R43 + 1.5; let tyst = vind + 1.0 + R44 + 0.15; let hel = tyst + 2.35; Spegel { ut, inn, m43, vind, tyst, hel, bort: hel + 0.25 + R45 + 1.4 } }
/// hur trasig spegelbilden är 0–1 och hur hård vinden är 0–1
pub fn trasig(b: &Spegel, t: f64) -> f64 { mjuk((t - b.vind - 0.9) / 1.3) * (1. - mjuk((t - b.tyst - 0.1) / 2.1)) }
pub fn blast(b: &Spegel, t: f64) -> f64 { mjuk((t - b.vind) / 0.7) * (1. - mjuk((t - b.tyst + 0.5) / 1.6)) }
/// 0 = Vita huset på avstånd, 1 = fönsterraderna, 2 = tornet vid dammen, None = inne i bussen
pub(crate) fn utifran(djur: Djur, tt: &Tider, t: f64) -> Option<usize> { let t = t + 1e-3; match djur { Hus => { let k = klipp(tt.namn); if t >= k.ut1 && t < k.ut2 { Some(0) } else if t >= k.ut2 && t < k.inn { Some(1) } else { None } } Torn => { let b = spegel(tt.namn); (t >= b.ut && t < b.inn).then_some(2) } _ => None } }
/// gåsungarna: tiden då unge i går fram ur gräset, och då den hoppar i
pub(crate) fn ungtid(tt: &Tider, i: usize) -> [f64; 2] { let f = i as f64; [tt.handl + 0.1 + 0.8 * f, tt.k2 + 1.5 + 0.9 * f] }
pub(crate) const HOPP: f64 = 0.46;

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    match djur {
        Tvatt => { let a = t.m_handl + R07 + 1.3; let rad = a + 1.5; let b = rad + R08 + 1.2; narbild(&mut t, a, rad, b, b + 0.4); let d = 0.4; t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; }   // tassarna i vattnet i närbild, nöten upp i halvbild
        Hus => {
            t.kliv = [t.vem + R12 + 0.2, t.vem + R12 + 0.2 + stopp.kliv_d]; t.pop = t.kliv[1] + 0.2; t.namn = t.pop + 0.4; let k = klipp(t.namn);
            t.handl = k.inn + 0.3; t.m_handl = k.inn; t.k2 = k.inn; t.harm = k.inn; t.m_harm = k.inn; t.k3 = k.inn; t.nick = k.inn + 0.2; t.hejda = k.inn + 1.5; t.tut = t.hejda + R16 + 1.3;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R17 + 4.8;
        }
        Gas => { t.m_handl = t.handl + 3.3; let a = t.m_handl + R20 + 1.2; let rad = a + 1.5 + 1.8 + HOPP + 0.3; let b = rad + R21 + 1.1; narbild(&mut t, a, rad, b, b + 0.1); let d = 0.5; t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; }   // 20 när den tredje ungen är framme, 21 efter det tredje plumset
        Torn => {
            t.kliv = [t.vem + R40 + 0.3, t.vem + R40 + 0.3 + stopp.kliv_d]; t.pop = t.kliv[1] + 0.3; t.namn = t.pop + 0.4; let b = spegel(t.namn);
            t.handl = b.vind; t.m_handl = b.vind + 1.; t.k2 = b.bort; t.harm = b.bort; t.m_harm = b.bort; t.k3 = b.bort; t.nick = b.bort + 0.2; t.hejda = b.bort + 0.8; t.tut = t.hejda + R46 + 1.4;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R47 + 4.8;
        }
    }
    t
}
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Tvatt => Pose { v: vec![("svans", 5. * s(3., 0.)), ("huvud", 1.4 * s(3.6, 0.1)), ("ora", 2.5 * s(3., 0.)), ("ora-bort", 2. * s(3., 0.1))], kring: TVATT_HOFT, ..Default::default() },
        Gas => Pose { v: vec![("huvud", 1.8 * s(3.4, 0.)), ("vinge", 0.8 * s(2.8, 0.2))], ..Default::default() },
        _ => Pose::default(),
    }
}
/// tvättbjörnen sitter på bakbenen (0–1) med framtassarna framför magen: hela kroppen reser sig kring höften, bakfötterna står plant kvar
pub fn sitter(p: &mut Pose, u: f64) {
    let [hel, bak, fram, huvud, svans] = TVATT_SITT; p.hel += hel * u; p.kring = TVATT_HOFT;
    for (d, v) in [("ben-bak", bak - hel), ("ben-bak-bort", bak - hel - 6.), ("ben-fram", fram - hel), ("ben-fram-bort", fram - hel - 8.), ("huvud", huvud - hel), ("svans", svans - hel)] { p.v.push((d, v * u)); }
    p.glid.push(("ben-bak-bort", [12. * u, 55. * u]));      // det bortre benet följer annars med upp från marken
}
/// tassarna i vattnet (0–1): kroppen lutar ner över bäcken och framtassarna känner sig fram, en i taget
fn kanner(p: &mut Pose, u: f64, t: f64) { p.hel += -13. * u; p.kring = TVATT_HOFT; let k = |f: f64| (TAU * t / 1.5 + f).sin(); for (d, v) in [("ben-bak", 13.), ("ben-bak-bort", 13.), ("ben-fram", 54. + 6. * k(0.)), ("ben-fram-bort", 50. + 6. * k(PI)), ("huvud", -9.), ("svans", 8.)] { p.v.push((d, v * u)); } }
/// fyra ben som går, fas 0–1 per cykel
pub fn gar(p: &mut Pose, fas: f64, a: f64) { for (d, f) in [("ben-fram", 0.), ("ben-bak-bort", 0.05), ("ben-fram-bort", 0.5), ("ben-bak", 0.55)] { p.v.push((d, 19. * a * steg(fas + 0.25 + f))); } }

// ---- vattnet ----
/// en ytform: superellips med mjukt ojämn kant. c: mitten, r: radierna, e: hur kantig (1 = ellips)
pub fn ytan(c: [f64; 2], r: [f64; 2], e: f64) -> String {
    (0..96).map(|i| { let v = TAU * i as f64 / 96.; let p = |u: f64| u.signum() * u.abs().powf(e); let g = 1. + 0.012 * (5. * v).sin() + 0.01 * (9. * v + 1.).sin(); format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, c[0] + r[0] * p(v.cos()) * g, c[1] + r[1] * p(v.sin()) * g) }).collect::<String>() + "Z"
}
/// vattnets färger, uppifrån och ner
pub(crate) fn vatten<'a>(id: &str) -> Svgr<'a> { fframes::svgr!(<linearGradient id={id.to_string()} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9DDEA" /><stop offset="0.5" stop-color="#8CC3DA" /><stop offset="1" stop-color="#69A9C8" /></linearGradient>) }
/// plums: ringar som växer, och åtta droppar i en krans. u: s sedan det nådde ytan
pub fn plums<'a>(u: f64, x: f64, y: f64, k: f64) -> Svgr<'a> {
    if !(0. ..1.3).contains(&u) { return Svgr::empty(); }
    let ring: Vec<Svgr<'a>> = (0..2).map(|i| { let v = (u - 0.16 * i as f64) / 1.1; if !(0. ..1.).contains(&v) { return Svgr::empty(); } fframes::svgr!(<ellipse cx={x} cy={y} rx={k * (24. + 62. * v)} ry={k * (6. + 15. * v)} fill="none" stroke="#F4FBFB" stroke-width={k * 4.} opacity={0.85 * (1. - v)} />) }).collect();
    let d: Vec<Svgr<'a>> = (0..8).map(|i| { let f = i as f64; let v = u / (0.5 + 0.12 * (f * 0.618).fract()); if v >= 1. { return Svgr::empty(); } let a = (f - 3.5) / 3.5; let h = 52. + 30. * (f * 0.38).fract() - 24. * a * a; let r = k * (5.5 - 2. * v); fframes::svgr!(<circle cx={x + k * 62. * a * v} cy={y - k * h * 4. * v * (1. - v)} r={r} fill="#EAF7FB" stroke="#8CC3DA" stroke-width={1.4 * k} />) }).collect();
    fframes::svgr!(<g>{ring}{d}</g>)
}
/// fontänens strålar: en i mitten och två par bågar, som landar högst 0,6 h från mitten: skålens vatten ska vara bredare än så (Sanna 28/12). h: mittstrålens höjd just nu, (x, y): bassängens vattenyta
pub fn fontan<'a>(t: f64, x: f64, y: f64, h: f64, k: f64) -> Svgr<'a> {
    if h < 3. { return Svgr::empty(); }
    let bage = |dx: f64, hh: f64| format!("M{x:.1} {y:.1} Q{:.1} {:.1} {:.1} {y:.1}", x + 0.45 * dx, y - 2. * hh, x + dx);
    let v = 1. + 0.05 * (TAU * t / 0.9).sin(); let mitt = format!("M{x:.1} {y:.1} L{x:.1} {:.1}", y - h * v);
    let d: String = [bage(-0.32 * h, 0.72 * h * v), bage(0.32 * h, 0.72 * h * v), bage(-0.58 * h, 0.46 * h * v), bage(0.58 * h, 0.46 * h * v), mitt].concat();
    let dropp: Vec<Svgr<'a>> = (0..14).map(|i| { let f = i as f64; let u = (t / 1.05 + f * 0.618).fract(); let dx = [0.32, -0.32, 0.58, -0.58][i % 4] * h * (0.86 + 0.16 * (f * 0.37).fract()); let hh = if i % 4 < 2 { 0.78 } else { 0.5 } * h; fframes::svgr!(<circle cx={x + dx * u} cy={y - 4. * hh * u * (1. - u)} r={k * (3.2 + 1.6 * (f * 0.71).fract())} fill="#F6FCFE" stroke="#8FC6DD" stroke-width={k} />) }).collect();
    fframes::svgr!(<g><path d={d.clone()} fill="none" stroke="#86C1DB" stroke-width={11. * k} stroke-linecap="round" /><path d={d} fill="none" stroke="#F2FAFD" stroke-width={6. * k} stroke-linecap="round" /><circle cx={x} cy={y - h * v} r={9. * k} fill="#F2FAFD" stroke="#86C1DB" stroke-width={2. * k} />{dropp}<ellipse cx={x} cy={y} rx={0.6 * h} ry={7. * k} fill="#F2FAFD" opacity="0.6" /></g>)
}
const REMSOR: usize = 24;
fn h(i: i64) -> f64 { let x = ((i as f64 * 12.9898).sin() * 43758.5453).abs(); x - x.floor() }
/// så stor del av tornets bild är spetsen
const SPETS: f64 = 0.0955;
/// tornets spegelbild: tornet upp och ner från dammens bortre kant (x, y), `ho` px lång. Skaftet är kortare än på riktigt men spetsen har sin egen form, så att den syns (27/12).
/// trasig: 0 = hel, 1 = små vita bitar som vinden sprider ut åt höger. vag: hur mycket vattnet vaggar den när den är hel (px). Går aldrig upp över y
pub fn spegelbild<'a>(id: &str, t: f64, b: Bild, x: f64, y: f64, ho: f64, br: f64, trasig: f64, vag: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let Some(im) = ctx.get_image(b.0) else { return Svgr::empty() }; let href = im.href(); let dh = ho / REMSOR as f64; let q = trasig;
    let tn = (0.62 * br).min(0.4 * ho); let skaft = ho - tn; let (hs, ht) = (skaft / (1. - SPETS), tn / SPETS);          // bildens höjd när skaftet och när spetsen har rätt längd
    let r: Vec<Svgr<'a>> = (0..REMSOR).map(|i| { let f = i as f64; let n = i as i64; let u = (f + 0.5) / REMSOR as f64; let djup = 0.3 + 0.7 * u;
        let s = 2. * h(7 * n + 3) - 1.; let vagga = vag * djup * (TAU * t / 2.7 - 0.4 * f).sin() * (1. + 5. * q * (1. - q));
        let isar = q * djup * br / 88. * (150. * s * s.abs().powf(0.3) + 44. + 16. * (TAU * t / 1.7 + 2.1 * f).sin()); let dy = q * dh * (0.9 * (h(5 * n + 1) - 0.5) + 0.35 * (TAU * t / 1.9 + 1.7 * f).sin());
        let hh = dh * (1. - 0.3 * q) + 0.7 * (1. - q); let bw = br * (1.02 + (0.36 + 0.85 * h(11 * n + 6) - 1.02) * q); let (rx, ry) = (0.5 * bw * q, 0.5 * hh * q); let (bx, by) = (x - bw / 2., y + (dh * f + 0.5 * (dh - hh).max(0.) + dy).max(0.));
        let hb = if dh * (f + 0.5) > skaft { ht } else { hs }; let y1 = if hb == ht { y + ho - ht } else { y }; let cid = format!("{id}{i}");
        // skaftets bild hänger från kanten, spetsens bild slutar i spetsen
        let smula = if n % 2 == 1 { let s2 = 2. * h(13 * n + 2) - 1.; fframes::svgr!(<ellipse cx={x + djup * q * br / 88. * (190. * s2 + 60. + 14. * (TAU * t / 2.1 + f).sin())} cy={y + dh * (f + h(n + 21))} rx={br * (0.05 + 0.11 * h(17 * n + 4)) * q} ry={0.3 * hh * q} fill="#FBF9F3" opacity={0.85 * q} />) } else { Svgr::empty() };
        fframes::svgr!(<g><g transform={format!("translate({:.2} 0)", vagga + isar)} opacity={1. - 0.1 * q}><clipPath id={cid.clone()}><rect x={bx} y={by} width={bw} height={hh} rx={rx} ry={ry} /></clipPath>
            <g clip-path={format!("url(#{cid})")}><image transform={format!("translate({x:.1} {y1:.1}) scale(1 -1)")} href={href.clone()} x={-br / 2.} y={-hb} width={br} height={hb} preserveAspectRatio="none" /></g>
            {if q > 0.02 { fframes::svgr!(<rect x={bx} y={by} width={bw} height={hh} rx={rx} ry={ry} fill="#FBF9F3" opacity={mjuk(1.4 * q - 0.4)} />) } else { Svgr::empty() }}</g>{if q > 0.02 { smula } else { Svgr::empty() }}</g>) }).collect();
    fframes::svgr!(<g>{r}</g>)
}

/// lönnlöv som vinden tar med sig förbi fönstret, från vänster till höger. u: s sedan vinden kom
fn lov<'a>(u: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if !(0. ..5.).contains(&u) { return Svgr::empty(); } let (hp, bp) = (70., 70. * LONNLOV_LITEN.1);
    let r: Vec<Svgr<'a>> = (0..5).map(|i| { let n = i as i64; let v = (u - 0.1 - 0.42 * i as f64) / (2.0 + 0.3 * h(n)); if !(0. ..1.).contains(&v) { return Svgr::empty(); }
        let (x, y) = (-60. + 1800. * v, 210. + 330. * h(3 * n + 1) + 60. * (TAU * (1.1 * v + h(n))).sin()); let vr = 24. * (TAU * (1.3 * v + h(n + 4))).sin() - 70.;
        ctx.get_image(LONNLOV_LITEN.0).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {y:.1}) rotate({vr:.1})")} href={im.href()} x={-bp / 2.} y={-hp / 2.} width={bp} height={hp} preserveAspectRatio="none" />)).into() }).collect();
    fframes::svgr!(<g>{r}</g>)
}

/// kiosken står där bussen stannar till fikapausen, från gåsens plats. Kafémannen vinkar en enda gång, när hela kiosken syns (Sanna 28/12), på gåsens klocka
const KIOSK_X: f64 = 1850.;
const VINK: f64 = 35.6;
/// det som glider förbi före och efter stoppet. Bara det som står i samma djup som djuren, och få träd (Sanna 28/12: "too many trees moving in diffrent levels"): x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Tvatt => &[(LYKTA, -2560., 800., 500.), (LONN, -2090., 796., 620.), (LYKTA, -1690., 800., 500.), (LONN_LITEN, -860., 794., 470.)],
        Hus => &[],
        Gas => &[(KIOSK, KIOSK_X, 806., 640.)],
        Torn => &[(LONN, -1850., 796., 620.)],
    }
}

pub(crate) fn vagsak<'a>(t: f64, v: &Vagsak, x0: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if v.0.0 == KIOSK.0 { kiosken("wa-kiosk", t, VINK, x0 + v.1, v.2, v.3, true, ctx) } else { liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx) } }
/// kioskens fönster (vänster, topp, höger, disken), och pannkakornas mitt, fot och höjd på disken, i delar av kioskens ruta
const LUCKA: [f64; 4] = [0.164, 0.325, 0.843, 0.651];
pub(crate) const PA_DISKEN: [f64; 3] = [0.71, 0.670, 0.22];
/// kiosken där kafémannen säljer pannkakor (Sanna 28/12). vink: när han vinkar, en gång. mat: pannkakorna på disken; i återblicken ritas de för sig (slut_washington.rs)
pub(crate) fn kiosken<'a>(id: &str, t: f64, vink: f64, x: f64, y: f64, h: f64, mat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * KIOSK.1; if !(-300. - w..1950. + w).contains(&x) { return Svgr::empty(); } let p = |a: f64, b: f64| (x + (a - 0.5) * w, y - (1. - b) * h); let [v, topp, ho, disk] = LUCKA;
    // han är ritad i kafékvinnans fönster, i kioskens px (kopenhamn.rs): disken på 1106 av 1341, kroppens mitt 126 px till höger om bildens
    let k = 0.00074 * h; let (mx, dy) = p(0.35, disk); let ((x0, y0), (x1, _)) = (p(v, topp), p(ho, topp)); let [bx, by, bh] = PA_DISKEN; let (px, py) = p(bx, by);
    let han = crate::kopenhamn::i_fonstret_av(Some(KAFEMAN), id, if (0. ..6.).contains(&(t - vink)) { t - vink } else { t.rem_euclid(9.) + 1800. }, mx + 126. * k, dy + 235. * k, 1341. * k, false, false, ctx);
    let fat = if mat { fframes::svgr!(<g><ellipse cx={px} cy={py - 2.} rx={0.42 * bh * h * PANNKAKA_LITEN.1} ry={0.012 * h} fill="#7A4A18" opacity="0.35" />{bild(PANNKAKA_LITEN, px, py, bh * h, false, ctx)}</g>) } else { Svgr::empty() };
    // stenläggningen den står på
    let platta = if mat { let (a, b) = (x - 0.6 * w, 1.2 * w); fframes::svgr!(<g><rect x={a} y={y - 34.} width={b} height="66" rx="30" fill="#B9BBBD" /><rect x={a} y={y - 38.} width={b} height="64" rx="30" fill="#D3D3D0" /></g>) } else { Svgr::empty() };
    fframes::svgr!(<g>{platta}{stall(t, KIOSK, x, y, h, false, 0., ctx)}<clipPath id={format!("{id}-lucka")}><rect x={x0} y={y0} width={x1 - x0} height={dy - y0} /></clipPath><g clip-path={format!("url(#{id}-lucka)")}>{han}</g>{fat}</g>)
}

/// träden bakom bäcken hos tvättbjörnen (x0: tvättbjörnens plats). De syns redan från staden, så vägen in utifrån ritar dem med samma funktion
pub(crate) fn lunden<'a>(t: f64, x0: f64, ctx: &FFramesContext<'a, '_>) -> Vec<Svgr<'a>> {
    [(SKOGTRAD, -500., 742., 600.), (SKOGTRAD, 130., 740., 570.), (LONN_LITEN, 760., 744., 490.), (SKOGTRAD, 1010., 746., 640.)].map(|(b, dx, y, h)| liv_sak(t, b, [x0 + dx, y, h], ctx)).into()
}

// ---- stoppens mått ----
/// trädet med hålet: x från tvättbjörnens plats, botten, höjd
const HAL: [f64; 3] = [TVATT_KLIV - 30., 786., HALTRAD_H];
/// bäckens strand där framtassarna står, och vattenytans linje vid tassarna
const STRAND: f64 = 804.;
/// Vita huset: hur fort det glider, botten, höjd
const VITA: [f64; 3] = [0.45, 690., VITA_H];
/// träden närmast bussen glider fortare än djuren: hur fort, och x från husets mitt när bussen stannat, botten, höjd
const NARA_P: f64 = 1.6;
/// två stora ekar skymmer huset tills bussen rullar fram, inget annat står så nära
const EKAR: [f64; 2] = [-2250., -1330.];
/// dammen vid gåsen: mitten från gåsens plats, och radierna
const DAMM: [f64; 4] = [-440., 790., 385., 50.];
const LINJE: f64 = 794.;
/// så djupt ligger den i gräset tills den reser sig och går, i lagrets px: ryggen får inte synas över stråna. Halsen sträcks lika mycket, så att huvudet är på sin vanliga höjd och halsens rot göms i gräset
const LIGGER: f64 = 78.;
/// gåsens och ungarnas platser i vattnet, ungarnas platser i gräset, strandkanten
const GAS_VX: f64 = -365.; const UNGE_VX: [f64; 3] = [-262., -181., -100.]; const UNGE_GX: [f64; 3] = [190., 285., 380.]; const KANT: f64 = -28.; const LANDAR: f64 = -126.;
/// den långa dammen: bortre kanten, spegelbildens längd, vänster och höger ände från tornet, hitre kanten. Bakgrundens gräs måste börja vid HORISONT <= 560 (../klipp-washington.py kollar det)
pub const LANGA: [f64; 5] = [600., 200., -1160., 3600., 846.];
/// tornet, träden och häcken står på gräset, så här långt ovanför vattnet: inget får se ut att flyta (Sanna 27/12 om 127)
const PA_LAND: f64 = 28.;
const TORN_P: f64 = 0.5;
pub(crate) const TORN_HOJD: f64 = 505.;
/// almraden vid tornet: grupp n:s mitt från tornet och höjd, i fönstrets px. Samma rad ritas utifrån (washington_vag.rs)
pub(crate) fn alm_x(n: i32) -> f64 { n as f64 * RAD_B * 0.96 + if n < 0 { RAD_GLIPA } else { -RAD_GLIPA } }
pub(crate) fn alm_h(n: i32) -> f64 { 316. + 16. * (n as f64 * 1.7).sin() }
/// kronorna närmast bussen skymmer tornet: hur fort de glider
const KRON_P: f64 = 2.2;

/// gåsungen med foten i (0, 0), gående eller simmande, i fönstrets storlek, med ögat i kod
pub(crate) fn ungbild<'a>(gar: bool, blund: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (b, o, h) = if gar { (UNGE_GAR, UNGE_OGA_GAR, UNGE_H) } else { (UNGE_SIM, UNGE_OGA_SIM, UNGE_SIM_H) }; let r = 0.045 * h; let (ox, oy) = ((o[0] - 0.5) * h * b.1, (o[1] - 1.) * h);
    fframes::svgr!(<g>{bild(b, 0., 0., h, false, ctx)}<ellipse cx={ox} cy={oy} rx={r} ry={if blund { 1.6 } else { 1.12 * r }} fill="#2B2523" />{if blund { Svgr::empty() } else { fframes::svgr!(<circle cx={ox - 0.3 * r} cy={oy - 0.35 * r} r={0.32 * r} fill="#FFFFFF" opacity="0.9" />) }}</g>)
}

impl StoppFilm {
    /// nötens rörelse: 0 i vattnet, 1 i tassarna framför magen
    fn upp(&self, t: f64) -> f64 { mjuk((t - self.t.k2 - 0.25) / 1.05) }
    /// tassarna i vattnet 0–1
    fn dopp(&self, t: f64) -> f64 { mjuk((t - self.t.handl + 0.1) / 0.6) * (1. - self.upp(t)) }
    /// gåsen i vattnet 0–1, och hur långt den kommit från gräset till sin plats
    fn simmar(&self, t: f64) -> (f64, f64) { let u = mjuk((t - self.t.k2 - 0.1) / 2.7); (mjuk((GAS_VX * u - KANT + 85.) / -90.), u) }
    /// allt glider bort åt vänster när vi sagt hej då
    fn bort(&self, t: f64) -> f64 { -170. * mjuk((t - self.t.hejda - 0.2) / 3.4) }
    /// var riggens fot är (lagret), skalan och posen
    fn wa_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let mut p = vila(djur, t); let u = (t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]); let gang = fonster(t, tt.kliv[0], tt.kliv[1], 0.35);
        match djur {
            Tvatt => {
                // bakom stammen vickar svansen. Sedan går den runt stammen, fram och ner till bäcken
                let vick = fonster(t, tt.vem - 0.2, tt.kliv[0] + 0.1, 0.4); p.v.push(("svans", 13. * vick * (TAU * (t - tt.vem) / 1.15).sin()));
                let x = self.djur_x(t); gar(&mut p, (x - self.lag_x) / -TVATT_STEG, gang); let guppa = -4. * (TAU * 2. * (x - self.lag_x) / TVATT_STEG).sin().abs() * gang;
                // framme vid bäcken står framtassarna på strandkanten, inte i vattnet
                let still = mjuk((t - tt.kliv[1] + 0.35) / 0.6) * (1. - self.dopp(t)) * (1. - self.upp(t)); p.v.push(("ben-fram", -12. * still)); p.v.push(("ben-fram-bort", -26. * still));
                kanner(&mut p, self.dopp(t), t); sitter(&mut p, self.upp(t)); let tittar = mjuk((t - tt.k3 + 0.1) / 0.5); p.v.push(("huvud", 5. * tittar - 8. * bump(t, tt.nick, 0.8) - 6. * bump(t, tt.hejda + 0.5, 0.7)));
                ([x, 706. + (MARKEN - 6. - 706.) * mjuk((u - 0.3) / 0.7) + guppa], rs, p)
            }
            Gas => {
                // gömd i det höga gräset från början. Efter klippet till detaljbilden sträcker den mjukt upp halsen och tittar sig om, sedan går samma gås fram (Sanna 28/12: "improve transition bird neck")
                let (ned, sim) = self.simmar(t); let upp = mjuk((t - tt.k1 - 0.1) / 1.1); let fram = mjuk((t - tt.kliv[0]) / 0.9); let tittar = fonster(t, tt.k1 + 1.1, tt.kliv[0] + 0.2, 0.5) * (TAU * 0.42 * (t - tt.k1 - 1.1)).sin(); let x = self.djur_x(t) + GAS_VX * sim + self.bort(t); let land = (gang + fonster(t, tt.k2 + 0.1, tt.k2 + 1.5, 0.3)) * (1. - ned);
                for (d, f) in [("ben", 0.), ("ben-bort", 0.5)] { p.v.push((d, 17. * land * steg((x - self.lag_x) / -GAS_STEG + 0.25 + f))); }
                p.hel = 2.2 * land * (TAU * (x - self.lag_x) / GAS_STEG).sin(); p.kring = GAS_FOT; p.v.push(("huvud", 14. * (1. - upp) + 4.5 * tittar - 9. * bump(t, tt.pop + 0.15, 0.7) - 7. * bump(t, tt.hejda + 0.35, 0.8) - 5. * bump(t, tt.hejda + 1.3, 0.8))); p.glid.push(("huvud", [0., 260. * (1. - upp) - LIGGER / rs * upp * (1. - fram)]));
                let sjunk = (GAS_FOT[1] - GAS_VATTEN) * rs - (MARKEN - 6. - LINJE); let gupp = 1.8 * (TAU * t / 2.9).sin() * ned;
                ([x, MARKEN - 6. + LIGGER * (1. - fram) + sjunk * ned + gupp], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn wa_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.wa_lage(djur, t); if matches!(djur, Hus | Torn) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn wa_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        // raka klipp: närbild på tassarna i vattnet, halvbild på nöten; halvbild på ungarna i gräset; spegelbilden och tornet lite närmare
        match djur {
            Tvatt if t >= tt.handl - 0.25 && t < tt.k2 => return (Prov::i_bild([x - 70., 690.]), 2.3),
            Tvatt if t >= tt.k2 && t < tt.k3 => return (Prov::i_bild([x - 10., 650.]), 1.75),
            Gas if t >= tt.handl - 0.25 && t < tt.k2 => return (Prov::i_bild([x + 150., 650.]), 1.6),
            // vinden syns i träden först; sedan närmare vattnet medan bilden blåser bort och kommer tillbaka (nallen utanför bilden)
            Torn => { let b = spegel(tt.namn); if t >= b.vind + 0.95 && t < b.hel - 0.1 { return (Prov::i_bild([x + 30., 600.]), 1.6); } if t >= b.inn && t < b.bort { return (Prov::i_bild([x - 40., 462.]), 1.12); } }
            _ => {}
        }
        if t < tt.k1 || t >= tt.k3 || (t >= tt.kliv[1] + 0.3) { return hel; }
        let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4));
        let del = Prov::i_bild(match djur { Tvatt => [x + self.stopp.kliv + SVANS_DX, 610.], Hus => [x + VITA[0] * self.stopp.kryp, 560.], Gas => [x + self.stopp.kliv - 40., 530.], Torn => [x + TORN_P * self.stopp.kryp, 690.] });
        ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], (if djur == Gas { 2.4_f64 } else { 2.1 }).powf(1. - u))
    }
    /// framtassens spets i riggens px, med delens och kroppens vridning
    fn tass(&self, p: &Pose, d: &str) -> [f64; 2] { let v = [self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])]; let q = [v[0] + TVATT_TASS[0], v[1] + TVATT_TASS[1]]; pa(mul(vrid(p.hel, p.kring), vrid(p.g(d), v)), q[0], q[1]) }
    /// dockan i riggens px, som to_docka: delarna var för sig, den mjuka skuggan där en del ligger på en annan, och ansiktet i kod. `mellan`: något som ligger bakom framtassen (nöten), i riggens px efter vridningen
    fn wa_docka<'a>(&self, l: &Lage, p: &Pose, mellan: Option<Svgr<'a>>, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten"); let ned = format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1]);
        let en_vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        // öronen sitter på huvudet och följer det
        let vr = |d: &str| if d.starts_with("ora") { format!("{} {}", en_vr("huvud"), en_vr(d)) } else { en_vr(d) };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, vr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("washington-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        // ytterkanten: varje dels vita siluett bakom hela djuret; delarna själva har ingen vit kant, så ingen vit linje syns inne i djuret (Sanna 27/12)
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        let mut sak = mellan;
        for (i, (d, tr)) in lager.iter().enumerate() {
            if *d == "ben-fram" { if let Some(m) = sak.take() { ut.push(fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", -p.hel, p.kring[0], p.kring[1])}>{m}</g>)); } }
            // gåsens hals tonas ut över bröstet: en skugga där blev ett mörkt band
            if i > 0 && !(rigg == "gas" && *d == "huvud") { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) {
                // ögat ligger på den mörka masken: en ljus ring runt om, under ögat, som följer huvudet
                let o = |i: &str| self.rv(&["oga", "0", i]);
                ut.push(fframes::svgr!(<g transform={tr.clone()}><circle cx={o("0")} cy={o("1")} r={1.55 * o("2")} fill={if rigg == "tvatt" { "#F3EADC" } else { "#6E6A6C" }} opacity={if rigg == "tvatt" { 1. } else { 0.9 }} /></g>)); ut.push(self.ansikte(l, tr.clone()));
            }
        }
        fframes::svgr!(<g transform={ned}>{ut}</g>)
    }
    /// djuret för sig, i slutet (`Stopp::djur` = "<djur>liten") och i fikapausen. Riggens px. not: håller den nöten
    pub fn wa_fri<'a>(&self, bl: f64, gul: [f64; 2], not: bool, p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let m = not.then(|| self.noten(p, true, ctx)); self.wa_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, m, &format!("fri-{}", self.stopp.djur), ctx) }
    /// nöten mellan de två framtassarna, i riggens px efter kroppens vridning
    fn noten<'a>(&self, p: &Pose, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (a, b) = (self.tass(p, "ben-fram"), self.tass(p, "ben-fram-bort")); let hn = NOT_RIGG; bild(if liten { NOT_LITEN } else { NOT }, (a[0] + b[0]) / 2. + NOT_DX[0], (a[1] + b[1]) / 2. + NOT_DX[1] + hn / 2., hn, false, ctx) }

    pub(crate) fn wa_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0, xs) = (&self.t, self.lag_x - s, self.stopp.x);
        if !(-6500. ..6500.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| vagsak(t, v, x0, ctx)).collect();
        let (q, rs, p) = self.wa_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x);
        let mut l = self.lage(t); l.gul[1] = 14. / rs; l.gl = 1.;
        let docka = |id: &str, l: &Lage, m: Option<Svgr<'a>>, dx: f64, y: f64| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({dx:.1} {y:.1}) scale({k:.4} {:.4}) translate({} {})", k * (1. + 0.4 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.wa_docka(l, &p, m, id, ctx)}</g>) };
        let platt = |b: Bild, dx: f64, y: f64, h: f64| bild(b, x0 + dx, y, h, false, ctx); let i = |b: Bild, dx: f64, y: f64, h: f64, ex: f64| stall(t, b, x0 + dx, y, h, false, ex, ctx);
        // ett lager som glider med farten `k` och möter stoppet på dx
        let lag = |dx: f64, k: f64| xs + dx + (x0 - xs) * k;
        let scen = match djur {
            Tvatt => {
                if !(-2600. ..3600.).contains(&x0) { return fframes::svgr!(<g>{vag}</g>); }
                // bäcken kommer mellan träden långt bak, svänger och blir bred fram till vänster om tvättbjörnen
                let back = |ut: f64| { let p = |dx: f64, y: f64| format!("{:.1} {y:.1}", x0 + dx); format!("M{} C{} {} {} S{} {} L{} C{} {} {} S{} {} Z", p(-80. - ut, 736. - 0.3 * ut), p(-70. - ut, 752.), p(-330. - 1.6 * ut, 750.), p(-470. - 2. * ut, 778.), p(-700. - 2. * ut, 860.), p(-720. - 2. * ut, 960.), p(60. + 2. * ut, 960.), p(30. + 2. * ut, 880.), p(BACK_X + 24. + 1.6 * ut, 840.), p(BACK_X + 1.4 * ut, STRAND), p(40. + ut, 750.), p(-8. + ut, 736. - 0.3 * ut)) };
                let dopp = self.dopp(t); let not = (t > tt.k2).then(|| self.noten(&p, false, ctx));
                let i_bild = |r: [f64; 2]| [x + (r[0] - self.stopp.fot[0]) * rs, q[1] + (r[1] - self.stopp.fot[1]) * rs]; let (ta, tb) = (i_bild(self.tass(&p, "ben-fram")), i_bild(self.tass(&p, "ben-fram-bort")));
                // vattnet ligger över det av tassarna som är under ytan
                let over = |a: [f64; 2], k: f64| { let y = a[1] - 20. * k; fframes::svgr!(<g opacity={k}><ellipse cx={a[0] - 4.} cy={y + 24.} rx="58" ry="24" fill="#8CC3DA" opacity="0.72" />{ringar(t, a[0] - 4., y + 2., 40., 1.)}</g>) };
                let tassar = if dopp > 0.03 && syns { fframes::svgr!(<g>{over(tb, dopp)}{over(ta, dopp)}</g>) } else { Svgr::empty() };
                let dropp: Vec<Svgr<'a>> = (0..5).map(|n| { let u = (t - tt.k2 - 0.55 - 0.17 * n as f64) / 0.5; if !(0. ..1.).contains(&u) { return Svgr::empty(); } fframes::svgr!(<circle cx={ta[0] + 9. * (n as f64 - 2.)} cy={ta[1] + 24. + 90. * u * u} r={4.4 - 1.5 * u} fill="#EAF7FB" stroke="#8CC3DA" stroke-width="1.5" />) }).collect();
                fframes::svgr!(<g>
                    <path d={back(20.)} fill="#8DB765" /><path d={back(8.)} fill="#C9BE9F" /><path d={back(0.)} fill="url(#wa-damm)" /><clipPath id="wa-back"><path d={back(0.)} /></clipPath><g clip-path="url(#wa-back)">{krus(t * 1.6, s + 26. * t, 746., 900., 1640., 0.75)}</g>
                    {i(STENAR, -270., 748., 38., 0.)}{i(STENAR, -650., 768., 56., 0.)}{ringar(t, x0 + BACK_X - 150., 789., 40., 0.9)}{platt(STEN, BACK_X - 150., 792., 46.)}
                    {if syns { fframes::svgr!(<g>{skugga(x, q[1], 0.3 * self.stopp.hojd, 0.9)}{docka("tvatt", &l, not, x, q[1])}</g>) } else { Svgr::empty() }}<g clip-path="url(#wa-back)">{tassar}</g>{dropp}
                    {skugga(x0 + HAL[0], HAL[1] - 34., 0.27 * HAL[2], 1.)}{platt(HALTRAD, HAL[0], HAL[1], HAL[2])}{ringar(t, x0 + BACK_X - 250., 842., 60., 0.9)}{platt(STEN, BACK_X - 250., 846., 70.)}{i(MASKROS, 170., 846., 54., 0.)}{i(GRAS_HOG, 640., 838., 120., 0.)}</g>)
            }
            Hus => {
                let hx = lag(0., VITA[0]); if hx < -900. || hx > 2700. { return Svgr::empty(); }
                let [_, y, ho] = VITA; let g = t - tt.pop; let k = 1. + 0.03 * bump(t, tt.pop, 0.45); let w = ho * VITAHUSET.1; let hus = || bild(VITAHUSET, hx, y, ho, false, ctx);
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("vitahuset", vec![hus()], g, 15., [hx, y - ho / 2.], [hx - w / 2. - 50., y - ho - 50., w + 100., ho + 100.]) } else { Svgr::empty() };
                // fontänen porlar lågt och sprutar upp en stråle när vi är inne i bussen igen
                let str = 34. + 128. * mjuk((t - tt.handl) / 0.55) * (1. - 0.35 * mjuk((t - tt.handl - 1.4) / 1.2)); let (fx, fy, fh) = (lag(0., 0.62), 786., 74.);
                let nara = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, lag(dx, NARA_P), y, h, false, 0., ctx); let bak = |b: Bild, dx: f64, h: f64| stall(t, b, lag(dx, VITA[0]), 684., h, false, 0., ctx);
                let hack: Vec<Svgr<'a>> = (-2..3).map(|n| bild(HACK, lag(n as f64 * 40. * HACK.1 * 0.95, VITA[0]), 716., 40., n % 2 != 0, ctx)).collect();
                fframes::svgr!(<g>{bak(PARKTRAD, 700., 350.)}
                    <g transform={format!("translate({hx:.1} {y}) scale({k:.4}) translate({:.1} {:.1})", -hx, -y)}>{gul}{hus()}</g>{skugga(hx, y, 0.46 * w, 0.6)}{hack}
                    {bild(RABATT, lag(-330., 0.62), 776., 40., false, ctx)}{bild(RABATT, lag(330., 0.62), 776., 40., true, ctx)}{skugga(fx, fy, 0.5 * fh * FONTAN.1, 0.7)}{bild(FONTAN, fx, fy, fh, false, ctx)}{fontan(t, fx, fy - FONTAN_YTA * fh, str, 0.9)}
                    {nara(PARKTRAD, EKAR[0], 840., 660.)}{nara(PARKTRAD, EKAR[1], 842., 640.)}</g>)
            }
            Gas => {
                if !(-2600. ..3600.).contains(&x0) { return fframes::svgr!(<g>{vag}</g>); }
                let [cx, cy, rx, ry] = DAMM; let yta = |ut: f64| ytan([x0 + cx, cy], [rx + 1.6 * ut, ry + 0.7 * ut], 0.9);
                let (ned, _) = self.simmar(t);
                // tätt gräs framför och bakom gåsen, så att bara halsen syns tills den går fram. Det rasslar när halsen kommer upp och när gåsen går ut
                let rassel = 2.2 * (TAU * 1.5 * t).sin() * (fonster(t, tt.k1 + 0.05, tt.k1 + 1.1, 0.25) + fonster(t, tt.kliv[0], tt.kliv[0] + 1.6, 0.3));
                let tuva = |b: Bild, dx: f64, y: f64, h: f64, sp: bool, k: f64| stall(t, b, x0 + self.stopp.kliv + dx, y, h, sp, k * rassel, ctx);
                let form = |dy: f64| docka("gas", &l, None, x, q[1] + dy); let ligger = t < tt.kliv[0] + 0.9;          // det som är under markens linje när den ligger ritas inte
                let gas = if !syns { Svgr::empty() } else if ligger { fframes::svgr!(<g><clipPath id="wa-tuvan"><rect x="-600" y="-200" width="3000" height="1010" /></clipPath><g clip-path="url(#wa-tuvan)">{form(0.)}</g></g>) } else if ned > 0.02 { flyter("wa-gas", t, x, LINJE, 0.26 * self.stopp.hojd, 120. * ned, form(0.)) } else { fframes::svgr!(<g>{skugga(x, q[1], 0.24 * self.stopp.hojd, 0.9)}{form(0.)}</g>) };
                let ungar: Vec<Svgr<'a>> = (0..3).map(|n| self.ungen(n, t, x0, ctx)).collect();
                fframes::svgr!(<g>{i(ALM, -520., 700., 520., 0.)}{i(PARKTRAD, 1050., 716., 420., 0.)}
                    <path d={yta(26.)} fill="#93BD68" /><path d={yta(10.)} fill="#C9BE9F" /><path d={yta(0.)} fill="url(#wa-damm)" /><clipPath id="wa-dammen"><path d={yta(0.)} /></clipPath><g clip-path="url(#wa-dammen)">{krus(t, s, 744., 842., 1640., 0.75)}</g>
                    {i(GRAS_HOG, cx - rx - 20., 800., 150., 0.)}{tuva(GRAS_BRED, 20., 796., 0.95 * GRAS_H, true, 0.5)}{gas}{tuva(GRAS_BRED, 60., 812., 1.1 * GRAS_H, true, -0.8)}{tuva(GRAS_BRED, -30., 818., 1.02 * GRAS_H, false, 0.7)}{tuva(GRAS_BRED, 30., 824., 1.06 * GRAS_H, false, 1.)}{i(GRAS_HOG, self.stopp.kliv + 330., 826., GRAS_H * 0.95, 0.)}{ungar}
                    {i(GRAS_REMSA, cx - 30., 850., 34., 0.)}{i(MASKROS, -190., 874., 56., 0.)}{i(MASKROS, 660., 852., 60., 0.)}</g>)
            }
            Torn => {
                let [oy, sh, va, ho, ny] = LANGA; let b = spegel(tt.namn); let (br, bl) = (trasig(&b, t), blast(&b, t)); let pust = 5.4 * bl + 2.6 * bl * (TAU * t / 1.3).sin();          // vinden blåser åt höger
                let (a, z) = (x0 + va, x0 + ho); if a > 2000. { return fframes::svgr!(<g>{vag}</g>); }
                let tx = lag(0., TORN_P); let w = TORN_HOJD * TORN.1; let g = t - tt.pop; let k = 1. + 0.03 * bump(t, tt.pop, 0.45); let torn = || bild(TORN, tx, oy - PA_LAND, TORN_HOJD, false, ctx);
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("monumentet", vec![torn()], g, 13., [tx, oy - PA_LAND - TORN_HOJD / 2.], [tx - w - 60., oy - PA_LAND - TORN_HOJD - 60., 2. * w + 120., TORN_HOJD + 110.]) } else { Svgr::empty() };
                // dammen: raka kanter av ljus sten, långt åt båda håll
                let form = |ut: f64| { let (l, r) = ((a - 1.6 * ut).max(-900.), (z + 1.6 * ut).min(2700.)); let rl = if l > -900. { 46. } else { 0. }; format!("M{:.1} {:.1} L{r:.1} {:.1} L{r:.1} {:.1} L{:.1} {:.1} Z", l + rl, oy - 0.5 * ut, oy - 0.5 * ut, ny + ut, l - 60., ny + ut) };
                // träden på andra sidan dammen, med plats för tornet, och deras mörka spegelbilder
                let rad: Vec<(f64, f64, Bild)> = (-1..5).filter(|n| *n != 0).map(|n| (lag(alm_x(n), TORN_P), alm_h(n), ALMRAD)).filter(|r| r.0 > a - 200.).collect();      // fler till vänster dök upp mitt i bilden
                let trad: Vec<Svgr<'a>> = rad.iter().map(|r| stall(t, r.2, r.0, oy - PA_LAND - 2., r.1, false, -pust, ctx)).collect();
                let tspegel: Vec<Svgr<'a>> = rad.iter().map(|r| { let w = r.1 * r.2.1; ctx.get_image(r.2.0).map(|im| fframes::svgr!(<image transform={format!("translate({:.1} {oy}) scale(1 -0.5) skewX({:.2})", r.0 + (2. + 5. * bl) * (TAU * t / 2.1 + r.0 * 0.004).sin(), -pust)} href={im.href()} x={-w / 2.} y={-r.1} width={w} height={r.1} preserveAspectRatio="none" opacity={0.42 - 0.2 * bl} />)).into() }).collect();
                // kronorna närmast bussen fyller rutans övre del tills bussen rullar fram
                let kron: Vec<Svgr<'a>> = KRONOR.iter().enumerate().map(|(n, &(dx, y, h))| { let x = lag(dx, KRON_P); let vj = 0.8 * vind(t, n as f64) + pust; let (fil, bh) = if n % 2 == 0 { KRONA } else { KRONA2 }; let (y, h) = (y + 8., 1.06 * h); ctx.get_image(fil).map(|im| { let w = 1.2 * h * bh; if x + w < -200. || x - w > 1900. { return Svgr::empty(); } fframes::svgr!(<image transform={format!("translate({x:.1} {y:.1}) skewX({:.2})", vj)} href={im.href()} x={-w / 2.} y="0" width={w} height={h} preserveAspectRatio="none" />) }).unwrap_or_else(Svgr::empty) }).collect();
                fframes::svgr!(<g>{trad}<g transform={format!("translate({tx:.1} {:.1}) scale({k:.4}) translate({:.1} {:.1})", oy - PA_LAND, -tx, PA_LAND - oy)}>{gul}{torn()}</g>{skugga(tx, oy - PA_LAND, 0.7 * w, 0.8)}{bild(HACK, tx - 0.5 * 34. * HACK.1 - 0.5 * w, oy - PA_LAND + 6., 34., false, ctx)}{bild(HACK, tx + 0.5 * 34. * HACK.1 + 0.5 * w, oy - PA_LAND + 6., 34., true, ctx)}
                    <path d={form(16.)} fill="#D9D4C6" /><path d={form(5.)} fill="#B5B0A3" /><path d={form(0.)} fill="url(#wa-damm)" /><clipPath id="wa-langa"><path d={form(0.)} /></clipPath>
                    <g clip-path="url(#wa-langa)">{tspegel}{spegelbild("sp", t, TORN, tx, oy, sh, w, br, 1.4 + 3.2 * bl * (1. - br), ctx)}{krus(t * (1. + 0.4 * bl), s, oy + 10., ny, 1640., 0.8)}{if bl > 0.02 { fframes::svgr!(<g opacity={bl}>{krus(1.7 * t + 9., s + 150. + 60. * (t - b.vind), oy + 22., ny - 6., 1640., 0.62)}</g>) } else { Svgr::empty() }}</g>
                    {bild(STAM, lag(KRONOR[KRONOR.len() - 1].0 + 60., KRON_P), 884., 400., false, ctx)}{kron}{lov(t - b.vind, ctx)}</g>)
            }
        };
        // det som står längre bort ritas först, så att ett nära träd aldrig hamnar bakom ett bortre (Sanna 28/12: "front tree positioned behind back trees")
        let bakom = if djur == Tvatt { lunden(t, x0, ctx) } else { vec![] };
        fframes::svgr!(<g>{vatten("wa-damm")}{bakom}{vag}{scen}</g>)
    }
    /// gåsunge n: går fram ur gräset, vaggar fram till kanten, hoppar i och simmar på rad efter gåsen
    fn ungen<'a>(&self, n: usize, t: f64, x0: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let [ut, hopp] = ungtid(&self.t, n); if t < ut { return Svgr::empty(); } let mark = MARKEN + 6.; let fram = mjuk((t - ut) / 1.5); let till = mjuk((t - hopp + 0.95) / 0.95);
        let a = UNGE_GX[n] + 130.; let gx = a + (UNGE_GX[n] - a) * fram; let kx = gx + (KANT - gx) * till; let w = UNGE_H * UNGE_GAR.1;
        let blund = [2.7 + 0.8 * n as f64, 6.4 + 1.1 * n as f64, 9.9 + 0.7 * n as f64].iter().any(|b| (0. ..0.13).contains(&((t - self.t.pop) - b)));
        let gar = || ungbild(true, blund, ctx); let simmar = || ungbild(false, blund, ctx);
        if t < hopp {
            let gang = fonster(t, ut, ut + 1.5, 0.2).max(fonster(t, hopp - 0.95, hopp - 0.02, 0.15)); let fas = kx / 26.; let g = [6. * (PI * fas).sin() * gang, -4.5 * (PI * fas).cos().abs() * gang];
            return fframes::svgr!(<g>{skugga(x0 + kx, mark, 0.4 * w, 0.8)}<g transform={format!("translate({:.1} {:.1}) rotate({:.2})", x0 + kx, mark + g[1], g[0])}>{gar()}</g></g>);
        }
        let u = (t - hopp) / HOPP; let linje = LINJE + 8.;
        if u < 1. {   // hoppet: en liten båge från kanten ut över vattnet
            let x = x0 + KANT + (LANDAR - KANT) * u; let y = mark + (linje + 6. - mark) * u - 62. * 4. * u * (1. - u);
            return fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({:.2})", 10. - 24. * u)}>{gar()}</g>);
        }
        let v = t - hopp - HOPP; let x = x0 + LANDAR + (UNGE_VX[n] - LANDAR) * mjuk((v - 0.15) / 1.7) + self.bort(t); let dyk = 16. * (-3.4 * v).exp() * (TAU * v / 0.9).cos(); let y = linje + UNGE_DJUP * UNGE_SIM_H + dyk + 1.6 * (TAU * t / 2.3 + n as f64).sin();
        fframes::svgr!(<g>{flyter(&format!("wa-unge{n}"), t, x, linje, 0.42 * w, 40., fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({:.2})", 1.8 * (TAU * t / 1.9 + 1.3 * n as f64).sin())}>{simmar()}</g>))}{plums(v, x0 + LANDAR, linje, 1.)}</g>)
    }
}
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("washington-rutor.json")).expect("washington-rutor.json"));
