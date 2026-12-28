//! 136 Bussen till Oslo: de fyra stoppen (domherren, skeppet, rådjuret, hoppbacken). Som kapstaden.rs och tokyo.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/136-bussen-till-oslo/dockor/bygg.py, lagren och måtten: ../klipp-oslo.py. Alla mått i fönstrets px (1640 × 923, ca 834 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 470. Hoppbacken glider in från höger först när bussen bromsar vid stopp 4, så den syns inte före stoppet (testet räknar).
//! Skeppet och backen har klipp utifrån, som ritas av oslo_vag.rs. Skymningen (`skymning`) ligger över landskapet, och lamporna ritas ovanpå den.
use crate::{blink, bump, fonster, gulkrita, is::puder, kopenhamn::{bild, flyter, krus}, mjuk, oslo_matt::*, oslo_rader::*, paris::{defs, liv_sak, narbild, skugga, stall, Pose}, paris_matt::Bild, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Domherre, Skepp, Radjur, Backe }
use Djur::*;

pub const OSLO: Land = Land { bakgrund: "oslo.jpg", nara: Some(("", 1.)), saker: &[(BUSKE.0, BUSKE.1, 0.001, 0.)], liv: Some((stranden, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;
pub const MARKEN: f64 = 806.;

// ---- fjorden och trähusen: samma i fönstret, vägen in och fikapausen, räknad ur hur långt bussen kört ----
/// trähusen vid fjorden: så fort glider de (1 = som djuren), botten (på snön, aldrig i vattnet)
const HUS_P: f64 = 0.55;
pub const HUS_Y: f64 = 742.;
/// lagrets x per stopp
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let f = crate::oslo_vag::stoppen(); let s = f[3].s(f[3].t.slut) * 0.15 + BG_FAS; if s > 3280. { eprintln!("fjorden: bakgrunden hinner runt ett varv {s:.0}"); } f.map(|f| f.lag_x) }) }
/// trähusen: x i fönstret när bussen står vid domherren, vilket hus, höjd. Alla har glidit förbi före stopp 2, så att fjorden är tom när skeppet kommer
const HUSEN: [(f64, usize, f64); 6] = [(-3350., 0, 215.), (-2700., 1, 230.), (-1930., 0, 220.), (-1300., 1, 235.), (-760., 0, 210.), (1500., 1, 200.)];
const HUS: [Bild; 2] = [HUS_ROTT, HUS_VITT];
fn stranden<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { strand(t, bx, HUS_Y, ctx) }
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit. Husen har foten på hus_y, i en låg driva
pub fn strand<'a>(t: f64, bx: f64, hus_y: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let vila = lagen()[0] - DOMHERREN.x;
    let hus: Vec<Svgr<'a>> = HUSEN.iter().map(|&(e, n, h)| { let x = e + (vila - s) * HUS_P; fframes::svgr!(<g>{skugga(x, hus_y - 2., 0.5 * h * HUS[n].1, 0.7)}{bild(HUS[n], x, hus_y, h, false, ctx)}{bild(DRIVA_LAG, x + 0.1 * h, hus_y + 12., 0.2 * h, n == 1, ctx)}</g>) }).collect();
    fframes::svgr!(<g>{defs()}{fjorden(t, bx, HORISONT, STRAND, 1640.)}{hus}</g>)
}
/// lugna krusningar på fjorden. o: vattnets överkant, n: snökanten
pub fn fjorden<'a>(t: f64, bx: f64, o: f64, n: f64, b: f64) -> Svgr<'a> { let k = (n - o) / 150.; krus(t, bx, o + 10. * k, n - 10. * k, b, 0.6 * k) }

// ---- skymningen och lamporna (stopp 4 och slutet) ----
/// skymningen över landskapet: blåviolett himmel, rosa vid horisonten, svagt lila snö. v: 0–1. b, h: rutan, o: horisonten
pub fn skymning<'a>(id: &str, v: f64, x: f64, b: f64, h: f64, o: f64) -> Svgr<'a> {
    if v <= 0. { return Svgr::empty(); } let u = (o / h).clamp(0.2, 0.9);
    fframes::svgr!(<g opacity={v}><linearGradient id={id.to_string()} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#41397E" stop-opacity="0.62" /><stop offset={0.6 * u} stop-color="#8A62A8" stop-opacity="0.5" /><stop offset={u} stop-color="#F09C94" stop-opacity="0.5" /><stop offset={(u + 0.12).min(0.96)} stop-color="#6E6AB2" stop-opacity="0.42" /><stop offset="1" stop-color="#5C5AA6" stop-opacity="0.46" /></linearGradient>
        <rect x={x} y="-20" width={b} height={h + 40.} fill={format!("url(#{id})")} /></g>)
}
pub const LAMPOR: usize = 12;
/// lamporna tänds en efter en, nerifrån och upp, på så lång tid
pub const TAND_D: f64 = 5.;
/// en punkt på backens överkant (delar av bilden, från vänster och uppifrån), u: 0 = längst ner, 1 = vid tornet
pub fn linje(u: f64) -> [f64; 2] {
    let l = &BACKE_LINJE; let d: Vec<f64> = l.windows(2).map(|w| (BACKE.1 * (w[1][0] - w[0][0])).hypot(w[1][1] - w[0][1])).collect(); let mut q = u.clamp(0., 1.) * d.iter().sum::<f64>();
    for (w, &s) in l.windows(2).zip(&d) { if q <= s { let k = q / s; return [w[0][0] + (w[1][0] - w[0][0]) * k, w[0][1] + (w[1][1] - w[0][1]) * k]; } q -= s; } l[l.len() - 1]
}
/// backen med mitten nertill på (x, y), w bred
pub fn backe<'a>(x: f64, y: f64, w: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let b = if liten { BACKE_LITEN } else { BACKE }; bild(b, x, y, w / b.1, false, ctx) }
/// lamporna längs backen, på samma plats som `backe`. u: s sedan den första tändes (negativt = släckta). Mjukt varmt sken, inga strålar och inget blink
pub fn lampor<'a>(id: &str, u: f64, x: f64, y: f64, w: f64) -> Svgr<'a> { lampor_bakom(id, u, x, y, w, &|_, _| 1.) }
/// som `lampor`, men `syns` (lampans läge → 0–1) gömmer dem som står bakom granarna
fn lampor_bakom<'a>(id: &str, u: f64, x: f64, y: f64, w: f64, syns: &dyn Fn(f64, f64) -> f64) -> Svgr<'a> {
    let h = w / BACKE.1; let r = 0.0085 * w;
    let l: Vec<Svgr<'a>> = (0..LAMPOR).map(|i| { let q = i as f64 / (LAMPOR - 1) as f64; let p = linje(0.05 + 0.87 * q); let (px, py) = (x + (p[0] - 0.5) * w, y - (1. - p[1]) * h); let v = mjuk((u - q * (TAND_D - 0.5)) / 0.5); let ly = py - 0.034 * w;
        fframes::svgr!(<g opacity={syns(px, ly)}><path d={format!("M{px:.1} {:.1} L{px:.1} {ly:.1}", py + 0.004 * w)} stroke="#54617C" stroke-width={0.0042 * w} stroke-linecap="round" /><circle cx={px} cy={ly} r={r} fill="#AEB9CB" />
            {if v > 0. { fframes::svgr!(<g opacity={v}><circle cx={px} cy={ly} r={r * (4.2 + 2.4 * v)} fill={format!("url(#{id}-sken)")} /><ellipse cx={px} cy={py + 0.003 * w} rx={4.4 * r} ry={1.3 * r} fill={format!("url(#{id}-sken)")} opacity="0.7" /><circle cx={px} cy={ly} r={1.06 * r} fill="#FFE3A0" /><circle cx={px} cy={ly} r={0.55 * r} fill="#FFF8E2" /></g>) } else { Svgr::empty() }}</g>) }).collect();
    fframes::svgr!(<g><radialGradient id={format!("{id}-sken")}><stop offset="0" stop-color="#FFD98A" stop-opacity="0.85" /><stop offset="0.35" stop-color="#FFC772" stop-opacity="0.38" /><stop offset="1" stop-color="#FFB45E" stop-opacity="0" /></radialGradient>{l}</g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Oslo(Domherre), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// domherren: x är fötterna på grenen, hoppar fram under granriset åt vänster
pub const DOMHERREN: Stopp = Stopp { djur: "domherre", rigg: include_str!("../../../../avsnitt/136-bussen-till-oslo/dockor/domherre/domherre-rigg.json"), hojd: DOMHERRE_HOJD, fot: DOMHERRE_FOT, nos_x: 60., x: 900.,
    kliv: 480., kliv_d: 2.1, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// skeppet: x är stoppets mitt när bussen rullat klart
pub const SKEPPET: Stopp = Stopp { djur: "skepp", x: 1000., kliv_d: 2.7, kryp: 620., handling: Handling::Oslo(Skepp), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// rådjuret: x är mitt mellan hovarna när det klivit fram
pub const RADJURET: Stopp = Stopp { djur: "radjur", rigg: include_str!("../../../../avsnitt/136-bussen-till-oslo/dockor/radjur/radjur-rigg.json"), hojd: RADJUR_HOJD, fot: RADJUR_FOT, nos_x: 60., x: 1000.,
    kliv: 680., kliv_d: 2.8, handling: Handling::Oslo(Radjur), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// repliker: 40, 41, 42, 43, 46, 47 (44 och 45 i klippet utifrån, se `Ljus`)
pub const BACKEN: Stopp = Stopp { djur: "backe", x: 1100., kliv_d: 3.4, kryp: 860., handling: Handling::Oslo(Backe), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };

/// det stora ögonblickets tider: ut till backen, 42, 43, det skymmer, lamporna tänds, 44, 45, in till bussen igen
#[derive(Clone, Copy)]
pub struct Ljus { pub ut: f64, pub m42: f64, pub m43: f64, pub skymmer: f64, pub tand: f64, pub m44: f64, pub m45: f64, pub inn: f64 }
pub fn ljus(namn: f64) -> Ljus { let ut = namn + R41 + 1.3; let m42 = ut + 0.8; let m43 = m42 + R42 + 0.8; let skymmer = m43 + R43 + 0.4; let tand = skymmer + 2.4; let m44 = tand + 1.; let m45 = (m44 + R44 + 1.).max(tand + TAND_D + 0.2); Ljus { ut, m42, m43, skymmer, tand, m44, m45, inn: m45 + R45 + 1.6 } }
/// hur mycket det har skymt, 0–1
pub fn skym(l: &Ljus, t: f64) -> f64 { mjuk((t - l.skymmer) / 3.2) }
/// klippen utifrån: skeppet på fjorden, och hela backen. false = inne i bussen
pub(crate) fn utifran(djur: Djur, tt: &Tider, t: f64) -> bool { let t = t + 1e-3; match djur { Skepp => t >= tt.k2 && t < tt.k3, Backe => { let l = ljus(tt.namn); t >= l.ut && t < l.inn } _ => false } }

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    let senare_tut = |t: &mut Tider, d: f64| { t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; };
    match djur {
        Domherre => { let a = t.m_handl + R07 + 0.9; let rad = a + 0.6; let b = rad + R08 + 1.5; narbild(&mut t, a, rad, b, b + 0.5); senare_tut(&mut t, 0.8); }          // rund som en boll i närbild, sedan lägger sig fjädrarna
        Skepp => { let a = t.m_handl + R14 + 0.9; let rad = a + 1.1; let b = rad + R15 + 1.3; narbild(&mut t, a, rad, b, b + 0.4); senare_tut(&mut t, 0.8); }                // seglet fylls, skeppet utifrån
        Radjur => { let a = (t.m_handl + R20 + 0.8).max(t.handl + KRAFS_SLUT + 0.1); let rad = a + 0.7; let b = rad + R21 + 1.8; narbild(&mut t, a, rad, b, b + 0.7); senare_tut(&mut t, 0.5); }
        Backe => {
            t.kliv = [t.vem + R40 + 0.3, t.vem + R40 + 0.3 + stopp.kliv_d]; t.pop = t.kliv[1] + 0.3; t.namn = t.pop + 0.4; let l = ljus(t.namn);
            t.handl = l.ut; t.m_handl = l.m42; t.k2 = l.m43; t.harm = l.m43; t.m_harm = l.m43; t.k3 = l.inn; t.nick = l.inn + 0.2; t.hejda = l.inn + 0.9; t.tut = t.hejda + R46 + 1.4;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R47 + 4.8;
        }
    }
    t
}
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Domherre => Pose { v: vec![("huvud", 2.5 * s(3.1, 0.)), ("stjart", 2.5 * s(2.6, 0.2))], ..Default::default() },
        Radjur => Pose { v: vec![("huvud", 1.6 * s(3.8, 0.)), ("ora", 5. * s(2.9, 0.3)), ("ora-bort", -4. * s(3.3, 0.6))], ..Default::default() },
        _ => Pose::default(),
    }
}
fn h(i: i64) -> f64 { let x = ((i as f64 * 12.9898).sin() * 43758.5453).abs(); x - x.floor() }
/// en snöklump: blå undersida, vit ovansida, som isens
fn klump<'a>(x: f64, y: f64, r: f64, v: f64, op: f64) -> Svgr<'a> { fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({v:.0})")} opacity={op}><ellipse rx={1.12 * r} ry={0.9 * r} fill="#C2D9E9" /><ellipse cx={-0.06 * r} cy={-0.14 * r} rx={0.95 * r} ry={0.74 * r} fill="#FBFDFF" /></g>) }
/// snö som släpper och faller mjukt, från en bit b bred på höjden y ner till golv, med lite pudersnö (ca 1,4 s)
pub fn drasar<'a>(u: f64, x: f64, y: f64, b: f64, golv: f64, k: f64, n: i64, fro: i64) -> Svgr<'a> {
    if !(0. ..2.2).contains(&u) { return Svgr::empty(); }
    let r: Vec<Svgr<'a>> = (0..n).filter_map(|i| { let q = fro * 53 + i; let w = u - 0.35 * h(q); if w <= 0. { return None; } let g = 1150. * k; let y0 = y + 8. * k * h(q + 5); let tid = (2. * (golv - y0).max(1.) / g).sqrt(); let v = w.min(tid); let dx = b * (h(q + 1) - 0.5);
        Some(klump(x + dx + 26. * k * (h(q + 2) - 0.5) * v, y0 + 0.5 * g * v * v, k * (5. + 9. * h(q + 3)) * mjuk(w / 0.1), 160. * (h(q + 4) - 0.5) * v, 1. - mjuk((w - tid - 0.1) / 0.45))) }).collect();
    fframes::svgr!(<g>{puder(x, y + 10. * k, 0.8 * b, u)}{r}</g>)
}

// ---- 1: domherren ----
/// grenens bredd, och var den ligger: grenens vänstra ände från stoppets mitt, snöns yta där domherren landar
const GREN_B: f64 = 1420.; const GREN_X: f64 = -590.; pub const GREN_Y: f64 = 640.;
/// den stora granen som grenen kommer ut ur: mitten från stoppets mitt, höjden
const GRAN_X: f64 = 840.; const GRAN_H: f64 = 960.;
/// ytan på grenen vid dx från stoppets mitt
fn gren_yta(u: f64) -> f64 { GREN_YTA[0] + (GREN_YTA[1] - GREN_YTA[0]) * (u - 0.3) / 0.35 }
fn gren_y(dx: f64) -> f64 { let u = |x: f64| (x - GREN_X) / GREN_B; GREN_Y + (gren_yta(u(dx)) - gren_yta(u(0.))) * GREN_B / GREN.1 }
/// när domherren landar efter sina hopp (s från kliv[0])
const LANDAR: [f64; 3] = [0.53, 1.17, 1.81];
/// domherren burrar upp sig: från 0 till 1 på 1,1 s, med en liten skakning, och fjädrarna lägger sig igen
fn burr(tt: &Tider, t: f64) -> f64 { fonster(t, tt.handl, tt.k3 + 0.3, 1.1) * 1. + 0.05 * (TAU * 5.5 * (t - tt.handl)).sin() * fonster(t, tt.handl + 0.1, tt.handl + 1.3, 0.25) }
/// huvudet när den burrar upp sig: ner i kroppen
pub fn burrar(p: &mut Pose, b: f64) { p.glid.push(("huvud", [BURR[0] * b, BURR[1] * b])); p.v.push(("huvud", BURR[2] * b)); p.v.push(("stjart", -5. * b)); }

// ---- 2: skeppet ----
/// skrovets längd i fönstret, vattenlinjen, och skeppets mitt från stoppets mitt: bakom granarna, och framme
const SKEPP_W: f64 = 800.; const SKEPP_Y: f64 = 640.; const SKEPP_A: f64 = -790.; const SKEPP_B: f64 = 40.;
/// skeppet med vattenlinjen på (x, y), skrovet w långt, vänt åt höger som bussen. v: hur mycket vind det är i seglet (0–1)
pub fn skeppet<'a>(id: &str, t: f64, x: f64, y: f64, w: f64, v: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (sk, se) = if liten { (SKROV_LITEN, SEGEL_LITEN) } else { (SKROV, SEGEL) }; let hh = w / sk.1; let ned = y + (1. - SKROV_VATTEN) * hh; let gung = 0.7 * (TAU * t / 4.3).sin(); let gupp = 0.0035 * w * (TAU * t / 3.7).sin();
    let mx = x - (MAST_X - 0.5) * w; let topp = y - 0.60 * w; let sw = 0.46 * w * (0.80 + 0.20 * v); let sh = 0.46 * w / se.1 * (0.93 + 0.07 * v); let slak = (1. - v) * 1.6 * (TAU * t / 2.3).sin() + v * 0.5 * (TAU * t / 3.1).sin();
    let segel = ctx.get_image(se.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({:.1} {:.1}) skewX({:.2})", mx + 0.012 * w * v, topp + 0.03 * w, slak - 3. * v)} x={-sw / 2.} y="0" width={sw} height={sh} preserveAspectRatio="none" />));
    let form = fframes::svgr!(<g transform={format!("translate(0 {gupp:.2}) rotate({gung:.3} {x:.1} {y:.1})")}><path d={format!("M{mx:.1} {:.1} L{mx:.1} {topp:.1}", y - 0.02 * w)} stroke="#8A5A34" stroke-width={0.016 * w} stroke-linecap="round" />{Svgr::from(segel)}{bild(sk, x, ned, hh, true, ctx)}</g>);
    flyter(id, t, x, y, 0.40 * w, 0.055 * w, form)
}
/// seglet: slappt, sedan fyllt av vinden 0,5 s in i handlingen, och fyllt hela vägen ut
fn vinden(tt: &Tider, t: f64) -> f64 { let u = (t - tt.handl - 0.1) / 1.3; mjuk(u) + 0.10 * bump(u, 0.75, 0.6) }

// ---- 3: rådjuret ----
/// dragen med framklöven (s efter handlingen), och när de är klara
const DRAG: [f64; 3] = [0.15, 0.9, 1.65]; const DRAG_D: f64 = 0.62; pub const KRAFS_SLUT: f64 = 2.5;
/// ett drag: klöven fram, och ett drag bakåt genom snön. Ger benets vinkel (+ = klöven framåt, åt vänster)
fn drag(u: f64) -> f64 { if !(0. ..DRAG_D).contains(&u) { return 0.; } 24. * mjuk(u / 0.2) - 44. * mjuk((u - 0.22) / 0.16) + 20. * mjuk((u - 0.42) / 0.2) }
pub fn krafsar(p: &mut Pose, u: f64) { let v: f64 = DRAG.iter().map(|&d| drag(u - d)).sum(); p.v.push(("ben-fram", v)); let a = fonster(u, 0., KRAFS_SLUT, 0.3); p.v.push(("huvud", -8. * a)); }
/// huvudet ner till bladen (0–1), och små tuggor
pub fn ater(p: &mut Pose, t: f64, u: f64) { p.v.push(("huvud", ATER[0] * u + 2.2 * (TAU * 1.7 * t).sin() * mjuk((u - 0.9) * 10.))); p.glid.push(("huvud", [ATER[1] * u, ATER[2] * u])); p.v.push(("ora", 6. * u)); p.v.push(("ora-bort", 6. * u)); }
/// lugna steg: benen två och två, korsvis. fas i steg
fn gar(p: &mut Pose, fas: f64, a: f64) { let q = (PI * fas).sin() * a; for (d, k) in [("ben-fram", 17.), ("ben-bak-bort", 17.), ("ben-fram-bort", -17.), ("ben-bak", -17.)] { p.v.push((d, k * q)); } p.v.push(("huvud", 2.5 * (TAU * fas).sin() * a)); }
/// gropen i snön: bladen under, och en liten snövall bakom. v: hur mycket som är framkrafsat
pub fn grop<'a>(t: f64, x: f64, y: f64, v: f64, k: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if v <= 0. { return Svgr::empty(); } let bh = 62. * k * (0.35 + 0.65 * mjuk(v)); let id = format!("grop{:.0}", 10. * k);
    fframes::svgr!(<g><clipPath id={id.clone()}><rect x={x - 200. * k} y={y - 120. * k} width={400. * k} height={120. * k + 6. * k} /></clipPath><g opacity={(1.6 * v).min(1.)}><ellipse cx={x} cy={y} rx={k * (62. + 52. * v)} ry={k * (9. + 8. * v)} fill="#BBD2E4" /><ellipse cx={x + 3. * k} cy={y + 2. * k} rx={k * (46. + 42. * v)} ry={k * (5. + 6. * v)} fill="#A4C0D6" /></g>
        <g clip-path={format!("url(#{id})")}>{bild(BLAD, x, y + 4. * k + 0.7 * bh * (1. - mjuk(1.4 * v)), bh * (1. + 0.012 * (TAU * t / 3.).sin()), false, ctx)}</g>
        <path d={format!("M{:.1} {:.1} q{:.1} {:.1} {:.1} 0 Z", x + 78. * k, y + 9. * k, 40. * k, -34. * v * k, 92. * k)} fill="#F4F9FD" /><path d={format!("M{:.1} {:.1} q{:.1} {:.1} {:.1} 0 Z", x - 150. * k, y + 11. * k, 26. * k, -15. * v * k, 60. * k)} fill="#EDF5FB" /></g>)
}
/// snön som stänker bakåt (åt höger) från klöven, och landar
fn stank<'a>(u: f64, x: f64, y: f64, fro: i64) -> Svgr<'a> {
    if !(0. ..0.8).contains(&u) { return Svgr::empty(); }
    let r: Vec<Svgr<'a>> = (0..14).filter_map(|i| { let q = fro * 31 + i; let (vx, vy) = (90. + 240. * h(q), -(170. + 230. * h(q + 7))); let y1 = vy * u + 0.5 * 1500. * u * u; if y1 > 12. * h(q + 3) + 2. { return None; } Some(klump(x + vx * u, y + y1, 4. + 6. * h(q + 11), 200. * u, 1.)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}

// ---- 4: hoppbacken ----
/// backens bredd i fönstret, foten, och var mitten är när bussen har rullat klart (från stoppets mitt)
const BACKE_W: f64 = 1010.; const BACKE_Y: f64 = 772.; const BACKE_X: f64 = -10.;
/// i gisspausen glider backen långsammare än granarna (långt bort). Före stoppet kommer den in lika fort som marken, så att den inte syns i fikapausen
const BACKE_P: f64 = 0.27;
fn backe_x(x0: f64) -> f64 { let d = x0 - BACKEN.x; BACKEN.x + BACKE_X + BACKE_P * d.min(BACKEN.kryp) + (d - BACKEN.kryp).max(0.) }
/// granraden framför: högra kanten när bussen står still under backen, och höjden
const RAD_R: f64 = -470.; const RAD_H: f64 = 330.;
/// där granarna börjar igen efter stoppet
const RAD_IGEN: f64 = 1050.;

/// det som glider förbi före och efter stoppet: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        // det gula huset med våfflorna i fönstret, och granarna, syns första gången vid vägen in
        Domherre => &[(GRAN2, -2640., 792., 360.), (HUS_GULT, -1980., 794., 430.), (STAKET, -1480., 800., 105.), (GRAN2, -1180., 796., 380.), (BUSKE, -860., 808., 90.), (GRAN3, 1500., 800., 210.), (BUSKE, 1840., 806., 84.)],
        Skepp => &[(STAKET, 820., 800., 96.), (BUSKE, 1240., 806., 84.)],
        // det röda huset och fågelbordet efter rådjuret
        Radjur => &[(GRAN3, -1050., 800., 220.), (STAKET, -760., 802., 96.), (FAGELBORD, 1300., 806., 250.), (HUS_ROTT, 1760., 792., 420.), (GRAN2, 2240., 794., 380.)],
        Backe => &[],
    }
}

impl StoppFilm {
    /// domherrens tre små hopp: x i lagret, och hur högt den är över grenen
    fn os_hopp(&self, t: f64) -> [f64; 2] { let u = |n: usize| ((t - self.t.kliv[0] - LANDAR[n]) / 0.38 + 1.).clamp(0., 1.); let v: f64 = (0..3).map(|n| mjuk(u(n))).sum(); let upp: f64 = (0..3).map(|n| 4. * u(n) * (1. - u(n))).sum(); [self.lag_x + self.stopp.kliv * (1. - v / 3.), 44. * upp] }
    /// var riggens fot är (lagret), skalan och posen
    fn os_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let mut p = vila(djur, t); p.kring = self.stopp.fot;
        match djur {
            Domherre => {
                let [x, upp] = self.os_hopp(t); burrar(&mut p, burr(tt, t)); let n = bump(t, tt.nick, 0.9); p.hel = -7. * n; p.v.push(("huvud", -9. * n)); for d in ["ben", "ben-bort"] { p.v.push((d, 7. * n)); }
                ([x, gren_y(x - self.lag_x) - upp], rs, p)
            }
            Radjur => {
                let u = ((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])).clamp(0., 1.); let v = mjuk(u); let gom = 1. - mjuk((t - tt.kliv[0]) / 0.8); let strack = v * self.stopp.kliv; let a = fonster(t, tt.kliv[0] + 0.1, tt.kliv[1] - 0.05, 0.25);
                gar(&mut p, strack / 92., a); let ned = fonster(t, tt.handl + KRAFS_SLUT - 0.35, tt.k3 - 0.5, 0.6); ater(&mut p, t, ned); krafsar(&mut p, t - tt.handl);
                let vick = fonster(t, tt.vem + 0.6, tt.vem + 1.9, 0.2) + fonster(t, tt.pop + 0.2, tt.pop + 1., 0.2); p.v.push(("ora", 12. * (TAU * 1.8 * (t - tt.vem)).sin() * vick)); p.v.push(("ora-bort", -10. * (TAU * 1.8 * (t - tt.vem) + 0.8).sin() * vick)); p.v.push(("huvud", GOM_HUVUD * gom - 9. * bump(t, tt.nick, 0.9)));
                ([self.lag_x + self.stopp.kliv * (1. - v), MARKEN + GOM_NED * gom - 4. * (PI * strack / 92.).sin().abs() * a], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// skeppets mitt i fönstret: följer granarna tills bussen rullar i gisspausen, sedan bredvid bussen och sakta framåt
    fn os_skepp_x(&self, t: f64, x0: f64) -> f64 { let tt = &self.t; let v = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let fram = 7. * (t - tt.kliv[1]).clamp(0., 60.); x0 + SKEPP_A + (SKEPP_B - SKEPP_A + fram) * v }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn os_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.os_lage(djur, t); if matches!(djur, Skepp | Backe) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn os_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        // raka klipp: halvbilden på det Malin berättar om, från strax före handlingen till k2
        if djur != Backe && t >= tt.handl - 0.25 && t < tt.k2 { return match djur { Domherre => (Prov::i_bild([x + 20., GREN_Y - 100.]), 2.4), Skepp => (Prov::i_bild([x + SKEPP_B + 20., SKEPP_Y - 0.32 * SKEPP_W]), 1.7), _ => (Prov::i_bild([x - 20., 570.]), 1.6) }; }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(match djur { Domherre => [x + self.stopp.kliv, GREN_Y - 60.], Skepp => [x + self.stopp.kryp + SKEPP_A + 0.44 * SKEPP_W, SKEPP_Y - 0.3 * SKEPP_W], Radjur => [x + self.stopp.kliv - 60., 530.], Backe => { let q = linje(0.55); [backe_x(x + self.stopp.kryp) + (q[0] - 0.5) * BACKE_W, BACKE_Y - (1. - q[1]) * BACKE_W / BACKE.1] } });
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], if djur == Domherre { 2.9_f64 } else { 2.2 }.powf(1. - u));
        }
        match djur { Domherre => (Prov::i_bild([x, GREN_Y - 105.]), 3.4), Radjur => (Prov::i_bild([x + GROP_X + 40., 700.]), 3.2), _ => hel }
    }
    /// dockan i riggens px, som ka_docka (132): ytterkanten längst bak, delarna utan vit kant, den mjuka skuggan där en del ligger på en annan, och ansiktet i kod. burr: domherrens kropp sväller (0–1)
    fn os_docka<'a>(&self, l: &Lage, p: &Pose, burr: f64, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten"); let v = |d: &str| [self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])];
        let vr = |d: &str| { let (g, c) = (p.dx(d), v(d)); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), c[0], c[1]) };
        // öronen följer huvudet. Kroppen och vingen sväller kring kroppens nederkant
        let tr = |d: &str| if d.starts_with("ora") { format!("{} {}", vr("huvud"), vr(d)) } else if burr != 0. && matches!(d, "kropp" | "vinge" | "stjart") { let c = BURR_MITT; format!("translate({} {}) scale({:.4} {:.4}) translate({} {}) {}", c[0], c[1], 1. + BURR[3] * burr, 1. + BURR[4] * burr, -c[0], -c[1], vr(d)) } else { vr(d) };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, tr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("oslo-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) {
                // domherrens öga ligger mot den svarta hättan: en ljus ring runt ögat som följer med när det sluts, och en ljus båge när den blundar
                let o = [self.rv(&["oga", "0", "0"]), self.rv(&["oga", "0", "1"]), self.rv(&["oga", "0", "2"])]; let (fagel, blundar) = (rigg == "domherre", l.bl < 0.3 || l.lock > 0.75);
                if fagel && !blundar { ut.push(fframes::svgr!(<ellipse transform={tr.clone()} cx={o[0]} cy={o[1]} rx={1.28 * o[2]} ry={(1.12 * l.bl + 0.26) * o[2]} fill="#8D95A6" />)); }
                ut.push(self.ansikte(l, tr.clone()));
                if fagel && blundar { ut.push(fframes::svgr!(<path transform={tr.clone()} d={format!("M{:.1} {:.1} q{:.1} {:.1} {:.1} 0", o[0] - 1.2 * o[2], o[1], 1.2 * o[2], 0.8 * o[2], 2.4 * o[2])} stroke="#8D95A6" stroke-width={0.3 * o[2]} stroke-linecap="round" fill="none" />)); }
            }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i fikan och slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn os_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, burr: f64, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.os_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, burr, &format!("fri-{}{id}", self.stopp.djur), ctx) }

    pub(crate) fn os_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-6500. ..6500.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.os_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x);
        let mut l = self.lage(t); l.gul[1] = 13. / rs; l.gl = 1.;
        let docka = |id: &str, l: &Lage, burr: f64| fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({:.4} {:.4}) translate({} {})", q[1], rs * l.skala, rs * l.skala * (1. + 0.4 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.os_docka(l, &p, burr, id, ctx)}</g>);
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, 0., ctx); let iv = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, true, 0., ctx);
        let scen = match djur {
            Domherre => {
                // grenen vajar lite, och sviktar när domherren landar
                let k0 = tt.kliv[0]; let svikt: f64 = LANDAR.iter().map(|d| { let u = t - k0 - d; if u > 0. { 0.35 * (-4. * u).exp() * (TAU * 2.2 * u).sin() } else { 0. } }).sum(); let v = 0.10 * (TAU * t / 4.6).sin() - svikt; let (rx, ry) = (x0 + GRAN_X, GREN_Y);
                let form = ctx.get_image(GREN.0).map(|im| fframes::svgr!(<image href={im.href()} x={x0 + GREN_X} y={GREN_Y - gren_yta(-GREN_X / GREN_B) * GREN_B / GREN.1} width={GREN_B} height={GREN_B / GREN.1} preserveAspectRatio="none" />));
                let sno: Vec<Svgr<'a>> = LANDAR.iter().enumerate().map(|(n, d)| { let hx = x0 + self.stopp.kliv * (1. - (n as f64 + 1.) / 3.); drasar(t - k0 - d, hx - 20., gren_y(hx - x0) + 6., 170., 800., 1., 13, 7 + n as i64) }).collect();
                let b = burr(tt, t); let fagel = if syns { docka("domherre", &l, b) } else { Svgr::empty() };
                fframes::svgr!(<g>{i(SKOG, -420., 772., 520.)}{iv(SKOG, 210., 774., 560.)}{i(SKOG, 860., 770., 500.)}{sno}<g transform={format!("rotate({v:.3} {rx:.1} {ry:.1})")}>{Svgr::from(form)}{fagel}{bild(GRANRIS, x0 + self.stopp.kliv + RIS[0], GREN_Y + RIS[1], RIS[2], false, ctx)}</g>{bild(GRAN1, x0 + GRAN_X, 830., GRAN_H, false, ctx)}{i(DRIVA_LAG, GRAN_X - 60., 840., 90.)}</g>)
            }
            Skepp => {
                let sx = self.os_skepp_x(t, x0); let g = t - tt.pop; let pop = 1. + 0.03 * bump(t, tt.pop, 0.45); let v = vinden(tt, t); let w = SKEPP_W * pop;
                let skepp = if (-700. ..2400.).contains(&sx) { let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("skepp", vec![skeppet("sgul", t, sx, SKEPP_Y, w, v, false, ctx)], g, 13., [sx, SKEPP_Y - 0.3 * w], [sx - 0.55 * w, SKEPP_Y - 0.68 * w, 1.1 * w, 0.74 * w]) } else { Svgr::empty() }; fframes::svgr!(<g>{gul}{skeppet("skepp", t, sx, SKEPP_Y, w, v, false, ctx)}</g>) } else { Svgr::empty() };
                // granarna på klippan vid stranden döljer skeppet, bara drakhuvudet sticker fram till höger om dem
                fframes::svgr!(<g>{skepp}{i(KLIPPA, SKEPP_A - 130., 756., 150.)}{iv(SKOG, SKEPP_A - 230., 762., 540.)}{i(SKOG, SKEPP_A + 150., 770., 590.)}{i(DRIVA_LAG, SKEPP_A - 60., 790., 70.)}{i(GRAN3, SKEPP_A + 350., 786., 170.)}{i(BUSKE, 380., 812., 80.)}</g>)
            }
            Radjur => {
                if !(-2600. ..4200.).contains(&x0) { return fframes::svgr!(<g>{vag}</g>); }
                let kraf = DRAG.iter().map(|d| mjuk((t - tt.handl - d - 0.22) / 0.3)).sum::<f64>() / DRAG.len() as f64; let gx = x0 + GROP_X;
                let sno: Vec<Svgr<'a>> = DRAG.iter().enumerate().map(|(n, d)| stank(t - tt.handl - d - 0.24, gx + 40., MARKEN + 2., n as i64 + 3)).collect();
                // bakom drivan står det i en svacka: inget av djuret syns nedanför drivans fot
                let djuret = if syns { fframes::svgr!(<g>{if q[1] < MARKEN + 8. { skugga(x, MARKEN - 1., 0.24 * self.stopp.hojd, 1.) } else { Svgr::empty() }}<clipPath id="radjursnitt"><rect x="-1200" y="-400" width="4200" height={MARKEN + 416.} /></clipPath><g clip-path="url(#radjursnitt)">{docka("radjur", &l, 0.)}</g></g>) } else { Svgr::empty() };
                fframes::svgr!(<g>{i(SKOG, -560., 766., 430.)}{iv(SKOG, 60., 764., 400.)}{i(SKOG, 700., 768., 450.)}{djuret}{grop(t, gx, MARKEN + 8., kraf, 1., ctx)}{sno}{i(DRIVA_HOG, self.stopp.kliv - 120., 822., DRIVA_H)}{i(BUSKE, -420., 820., 84.)}</g>)
            }
            Backe => {
                let lj = ljus(tt.namn); let g = t - tt.pop; let bx = backe_x(x0); let v = skym(&lj, t); let pop = 1. + 0.03 * bump(t, tt.pop, 0.45); let w = BACKE_W * pop;
                if bx - 0.5 * BACKE_W > 1750. && x0 + RAD_R - 4. * RAD_H * SKOG.1 > 1750. { return Svgr::empty(); }
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("backe", vec![backe(bx, BACKE_Y, w, false, ctx)], g, 14., [bx, BACKE_Y - 330.], [bx - 0.55 * w, BACKE_Y - 1.05 * w / BACKE.1, 1.1 * w, 1.1 * w / BACKE.1]) } else { Svgr::empty() };
                // de tända lamporna ligger ovanpå skymningen: de som granraderna har framför sig tonas bort
                let bakom = |px: f64, ly: f64| if ly < 796. - RAD_H { 1. } else { mjuk((px - (x0 + RAD_R)) / 40.) * mjuk((x0 + RAD_IGEN - px) / 40.) };
                let rw = RAD_H * SKOG.1; let rad: Vec<Svgr<'a>> = (0..4).map(|n| (RAD_R - rw * (0.5 + 0.93 * n as f64), n % 2 == 1)).chain((0..3).map(|n| (RAD_IGEN + rw * (0.5 + 0.93 * n as f64), n % 2 == 0))).map(|(dx, vand)| stall(t, SKOG, x0 + dx, 796., RAD_H, vand, 0., ctx)).collect();
                fframes::svgr!(<g>{gul}{backe(bx, BACKE_Y, w, false, ctx)}{if t < lj.tand { lampor("bl", -1., bx, BACKE_Y, w) } else { Svgr::empty() }}{bild(DRIVA_LAG, bx - 0.2 * w, BACKE_Y + 26., 60., false, ctx)}{bild(DRIVA_LAG, bx + 0.25 * w, BACKE_Y + 24., 56., true, ctx)}{rad}{i(GRAN3, 330., 806., 150.)}{i(BUSKE, 60., 814., 74.)}{skymning("bsk", v, -40., 1720., 923., HORISONT)}{if t >= lj.tand { lampor_bakom("bl", t - lj.tand, bx, BACKE_Y, w, &bakom) } else { Svgr::empty() }}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// snöns yta på grenen (del av bildens höjd) vid u (del av bredden)
#[allow(non_snake_case)]
/// blinkningarna i slutet
pub fn blinkar(t: f64) -> f64 { 1. - blink(t, &[2.2, 6.1, 10.4, 15.3, 19.6, 24.2, 28.8, 33.1, 37.]) }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("oslo-rutor.json")).expect("oslo-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn os_skarven_inte_i_mitten() { let mut ok = true; for f in crate::oslo_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn os_tiderna_gar_framat() {
        for (d, s) in [(Domherre, DOMHERREN), (Skepp, SKEPPET), (Radjur, RADJURET), (Backe, BACKEN)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
        // alla lampor lyser när Malin säger det, och backen är utanför fönstret i hela fikapausen
        let t = tider(Backe, &BACKEN); let l = ljus(t.namn); assert!(l.m45 >= l.tand + TAND_D && l.m44 >= l.tand + 1.);
        let f = crate::oslo_vag::stoppen(); let g = backe_x(f[3].lag_x - f[2].s(f[2].t.slut) - crate::oslo_vag::FIKA[1]) - 0.5 * BACKE_W; assert!(g > 1640., "backens vänstra kant {g:.0}");
    }
}
