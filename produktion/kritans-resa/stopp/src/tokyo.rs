//! 129 Bussen till Tokyo: de fyra stoppen (karpen, tåget, glasögonfågeln, körsbärsträden). Som paris.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/129-bussen-till-tokyo/dockor/bygg.py, lagren och måtten: ../klipp-tokyo.py. Alla mått i fönstrets px (1640 × 923, ca 830 syns). Grader som i SVG: + = medurs.
//! Nallen sitter över x < 470. Körsbärsträdens två klipp utifrån ritas av tokyo_vag.rs, i samma stopp. Det rosa sparas: bara grenen vid stopp 3 före stopp 4.
use crate::{blink, bump, fonster, gulkrita, kopenhamn::{bild, krus, ringar}, mjuk, paris::{defs, liv_sak, narbild, skugga, stall, vind, Pose}, paris_matt::Bild, tokyo_matt::*, tokyo_rader::*, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Karp, Tag, Fagel, Trad }
use Djur::*;

pub const TOKYO: Land = Land { bakgrund: "tokyo.jpg", nara: Some(("", 1.)), saker: &[(LYKTA.0, LYKTA.1, 0.001, 0.)], liv: Some((staden, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;
pub const MARKEN: f64 = 806.;

// ---- staden: samma i fönstret, vägen in och fikapausen, räknad ur hur långt bussen kört ----
/// två djup (Sanna 28/12, krav 3): de låga trähusen på andra sidan gatan, och höghusen långt bort. Så fort glider de (1 = som djuren), foten och höjden
const HUS_P: f64 = 0.55;
const HUS_Y: f64 = 684.;
const HUS_H: f64 = 345.;
const LANGT: [f64; 3] = [0.3, 640., 430.];
fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| { let f = crate::tokyo_vag::stoppen(); let s = f[3].s(f[3].t.slut) * 0.15 + BG_FAS; if s > 3280. { eprintln!("staden: bakgrunden hinner runt ett varv {s:.0}"); } f.map(|f| f.lag_x) }) }
fn staden<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stad(t, bx, ctx) }
/// en obruten rad av samma bild, med takkanterna omlott (3,5 %) så att ingen glipa syns i skarven, varannan spegelvänd, från `a` till `b` i bildens px. x0: där raden räknas från
#[allow(clippy::too_many_arguments)]
pub(crate) fn raden<'a>((fil, bh): Bild, x0: f64, y: f64, h: f64, a: f64, b: f64, dis: &'static str, ctx: &FFramesContext<'a, '_>) -> Vec<Svgr<'a>> {
    let (w, hel) = (h * bh * 0.944, h * bh); ((((a - x0) / w).floor() as i64)..(((b - x0) / w).ceil() as i64)).map(|i| { let x = x0 + w * i as f64; let tr = if i.rem_euclid(2) == 1 { format!("translate({:.2} 0) scale(-1 1)", x + hel) } else { format!("translate({x:.2} 0)") };
        ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={tr} href={im.href()} x="0" y={y - h} width={hel} height={h} preserveAspectRatio="none" filter={dis.to_string()} />)).into() }).collect()
}
/// husens färg: mättnad s, kontrast k, ljus l och sedan dis d (paris::dis). Trähusen var gråbruna och höghusen syntes knappt mot himlen (Sanna 28/12, 1:00: "polish contrasts a bit")
pub(crate) fn klar<'a>(id: &str, s: f64, k: f64, l: f64, d: f64) -> Svgr<'a> {
    let v = [0.82, 0.89, 0.93].iter().enumerate().map(|(i, h)| { let m = |j: usize| k * (1. - d) * ((1. - s) * [0.2126, 0.7152, 0.0722][j] + if i == j { s } else { 0. }); format!("{:.4} {:.4} {:.4} 0 {:.4}", m(0), m(1), m(2), (0.5 - 0.5 * k + l) * (1. - d) + h * d) }).collect::<Vec<_>>().join("  ");
    fframes::svgr!(<filter id={id.to_string()} x="-0.05" y="-0.05" width="1.1" height="1.1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={format!("{v}  0 0 0 1 0")} /></filter>)
}
/// trottoaren längs husen: kantsten, och husens skugga på den. k: skalan
pub(crate) fn trottoaren<'a>(a: f64, b: f64, y: f64, k: f64) -> Svgr<'a> { if b - a < 10. { return Svgr::empty(); } let w = b - a; fframes::svgr!(<g><rect x={a} y={y - 3. * k} width={w} height={27. * k} rx={5. * k} fill="#D9D6CF" /><rect x={a} y={y + 19. * k} width={w} height={7. * k} rx={3. * k} fill="#B0B2B8" /><rect x={a} y={y - 2. * k} width={w} height={20. * k} fill="url(#pner)" /><rect x={a} y={y + 26. * k} width={w} height={14. * k} fill="url(#pner)" opacity="0.7" /></g>) }
/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit. Trähusen går utan avbrott, också bakom dammen, vallen och muren, till parken med körsbärsträden; höghusen går hela vägen
pub fn stad<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen(); let [lp, ly, lh] = LANGT;
    // raden slutar där parkens gräs kommer in från höger (dess kant är 1200 px till vänster om trädens plats)
    let slut = 1720. - (s - (l[3] - 2840.)) * HUS_P; let till = slut.min(2800.);
    let hus = if till < -900. { vec![] } else { raden(HUSRAD, slut, HUS_Y, HUS_H, -900., till, "url(#tohus)", ctx) };
    // molnen glider sakta bakom höghusen, som i london.rs, så att första bilden aldrig står stilla
    let moln = crate::kopenhamn::molnen(t, bx, crate::paris_matt::MOLN, &[(300., 132., 62.), (1130., 84., 50.), (1980., 150., 66.), (2760., 96., 54.)], ctx);
    fframes::svgr!(<g>{defs()}{moln}{klar("tdis", 1.15, 1., -0.01, 0.26)}{klar("tohus", 1.28, 1.06, 0.03, 0.1)}{raden(LANGHUS, -s * lp, ly, lh, -900., 2800., "url(#tdis)", ctx)}<rect x="-900" y={ly - 4.} width="3700" height="26" fill="url(#pner)" opacity="0.7" />{hus}{trottoaren(-900., (slut + 20.).min(2800.), HUS_Y, 1.)}</g>)
}

const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Tokyo(Karp), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// karpen: x är munnen, simmar fram under näckrosbladen. fot = munspetsen
pub const KARPEN: Stopp = Stopp { djur: "karp", rigg: include_str!("../../../../avsnitt/129-bussen-till-tokyo/dockor/karp/karp-rigg.json"), hojd: 360., fot: KARP_MUN, nos_x: 60., x: 800.,
    kliv: 360., kliv_d: 2.6, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// tåget: x är nosens spets, bussen rullar `kryp` px i gisspausen
pub const TAGET: Stopp = Stopp { djur: "tag", x: 560., kliv_d: 2.5, kryp: 230., handling: Handling::Tokyo(Tag), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// glasögonfågeln: x är fötterna på grenen
pub const FAGELN: Stopp = Stopp { djur: "fagel", rigg: include_str!("../../../../avsnitt/129-bussen-till-tokyo/dockor/fagel/fagel-rigg.json"), hojd: 215., fot: FAGEL_FOT, nos_x: 60., x: 960.,
    kliv: 56., kliv_d: 1.9, handling: Handling::Tokyo(Fagel), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// repliker: 40, 41, 43, 44, 46, 47 (42 och 45 i klippen utifrån, se `Blom`)
pub const TRADEN: Stopp = Stopp { djur: "trad", x: 1080., kliv_d: 3.0, kryp: 560., handling: Handling::Tokyo(Trad), repliker: [("", R40), ("", R41), ("", R43), ("", R44), ("", R46), ("", R47)], ..GRUND };

/// blomregnets tider: ut till allén, in igen, vindpusten, kronbladet landar på fönsterbrädan, ut till den rosa marken, in igen
#[derive(Clone, Copy)]
pub struct Blom { pub ut1: f64, pub in1: f64, pub regn: f64, pub landar: f64, pub ut2: f64, pub m45: f64, pub in2: f64 }
pub fn blom(namn: f64) -> Blom { let ut1 = namn + R41 + 1.7; let in1 = ut1 + 0.6 + R42 + 1.; let regn = in1 + 0.3; let tyst = regn + 1. + R43 + 1.5; let ut2 = tyst + 2.4; let m45 = ut2 + 0.6 + R44 + 0.8; Blom { ut1, in1, regn, landar: tyst + 1.1, ut2, m45, in2: m45 + R45 + 1.3 } }
/// 0 = allén, 1 = den rosa marken, None = inne i bussen
pub(crate) fn utifran(tt: &Tider, t: f64) -> Option<usize> { let b = blom(tt.namn); let t = t + 1e-3; if t >= b.ut1 && t < b.in1 { Some(0) } else if t >= b.ut2 && t < b.in2 { Some(1) } else { None } }
/// tåget: börjar glida, och den sista vagnen är borta
pub(crate) fn avgang(tt: &Tider) -> [f64; 2] { [tt.k2 + 0.7, tt.k2 + 0.7 + 2.5] }

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    match djur {
        Karp => { let a = t.m_handl + R07 + 1.7; let rad = a + 1.; let b = rad + R08 + 1.4; narbild(&mut t, a, rad, b, b + 0.5); let d = 0.6; t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; }   // gapar i närbild, två karpar glider förbi, och sjunker före tutet
        Tag => { t.handl += 0.9; t.m_handl = t.handl + 0.5; let a = t.m_handl + R14 + 0.7; let rad = a + 0.7 + 2.5 + 0.1; let b = rad + R15 + 1.5; narbild(&mut t, a, rad, b, b + 0.1); let d = 1.; t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; }
        Fagel => { let a = t.m_handl + R20 + 1.6; let rad = a + 0.6; let b = rad + R21 + 1.7; narbild(&mut t, a, rad, b, b + 0.4); }
        Trad => {
            t.kliv = [t.vem + R40 + 0.3, t.vem + R40 + 0.3 + stopp.kliv_d]; t.pop = t.kliv[1] + 0.3; t.namn = t.pop + 0.4; let b = blom(t.namn);
            t.handl = b.regn; t.m_handl = b.regn + 1.; t.k2 = b.in2; t.harm = b.in2; t.m_harm = b.in2; t.k3 = b.in2; t.nick = b.in2 + 0.2; t.hejda = b.in2 + 0.9; t.tut = t.hejda + R46 + 1.4;
            t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R47 + 4.8;
        }
    }
    t
}
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Karp => Pose { v: vec![("stjart", 7. * s(2.2, 0.)), ("fena", 9. * s(2.6, 0.2))], ..Default::default() },
        Fagel => Pose { v: vec![("huvud", 2. * s(3.4, 0.)), ("stjart", 1.5 * s(2.7, 0.2))], ..Default::default() },
        _ => Pose::default(),
    }
}

// ---- 1: dammen ----
/// vattenytan där karpens mun bryter igenom, dammens kanter. Den vänstra stranden ligger bakom nallen, så att dammen inte syns i fönstret innan bussen kör från gatan (glidet)
const YTA: f64 = 740.;
const DAMM: [f64; 4] = [-540., 900., 650., 930.];   // den främre kanten är nedanför fönstret, så att hela karpen ryms i vattnet
/// bron och tallen: x från karpens plats, botten, höjd
const BRON_X: f64 = 270.; const BRON_H: f64 = 230.;
const TALLEN_X: f64 = 690.; const TALLEN_H: f64 = 520.;
/// en rundad form mellan x a–b och y o–n (superellips), överkanten mjukt ojämn. ut: så många px större
fn damm(x0: f64, ut: f64) -> String {
    let [a, b, o, n] = DAMM; let (cx, cy, rx, ry) = (x0 + (a + b) / 2., (o + n) / 2., (b - a) / 2. + ut * 2., (n - o) / 2. + ut);
    (0..72).map(|i| { let v = TAU * i as f64 / 72.; let (c, q) = (v.cos(), v.sin()); let p = |u: f64, e: f64| u.signum() * u.abs().powf(e); let vag = 1. + 0.02 * (5. * v).sin() + 0.015 * (9. * v + 1.).sin(); format!("{}{:.1} {:.1}", if i == 0 { "M" } else { "L" }, cx + rx * p(c, 0.42) * vag, cy + ry * p(q, 0.75) * vag) }).collect::<String>() + "Z"
}
/// en liten grästunga ut i dammen, som brons fot står på
fn strand<'a>(x: f64) -> Svgr<'a> { fframes::svgr!(<g><ellipse cx={x} cy="632" rx="122" ry="31" fill="#A9A79F" /><ellipse cx={x} cy="632" rx="116" ry="27" fill="#CBC9C0" /><ellipse cx={x} cy="628" rx="112" ry="27" fill={GRAS} /></g>) }
/// ett näckrosblad som ligger på ytan och guppar
fn blad<'a>(t: f64, b: Bild, x: f64, y: f64, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let q = y + 1.6 * (TAU * t / 3.7 + 0.01 * x).sin(); fframes::svgr!(<g><ellipse cx={x} cy={q - 0.32 * h} rx={0.47 * h * b.1} ry={0.42 * h} fill="#3F6F86" opacity="0.28" />{bild(b, x, q, h, vand, ctx)}</g>) }
/// karpens mun ritad i kod, i riggens px: ett leende streck stängd, ett runt o när den gapar (0–1)
fn karpmun<'a>(gap: f64) -> Svgr<'a> {
    let [x, y] = KARP_MUN; if gap < 0.04 { return fframes::svgr!(<path d={format!("M{:.1} {:.1} q34 26 66 6", x + 10., y + 14.)} fill="none" stroke="#7A3B1E" stroke-width="9" stroke-linecap="round" />); }
    fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) rotate(-24)", x + 20., y + 4.)}><ellipse cx="0" cy="0" rx={20. + 26. * gap} ry={16. + 40. * gap} fill="#F6C9A0" /><ellipse cx="-3" cy="0" rx={10. + 19. * gap} ry={5. + 33. * gap} fill="#6B2F22" /></g>)
}
/// en karp sedd uppifrån, som glider fram under ytan: kroppen slingrar mjukt
fn under<'a>(t: f64, b: Bild, x: f64, y: f64, w: f64, op: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let h = w / b.1; ctx.get_image(b.0).map(|im| fframes::svgr!(<g opacity={op}><image href={im.href()} transform={format!("translate({x:.1} {y:.1}) scale(1 0.72) skewY({:.2})", 3.5 * (TAU * t / 1.7 + 0.004 * w).sin())} x={-w / 2.} y={-h / 2.} width={w} height={h} preserveAspectRatio="none" filter="url(#to-vatten)" /></g>)).into() }
/// bubblor som stiger ur munnen och spricker
fn bubblor<'a>(t: f64, t0: f64, x: f64, y: f64) -> Svgr<'a> { let r: Vec<Svgr<'a>> = [(0., -26., 13.), (0.55, 10., 17.)].iter().filter_map(|&(d, dx, r)| { let u = (t - t0 - d) / 1.5; if !(0. ..1.).contains(&u) { return None; } let r = r * mjuk(u / 0.25) * (1. + 0.25 * mjuk((u - 0.9) / 0.1)); let (cx, cy) = (x + dx + 9. * (5. * u).sin(), y - 18. - 74. * u); Some(fframes::svgr!(<g opacity={1. - mjuk((u - 0.9) / 0.1)}><circle cx={cx} cy={cy} r={r} fill="#EAF7FA" opacity="0.6" /><circle cx={cx} cy={cy} r={r} fill="none" stroke="#FFFFFF" stroke-width="3" /><circle cx={cx - 0.35 * r} cy={cy - 0.35 * r} r={0.2 * r} fill="#FFFFFF" /></g>)) }).collect(); fframes::svgr!(<g>{r}</g>) }

// ---- 2: tåget ----
/// rälsen, vallens fot, vagnarnas höjd
pub const RALS: f64 = 560.;
const VALL_FOT: f64 = 712.;
pub const TAG_H: f64 = 190.;
/// tågets längd i höjder: nosen, två vagnar, och nosen åt andra hållet sist
pub fn taglangd(h: f64) -> f64 { h * (2. * TAG_NOS.1 + 2. * TAG_VAGN.1) - 3. * SKARV * h }
/// så mycket går vagnarna in under varandra
const SKARV: f64 = 0.02;
/// hela tåget med nosens spets på x och hjulen på y
pub fn taget<'a>(x: f64, y: f64, h: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (nos, vagn) = if liten { (TAG_NOS_LITEN, TAG_VAGN_LITEN) } else { (TAG_NOS, TAG_VAGN) }; let (wn, wv) = (h * nos.1, h * vagn.1); let g = SKARV * h;
    let xs = [x + wn / 2., x + wn - g + wv / 2., x + wn + wv - 2. * g + wv / 2., x + wn + 2. * wv - 3. * g + wn / 2.];
    fframes::svgr!(<g>{bild(vagn, xs[1], y, h, false, ctx)}{bild(vagn, xs[2], y, h, false, ctx)}{bild(nos, xs[3], y, h, true, ctx)}{bild(nos, xs[0], y, h, false, ctx)}</g>)
}
/// perrongen med mitten på x, lika lång som taket ovanför
pub fn perrongen<'a>(x: f64, y: f64, h: f64, b: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { ctx.get_image(PERRONG.0).map(|im| fframes::svgr!(<image href={im.href()} x={x - b / 2.} y={y - h} width={b} height={h} preserveAspectRatio="none" />)).into() }
/// gräsremsan träden står på, med en ljus kant mot gatan: a–b i x, o–n i y
pub fn grasremsa<'a>(a: f64, b: f64, o: f64, n: f64) -> Svgr<'a> { let h = n - o; let lut = 1.6 * h; fframes::svgr!(<g><path d={format!("M{a:.1} {n:.1} Q{:.1} {:.1} {:.1} {o:.1} L{b:.1} {o:.1} L{b:.1} {n:.1} Z", a + 0.3 * lut, o + 0.1 * h, a + lut)} fill={GRAS} /><rect x={a} y={n - 1.} width={b - a} height={0.03 * h + 4.} rx="3" fill="#D9D6CF" /></g>) }
/// banvallen från x a till b: gräset, gruset överst och rälsen
pub fn vall<'a>(a: f64, b: f64, rals: f64, fot: f64) -> Svgr<'a> {
    let (a, b) = (a.max(-900.), b.min(2700.)); if b <= a { return Svgr::empty(); } let k = (fot - rals) / 152.;
    fframes::svgr!(<g><path d={format!("M{:.1} {fot} L{:.1} {:.1} L{:.1} {:.1} L{:.1} {fot} Z", a - 90. * k, a, rals + 6. * k, b, rals + 6. * k, b + 90. * k)} fill={VALL_GRAS} /><rect x={a} y={rals + 34. * k} width={b - a} height={16. * k} fill={VALL_MORK} opacity="0.35" /><rect x={a} y={rals + 3. * k} width={b - a} height={30. * k} rx={6. * k} fill="#B9B4AB" /><rect x={a} y={rals - 1. * k} width={b - a} height={8. * k} rx={3. * k} fill="#8C8F98" /><rect x={a} y={fot - 6.} width={b - a} height="22" fill="url(#pner)" opacity="0.8" /></g>)
}
const VALL_GRAS: &str = "#9CC26A"; const VALL_MORK: &str = "#7FA653";

// ---- 4: träden och blomregnet ----
/// allén: x från stoppets mitt, botten, höjd, stort träd?
const ALLE: [(f64, f64, f64, bool); 9] = [(-640., 792., 660., true), (30., 790., 690., true), (700., 792., 650., true), (1380., 790., 690., true), (2050., 792., 660., true), (2720., 790., 690., true), (3390., 792., 650., true), (4060., 790., 690., true), (4730., 792., 660., true)];
/// kvisten i detaljbilden hänger ner över fönstret: x från stoppets mitt, mitten i y, bredden
const KVIST_X: f64 = -330.;
/// fönsterbrädan utvändigt: där kronbladet landar (fönstrets px)
const BRADA: [f64; 2] = [1010., 824.];
fn h(i: i64) -> f64 { let x = ((i as f64 * 12.9898).sin() * 43758.5453).abs(); x - x.floor() }
/// ett kronblad: mitten, bredden, vridningen, hur platt det ligger (1 = rakt framifrån)
pub fn kronblad<'a>(i: usize, x: f64, y: f64, w: f64, grader: f64, platt: f64, op: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let b = KRON[i % 3]; let hh = w / b.1; ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} opacity={op} transform={format!("translate({x:.1} {y:.1}) rotate({grader:.1}) scale(1 {platt:.3})")} x={-w / 2.} y={-hh / 2.} width={w} height={hh} preserveAspectRatio="none" />)).into() }
/// blomregnet: `n` stora kronblad som dalar långsamt med en liten gungning, i en ruta b × hh. u: s sedan det började, slutar: s då inga nya faller, dx: hur långt bussen rullat, k: skalan
#[allow(clippy::too_many_arguments)]
pub fn regn<'a>(u: f64, slutar: f64, dx: f64, n: usize, b: f64, hh: f64, k: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if u <= 0. { return Svgr::empty(); }
    let r: Vec<Svgr<'a>> = (0..n).filter_map(|i| { let q = i as i64; let fall = 7.4 + 2.2 * h(q + 11);          // s från överkanten till underkanten
        let v = 0.05 + u / fall - 0.48 * (i as f64 + 0.6 * h(q)) / n as f64; if v < 0. { return None; } let varv = v.floor(); let p = v - varv; if u - p * fall > slutar { return None; }
        let j = q * 37 + varv as i64 * 101; let w = (48. + 28. * h(j + 1)) * k; let fas = TAU * h(j + 2); let gung = TAU * u / (3.1 + 1.1 * h(j + 3)) + fas;
        let ett = b * (i as f64 + 0.5 + 0.7 * (h(j + 4) - 0.5)) / n as f64; let x = (ett * 11. % b + 46. * k * gung.sin() - 70. * k * p - dx).rem_euclid(b + 2. * w) - w; let y = -w + (hh + 2. * w) * p + 7. * k * (2. * gung).cos();
        Some(kronblad((j % 2) as usize, x, y, w, 26. * gung.cos() + 70. * (h(j + 5) - 0.5), 0.8 + 0.2 * (gung * 0.9).sin(), 1., ctx)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// kronbladet som landar på fönsterbrädan och ligger kvar (fönstrets px, följer bussen)
fn landar<'a>(t: f64, l: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = (t - l + 4.2) / 4.2; if u < 0. { return Svgr::empty(); } let ner = u.min(1.); let g = TAU * 1.5 * ner; let kv = 1. - mjuk((ner - 0.8) / 0.2);
    let (x, y) = (BRADA[0] + 60. * g.sin() * kv + 90. * (1. - ner), -40. + (BRADA[1] - 13. + 40.) * (ner - 0.03 * (TAU * ner).sin()));
    kronblad(0, x, y, 62., 24. * g.cos() * kv - 6., 0.42 + 0.5 * kv, 1., ctx)
}

// ---- kiosken där kafémannen säljer risbollar (Sanna 28/12, krav 2) ----
/// kioskens plats från fågeln: den glider in när vi åker därifrån, och bussen stannar framför den när Malin frågar om fikat
const KIOSK_X: f64 = 2440.;
const MAN_X: f64 = 0.62; const MAN_K: f64 = 0.00074;
/// vink: när han vinkar, en enda gång (Sanna 28/12). mat: risbollen på sitt fat på disken; i återblicken ritas den för sig (slut_tokyo.rs). Luckan och matens plats är andelar av bilden (matt.json)
pub(crate) fn kiosken<'a>(id: &str, t: f64, vink: f64, x: f64, y: f64, h: f64, mat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * KIOSK.1; if !(-300. - w..1950. + w).contains(&x) { return Svgr::empty(); } let p = |a: f64, b: f64| (x + (a - 0.5) * w, y - (1. - b) * h); let [v, topp, ho, disk] = LUCKA;
    // han är ritad i kafékvinnans fönster (kopenhamn.rs), som i washington::kiosken: disken på 1106 av 1341, kroppens mitt 126 px till höger om bildens
    let k = MAN_K * h; let (mx, dy) = p(MAN_X, disk); let ((x0, y0), (x1, _)) = (p(v, topp), p(ho, topp)); let [bx, by, bh] = PA_DISKEN; let (px, py) = p(bx, by);
    let han = crate::kopenhamn::i_fonstret_av(Some(KAFEMAN), id, if (0. ..6.).contains(&(t - vink)) { t - vink } else { t + 1800. }, mx + 126. * k, dy + 235. * k, 1341. * k, false, false, ctx);
    let fat = if mat { fframes::svgr!(<g><ellipse cx={px} cy={py - 2.} rx={0.42 * bh * h * RISBOLL_LITEN.1} ry={0.012 * h} fill="#7A4A18" opacity="0.35" />{bild(RISBOLL_LITEN, px, py, bh * h, false, ctx)}</g>) } else { Svgr::empty() };
    fframes::svgr!(<g>{stall(t, KIOSK, x, y, h, false, 0., ctx)}<clipPath id={format!("{id}-lucka")}><rect x={x0} y={y0} width={x1 - x0} height={dy - y0} /></clipPath><g clip-path={format!("url(#{id}-lucka)")}>{han}</g>{fat}</g>)
}

/// det som glider förbi före och efter stoppet: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Karp => &[(BUSKAR, -1960., 804., 150.), (LYKTA, -2330., 800., 500.), (BUSKE, -2620., 802., 130.), (LYKTA, -1560., 800., 500.), (BUSKE, -1330., 802., 130.), (LYKTA, -790., 800., 500.), (LYKTA, 1100., 800., 500.), (BUSKAR, 1560., 804., 150.)],
        Tag => &[],   // ingen lykta framför vallen: den ritas före vallen och täcks på mitten
        Fagel => &[],   // muren går hela vägen
        Trad => &[(LYKTA, -1250., 802., 500.), (BUSKE, -980., 804., 130.)],
    }
}

impl StoppFilm {
    pub fn to_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> { vagen(djur).iter().map(|v| (v.0.0, v.0.1, self.lag_x + v.1, v.2, v.3)).collect() }
    /// munnen öppen 0–1: två gap i närbilden och ett till hej då
    fn karpgap(&self, t: f64) -> f64 { let tt = &self.t; [tt.handl + 0.1, tt.handl + 1.75, tt.hejda + 0.35].iter().map(|&a| fonster(t, a, a + 0.75, 0.32)).fold(0., f64::max) }
    /// var riggens fot är (lagret), skalan och posen
    fn to_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let mut p = vila(djur, t); let u = (t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]);
        match djur {
            Karp => {
                // glider långsamt under bladen, simmar fram och upp, och sjunker när vi sagt hej då
                let sim = mjuk(u); let ned = mjuk((t - tt.hejda - 1.3) / 1.8); let upp = mjuk((t - tt.handl + 0.5) / 0.8) * (1. - ned); let fart = fonster(t, tt.kliv[0], tt.kliv[1], 0.4);
                p.v.push(("stjart", 9. * fart * (TAU * t / 0.8).sin())); p.hel = 5. + 11. * upp + 4. * fart; p.kring = self.stopp.fot;
                let x = self.lag_x + self.stopp.kliv * (1. - sim) - 26. * mjuk((t - tt.k1) / 3.) * (1. - sim) + 26. * (1. - mjuk((t - tt.k1) / 3.)) - 60. * ned;
                ([x, YTA + 34. * (1. - sim) + 11. * (1. - upp) - 13. * upp + 62. * ned + 2.5 * (TAU * t / 3.3).sin()], rs, p)
            }
            Fagel => {
                // två små hopp längs grenen, ett halvt varv: vänder sig i luften i det andra. Dricker med näbben i blomman, och nickar
                let ([x, y], _) = self.hopp(t); let dr = fonster(t, tt.m_harm + 0.3, tt.k3 - 0.35, 0.45); let sug = 1.4 * (TAU * 1.5 * (t - tt.m_harm)).sin() * fonster(t, tt.m_harm + 0.8, tt.k3 - 0.7, 0.2);
                p.hel = DRICK[0] * dr - 7. * bump(t, tt.nick, 0.8) + 5. * bump(t, tt.hejda + 0.5, 0.7); p.kring = self.stopp.fot; p.v.push(("huvud", DRICK[1] * dr + sug - 9. * bump(t, tt.nick, 0.8))); p.v.push(("ben", -p.hel)); p.v.push(("ben-bort", -p.hel)); p.glid.push(("huvud", [DRICK[2] * dr, DRICK[3] * dr]));
                ([x, y], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// fågelns fötter i lagret (rakt av grenen), och om den visar ryggen
    fn hopp(&self, t: f64) -> ([f64; 2], bool) { let tt = &self.t; let k = self.stopp.kliv; let h1 = tt.kliv[0] + 0.15; let h2 = h1 + 0.95; let (a, b) = ((t - h1) / 0.34, (t - h2) / 0.34); let x = self.lag_x + k * (1. - 0.5 * mjuk(a) - 0.5 * mjuk(b)); let hop = |u: f64| if (0. ..1.).contains(&u) { 4. * u * (1. - u) } else { 0. }; ([x, GREN_Y + 4. + 0.15 * (x - self.lag_x) - 22. * (hop(a) + hop(b))], b < 0.5) }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn to_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.to_lage(djur, t); if matches!(djur, Tag | Trad) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn to_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        // raka klipp: närbilden på det Malin berättar om, från strax före handlingen till k2
        if djur != Trad && t >= tt.handl - 0.25 && t < tt.k2 { return match djur { Karp => (Prov::i_bild([x + 60., 690.]), 2.4), Tag => (Prov::i_bild([x + 330., RALS - 0.5 * TAG_H]), 1.9), _ => (Prov::i_bild([x + 20., GREN_Y - 75.]), 2.9) }; }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(match djur { Karp => [x + self.stopp.kliv + 130., 740.], Tag => [x + self.stopp.kryp + 130., RALS - 90.], Fagel => [x + self.stopp.kliv, GREN_Y - 70.], Trad => [x + self.stopp.kryp + KVIST_X, 300.] });
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], match djur { Fagel => 2.6_f64, Tag => 2.1 + 0.09 * ((t - tt.k1) / 3.5).clamp(0., 1.), _ => 2.1 }.powf(1. - u));   // tåget står still: kameran kryper in 4 % under frågan, så att bilden inte fryser
        }
        match djur { Karp => (Prov::i_bild([x + 190., 700.]), 1.55), Fagel => (Prov::i_bild([x - 40., GREN_Y - 20.]), 2.0), _ => hel }
    }
    /// dockan i riggens px, som pa_docka: delarna var för sig, den mjuka skuggan där en del ligger på en annan, och ansiktet i kod
    fn to_docka<'a>(&self, l: &Lage, p: &Pose, id: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, vr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("tokyo-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        // ytterkanten: varje dels vita siluett bakom hela djuret; delarna själva har ingen vit kant, så ingen vit linje syns inne i djuret (Sanna 27/12, som 127)
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) {
                // glasögonen: den vita ringen runt ögat ligger under ögat och följer huvudet
                if rigg == "fagel" { let o = |i: &str| self.rv(&["oga", "0", i]); ut.push(fframes::svgr!(<g transform={tr.clone()}><circle cx={o("0")} cy={o("1")} r={2.05 * o("2")} fill="#FFFFFF" /><circle cx={o("0")} cy={o("1")} r={2.05 * o("2")} fill="none" stroke="#B9C48E" stroke-width={0.14 * o("2")} opacity="0.7" /></g>)); }
                ut.push(self.ansikte(l, tr.clone())); if rigg == "karp" { ut.push(fframes::svgr!(<g transform={tr.clone()}>{karpmun(l.gap)}</g>)); }
            }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn to_fri<'a>(&self, bl: f64, gul: [f64; 2], gap: f64, p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.to_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, gap, ..Default::default() }, p, &format!("fri-{}", self.stopp.djur), ctx) }

    pub(crate) fn to_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-6500. ..5000.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.to_lage(djur, t); let x = q[0] - s; let syns = (-900. ..if djur == Karp { 1700. } else { 2600. }).contains(&x);
        let mut l = self.lage(t); l.gul[1] = 15. / rs; l.gl = 1.;
        let docka = |id: &str, l: &Lage| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.4 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.to_docka(l, &p, id, ctx)}</g>) };
        let platt = |b: Bild, dx: f64, y: f64, h: f64| bild(b, x0 + dx, y, h, false, ctx); let i = |b: Bild, dx: f64, y: f64, h: f64, ex: f64| stall(t, b, x0 + dx, y, h, false, ex, ctx);
        let scen = match djur {
            Karp => {
                if !(-1800. ..3400.).contains(&x0) { return fframes::svgr!(<g>{vag}</g>); }
                l.gap = self.karpgap(t); l.gul[1] = 12. / rs; let bx = x0 + BRON_X;
                // de två andra karparna glider förbi under ytan medan Malin berättar om mönstren
                let g = t - tt.k2 - 0.1; let andra = if (0. ..8.).contains(&g) { let k = fonster(g, 0., 7., 0.9); fframes::svgr!(<g>{under(t, KARP_VIT, x0 + 900. - 190. * g, 706., 270., 0.85 * k, ctx)}{under(t + 0.7, KARP_GUL, x0 + 1130. - 205. * g, 792., 250., 0.85 * k, ctx)}</g>) } else { Svgr::empty() };
                let ned = mjuk((t - tt.hejda - 1.4) / 1.9); let upp = mjuk((t - tt.handl + 0.3) / 0.5) * (1. - mjuk((t - tt.hejda - 1.3) / 0.6)); let linje = YTA + 3.;
                let karp = if !syns { Svgr::empty() } else { fframes::svgr!(<g><g opacity={(0.94 - 0.94 * ned).max(0.)} filter="url(#to-vatten)">{docka("karp-ned", &l)}</g>
                    {if upp > 0.02 { fframes::svgr!(<g>{ringar(t, x + 8., linje, 48., upp)}<radialGradient id="to-ytg"><stop offset="0.5" stop-color="#FFFFFF" /><stop offset="1" stop-color="#FFFFFF" stop-opacity="0" /></radialGradient><mask id="to-yta" maskUnits="userSpaceOnUse" x={x - 80.} y={linje - 90.} width="200" height="160"><circle cx={x + 10.} cy={YTA - 9.} r="48" fill="url(#to-ytg)" /></mask><g mask="url(#to-yta)" opacity={upp}>{docka("karp-upp", &Lage { gul: [-1., 1.], bl: l.bl, lock: l.lock, gl: l.gl, gap: l.gap, skala: l.skala, andas: l.andas, ..Default::default() })}</g></g>) } else { Svgr::empty() }}
                    {bubblor(t, tt.handl + 0.45, x - 34., linje)}{bubblor(t, tt.hejda + 0.7, x - 34., linje)}</g>) };
                // spegelbilden av bron
                let spegel = ctx.get_image(BRO.0).map(|im| { let w = BRON_H * BRO.1; fframes::svgr!(<image transform={format!("translate({bx:.1} 660) scale(1 -0.34)")} href={im.href()} x={-w / 2.} y={-BRON_H} width={w} height={BRON_H} preserveAspectRatio="none" opacity="0.28" />) });
                fframes::svgr!(<g><path d={damm(x0, 34.)} fill={GRAS} /><ellipse cx={x0 + BRON_X + 160.} cy="672" rx="760" ry="34" fill={GRAS} />
                    {i(TALL, TALLEN_X, 652., TALLEN_H, 0.35 * vind(t, 1.))}{i(BUSKAR, -400., 646., 110., 0.)}
                    <path d={damm(x0, 9.)} fill="#A9A79F" /><path d={damm(x0, 3.)} fill="#CBC9C0" /><path d={damm(x0, 0.)} fill="url(#to-damm)" />
                    <clipPath id="to-dammen"><path d={damm(x0, 0.)} /></clipPath>
                    <g clip-path="url(#to-dammen)">{Svgr::from(spegel)}{krus(t, s, 684., 830., 1640., 0.8)}{andra}{karp}</g>
                    {strand(bx - 0.43 * BRON_H * BRO.1)}{strand(bx + 0.43 * BRON_H * BRO.1)}{platt(BRO, BRON_X, 654., BRON_H)}{skugga(bx - 0.44 * BRON_H * BRO.1, 652., 46., 0.6)}{skugga(bx + 0.44 * BRON_H * BRO.1, 652., 46., 0.6)}
                    {blad(t, BLAD3, x0 + 420., 806., 84., false, ctx)}{blad(t, BLAD, x0 + 610., 742., 44., true, ctx)}{blad(t, BLAD, x0 - 250., 726., 36., false, ctx)}{blad(t, BLAD3, x0 - 330., 806., 70., true, ctx)}
                    {i(STENAR, -480., 822., 62., 0.)}{i(STENAR, 700., 830., 66., 0.)}</g>)
            }
            Tag => {
                // tåget står inne under perrongtaket, med nosen utanför. Sedan glider det åt vänster, snabbare och snabbare
                let [a, b] = avgang(tt); let u = ((t - a) / (b - a)).max(0.); let lang = taglangd(TAG_H); let bort = (lang + self.stopp.x + 60.) * u.powf(2.3); let xt = x0 - bort;
                let pust = |f: f64| 7. * bump(t, a + 0.9 + f, 1.3) + 3.5 * bump(t, a + 1.9 + f, 1.2) * -1.;          // buskarna vajar efter tåget
                let k = 1. + 0.03 * bump(t, tt.pop, 0.45); let mitt = [x0 + 0.5 * TAG_H * TAG_NOS.1, RALS - TAG_H / 2.]; let form = || taget(xt, RALS, TAG_H, false, ctx);
                let g = t - tt.pop; let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur("tag", vec![form()], g, 15., mitt, [x0 - 60., RALS - TAG_H - 60., lang.min(1900.) + 120., TAG_H + 120.]) } else { Svgr::empty() };
                let tag = if u > 1.6 || !(-400. ..2300.).contains(&x0) { Svgr::empty() } else { fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({k:.4}) translate({:.1} {:.1})", mitt[0], RALS, -mitt[0], -RALS)}>{gul}{form()}</g>) };
                let ph = PERRONG_H; let px = 330. + 0.5 * TAK_H * PERRONGTAK.1;
                fframes::svgr!(<g>{vall(x0 - 1500., x0 + 2300., RALS, VALL_FOT)}{tag}{perrongen(x0 + px, RALS + 0.62 * ph, ph, TAK_H * PERRONGTAK.1 + 30., ctx)}{platt(PERRONGTAK, px, RALS + 0.2 * ph, TAK_H)}
                    {i(BUSKAR, -1545., 738., 215., 0.)}{i(BUSKE, -1370., 746., 140., 0.)}{i(BUSKE, -560., 742., 118., pust(0.5))}{i(BUSKAR, -120., 748., 122., pust(0.35))}{i(BUSKE, 330., 744., 112., pust(0.2))}{i(BUSKAR, 900., 750., 126., pust(0.1))}{i(BUSKE, 1420., 744., 116., pust(0.))}</g>)
            }
            Fagel => {
                // den låga muren längs gatan, och en ensam gren med några få blommor som sticker ut över den. Grenens avsågade ände göms bakom huset, och efter det kommer kiosken
                let bw = MUR_H * MUR.1 - 48.; let mur: Vec<Svgr<'a>> = (-3..1).map(|n| bild(MUR, x0 + 200. + bw * n as f64, 800., MUR_H, n % 2 != 0, ctx)).collect();
                let (kx, ky) = (x0 + GREN_X, GREN_YB); let landa = { let h1 = tt.kliv[0] + 0.49; 0.7 * (bump(t, h1, 0.5) + bump(t, h1 + 0.95, 0.5)) + 0.6 * bump(t, tt.nick + 0.2, 1.1) }; let v = 0.45 * vind(t, 0.8) - landa; let (rx, ry) = (kx + 0.5 * GREN_B, ky - 0.4 * GREN_B / GREN.1);
                let (_, rygg) = self.hopp(t); let fagel = if !syns { Svgr::empty() } else if rygg { let h = FAGELRYGG_H; let vik = 3. * (TAU * 0.6 * (t - tt.vem)).sin(); let g = t - tt.pop; let _ = g; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) rotate({vik:.2})", q[1])}>{bild(FAGEL_RYGG, 0., FAGELRYGG_NED, h, false, ctx)}</g>) } else { docka("fagel", &l) };
                let form = ctx.get_image(GREN.0).map(|im| fframes::svgr!(<image href={im.href()} x={kx - GREN_B / 2.} y={ky - GREN_B / GREN.1} width={GREN_B} height={GREN_B / GREN.1} preserveAspectRatio="none" />));
                fframes::svgr!(<g>{i(BUSKAR, -260., 640., 170., 0.)}{i(BUSKE, 760., 640., 150., 0.)}<rect x={x0 + 690.} y="793" width="1900" height="24" fill="url(#pner)" /><rect x={x0 + 200. - 3.5 * bw} y="792" width={4. * bw} height="22" fill="url(#pner)" />{mur}<g transform={format!("rotate({v:.3} {rx:.1} {ry:.1})")}>{Svgr::from(form)}{fagel}</g>
                    {bild(HUSRAD, x0 + 1365., 800., 560., false, ctx)}{kiosken("to-kiosk", t, tt.slut + 2.4, x0 + KIOSK_X, 802., 540., true, ctx)}</g>)
            }
            Trad => {
                let b = blom(tt.namn); let u = t - b.regn; let pust = 1.6 * bump(t, b.regn, 2.2) + 0.7 * bump(t, b.regn + 2.4, 2.6); let rosa = mjuk((t - b.regn - 1.) / 6.);
                let g = t - tt.pop; let k = 1. + 0.03 * bump(t, tt.pop, 0.45); let stor = |dx: f64, y: f64, h: f64| i(TRAD_STOR, dx, y, h, pust * 0.5); let (gx, gy, gh) = (ALLE[1].0, ALLE[1].1, ALLE[1].2);
                let gul = if (0. ..2.6).contains(&g) { let w = gh * TRAD_STOR.1; gulkrita::kontur("trad", vec![platt(TRAD_STOR, gx, gy, gh)], g, 17., [x0 + gx, gy - gh / 2.], [x0 + gx - w / 2. - 50., gy - gh - 50., w + 100., gh + 100.]) } else { Svgr::empty() };
                // den bortre raden av mindre träd, den främre raden, och kronbladen på marken som blir fler
                let bort: Vec<Svgr<'a>> = (0..12).map(|n| { let dx = (-420. + 520. * n as f64) - 0.3 * (x0 - TRADEN.x); stall(t, TRAD_LITEN, x0 + dx, 700. + 8. * (n % 2) as f64, 330. + 30. * (n % 3) as f64, n % 2 == 1, pust * 0.4, ctx) }).filter(|_| true).collect();
                let nara: Vec<Svgr<'a>> = ALLE.iter().enumerate().map(|(n, a)| if n == 1 { fframes::svgr!(<g transform={format!("translate({:.1} {gy}) scale({k:.4}) translate({:.1} {:.1})", x0 + gx, -x0 - gx, -gy)}>{gul.clone()}{stor(a.0, a.1, a.2)}</g>) } else { stor(a.0, a.1, a.2) }).collect();
                let matta: Vec<Svgr<'a>> = ALLE.iter().enumerate().map(|(n, a)| fframes::svgr!(<g opacity={0.25 + 0.75 * rosa}>{platt(MATTA, a.0 + 40., 822., MATTA_H * (0.75 + 0.25 * rosa))}{if n % 2 == 0 { platt(MATTA, a.0 + 390., 780., 0.7 * MATTA_H * rosa) } else { Svgr::empty() }}</g>)).collect();
                // kvisten i detaljbilden hänger framför, och glider ur bild när bussen rullar
                let kv = ctx.get_image(KVIST.0).map(|im| { let (w, x) = (KVIST_B, x0 + KVIST_X); let hh = w / KVIST.1; fframes::svgr!(<image href={im.href()} transform={format!("rotate({:.2} {:.1} -60) translate({x:.1} 205) rotate(-14)", 0.4 * vind(t, 2.), x + 0.5 * w)} x={-w / 2.} y={-hh / 2.} width={w} height={hh} preserveAspectRatio="none" />) });   // den avskurna änden är ovanför fönstret
                let mitt = (-1200. ..2600.).contains(&x0) || t > 0.; let faller = if mitt && t >= b.in1 { regn(u, (tt.aker - b.regn) + 1.5, (s - self.s(b.in1.min(tt.slut))) * 1.15, 24, 1640., 860., 1., ctx) } else { Svgr::empty() };
                fframes::svgr!(<g>{grasremsa((x0 - 1200.).max(-900.), 2700., 588., 806.)}{bort}{matta}{nara}{Svgr::from(kv)}{faller}{if t >= b.in1 { landar(t, b.landar, ctx) } else { Svgr::empty() }}</g>)
            }
        };
        fframes::svgr!(<g><filter id="to-vatten" x="-0.05" y="-0.05" width="1.1" height="1.1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.72 0 0 0 0.155  0 0.72 0 0 0.205  0 0 0.72 0 0.225  0 0 0 1 0" /></filter><linearGradient id="to-damm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFDDE0" /><stop offset="0.5" stop-color="#8FC0CB" /><stop offset="1" stop-color="#6CA6B8" /></linearGradient>{vag}{scen}</g>)
    }
}
const GRAS: &str = "#A5C97A";
/// blinkningarna i slutet
pub fn blinkar(t: f64) -> f64 { 1. - blink(t, &[2.2, 6.1, 10.4, 15.3, 19.6, 24.2, 28.8, 33.1, 37.]) }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("tokyo-rutor.json")).expect("tokyo-rutor.json"));
const _: f64 = PI;

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn to_skarven_inte_i_mitten() { let mut ok = true; for f in crate::tokyo_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn to_tiderna_gar_framat() {
        for (d, s) in [(Karp, KARPEN), (Tag, TAGET), (Fagel, FAGELN), (Trad, TRADEN)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1] + 1e-9), "{} {rad:?}", s.djur); eprintln!("{} slut {:.1}", s.djur, t.slut);
        }
        // rad 15 kommer när den sista vagnen är ute, och de två tysta sekunderna finns
        let t = tider(Tag, &TAGET); assert!(t.m_harm >= avgang(&t)[1]); let t = tider(Trad, &TRADEN); let b = blom(t.namn); assert!(b.ut2 - (t.m_handl + R43) >= 3.4 && b.landar < b.ut2);
    }
}
