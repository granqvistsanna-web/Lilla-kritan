//! 127 Bussen till Stockholm: de fyra stoppen (koltrasten, Globen, bävern, färjan). Som paris.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/127-bussen-till-stockholm/dockor/bygg.py, lagren och måtten: ../klipp-stockholm.py. Alla mått i fönstrets px (1640 × 923, 830 syns). Grader som i SVG: + = medurs.
//! Färjans klipp utifrån ritas av stockholm_vag.rs, i samma stopp.
use crate::{bump, fonster, gulkrita, mjuk, paris::{defs, skugga, slag, vind}, paris_matt::Bild, stockholm_matt::*, stockholm_rader::*, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Koltrast, Glob, Baver, Farja }
use Djur::*;

pub const STOCKHOLM: Land = Land { bakgrund: "stockholm.jpg", nara: Some(("", 1.)), saker: &[(LYKTA.0, LYKTA.1, 0.001, 0.)], liv: Some((staden, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 435.;
/// kajens bortre kant och där saker på kajen står
pub const KAJ_Y: f64 = 744.;
pub const MARKEN: f64 = 806.;
/// solen står snett bakom till vänster, som i Paris
const SOL: [f64; 2] = [0.4, 0.13];

// ---- staden: samma i fönstret, vägen in och fikapausen, räknad ur hur långt bussen kört ----
struct Karta { l: [f64; 4], s: [f64; 4] }
fn kartan() -> &'static Karta { static K: std::sync::OnceLock<Karta> = std::sync::OnceLock::new(); K.get_or_init(|| { let f = crate::stockholm_vag::stoppen(); Karta { l: std::array::from_fn(|i| f[i].lag_x), s: std::array::from_fn(|i| f[i].lag_x - f[i].stopp.x) } }) }
/// det som ligger på andra sidan vattnet glider så här fort (1 = kajen)
const LANGT: f64 = 0.4;
/// stranden där husen står, på andra sidan vattnet
const STRAND_Y: f64 = HORISONT - 40. + 62.;
/// ett ställe på andra sidan: (stoppet, x i fönstret när bussen står där)
type Dar = (usize, f64);
/// stadens stränder, från och till. Husen står på dem i en sammanhängande rad på två djup, aldrig i vattnet eller på en egen ö (Sanna 28/12)
const STAD: [(Dar, Dar); 3] = [((0, -5000.), (2, 600.)), ((2, 1490.), (2, 3050.)), ((3, -40.), (3, 5000.))];
/// gräset och buskarna bakom husen, från och till: aldrig förbi sista huset, där syns kanten
const GRONT: [(Dar, Dar); 3] = [((0, -4600.), (2, 600.)), ((2, 1680.), (2, 2850.)), ((3, 100.), (3, 4680.))];
/// husraderna, från och till. En enda lucka i staden: den där Globen syns
const RADER: [(Dar, Dar); 4] = [((0, -4656.), (1, 758.)), ((1, 1278.), (2, 610.)), ((2, 1660.), (2, 2870.)), ((3, 80.), (3, 4700.))];
/// tallklipporna där en strand tar slut, och öarna mellan dem: (bild, stället, botten under STAD_Y, höjd)
const BORTA: &[(Bild, Dar, f64, f64)] = &[(O_STOR, (2, 1010.), 10., 200.), (TALLO, (2, 650.), 46., 230.), (TALLO, (2, 1430.), 46., 215.), (TALLO, (2, 3100.), 46., 210.), (O_LITEN, (3, -520.), 8., 120.), (TALLO, (3, -97.), 46., 220.)];
/// husens fot, i bakgrundsbildens px
const STAD_Y: f64 = STRAND_Y + 40.;
/// en sammanhängande husrad från xa till xb med foten på y: husraden och raden med kyrkan varannan gång, och en högre rad i dis bakom. q: 1 = 270 px höga hus
pub fn husen<'a>(xa: f64, xb: f64, y: f64, q: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (a, b) = if liten { (GATA_LITEN, GAMLA_LITEN) } else { (GATA, GAMLA) }; let (ha, hb) = (270. * q, 312. * q); let skarv = 18. * q;   // väggen börjar 7–8 px in från takfoten på båda bilderna: 15 px eller mindre ger en glipa mellan husen
    let (wa, wb) = (ha * a.1 - skarv, hb * b.1 - skarv); let n = (2. * (xb - xa) / (wa + wb)).round().max(1.) as usize; let k = (xb - xa) / (wa * n.div_ceil(2) as f64 + wb * (n / 2) as f64);
    let en = |(fil, _): Bild, x: f64, y: f64, w: f64, h: f64, sp: i32, filter: &str| -> Svgr<'a> { if x + w < -1750. || x > 2750. { return Svgr::empty(); } ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({:.2} {:.2}) scale({sp} 1)", if sp < 0 { x + w } else { x }, y - h)} href={im.href()} width={w} height={h} preserveAspectRatio="none" filter={filter.to_string()} />)).into() };
    let (ba, bb) = (xa + 50. * q, xb - 50. * q); let m = ((bb - ba) / (505. * q)).round().max(1.); let bw = (bb - ba) / m;
    let bak: Vec<Svgr<'a>> = (0..m as i32).map(|i| en(GATA_LANGT, ba + i as f64 * bw, y - 74. * q, bw + 6. * q, 250. * q, 1 - 2 * (i % 2), "none")).collect();
    let mut x = xa; let fram: Vec<Svgr<'a>> = (0..n).map(|i| { let (bild, w, h) = if i % 2 == 0 { (a, wa * k, ha) } else { (b, wb * k, hb) }; let r = en(bild, x, y, w + skarv, h, 1, if liten { "none" } else { "url(#pdis)" }); x += w; r }).collect();
    fframes::svgr!(<g>{bak}{fram}</g>)
}
/// strandens bitar `n`, bit 0 på x0, med skalan q, varannan spegelvänd. y: överkanten
pub fn remsa<'a>(b: Bild, n: std::ops::Range<i64>, x0: f64, y: f64, q: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (w, h) = (820. * q, 820. * q / b.1);
    let v: Vec<Svgr<'a>> = n.filter_map(|i| { let x = x0 + i as f64 * w; if !(-w - 1750. ..2750.).contains(&x) { return None; } let (tx, sx) = if i.rem_euclid(2) == 1 { (x + w + 0.8, -1) } else { (x, 1) };
        ctx.get_image(b.0).map(|im| fframes::svgr!(<image transform={format!("translate({tx:.2} {y:.2}) scale({sx} 1)")} href={im.href()} width={w + 1.6} height={h} preserveAspectRatio="none" filter="url(#pdis)" />)) }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// allt på andra sidan vattnet: grönskan, husen, kajen framför dem och öarna
fn stranden<'a>(s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = kartan(); let dar = |(i, x): Dar| x + (k.s[i] - s) * LANGT;
    let syns = |r: &[(Dar, Dar)]| -> Vec<(usize, f64, f64)> { r.iter().enumerate().map(|(i, &(a, b))| (i, dar(a).max(-1700.), dar(b).min(2700.))).filter(|v| v.2 > v.1).collect() };
    let bit = |b: Bild, y: f64, klipp: bool| -> Vec<Svgr<'a>> { syns(if klipp { &STAD } else { &GRONT }).into_iter().map(|(i, a, slut)| { let x0 = -s * LANGT; let n = ((a - x0) / 820.).floor() as i64..((slut - x0) / 820.).ceil() as i64;
        let skugga = if klipp { fframes::svgr!(<rect x={a} y={STAD_Y + 32.} width={slut - a} height="18" rx="8" fill="#2F6E8C" opacity="0.26" />) } else { Svgr::empty() };
        fframes::svgr!(<g>{skugga}<clipPath id={format!("sth-strand{i}{klipp}")}><rect x={a} y="0" width={slut - a} height="923" /></clipPath><g clip-path={format!("url(#sth-strand{i}{klipp})")}>{remsa(b, n, x0, y, 1., ctx)}</g></g>) }).collect() };
    let hus: Vec<Svgr<'a>> = RADER.iter().map(|&(a, b)| (dar(a), dar(b))).filter(|v| v.1 > -1700. && v.0 < 2700.).map(|(a, b)| husen(a, b, STAD_Y, 1., false, ctx)).collect();
    let oar: Vec<Svgr<'a>> = BORTA.iter().filter_map(|&(b, d, dy, h)| { let (x, w, y) = (dar(d), h * b.1, STAD_Y + dy); if !(-1700. ..2700.).contains(&x) { return None; }
        ctx.get_image(b.0).map(|im| fframes::svgr!(<g>{spegel(x, y, w, 1.)}<image href={im.href()} x={x - w / 2.} y={y - h} width={w} height={h} preserveAspectRatio="none" filter="url(#pdis)" /></g>)) }).collect();
    fframes::svgr!(<g>{bit(STADSGRONT, STAD_Y + 4. - 820. / STADSGRONT.1, false)}{hus}{bit(STADSKAJ, STAD_Y - 8., true)}{oar}</g>)
}
/// husen bakom Globen, i dis: de täcker vattnet, så att klotet står inne i staden och inte på en ö (Sanna 27/12: "now it looks like its sitting on an island")
fn bakom_globen<'a>(s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = kartan(); let h = 178.; let w = h * GATA_LANGT.1;
    let v: Vec<Svgr<'a>> = [(700., 1), (1000., -1), (1300., 1)].iter().filter_map(|&(x, sp)| { let x = x + (k.s[1] - s) * LANGT; if !(-1700. ..2700.).contains(&x) { return None; }
        ctx.get_image(GATA_LANGT.0).map(|im| fframes::svgr!(<image transform={format!("translate({x:.2} {:.2}) scale({sp} 1)", STAD_Y + 4. - h)} href={im.href()} x={-w / 2.} width={w} height={h} preserveAspectRatio="none" />)) }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// klotets mitt i fönstret när bussen kört s
fn glob_x(s: f64) -> f64 { let v = kartan().s[1] - s; GLOBENS.x + if v < 0. { GLOB_BORT } else { GLOB_FART } * v }
/// kajen, i bussens lager: (från, till). Mellan dem är det vatten
pub fn kajer() -> [(f64, f64); 3] { let k = kartan(); [(-9000., k.l[2] - 1180.), (k.l[2] + 1050., avgang()), (ankomst(), k.l[3] + 9000.)] }
/// kajens kant där färjan lägger till, och kajen på andra sidan
pub fn avgang() -> f64 { kartan().s[3] - FARJERESA + 640. }
pub fn ankomst() -> f64 { kartan().s[3] + DACK_SLUT + 14. }

/// allt bakom djuren, i bildens px (1640 × 923), bx: hur långt bakgrunden glidit
pub fn staden<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stad(t, bx, 0., ctx) }
/// `ner`: så mycket lägre kajen ligger (vägen in utifrån)
pub fn stad<'a>(t: f64, bx: f64, ner: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    // provet skickar bx modulo två bilder (3280 px): efter färjan blev s 0 igen, och starten syntes i stället för ankomsten. s är aldrig under 3450 på riktigt
    let s = (bx - BG_FAS) / 0.15; let s = if s < 3450. { s + 3280. / 0.15 } else { s };
    // öar i dis vid horisonten: tre gånger per bildpar
    let langt: Vec<Svgr<'a>> = [(180., O_LANGT, 58.), (1290., O_LANGT, 48.), (2380., O_LANGT, 66.)].iter().flat_map(|&(start, b, h)| { let w = h * b.1; let x = (start - bx).rem_euclid(3280.); [x, x - 3280.].into_iter().filter(move |x| (-w..1640. + w).contains(x)).map(move |x| (b.0, x, w, h)) })
        .filter_map(|(fil, x, w, h)| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={HORISONT + 5. - h} width={w} height={h} preserveAspectRatio="none" />))).collect();
    let xg = glob_x(s); let klot = if (-300. ..1960.).contains(&xg) { globen(xg, GLOB_Y + 40., GLOB_H, false, ctx) } else { Svgr::empty() };   // klotet står i staden, bakom träden
    let kaj: Vec<Svgr<'a>> = kajer().iter().map(|&(a, b)| kaj_bit(a - s, b - s, KAJ_Y + 40. + ner, (923. - KAJ_Y - 40. - ner).max(208.), s, ctx)).collect();
    fframes::svgr!(<g>{defs()}{langt}{vagor(t, s)}{bakom_globen(s, ctx)}{klot}{stranden(s, ctx)}{kaj}</g>)
}
/// kajens yta från a till b (bildens px), överkanten på y: ljus kantsten, och en mörk kant mot vattnet där den tar slut
pub fn kaj_bit<'a>(a: f64, b: f64, y: f64, h: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (a0, b0) = (a.max(-900.), b.min(3600.)); if b0 <= a0 { return Svgr::empty(); }
    let w = 208. * KAJ.1; let id = format!("kaj{:.0}", (y + h) * 10. + if a > -900. { 1. } else { 0. } + if b < 3600. { 2. } else { 0. });
    let i0 = ((a0 + s) / w).floor() as i64; let bitar: Vec<Svgr<'a>> = (i0..i0 + 2 + ((b0 - a0) / w).ceil() as i64).filter_map(|i| { let x = i as f64 * w - s; let (tx, sx) = if i.rem_euclid(2) == 1 { (x + w + 0.8, -1) } else { (x, 1) };
        ctx.get_image(KAJ.0).map(|im| fframes::svgr!(<image transform={format!("translate({tx:.2} {y:.1}) scale({sx} 1)")} href={im.href()} width={w + 1.6} height={h} preserveAspectRatio="none" />)) }).collect();
    let kant = |x: f64| fframes::svgr!(<rect x={x - 5.} y={y + 8.} width="10" height={h} rx="4" fill="#A9A59C" />);
    fframes::svgr!(<g><clipPath id={id.clone()}><rect x={a0} y={y - 6.} width={b0 - a0} height={h + 20.} rx="7" /></clipPath><rect x={a0 - 20.} y={y - 9.} width={b0 - a0 + 40.} height="16" rx="8" fill="#2F6E8C" opacity="0.2" /><g clip-path={format!("url(#{id})")}>{bitar}</g>{if a > -900. { kant(a) } else { Svgr::empty() }}{if b < 3600. { kant(b) } else { Svgr::empty() }}</g>)
}
/// spegelbilden i vattnet under en ö: en mjuk mörkare strimma
fn spegel<'a>(x: f64, y: f64, w: f64, op: f64) -> Svgr<'a> { fframes::svgr!(<g opacity={op}><ellipse cx={x} cy={y + 3.} rx={0.49 * w} ry="9" fill="#2F6E8C" opacity="0.28" /><ellipse cx={x} cy={y + 14.} rx={0.36 * w} ry="6" fill="#2F6E8C" opacity="0.14" /></g>) }
/// små ljusa kritstreck på vattnet som andas lugnt. Närmare oss: större och fortare förbi
fn vagor<'a>(t: f64, s: f64) -> Svgr<'a> {
    let v: Vec<Svgr<'a>> = (0..26).map(|i| { let f = i as f64; let u = (f * 0.618).fract(); let y = HORISONT + 26. + (900. - HORISONT) * u * u; let k = 0.3 + 0.9 * u; let p = 0.2 + 0.7 * u;
        let x = (f * 733. - s * p + 9. * (TAU * t / 5. + f).sin()).rem_euclid(2100.) - 230.; let w = 74. * k; let a = 0.24 + 0.2 * (TAU * t / 3.6 + 1.7 * f).sin();
        fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} {:.1} {:.1} 0 q{:.1} {:.1} {:.1} 0", 0.25 * w, -7. * k, 0.5 * w, 0.25 * w, 6. * k, 0.5 * w)} stroke="#E8F7FB" stroke-width={5. * k} stroke-linecap="round" fill="none" opacity={a.max(0.05)} />) }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// (graderna i vinden, markskuggans halva bredd i delar av bildens bredd)
fn liv(fil: &str) -> (f64, f64) { if fil.contains("bjork") || fil.contains("tall") { (0.7, 0.16) } else if fil.contains("lov") { (0.8, 0.) } else if fil.contains("lykta") { (0., 0.36) } else if fil.contains("tuva") { (1.6, 0.4) } else if fil.contains("gren") || fil.contains("strand") || fil.contains("park") || fil.contains("sida") || fil.contains("racke") { (0., 0.) } else { (0., 0.46) } }
pub fn liv_sak<'a>(t: f64, bild: (&'static str, f64), [x, botten, h]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stall(t, bild, x, botten, h, false, ctx) }
/// en sak med mitten nertill på (x, botten): slagskugga, kontaktskugga, vajar kring foten
pub fn stall<'a>(t: f64, (fil, bh): Bild, x: f64, botten: f64, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * bh; if fil.is_empty() || h < 2. || !(-300. - w..1950. + w).contains(&x) { return Svgr::empty(); }
    let (v, sk) = liv(fil); let lut = v * vind(t, 0.37 * h); let sp = if vand { -1 } else { 1 };
    let b = |tr: String| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("{tr}skewX({lut:.3}) scale({sp} 1)")} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />)).into() };
    let ratt = b(format!("translate({x:.1} {botten:.1}) ")); if sk <= 0. { return ratt; }
    fframes::svgr!(<g>{slag(x, botten - 3., SOL, b(String::new()))}{skugga(x, botten - 2., sk * w, 1.)}{ratt}</g>)
}

// ---- stoppen ----
const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 0.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Stockholm(Koltrast), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
pub const KOLTRASTEN: Stopp = Stopp { djur: "koltrast", rigg: include_str!("../../../../avsnitt/127-bussen-till-stockholm/dockor/koltrast/koltrast-rigg.json"), hojd: 262., fot: KOLTRAST_FOT, nos_x: 60., x: 1010., kryp: 30.,
    kliv: 310., kliv_d: 1.5, repliker: [("", R05), ("", R06), ("", R08), ("", 0.), ("", R10), ("", R11)], ..GRUND };
/// Globen: x är mitten, bussen rullar `kryp` px i gisspausen och husen framför glider undan
pub const GLOBENS: Stopp = Stopp { djur: "globen", x: 1080., kliv_d: 2.6, kryp: 640., handling: Handling::Stockholm(Glob), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
pub const BAVERN: Stopp = Stopp { djur: "baver", rigg: include_str!("../../../../avsnitt/127-bussen-till-stockholm/dockor/baver/baver-rigg.json"), hojd: 400., fot: BAVER_FOT, nos_x: 60., x: 1185.,
    kliv: SIM[0], kliv_d: 2.6, handling: Handling::Stockholm(Baver), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// kliv–kryp är här färjans resa: landskapet glider, bussen står stilla på däcket. repliker: 40, 41, 42, 43, 46, 47 (44 och 45 i bilden mellan öarna, se `ute`)
pub const FARJAN: Stopp = Stopp { djur: "farja", x: 1200., kryp: FARJERESA, handling: Handling::Stockholm(Farja), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };
const FARJERESA: f64 = 6200.;
/// koltrasten sjunger ensam så här länge i närbilden innan Malin säger 07
pub const SANG: f64 = 3.6;
const FAKTA: f64 = SANG + R07 + 0.5;

/// färjans tider: rampen fälls (från, till), bussen rullar ombord (från, till), inne på färjan, ut igen mellan öarna, in igen, framme vid nästa kaj, bussen rullar av (från, till)
pub(crate) struct Resa { pub u1: f64, pub ramp: [f64; 2], pub ombord: [f64; 2], pub u2: f64, pub m43: f64, pub u3: f64, pub m44: f64, pub m45: f64, pub u4: f64, pub framme: f64, pub av: [f64; 2] }
pub(crate) fn resa(t: &Tider) -> Resa {
    let u1 = t.vem + R40 + 3.; let ramp = [u1 + 0.35, u1 + 1.95]; let ombord = [t.handl, t.handl + 3.6]; let u2 = ombord[1] + 0.8; let m43 = u2 + 0.9; let u3 = m43 + R43 + 2.9;
    let m44 = u3 + 0.6; let m45 = m44 + R44 + 0.9; let u4 = m45 + R45 + 1.7; let framme = u4 + 3.0; let av = [framme + 0.5, framme + 4.]; Resa { u1, ramp, ombord, u2, m43, u3, m44, m45, u4, framme, av }
}
/// 0: ombordkörningen, 1: färjan mellan öarna, None = inne i bussen
pub(crate) fn utifran(tt: &Tider, t: f64) -> Option<usize> { let r = resa(tt); let t = t + 1e-3; if t >= r.u1 && t < r.u2 { Some(0) } else if t >= r.u3 && t < r.u4 { Some(1) } else { None } }
/// hur mycket bilden inne i bussen gungar på färjan (px, + nedåt): 4 s per gungning, tonas in när färjan lägger ut och ut innan den lägger till
pub(crate) fn gungning(tt: &Tider, t: f64) -> f64 { let r = resa(tt); 5. * (TAU * (t - r.u2) / 4.).sin() * mjuk((t - r.u2 - 0.2) / 1.5) * (1. - mjuk((t - r.framme + 1.2) / 1.6)) }

pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker;
    let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, if djur == Koltrast { FAKTA } else { 0. });
    match djur {
        Koltrast => { t.handl -= 0.3; t.m_handl = t.handl + 0.6; let a = t.m_handl + R08 + 1.1; narbild(&mut t, a, a, a, a + 0.5); }   // andra strofen under 08, sedan helbild
        Glob => { let a = t.m_handl + R14 + 1.1; let rad = a + 0.6; let b = rad + R15 + 0.8; narbild(&mut t, a, rad, b, b + 0.7); }   // närmare: det lilla huset bredvid och molnets skugga
        Baver => { let a = t.m_handl + R20 + 1.3; let rad = a + 0.5; let b = rad + R21 + 1.2; narbild(&mut t, a, rad, b, b + 0.4); let d = 2.15; t.hejda += d; t.tut += d; t.gas = t.gas.map(|v| v + d); t.aker += d; t.slut += d; }   // glider i vattnet och slår med svansen, sedan hej då
        Farja => {
            t.vem = 6.5; let u1 = t.vem + R40 + 3.; t.pop = u1 + 2.3; t.namn = t.pop + 0.5; t.handl = t.namn + R41 + 0.7; t.m_handl = t.handl + 0.6;
            let q = resa(&t); t.kliv = [q.u2 + 0.5, q.framme]; t.k2 = q.u2; t.harm = q.u2; t.m_harm = q.m43; t.k3 = q.u4; t.nick = q.framme;
            t.rull = q.av; t.rull_v = 1.6; t.hejda = q.av[1] + 0.9; t.tut = t.hejda + R46 + 0.6; t.gas = [t.tut + 0.1, t.tut + 1.6]; t.aker = t.tut + 0.7; t.slut = t.aker + R47 + 4.8;
        }
    }
    t
}
/// k2–k3 är närbilden med en sann sak om djuret (rad, från m_harm), som i Paris. Resten följer nicken
fn narbild(t: &mut Tider, a: f64, rad: f64, b: f64, nick: f64) { t.k2 = a; t.harm = a; t.m_harm = rad; t.k3 = b; let d = nick - t.nick; for v in [&mut t.nick, &mut t.hejda, &mut t.tut, &mut t.aker, &mut t.slut] { *v += d; } t.gas = t.gas.map(|v| v + d); }

/// dockans läge: vridningen per del (grader), en dels glid (riggens px), hela djurets vridning kring `kring`
#[derive(Default, Clone)]
pub struct Pose { pub v: Vec<(&'static str, f64)>, pub glid: Vec<(&'static str, [f64; 2])>, pub hel: f64, pub kring: [f64; 2] }
impl Pose {
    fn g(&self, d: &str) -> f64 { self.v.iter().filter(|x| x.0 == d).map(|x| x.1).sum() }
    fn dx(&self, d: &str) -> [f64; 2] { self.glid.iter().filter(|x| x.0 == d).fold([0., 0.], |a, x| [a[0] + x.1[0], a[1] + x.1[1]]) }
}
/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Koltrast => Pose { v: vec![("huvud", 2.5 * s(3.4, 0.)), ("stjart", 3. * s(2.6, 0.2)), ("vinge", 1. * s(2.8, 0.2))], glid: vec![("huvud", [0., 4. * s(2.8, 0.)]), ("ben-bort", [0., 24.])],   // bortre foten i höjd med den andra på grenen
            ..Default::default() },
        Baver => Pose { v: vec![("svans", 3. * s(3.2, 0.)), ("huvud", 1.4 * s(3.6, 0.1)), ("ora", 3. * s(3., 0.)), ("ora-bort", 3. * s(3., 0.12))], ..Default::default() },
        _ => Pose::default(),
    }
}
/// koltrasten sjunger, u 0–1: huvudet lyfts, bröstet spänns, näbben öppnas och stängs i tonernas takt
pub fn sjunger(p: &mut Pose, t: f64, u: f64) {
    let ton = 0.45 + 0.55 * ((TAU * 2.3 * t).sin() * (TAU * 0.83 * t + 1.).sin()).abs();
    p.v.push(("huvud", 17. * u)); p.hel += 5. * u; p.kring = KOLTRAST_HOFT; for d in ["ben", "ben-bort"] { p.v.push((d, -5. * u)); } p.v.push(("stjart", -7. * u + 2. * ton * u)); p.v.push(("nabb-upp", 9. * u * ton)); p.v.push(("nabb-ner", -24. * u * ton));
}
/// bävern simmar: benen paddlar under ytan, svansen styr
fn simmar(p: &mut Pose, t: f64, u: f64) { for (d, f) in [("ben-fram", 0.), ("ben-bak", 0.5), ("ben-fram-bort", 0.5), ("ben-bak-bort", 0.)] { p.v.push((d, 24. * u * (TAU * (t / 0.7 + f)).sin())); } p.v.push(("svans", 5. * u * (TAU * t / 1.4).sin())); }
/// bävern sitter på bakbenen och håller grenen i framtassarna, 0–1
pub fn sitter(p: &mut Pose, u: f64) { p.hel += SITT[0] * u; p.kring = BAVER_HOFT; for (d, v) in [("ben-bak", -SITT[0]), ("ben-bak-bort", -SITT[0]), ("ben-fram", SITT[1]), ("ben-fram-bort", SITT[1] + 8.), ("huvud", SITT[2]), ("svans", -SITT[0] + 2.)] { p.v.push((d, v * u)); } }
/// bakåtlutning, framtassarna, huvudet
const SITT: [f64; 3] = [30., 42., -26.];

/// bäverns väg: [börjar bakom stenen, slutar i vattnet till vänster], räknat från platsen där den gnager
const SIM: [f64; 2] = [440., -335.];
/// hällens mitt räknad från bävern, halva bredden, höjden över vattnet och vattenlinjen
const HALL_X: f64 = 55.;
const HALL_B: f64 = 235.;
const HALL_H: f64 = 118.;
pub const VATTEN: f64 = 782.;
/// så djupt under ytan fötterna är när bävern simmar
const DJUP: f64 = 74.;
/// fötternas höjd: på hällen, eller under ytan. x räknat från hällens mitt
fn botten(x: f64, k: f64) -> f64 {
    let u = (x / HALL_B + 1.) / 2.; let h = HALL.windows(2).find(|w| u >= w[0][0] && u <= w[1][0]).map(|w| w[0][1] + (w[1][1] - w[0][1]) * mjukt((u - w[0][0]) / (w[1][0] - w[0][0]))).unwrap_or(if u < 0. { 3.4 * u } else { 3.4 * (1. - u) });
    (VATTEN - HALL_H * k * h).min(VATTEN + DJUP * k)
}
fn mjukt(x: f64) -> f64 { x }

/// stoppens saker, x från djurets slutplats. 1: grenen, stammen den sitter på, och lövklungan som gömmer koltrasten
const GREN_Y: f64 = 470.;
/// 2: husen framför klotet, klotets höjd och fot
const HUS_H: f64 = 520.;
pub const GLOB_H: f64 = 430.;
const GLOB_Y: f64 = STRAND_Y - 13.;
/// 4: färjans sida när den glider in, däckets och räckets plats i rutan, och var däcket slutar till höger
const DACK_Y: f64 = 758.;
pub const DACK_SLUT: f64 = 1760.;
/// det som glider förbi på kajen före och efter stoppet: x från djurets slutplats, botten, höjd
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Koltrast => &[(LYKTA, -2594., 796., 540.), (BJORK, -956., 792., 610.), (LYKTA, -550., 796., 540.)],   // samma som utifrån (`ute_saker`), så att inget dyker upp eller försvinner när kameran går in i bussen (Sanna 27/12: "bg moved sudden")
        Glob => &[(BJORK, 640., 792., 610.), (LYKTA, 980., 796., 540.)],
        Baver => &[(LYKTA, -1420., 796., 540.)],
        Farja => &[(LYKTA, -8150., 796., 540.), (TALL, -7760., 792., 610.), (LYKTA, -7180., 796., 540.), (LYKTA, 1080., 796., 540.), (BJORK, 1480., 792., 600.), (LYKTA, 2020., 796., 540.), (TALL, 2420., 792., 610.)],
    }
}

impl StoppFilm {
    pub fn sth_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> { vagen(djur).iter().map(|v| (v.0.0, v.0.1, self.lag_x + v.1, v.2, v.3)).collect() }
    /// var riggens fot är (lagret), skalan och posen
    fn sth_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let nicka = bump(t, tt.nick, 0.9); let mut p = vila(djur, t);
        match djur {
            Koltrast => {
                // gömd bakom löven, två små hopp åt vänster längs grenen, sjunger i närbild
                let v = (2. * (t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])).clamp(0., 2.); let hel = v.floor().min(1.); let luft = ((v - hel - 0.12) / 0.62).clamp(0., 1.); let fram = (hel + mjuk(luft)) / 2.;
                let fas = v - hel; let huk = bump(fas, 0., 0.2) + 1.2 * bump(fas, 0.7, 0.3);   // tar sats och tar emot med böjda ben, fötterna stilla på grenen
                for d in ["kropp", "huvud", "vinge", "stjart"] { p.glid.push((d, [0., 20. * huk])); }
                let hopp = (PI * luft).sin(); p.v.push(("stjart", 10. * hopp)); p.v.push(("ben", 20. * hopp)); p.v.push(("ben-bort", 12. * hopp)); p.v.push(("vinge", -8. * hopp)); p.v.push(("huvud", -4. * hopp));
                let s1 = fonster(t, tt.fakta[0] + 0.35, tt.fakta[0] + 0.3 + SANG, 0.35); let s2 = fonster(t, tt.handl + 0.1, tt.k2 - 0.3, 0.35); sjunger(&mut p, t, s1.max(s2)); p.v.push(("huvud", -12. * nicka));
                let x = self.stopp.kliv * (1. - fram); ([self.lag_x + x, gren_y(x) - 30. * hopp], rs, p)
            }
            Baver => {
                let upp = mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0])); let ner = mjuk((t - tt.nick) / 1.5); let x = SIM[0] * (1. - upp) + SIM[1] * ner; let y = botten(x - HALL_X - 75. * (4. * ner).min(1.), 1.);   // nerför hällen är det framtassarna som följer stenen
                let vat = ((y - VATTEN) / DJUP).clamp(0., 1.); simmar(&mut p, t, vat); let ga = (1. - vat) * (fonster(t, tt.kliv[0], tt.kliv[1], 0.2) + fonster(t, tt.nick, tt.nick + 1.5, 0.2));
                for (d, f) in [("ben-fram", 0.), ("ben-bak", 0.5), ("ben-fram-bort", 0.5), ("ben-bak-bort", 0.)] { p.v.push((d, 15. * ga * (TAU * (x / 110. + f)).sin())); }
                let sitt = fonster(t, tt.namn + 0.1, tt.nick - 0.1, 0.55); sitter(&mut p, sitt); let gnag = fonster(t, tt.handl, tt.k3 - 0.2, 0.25); p.v.push(("huvud", 2.2 * gnag * (TAU * 3.1 * t).sin()));
                // lutar uppför och nerför hällen, och svansen slår i ytan
                let lut = (botten(x - HALL_X + 60., 1.) - botten(x - HALL_X - 60., 1.)) / 120.; p.hel += lut.atan().to_degrees() * 0.7 * (1. - sitt) * (1. - vat * 0.6); if sitt < 0.01 { p.kring = BAVER_FOT; }
                let slag_ = bump(t, tt.nick + 1.6, 0.75) * 48. - bump(t, tt.nick + 2.3, 0.3) * 6.; p.v.push(("svans", -slag_)); p.v.push(("huvud", -6. * bump(t, tt.nick + 2.5, 0.9)));
                ([self.lag_x + x, y + 14. * (1. - vat) + 5. * vat * (TAU * t / 1.6).sin()], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn sth_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.sth_lage(djur, t); if matches!(djur, Glob | Farja) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn sth_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // rutans tid avrundas nedåt: utan marginalen blir första rutan efter ett klipp den gamla kameran
        let tt = &self.t; let hel = ([960., 540.], 1.);
        if djur == Farja { return if t >= tt.vem - 0.25 && t < resa(tt).u1 { (Prov::i_bild([1130., 600.]), 1.9) } else { hel }; }   // raka klipp
        // koltrasten sjunger i närbild
        if (tt.fakta[0] - 0.2..tt.k2).contains(&t) { return (self.sth_px(djur, tt.pop + 1., [self.stopp.fot[0] - 40., self.stopp.fot[1] - 278.]), 2.7); }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if t < tt.k2 {
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let del = Prov::i_bild(match djur { Koltrast => [1230., 400.], Baver => [1500., 700.], _ => [1080., 330.] });
            return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], 2.1_f64.powf(1. - u));
        }
        if djur == Baver { (self.sth_px(djur, tt.k2, BAVER_NARA), 2.7) } else { (self.sth_px(djur, tt.k2, [70., GLOB_Y - 0.44 * GLOB_H]), 1.75) }
    }
    /// dockan i riggens px, som pa_docka. `gren`: bävern har grenen i munnen
    fn sth_docka<'a>(&self, l: &Lage, p: &Pose, id: &str, gren: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let vr = |d: &str| { let g = p.dx(d); format!("translate({:.2} {:.2}) rotate({:.2} {} {})", g[0], g[1], p.g(d), self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])) };
        let tr = |d: &str| format!("{} {}", self.rigg["kopplad"][d].as_str().map(|k| vr(k)).unwrap_or_default(), vr(d));
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| (d, tr(d))).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("stockholm-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        // ytterkanten: varje dels vita siluett ligger bakom hela djuret, och delarna själva har ingen vit kant. Då syns ingen vit linje inne i djuret, i någon pose (Sanna 27/12)
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        // grenen bävern gnager på ligger mellan den bortre tassen och huvudet
        let gnag = || -> Svgr<'a> { if !gren { return Svgr::empty(); } let (b, m) = (560., BAVER_MUN); ctx.get_image(GNAGGREN.0).map(|im| fframes::svgr!(<g transform={vr("huvud")}><image transform={format!("translate({} {}) rotate(-14)", m[0], m[1])} href={im.href()} x={-0.56 * b} y={-0.22 * b / GNAGGREN.1} width={b} height={b / GNAGGREN.1} preserveAspectRatio="none" /></g>)).into() };
        for (i, (d, tr)) in lager.iter().enumerate() {
            if *d == "ben-fram" { ut.push(gnag()); }
            if i > 0 { let mid = format!("{id}{i}");
                ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, ""));
            if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn sth_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, gren: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.sth_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &format!("fri-{}", self.stopp.djur), gren, ctx) }

    pub(crate) fn sth_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s);
        if !(-4600. ..12000.).contains(&x0) { return Svgr::empty(); }
        let mut vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.sth_lage(djur, t); let x = q[0] - s;
        let mut l = self.lage(t); l.gul[1] = if djur == Koltrast { 12. } else { 15. } / rs; if t > tt.fakta[0] - 0.2 { l.gul[0] = -1.; }
        let syns = (-900. ..2600.).contains(&x); let id = format!("sth-{}", self.stopp.djur);
        let docka = |l: &Lage, gren: bool| if !syns { Svgr::empty() } else { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.5 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.sth_docka(l, &p, &id, gren, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, ctx);
        let scen = match djur {
            Koltrast => {
                let gw = 760.; let gh = gw / GREN.1; let gren = ctx.get_image(GREN.0).map(|im| fframes::svgr!(<image href={im.href()} x={x0 + GREN_X} y={GREN_Y - GREN_TOPP * gh} width={gw} height={gh} preserveAspectRatio="none" />));
                fframes::svgr!(<g>{i(PARK, 60., 872., 178.)}{i(BJORK, 480., 792., 900.)}{Svgr::from(gren)}{fotskugga(x, gren_y(q[0] - self.lag_x) + 3., rs)}{docka(&l, false)}{i(LOV, 425., GREN_Y + 62., 250.)}{if (-900. ..2600.).contains(&(x0 + KIOSK_X)) { kiosken("sth-kafe", vinka(t, (0..450).map(|i| i as f64 * 0.1).find(|&u| self.lag_x - self.s(u) + KIOSK_X < 1400.).unwrap_or(1e6)), x0 + KIOSK_X, 792., 560., false, false, true, ctx) } else { Svgr::empty() }}{i(TUVA, 250., 826., 70.)}</g>)
            }
            Glob => {
                let g = t - tt.pop; let k = 1. + 0.04 * bump(t, tt.pop, 0.45); let xg = glob_x(s); let bild = |liten| globen(xg, GLOB_Y, GLOB_H, liten, ctx);
                let gul = if (0. ..2.6).contains(&g) { gulkrita::kontur(&id, vec![bild(false)], g, 15., [xg, GLOB_Y - GLOB_H / 2.], [xg - 0.6 * GLOB_H, GLOB_Y - GLOB_H - 40., 1.2 * GLOB_H, GLOB_H + 80.]) } else { Svgr::empty() };
                // klotet ritas i `stad`. När det ploppar ritas det igen med sin kontur, och stranden framför det
                let pop = if (0. ..2.6).contains(&g) { fframes::svgr!(<g><g transform={format!("translate({xg:.1} {GLOB_Y}) scale({k:.4}) translate({:.1} {:.1})", -xg, -GLOB_Y)}>{gul}{bild(false)}</g><g transform="translate(0 -40)">{stranden(s, ctx)}</g></g>) } else { Svgr::empty() };
                // molnets skugga glider över klotet i närbilden, bara på klotet
                let m = (t - tt.k2 + 0.4) / (tt.k3 - tt.k2 + 0.8); let r = 0.5 * GLOB_H; let moln = if (0. ..1.).contains(&m) { let mx = xg - 1.9 * r + 3.8 * r * m; fframes::svgr!(<g><clipPath id="sth-klot"><circle cx={xg} cy={GLOB_Y - 0.5 * GLOB_H} r={0.97 * r} /></clipPath><g clip-path="url(#sth-klot)" opacity="0.13"><g filter="url(#sth-mjuk)"><ellipse cx={mx} cy={GLOB_Y - 0.62 * GLOB_H} rx={0.62 * r} ry={0.34 * r} fill="#3C5C78" /><ellipse cx={mx + 0.42 * r} cy={GLOB_Y - 0.5 * GLOB_H} rx={0.5 * r} ry={0.28 * r} fill="#3C5C78" /></g></g></g>) } else { Svgr::empty() };
                let sken = |a: f64| crate::paris_vag::glimt(xg - 0.2 * GLOB_H, GLOB_Y - 0.8 * GLOB_H, 74., t - a);
                fframes::svgr!(<g><filter id="sth-mjuk" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="30" /></filter>{pop}{moln}{sken(tt.handl + 0.3)}{sken(tt.nick)}{crate::paris_vag::glimt(xg + 0.06 * GLOB_H, GLOB_Y - 0.88 * GLOB_H, 74., t - tt.vem - 1.4)}{std::mem::take(&mut vag)}
                    {i(GATA, -HUS_UT - HUS_H * GATA.1 * 0.5, 772., HUS_H)}{i(GATA, -HUS_UT - HUS_H * GATA.1 * 1.5 + 36., 772., HUS_H)}</g>)
            }
            Baver => {
                l.bl = l.bl.min(1. - fonster(t, tt.nick + 2.5, tt.nick + 3.1, 0.15)); let xh = x0 + HALL_X;
                let gren = t > tt.kliv[0] - 1. && t < tt.nick + 0.1;
                // vattnet döljer det som är under ytan; ovanför hällen syns hela djuret
                let vat = ((q[1] - VATTEN) / DJUP).clamp(0., 1.); let ring = if vat > 0.05 && syns { let v = TAU * t / 1.6; let ko = |rx: f64, a: f64| fframes::svgr!(<ellipse cx={x + 12.} cy={VATTEN + 5.} rx={rx} ry={0.055 * rx} fill="none" stroke="#E8F7FB" stroke-width="5" opacity={a * vat} />); fframes::svgr!(<g>{ko(150. + 8. * v.sin(), 0.75)}{ko(196. + 10. * (v - 0.8).sin(), 0.35)}</g>) } else { Svgr::empty() };
                let klipp = fframes::svgr!(<clipPath id="sth-yta"><path d={format!("M-900 -900H2700V{:.1}H-900Z", VATTEN + 5.)} /></clipPath>);
                fframes::svgr!(<g>{i(HYDDA, -980., 800., 250.)}{klipp}{i(BJORKLUT, 545., 772., 720.)}
                    {hallen(xh, ctx)}<g clip-path="url(#sth-yta)">{if gren || t > tt.kliv[0] - 9. { docka(&l, gren && t > tt.kliv[0] + 0.1) } else { Svgr::empty() }}</g>{ring}{plask(t - tt.nick - 2.2, x + 130., VATTEN)}{i(KULLE, 415., 838., 215.)}{i(HALLEN2, 705., 850., 160.)}</g>)
            }
            Farja => {
                let r = resa(tt); let hem = self.stopp.x - self.lag_x;   // lagrets x → fönstrets när färjan ligger vid kajen
                let _ = hem; let kant = avgang() - s; let in_ = (1. - mjuk((t - 3.9) / 2.2)) * 1500.;
                let sida = if t < r.u2 - 1e-3 { sidan(kant + 8. + in_, 2.5 * (TAU * t / 4.).sin(), ctx) } else { Svgr::empty() };
                let av = self.s(t) - self.s(r.framme); let av = if t > r.framme { av } else { 0. }; let dack = if t >= r.u2 - 1e-3 { dacket(DACK_SLUT - av, ctx) } else { Svgr::empty() };
                fframes::svgr!(<g>{sida}{dack}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// kiosken där bullarna säljs, x från koltrasten: den glider förbi när bussen åker vidare, med kafémannen bakom disken (Sanna 28/12: "food in kiosk with cafe man or woman")
const KIOSK_X: f64 = 975.;
/// kioskens bild är KH px hög. Luckan: vänster, topp, höger, disken. Personen: vänster, topp, skala. DISK: disken i delar av höjden från marken
const KH: f64 = 1367.;
const KLUCKA: [f64; 4] = [239., 551., 887., 1024.];
const KPERSON: [f64; 3] = [232., 520., 0.5];
pub const DISK: f64 = (KH - 1034.) / KH;
/// kafépersonens klocka: vinkar en enda gång, från `a` (Sanna 28/12: "just wave once when in view")
pub fn vinka(t: f64, a: f64) -> f64 { (t - a).clamp(0., 5.95) }
/// kiosken med foten på (x, y). rod: den röda, där kvinnan säljer dalahästar. mat: fatet med bullar på disken (i slutet ritas maten för sig, med sin kontur)
#[allow(clippy::too_many_arguments)]
pub fn kiosken<'a>(id: &str, t: f64, x: f64, y: f64, h: f64, rod: bool, liten: bool, mat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let b = if rod { KIOSK_ROD } else if liten { KIOSK_LITEN } else { KIOSK }; let k = h / KH; let person = if rod { None } else { Some(crate::tokyo_matt::KAFEMAN) };
    fframes::svgr!(<g>{stall(t, b, x, y, h, false, ctx)}<g transform={format!("translate({:.2} {:.2}) scale({k:.5})", x - h * b.1 / 2., y - h)}>{crate::kopenhamn::kvinnan_av(person, id, t, KLUCKA, KPERSON, liten, ctx)}</g>
        {if mat { stall(t, BULLFAT, x + 170. * k, y - DISK * h, 128. * k, false, ctx) } else { Svgr::empty() }}</g>)
}
/// klotet står på andra sidan vattnet: så fort glider det, och så långt till vänster om klotet slutar husraden framför när bussen har stannat
const GLOB_FART: f64 = 0.23;
/// efter stoppet: nästan som husen, så att klotet står kvar i staden och har åkt ur fönstret innan bävern (annars syns det som en gloria bakom nallens huvud)
const GLOB_BORT: f64 = 0.44;
const HUS_UT: f64 = 300.;
/// grenens överkant där koltrasten står, x från slutplatsen
const GREN_X: f64 = -270.;
fn gren_y(x: f64) -> f64 { GREN_Y + GREN_LUT * x }
/// Globen med foten på (x, botten)
pub fn globen<'a>(x: f64, botten: f64, h: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (fil, bh) = if liten { GLOB_LITEN } else { GLOB }; ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - h * bh / 2.} y={botten - h} width={h * bh} height={h} preserveAspectRatio="none" />)).into() }
/// skuggan under koltrastens två fötter på grenen, (x, y) = foten
pub fn fotskugga<'a>(x: f64, y: f64, rs: f64) -> Svgr<'a> { fframes::svgr!(<g>{[-66., 16.].iter().map(|d| fframes::svgr!(<ellipse cx={x + d * rs} cy={y + 20. * rs} rx={82. * rs} ry={26. * rs} fill="#6B5A4A" opacity="0.2" />)).collect::<Vec<_>>()}</g>) }
/// bäverns häll med vattenlinjen på VATTEN
fn hallen<'a>(x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let (w, h) = (2. * HALL_B, HALL_H / STRAND_TOPP); fframes::svgr!(<g><ellipse cx={x} cy={VATTEN + 10.} rx={1.06 * HALL_B} ry="22" fill="#2F6E8C" opacity="0.25" />{Svgr::from(ctx.get_image(STRAND.0).map(|im| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={VATTEN - HALL_H} width={w} height={h} preserveAspectRatio="none" />)))}<ellipse cx={x} cy={VATTEN + 26.} rx={0.94 * HALL_B} ry="9" fill="none" stroke="#E8F7FB" stroke-width="5" opacity="0.45" /></g>) }
/// svansen slår i ytan: några stora droppar upp och två ringar ut. Lågt, inget når bussrutan
pub fn plask<'a>(u: f64, x: f64, y: f64) -> Svgr<'a> {
    if !(0. ..1.5).contains(&u) { return Svgr::empty(); }
    let d: Vec<Svgr<'a>> = (0..9).filter_map(|i| { let f = i as f64 - 4.; let l = 0.55 + 0.05 * (f * 1.7).sin().abs() * 4.; let v = u / l; if v >= 1. { return None; } Some(crate::droppe(x + 26. * f * (0.4 + v), y - (110. - 13. * f.abs()) * (PI * v).sin() - 6., 11. - 0.8 * f.abs(), 1.15, 0.95)) }).collect();
    let r: Vec<Svgr<'a>> = [0., 0.25].iter().filter_map(|a| { let v = (u - a) / 1.2; if !(0. ..1.).contains(&v) { return None; } Some(fframes::svgr!(<ellipse cx={x} cy={y + 4.} rx={50. + 130. * v} ry={8. + 12. * v} fill="none" stroke="#E8F7FB" stroke-width="6" opacity={0.85 * (1. - v)} />)) }).collect();
    fframes::svgr!(<g>{r}{d}</g>)
}
/// färjans gula sida med räcket, sedd från bussfönstret: vänstra änden på x
fn sidan<'a>(x: f64, gung: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let h = 420.; let w = h * SIDA.1; if x > 1700. { return Svgr::empty(); }
    fframes::svgr!(<g><rect x={x + 6.} y="806" width="3000" height="40" rx="20" fill="#2F6E8C" opacity="0.3" />{[0., w - 40.].iter().filter_map(|dx| ctx.get_image(SIDA.0).map(|im| fframes::svgr!(<image href={im.href()} x={x + dx} y={400. + gung} width={w} height={h} preserveAspectRatio="none" />))).collect::<Vec<_>>()}</g>) }
/// däcket och räcket utanför fönstret när bussen står på färjan. Däcket slutar vid x till höger
fn dacket<'a>(x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let h = 170.; let w = h * RACKE.1; if x < -2300. { return Svgr::empty(); }
    fframes::svgr!(<g><rect x={x - 3600.} y={DACK_Y - 2.} width="3600" height="140" rx="10" fill="#C9CBCB" /><rect x={x - 3600.} y={DACK_Y - 4.} width="3600" height="12" rx="6" fill="#DDDEDB" /><rect x={x - 3600.} y={DACK_Y + 8.} width="3600" height="26" fill="url(#pner)" opacity="0.6" />
        {(0..5).filter_map(|i| ctx.get_image(RACKE.0).map(|im| fframes::svgr!(<image href={im.href()} x={x - 16. - (i as f64 + 1.) * (w - 14.)} y={DACK_Y + 10. - h} width={w} height={h} preserveAspectRatio="none" />))).collect::<Vec<_>>()}</g>) }
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("stockholm-rutor.json")).expect("stockholm-rutor.json"));

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn sth_skarven_inte_i_mitten() { let mut ok = true; for f in crate::stockholm_vag::stoppen() { let x = (-(f.s(f.t.pop) * 0.15 + BG_FAS)).rem_euclid(1640.); eprintln!("{} skarv {x:.0} lag_x {:.0} s {:.0}", f.stopp.djur, f.lag_x, f.s(f.t.slut)); ok &= (x - 820.).abs() > 250.; } assert!(ok, "BG_FAS"); }
    #[test]
    fn sth_tiderna_gar_framat() {
        for (d, s) in [(Koltrast, KOLTRASTEN), (Glob, GLOBENS), (Baver, BAVERN)] {
            let t = tider(d, &s); let rad = [t.k1, t.vem, t.kliv[0], t.kliv[1], t.pop, t.namn, t.handl, t.m_handl, t.k2, t.harm, t.m_harm, t.k3, t.nick, t.hejda, t.tut, t.aker, t.slut];
            assert!(rad.windows(2).all(|w| w[0] <= w[1]), "{} {rad:?}", s.djur);
        }
        let t = tider(Farja, &FARJAN); let r = resa(&t); let rad = [t.k1, t.vem, r.u1, r.ramp[0], r.ramp[1], t.pop, t.namn, t.handl, t.m_handl, r.ombord[1], r.u2, r.m43, r.u3, r.m44, r.m45, r.u4, r.framme, r.av[0], r.av[1], t.hejda, t.tut, t.aker, t.slut];
        assert!(rad.windows(2).all(|w| w[0] <= w[1]), "{rad:?}"); assert!(t.m_handl + R42 < r.u2 && r.m43 + R43 < r.u3 && r.ramp[1] <= r.ombord[0]);
        // gungningen: högst 6 px
        assert!((0..2000).all(|i| gungning(&t, i as f64 * 0.03).abs() <= 6.));
    }
}
