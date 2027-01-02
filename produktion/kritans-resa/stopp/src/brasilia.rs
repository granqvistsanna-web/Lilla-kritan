//! 131 Bussen till Brasilia: de fyra stoppen (tukanen, katedralen, bron, kapybaran). Som berlin.rs: egen plats bredvid, inget i de andra resorna ändras.
//! Dockorna: avsnitt/131-bussen-till-brasilia/dockor/bygg.py, lagren och måtten: ../klipp-brasilia.py. Alla mått i fönstrets px (1640 × 923, 830 syns). Grader som i SVG: + = medurs.
//! Marken har djup som i Berlin: `pp(y)` är hur fort en punkt på höjden y glider (1 vid djuren). Katedralens och brons klipp utifrån ritas av brasilia_vag.rs.
use crate::{brasilia_matt::*, brasilia_rader::*, bump, fonster, gulkrita, mjuk, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, Tider};
use crate::{kopenhamn::krus, paris::{defs, mul, narbild, pa, senare, skugga, slag, vind, vrid, Pose, MARKEN}, paris_matt::Bild};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq)]
pub enum Djur { Tukan, Katedral, Bro, Kapybara }
use Djur::*;

pub const BRASILIA: Land = Land { bakgrund: "brasilia.jpg", nara: Some(("", 1.)), saker: &[(BUSKE.0, BUSKE.1, 0.001, 0.)], liv: Some((landet, liv_sak)) };   // mellanlagrets saker osynligt små, som paris.rs
/// bakgrundens skarv: 250 px eller mer från fönstrets mitt vid stoppen (testet räknar)
pub const BG_FAS: f64 = 465.;

// ---- landet: samma i fönstret, vägen in och fikapausen, räknat ur hur långt bussen kört ----
/// hur fort marken glider på höjden y: 0,15 vid horisonten, 1 vid djuren
fn pp(y: f64) -> f64 { 0.15 + 0.85 * (y - HORISONT) / (MARKEN - HORISONT) }
/// x i bild för en punkt på marken, `xw` = platsen räknad vid djurens linje
fn mark_x(xw: f64, y: f64, s: f64) -> f64 { 820. + (xw - s - 820.) * pp(y) }
pub(crate) fn lagen() -> &'static [f64; 4] { static L: std::sync::OnceLock<[f64; 4]> = std::sync::OnceLock::new(); L.get_or_init(|| crate::brasilia_vag::stoppen().map(|f| f.lag_x)) }
/// de låga vita husen: foten och höjden
const HUS_Y: f64 = 716.;
const HUS_H: f64 = 300.;
/// husraden slutar så här långt efter tukanen (vid djurens linje)
const HUS_SLUT: f64 = 1620.;
/// kiosken med ostbröden: från tukanen, foten, höjden. Efter tukanen, så att den aldrig står bakom bussen i första bilden, i samma djup som gatans träd (Sanna 28/12)
const KIOSKEN: [f64; 3] = [1290., 752., 470.];
/// kafékvinnan vinkar en gång: börjar när kiosken kommer in i fönstret, klockan räknas på hur långt den glidit (px från x, px/s)
const VINKAR: [f64; 2] = [1750., 261.];
/// sjön börjar så här långt före bron, och når fram till hit
const SJO_FRAN: f64 = -1150.;
pub const STRAND: f64 = 762.;
/// mangoträden och de två gula träden längs gatan: från tukanen, foten, höjden, vilket
const GATUTRAD: [(f64, f64, f64, u8); 9] = [(-4300., 752., 440., 0), (-3560., 752., 450., 1), (-2900., 752., 460., 0), (-2230., 752., 440., 0), (-1900., 752., 470., 1), (-840., 752., 450., 0), (-330., 752., 420., 0), (870., 752., 450., 0), (1710., 752., 460., 1)];
/// fönstret ger bakgrundens läge modulo 3280 (två plattor), och resan är längre än så strax efter kapybaran: räkna vidare, annars hoppar landet tillbaka till husraden
fn landet<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { land(t, if bx > 0. && bx < BG_FAS - 20. { bx + 3280. } else { bx }, 0., ctx) }
/// allt bakom djuren, i bildens px. bx: hur långt bakgrunden glidit. upp: så mycket längre bort husen står (vägen in utifrån)
pub fn land<'a>(t: f64, bx: f64, upp: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let s = (bx - BG_FAS) / 0.15; let l = lagen(); let hy = HUS_Y - upp;
    // små vita hus i dis långt bort. Aldrig där sjön ligger: inga hus får se ut att stå på vattnet (Sanna 27/12, 127). Husen räknas bort hela vägen, så att de inte försvinner i bild
    let langt: Vec<Svgr<'a>> = [(180_f64, 1_f64), (1290., 0.85), (2380., 1.1)].iter().flat_map(|&(start, k)| { let x = (start - bx).rem_euclid(3280.); [x, x - 3280.].into_iter().map(move |x| (x, 46. * k)) })
        .filter(|&(x, _)| mark_x(l[2] + SJO_FRAN, HORISONT + 9., (bx + x - 820. - BG_FAS) / 0.15) > 1500.).map(|(x, h)| bild(HUS_LANGT, x, HORISONT + 5., h, false, ctx)).collect();
    // husraden: om och om igen fram till strax efter tukanen, på en ljus trottoar
    let w = HUS_H * HUS.1; let slut = mark_x(l[0] + HUS_SLUT, HUS_Y, s); let rad: Vec<Svgr<'a>> = (0..9).filter_map(|i| { let x = slut - w - (w - 30.) * i as f64; if !(-w - 20. ..2700.).contains(&x) { return None; }
        ctx.get_image(HUS.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={hy - HUS_H} width={w} height={HUS_H} preserveAspectRatio="none" />)) }).collect();
    // den bortre raden: högre och lite i dis, spegelvänd och en halv rad förskjuten, så att taken sticker upp mellan husen framför (Sanna 28/12: en riktig stad på två djup)
    let (bh, by) = (1.2 * HUS_H, HUS_Y - 16.); let bw = bh * HUS_BAK.1; let bslut = mark_x(l[0] + HUS_SLUT - 330., by, s); let bak: Vec<Svgr<'a>> = (0..9).filter_map(|i| { let x = bslut - (bw - 37.) * (i as f64 + 1.); if !(-bw - 20. ..2700.).contains(&x) { return None; }
        ctx.get_image(HUS_BAK.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={by - upp - bh} width={bw} height={bh} preserveAspectRatio="none" />)) }).collect();
    let trott = if slut < -40. { Svgr::empty() } else { let b = slut + 30. + 900.; fframes::svgr!(<g><rect x="-900" y={hy - 4.} width={b} height="24" rx="6" fill="#EFE3D2" /><rect x="-900" y={hy + 14.} width={b} height="7" rx="3" fill="#CDB49C" /><rect x="-900" y={hy - 3.} width={b} height="16" fill="url(#pner)" opacity="0.6" /><rect x="-900" y={hy + 21.} width={b} height="13" fill="url(#pner)" opacity="0.6" /></g>) };
    let kx = mark_x(l[0] + KIOSKEN[0], KIOSKEN[1], s);
    let trad: Vec<Svgr<'a>> = GATUTRAD.iter().map(|&(dx, y, h, v)| stall(t, [MANGOTRAD, GULTRAD][v as usize], mark_x(l[0] + dx, y, s), y - 0.8 * upp, h, dx.rem_euclid(140.) < 70., ctx)).collect();
    fframes::svgr!(<g>{defs()}{ldefs()}{moln(t, s, ctx)}{langt}{sjo(t, s)}{bak}{trott}{rad}{trad}{kiosken("br-kiosk", ((VINKAR[0] - kx) / VINKAR[1]).clamp(0., 5.99), kx, KIOSKEN[1] - 0.8 * upp, KIOSKEN[2], true, ctx)}{vagen_fram()}</g>)
}
fn ldefs<'a>() -> Svgr<'a> { fframes::svgr!(<g><linearGradient id="lsjo" gradientUnits="userSpaceOnUse" x1="0" y1={HORISONT} x2="0" y2={STRAND}><stop offset="0" stop-color="#A9DBEF" /><stop offset="0.4" stop-color="#74C0E4" /><stop offset="1" stop-color="#4FA8D8" /></linearGradient>
    <radialGradient id="lsol"><stop offset="0" stop-color="#FFF3B8" stop-opacity="0.95" /><stop offset="0.42" stop-color="#FFEFA6" stop-opacity="0.55" /><stop offset="1" stop-color="#FFEFA6" stop-opacity="0" /></radialGradient></g>) }
/// vita moln som driver sakta, långt bort
fn moln<'a>(t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let m: Vec<Svgr<'a>> = [(300., 190., 92., MOLN1), (1090., 120., 66., MOLN2), (1700., 250., 58., MOLN3), (2330., 140., 100., MOLN1), (3010., 215., 70., MOLN2)].iter().map(|&(x, y, h, b)| bild(b, (x - 0.05 * s - 3. * t).rem_euclid(3500.) - 700., y + h, h, false, ctx)).collect();
    fframes::svgr!(<g>{m}</g>)
}
/// sjön: en stor blank yta med djup, en ljus sandkant närmast oss, och lugna krusningar
fn sjo<'a>(t: f64, s: f64) -> Svgr<'a> {
    let l = lagen(); let x = |y: f64| mark_x(l[2] + SJO_FRAN, y, s).max(-900.); let y0 = HORISONT + 9.; if x(y0) > 2500. { return Svgr::empty(); }
    // stranden: kanten börjar långt bort till vänster, rundar hörnet och följer vägen
    let kant = |dy: f64| { let (a, b) = (x(STRAND) + dy, x(700.)); let r = 240.; let mut d = format!("M{:.1} {y0} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1}", x(y0) - dy, x(660.) - 0.6 * dy, 652. + dy, b - 60. - dy, STRAND + dy, (a + r).max(-880.), STRAND + dy);
        let n = 24; let (p, q) = ((a + r).max(-880.), 2700.); if q > p { for i in 1..=n { let xx = p + (q - p) * i as f64 / n as f64; let v = xx + s; d += &format!(" L{xx:.1} {:.1}", STRAND + dy + 3.5 * mjuk(i as f64 / 3.) * ((v / 210.).sin() + 0.6 * (v / 97.).sin())); } } d + &format!(" L2700 {y0} Z") };
    fframes::svgr!(<g><path d={kant(17.)} fill="#F0D9AE" /><path d={kant(7.)} fill="#E2C592" opacity="0.7" /><path d={kant(0.)} fill="url(#lsjo)" /><clipPath id="sjoyta"><path d={kant(-3.)} /></clipPath><g clip-path="url(#sjoyta)">{krus(t, s, HORISONT + 24., STRAND - 6., 1640., 0.9)}</g></g>)
}
/// vägen bussen kör på, närmast oss: syns i helbilden utifrån
fn vagen_fram<'a>() -> Svgr<'a> { fframes::svgr!(<g><rect x="-900" y="829" width="4300" height="171" fill="#D9CBB9" /><rect x="-900" y="829" width="4300" height="9" fill="#EFE4D3" /></g>) }
/// kioskens lucka (vänster, topp, höger, disken) och kafékvinnans mitt, i delar av bilden, och hur stor hon är mot kioskens höjd
const LUCKA: [f64; 4] = [0.157, 0.300, 0.852, 0.671];
const KVINNAN: [f64; 2] = [0.35, 0.00078];
/// var maten står på disken (x, disken) och korgens höjd mot kioskens
pub(crate) const PA_DISKEN: [f64; 3] = [0.70, 0.708, 0.17];
/// kiosken där kafékvinnan säljer ostbröden (Sanna 28/12), med foten på (x, y). t: hennes klocka, 0–6 s är en vinkning. mat: korgen med bröd på disken. Som washington::kiosken: hon är ritad i Köpenhamns bageri, disken på 1106 av 1341
pub(crate) fn kiosken<'a>(id: &str, t: f64, x: f64, y: f64, h: f64, mat: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * KIOSK.1; if !(-300. - w..2500. + w).contains(&x) { return Svgr::empty(); } let p = |a: f64, b: f64| (x + (a - 0.5) * w, y - (1. - b) * h); let [v, topp, ho, disk] = LUCKA;
    let k = KVINNAN[1] * h; let (mx, dy) = p(KVINNAN[0], disk); let ((x0, y0), (x1, _)) = (p(v, topp), p(ho, topp)); let [bx, by, bh] = PA_DISKEN; let (px, py) = p(bx, by);
    let hon = crate::kopenhamn::i_fonstret_med(id, t, mx + 126. * k, dy + 235. * k, 1341. * k, false, false, ctx);
    let korg = if mat { fframes::svgr!(<g><ellipse cx={px} cy={py - 2.} rx={0.42 * bh * h * KORG.1} ry={0.012 * h} fill="#7A4A18" opacity="0.35" />{bild(KORG, px, py, bh * h, false, ctx)}</g>) } else { Svgr::empty() };
    fframes::svgr!(<g>{stall(t, KIOSK, x, y, h, false, ctx)}<clipPath id={format!("{id}-lucka")}><rect x={x0} y={y0} width={x1 - x0} height={dy - y0} /></clipPath><g clip-path={format!("url(#{id}-lucka)")}>{hon}</g>{korg}</g>)
}
/// (graderna i vinden, markskuggans halva bredd i delar av bildens bredd)
fn liv(fil: &str) -> (f64, f64) { if fil.contains("trad") || fil.contains("palm") { (0.7, 0.17) } else if fil.contains("gras") || fil.contains("vass") { (1.3, 0.42) } else if fil.contains("buske") { (0.3, 0.46) } else { (0., 0.46) } }
pub fn liv_sak<'a>(t: f64, bild: (&'static str, f64), [x, botten, h]: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stall(t, bild, x, botten, h, false, ctx) }
/// en bild med mitten nertill på (x, y)
pub fn bild<'a>((fil, bh): Bild, x: f64, y: f64, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let w = h * bh; if h < 2. || !(-w..2700. + w).contains(&x) { return Svgr::empty(); }
    ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {y:.1}) scale({} 1)", if vand { -1 } else { 1 })} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />)).into() }
/// en sak i marken med mitten nertill på (x, botten): slagskugga, kontaktskugga, och vajar kring foten
pub fn stall<'a>(t: f64, (fil, bh): Bild, x: f64, botten: f64, h: f64, vand: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { stall_lut(t, (fil, bh), x, botten, h, vand, 0., ctx) }
#[allow(clippy::too_many_arguments)]
pub fn stall_lut<'a>(t: f64, (fil, bh): Bild, x: f64, botten: f64, h: f64, vand: bool, extra: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * bh; if h < 2. || !(-300. - w..2500. + w).contains(&x) { return Svgr::empty(); }
    let (v, sk) = liv(fil); let lut = v * vind(t, 0.37 * h) + extra; let sp = if vand { -1 } else { 1 };
    let b = |tr: String| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("{tr}skewX({lut:.3}) scale({sp} 1)")} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />)).into() };
    fframes::svgr!(<g>{slag(x, botten - 3., [0.4, 0.13], b(String::new()))}{skugga(x, botten - 2., sk * w, 1.)}{b(format!("translate({x:.1} {botten:.1}) "))}</g>)
}

// ---- stoppen ----
const GRUND: Stopp = Stopp { djur: "", spegel: false, rigg: "{}", rigg_h: 1000., fot: [0., 0.], nos_x: 0., hojd: 600., x: 0., del: [0., 0.], kliv: 0., kliv_d: 2.4, kryp: 30.,
    saker: &[], hela: &[], nyckel: "", gom_huvud: 0., forst: None, handling: Handling::Brasilia(Tukan), harmning: Harmning::Gungar, avsked: Avsked::Nick, ljud: [("", 0.); 5], repliker: [("", 0.); 6] };
/// tukanen: x är där den står på grenen när den hoppat fram, bladen ligger `kliv` till höger
pub const TUKANEN: Stopp = Stopp { djur: "tukan", rigg: include_str!("../../../../avsnitt/131-bussen-till-brasilia/dockor/tukan/tukan-rigg.json"), hojd: 390., fot: TUKAN_FOT, nos_x: 60., x: 1060.,
    kliv: 235., kliv_d: 1.9, repliker: [("", R05), ("", R06), ("", R07), ("", R08), ("", R10), ("", R11)], ..GRUND };
/// katedralen: x är mitten, bussen rullar `kryp` px i gisspausen, och träden framför glider undan
pub const KATEDRALEN: Stopp = Stopp { djur: "katedral", x: 1030., kliv_d: 3.0, kryp: 820., handling: Handling::Brasilia(Katedral), repliker: [("", R12), ("", R13), ("", R14), ("", R15), ("", R16), ("", R17)], ..GRUND };
/// bron: x är den första bågens mitt när bron poppar
pub const BRON: Stopp = Stopp { djur: "bro", x: 1180., kliv_d: 2.6, kryp: 440., handling: Handling::Brasilia(Bro), repliker: [("", R18), ("", R19), ("", R20), ("", R21), ("", R22), ("", R23)], ..GRUND };
/// kapybaran: bussen rullar `kryp` px i gisspausen, så att gräset närmast oss glider undan. 43, 44 och 45 ligger i `kapybaran`
pub const KAPYBARAN: Stopp = Stopp { djur: "kapybara", rigg: include_str!("../../../../avsnitt/131-bussen-till-brasilia/dockor/kapybara/kapybara-rigg.json"), hojd: 520., fot: KAPYBARA_FOT, nos_x: 60., x: 1075.,
    kliv_d: 3.2, kryp: 330., handling: Handling::Brasilia(Kapybara), repliker: [("", R40), ("", R41), ("", R42), ("", R43), ("", R46), ("", R47)], ..GRUND };

/// allt från poppet kommer d senare
fn fran_pop(t: &mut Tider, d: f64) { for v in [&mut t.pop, &mut t.namn, &mut t.handl, &mut t.m_handl, &mut t.k2, &mut t.harm, &mut t.m_harm, &mut t.k3] { *v += d; } senare(t, d); }
/// tukanen äter, räknat från handl: näbben nere vid frukten, frukten i spetsen, huvudet bakåt, frukten börjar rulla, frukten är nere
pub(crate) const FRUKT: [f64; 5] = [0.6, 0.85, 1.55, 1.85, 2.6];
/// bron: den tredje bågen är inne så här långt efter handl. Bussen rullar fram till klippet utifrån och stannar i det
pub(crate) const TREDJE: f64 = 5.2;
/// kapybarans stopp: första fågeln hoppar, den är på ryggen, den flyttar sig ett hopp bakåt, andra fågeln hoppar, den är på ryggen, den är på huvudet, rad 43, gäspningen (från, till), klippet till närbilden, 44, klippet tillbaka, 45
pub struct Kapy { pub f1: [f64; 2], pub flytt: f64, pub f2: [f64; 3], pub m43: f64, pub gasp: [f64; 2], pub k44: f64, pub m44: f64, pub k45: f64, pub m45: f64 }
pub(crate) fn kapybaran(t: &Tider) -> Kapy {
    let f1 = [t.handl + 0.5, t.handl + 1.05]; let slut42 = t.m_handl + R42; let flytt = slut42 + 0.2; let f = slut42 + 0.9; let f2 = [f, f + 0.5, f + 1.15]; let m43 = f2[2] + 0.3;
    let g = m43 + R43 + 0.5; let gasp = [g, g + 2.6]; let k44 = gasp[1] + 0.5; let m44 = k44 + 0.6; let k45 = m44 + R44 + 0.7; Kapy { f1, flytt, f2, m43, gasp, k44, m44, k45, m45: k45 + 0.8 }
}
pub(crate) fn tider(djur: Djur, stopp: &Stopp) -> Tider {
    let r = &stopp.repliker; let mut t = Tider::ny(r, stopp.kliv_d, 0., false, false, 0.);
    match djur {
        Tukan => { t.m_handl = t.handl + FRUKT[4] + 0.25; let a = t.m_handl + R07 + 0.7; let rad = a + 0.7; let b = rad + R08 + 0.9; narbild(&mut t, a, rad, b, b + 0.4); }
        Katedral => { fran_pop(&mut t, 0.7); t.m_handl = t.handl + 0.6; let a = t.m_handl + R14 + 1.1; let rad = a + 1.5; let b = rad + R15 + 1.2; narbild(&mut t, a, rad, b, b + 0.5); }   // solen hinner fram ur molnet före raden
        Bro => { fran_pop(&mut t, 0.3); t.m_handl = t.handl + TREDJE; let a = t.m_handl + R20 + 0.7; t.rull = [t.handl, a]; t.rull_v = 0.75; let rad = a + 0.6; let b = rad + R21 + 1.4; narbild(&mut t, a, rad, b, b + 0.5); }
        Kapybara => { fran_pop(&mut t, 0.6); t.m_handl = t.handl + 1.4; let k = kapybaran(&t); let b = k.m45 + R45 + 1.3; narbild(&mut t, k.f2[0], k.m43, b, b + 0.6); }
    }
    t
}
/// klippet till utsidan: katedralen under rad 14, bron under rad 21
pub(crate) fn utifran(djur: Djur, tt: &Tider, t: f64) -> bool { let t = t + 1e-3; match djur { Katedral => t >= tt.handl && t < tt.k2, Bro => t >= tt.k2 && t < tt.k3, _ => false } }
/// de klipp inne i bussen där kameran står till höger i rutan och nallen är utanför bilden
pub(crate) fn utan_nalle(djur: Djur, tt: &Tider, t: f64) -> bool { let t = t + 1e-3; match djur { Tukan | Kapybara => t >= tt.handl && t < tt.k3, Katedral => t >= tt.k2 && t < tt.k3, Bro => false } }

/// lugn vila, samma i fönstret och i slutet
pub fn vila(djur: Djur, t: f64) -> Pose {
    let s = |p: f64, f: f64| (TAU * (t / p + f)).sin();
    match djur {
        Tukan => Pose { v: vec![("huvud", 2.2 * s(3.1, 0.)), ("vinge", 1.2 * s(2.6, 0.2)), ("stjart", 3. * s(2.3, 0.1))], ..Default::default() },
        Kapybara => Pose { v: vec![("huvud", 1.3 * s(4.2, 0.)), ("ora", 5. * s(3.1, 0.1).max(0.))], ..Default::default() },
        _ => Pose::default(),
    }
}
/// näbbens gap i grader, delat på de två halvorna
pub fn gapar(p: &mut Pose, g: f64) { p.v.push(("nabb-over", 0.62 * g)); p.v.push(("nabb-under", -0.38 * g)); }

/// stoppens saker: x från djurets slutplats
/// 1: grenens överkant, grenens höjd (bilden), trädet (x, foten, höjden), bladen som gömmer tukanen (x, botten, höjd)
const GREN_Y: f64 = 560.;
const GREN_H: f64 = 118.;
const TRADET: [f64; 3] = [395., 790., 800.];
const BLADEN: [f64; 3] = [300., 610., 330.];
/// 2: katedralens fot och höjd, trädklungan framför (fot, höjd), solen och molnet (fönstrets px vid stoppet, radie)
const KAT_Y: f64 = 702.;
const KAT_H: f64 = 440.;
const KLUNGA_Y: f64 = 788.;
const SOLEN: [f64; 3] = [1420., 214., 54.];
/// 3: vattnet där bron står, en båges bredd, avståndet mellan bågarna
const BRO_Y: f64 = 700.;
pub const BAGE_B: f64 = 396.;
const BAGE_STEG: f64 = 404.;
/// 4: gräset närmast oss: botten, höjden och hur mycket fortare det glider
const NARA: [f64; 3] = [885., 380., 2.8];
/// vasstrået fåglarna väntar på: från kapybaran, foten, höjden
const STRA: [f64; 3] = [335., 806., 520.];
type Vagsak = (Bild, f64, f64, f64);
pub(crate) fn vagen(djur: Djur) -> &'static [Vagsak] {
    match djur {
        Tukan => &[(BUSKE, 820., 806., 130.)],   // busken vid gatan i vägen in är borta: den såg ut att sväva framför mangoträdet (Sanna 2/1)
        Katedral => &[(SAVTRAD, -1330., 792., 330.), (BUSKE, -980., 806., 120.), (SAVTRAD, 900., 790., 340.), (BUSKE, 1300., 806., 130.)],
        Bro => &[(SAVTRAD, -1500., 794., 340.), (PALM, -900., 794., 560.), (PALM2, 1900., 792., 430.), (PALM, 2150., 796., 600.), (PALM2, 2900., 794., 450.)],
        Kapybara => &[(PALM2, -1500., 792., 440.), (PALM, -1250., 796., 600.), (PALM, 1050., 794., 600.), (PALM2, 1330., 792., 430.), (VASS, 1750., 800., 330.), (PALM, 2300., 794., 610.)],
    }
}

impl StoppFilm {
    pub fn br_vag(&self, djur: Djur) -> Vec<(&'static str, f64, f64, f64, f64)> { vagen(djur).iter().map(|v| (v.0.0, v.0.1, self.lag_x + v.1, v.2, v.3)).collect() }
    /// delens rörelse i riggens px, genom alla delar den sitter på
    fn br_mat(&self, p: &Pose, d: &str) -> [f64; 6] {
        let g = p.dx(d); let c = [self.rv(&["delar", d, "vridpunkt", "0"]), self.rv(&["delar", d, "vridpunkt", "1"])]; let m = mul([1., 0., 0., 1., g[0], g[1]], vrid(p.g(d), c));
        match self.rigg["kopplad"][d].as_str() { Some(k) => mul(self.br_mat(p, k), m), None => m }
    }
    /// var riggens fot är (lagret), skalan och posen
    fn br_lage(&self, djur: Djur, t: f64) -> ([f64; 2], f64, Pose) {
        let tt = &self.t; let rs = self.rs(); let nicka = bump(t, tt.nick, 1.0); let mut p = vila(djur, t); let d = tt.kliv[1] - tt.kliv[0]; let u = ((t - tt.kliv[0]) / d).clamp(0., 1.);
        match djur {
            Tukan => {
                // två hopp längs grenen: benen och vingen svarar, stjärten släpar efter
                let h = |i: f64| ((u * 2. - i) / 0.7).clamp(0., 1.); let fram = (mjuk(h(0.)) + mjuk(h(1.))) / 2.; let luft = 38. * (PI * h(0.)).sin() + 32. * (PI * h(1.)).sin(); let i_luften = (PI * h(0.)).sin() + (PI * h(1.)).sin();
                p.v.push(("vinge", -10. * i_luften)); p.v.push(("stjart", -9. * i_luften)); p.v.push(("ben", 12. * i_luften)); p.v.push(("ben-bort", 12. * i_luften)); p.hel += 4. * i_luften; p.kring = self.stopp.fot;
                let (ner, bak, gap) = self.br_ater(t); p.v.push(("huvud", self.br_ner_v() * ner + BAK_V * bak)); p.v.push(("stjart", 7. * bak)); gapar(&mut p, gap);
                // näbben vickar lätt i halvbilden, och nicket är stort
                let vick = fonster(t, tt.k2 + 0.3, tt.k3 - 0.2, 0.4); p.v.push(("huvud", 5. * (TAU * (t - tt.k2) / 1.7).sin() * vick - 15. * nicka));
                ([self.lag_x + self.stopp.kliv * (1. - fram), GREN_Y + 3. - luft], rs, p)
            }
            Kapybara => {
                // ligger lågt bakom gräset närmast oss, med nosen ner, och reser sig medan det glider undan. Uppe innan tassarna syns
                let ner = 1. - mjuk(u / 0.58); p.hel = -30. * ner; p.kring = self.stopp.fot;
                let k = kapybaran(tt); let gasp = fonster(t, k.gasp[0], k.gasp[1], 0.7);
                // gäspningen lyfter huvudet, och fågelns landning trycker ner det pyttelite
                p.v.push(("huvud", 9. * gasp + -7. * nicka - 2.2 * bump(t, k.f2[2] - 0.04, 0.4) - 30. * ner)); p.v.push(("kropp", -0.7 * bump(t, k.f1[1] - 0.04, 0.4))); p.v.push(("ora", 14. * bump(t, k.f2[2], 0.5)));
                ([self.lag_x, MARKEN + 4. + 120. * ner], rs, p)
            }
            _ => ([self.lag_x, MARKEN], 1., p),
        }
    }
    /// tukanen äter: (näbben nere vid frukten 0–1, huvudet bakåt 0–1, gapet i grader)
    fn br_ater(&self, t: f64) -> (f64, f64, f64) {
        let a = t - self.t.handl; let [ner, tar, bak, rull, nere] = FRUKT; let f = |x: f64, y: f64, d: f64| mjuk((a - x) / d) - mjuk((a - y) / d);
        (f(0.05, tar + 0.05, ner - 0.05), f(tar + 0.15, nere + 0.35, bak - tar - 0.15), 13. * f(0.2, ner, 0.22) + HALLER * (mjuk((a - ner) / 0.2) - mjuk((a - rull + 0.15) / 0.2)) + 15. * f(rull - 0.2, nere - 0.05, 0.22))
    }
    /// näbbspetsen i fönstrets px från tukanens fot, när huvudet är vridet v grader
    fn br_spets(&self, v: f64) -> [f64; 2] { let c = [self.rv(&["delar", "huvud", "vridpunkt", "0"]), self.rv(&["delar", "huvud", "vridpunkt", "1"])]; let q = pa(vrid(v, c), TUKAN_TIPP[0], TUKAN_TIPP[1]); let rs = self.rs(); [(q[0] - self.stopp.fot[0]) * rs, (q[1] - self.stopp.fot[1]) * rs] }
    /// frukten på kvisten sitter så här högt över grenens överkant; huvudets vinkel när spetsen når den
    fn br_ner_v(&self) -> f64 { let mal = -(GREN_FOT - GREN_FRUKT[1]) * GREN_H; let mut b = (f64::MAX, 0.); for i in 0..160 { let v = -(i as f64) * 0.5; let e = (self.br_spets(v)[1] - mal).abs(); if e < b.0 { b = (e, v); } } b.1 }
    /// riggens punkt i bildens px (helbild), utan delarnas egna vridningar
    pub(crate) fn br_px(&self, djur: Djur, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (q, rs, _) = self.br_lage(djur, t); if matches!(djur, Katedral | Bro) { return Prov::i_bild([q[0] - self.s(t) + p[0], p[1]]); }
        Prov::i_bild([q[0] - self.s(t) + (p[0] - self.stopp.fot[0]) * rs, q[1] + (p[1] - self.stopp.fot[1]) * rs])
    }
    /// kameran: (punkt, zoom); kamera() håller den inom plattan
    pub(crate) fn br_kamera(&self, djur: Djur, t: f64) -> ([f64; 2], f64) {
        let t = t + 1e-3;   // som pa_kamera: rutans tid avrundas nedåt
        let tt = &self.t; let hel = ([960., 540.], 1.); let x = self.stopp.x;
        if djur == Tukan && t >= tt.handl && t < tt.k3 { return if t < tt.k2 { (Prov::i_bild([x - 95., GREN_Y - 215.]), 2.15) } else { (Prov::i_bild([x - 95., GREN_Y - 250.]), 2.9) }; }
        if djur == Kapybara && t >= tt.handl && t < tt.k3 { let k = kapybaran(tt); return if t >= k.k44 && t < k.k45 { let q = self.br_fagel(k.k44, 0); (Prov::i_bild([q[0] - 40., q[1] - 10.]), 3.4) } else { (Prov::i_bild([x + 20., 543.]), 1.6) }; }
        if t < tt.k1 || t >= tt.k3 { return hel; }
        if djur == Bro && t >= tt.pop { return hel; }
        if t < tt.k2 {
            // detaljen, och ut till helbilden medan bussen kryper eller djuret kommer fram
            let u = mjuk((t - tt.kliv[0] + 0.2) / (tt.kliv[1] - tt.kliv[0] + 0.4)); let kr = self.stopp.kryp;
            let (del, z) = match djur { Tukan => { let q = self.br_spets(0.); ([x + self.stopp.kliv + 0.5 * q[0], GREN_Y + q[1]], 2.7) } Katedral => ([mark_x(x + kr, KAT_Y, 0.), KAT_Y - 0.8 * KAT_H], 2.3), Bro => ([1180. + kr * pp(BRO_Y), BRO_Y - 0.33 * BAGE_B], 2.2), Kapybara => ([x + kr + 30., 640.], 2.3) };
            let del = Prov::i_bild(del); return ([del[0] + (960. - del[0]) * u, del[1] + (540. - del[1]) * u], f64::powf(z, 1. - u));
        }
        (Prov::i_bild([mark_x(x, KAT_Y, 0.) + 130., KAT_Y - 0.62 * KAT_H]), 1.62)
    }
    /// dockan i riggens px, som be_docka. mellan: (delen, bilden) ritas ovanpå delen, i riggens px, med delarna efter framför
    fn br_docka<'a>(&self, l: &Lage, p: &Pose, id: &str, mellan: Option<(&str, Svgr<'a>)>, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let namn = self.stopp.djur; let rigg = namn.trim_end_matches("liten");
        let lager: Vec<(&str, String)> = self.rigg["lager"].as_array().unwrap().iter().filter_map(|d| d.as_str()).map(|d| { let m = self.br_mat(p, d); (d, format!("matrix({:.5} {:.5} {:.5} {:.5} {:.3} {:.3})", m[0], m[1], m[2], m[3], m[4], m[5])) }).collect();
        let en = |d: &str, tr: &str, filter: &str| -> Svgr<'a> { ctx.get_image(&format!("brasilia-{namn}-{d}.png")).map(|im| { let r = |i: usize| RUTOR.with(|r| r[rigg][d][i].as_f64().unwrap());
            fframes::svgr!(<image href={im.href()} transform={tr.to_string()} x={r(0)} y={r(1)} width={r(2)} height={r(3)} preserveAspectRatio="none" filter={filter.to_string()} />) }).into() };
        let alla = |n: usize| lager[..n].iter().map(|(d, tr)| en(d, tr, "")).collect::<Vec<Svgr<'a>>>();
        let mut ut: Vec<Svgr<'a>> = vec![gulkrita::kontur(id, alla(lager.len()), l.gul[0], l.gul[1], [512., 540.], [-200., -200., 1424., 1424.])];
        // ytterkanten: varje dels vita siluett bakom hela djuret. Delarna själva har ingen vit kant, så ingen vit linje syns inne i djuret i någon pose (Sanna 27/12)
        for (d, tr) in &lager { ut.push(en(&format!("kant-{d}"), tr, "")); }
        for (i, (d, tr)) in lager.iter().enumerate() {
            if i > 0 { let mid = format!("{id}{i}"); ut.push(fframes::svgr!(<g><mask id={mid.clone()} maskUnits="userSpaceOnUse" x="-280" y="-280" width="1584" height="1584"><g filter="url(#vitt)">{alla(i)}</g></mask><g mask={format!("url(#{mid})")}>{en(d, tr, "url(#lskugga)")}</g></g>)); }
            ut.push(en(d, tr, "")); if self.rigg["ansikte_pa"].as_str() == Some(*d) { ut.push(self.ansikte(l, tr.clone())); }
            if let Some((_, m)) = mellan.as_ref().filter(|m| m.0 == *d) { ut.push(m.clone()); }
        }
        fframes::svgr!(<g transform={format!("rotate({:.2} {} {})", p.hel, p.kring[0], p.kring[1])}>{ut}</g>)
    }
    /// djuret för sig, i slutet (`Stopp::djur` = "<djur>liten"). Riggens px
    pub fn br_fri<'a>(&self, bl: f64, gul: [f64; 2], p: &Pose, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.br_docka(&Lage { bl, lock: 1. - bl, gl: 1., gul, ..Default::default() }, p, &format!("fri-{}", self.stopp.djur), None, ctx) }
    /// en punkt på kapybarans del, i riggens px, med posen
    pub fn br_pa(&self, p: &Pose, del: &str, q: [f64; 2]) -> [f64; 2] { pa(self.br_mat(p, del), q[0], q[1]) }

    /// fågelns fötter i fönstrets px: 0 = den på ryggen, 1 = den på huvudet. Den följer pälsen när kapybaran andas och gäspar
    fn br_fagel(&self, t: f64, i: usize) -> [f64; 2] {
        let tt = &self.t; let k = kapybaran(tt); let (q, rs, p) = self.br_lage(Kapybara, t); let x0 = self.lag_x - self.s(t); let st = |v: [f64; 2]| [x0 + (v[0] - self.stopp.fot[0]) * rs, q[1] + (v[1] - self.stopp.fot[1]) * rs];
        let rygg = |a: [f64; 2]| st(self.br_pa(&p, "kropp", a)); let sitt = |j: usize| { let w = STRA[2] * VASSTRA.1; [x0 + STRA[0] + (STRA_SITT[j][0] - 0.5) * w, STRA[1] - (1. - STRA_SITT[j][1]) * STRA[2] + 2. * (TAU * t / 2.8 + j as f64).sin()] };
        let hopp = |a: [f64; 2], b: [f64; 2], u: f64, h: f64| { let u = u.clamp(0., 1.); let v = u * (1.5 - 0.5 * u); [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * u * u - h * 4. * u * (1. - u)] };
        if i == 0 { if t < k.f1[1] { hopp(sitt(0), rygg(KAPYBARA_RYGG), (t - k.f1[0]) / (k.f1[1] - k.f1[0]), 34.) } else { hopp(rygg(KAPYBARA_RYGG), rygg(KAPYBARA_BAK), (t - k.flytt) / 0.32, 20.) } }
        else { hopp(sitt(1), st(self.br_pa(&p, "huvud", KAPYBARA_HJASSA)), (t - k.f2[1]) / (k.f2[2] - k.f2[1]), 62.) }   // ett enda hopp, över den första fågeln och öronen
    }
    /// fågeln: lutar framåt i hoppen, trycks ihop lite när den landar, och den på ryggen pickar i närbilden
    fn br_rita_fagel<'a>(&self, t: f64, i: usize, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let tt = &self.t; let k = kapybaran(tt); let q = self.br_fagel(t, i); let land = if i == 0 { [k.f1[1], k.flytt + 0.32] } else { [k.f2[2]; 2] }; let tryck = bump(t, land[0] - 0.02, 0.26).max(bump(t, land[1] - 0.02, 0.26));
        let pick = if i == 0 { let a = k.k44 + 0.35; [0., 0.42, 1.25, 1.62, 2.5].iter().map(|&d| bump(t, a + d, 0.34)).fold(0., f64::max) } else { 0. };
        let luft = if i == 0 { bump(t, k.f1[0], k.f1[1] - k.f1[0]).max(bump(t, k.flytt, 0.32)) } else { bump(t, k.f2[1], k.f2[2] - k.f2[1]) };
        let blinkar = crate::blink(t, &[2.1, 6.4 + 0.7 * i as f64, 11.2, 15.8 + 0.5 * i as f64, 20.3, 24.1, 28.6, 33.2, 37.9].map(|b| b + 0.3 * i as f64));
        fagel(q[0], q[1], FAGEL_H, -34. * pick - 7. * luft + 2. * (TAU * t / 2.3 + 2. * i as f64).sin(), 1. - 0.1 * tryck, 1. - blinkar, false, ctx)
    }

    pub(crate) fn br_landskap<'a>(&self, djur: Djur, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (tt, x0) = (&self.t, self.lag_x - s); if !(-4600. ..5000.).contains(&x0) { return Svgr::empty(); }
        let vag: Vec<Svgr<'a>> = vagen(djur).iter().map(|v| liv_sak(t, v.0, [x0 + v.1, v.2, v.3], ctx)).collect();
        let (q, rs, p) = self.br_lage(djur, t); let x = q[0] - s; let syns = (-900. ..2600.).contains(&x); let id = format!("br-{}", self.stopp.djur);
        let mut l = self.lage(t); l.gul[1] = 17. / rs; let gang = t - tt.pop; let popp = 1. + 0.05 * bump(t, tt.pop, 0.45);
        let docka = |l: &Lage, m| { let k = rs * l.skala; fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) scale({k:.4} {:.4}) translate({} {})", q[1], k * (1. + 0.5 * l.andas), -self.stopp.fot[0], -self.stopp.fot[1])}>{self.br_docka(l, &p, &id, m, ctx)}</g>) };
        let i = |b: Bild, dx: f64, y: f64, h: f64| stall(t, b, x0 + dx, y, h, false, ctx);
        let scen = match djur {
            Tukan => {
                // grenen ligger så att frukten på kvisten är precis där näbbspetsen når ner
                let spets = self.br_spets(self.br_ner_v()); let gw = GREN_H * GREN.1; let gx = x0 + spets[0] + (0.5 - GREN_FRUKT[0]) * gw; let a = t - tt.handl; let kvar = a < FRUKT[1];
                let r = 0.5 * GREN_FRUKT[2] * gw; let pa_kvist = if kvar { bar(x0 + spets[0], GREN_Y + spets[1], r) } else { Svgr::empty() };
                // frukten i näbben: i spetsen, och sedan rullar den mellan halvorna ner i gapet
                let u = ((a - FRUKT[3]) / (FRUKT[4] - FRUKT[3])).clamp(0., 1.); let v = u * u * (1.6 - 0.6 * u); let i_nabb = (a >= FRUKT[1] && a < FRUKT[4]).then(|| { let m = self.br_mat(&p, "huvud"); let c = pa(m, TUKAN_TIPP[0] + (TUKAN_ROT[0] - TUKAN_TIPP[0]) * v, TUKAN_TIPP[1] + (TUKAN_ROT[1] - TUKAN_TIPP[1]) * v); ("nabb-under", bar(c[0], c[1], r / rs * (1. - mjuk((u - 0.86) / 0.14)).max(0.02))) });
                let [tx, ty, th] = TRADET; let [bx, by, bh] = BLADEN; let ruska = 5. * (TAU * (t - tt.kliv[0]) / 0.5).sin() * bump(t, tt.kliv[0], 1.3);
                let mw = 150.; let mur: Vec<Svgr<'a>> = (0..2).map(|n| bild(MUR, x0 - 330. + (mw * MUR.1 - 4.) * n as f64, 782., mw, false, ctx)).collect();
                fframes::svgr!(<g>{skugga(x0 + 40., 780., 0.8 * mw * MUR.1, 0.8)}{mur}{i(TUKANTRAD, tx, ty, th)}{bild(GREN, gx, GREN_Y + (1. - GREN_FOT) * GREN_H, GREN_H, false, ctx)}{pa_kvist}{if syns { docka(&l, i_nabb) } else { Svgr::empty() }}{blad(t, x0 + bx, by, bh, ruska, ctx)}</g>)
            }
            Katedral => {
                let kx = mark_x(x0, KAT_Y, 0.); let ljus = glasljus(tt, t); let k = |id: &str| katedral(id, kx, KAT_Y, KAT_H, ljus, false, ctx);
                let gul = if (0. ..2.7).contains(&gang) { fframes::svgr!(<g>{gulkrita::kontur(&id, vec![bild(KATEDRAL, kx, KAT_Y, KAT_H, false, ctx)], gang, 15., [kx, KAT_Y - KAT_H / 2.], [kx - 0.5 * KAT_H * KATEDRAL.1 - 40., KAT_Y - KAT_H - 40., KAT_H * KATEDRAL.1 + 80., KAT_H + 80.])}</g>) } else { Svgr::empty() };
                let d = x0 - self.stopp.x; let sx = SOLEN[0] + d * if d > 0. { 0.28 } else { 0.5 };   // till höger om spetsarna när bussen kommer, och borta före bron
                // klungan står framför katedralen när bussen bromsar, så att bara spetsarna syns, och glider undan medan bussen kryper
                let e = d - self.stopp.kryp; let kl = mark_x(self.stopp.x + self.stopp.kryp, KAT_Y, 0.) - 10. + e * if e > 0. { pp(KAT_Y) } else { 1.12 };
                let nyp = |dx: f64, y: f64, h: f64, v: bool| stall(t, SAVTRAD, kl + dx, y, h, v, ctx);
                fframes::svgr!(<g>{solen(t, sx, tt, ctx)}{skugga(kx, KAT_Y - 2., 0.42 * KAT_H * KATEDRAL.1, 1.)}<g transform={format!("translate({kx:.1} {KAT_Y}) scale({popp:.4}) translate({:.1} {})", -kx, -KAT_Y)}>{gul}{k("kat")}</g>{nyp(-140., KLUNGA_Y - 6., 300., false)}{nyp(140., KLUNGA_Y - 4., 312., true)}{nyp(0., KLUNGA_Y, 290., false)}{nyp(-78., KLUNGA_Y + 8., 205., true)}{nyp(84., KLUNGA_Y + 10., 214., false)}</g>)
            }
            Bro => {
                let bx = 1180. + (x0 - self.stopp.x) * pp(BRO_Y); let b = || bron(&id, bx, BRO_Y, BAGE_B, BAGE_STEG, false, ctx);
                let gul = if (0. ..2.7).contains(&gang) { gulkrita::kontur(&id, vec![b()], gang, 13., [bx, BRO_Y - 80.], [bx - 700., BRO_Y - 0.5 * BAGE_B - 50., 2300., 0.5 * BAGE_B + 110.]) } else { Svgr::empty() };
                let kr = self.stopp.kryp; let slutet = bx + 2. * BAGE_STEG + BAGE_B / 2. + 700.;   // brobanans högra ände: den vilar på en udde, inte i vattnet
                // speglingen bara i vattnet: sjön ritas 40 px högre upp än djurens lager (BG_Y i savann-prov)
                fframes::svgr!(<g>{udde(t, slutet + 190., ctx)}<g transform="translate(0 -40)" clip-path="url(#sjoyta)"><g transform="translate(0 40)">{spegel(BRO_Y, b())}</g></g><g transform={format!("translate({bx:.1} {BRO_Y}) scale(1 {popp:.4}) translate({:.1} {})", -bx, -BRO_Y)}>{gul}{b()}</g>{blank(t, tt)}{i(PALM2, kr - 180., 792., 420.)}{i(BUSKE, kr - 250., 804., 150.)}{i(BUSKE, kr - 20., 800., 138.)}{i(BUSKE, kr + 200., 806., 150.)}{i(PALM, 455., 796., 620.)}</g>)
            }
            Kapybara => {
                let k = kapybaran(tt); let gasp = fonster(t, k.gasp[0], k.gasp[1], 0.7); let blund = fonster(t, k.k45 - 0.01, tt.k3 - 0.9, 0.5);
                // blinkar sakta, blundar när den gäspar och är nöjd, och är vaken när bussen åker
                let sakta = [k.f1[1] + 0.5, k.f2[1] + 0.7, k.k44 + 1.4].iter().map(|&a| bump(t, a, 0.9)).fold(0., f64::max); let gomd = 1. - mjuk((t - tt.kliv[0]) / (tt.kliv[1] - tt.kliv[0]) / 0.4); let ihop = gasp.max(blund).max(gomd).max(mjuk(1.4 * sakta)); l.bl = l.bl.min(1. - ihop); l.lock = l.lock.max(ihop); l.gap = l.gap.max(gasp); l.gl = 1.;
                let fram = (0..2).map(|n| self.br_rita_fagel(t, n, ctx)); let fagel_syns = t + 1e-3 >= tt.handl - 9.; let faglar: Vec<Svgr<'a>> = if fagel_syns && syns { fram.collect() } else { vec![] };
                let kapy = if syns { fframes::svgr!(<g>{skugga(x + 6., MARKEN + 4., 0.4 * rs * 1000., 1.)}{docka(&l, None)}</g>) } else { Svgr::empty() };
                let bojd = 3.5 * bump(t, k.f1[0], 1.1) + 3. * bump(t, k.f2[1], 1.1);
                // gräset närmast oss glider fortare: det täcker kapybaran när bussen bromsar, och är förbi när den sitter
                let [ny, nh, nf] = NARA; let d = x0 - self.stopp.x - self.stopp.kryp; let nx = self.stopp.x + self.stopp.kryp - 30. + d * if d > 0. { 1. } else { nf };   // fram till stoppet följer gräset kapybaran, så att den är gömd hela vägen in
                fframes::svgr!(<g>{i(VASS, -330., 780., 330.)}{i(GRASHOG, 470., 786., 270.)}{i(GRASHOG, -560., 790., 210.)}{stall_lut(t, VASSTRA, x0 + STRA[0], STRA[1], STRA[2], false, bojd, ctx)}{i(GRASLAG, 330., 802., 74.)}{kapy}{faglar}{i(GRASLAG, 690., 812., 92.)}{bild(GRASHOG, nx - 0.3 * nh, ny, nh, true, ctx)}{bild(GRASHOG, nx + 0.42 * nh, ny + 8., 0.96 * nh, false, ctx)}{bild(GRASLAG, nx, ny + 10., 0.52 * nh, false, ctx)}</g>)
            }
        };
        fframes::svgr!(<g>{vag}{scen}</g>)
    }
}
/// huvudets vridning när tukanen kastar det bakåt, och gapet när näbben håller frukten
const BAK_V: f64 = 48.;
const HALLER: f64 = 5.;
/// fågelns höjd i fönstrets px (kapybaran är drygt 400): liten, som i Paris
const FAGEL_H: f64 = 84.;
/// den röda frukten, med en liten ljus fläck
pub fn bar<'a>(x: f64, y: f64, r: f64) -> Svgr<'a> { fframes::svgr!(<g><circle cx={x} cy={y} r={r} fill="#D8382F" stroke="#A9241F" stroke-width={0.14 * r} /><ellipse cx={x - 0.3 * r} cy={y - 0.35 * r} rx={0.3 * r} ry={0.2 * r} fill="#F3857A" /></g>) }
/// bladen framför tukanen, som en kvast ur kronan: skakar till när den hoppar ut
fn blad<'a>(t: f64, x: f64, y: f64, h: f64, v: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let w = h * LOVRUSKA.1; ctx.get_image(LOVRUSKA.0).map(|im| fframes::svgr!(<image transform={format!("translate({x:.1} {:.1}) rotate({:.2})", y - h / 2., v + 0.8 * vind(t, 3.))} href={im.href()} x={-w / 2.} y={-h / 2.} width={w} height={h} preserveAspectRatio="none" />)).into() }
/// den lilla fågeln: en enda bild som lutar kring fötterna, ögat i kod. (x, y) = fötterna
#[allow(clippy::too_many_arguments)]
pub fn fagel<'a>(x: f64, y: f64, h: f64, v: f64, tryck: f64, oppet: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (fil, bh) = if liten { FAGEL_LITEN } else { FAGEL }; let w = h * bh; let [ox, oy, or] = FAGEL_OGA; let (ex, ey, r) = ((ox - FAGEL_FOT[0]) * w, (oy - FAGEL_FOT[1]) * h, or * h);
    let oga = if oppet > 0.3 { fframes::svgr!(<g><ellipse cx={ex} cy={ey} rx={r} ry={r * oppet} fill="#2B2523" /><circle cx={ex - 0.3 * r} cy={ey - 0.35 * r} r={0.3 * r * oppet} fill="#FFFFFF" /></g>) } else { fframes::svgr!(<path d={format!("M{:.2} {ey:.2} q{r:.2} {:.2} {:.2} 0", ex - r, 0.7 * r, 2. * r)} fill="none" stroke="#2B2523" stroke-width={0.4 * r} stroke-linecap="round" />) };
    ctx.get_image(fil).map(|im| fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({v:.2}) scale({:.4} {tryck:.4})", 2. - tryck)}><image href={im.href()} x={-FAGEL_FOT[0] * w} y={-FAGEL_FOT[1] * h} width={w} height={h} preserveAspectRatio="none" />{oga}</g>)).into()
}
/// glasets ljus (blått, grönt, vitt), 0–1: varje färg tänds på sitt ord i rad 15, och glittrar till en gång vid hej då
pub(crate) fn glasljus(tt: &Tider, t: f64) -> [f64; 3] { let r = tt.m_harm; let igen = 0.45 * bump(t, tt.nick, 1.2); [0.56, 0.7, 0.86].map(|k| { let a = r + k * R15 - 0.12; (0.62 * mjuk((t - a) / 0.35) + 0.38 * bump(t, a, 1.1) + igen).min(1.) }) }
/// katedralen med foten på (x, y). ljus: hur mycket det blå, gröna och vita glaset lyser
#[allow(clippy::too_many_arguments)]
pub fn katedral<'a>(id: &str, x: f64, y: f64, h: f64, ljus: [f64; 3], liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let w = h * KATEDRAL.1; let g: Vec<Svgr<'a>> = [GLASBLA, GLASGRON, GLASVIT].iter().zip(ljus).filter(|q| q.1 > 0.01).map(|(b, a)| { let im = ctx.get_image(b.0); im.map(|im| fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={y - h} width={w} height={h} preserveAspectRatio="none" opacity={a} />)).into() }).collect();
    fframes::svgr!(<g id={id.to_string()}>{bild(if liten { KATEDRAL_LITEN } else { KATEDRAL }, x, y, h, false, ctx)}{g}</g>)
}
/// solen som kommer fram ur ett moln i halvbilden, och sedan är framme
fn solen<'a>(t: f64, x: f64, tt: &Tider, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let [_, y, r] = SOLEN; if !(-400. ..2300.).contains(&x) { return Svgr::empty(); } let u = mjuk((t - tt.k2 - 0.1) / 1.9); let ut = 6. * (TAU * t / 7.).sin() + 215. * u;
    fframes::svgr!(<g><circle cx={x} cy={y} r={r * (2.2 + 0.7 * u + 0.08 * (TAU * t / 3.).sin())} fill="url(#lsol)" opacity={0.25 + 0.75 * u} /><circle cx={x} cy={y} r={r} fill="#FFD95A" /><circle cx={x} cy={y} r={0.8 * r} fill="#FFE37E" opacity="0.8" />{bild(MOLN1, x + ut, y + 82., 158., false, ctx)}</g>)
}
/// udden där bron går i land: sand med en tydlig strandkant, gräs, en buske och palmer med skugga
fn udde<'a>(t: f64, x: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if !(-700. ..2700.).contains(&x) { return Svgr::empty(); } let y = BRO_Y;
    fframes::svgr!(<g><ellipse cx={x} cy={y + 9.} rx="330" ry="25" fill="#3E93C4" opacity="0.45" /><ellipse cx={x} cy={y + 3.} rx="318" ry="24" fill="#E2C592" /><ellipse cx={x} cy={y - 1.} rx="308" ry="21" fill="#F0D9AE" /><ellipse cx={x + 24.} cy={y - 6.} rx="236" ry="14" fill="#8FB45A" />
        {stall(t, PALM, x + 120., y - 4., 260., false, ctx)}{stall(t, PALM2, x + 30., y - 3., 180., true, ctx)}{stall(t, BUSKE, x + 200., y, 62., false, ctx)}</g>)
}
/// spegelbilden i sjön: samma form vänd, svag och hoptryckt
pub fn spegel<'a>(y: f64, form: Svgr<'a>) -> Svgr<'a> { fframes::svgr!(<g opacity="0.2" transform={format!("translate(0 {:.1}) scale(1 -0.42)", y * 1.42)}>{form}</g>) }
/// solen blänker i sjön vid hej då
fn blank<'a>(t: f64, tt: &Tider) -> Svgr<'a> { let v: Vec<Svgr<'a>> = [(900., 735., 26., 0.), (1130., 722., 20., 0.35), (1390., 742., 28., 0.6)].iter().map(|&(x, y, r, d)| crate::paris_vag::glimt(x, y, r, t - tt.k3 - 0.3 - d)).collect(); fframes::svgr!(<g>{v}</g>) }
/// bron med de tre vita bågarna. x: den första bågens mitt, y: vattnet, b: en båges bredd. Varje båge går snett över brobanan: ena halvan står framför den och den andra bakom, åt växelvis håll
pub fn bron<'a>(id: &str, x: f64, y: f64, b: f64, steg: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { bron_n(id, x, y, b, steg, [1.; 3], 700. * b / BAGE_B, liten, ctx) }
/// fram: hur långt varje båge har kommit upp (0–1), hos: hur långt brobanan går utanför bågarna
#[allow(clippy::too_many_arguments)]
pub fn bron_n<'a>(id: &str, x: f64, y: f64, b: f64, steg: f64, fram: [f64; 3], hos: f64, liten: bool, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let h = b / BAGE.1; let yd = y - 0.3 * h; let th = 0.034 * b; let sned = 5.;   // brobanans överkant, tjocklek, och hur mycket närmare den främre foten står (px per 100 px bredd)
    let bage = |i: usize, halva: usize| -> Svgr<'a> { if fram[i] <= 0. { return Svgr::empty(); } let xc = x + steg * i as f64; let fot_v = i % 2 == 0;   // den vänstra foten framför i bågarna 1 och 3
        let (rx, rw) = if halva == 0 { (-b, b) } else { (0., b) }; let cid = format!("{id}b{i}{halva}"); let k = if fot_v { -sned / 100. } else { sned / 100. };
        ctx.get_image(if liten { BAGE_LITEN.0 } else { BAGE.0 }).map(|im| fframes::svgr!(<g transform={format!("translate({xc:.1} {:.1})", y + 0.02 * b)}><clipPath id={cid.clone()}><rect x={rx} y={-1.4 * h} width={rw} height={1.9 * h} /></clipPath><g clip-path={format!("url(#{cid})")}><image href={im.href()} transform={format!("matrix(1 {k:.4} 0 {:.4} 0 0)", fram[i])} x={-b / 2.} y={-h} width={b} height={h} preserveAspectRatio="none" /></g></g>)).into() };
    let bak: Vec<Svgr<'a>> = (0..3).map(|i| bage(i, if i % 2 == 0 { 1 } else { 0 })).collect(); let fr: Vec<Svgr<'a>> = (0..3).map(|i| bage(i, if i % 2 == 0 { 0 } else { 1 })).collect();
    // vajrarna från bågen ner till brobanan
    let vaj: Vec<Svgr<'a>> = (0..3).flat_map(|i| (1..10).map(move |j| (i, j as f64 / 10.))).filter(|q| fram[q.0] > 0.98).map(|(i, u)| { let xx = x + steg * i as f64 + (u - 0.5) * 0.8 * b; let r: f64 = (u - 0.5) * 2. * 0.8; let yb = y - 0.93 * h * (1. - r * r).sqrt(); if yb > yd - 4. { return Svgr::empty(); } fframes::svgr!(<path d={format!("M{xx:.1} {yb:.1} L{:.1} {yd:.1}", x + steg * i as f64 + (u - 0.5) * 0.62 * b)} stroke="#FBFAF6" stroke-width={0.006 * b + 0.6} opacity="0.85" />) }).collect();
    let (a, e) = (x - b / 2. - hos, x + 2. * steg + b / 2. + hos); let stolpar: Vec<Svgr<'a>> = { let n = ((e - a) / (0.26 * b)) as i64; (0..=n).filter_map(|j| { let xx = a + 0.26 * b * j as f64; if (x - 0.42 * b..x + 2. * steg + 0.42 * b).contains(&xx) { return None; } Some(fframes::svgr!(<rect x={xx - 0.011 * b} y={yd + 0.5 * th} width={0.022 * b} height={y - yd - 0.3 * th} rx="2" fill="#DAD9D4" />)) }).collect() };
    let dack: Svgr<'a> = { let w = (e - a) / 2. + 1.; let fil = if liten { DACK_LITEN.0 } else { DACK.0 };
        let v: Vec<Svgr<'a>> = (0..2).filter_map(|j| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={a + (w - 1.) * j as f64} y={yd - 0.55 * th} width={w} height={1.9 * th} preserveAspectRatio="none" />))).collect(); fframes::svgr!(<g>{v}</g>) };
    fframes::svgr!(<g>{stolpar}{bak}{vaj}{dack}{fr}</g>)
}
thread_local!(static RUTOR: serde_json::Value = serde_json::from_str(include_str!("brasilia-rutor.json")).expect("brasilia-rutor.json"));
